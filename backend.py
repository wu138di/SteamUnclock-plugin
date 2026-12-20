"""SteamUnlock Game Library Plus. Read-only local Steam playtime; no script execution."""
import concurrent.futures as cf
import base64
import io
import zipfile
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import threading
import time
import webbrowser
from html import unescape
from urllib.parse import urlencode, parse_qs, urlsplit, urljoin, unquote
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener

# 窗口版主程序没有控制台；不隐藏子进程窗口时，tasklist 会闪出一个黑色控制台
# （最明显的就是切到「导入」页刷新 Steam 运行状态时）。
_NO_WINDOW = getattr(subprocess, 'CREATE_NO_WINDOW', 0)

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def plain(value):
    # The Windows host packages html but not html.parser. Untrusted remote
    # text is only displayed through textContent in the renderer.
    raw = re.sub(r'<!--.*?-->', ' ', str(value or '')[:16000], flags=re.S)
    raw = re.sub(r'<(?:br|/?p|/?div|/?li)\b[^>]*>', ' ', raw, flags=re.I)
    raw = re.sub(r'<[^>]+>', '', raw)
    return ' '.join(unescape(raw).split())[:2400]

def appid(value):
    s = str(value)
    if not re.fullmatch(r'[1-9][0-9]{0,9}', s) or int(s) > 4294967295:
        raise ValueError('无效 AppID')
    return s

# A hint for filing a text copy, not a Lua interpreter. Look only for an
# unambiguous, standalone numeric declaration. Ignore comments, quoted text,
# long strings and calls with other arguments; never return their contents.
_lua_marker = re.compile(r'''(?:--)?\[(=*)\[|--|["']''')
_lua_number = re.compile(r'\s*addappid\s*\(\s*([0-9]{1,10})\s*\)\s*;?\s*(?:--.*)?')

def _lua_id_hint(text):
    closing = None
    hint = None
    for number, line in enumerate(text.splitlines(), 1):
        match = _lua_number.fullmatch(line) if not closing else None
        if match:
            if hint and hint[0] != match[1]:
                return None  # Several different IDs: do not guess a primary ID.
            hint = hint or (match[1], number)
        pos = 0
        while pos < len(line):
            if closing:
                end = line.find(closing, pos)
                if end < 0:
                    break
                pos = end + len(closing)
                if closing in ('"', "'"):
                    start = end
                    while start and line[start-1] == '\\':
                        start -= 1
                    if (end-start) % 2:
                        continue
                closing = None
                continue
            token = _lua_marker.search(line, pos)
            if not token or token[0] == '--':
                break
            closing = ']' + token[1] + ']' if token[1] is not None else token[0]
            pos = token.end()
    return hint

def _lua_check_identity(id_, name, text):
    stem = name[:-4]
    file_id = stem if re.fullmatch('[0-9]{1,10}', stem) else ''
    hint = _lua_id_hint(text)
    labels = []
    if file_id:
        labels.append('文件名 ' + file_id)
    if hint:
        labels.append('内容第 %d 行 %s' % (hint[1], hint[0]))
    expected = id_ or file_id
    if (id_ and file_id and file_id != id_) or (expected and hint and hint[0] != expected):
        if id_:
            labels.append('当前游戏 ' + id_)
        raise ValueError('编号不一致：' + ' / '.join(labels) + '。请核对原文件。')
    return ('第 %d 行的编号与当前游戏一致。' % hint[1] if hint else
            '未识别到唯一的游戏编号，仅按文本保存。')

def steam_json(base, params, timeout=5):
    headers = {'User-Agent': 'GameLibraryPlus/3.1', 'Accept': 'application/json'}
    req = Request(base + '?' + urlencode(params), headers=headers)
    with build_opener(NoRedirect()).open(req, timeout=timeout) as stream:
        data = stream.read(5_000_001)
        if len(data) > 5_000_000:
            raise ValueError('Steam response too large')
        return json.loads(data)

def _rm_platforms(values):
    # Steam's local oslist calls the Mac platform macos, the Store calls it mac.
    if isinstance(values, str):
        values = {word.strip().casefold(): True for word in values.split(',')}
    if not isinstance(values, dict):
        return []
    return [key for key in ('windows', 'mac', 'linux') if values.get(key) is True
            or (key == 'mac' and values.get('macos') is True)]

def fetch_platforms(id_):
    payload = steam_json('https://store.steampowered.com/api/appdetails',
                         {'appids': appid(id_), 'l': 'schinese', 'filters': 'platforms'})
    row = payload.get(id_) if isinstance(payload, dict) else None
    if not isinstance(row, dict) or not row.get('success'):
        return {'status': 'missing'}
    data = row.get('data')
    values = _rm_platforms(data.get('platforms')) if isinstance(data, dict) else []
    return {'status': 'ok' if values else 'missing', 'platforms': values}

def fetch_store(id_):
    data = steam_json('https://store.steampowered.com/api/appdetails',
                      {'appids': id_, 'l': 'schinese'})
    row = data.get(id_, {})
    if not row.get('success'):
        return {'status': 'missing'}
    game = row.get('data') or {}
    return {'status': 'ok', 'name': plain(game.get('name')),
            'platforms': _rm_platforms(game.get('platforms')),
            'description': plain(game.get('short_description')),
            'developers': [plain(x) for x in (game.get('developers') or [])[:20] if isinstance(x, str)],
            'publishers': [plain(x) for x in (game.get('publishers') or [])[:20] if isinstance(x, str)],
            'genres': [plain(x.get('description')) for x in (game.get('genres') or [])[:20] if isinstance(x, dict)],
            'release_date': plain((game.get('release_date') or {}).get('date'))}

def fetch_catalog(term):
    raw = steam_json('https://store.steampowered.com/api/storesearch/',
                     {'term':term,'l':'schinese','cc':'US'})
    out = []
    seen = set()
    if not isinstance(raw, dict):
        return {'status':'error'}
    items = raw.get('items')
    if not isinstance(items,list):
        return {'status':'ok','items':[]} if raw.get('total')==0 else {'status':'error'}
    for entry in items[:40]:
        if not isinstance(entry,dict):
            continue
        try:
            id_ = appid(entry.get('id'))
        except ValueError:
            continue
        if id_ in seen or entry.get('type','app')!='app':
            continue
        seen.add(id_)
        out.append({'id':id_,'name':plain(entry.get('name')) or 'AppID '+id_})
    return {'status':'ok','items':out}

def fetch_tags(id_):
    """Steam 商店页上的热门用户标签，和商店页的标签条一致。"""
    clean = appid(id_)
    url = 'https://store.steampowered.com/app/%s/?l=schinese&cc=CN' % clean
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                      '(KHTML, like Gecko) Chrome/124.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6',
        'Cookie': 'birthtime=315532800; lastagecheckage=1-0-1980; wants_mature_content=1',
    }
    try:
        req = Request(url, headers=headers)
        with build_opener(NoRedirect()).open(req, timeout=8) as stream:
            raw = stream.read(2_000_001)
        if len(raw) > 2_000_000:
            raise ValueError('store page too large')
        text = raw.decode('utf-8', 'replace')
        tags, seen = [], set()
        for match in re.finditer(r'class="app_tag"[^>]*>\s*([^<]{1,80}?)\s*<', text):
            name = plain(unescape(match.group(1))).strip()[:24]
            key = name.casefold()
            if name and key not in seen:
                seen.add(key)
                tags.append(name)
            if len(tags) >= 20:
                break
        if not tags:
            modal = re.search(r'InitAppTagModal\s*\(\s*\d+\s*,\s*(\[.*?\])', text, re.S)
            if modal:
                try:
                    for row in json.loads(modal.group(1)):
                        if not isinstance(row, dict):
                            continue
                        name = plain(row.get('name')).strip()[:24]
                        key = name.casefold()
                        if name and key not in seen:
                            seen.add(key)
                            tags.append(name)
                        if len(tags) >= 20:
                            break
                except (ValueError, TypeError):
                    pass
        return {'status': 'ok', 'tags': tags} if tags else {'status': 'missing'}
    except (OSError, ValueError, HTTPError):
        return {'status': 'error'}

def _steam_library_folders(root):
    """本机所有 Steam 库目录（含 libraryfolders.vdf 里的其他磁盘）。"""
    paths, seen = [], set()
    def add(path):
        if not isinstance(path, str) or not path.strip():
            return
        try:
            full = os.path.normpath(path.strip())
        except (OSError, ValueError):
            return
        key = os.path.normcase(full)
        if key not in seen and os.path.isdir(full):
            seen.add(key)
            paths.append(full)
    add(root)
    try:
        tree = _vdf(os.path.join(root, 'config', 'libraryfolders.vdf'), 4 * 1024**2)
        folders = tree.get('libraryfolders') if isinstance(tree, dict) else None
        if isinstance(folders, dict):
            for value in folders.values():
                add(value.get('path') if isinstance(value, dict) else value)
    except (OSError, ValueError):
        pass
    return paths[:16]

def _steam_manifests(root):
    """已安装游戏：跨库目录读取 appmanifest_*.acf 的名称。"""
    names, installed = {}, set()
    for base in _steam_library_folders(root):
        try:
            with os.scandir(os.path.join(base, 'steamapps')) as it:
                entries = [e for e in it if e.name.startswith('appmanifest_') and e.name.endswith('.acf')]
        except OSError:
            continue
        for entry in entries[:600]:
            try:
                tree = _vdf(entry.path, 512 * 1024).get('appstate', {})
            except (OSError, ValueError):
                continue
            if not isinstance(tree, dict):
                continue
            app, name = tree.get('appid'), tree.get('name')
            if (isinstance(app, str) and re.fullmatch(r'[1-9]\d{0,9}', app)
                    and int(app) <= 2**32 - 1 and isinstance(name, str) and name.strip()):
                names[app] = name.strip()[:200]
                installed.add(app)
    return names, installed

def _steam_collections(root, uid):
    """只读解析 Steam 客户端云存储里的用户分类（user-collections.*）。"""
    base = os.path.join(root, 'userdata', uid, 'config')
    cloud = os.path.join(base, 'cloudstorage')
    found, order = {}, []
    skip = {'favorite', 'hidden', 'play-next', 'unplayed', 'uncategorized'}
    def accept(obj, key=''):
        if not isinstance(obj, dict):
            return
        cid = str(obj.get('id') or (key.split('.', 1)[1] if '.' in key else '') or '').strip()[:80]
        name = plain(obj.get('name')).strip()[:40]
        if not cid or cid in skip or not name:
            return
        if cid not in found:
            order.append(cid)
        added = []
        removed = set()
        for raw in (obj.get('added') if isinstance(obj.get('added'), list) else [])[:5000]:
            s = str(raw)
            if re.fullmatch(r'[1-9][0-9]{0,9}', s) and int(s) <= 2**32 - 1 and s not in added:
                added.append(s)
        for raw in (obj.get('removed') if isinstance(obj.get('removed'), list) else [])[:5000]:
            s = str(raw)
            if re.fullmatch(r'[1-9][0-9]{0,9}', s):
                removed.add(s)
        found[cid] = {'id': cid, 'name': name, 'ids': [x for x in added if x not in removed]}
    try:
        files = sorted(x for x in os.listdir(cloud)
                       if re.fullmatch(r'cloud-storage-namespace-\d+\.json', x))
    except OSError:
        files = []
    for fname in files[:16]:
        path = os.path.join(cloud, fname)
        try:
            if os.path.getsize(path) > 16 * 1024**2:
                continue
            with open(path, encoding='utf-8') as handle:
                data = json.load(handle)
        except (OSError, ValueError):
            continue
        if not isinstance(data, list):
            continue
        for entry in data:
            if not (isinstance(entry, list) and len(entry) >= 2 and isinstance(entry[1], dict)):
                continue
            key = str(entry[0] or '')
            if not key.startswith('user-collections.'):
                continue
            value = entry[1].get('value')
            if isinstance(value, str):
                try:
                    value = json.loads(value)
                except ValueError:
                    continue
            accept(value, key)
    # localconfig 的 webstorage 里可能还有尚未同步到云缓存的分类。
    try:
        tree = _vdf(os.path.join(base, 'localconfig.vdf'), 24 * 1024**2)
        web = tree.get('userlocalconfigstore', {}).get('webstorage', {})
        raw = web.get('user-collections') if isinstance(web, dict) else None
        if isinstance(raw, str):
            parsed = json.loads(raw)
            if isinstance(parsed, dict):
                for cid, obj in parsed.items():
                    if isinstance(obj, dict):
                        obj = dict(obj)
                        obj.setdefault('id', cid)
                    accept(obj, 'user-collections.' + str(cid))
    except (OSError, ValueError):
        pass
    return [found[cid] for cid in order]

def _steam_local_index(root, uid):
    """无 Web API Key 时的本机兜底索引：已安装清单、appinfo、本地配置与 Steam 分类。"""
    names, installed, played, owned = {}, set(), {}, set()
    try:
        names.update(_appinfo_names(os.path.join(root, 'appcache', 'appinfo.vdf')))
    except (OSError, ValueError):
        pass
    manifest_names, manifest_installed = _steam_manifests(root)
    names.update(manifest_names)
    installed |= manifest_installed
    owned |= set(manifest_names)
    try:
        tree = _vdf(os.path.join(root, 'userdata', uid, 'config', 'localconfig.vdf'), 24 * 1024**2)
        apps = tree.get('userlocalconfigstore', {}).get('software', {}).get('valve', {}).get('steam', {}).get('apps', {})
        if isinstance(apps, dict):
            for app, row in apps.items():
                if not re.fullmatch(r'[1-9][0-9]{0,9}', app) or not isinstance(row, dict):
                    continue
                minutes = _number(row.get('playtime'))
                if minutes is not None:
                    played[app] = minutes
                if minutes is not None or row.get('lastplayed'):
                    owned.add(app)
    except (OSError, ValueError):
        pass
    for col in _steam_collections(root, uid):
        owned.update(col.get('ids') or [])
    return {'names': names, 'installed': installed, 'played': played, 'owned': owned}

_TRAINER = 'https://flingtrainer.com/'
_TRAINER_PAGE = re.compile(r'https://flingtrainer\.com/trainer/[a-z0-9][a-z0-9-]{0,180}/\Z',re.I)
_TRAINER_HREF = re.compile(r'<a\b[^>]*?\bhref=["\']([^"\']+)["\']([^>]*)>([^<]{1,300})</a\s*>',re.I)

def _trainer_term(value):
    s = ' '.join(str(value or '').split())
    if not 1 <= len(s) <= 100:
        raise ValueError('请输入 1–100 个搜索字符。')
    return s

def _trainer_web_search(term):
    return _TRAINER + '?' + urlencode({'s':_trainer_term(term)})

def _trainer_results(html):
    rows = []
    seen = set()
    for m in _TRAINER_HREF.finditer(html):
        url, attr, content = m.groups()
        if not _TRAINER_PAGE.fullmatch(url) or not re.search(r'\brel=["\']bookmark["\']',attr,re.I):
            continue
        title = plain(content)
        if url not in seen and title:
            seen.add(url)
            rows.append({'name':title,'url':url})
        if len(rows)>=8:
            break
    return rows

_TRAINER_IMAGE = re.compile(r'https://flingtrainer\.com/wp-content/uploads/[a-zA-Z0-9_./%-]{1,240}\.(?:jpg|jpeg|png|webp)\Z',re.I)
_TRAINER_DOWNLOAD = re.compile(r'https://flingtrainer\.com/downloads/[a-zA-Z0-9_-]{10,120}(?:,{1,2})?/?\Z')
_ZIP_ROWS = re.compile(r'<tr\b[^>]*class=["\']zip["\'][^>]*>([\s\S]{1,3500}?)</tr>', re.I)
_IMG_META = re.compile(r'<meta\s+property=["\']og:image["\']\s+content=["\']([^"\']+)["\']',re.I)
_ANTI = re.compile(r'anti[- ._]*(?:cheat|eac)|bypass|online[- ._]*only|multiplayer',re.I)

def _title_key(title):
    return ''.join(c for c in re.sub(r'\s+trainer\s*$', '',title,flags=re.I).casefold() if c.isalnum())

def _site_get(url, limit, timeout=7, referer=None):
    heads={'User-Agent':'Mozilla/5.0','Accept':'*/*'}
    if referer:
        heads['Referer']=referer
    with build_opener(NoRedirect()).open(Request(url,headers=heads),timeout=timeout) as handle:
        data=handle.read(limit+1)
    if len(data)>limit:
        raise ValueError('下载内容超出大小限制。')
    return data

def _trainer_assets(html):
    image=_IMG_META.search(html)
    image_url=unescape(image[1]) if image else ''
    if not _TRAINER_IMAGE.fullmatch(image_url) or '..' in image_url or '%' in image_url:
        image_url=''
    packages=[]
    for m in _ZIP_ROWS.finditer(html):
        for url, attr, label in _TRAINER_HREF.findall(m[1]):
            if not _TRAINER_DOWNLOAD.fullmatch(url) or 'attachment-link' not in m[1]:
                continue
            title=plain(label)
            if not title or _ANTI.search(title):
                continue
            date=re.search(r'\b20[0-9]{2}-[0-9]{2}-[0-9]{2}\b',m[1])
            packages.append({'name':title,'url':url,'date':date[0] if date else ''})
            break
        if len(packages)>=4:
            break
    return image_url, packages

def _cover_bytes(raw):
    if raw.startswith(b'\xff\xd8\xff'):return 'image/jpeg'
    if raw.startswith(b'\x89PNG\r\n\x1a\n'):return 'image/png'
    if raw[:4]==b'RIFF' and raw[8:12]==b'WEBP':return 'image/webp'
    return None

def fetch_trainers(term):
    html=_site_get(_trainer_web_search(term),2_000_000).decode('utf-8','replace')
    key=_title_key(term)
    matching=[r for r in _trainer_results(html) if key and _title_key(r['name'])==key]
    if not matching:
        return {'status':'ok','items':[]}
    candidate=matching[0]
    # Only fetch the exact title's public author page, no similarly-named titles.
    post=_site_get(candidate['url'],2_500_000).decode('utf-8','replace')
    image_url,packages=_trainer_assets(post)
    cover=''
    if image_url:
        try:
            image=_site_get(image_url,500_000)
            mime=_cover_bytes(image)
            if mime:
                cover='data:'+mime+';base64,'+base64.b64encode(image).decode('ascii')
        except (OSError,ValueError):
            pass
    return {'status':'ok','items':[dict(candidate,cover=cover,packages=packages)]}

# 标题里的英文逗号（如 40,000）会同时出现在发布包及其对应的文件名中。
_PUBLISHED_STEM = r'[A-Za-z0-9_.,+ ()-]{1,180}'
_PUBLISHED_FILE = re.compile(
    r'/wp-content/uploads/([0-9]{4}/[0-9]{2}/' + _PUBLISHED_STEM + r'\.(?:zip|exe))\Z', re.I)
_FILE_LIMIT=24*1024**2
_REDIRECTS=(301,302,303,307,308)


def _official_redirect(current, exc):
    try:
        loc=exc.headers.get('Location')
        if exc.code not in _REDIRECTS or not loc:
            raise exc
        target=urlsplit(urljoin(current,loc))
        if target.scheme!='https' or target.netloc!='flingtrainer.com' or target.fragment:
            raise ValueError('作者站返回了非官方的下载地址，已停止。')
        return target
    finally:
        exc.close()


def _is_windows_exe(raw):
    if len(raw)<64 or raw[:2]!=b'MZ':
        return False
    pe=int.from_bytes(raw[60:64],'little')
    if not 64<=pe<=len(raw)-26 or raw[pe:pe+4]!=b'PE\x00\x00':
        return False
    head=raw[pe+4:pe+24]
    flags=int.from_bytes(head[18:20],'little')
    optional=int.from_bytes(head[16:18],'little')
    return bool(flags&2 and not flags&0x2000 and 2<=optional<=len(raw)-pe-24
                and raw[pe+24:pe+26] in (b'\x0b\x01',b'\x0b\x02'))


def _prepare_trainer_file(link,referer,name):
    if not _TRAINER_DOWNLOAD.fullmatch(link) or not _TRAINER_PAGE.fullmatch(referer):
        raise ValueError('不是受支持的作者下载地址。')
    url=link
    published=None
    for hop in range(3):
        try:
            raw=_site_get(url,_FILE_LIMIT,timeout=12,referer=referer)
            break
        except HTTPError as exc:
            target=_official_redirect(url,exc)
            if hop==0 and target.path=='/download-trainer.php':
                parts=parse_qs(target.query,keep_blank_values=True,max_num_fields=3)
                paths=parts.get('path',[])
                if set(parts)=={'path'} and len(paths)==1 and '..' not in paths[0] and not _ANTI.search(paths[0]):
                    published=_PUBLISHED_FILE.fullmatch(paths[0])
                if published:
                    url=target.geturl()
                    continue
            if hop==1 and published and not target.query:
                newpath=unquote(target.path,errors='strict')
                relative=published[1]
                direct='/wp-content/uploads/'+relative
                mirror='/wp-content/uploads/trainer-files/'+relative
                child=newpath.removeprefix(mirror+'/') if newpath.startswith(mirror+'/') else ''
                valid_child=(bool(re.fullmatch(_PUBLISHED_STEM + r'\.exe',child,re.I))
                             and '..' not in child and not _ANTI.search(child)
                             and relative.lower().endswith('.zip'))
                if newpath in (direct,mirror) or valid_child:
                    url=target.geturl()
                    continue
            raise ValueError('作者站的下载跳转格式不受支持，已停止。')
    else:
        raise ValueError('下载跳转次数过多。')
    if raw.startswith(b'PK\x03\x04') and zipfile.is_zipfile(io.BytesIO(raw)):
        extension='.zip'
    elif _is_windows_exe(raw):
        extension='.exe'
    else:
        raise ValueError('作者站未返回有效的 EXE 或 ZIP。')
    target_path=urlsplit(url).path.lower()
    if target_path.endswith('.exe') and extension!='.exe':
        raise ValueError('下载地址为 EXE，但返回的文件格式不符。')
    stem=re.sub(r'\.(?:zip|exe)$','',name,flags=re.I)
    safe=re.sub(r'[^a-zA-Z0-9_.,+ -]+','_',stem)[:125].strip(' .') or 'FLiNG-trainer'
    return {'status':'prepared','name':safe+extension,'extension':extension,'raw':raw,'source':url}


def _write_trainer_file(prepared,destination,mark=False):
    if os.path.splitext(destination)[1].lower()!=prepared['extension'] or os.path.isdir(destination):
        raise ValueError('保存文件的扩展名与下载内容不一致。')
    raw=prepared['raw']
    with open(destination,'xb') as f:
        f.write(raw)
    source_mark=False
    if os.name=='nt' and mark:
        try:
            with open(destination+':Zone.Identifier','w',encoding='ascii') as zone:
                zone.write('[ZoneTransfer]\r\nZoneId=3\r\nHostUrl='+prepared['source']+'\r\n')
            source_mark=True
        except OSError:
            pass
    return {'status':'ok','name':os.path.basename(destination),'bytes':len(raw),'sourceMark':source_mark}

def fetch_trainer_name(id_):
    data=steam_json('https://store.steampowered.com/api/appdetails',{'appids':id_,'l':'english'})
    row=data.get(id_,{})
    title=plain((row.get('data') or {}).get('name')) if row.get('success') else ''
    return {'status':'ok','name':title} if title else {'status':'missing'}

_STEAM64_BASE = 76561197960265728
_VDF_TOKEN = re.compile(r'//[^\r\n]*|"(?:\\.|[^"\\])*"|[{}]|[^\s"{}]+')
_DECIMAL = re.compile(r'[0-9]{1,12}\Z')

def _number(value, max_value=2**32-1):
    if isinstance(value, str) and _DECIMAL.fullmatch(value):
        n = int(value)
        return n if 0 <= n <= max_value else None
    return None

def _vdf(path, limit, fold=True):
    with open(path, 'rb') as f:
        data = f.read(limit + 1)
    if len(data) > limit:
        raise ValueError('Steam config too large')
    if data.startswith((b'\xff\xfe', b'\xfe\xff')):
        raw = data.decode('utf-16')
    else:
        raw = data.decode('utf-8-sig', errors='replace')
    stack = [{}]
    key = None
    for idx, match in enumerate(_VDF_TOKEN.finditer(raw)):
        if idx > 900_000:
            raise ValueError('Steam config has too many items')
        text = match[0]
        if text.startswith('//') or text.startswith('[$') or text.startswith('[!$'):
            continue
        if text == '{':
            if key is None or len(stack) >= 64:
                raise ValueError('Invalid Steam config nesting')
            child = {}
            stack[-1][key] = child
            stack.append(child)
            key = None
        elif text == '}':
            if key is not None or len(stack) < 2:
                raise ValueError('Invalid Steam config')
            stack.pop()
        else:
            if text.startswith('"'):
                text = re.sub(r'\\(["\\])', r'\1', text[1:-1])
            if key is None:
                key = text.casefold() if fold else text
            else:
                stack[-1][key] = text
                key = None
    if len(stack) != 1 or key is not None:
        raise ValueError('Incomplete Steam config')
    return stack[0]

def _reg_val(path, name, hklm=False):
    if os.name != 'nt':
        return None
    import winreg
    hive = winreg.HKEY_LOCAL_MACHINE if hklm else winreg.HKEY_CURRENT_USER
    for flags in (0, winreg.KEY_WOW64_32KEY, winreg.KEY_WOW64_64KEY):
        try:
            with winreg.OpenKey(hive, path, 0, winreg.KEY_READ | flags) as key:
                return winreg.QueryValueEx(key, name)[0]
        except OSError:
            continue
    return None

# stplug-in 里 .o 的 RC4 密钥缓存。放在模块级，插件重载时一起重置。
_o_key_cache = {'value': b''}
_o_diag = {'tried': 0}


def _steam_root():
    if os.name != 'nt':
        return None
    opts = (_reg_val(r'Software\Valve\Steam', 'SteamPath'),
            _reg_val(r'Software\Valve\Steam', 'InstallPath', True),
            os.path.join(os.environ.get('ProgramFiles(x86)', r'C:\Program Files (x86)'), 'Steam'),
            os.path.join(os.environ.get('ProgramFiles', r'C:\Program Files'), 'Steam'))
    for p in opts:
        if isinstance(p, str) and re.match(r'^[a-z]:[/\\]', p, re.I) and os.path.isfile(os.path.join(p,'steam.exe')):
            return os.path.normpath(p)
    return None

def _local_account(root, active):
    if type(active) is int and active != 0:
        # Registry REG_DWORD can be surfaced as a signed value by some hosts.
        if -2**31 <= active <= 2**32-1:
            return str(active & 0xffffffff), 'active'
    try:
        users = _vdf(os.path.join(root,'config','loginusers.vdf'), 2*1024**2).get('users',{})
    except (OSError, ValueError):
        return None, None
    matches = []
    if isinstance(users,dict):
        for steam64, user in users.items():
            if not re.fullmatch(r'[0-9]{17}', steam64) or not isinstance(user,dict):
                continue
            uid = int(steam64) - _STEAM64_BASE
            if 1 <= uid <= 2**32-1 and user.get('mostrecent') == '1':
                matches.append(str(uid))
    # Do not guess or aggregate across family members.
    return (matches[0], 'recent') if len(matches) == 1 else (None, None)

def _extract_playtimes(tree):
    data = tree
    for name in ('userlocalconfigstore','software','valve','steam','apps'):
        data = data.get(name) if isinstance(data,dict) else None
        if data is None:
            return {}
    out = {}
    if isinstance(data,dict):
        for app, row in data.items():
            if not isinstance(row,dict) or not re.fullmatch(r'[1-9][0-9]{0,9}',app) or int(app)>2**32-1:
                continue
            total = _number(row.get('playtime'))
            recent = _number(row.get('playtime2wks'))
            last = _number(row.get('lastplayed'), 4_102_444_800)
            if total is not None or recent is not None or last:
                out[app] = (total, recent, last if last else None)
    return out

_HISTORY_TIME = rb'^\[([0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2})\] '
_HISTORY_ACCOUNT = re.compile(_HISTORY_TIME + rb'\[([A-Za-z ]+),[^\]]{0,48}\] \[U:1:([0-9]{1,10})\]')
_HISTORY_GAME = re.compile(_HISTORY_TIME + rb'(?:AppID|Game) ([1-9][0-9]{0,9}) (adding PID|no longer tracking PID|going away; no longer tracking PID) ([0-9]+)\b')
_HISTORY_REMOVE = re.compile(_HISTORY_TIME + rb'Remove ([1-9][0-9]{0,9}) from running list\b')
_HISTORY_RESET = re.compile(_HISTORY_TIME + rb'Client version')


def _history_files(root, kind):
    result = []
    for ext in ('.previous.txt', '.txt'):
        path = os.path.join(root, 'logs', kind + '_log' + ext)
        try:
            info = os.stat(path)
        except FileNotFoundError:
            continue
        result.append((path, info.st_size, info.st_mtime_ns))
    return result


def _history_prefixes(files):
    # 只解析固定格式的事件前缀；不保存命令行、路径或连接详情。
    for path, size, _ in files:
        with open(path, 'rb') as stream:
            if size > 8 * 1024**2:
                stream.seek(size - 8 * 1024**2)
                stream.readline()
            for line in stream:
                if line.startswith(b'['):
                    yield line[:128]


def _history_index(uid, accounts, games):
    """按已确认的账号区间匹配 Steam 进程，在同一 AppID 内合并重叠时段。"""
    from bisect import bisect_right
    from datetime import datetime, timedelta
    owner = uid.encode('ascii')
    changes = []
    for line in _history_prefixes(accounts):
        match = _HISTORY_ACCOUNT.match(line)
        if match:
            current = match[2] == b'Logged On' and match[3] == owner
        else:
            match = _HISTORY_RESET.match(line)
            if not match:
                continue
            current = False
        if current != bool(len(changes) % 2):
            if changes and match[1] < changes[-1]:
                # 日志时钟倒退时，放弃存在歧义的旧区段。
                changes.clear()
                if not current:
                    continue
            changes.append(match[1])
    if not changes:
        return None, {}, {}

    first = None
    opened, intervals = {}, {}

    def finish(app, pid, stamp):
        start = opened.get(app, {}).pop(pid, None)
        if start is None or start >= stamp:
            return
        # 账号切换、重新登录、缺少一端的记录都不拼接。
        slot = bisect_right(changes, start)
        if slot % 2 and slot == bisect_right(changes, stamp):
            intervals.setdefault(app, []).append((start, stamp))

    for line in _history_prefixes(games):
        event = _HISTORY_GAME.match(line)
        if event:
            stamp, app, action, pid = event.groups()
            first = first or stamp
            if action == b'adding PID':
                opened.setdefault(app, {}).setdefault(pid, stamp)
            else:
                finish(app, pid, stamp)
        elif _HISTORY_RESET.match(line):
            opened.clear()
        else:
            gone = _HISTORY_REMOVE.match(line)
            if gone:
                for pid in list(opened.get(gone[2], {})):
                    finish(gone[2], pid, gone[1])
    if not first:
        return None, {}, {}
    since = max(first, changes[0])[:10].decode('ascii')
    result = {}
    starts = {}
    for app, times in intervals.items():
        merged = []
        for start, end in sorted(times):
            if merged and start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        hours = {}
        start_days = []
        for start, end in merged:
            try:
                cur, stop = (datetime.fromisoformat(t.decode('ascii')) for t in (start, end))
            except ValueError:
                continue
            if stop - cur > timedelta(days=31) or stop.year >= 9999:
                continue
            start_days.append(start[:10].decode('ascii'))
            while cur < stop:
                boundary = cur.replace(minute=0, second=0) + timedelta(hours=1)
                until = min(boundary, stop)
                slots = hours.setdefault(cur.date().isoformat(), {})
                key = str(cur.hour)
                slots[key] = slots.get(key, 0) + int((until - cur).total_seconds())
                cur = until
        if hours:
            name = app.decode('ascii')
            result[name] = hours
            starts[name] = start_days
    return since, result, starts


def _local_history(root, uid, app, snapshot):
    """仅本机内存缓存。缺失的日志不影响累计时长和两周总量。"""
    try:
        accounts = _history_files(root, 'connection')
        games = _history_files(root, 'gameprocess')
        if not accounts or not games:
            return None
        key = (uid, accounts, games)
        if snapshot.get('historyKey') != key:
            since, index, starts = _history_index(uid, accounts, games)
            snapshot.update(historyKey=key, historySince=since, historyDays=index, historyStarts=starts)
        if snapshot['historySince']:
            result = {'from': snapshot['historySince'], 'today': time.strftime('%Y-%m-%d')}
            if app:
                result['seconds'] = {day: sum(slots.values()) for day, slots in
                                     snapshot['historyDays'].get(app, {}).items()}
            return result
    except (OSError, ImportError, ValueError, OverflowError):
        pass
    return None


def _local_read(id_, root, active, snapshot):
    if not root:
        return {'status':'steam_not_found'}
    uid, source = _local_account(root, active)
    if not uid:
        return {'status':'local_account_unknown'}
    extra = {'history': _local_history(root, uid, id_, snapshot)} if id_ else {}
    path = os.path.join(root,'userdata',uid,'config','localconfig.vdf')
    try:
        stat = os.stat(path)
        stamp = (path, stat.st_size, stat.st_mtime_ns)
        if snapshot.get('stamp') != stamp:
            data = _extract_playtimes(_vdf(path, 24*1024**2))
            snapshot.update(stamp=stamp,records=data)
        data = snapshot['records']
    except FileNotFoundError:
        return dict(extra, status='local_cache_missing')
    except (OSError, ValueError):
        return dict(extra, status='local_read_error')
    meta = dict(extra, accountSource=source, updatedAt=int(stat.st_mtime))
    if id_:
        if id_ not in data:
            return dict(meta,status='local_no_record')
        total,recent,last = data[id_]
        return dict(meta,status='ok',minutes=total,recentMinutes=recent,lastPlayed=last)
    total = [t for t,_,_ in data.values() if t is not None]
    recent = [r for _,r,_ in data.values() if r is not None]
    return dict(meta,status='ok',totalMinutes=sum(total) if total else None,
                recentMinutes=sum(recent) if recent else None, recordedApps=len(data))

# ---------------------------------------------------------------- 本地存档
# 仅确认恢复时回写 userdata；浏览和备份不更改原件，不执行存档里的文件。
# 存档位置以 <Steam>/userdata/<SteamID3>/<AppID>/remotecache.vdf 为准；
# 记录里的 root 数字按 ERemoteStorageFileRoot 映射到真实根目录（安装目录、文档、AppData 等）。
_SAVE_SKIP = frozenset(('config', 'ugc', 'ugcmsgcache', 'ugsmsgcache', 'querycache',
                        'inventorymsgcache', 'gamerecordings', 'screenshots', 'stats',
                        '7', '760'))
_SAVE_WALK_LIMIT = 20000
_SAVE_BACKUP_LIMIT = 512 * 1024**2      # 单个游戏超过这个体积先让用户确认
_SAVE_RESTORE_LIMIT = 2 * 1024**3
_SAVE_ZIP = re.compile(r'([1-9][0-9]{0,9})_([0-9]{1,12})_([0-9]{8}-[0-9]{6})(_pre)?(?:_[0-9]+)?\.zip')
_APPINFO_SIG = b'\x00\x00\x00\x00\x00\x02\x01\x00\x00\x00'
_APPINFO_CACHE = {'stamp': None, 'names': {}}
_GENRES = {1:'动作', 2:'策略', 3:'角色扮演', 4:'休闲', 9:'竞速', 18:'体育',
           23:'独立', 25:'冒险', 28:'模拟', 29:'大型多人在线', 37:'免费游玩', 70:'抢先体验'}
_COVER_CACHE = {'order': [], 'map': {}}


def _appinfo_names(path):
    """从 Steam 的 appcache/appinfo.vdf 读本机已知的全部游戏名。

    这是二进制 KV：v29 头部之后是 68 字节的条目头 + 一段二进制键值，
    键名换成了文件尾的字符串表索引，所以先读表再解。解析失败时静默降级，
    调用方还有 appmanifest 和「AppID 数字」两级兜底。
    """
    try:
        stat = os.stat(path)
    except OSError:
        return {}
    stamp = (path, stat.st_size, stat.st_mtime_ns)
    if _APPINFO_CACHE.get('stamp') == stamp:
        return _APPINFO_CACHE['names']
    names, genres, kinds, platforms = {}, {}, {}, {}
    try:
        with open(path, 'rb') as handle:
            data = handle.read(160 * 1024**2)
        if len(data) < 1024 or struct.unpack_from('<I', data, 0)[0] != 0x07564429:
            raise ValueError('unsupported appinfo')
        offset = struct.unpack_from('<Q', data, 8)[0]
        start = data.find(b'appinfo\x00', offset if 0 < offset < len(data) else 0)
        if start < 0:
            raise ValueError('missing string table')
        table, pos = [], start
        while pos < len(data):
            end = data.find(b'\x00', pos)
            if end < 0:
                break
            word = data[pos:end]
            if len(word) > 200:
                break
            table.append(word.decode('utf-8', 'replace'))
            pos = end + 1

        def key_of(index):
            return table[index] if 0 <= index < len(table) else ''

        def parse(buf, pos, end, depth=0):
            if depth > 48:
                raise ValueError('too deep')
            out = {}
            while pos < end:
                kind = buf[pos]
                pos += 1
                if kind == 0x08:
                    return out, pos
                if pos + 4 > end:
                    raise ValueError('truncated key')
                name = key_of(struct.unpack_from('<I', buf, pos)[0])
                pos += 4
                if kind == 0x00:
                    value, pos = parse(buf, pos, end, depth + 1)
                elif kind == 0x01:
                    stop = buf.index(b'\x00', pos)
                    value = buf[pos:stop].decode('utf-8', 'replace')
                    pos = stop + 1
                elif kind == 0x02:
                    value = struct.unpack_from('<i', buf, pos)[0]
                    pos += 4
                elif kind == 0x03:
                    value = struct.unpack_from('<f', buf, pos)[0]
                    pos += 4
                elif kind == 0x07:
                    value = struct.unpack_from('<Q', buf, pos)[0]
                    pos += 8
                elif kind == 0x0a:
                    value = struct.unpack_from('<q', buf, pos)[0]
                    pos += 8
                elif kind == 0x06:
                    value = struct.unpack_from('<I', buf, pos)[0]
                    pos += 4
                else:
                    raise ValueError('kv type %d' % kind)
                if depth < 20:
                    out[name] = value
            return out, pos

        total, pos = len(data), 0
        while True:
            start = data.find(_APPINFO_SIG, pos)
            if start < 0 or start < 68:
                break
            pos = start + 1
            head = start - 68
            app = struct.unpack_from('<I', data, start + 10)[0]
            size = struct.unpack_from('<I', data, head + 4)[0]
            if not 0 < app <= 2**32 - 1 or not 8 <= size <= 3_000_000 or size > total - start:
                continue
            if app in names:
                continue
            try:
                tree, _ = parse(data[start:start + size], 0, size)
            except (ValueError, IndexError, struct.error):
                continue
            info = tree.get('appinfo')
            common = info.get('common') if isinstance(info, dict) else None
            label = common.get('name') if isinstance(common, dict) else None
            if isinstance(label, str) and label.strip():
                names[app] = label.strip()[:200]
                kind = str(common.get('type') or '').casefold()
                kinds[str(app)] = kind
                supported = _rm_platforms(common.get('oslist'))
                if supported:
                    platforms[str(app)] = supported
                ids = common.get('genres')
                codes = [common.get('primary_genre')]
                if isinstance(ids, dict):
                    codes.extend(ids.values())
                tags = list(dict.fromkeys(_GENRES[int(code)] for code in codes
                            if re.fullmatch(r'[0-9]{1,3}', str(code)) and int(code) in _GENRES))
                special = {'application':'软件','tool':'工具','demo':'试玩版','dlc':'扩展内容'}.get(kind)
                if special:
                    tags.insert(0, special)
                if tags:
                    genres[str(app)] = tags
    except (OSError, ValueError, MemoryError, struct.error):
        names, genres, kinds, platforms = {}, {}, {}, {}
    _APPINFO_CACHE.update(stamp=stamp, names=names, genres=genres, kinds=kinds, platforms=platforms)
    return names


def _manifest_names(root):
    """已安装游戏直接读 appmanifest_*.acf 的 name，作为第二来源。"""
    out = {}
    if not root:
        return out
    try:
        with os.scandir(os.path.join(root, 'steamapps')) as it:
            entries = [e for e in it if e.name.startswith('appmanifest_') and e.name.endswith('.acf')]
    except OSError:
        return out
    for entry in entries[:400]:
        try:
            tree = _vdf(entry.path, 512 * 1024).get('appstate', {})
        except (OSError, ValueError):
            continue
        if not isinstance(tree, dict):
            continue
        app = tree.get('appid')
        name = tree.get('name')
        if isinstance(app, str) and re.fullmatch(r'[1-9]\d{0,9}', app) and isinstance(name, str) and name.strip():
            out[app] = name.strip()[:200]
    return out


def _login_users(root):
    """SteamID3 → 本机昵称。"""
    out = {}
    if not root:
        return out
    try:
        users = _vdf(os.path.join(root, 'config', 'loginusers.vdf'), 2 * 1024**2).get('users', {})
    except (OSError, ValueError):
        return out
    if isinstance(users, dict):
        for steam64, row in users.items():
            if not re.fullmatch(r'[0-9]{17}', steam64) or not isinstance(row, dict):
                continue
            uid = int(steam64) - _STEAM64_BASE
            if 1 <= uid <= 2**32 - 1:
                out[str(uid)] = str(row.get('personaname') or '')[:55]
    return out


def _linked(path):
    # Windows 目录联接不一定被 islink 识别。
    try:
        return os.path.islink(path) or bool(getattr(os.lstat(path), 'st_file_attributes', 0) & 0x400)
    except FileNotFoundError:
        return False


def _save_files(base, strict=False):
    """浏览跳过不可读项目；备份遇错即停止，避免生成缺文件的副本。"""
    def on_error(error):
        if strict:
            raise error
    count = 0
    for parent, dirs, files in os.walk(base, onerror=on_error, followlinks=False):
        for name in list(dirs):
            if _linked(os.path.join(parent, name)):
                if strict:
                    raise ValueError('目录包含链接，已停止备份。')
                dirs.remove(name)
        for name in files:
            path = os.path.join(parent, name)
            try:
                if _linked(path) or not os.path.isfile(path):
                    if strict:
                        raise ValueError('发现链接或非常规文件，已停止备份。')
                    continue
                info = os.stat(path, follow_symlinks=False)
            except OSError as error:
                on_error(error)
                continue
            count += 1
            if count > _SAVE_WALK_LIMIT:
                if strict:
                    raise ValueError('文件超过单份备份上限（20000 个），请手动备份。')
                return
            yield path, info


def _measure(path):
    files, size, updated = 0, 0, 0
    for _, info in _save_files(path):
        files += 1
        size += info.st_size
        updated = max(updated, int(info.st_mtime))
    return files, size, updated


def _safe_rel(value):
    """只接受纯相对路径：拒绝盘符、绝对路径、.. 和反斜杠以外的花招。"""
    text = str(value or '').replace('\\', '/')
    if not text:
        return []
    parts = text.split('/')
    if len(parts) > 24:
        raise ValueError('目录层级过深')
    for part in parts:
        if (not part or part.endswith(('.', ' ')) or len(part) > 255
                or re.search(r'[<>:"|?*\x00-\x1f]', part)
                or re.fullmatch(r'CON|PRN|AUX|NUL|CONIN\$|CONOUT\$|(?:COM|LPT)[0-9¹²³]',
                                part.split('.')[0].rstrip(), re.I)):
            raise ValueError('非法路径')
    return parts


def _inside(base, *parts):
    target = os.path.abspath(base)
    for part in parts:
        if _safe_rel(part) != [part]:
            raise ValueError('非法路径')
        target = os.path.join(target, part)
        if _linked(target):
            raise ValueError('为保护原件，请选择实际目录而非链接。')
    root = os.path.normcase(os.path.realpath(base))
    real = os.path.normcase(os.path.realpath(target))
    if os.path.commonpath([root, real]) != root:
        raise ValueError('路径超出存档目录。')
    return target


def _separate(root, out):
    if not root or not out:
        return
    a, b = (os.path.normcase(os.path.realpath(x)) for x in (root, out))
    if os.path.splitdrive(a)[0] == os.path.splitdrive(b)[0] and os.path.commonpath([a, b]) in (a, b):
        raise ValueError('备份目录和 userdata 有重叠，请分开存放。')


def _shrink(raw, width=240, height=320):
    """把竖版封面缩到卡片尺寸再转 data URI，避免 121 张原图同时进渲染层。"""
    try:
        from PIL import Image
        image = Image.open(io.BytesIO(raw))
        image.thumbnail((width, height), Image.LANCZOS)
        buffer = io.BytesIO()
        image.convert('RGB').save(buffer, 'JPEG', quality=78, optimize=True)
        return buffer.getvalue()
    except Exception:
        return None


# ------------------------------------------------------------ 存档根路径解析
# remotecache.vdf 的 "root" 是 ERemoteStorageFileRoot 数字枚举，记录里的键是
# 相对该根目录的文件路径；根目录并不都在 userdata 里（root 1 是游戏安装目录，
# 12 是 LocalLow，3/4 是 AppData 等）。这里只读解析配置并映射路径。
_SAVE_ROOT_LABELS = {
    '0': 'Steam 云存档 (userdata/remote)',
    '1': '游戏安装目录',
    '2': '我的文档',
    '3': 'AppData\\Local',
    '4': 'AppData\\Roaming',
    '5': 'SteamUserBaseStorage（未公开）',
    '6': '用户主目录 (Mac)',
    '7': 'Application Support (Mac)',
    '8': '文稿 (Mac)',
    '9': '保存的游戏',
    '10': 'ProgramData',
    '11': 'Steam Cloud 文档',
    '12': 'AppData\\LocalLow',
    '13': '缓存目录 (Mac)',
    '14': '用户主目录 (Linux)',
    '15': 'XDG 数据目录 (Linux)',
    '16': 'XDG 配置目录 (Linux)',
    '17': 'Android 存储（不支持）',
    '18': '用户主目录',
}
_SAVE_ROOT_UNRESOLVED = frozenset(('5', '17'))


def _save_root_label(root_id):
    return _SAVE_ROOT_LABELS.get(str(root_id), 'Root %s' % root_id)


def _expand_env_path(value):
    if not isinstance(value, str) or not value.strip():
        return ''
    return os.path.normpath(os.path.expandvars(value.strip().strip('"')))


def _save_documents_dir(profile):
    if os.name == 'nt':
        raw = _reg_val(r'Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders', 'Personal')
        if isinstance(raw, str) and raw.strip():
            path = _expand_env_path(raw)
            if os.path.isdir(path):
                return path
    for name in ('Documents', 'My Documents'):
        path = os.path.join(profile, name)
        if os.path.isdir(path):
            return path
    return os.path.join(profile, 'Documents')


def _save_env_dirs():
    profile = _expand_env_path(os.environ.get('USERPROFILE') or os.path.expanduser('~'))
    local = _expand_env_path(os.environ.get('LOCALAPPDATA') or '')
    if not local:
        raw = _reg_val(r'Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders', 'Local AppData') if os.name == 'nt' else None
        local = _expand_env_path(raw) if isinstance(raw, str) and raw else os.path.join(profile, 'AppData', 'Local')
    roaming = _expand_env_path(os.environ.get('APPDATA') or '')
    if not roaming:
        raw = _reg_val(r'Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders', 'AppData') if os.name == 'nt' else None
        roaming = _expand_env_path(raw) if isinstance(raw, str) and raw else os.path.join(profile, 'AppData', 'Roaming')
    docs = _save_documents_dir(profile)
    clean_local = local.rstrip('\\/')
    parent = os.path.dirname(clean_local)
    if os.path.basename(clean_local).casefold() == 'local' and parent:
        local_low = os.path.join(parent, 'LocalLow')
    else:
        local_low = os.path.join(profile, 'AppData', 'LocalLow')
    program = _expand_env_path(os.environ.get('PROGRAMDATA') or '')
    if not program:
        program = os.path.join(os.environ.get('SystemDrive', 'C:') + os.sep, 'ProgramData')
    return {'profile': profile, 'documents': docs, 'local': local, 'roaming': roaming,
            'local_low': local_low, 'saved_games': os.path.join(profile, 'Saved Games'),
            'program_data': program}


def _save_env_root_base(root_id, envdirs):
    if str(root_id) in _SAVE_ROOT_UNRESOLVED:
        return ''
    keys = {'2': 'documents', '3': 'local', '4': 'roaming', '6': 'profile', '7': 'roaming',
            '8': 'documents', '9': 'saved_games', '10': 'program_data', '12': 'local_low',
            '13': 'local', '14': 'profile', '15': 'local', '16': 'roaming', '18': 'profile'}
    key = keys.get(str(root_id))
    return envdirs.get(key, '') if key else ''


def _steam_manifest_map(steam_root):
    """appid -> {'name', 'lib', 'dir'}；跨所有库目录读 appmanifest_*.acf。"""
    out = {}
    if not steam_root:
        return out
    for base in _steam_library_folders(steam_root):
        try:
            with os.scandir(os.path.join(base, 'steamapps')) as it:
                entries = [e for e in it if e.name.startswith('appmanifest_') and e.name.endswith('.acf')]
        except OSError:
            continue
        for entry in entries[:800]:
            try:
                tree = _vdf(entry.path, 512 * 1024).get('appstate', {})
            except (OSError, ValueError):
                continue
            if not isinstance(tree, dict):
                continue
            app = tree.get('appid')
            if not (isinstance(app, str) and re.fullmatch(r'[1-9]\d{0,9}', app) and int(app) <= 4294967295):
                continue
            name = tree.get('name')
            folder = tree.get('installdir')
            item = {'name': name.strip()[:200] if isinstance(name, str) and name.strip() else '',
                    'lib': base, 'dir': ''}
            if isinstance(folder, str) and folder.strip():
                try:
                    parts = _safe_rel(folder.strip())
                    if parts:
                        item['dir'] = os.path.join(base, 'steamapps', 'common', *parts)
                except ValueError:
                    pass
            out[app] = item
    return out


def _common_game_dirs(steam_root):
    """所有库的 steamapps/common/* 目录；SteamUnlock 解锁的游戏常没有 appmanifest，用得上。"""
    dirs = []
    if not steam_root:
        return dirs
    for base in _steam_library_folders(steam_root):
        common = os.path.join(base, 'steamapps', 'common')
        try:
            with os.scandir(common) as it:
                for entry in it:
                    if entry.is_dir(follow_symlinks=False) and not _linked(entry.path):
                        dirs.append(entry.path)
        except OSError:
            continue
    return dirs[:600]


def _steam_user_names(root):
    """SteamID3 -> {'account': 登录名, 'persona': 昵称}。"""
    out = {}
    if not root:
        return out
    try:
        users = _vdf(os.path.join(root, 'config', 'loginusers.vdf'), 2 * 1024**2).get('users', {})
    except (OSError, ValueError):
        return out
    if isinstance(users, dict):
        for steam64, row in users.items():
            if not re.fullmatch(r'[0-9]{17}', steam64) or not isinstance(row, dict):
                continue
            uid = int(steam64) - _STEAM64_BASE
            if 1 <= uid <= 2**32 - 1:
                out[str(uid)] = {
                    'account': str(row.get('accountname') or '').strip()[:60],
                    'persona': str(row.get('personaname') or '').strip()[:60],
                }
    return out


def _save_rel_parts(value):
    text = str(value or '').replace('\\', '/').strip().lstrip('/')
    parts = _safe_rel(text)
    if not parts:
        raise ValueError('非法存档路径')
    return parts


def _remote_cache_entries(path, app):
    """读 remotecache.vdf；保留文件路径大小写。读不到返回 None。"""
    try:
        tree = _vdf(path, 4 * 1024**2, fold=False)
    except (OSError, ValueError):
        return None
    inner = None
    for key, value in tree.items():
        if isinstance(value, dict) and (inner is None or str(key).casefold() == str(app).casefold()):
            inner = value
            if str(key).casefold() == str(app).casefold():
                break
    if not isinstance(inner, dict):
        return None
    rows = []
    for rel, meta in inner.items():
        if not isinstance(meta, dict):
            continue
        low = {str(k).casefold(): v for k, v in meta.items()}
        rid = str(low.get('root') or '').strip()
        if not re.fullmatch(r'[0-9]{1,2}', rid):
            continue
        rows.append({'rel': str(rel), 'root': str(int(rid))})
    return rows


def _resolve_game_install(app, rels, manifests, common_dirs):
    """root 1：优先 appmanifest 的 installdir；没有清单时在 common 目录里按记录路径匹配。"""
    def hits_in(folder):
        hits = 0
        for rel, parts in rels[:12]:
            try:
                if os.path.isfile(os.path.join(folder, *parts)):
                    hits += 1
            except OSError:
                pass
        return hits

    info = manifests.get(str(app)) or {}
    guess = info.get('dir') or ''
    if guess and os.path.isdir(guess):
        if hits_in(guess) or not rels:
            return guess
    best, score = '', 0
    for folder in common_dirs:
        count = hits_in(folder)
        if count > score:
            score, best = count, folder
            if score >= min(len(rels), 12):
                break
    if best and score:
        return best
    if guess and os.path.isdir(guess):
        return guess
    return ''


def _resolve_cloud_docs(account, app, rels, steam, users, names):
    """root 11：文档\\Steam Cloud\\<Steam账号>\\<游戏名>\\；按实际存在的候选目录命中。"""
    envdirs = _save_env_dirs()
    base = os.path.join(envdirs['documents'], 'Steam Cloud')
    info = users.get(str(account)) or {}
    uname = str(info.get('account') or info.get('persona') or account)

    def clean(value, fallback):
        text = re.sub(r'[\\/:*?"<>|]', '_', str(value or '')).strip()[:100]
        return text or str(fallback)

    gname = ''
    try:
        gname = str(names.get(int(app)) or '')
    except (TypeError, ValueError):
        gname = ''
    candidates = [os.path.join(base, clean(uname, account), clean(gname, app)),
                  os.path.join(base, clean(uname, account)), base]
    if rels:
        for cand in candidates:
            for rel, parts in rels[:12]:
                try:
                    if os.path.isfile(os.path.join(cand, *parts)):
                        return cand
                except OSError:
                    continue
    return candidates[0]


def _save_plan(userdata, steam, account, app, manifests=None, common_dirs=None, users=None, names=None):
    """按一个账号+AppID 的 remotecache.vdf 生成存档清单（只统计本地真实存在的文件）。"""
    if manifests is None:
        manifests = _steam_manifest_map(steam) if steam else {}
    if common_dirs is None:
        common_dirs = _common_game_dirs(steam) if steam else []
    if users is None:
        users = _steam_user_names(steam) if steam else {}
    if names is None:
        names = _appinfo_names(os.path.join(steam, 'appcache', 'appinfo.vdf')) if steam else {}
        for key, item in manifests.items():
            if item.get('name') and int(key) not in names:
                names[int(key)] = item['name']
    envdirs = _save_env_dirs()
    app_dir = os.path.join(userdata, str(account), str(app))
    plan = {'account': str(account), 'app': str(app), 'app_dir': app_dir,
            'has_cache': False, 'roots': {}, 'files': 0, 'bytes': 0, 'updated': 0, 'missing': 0}
    cache_path = os.path.join(app_dir, 'remotecache.vdf')
    entries = None
    if os.path.isfile(cache_path) and not _linked(cache_path):
        entries = _remote_cache_entries(cache_path, app)
    if entries is not None:
        plan['has_cache'] = True
    by_root = {}
    seen = set()
    for row in entries or []:
        try:
            parts = _save_rel_parts(row['rel'])
        except ValueError:
            continue
        rel = '/'.join(parts)
        dedupe = (row['root'], rel.casefold())
        if dedupe in seen:
            continue
        seen.add(dedupe)
        by_root.setdefault(row['root'], []).append((rel, parts))

    # root 0 的根目录就是 userdata/<账号>/<AppID>/remote；
    # 直接扫描该目录：既包含 remotecache 里登记的文件，也包含尚未登记的本地文件。
    tracked0 = {rel.casefold() for rel, _ in by_root.get('0', [])}
    remote = os.path.join(app_dir, 'remote')
    files0 = {}
    if os.path.isdir(remote) and not _linked(remote):
        for full, info in _save_files(remote):
            try:
                parts = _save_rel_parts(os.path.relpath(full, remote).replace(os.sep, '/'))
            except ValueError:
                continue
            rel = '/'.join(parts)
            files0[rel.casefold()] = {'rel': rel, 'parts': parts, 'full': full,
                                      'size': int(info.st_size), 'mtime': int(info.st_mtime),
                                      'tracked': rel.casefold() in tracked0}
    if files0:
        files = sorted(files0.values(), key=lambda f: f['rel'].casefold())
        plan['roots']['0'] = {'id': '0', 'key': 'r0', 'label': _save_root_label('0'),
                              'base': remote, 'resolved': True, 'files': files,
                              'missing': sum(1 for key in tracked0 if key not in files0)}

    for rid, rows in by_root.items():
        if rid == '0':
            continue
        rels = [(rel, parts) for rel, parts in rows]
        if rid == '1':
            base = _resolve_game_install(app, rels, manifests, common_dirs)
        elif rid == '11':
            base = _resolve_cloud_docs(account, app, rels, steam, users, names)
        else:
            base = _save_env_root_base(rid, envdirs)
        files, missing = [], 0
        if not base:
            missing = len(rels)
        else:
            for rel, parts in rels:
                try:
                    full = _inside(base, *parts)
                except ValueError:
                    missing += 1
                    continue
                try:
                    if _linked(full) or not os.path.isfile(full):
                        missing += 1
                        continue
                    info = os.stat(full, follow_symlinks=False)
                except OSError:
                    missing += 1
                    continue
                files.append({'rel': rel, 'parts': parts, 'full': full,
                              'size': int(info.st_size), 'mtime': int(info.st_mtime), 'tracked': True})
        if files:
            files.sort(key=lambda f: f['rel'].casefold())
            plan['roots'][rid] = {'id': rid, 'key': 'r' + rid, 'label': _save_root_label(rid),
                                  'base': base, 'resolved': True, 'files': files, 'missing': missing}
    plan['files'] = sum(len(r['files']) for r in plan['roots'].values())
    plan['bytes'] = sum(f['size'] for r in plan['roots'].values() for f in r['files'])
    plan['updated'] = max([f['mtime'] for r in plan['roots'].values() for f in r['files']] or [0])
    plan['missing'] = sum(r['missing'] for r in plan['roots'].values())
    return plan



DEPOT_KEYS_URL = 'https://api.993499094.xyz/depotkeys.json'
DEPOT_TOKENS_URL = 'https://api.993499094.xyz/appaccesstokens.json'
DEPOT_PICS_URL = 'https://api.steamcmd.net/v1/info/%s'
_DEPOT_KEYS_MAX = 64 * 1024 * 1024
_DEPOT_TOKENS_MAX = 4 * 1024 * 1024
_DEPOT_PICS_MAX = 8 * 1024 * 1024
_DEPOT_PICS_TTL = 6 * 3600
_DEPOT_KEY_RE = re.compile(r'[0-9a-fA-F]{16,200}')
_DEPOT_TOKEN_RE = re.compile(r'[0-9A-Za-z_-]{6,200}')
_DEPOT_NUM_RE = re.compile(r'[0-9]{1,10}')

def _depot_dir():
    base = os.environ.get('APPDATA') or os.path.expanduser('~')
    return os.path.join(base, 'SteamUnlock', 'plugins-data', 'reina-depot')

def _depot_fmt_time(ts):
    return time.strftime('%Y-%m-%d %H:%M', time.localtime(ts))

def _depot_net_reason(exc):
    if isinstance(exc, HTTPError):
        return 'HTTP %d' % exc.code
    text = str(exc).strip()
    if text:
        return text[:100]
    return '网络不可用'

def _depot_download(url, limit=_DEPOT_KEYS_MAX, timeout=30):
    headers = {'User-Agent': 'Mozilla/5.0', 'Accept': '*/*'}
    with build_opener().open(Request(url, headers=headers), timeout=timeout) as handle:
        raw = handle.read(limit + 1)
        modified = handle.headers.get('Last-Modified') or ''
    if len(raw) > limit:
        raise ValueError('下载内容超出大小限制。')
    return raw, modified

def _depot_write(path, data):
    folder = os.path.dirname(path)
    os.makedirs(folder, exist_ok=True)
    fd, tmp = tempfile.mkstemp(prefix='.tmp-', dir=folder)
    try:
        with os.fdopen(fd, 'wb') as handle:
            handle.write(data)
        os.replace(tmp, path)
    except Exception:
        try:
            os.remove(tmp)
        except OSError:
            pass
        raise

def _depot_read_json(path, default=None):
    try:
        with open(path, 'r', encoding='utf-8') as handle:
            return json.load(handle)
    except (OSError, ValueError):
        return default

def _depot_read_meta(folder=None):
    folder = folder or _depot_dir()
    meta = _depot_read_json(os.path.join(folder, 'meta.json'), {})
    return meta if isinstance(meta, dict) else {}

def _depot_save_meta(meta, folder=None):
    folder = folder or _depot_dir()
    try:
        _depot_write(os.path.join(folder, 'meta.json'),
                     json.dumps(meta, ensure_ascii=False, indent=2).encode('utf-8'))
    except OSError:
        pass

def _depot_parse_keys(raw):
    try:
        data = json.loads(raw.decode('utf-8-sig'))
    except (UnicodeDecodeError, ValueError):
        raise ValueError('密钥库不是有效的 JSON。') from None
    if not isinstance(data, dict):
        raise ValueError('密钥库格式无效。')
    keys = {}
    for depot, key in data.items():
        if not isinstance(depot, str) or not isinstance(key, str):
            continue
        depot = depot.strip()
        key = key.strip()
        if (_DEPOT_NUM_RE.fullmatch(depot) and 0 < int(depot) <= 4294967295
                and _DEPOT_KEY_RE.fullmatch(key)):
            keys[depot] = key
    if len(keys) < 1000:
        raise ValueError('密钥库内容不完整。')
    return keys

def _depot_parse_tokens(raw):
    try:
        data = json.loads(raw.decode('utf-8-sig'))
    except (UnicodeDecodeError, ValueError):
        return {}
    if not isinstance(data, dict):
        return {}
    tokens = {}
    for app, token in data.items():
        if not isinstance(app, str) or not isinstance(token, str):
            continue
        app = app.strip()
        token = token.strip()
        if (_DEPOT_NUM_RE.fullmatch(app) and 0 < int(app) <= 4294967295
                and _DEPOT_TOKEN_RE.fullmatch(token)):
            tokens[app] = token
    return tokens

def _depot_depots(info):
    raw = (info or {}).get('depots') if isinstance(info, dict) else None
    out = {}
    if not isinstance(raw, dict):
        return out
    for key, value in raw.items():
        text = str(key)
        if _DEPOT_NUM_RE.fullmatch(text) and isinstance(value, dict):
            out[text] = value
    return out

def _depot_dlc_ids(info):
    ids = []
    ext = (info or {}).get('extended') if isinstance(info, dict) else None
    raw = ext.get('listofdlc') if isinstance(ext, dict) else None
    if isinstance(raw, str):
        ids = [x.strip() for x in raw.split(',') if _DEPOT_NUM_RE.fullmatch(x.strip())]
    elif isinstance(raw, list):
        ids = [str(x).strip() for x in raw if _DEPOT_NUM_RE.fullmatch(str(x).strip())]
    if not ids and isinstance(info, dict):
        raw = info.get('dlc')
        if isinstance(raw, str):
            ids = [x.strip() for x in raw.split(',') if _DEPOT_NUM_RE.fullmatch(x.strip())]
        elif isinstance(raw, list):
            ids = [str(x).strip() for x in raw if _DEPOT_NUM_RE.fullmatch(str(x).strip())]
        elif isinstance(raw, dict):
            ids = [str(x).strip() for x in raw.keys() if _DEPOT_NUM_RE.fullmatch(str(x).strip())]
    out = []
    seen = set()
    for x in ids:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out

def _depot_released(info, now=None):
    common = (info or {}).get('common') if isinstance(info, dict) else None
    common = common if isinstance(common, dict) else {}
    state = str(common.get('releasestate') or '').strip().lower()
    if state in ('prerelease', 'unreleased', 'coming soon', 'comingsoon'):
        return False
    if state and state != 'released':
        return False
    rd = common.get('steam_release_date')
    try:
        rd = int(rd) if rd not in (None, '') else 0
    except (TypeError, ValueError):
        rd = 0
    if rd > 0:
        now = time.time() if now is None else now
        if rd > now + 86400:
            return False
    return True

def _depot_name(info, fallback=''):
    common = (info or {}).get('common') if isinstance(info, dict) else None
    common = common if isinstance(common, dict) else {}
    name = str(common.get('name') or fallback or '').replace('\r', ' ').replace('\n', ' ')
    name = ' '.join(name.split())[:120]
    return name or str(fallback)[:120]

def _depot_flags(depot):
    depot = depot if isinstance(depot, dict) else {}
    cfg = depot.get('config')
    cfg = cfg if isinstance(cfg, dict) else {}
    raw_os = cfg.get('oslist')
    if isinstance(raw_os, str):
        oss = [x.strip().lower() for x in raw_os.split(',') if x.strip()]
    elif isinstance(raw_os, list):
        oss = [str(x).strip().lower() for x in raw_os if str(x).strip()]
    else:
        oss = []
    windows = (not oss) or ('windows' in oss)
    manifests = depot.get('manifests')
    manifests = manifests if isinstance(manifests, dict) else {}
    public = manifests.get('public')
    public = public if isinstance(public, dict) else {}
    gid = str(public.get('gid') or '').strip()
    try:
        size = int(public.get('size') or 0)
    except (TypeError, ValueError):
        size = 0
    if size < 0:
        size = 0
    return {'os': oss, 'windows': windows, 'size': size, 'gid': gid, 'has': bool(gid or size > 0)}

def _depot_missing(depot_id, depot, kind, dlc=''):
    flags = _depot_flags(depot)
    return {'id': str(depot_id), 'kind': kind, 'dlc': str(dlc or ''),
            'critical': bool(flags['windows'] and flags['has']),
            'windows': flags['windows'], 'size': flags['size'],
            'os': ','.join(flags['os'])}

def _depot_build(appid, part, keys, tokens, fetch, now=None):
    appid = str(appid)
    keys = keys if isinstance(keys, dict) else {}
    tokens = tokens if isinstance(tokens, dict) else {}
    info = fetch(appid)
    if not isinstance(info, dict) or not info:
        return {'status': 'missing_pics', 'message': '没有找到 AppID %s 的 Steam PICS 信息。' % appid}
    name = _depot_name(info, 'AppID ' + appid)
    deps = _depot_depots(info)
    missing = []
    dlc_from_main = {}
    for depot_id, depot in deps.items():
        dlc = str(depot.get('dlcappid') or '0').strip()
        if dlc not in ('', '0') and dlc != appid:
            dlc_from_main.setdefault(dlc, []).append(depot_id)
    main_key = str(keys.get(appid) or '')
    if not main_key:
        missing.append({'id': appid, 'kind': 'app', 'dlc': '', 'critical': True,
                        'windows': True, 'size': 0, 'os': ''})
    main_depots = []
    shared_depots = []
    for depot_id in sorted(deps, key=lambda x: int(x)):
        depot = deps[depot_id]
        dlc = str(depot.get('dlcappid') or '0').strip()
        if dlc not in ('', '0') and dlc != appid:
            continue
        if depot_id == appid:
            continue
        if depot.get('sharedinstall'):
            shared_depots.append(depot_id)
        else:
            main_depots.append(depot_id)
    main_rows = []
    for depot_id in main_depots:
        key = keys.get(depot_id)
        if key:
            main_rows.append('addappid(%s, 1, "%s") -- Depot %s' % (depot_id, key, depot_id))
        else:
            missing.append(_depot_missing(depot_id, deps.get(depot_id), 'depot'))
    shared_rows = []
    for depot_id in shared_depots:
        key = keys.get(depot_id)
        if key:
            shared_rows.append('addappid(%s, 1, "%s") -- Shared Depot %s' % (depot_id, key, depot_id))
        else:
            missing.append(_depot_missing(depot_id, deps.get(depot_id), 'shared'))
    raw_dlc_ids = _depot_dlc_ids(info)
    dlcs_with = []
    dlcs_without = []
    dlcs_excluded = []
    token_lines = 0
    for dlc in raw_dlc_ids:
        dinfo = fetch(dlc)
        dname = _depot_name(dinfo, 'DLC ' + dlc) if isinstance(dinfo, dict) and dinfo else ('DLC ' + dlc)
        if not isinstance(dinfo, dict) or not dinfo:
            dlcs_excluded.append((dlc, dname, 'no info'))
            continue
        if not _depot_released(dinfo, now):
            dlcs_excluded.append((dlc, dname, 'unreleased'))
            continue
        ddeps = _depot_depots(dinfo)
        candidates = []
        for x in list(dlc_from_main.get(dlc, [])) + list(ddeps.keys()):
            if x != appid and x not in candidates:
                candidates.append(x)
        keyed = []
        for x in candidates:
            key = keys.get(x)
            if key:
                keyed.append((x, key))
            else:
                source = ddeps.get(x) if ddeps.get(x) is not None else deps.get(x)
                missing.append(_depot_missing(x, source, 'dlc-depot', dlc))
        if keyed:
            dlcs_with.append((dlc, dname, keyed))
        else:
            dlcs_without.append((dlc, dname))
    app_rows = []
    if main_key:
        app_rows.append('addappid(%s, 1, "%s") -- %s' % (appid, main_key, name))
    else:
        app_rows.append('addappid(%s) -- %s' % (appid, name))
    if appid in tokens:
        app_rows.append('addtoken(%s, "%s") -- %s' % (appid, tokens[appid], name))
        token_lines += 1
    dlc_with_rows = []
    for dlc, dname, keyed in dlcs_with:
        dlc_with_rows.append('-- %s (AppID: %s)' % (dname, dlc))
        dlc_with_rows.append('addappid(%s) -- %s' % (dlc, dname))
        if dlc in tokens:
            dlc_with_rows.append('addtoken(%s, "%s") -- %s' % (dlc, tokens[dlc], dname))
            token_lines += 1
        for x, key in keyed:
            dlc_with_rows.append('addappid(%s, 1, "%s") -- %s - Depot %s' % (x, key, dname, x))
    dlc_without_rows = []
    for dlc, dname in dlcs_without:
        dlc_without_rows.append('addappid(%s) -- %s' % (dlc, dname))
        if dlc in tokens:
            dlc_without_rows.append('addtoken(%s, "%s") -- %s' % (dlc, tokens[dlc], dname))
            token_lines += 1
    excluded_rows = ['-- addappid(%s) -- %s (%s)' % (dlc, dname, why)
                     for dlc, dname, why in dlcs_excluded]
    unique_missing = []
    seen_missing = set()
    for row in missing:
        mark = (row['id'], row['kind'], row.get('dlc', ''))
        if mark in seen_missing:
            continue
        seen_missing.add(mark)
        unique_missing.append(row)
    header = ['-- %s\'s Lua Manifest (Local)' % appid, '-- %s' % name,
              '-- Generated: %s' % time.strftime('%Y-%m-%d %H:%M:%S'),
              '-- Source: Steam PICS + local depotkeys.json']
    branches = info.get('branches')
    pub = branches.get('public') if isinstance(branches, dict) else None
    pub = pub if isinstance(pub, dict) else {}
    buildid = str(pub.get('buildid') or '').strip()
    if buildid:
        header.append('-- Build: %s (public branch)' % buildid)
    try:
        bt = int(pub.get('timebuildupdated') or 0)
        if bt > 0:
            header.append('-- Build Date: %s' % time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(bt)))
    except (TypeError, ValueError, OSError):
        pass
    dlc_dep_ids = set()
    for _, _, keyed in dlcs_with:
        for x, _ in keyed:
            dlc_dep_ids.add(x)
    for row in unique_missing:
        if row['kind'] == 'dlc-depot':
            dlc_dep_ids.add(row['id'])
    total_depots = len(main_depots) + len(shared_depots) + len(dlc_dep_ids)
    header.append('-- Total Depots: %d' % total_depots)
    header.append('-- Total DLCs: %d (%d excluded)' % (len(raw_dlc_ids), len(dlcs_excluded)))
    if shared_depots:
        header.append('-- Shared Depots: %d' % len(shared_depots))
    if token_lines:
        header.append('-- Access Tokens: %d' % token_lines)
    base_missing_rows = ['-- addappid(%s) -- missing key in depotkeys.json (%s)' % (row['id'], row['kind'])
                         for row in unique_missing if row['kind'] != 'dlc-depot']
    dlc_missing_rows = ['-- addappid(%s) -- missing key in depotkeys.json%s' %
                        (row['id'], (' (DLC %s)' % row['dlc']) if row.get('dlc') else '')
                        for row in unique_missing if row['kind'] == 'dlc-depot']
    sections = []
    sections.append(('-- MAIN APPLICATION', app_rows))
    if main_rows:
        sections.append(('-- MAIN APP DEPOTS', main_rows))
    if shared_rows:
        sections.append(('-- SHARED DEPOTS', shared_rows))
    if dlc_with_rows:
        sections.append(('-- DLCS WITH DEDICATED DEPOTS', dlc_with_rows))
    if dlc_without_rows:
        sections.append(('-- DLCS WITHOUT DEDICATED DEPOTS', dlc_without_rows))
    if excluded_rows:
        sections.append(('-- EXCLUDED DLCS (unreleased or missing info)', excluded_rows))
    if base_missing_rows:
        sections.append(('-- MISSING KEYS (skipped depots)', base_missing_rows))
    if dlc_missing_rows:
        sections.append(('-- MISSING DLC KEYS', dlc_missing_rows))
    if part == 'full':
        picked = sections
    elif part == 'basegame':
        keep = ('-- MAIN APPLICATION', '-- MAIN APP DEPOTS', '-- SHARED DEPOTS',
                '-- MISSING KEYS (skipped depots)')
        picked = [s for s in sections if s[0] in keep]
    elif part == 'dlc':
        keep = ('-- DLCS WITH DEDICATED DEPOTS', '-- DLCS WITHOUT DEDICATED DEPOTS',
                '-- EXCLUDED DLCS (unreleased or missing info)', '-- MISSING DLC KEYS')
        picked = [s for s in sections if s[0] in keep]
        if not (dlc_with_rows or dlc_without_rows):
            return {'status': 'no_dlc', 'message': '这款游戏没有可生成的 DLC 清单。'}
    else:
        return {'status': 'error', 'message': '未知的清单类型。'}
    out = header + ['']
    for title, rows in picked:
        if not rows:
            continue
        out.append(title)
        out.extend(rows)
    out.append('')
    relevant = [r for r in unique_missing
                if part == 'full' or (part == 'basegame' and r['kind'] != 'dlc-depot')
                or (part == 'dlc' and r['kind'] == 'dlc-depot')]
    return {'status': 'ok', 'id': appid, 'name': name, 'text': '\n'.join(out), 'part': part,
            'stats': {'mainDepots': len(main_depots), 'sharedDepots': len(shared_depots),
                      'dlcsWith': len(dlcs_with), 'dlcsWithout': len(dlcs_without),
                      'dlcsExcluded': len(dlcs_excluded), 'tokens': token_lines,
                      'totalDlcs': len(raw_dlc_ids), 'totalDepots': total_depots},
            'missing': relevant,
            'critical': [r for r in relevant if r['critical']],
            'optional': [r for r in relevant if not r['critical']]}

LINKS = {'store': 'https://store.steampowered.com/app/{id}/',
         'workshop': 'https://steamcommunity.com/workshop/browse/?appid={id}',
         'github': 'https://github.com/search?q={query}&type=repositories'}

def activate(ctx):
    pool = cf.ThreadPoolExecutor(max_workers=3)
    mutex = threading.Lock()
    cache = {}
    jobs = {}
    sequence = 0
    trusted_packages = {}
    snapshot = {}
    snapshot_lock = threading.Lock()
    steam_key_lock = threading.Lock()
    steam_lib_cache = {'stamp': None, 'at': 0.0, 'games': None}
    steam_lib_names = {}

    def fetch_local(id_):
        # Registry and filesystem only; this branch never calls steam_json.
        with snapshot_lock:
            return _local_read(id_, _steam_root(),
                               _reg_val(r'Software\Valve\Steam\ActiveProcess', 'ActiveUser'), snapshot)

    def library_platforms(ids):
        if not isinstance(ids, list) or len(ids)>200:
            raise ValueError('每批最多读取 200 款游戏的平台信息。')
        keys = [appid(value) for value in ids]
        root = _steam_root()
        if not root or not keys:
            return {}
        with snapshot_lock:
            names = _appinfo_names(os.path.join(root,'appcache','appinfo.vdf'))
            flags = _APPINFO_CACHE.get('platforms', {}) if names else {}
            return {key: flags[key] for key in keys if key in flags}

    ctx.expose(library_platforms)

    def library_genres(ids):
        if not isinstance(ids, list) or len(ids)>1000:
            raise ValueError('每批最多读取 1000 款游戏。')
        root = _steam_root()
        if not root:
            return {}
        with snapshot_lock:
            names = _appinfo_names(os.path.join(root, 'appcache', 'appinfo.vdf'))
            genres = _APPINFO_CACHE.get('genres', {}) if names else {}
            return {key:genres[key] for key in map(appid, ids) if key in genres}

    def _steam_context():
        root = _steam_root()
        if not root:
            return None, {'status': 'steam_not_found'}
        uid, source = _local_account(root, _reg_val(r'Software\Valve\Steam\ActiveProcess', 'ActiveUser'))
        if not uid:
            return None, {'status': 'local_account_unknown'}
        steam64 = str(int(uid) + 76561197960265728)
        return (root, uid, source), {'status': 'ok', 'uid': uid,
                                     'steamid64': steam64, 'source': source}

    def steam_key_read():
        with steam_key_lock:
            value = ctx.storage.get('steam_web_api_key')
        key = value.strip() if isinstance(value, str) else ''
        return key if re.fullmatch(r'[0-9A-Fa-f]{16,128}', key) else ''

    def steam_key_state():
        key = steam_key_read()
        _, account = _steam_context()
        result = {'status': 'ok', 'saved': bool(key),
                  'mask': ((key[:4] + '…' + key[-4:]) if len(key) > 12 else '已保存') if key else ''}
        result.update({k: account[k] for k in ('steamid64', 'source') if k in account})
        result['account'] = 'ok' if account.get('status') == 'ok' else account.get('status')
        return result

    def _steam_cache_clear():
        with steam_key_lock:
            steam_lib_cache.update(stamp=None, at=0.0, games=None)
        with mutex:
            for key_ in [k for k in cache if k and k[0] == 'steam_library']:
                cache.pop(key_, None)
            # 已完成的旧任务也会按关键词被 begin 复用，换 Key 后必须一起丢弃。
            for ticket_, (_, job_key, _) in list(jobs.items()):
                if job_key and job_key[0] == 'steam_library':
                    jobs.pop(ticket_, None)

    def steam_key_write(key):
        with steam_key_lock:
            previous = ctx.storage.get('steam_web_api_key')
            had = previous is not None
            if key:
                ctx.storage['steam_web_api_key'] = key
            else:
                ctx.storage.pop('steam_web_api_key', None)
            try:
                ctx.save_storage()
            except Exception:
                if had:
                    ctx.storage['steam_web_api_key'] = previous
                else:
                    ctx.storage.pop('steam_web_api_key', None)
                raise
        _steam_cache_clear()

    def steam_key_save(value):
        if not isinstance(value, str):
            raise ValueError('Steam Web API Key 无效。')
        key = value.strip()
        if not re.fullmatch(r'[0-9A-Fa-f]{16,128}', key):
            raise ValueError('Steam Web API Key 应为 32 位十六进制字符。')
        steam_key_write(key)
        return steam_key_state()

    def steam_key_clear():
        if steam_key_read():
            steam_key_write('')
        return steam_key_state()

    def steam_collections():
        context, info = _steam_context()
        if not context:
            return {'status': info.get('status', 'steam_not_found'), 'items': []}
        root, uid, _ = context
        try:
            items = _steam_collections(root, uid)
        except Exception:
            return {'status': 'error', 'items': []}
        return {'status': 'ok', 'items': items}

    def steam_library_search(term):
        if not isinstance(term, str):
            raise ValueError('请输入 1–100 个搜索字符。')
        query = ' '.join(term.split())
        if not 1 <= len(query) <= 100:
            raise ValueError('请输入 1–100 个搜索字符。')
        context, info = _steam_context()
        if not context:
            return {'status': info.get('status', 'steam_not_found'), 'items': [], 'source': 'none',
                    'message': '未识别到本机 Steam 账号，请登录 Steam 客户端后重试。'}
        root, uid, account_source = context
        steam64 = info['steamid64']
        key = steam_key_read()
        local = _steam_local_index(root, uid)
        with steam_key_lock:
            learned = dict(steam_lib_names)
        if learned:
            local['names'] = {**learned, **local['names']}
        api_games, api_status, source, message = None, 'no_key', 'local', ''
        if key:
            now = time.monotonic()
            stamp = (key, steam64)
            with steam_key_lock:
                if steam_lib_cache.get('stamp') == stamp and steam_lib_cache.get('games') is not None \
                        and now - steam_lib_cache.get('at', 0.0) < 600:
                    api_games = steam_lib_cache.get('games')
            if api_games is None:
                try:
                    raw = steam_json('https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/',
                                     {'key': key, 'steamid': steam64, 'include_appinfo': 1,
                                      'include_played_free_games': 1, 'l': 'schinese'}, timeout=12)
                    response = raw.get('response') if isinstance(raw, dict) else None
                    games = response.get('games') if isinstance(response, dict) else None
                    if not isinstance(games, list):
                        raise ValueError('bad library response')
                    api_games = []
                    for row in games[:5000]:
                        if not isinstance(row, dict):
                            continue
                        try:
                            gid = appid(row.get('appid'))
                        except ValueError:
                            continue
                        try:
                            minutes = max(0, int(row.get('playtime_forever') or 0))
                        except (TypeError, ValueError):
                            minutes = 0
                        api_games.append({'id': gid, 'name': plain(row.get('name'))[:200], 'minutes': minutes})
                    with steam_key_lock:
                        steam_lib_cache.update(stamp=stamp, at=now, games=api_games)
                        for item in api_games:
                            if item['name']:
                                steam_lib_names[item['id']] = item['name']
                except HTTPError as exc:
                    api_status = 'invalid_key' if exc.code in (401, 403) else 'error'
                    message = ('Steam API Key 无效或没有权限，已改用本机索引。'
                               if exc.code in (401, 403) else 'Steam Web API 暂时不可用，已改用本机索引。')
                except Exception:
                    api_status = 'error'
                    message = 'Steam Web API 暂时不可用，已改用本机索引。'
            if api_games is not None:
                source, api_status = 'api', 'ok'
        rows, total = [], 0
        if source == 'api':
            total = len(api_games)
            for game in api_games:
                gid = game['id']
                rows.append({'id': gid, 'name': game['name'] or local['names'].get(gid) or ('AppID ' + gid),
                             'installed': gid in local['installed'],
                             'minutes': max(game['minutes'], int(local['played'].get(gid, 0) or 0)),
                             'owned': True})
        else:
            total = len(local['owned'])
            for gid in local['owned']:
                name = local['names'].get(gid, '')
                if not name:
                    continue
                rows.append({'id': gid, 'name': name, 'installed': gid in local['installed'],
                             'minutes': int(local['played'].get(gid, 0) or 0), 'owned': True})
        q = query.casefold()
        numeric = query if re.fullmatch(r'[1-9][0-9]{0,9}', query) else ''
        # 本机索引里未安装/未玩过的游戏只有 AppID 没有名字：用 Steam 商店搜索
        # 把输入的名称解析成 AppID，再和本机已拥有的编号求交集补全名称。
        if source != 'api' and not numeric:
            try:
                raw = steam_json('https://store.steampowered.com/api/storesearch/',
                                 {'term': query, 'l': 'schinese', 'cc': 'CN'}, timeout=6)
                items = raw.get('items') if isinstance(raw, dict) else None
                seen_rows = {row['id'] for row in rows}
                for entry in (items or [])[:40]:
                    if not isinstance(entry, dict) or entry.get('type', 'app') != 'app':
                        continue
                    try:
                        gid = appid(entry.get('id'))
                    except ValueError:
                        continue
                    name = plain(entry.get('name'))[:200]
                    if not name:
                        continue
                    with steam_key_lock:
                        steam_lib_names[gid] = name
                    if gid in local['owned'] and gid not in seen_rows:
                        seen_rows.add(gid)
                        rows.append({'id': gid, 'name': name, 'installed': gid in local['installed'],
                                     'minutes': int(local['played'].get(gid, 0) or 0), 'owned': True})
            except Exception:
                pass
        matches = []
        for row in rows:
            hay = row['name'].casefold()
            if numeric:
                if row['id'] == numeric or numeric in row['id'] or q in hay:
                    matches.append(row)
            elif q in hay or q in row['id']:
                matches.append(row)
        if source != 'api' and numeric and numeric in local['owned'] \
                and not any(row['id'] == numeric for row in matches):
            name = local['names'].get(numeric, '')
            matches.append({'id': numeric, 'name': name or ('AppID ' + numeric),
                            'installed': numeric in local['installed'],
                            'minutes': int(local['played'].get(numeric, 0) or 0), 'owned': True})
        def rank(row):
            gid, hay = row['id'], row['name'].casefold()
            if numeric and gid == numeric:
                return (0, gid)
            if hay == q:
                return (1, gid)
            if hay.startswith(q):
                return (2, gid)
            if q in hay:
                return (3, gid)
            return (4, gid)
        matches.sort(key=rank)
        return {'status': 'ok', 'source': source, 'api': api_status, 'total': total,
                'matched': len(matches), 'items': matches[:80], 'truncated': len(matches) > 80,
                'account': {'steamid64': steam64, 'source': account_source, 'uid': uid},
                'message': message}

    def library_stats():
        root = _steam_root()
        if not root:
            return {'status':'steam_not_found'}
        uid, source = _local_account(root, _reg_val(r'Software\Valve\Steam\ActiveProcess', 'ActiveUser'))
        if not uid:
            return {'status':'local_account_unknown'}
        with snapshot_lock:
            bounds = _local_history(root, uid, '', snapshot)
            if not bounds:
                return {'status':'no_history'}
            names = _appinfo_names(os.path.join(root, 'appcache', 'appinfo.vdf'))
            kinds = _APPINFO_CACHE.get('kinds', {}) if names else {}
            kinds_ok = ('', 'game', 'demo', 'beta', 'playtest', 'mod')
            games = {key:{'hours':hours, 'name':names.get(int(key), 'AppID '+key)}
                     for key, hours in snapshot['historyDays'].items()
                     if kinds.get(key, '') in kinds_ok}
            launches = {}
            for key, days in snapshot.get('historyStarts', {}).items():
                if kinds.get(key, '') in kinds_ok:
                    for day in days:
                        launches[day] = launches.get(day, 0) + 1
            return dict(bounds, status='ok', accountSource=source, games=games, launches=launches)

    def begin(kind, value):
        nonlocal sequence
        cacheable = ('store', 'platforms', 'catalog', 'trainer', 'trainer_name', 'tags', 'steam_library')
        if kind not in ('store', 'platforms', 'playtime', 'summary', 'catalog', 'trainer', 'trainer_name',
                        'tags', 'steam_library'):
            raise ValueError('未知查询')
        if kind in ('catalog', 'trainer', 'steam_library'):
            if not isinstance(value,str) or not 1 <= len(value.strip()) <= 100:
                raise ValueError('请输入 1–100 个搜索字符。')
            id_=' '.join(value.split())
        else:
            id_ = '' if kind == 'summary' else appid(value)
        with mutex:
            now = time.monotonic()
            for j in list(jobs):
                if now - jobs[j][0] > (90 if jobs[j][1][0]=='trainer_download' else 30):
                    jobs.pop(j)[2].cancel()
            # Time requests always recheck Windows account and file timestamp.
            cache_key = (kind,id_,sequence if kind not in cacheable else 0)
            if kind in cacheable:
                old = cache.get(cache_key)
                if old and old[0] > now:
                    return {'state': 'ready', 'data': old[1]}
                for j, (_, k, _) in jobs.items():
                    if k == cache_key:
                        return {'state': 'pending', 'ticket': j}
            if sum(not f.done() for _, _, f in jobs.values()) >= 12:
                return {'state': 'ready', 'data': {'status': 'busy'}}
            if len(jobs) >= 128:
                done = next((j for j, (_, _, f) in jobs.items() if f.done()), None)
                if done is not None:
                    jobs.pop(done)
            sequence += 1
            fn = {'store':fetch_store,'platforms':fetch_platforms,'catalog':fetch_catalog,
                  'trainer':fetch_trainers,'trainer_name':fetch_trainer_name,'tags':fetch_tags,
                  'steam_library':steam_library_search}.get(kind,fetch_local)
            args = (id_,)
            jobs[sequence] = now, cache_key, pool.submit(fn, *args)
            return {'state': 'pending', 'ticket': sequence}

    def poll(ticket):
        if type(ticket) is not int:
            return {'state': 'ready', 'data': {'status': 'error'}}
        with mutex:
            entry = jobs.get(ticket)
            if not entry:
                return {'state': 'ready', 'data': {'status': 'error'}}
            _, k, future = entry
            if not future.done():
                return {'state': 'pending'}
            # Keep a completed ticket briefly for multiple UI callers.
            try:
                data = future.result()
            except HTTPError as exc:
                if k[0]=='platforms' and exc.code==429:
                    return {'state':'ready','data':{'status':'rate_limited'}}
                data = {'status':'error','message':f'作者站下载失败（HTTP {exc.code}）。'} if k[0]=='trainer_download' else {'status':'error'}
            except ValueError as exc:
                data = {'status':'error','message':str(exc) if type(exc) is ValueError else '作者站的下载地址格式无效。'} if k[0]=='trainer_download' else {'status':'error'}
            except Exception:
                data = {'status':'error','message':'连接作者站失败或下载超时，请重试。'} if k[0]=='trainer_download' else {'status':'error'}
            if k[0]=='trainer_download':
                if data.get('status')=='prepared':
                    data = {key:data[key] for key in ('status','name','extension')}
                else:
                    # 失败项没有待保存的内容，不占用下次下载的名额。
                    jobs.pop(ticket, None)
            if k[0]=='trainer' and data.get('status')=='ok':
                for row in data.get('items',[]):
                    for pack in row.get('packages',[]):
                        if len(trusted_packages)>=64:
                            trusted_packages.pop(next(iter(trusted_packages)))
                        trusted_packages[pack['url']]=(row['url'],pack['name'])
            if k[0] in ('store','platforms','catalog','trainer','trainer_name','tags','steam_library') \
                    and data.get('status') in ('ok', 'missing'):
                if len(cache) >= 256:
                    cache.pop(next(iter(cache)))
                if k[0] in ('store', 'platforms'):
                    ttl = 900
                elif k[0] == 'tags':
                    ttl = 21600 if data.get('status') == 'ok' else 120
                elif k[0] == 'steam_library':
                    ttl = 60
                else:
                    ttl = 120
                cache[k] = time.monotonic() + ttl, data
            return {'state': 'ready', 'data': data}

    def trainer_open(mode, value):
        if mode == 'search':
            url = _trainer_web_search(value)
        elif mode == 'post' and isinstance(value,str) and _TRAINER_PAGE.fullmatch(value):
            url = value
        else:
            raise ValueError('只允许打开 FLiNG 官网搜索或修改器详情。')
        return {'ok':bool(webbrowser.open(url,new=2))}

    def trainer_download(url):
        nonlocal sequence
        with mutex:
            record=trusted_packages.get(url) if isinstance(url,str) else None
        if not record:
            raise ValueError('请重新匹配当前游戏，再选下载版本。')
        if os.name!='nt' or not ctx.window:
            raise ValueError('需要在 Windows SteamUnlock 中保存文件。')
        referer,name=record
        with mutex:
            now=time.monotonic()
            for t, (created,k,future) in list(jobs.items()):
                if k[0]=='trainer_download' and now-created>90:
                    jobs.pop(t)[2].cancel()
            if sum(k[0]=='trainer_download' for _,k,_ in jobs.values())>=2:
                return {'state':'ready','data':{'status':'busy','message':'已有下载待处理，请完成保存后重试。'}}
            sequence+=1
            jobs[sequence]=now,('trainer_download','',sequence),pool.submit(_prepare_trainer_file,url,referer,name)
            return {'state':'pending','ticket':sequence}

    def trainer_save(ticket):
        if os.name!='nt' or not ctx.window or type(ticket) is not int:
            return {'status':'error','message':'需要在 Windows SteamUnlock 中保存文件。'}
        with mutex:
            entry=jobs.get(ticket)
            if not entry or entry[1][0]!='trainer_download' or not entry[2].done() or time.monotonic()-entry[0]>90:
                return {'status':'error','message':'下载已过期，请重试。'}
            jobs.pop(ticket)
        prepared=entry[2].result()
        ext=prepared['extension']
        webview=ctx.webview
        dialog=getattr(getattr(webview,'FileDialog',None),'SAVE',None)
        if dialog is None:
            dialog=webview.SAVE_DIALOG
        description='Windows 程序 (*.exe)' if ext=='.exe' else 'ZIP 压缩包 (*.zip)'
        picked=ctx.window.create_file_dialog(dialog,save_filename=prepared['name'],file_types=(description,))
        if not picked:
            return {'status':'cancelled'}
        path=picked[0] if isinstance(picked,(list,tuple)) else picked
        if not isinstance(path,str) or not re.match(r'^[A-Za-z]:[/\\]',path) or not path.lower().endswith(ext):
            return {'status':'error','message':'请选择扩展名为 '+ext+' 的本机保存位置。'}
        try:
            return _write_trainer_file(prepared,path,mark=True)
        except FileExistsError:
            return {'status':'error','message':'同名文件已存在，未覆盖。'}
        except OSError:
            return {'status':'error','message':'无法写入所选位置，请换到有写入权限的文件夹。'}

    def trainer_open_local():
        # Only the user's file-picker selection can reach this action. The
        # webpage and search responses cannot supply an executable or a path.
        if os.name!='nt' or not ctx.window:
            return {'ok':False,'message':'需要在 Windows SteamUnlock 中打开。'}
        webview=ctx.webview
        dialog=getattr(getattr(webview,'FileDialog',None),'OPEN',None)
        if dialog is None:
            dialog=webview.OPEN_DIALOG
        choice=ctx.window.create_file_dialog(dialog,allow_multiple=False,file_types=('Windows 程序 (*.exe)',))
        if not choice:
            return {'ok':True,'cancelled':True}
        selected=choice[0] if isinstance(choice,(tuple,list)) else choice
        if not isinstance(selected,str) or not re.match(r'^[A-Za-z]:[/\\]',selected) or os.path.splitext(selected)[1].lower()!='.exe' or not os.path.isfile(selected):
            return {'ok':False,'message':'请选择本机的 .exe 文件。'}
        os.startfile(selected,'open')
        return {'ok':True}

    def external_search(term):
        if not isinstance(term,str) or not 1 <= len(term.strip()) <= 100:
            raise ValueError('无效的搜索词。')
        url = 'https://store.steampowered.com/search/?' + urlencode({'term':term.strip()})
        return {'ok':bool(webbrowser.open(url,new=2))}

    def external(kind, value, name=''):
        id_ = appid(value)
        if kind not in LINKS:
            raise ValueError('未知站点')
        query = urlencode({'q': (name.strip()[:110] + ' ' if name else '') + id_ + ' mod'})
        return {'ok': bool(webbrowser.open(LINKS[kind].format(id=id_, query=query[2:]), new=2))}

    def preferences_load():
        saved = ctx.storage.get('dashboard_prefs')
        if not isinstance(saved, dict):
            return {'found': False}
        return {'found': True, 'favorites': saved.get('favorites', [])}

    def preferences_save(favorites):
        if not isinstance(favorites, list) or len(favorites) > 1200:
            raise ValueError('收藏数量超出范围')
        ids = list(dict.fromkeys(appid(value) for value in favorites))
        ctx.storage['dashboard_prefs'] = {'favorites': ids}
        ctx.save_storage()
        return {'ok': True}

    # 分类/进度/首次入库日期等界面状态：宿主 private mode 会清空 localStorage，
    # 主题插件版把它们存进同一个 plugins-data JSON，重启后仍在。
    def ui_state_load():
        state = ctx.storage.get('ui_state')
        return {'state': state if isinstance(state, dict) else {}}

    def ui_state_save(key, value=None):
        if not isinstance(key, str) or not key.strip() or len(key) > 80:
            raise ValueError('无效的状态键')
        state = ctx.storage.get('ui_state')
        state = dict(state) if isinstance(state, dict) else {}
        if value is None:
            state.pop(key, None)
        else:
            state[key] = value
        if len(state) > 200:
            raise ValueError('状态数量超出上限')
        previous = ctx.storage.get('ui_state')
        ctx.storage['ui_state'] = state
        try:
            ctx.save_storage()
        except Exception:
            if previous is None:
                ctx.storage.pop('ui_state', None)
            else:
                ctx.storage['ui_state'] = previous
            raise
        return {'ok': True}

    max_lua = 1024*1024
    max_lua_encoded = 4*((max_lua+2)//3)
    max_collection = 6*1024*1024  # Across all games, encoded size.
    lua_lock = threading.Lock()

    def lua_store(id_, name, encoded):
        # One copy per game. Files the user picks and files fetched from a
        # manifest hub share these limits so a download cannot exceed them.
        with lua_lock:
            previous=ctx.storage.get('local_lua_by_app',{})
            rows=dict(previous) if isinstance(previous,dict) else {}
            rows[id_]={'name':name,'encoded':encoded}
            size=sum(len(x.get('encoded','')) for x in rows.values() if isinstance(x,dict))
            if size>max_collection:
                raise ValueError('达到本地 Lua 容量上限，请先移除不需要的记录。')
            ctx.storage['local_lua_by_app']=rows
            try:
                ctx.save_storage()
            except Exception:
                ctx.storage['local_lua_by_app']=previous
                raise
        return {'ok':True}

    def lua_load(value):
        id_ = appid(value)
        with lua_lock:
            rows = ctx.storage.get('local_lua_by_app', {})
            item = rows.get(id_) if isinstance(rows, dict) else None
            if not isinstance(item, dict):
                return {'found':False}
            name, encoded = item.get('name',''), item.get('encoded','')
        result = {'found':True, 'name':name, 'encoded':encoded}
        # 老版本按「没有密钥的那行」认主键，会把 DLC 的 addappid 当成主程序，
        # 于是 1060670 的副本被存成 1110320.lua，逐次弹「编号不一致」。
        # 这里按内容重算一次：编号对得上就不再报不一致，文件名顺手改回 <编号>.lua，
        # 副本正文一个字都不动。
        try:
            meta = _lua_recipe(name, encoded)
        except ValueError as exc:
            result['warning'] = str(exc)
            return result
        if meta['id'] != id_:
            result['warning'] = ('副本内容是 AppID %s，与当前游戏 %s 不一致。'
                                 % (meta['id'], id_))
        better = meta['id'] + '.lua'
        if name != better:
            with lua_lock:
                rows = ctx.storage.get('local_lua_by_app', {})
                item = rows.get(id_) if isinstance(rows, dict) else None
                if isinstance(item, dict) and item.get('encoded') == encoded:
                    previous = rows
                    rows = dict(rows)
                    rows[id_] = {'name': better, 'encoded': encoded}
                    ctx.storage['local_lua_by_app'] = rows
                    try:
                        ctx.save_storage()
                    except Exception:
                        ctx.storage['local_lua_by_app'] = previous
                        raise
                    result['name'] = better
                    result['renamed_from'] = name
        return result

    def lua_text(name, data):
        if not isinstance(name,str) or not re.fullmatch(r'[^/\\:\x00-\x1f]{1,191}\.lua',name,re.I):
            raise ValueError('文件名必须是 .lua，不能包含路径。')
        if len(data)>max_lua:
            raise ValueError('文件不能超过 1 MiB。')
        try:
            text=data.decode('utf-8-sig')
        except UnicodeDecodeError:
            raise ValueError('只支持 UTF-8 Lua 纯文本。') from None
        if text.startswith('\x1b') or '\0' in text:
            raise ValueError('不支持二进制 Lua 文件。')
        if not text.strip():
            raise ValueError('Lua 文件为空。')
        return text

    def check_local_lua(id_, name, encoded):
        if not isinstance(encoded,str) or len(encoded)>max_lua_encoded:
            raise ValueError('文件不能超过 1 MiB。')
        try:
            data=base64.b64decode(encoded,validate=True)
        except ValueError:
            raise ValueError('只支持 UTF-8 Lua 纯文本。') from None
        text = lua_text(name, data)
        return _lua_check_identity(id_, name, text)

    def lua_pick(value=''):
        # Choose one local file in a native window. The renderer cannot supply a
        # path here. Only plain catalog metadata can leave this check; never
        # hand off credentials, executable scripts, downloads or stored copies.
        expected = appid(value) if value else ''
        if not ctx.window:
            return {'error':'文件选择窗口尚未就绪。'}
        webview = ctx.webview
        dialog = getattr(getattr(webview,'FileDialog',None),'OPEN',None)
        if dialog is None:
            dialog = webview.OPEN_DIALOG
        chosen = ctx.window.create_file_dialog(dialog, allow_multiple=False, file_types=('Lua (*.lua)',))
        if not chosen:
            return {'cancelled':True}
        if isinstance(chosen,(tuple,list)):
            if len(chosen)!=1:
                return {'error':'请一次选择一个 Lua 文件。'}
            chosen=chosen[0]
        if (not isinstance(chosen,str) or not re.match(r'^[A-Za-z]:[/\\]',chosen)
                or ':' in chosen[2:] or not chosen.lower().endswith('.lua')
                or not os.path.isfile(chosen) or os.path.islink(chosen)):
            return {'error':'请选择本机的 .lua 文件。'}
        name = os.path.basename(chosen)
        try:
            with open(chosen,'rb') as stream:
                text = lua_text(name, stream.read(max_lua+1))
            _lua_check_identity(expected,name,text)
            hint = _lua_id_hint(text)
            if not hint:
                return {'error':'未识别到唯一游戏编号。'}
            code = [line.strip() for line in text.splitlines() if line.strip() and not line.lstrip().startswith('--')]
            if (len(code)!=1 or not _lua_number.fullmatch(code[0])
                    or re.search(r'[0-9a-fA-F]{32,}',text)):
                return {'error':'此入口只接收普通游戏目录信息，不提交含密钥或其他指令的文件。'}
            return {'path':chosen,'id':appid(hint[0]),'name':name}
        except OSError:
            return {'error':'读取失败，请确认文件仍在本机且可读。'}
        except ValueError as exc:
            return {'error':str(exc)}

    def lua_inspect(value, name, encoded):
        try:
            return {'ok': True, 'message': check_local_lua(appid(value), name, encoded)}
        except ValueError as exc:
            return {'ok': False, 'message': str(exc)}

    def lua_save(value, name, encoded):
        id_ = appid(value)
        check_local_lua(id_, name, encoded)
        return lua_store(id_,name,encoded)

    def lua_remove(value):
        id_=appid(value)
        with lua_lock:
            previous=ctx.storage.get('local_lua_by_app',{})
            if not isinstance(previous,dict) or id_ not in previous:
                return {'ok':True}
            rows=dict(previous); del rows[id_]
            ctx.storage['local_lua_by_app']=rows
            try:
                ctx.save_storage()
            except Exception:
                ctx.storage['local_lua_by_app']=previous
                raise
        return {'ok':True}

    # ---- 一键导入：把 Lua 直接写进 Steam ------------------------------------
    # 宿主把解锁清单存成 <Steam>/config/stplug-in/<appid>.o，Steam 侧只读 .o。
    # 所以这里不自己拼二进制，而是把文本落到 .lua 后交给主程序同一条导入链路，
    # 由它生成 .o；文件名一律按**内容里**的 AppID 命名，避免文件名写错被拒。
    # 密钥不一定是纯十六进制：HubcapDB 的清单里就出现过 die5a3416… 这种。
    # 只要认出「第三个参数是引号字符串」即可，别让格式假设把整行吃掉——
    # 吃掉第一行就等于把主程序编号认成了别人的。
    _lua_addappid = re.compile(
        r'^[ \t]*addappid[ \t]*\([ \t]*([0-9]{1,10})[ \t]*(?:,[ \t]*([0-9])[ \t]*)?'
        r'(?:,[ \t]*["\']([^"\']{0,200})["\'][ \t]*)?\)',
        re.M)

    def _lua_recipe(name, encoded):
        if not isinstance(encoded,str) or len(encoded)>max_lua_encoded:
            raise ValueError('文件不能超过 1 MiB。')
        try:
            data = base64.b64decode(encoded, validate=True)
        except ValueError:
            raise ValueError('只支持 UTF-8 Lua 纯文本。') from None
        text = lua_text(name, data)
        # 先按行剥掉注释，再找 addappid，避免把注释里的示例编号当真。
        live = '\n'.join(line for line in text.splitlines()
                          if not line.lstrip().startswith('--'))
        rows = _lua_addappid.findall(live)
        if not rows:
            raise ValueError('没有找到 addappid 行，不是可导入的 Lua 清单。')
        primary = _lua_primary(text, rows)
        try:
            id_ = appid(primary)
        except ValueError:
            raise ValueError('清单里的游戏编号超出范围。') from None
        stem = name[:-4]
        file_id = stem if re.fullmatch('[0-9]{1,10}', stem) else ''
        return {'id': id_, 'file_id': file_id,
                'depots': len([r for r in rows if r[0] != primary]),
                'keys': len([r for r in rows if r[2]]),
                'header': _lua_header(text),
                'data': data, 'text': text}

    def _lua_sections(text):
        # 给每条 addappid 记下它前面最近的那行注释，用来认「这一段是 DLC」。
        labels = []
        last = ''
        for line in text.splitlines():
            body = line.strip()
            if not body:
                continue
            if body.startswith('--'):
                note = body.lstrip('-').strip()
                if note:
                    last = note[:80]
                continue
            for _ in _lua_addappid.finditer(body):
                labels.append(last)
        return labels

    def _lua_primary(text, rows):
        # 主程序编号 = 清单里第一条 addappid：Hubcap 的 -- MAIN APPLICATION 就在第一行，
        # SteamTools 也是 app 在前。**只有 addappid(id) 一个参数的那行不能当主键** ——
        # 本机 1060670 的清单第 16 行 addappid(1110320) 是 DLC 声明，按老规则会把 DLC
        # 当成主程序，导入出去的文件名就成了 1110320.o。只有被 DLC 段落包住的那行才跳过。
        labels = _lua_sections(text)
        for index, row in enumerate(rows):
            bare = not row[1] and not row[2]
            label = labels[index] if index < len(labels) else ''
            if bare and re.search(r'DLC|下载内容', label, re.I):
                continue
            return row[0]
        return rows[0][0]

    def _lua_header(text):
        # 只取开头连续注释里的短行，给界面当标题用，不回传整份文本。
        lines = []
        for line in text.splitlines()[:12]:
            body = line.strip()
            if not body.startswith('--'):
                if body:
                    break
                continue
            body = body[2:].strip(' -')
            if body and not re.search(r'https?://|Created:|Build', body, re.I):
                lines.append(body[:80])
            if len(lines) >= 2:
                break
        return ' · '.join(lines)[:120]

    def _steam_running():
        if os.name != 'nt':
            return False
        try:
            out = subprocess.run(['tasklist','/FI','IMAGENAME eq steam.exe'],
                                 capture_output=True, timeout=6,
                                 creationflags=_NO_WINDOW).stdout or b''
            return b'steam.exe' in out.lower()
        except (OSError, subprocess.SubprocessError):
            return False

    def lua_recipe(name, encoded):
        try:
            meta = _lua_recipe(name, encoded)
            note = ''
            if meta['file_id'] and meta['file_id'] != meta['id']:
                note = '文件名 %s 与内容 %s 不一致，已按内容编号导入。' % (meta['file_id'], meta['id'])
            return {'status': 'ok', 'id': meta['id'], 'title': meta['header'],
                    'depots': meta['depots'], 'keys': meta['keys'], 'note': note,
                    'name': name, 'bytes': len(meta['data'])}
        except ValueError as exc:
            return {'status': 'error', 'message': str(exc)}

    def lua_steam_state():
        root = _steam_root()
        folder = os.path.join(root, 'config', 'stplug-in') if root else ''
        count = 0
        if folder and os.path.isdir(folder):
            try:
                count = len([n for n in os.listdir(folder) if n.lower().endswith('.o')])
            except OSError:
                count = 0
        return {'steam': root or '', 'folder': folder,
                'exists': bool(folder and os.path.isdir(folder)),
                'count': count, 'running': _steam_running()}

    def lua_import(name, encoded):
        # 返回给界面的只有编号、文件名和结果，不含清单正文。
        meta = _lua_recipe(name, encoded)
        id_ = meta['id']
        root = _steam_root()
        if not root:
            return {'status': 'error', 'message': '没有找到 Steam 安装目录，无法导入。'}
        folder = os.path.join(root, 'config', 'stplug-in')
        try:
            os.makedirs(folder, exist_ok=True)
        except OSError as exc:
            return {'status': 'error', 'message': '创建 stplug-in 目录失败：%s' % exc}
        o_path = os.path.join(folder, id_ + '.o')
        lua_path = os.path.join(folder, id_ + '.lua')
        try:
            st_before = os.stat(o_path)
            before = st_before.st_mtime_ns
        except OSError:
            st_before = None
            before = 0
        # 名字必须和内容编号一致：宿主按文件名核对，桌面那份 4824280 就是反例。
        tmpdir = tempfile.mkdtemp(prefix='reina-lua-')
        tmp = os.path.join(tmpdir, id_ + '.lua')
        result, via, error, write_error = None, 'host', '', ''
        try:
            with open(tmp, 'wb') as stream:
                stream.write(meta['data'])
            # 主程序把这条链路叫 import_lua_files。直接走 ctx.api 最稳，
            # 拿不到方法或它抛错时再退回 ctx.call，两条都失败才自己落地。
            for attempt in (lambda: ctx.api.import_lua_files([tmp]),
                            lambda: ctx.call('import_lua_files', [tmp])):
                try:
                    result = attempt()
                    error = ''
                    break
                except Exception as exc:
                    error = str(exc)
            if result is None and error:
                via = 'local'
            # 主程序可能在另一个线程里写盘，这里等一小会儿再看，避免误判成「没生成」。
            after = 0
            for _ in range(20):
                try:
                    after = os.stat(o_path).st_mtime_ns
                except OSError:
                    after = 0
                if after and after != before:
                    break
                if not os.path.isfile(lua_path) and os.path.isfile(o_path):
                    break
                time.sleep(0.15)
            produced = bool(after and after != before)
            # .o 本来就在、这次也没改写：要么是同一份清单又导了一次，
            # 要么是盘上那份内容其实不一样（比如原来只有本体、这次是带 DLC 的）——
            # 后者必须覆盖，不能一句「已存在」糊过去。
            already = False
            if not produced and st_before is not None:
                already = _o_same(folder, id_, meta['data'])
            if not produced and not already:
                # 主程序没生成 .o 时，不再退回「只丢一份 .lua 等重启」：实测那样
                # Steam 不会自己生成 .o。密钥在手，就按宿主的算法自己写出 .o。
                wrote, why = _o_write(folder, id_, meta['text'])
                if wrote:
                    produced = True
                    via = 'direct'
                else:
                    write_error = why
                    try:
                        shutil.copyfile(tmp, lua_path)
                        via = 'staged' if via == 'host' else 'local'
                    except OSError as exc:
                        error = error or str(exc)
        finally:
            shutil.rmtree(tmpdir, ignore_errors=True)
        host_ok = isinstance(result, dict) and result.get('ok') is not False
        if already:
            via = 'same'
        if produced and via == 'direct':
            hint = '已直接写入 ' + id_ + '.o，重启 Steam 后生效。'
        elif produced:
            hint = '已生成 ' + id_ + '.o，重启 Steam 后生效。'
        elif already:
            hint = id_ + '.o 已经是这份清单，没有重复写入。重启 Steam 后生效。'
        else:
            # 两条路都失败才走到这里：优先报「自己写 .o」的原因，它更贴近结果。
            reason = write_error or error
            hint = ('没能写出 ' + id_ + '.o' + ('：' + reason if reason else '') +
                    '。已把 ' + id_ + '.lua 放进 stplug-in，重启 Steam 后由启动流程处理。')
        try:
            lua_store(id_, id_ + '.lua', base64.b64encode(meta['data']).decode('ascii'))
        except (ValueError, OSError):
            pass
        names = []
        if isinstance(result, dict):
            for item in (result.get('imported') or [])[:3]:
                if isinstance(item, dict) and item.get('name'):
                    names.append(str(item['name'])[:80])
            if result.get('message'):
                names.append(str(result['message'])[:120])
        return {'status': 'ok' if (produced or already or host_ok) else 'partial',
                'id': id_, 'title': meta['header'], 'depots': meta['depots'],
                'keys': meta['keys'], 'produced': bool(produced), 'already': already,
                'via': via, 'file': os.path.basename(o_path if (produced or already) else lua_path),
                'folder': folder, 'steam': root, 'needsRestart': True,
                'detail': ' · '.join(names)[:200], 'message': hint,
                'note': ('文件名与内容编号不一致，已按内容 %s 导入。' % id_
                         if meta['file_id'] and meta['file_id'] != id_ else '')}

    def lua_copies():
        # 插件里已保存的副本，只回元数据。正文不出后端，导入也在后端做。
        with lua_lock:
            rows = ctx.storage.get('local_lua_by_app', {})
            pairs = list(rows.items()) if isinstance(rows, dict) else []
        items = []
        for key, item in pairs:
            if not isinstance(item, dict):
                continue
            name, encoded = item.get('name', ''), item.get('encoded', '')
            try:
                meta = _lua_recipe(name, encoded)
            except ValueError as exc:
                items.append({'key': key, 'id': key, 'name': name, 'ok': False,
                              'reason': str(exc)[:60]})
                continue
            # 老版本可能把 DLC 编号当主键，这里一律按内容里的主键报。
            items.append({'key': key, 'id': meta['id'], 'name': name, 'ok': True,
                          'title': meta['header'], 'depots': meta['depots'],
                          'keys': meta['keys'], 'bytes': len(meta['data'])})
        items.sort(key=lambda x: (not x['ok'], x['id']))
        return {'status': 'ok', 'items': items, 'total': len(items)}

    def lua_import_saved(value):
        id_ = appid(value)
        with lua_lock:
            rows = ctx.storage.get('local_lua_by_app', {})
            item = rows.get(id_) if isinstance(rows, dict) else None
            if not isinstance(item, dict) and isinstance(rows, dict):
                # 副本可能挂在旧编号下，按内容编号再找一遍。
                for _, other in rows.items():
                    if not isinstance(other, dict):
                        continue
                    try:
                        if _lua_recipe(other.get('name', ''), other.get('encoded', ''))['id'] == id_:
                            item = other
                            break
                    except ValueError:
                        continue
        if not isinstance(item, dict):
            return {'status': 'error', 'message': '插件里没有 AppID ' + id_ + ' 的副本。'}
        encoded = item.get('encoded', '')
        try:
            meta = _lua_recipe(item.get('name', ''), encoded)
        except ValueError as exc:
            return {'status': 'error', 'message': str(exc)}
        # 用内容里的编号当文件名，老副本名字写错了也不会带出「文件名不一致」的提示。
        return lua_import(meta['id'] + '.lua', encoded)

    def lua_reveal():
        root = _steam_root()
        if not root:
            return {'status': 'error', 'message': '没有找到 Steam 安装目录。'}
        folder = os.path.join(root, 'config', 'stplug-in')
        if not os.path.isdir(folder):
            return {'status': 'error', 'message': 'stplug-in 目录还不存在。'}
        try:
            os.startfile(folder)
            return {'status': 'ok', 'message': '已打开 ' + folder}
        except OSError as exc:
            return {'status': 'error', 'message': '打开目录失败：%s' % exc}

    def steam_restart():
        # 优先让主程序自己重启，它知道 Steam 的启动参数和账号状态。
        try:
            result = ctx.call('steam_restart')
            if isinstance(result, dict) and result.get('ok') is False:
                raise ValueError(str(result.get('message') or '主程序没有重启 Steam。'))
            return {'status': 'ok', 'via': 'host',
                    'message': '已请求主程序重启 Steam。'}
        except Exception as exc:
            root = _steam_root()
            if not root:
                return {'status': 'error', 'message': '没有找到 Steam 安装目录。'}
            exe = os.path.join(root, 'steam.exe')
            if not os.path.isfile(exe):
                return {'status': 'error', 'message': '找不到 steam.exe，无法重启。'}
            try:
                subprocess.Popen([exe, '-shutdown'], creationflags=_NO_WINDOW)
            except OSError as err:
                return {'status': 'error',
                        'message': '重启失败：%s（%s）' % (err, str(exc)[:80])}
            def relaunch():
                for _ in range(60):
                    time.sleep(0.5)
                    if not _steam_running():
                        break
                time.sleep(1.5)
                try:
                    subprocess.Popen([exe, '-silent'], creationflags=_NO_WINDOW)
                except OSError:
                    pass
            threading.Thread(target=relaunch, daemon=True).start()
            return {'status': 'ok', 'via': 'process',
                    'message': '已关闭 Steam，随后自动重新启动。'}

    # ---- stplug-in 里的 .o 还原成 Lua --------------------------------------
    # 宿主的 app/lua_import.py 写得很清楚：<AppID>.lua 用 RC4 加密后存成
    # stplug-in/<AppID>.o，密钥和算法与远程 applist 共用一份。插件跑在宿主进程
    # 里，所以直接取它内存里那把密钥来解，不复制常量，宿主换密钥也不会失效。
    # 这一段只读 .o，绝不写 stplug-in。
    # 密钥缓存放在模块级，方便测试重置，也避免每次调用重建。

    def _rc4(key, data, limit=None):
        n = len(data) if limit is None else min(limit, len(data))
        box = list(range(256))
        j = 0
        for i in range(256):
            j = (j + box[i] + key[i % len(key)]) & 0xFF
            box[i], box[j] = box[j], box[i]
        i = j = 0
        out = bytearray(n)
        for p in range(n):
            i = (i + 1) & 0xFF
            j = (j + box[i]) & 0xFF
            box[i], box[j] = box[j], box[i]
            out[p] = data[p] ^ box[(box[i] + box[j]) & 0xFF]
        return bytes(out)

    def _o_reads(key, samples):
        # 每份 .o 解开都是 Lua：打印字符够多、又认得出 addappid，才算密钥对上。
        # 一次比对多份样本，错的密钥几乎不可能同时撞上。
        if not key:
            return False
        for raw in samples:
            if not raw:
                continue
            try:
                head = _rc4(key, raw[:96])
            except Exception:
                continue
            if not head:
                continue
            printable = sum(1 for c in head if 9 <= c <= 13 or 32 <= c <= 126)
            if printable >= len(head) * 0.9 and b'addappid' in head:
                return True
        return False

    def _o_variants(value):
        # 密钥可能是 bytes，也可能是十六进制字符串，两种都试。
        out = []
        if isinstance(value, (bytes, bytearray)):
            if 6 <= len(value) <= 128:
                out.append(bytes(value))
        elif isinstance(value, str):
            if not 6 <= len(value) <= 128:
                return out
            out.append(value.encode('utf-8', 'ignore'))
            if re.fullmatch(r'[0-9a-fA-F]{16,256}', value):
                try:
                    out.append(bytes.fromhex(value))
                except ValueError:
                    pass
        return out

    def _o_find(samples):
        # 先问宿主自己的模块要常量；拿不到再在宿主进程里找能解开样本的那一把。
        _o_diag['tried'] = 0
        first = []
        for name in ('app.applist', 'app.installer', 'app.lua_import', 'app.applist_cache',
                     'steamunlock.applist', 'steamunlock.installer',
                     'steamunlock.lua_import', 'steamunlock.applist_cache'):
            module = sys.modules.get(name)
            if module is None:
                continue
            first.extend(_o_variants(getattr(module, 'RC4_KEY', None)))
        for key in first:
            _o_diag['tried'] += 1
            if _o_reads(key, samples):
                return key
        for module in list(sys.modules.values()):
            table = getattr(module, '__dict__', None)
            if not isinstance(table, dict):
                continue
            for value in list(table.values()):
                if not isinstance(value, (bytes, bytearray, str)):
                    continue
                for key in _o_variants(value):
                    _o_diag['tried'] += 1
                    if _o_reads(key, samples):
                        return key
        return b''

    def _o_persist(key):
        try:
            ctx.storage['o_rc4_key'] = base64.b64encode(key).decode('ascii')
            ctx.save_storage()
        except Exception:
            pass

    def _o_trusted_key():
        # 宿主自己的常量最可信：不靠样本猜，stplug-in 还是空的时候也能直接写 .o。
        for name in ('app.applist', 'app.installer', 'app.lua_import', 'app.applist_cache',
                     'steamunlock.applist', 'steamunlock.installer',
                     'steamunlock.lua_import', 'steamunlock.applist_cache'):
            module = sys.modules.get(name)
            if module is None:
                continue
            for key in _o_variants(getattr(module, 'RC4_KEY', None)):
                return key
        return b''

    def _o_key(samples):
        # samples 只用来验证；写 .o 的时候可以不给，那就只用缓存或宿主常量。
        cached = _o_key_cache['value']
        if not cached:
            stored = ctx.storage.get('o_rc4_key')
            if isinstance(stored, str) and stored:
                try:
                    cached = base64.b64decode(stored, validate=True)
                except ValueError:
                    cached = b''
        if cached and (not samples or _o_reads(cached, samples)):
            _o_key_cache['value'] = cached
            return cached
        key = _o_trusted_key()
        if key and (not samples or _o_reads(key, samples)):
            _o_key_cache['value'] = key
            _o_persist(key)
            return key
        if not samples:
            return b''
        key = _o_find(samples)
        if key:
            _o_key_cache['value'] = key
            _o_persist(key)
        return key

    def _o_folder():
        root = _steam_root()
        folder = os.path.join(root, 'config', 'stplug-in') if root else ''
        if not folder or not os.path.isdir(folder):
            return '', root, []
        try:
            names = [n for n in os.listdir(folder)
                     if n.lower().endswith('.o') and n.lower() != 'appinfos.o']
        except OSError:
            return folder, root, []
        return folder, root, sorted(names)

    def _o_sample(folder, names):
        # 取几份开头当样本：单份可能只剩注释，多份一起验证才稳。
        heads = []
        for name in names[:12]:
            try:
                with open(os.path.join(folder, name), 'rb') as stream:
                    head = stream.read(96)
            except OSError:
                continue
            if head:
                heads.append(head)
        return heads

    def _o_write(folder, id_, text):
        # 宿主做的事其实就是「RC4 加密 + 存成同名 .o」（见 app/lua_import.py）。
        # 密钥既然拿得到，插件就自己算，不必再借主程序那条链路。
        # 写完立刻解密回读，字节对得上才敢报「已生成」。
        key = _o_key([])
        if not key:
            return False, '没拿到宿主的 RC4 密钥'
        data = text.encode('utf-8')
        try:
            cipher = _rc4(key, data)
        except Exception as exc:
            return False, str(exc)
        if _rc4(key, cipher) != data:
            return False, '加密自检失败'
        target = os.path.join(folder, id_ + '.o')
        staging = target + '.reina-new'
        try:
            with open(staging, 'wb') as stream:
                stream.write(cipher)
            os.replace(staging, target)
        except OSError as exc:
            try:
                os.remove(staging)
            except OSError:
                pass
            return False, str(exc)
        try:
            with open(target, 'rb') as stream:
                if _rc4(key, stream.read()) != data:
                    return False, '写回校验不一致'
        except OSError as exc:
            return False, str(exc)
        return True, ''

    def _o_same(folder, id_, data):
        # 盘上那份 .o 解出来是不是同一份清单。内容不同就要覆盖，不能报「已存在」。
        key = _o_key([])
        if not key:
            return False
        try:
            with open(os.path.join(folder, id_ + '.o'), 'rb') as stream:
                raw = stream.read()
        except OSError:
            return False
        try:
            return _rc4(key, raw) == data
        except Exception:
            return False

    def _o_text(key, folder, name):
        with open(os.path.join(folder, name), 'rb') as stream:
            raw = stream.read()
        try:
            return _rc4(key, raw).decode('utf-8')
        except (UnicodeDecodeError, ValueError):
            return ''

    def _o_rows(text):
        live = '\n'.join(line for line in text.splitlines()
                         if not line.lstrip().startswith('--'))
        return _lua_addappid.findall(live)

    def o_scan():
        folder, root, names = _o_folder()
        if not folder:
            return {'status': 'error', 'items': [],
                    'message': '没有找到 Steam 的 stplug-in 目录。'}
        if not names:
            return {'status': 'ok', 'items': [], 'total': 0, 'ok': 0, 'bad': 0,
                    'folder': folder, 'message': 'stplug-in 里还没有 .o 文件。'}
        key = _o_key(_o_sample(folder, names))
        if not key:
            return {'status': 'error', 'items': [], 'total': len(names),
                    'folder': folder,
                    'message': '没拿到宿主的 RC4 密钥（试了 %d 个候选），这次解不开；'
                               '插件需要在主程序进程里运行才能借用同一把密钥。'
                               % _o_diag['tried']}
        items = []
        good = 0
        for name in names:
            id_ = name[:-2]
            try:
                text = _o_text(key, folder, name)
            except OSError:
                items.append({'id': id_, 'ok': False,
                              'reason': '读不到文件'})
                continue
            rows = _o_rows(text)
            if not rows:
                items.append({'id': id_, 'ok': False,
                              'reason': '解不出 addappid'})
                continue
            good += 1
            primary = rows[0][0]
            items.append({'id': id_, 'ok': True,
                          'bytes': len(text), 'title': _lua_header(text),
                          'depots': len([r for r in rows if r[0] != primary]),
                          'keys': len([r for r in rows if r[2]])})
        # 列表只回前 400 条，够看也够点；导出走的是全部文件。
        shown = items[:400]
        return {'status': 'ok', 'folder': folder, 'total': len(names),
                'ok': good, 'bad': len(names) - good,
                'items': shown, 'shown': len(shown), 'steam': root,
                'message': '%d 个 .o 里还原出 %d 份 Lua。' % (len(names), good)}

    def o_text(value):
        try:
            id_ = appid(value)
        except ValueError:
            return {'status': 'error', 'message': '游戏编号无效。'}
        folder, root, names = _o_folder()
        name = id_ + '.o'
        if not folder:
            return {'status': 'error', 'message': '没有找到 Steam 的 stplug-in 目录。'}
        if name not in names:
            return {'status': 'error', 'message': 'stplug-in 里没有 ' + name + '。'}
        key = _o_key(_o_sample(folder, names))
        if not key:
            return {'status': 'error', 'message': '没拿到宿主的 RC4 密钥，这次解不开。'}
        try:
            text = _o_text(key, folder, name)
        except OSError as exc:
            return {'status': 'error', 'message': '读取失败：%s' % exc}
        if not text:
            return {'status': 'error', 'message': '这份 .o 解不出文本。'}
        return {'status': 'ok', 'id': id_, 'name': name,
                'bytes': len(text), 'text': text, 'title': _lua_header(text)}

    def o_export():
        folder, root, names = _o_folder()
        if not folder or not names:
            return {'status': 'error', 'message': '没有可导出的 .o 文件。'}
        key = _o_key(_o_sample(folder, names))
        if not key:
            return {'status': 'error', 'message': '没拿到宿主的 RC4 密钥，这次解不开。'}
        # 导到 Steam 目录之外：stplug-in 里的 .lua 会被再次导入，不能放那里。
        out = os.path.join(os.path.expanduser('~'), 'Desktop')
        if not os.path.isdir(out):
            out = os.path.expanduser('~')
        out = os.path.join(out, 'stplug-in-lua')
        try:
            os.makedirs(out, exist_ok=True)
        except OSError as exc:
            return {'status': 'error', 'message': '创建导出目录失败：%s' % exc}
        written = 0
        failed = 0
        for name in names:
            try:
                text = _o_text(key, folder, name)
            except OSError:
                failed += 1
                continue
            if not text:
                failed += 1
                continue
            try:
                with open(os.path.join(out, name[:-2] + '.lua'), 'w',
                          encoding='utf-8', newline='') as stream:
                    stream.write(text)
                written += 1
            except OSError:
                failed += 1
        return {'status': 'ok', 'folder': out, 'written': written,
                'failed': failed,
                'message': '已导出 %d 份 Lua 到 %s。' % (written, out)}

    # ---- HubcapDB Lua manifests -------------------------------------------
    # The API key belongs to the user and stays in this plugin's own storage.
    # It is never returned to the renderer, logged, or attached to a response.
    hub_base = 'https://hubcapmanifest.com'
    hub_parts = {'full':'', 'basegame':'/basegame', 'dlc':'/dlc'}
    hub_lock = threading.Lock()

    def hub_key_read():
        with hub_lock:
            value = ctx.storage.get('hub_api_key')
        key = value.strip() if isinstance(value, str) else ''
        return key if re.fullmatch(r'[!-~]{8,200}', key) else ''

    def hub_key_state():
        key = hub_key_read()
        if not key:
            return {'status':'ok','saved':False,'mask':''}
        return {'status':'ok','saved':True,'mask':(key[:4]+'…'+key[-4:]) if len(key)>12 else '已保存'}

    def hub_key_write(key):
        with hub_lock:
            previous = ctx.storage.get('hub_api_key')
            had = previous is not None
            ctx.storage['hub_api_key'] = key
            try:
                ctx.save_storage()
            except Exception:
                if had:
                    ctx.storage['hub_api_key'] = previous
                raise

    def hub_key_save(value):
        if not isinstance(value, str):
            raise ValueError('API Key 无效。')
        key = value.strip()
        if not re.fullmatch(r'[!-~]{8,200}', key):
            raise ValueError('API Key 只能是 8–200 个可见 ASCII 字符，不能包含空格。')
        hub_key_write(key)
        return hub_key_state()

    def hub_key_clear():
        if not hub_key_read():
            return hub_key_state()
        hub_key_write('')
        return hub_key_state()

    def hub_request(path, params, limit, timeout=20):
        key = hub_key_read()
        if not key:
            raise ValueError('还没有保存 HubcapDB API Key，请先在「额外搜索」里添加。')
        url = hub_base + path + ('?' + urlencode(params) if params else '')
        headers = {'Authorization':'Bearer '+key, 'Accept':'*/*',
                   'User-Agent':'GameLibraryPlus/3.6'}
        try:
            with build_opener(NoRedirect()).open(Request(url, headers=headers), timeout=timeout) as stream:
                return stream.read(limit+1)
        except HTTPError as exc:
            try:
                exc.read(4000)
            except Exception:
                pass
            finally:
                exc.close()
            known = {401:'HubcapDB 拒绝了这个 API Key，请在「额外搜索」里更新。',
                     403:'这个 API Key 没有该接口的权限。',
                     404:'HubcapDB 里没有这个 AppID 的清单。',
                     429:'已达到 HubcapDB 的每日用量上限，请稍后再试。'}
            raise ValueError(known.get(exc.code) or 'HubcapDB 返回 HTTP %d。' % exc.code) from None
        except (OSError, ValueError):
            raise ValueError('连接 HubcapDB 失败或超时，请稍后重试。') from None

    def hub_search(term):
        if not isinstance(term, str):
            raise ValueError('无效的搜索词。')
        query = ' '.join(term.split())
        if not 1 <= len(query) <= 100:
            raise ValueError('请输入 1–100 个搜索字符。')
        if len(query) < 3:
            raise ValueError('HubcapDB 至少要 3 个字符；也可以直接输入 AppID。')
        raw = hub_request('/api/v1/search', {'q':query, 'limit':30}, 1024*1024, timeout=15)
        try:
            payload = json.loads(raw)
        except ValueError:
            raise ValueError('HubcapDB 返回了无法解析的搜索结果。') from None
        rows = []
        total = 0
        if isinstance(payload, list):
            rows = payload
        elif isinstance(payload, dict):
            total = _number(payload.get('total_matches')) or 0
            for name in ('results','items','games','rows','data'):
                if isinstance(payload.get(name), list):
                    rows = payload[name]
                    break
        out, seen = [], set()
        for row in rows[:60]:
            if not isinstance(row, dict):
                continue
            raw_id = next((row[k] for k in ('game_id','app_id','appid','appId','id')
                           if row.get(k) not in (None,'')), None)
            try:
                id_ = appid(raw_id)
            except (TypeError, ValueError):
                continue
            if id_ in seen:
                continue
            seen.add(id_)
            label = next((row[k] for k in ('game_name','name','title')
                          if isinstance(row.get(k), str) and row[k].strip()), '')
            # manifest_available is the site's own flag; only hide it when the
            # API says there is nothing to download for that AppID.
            ready = row.get('manifest_available')
            art = row.get('header_image')
            out.append({'id':id_, 'name':plain(label) or 'AppID '+id_,
                        'ready':True if ready is None else bool(ready),
                        'image': art if isinstance(art,str) and 8 <= len(art) <= 400 else '',
                        'date': plain(row.get('uploaded_date'))})
        if not out and not rows:
            return {'status':'ok', 'items':[], 'total':total}
        return {'status':'ok', 'items':out, 'total':total or len(out)}

    def hub_usage():
        raw = hub_request('/api/v1/user/stats', None, 128*1024, timeout=15)
        try:
            payload = json.loads(raw)
        except ValueError:
            raise ValueError('HubcapDB 返回了无法解析的用量信息。') from None
        if not isinstance(payload, dict):
            raise ValueError('HubcapDB 返回了无法解析的用量信息。')
        def count(value):
            # The API sends plain integers here, not the strings Steam uses.
            if isinstance(value, bool):
                return None
            if isinstance(value, int) and 0 <= value <= 10**9:
                return value
            return _number(value, 10**9)
        return {'status':'ok', 'used':count(payload.get('daily_usage')),
                'limit':count(payload.get('daily_limit')),
                'user':plain(payload.get('username')) or '',
                'expires':plain(payload.get('api_key_expires_at')) or '',
                'allowed':payload.get('can_make_requests') is not False}

    def hub_lua(value, part='full'):
        id_ = appid(value)
        if part not in hub_parts:
            return {'status': 'error', 'message': '未知的清单类型。'}
        try:
            raw = hub_request('/api/v1/lua' + hub_parts[part] + '/' + id_, None,
                              max_lua+1, timeout=30)
        except (OSError, ValueError) as exc:
            return {'status': 'error',
                    'message': '下载失败：%s' % (str(exc)[:120] or '网络不可用')}
        if len(raw) > max_lua:
            return {'status': 'error', 'message': 'Lua 清单超过 1 MiB，未保存。'}
        try:
            text = raw.decode('utf-8-sig')
        except UnicodeDecodeError:
            return {'status': 'error',
                    'message': 'HubcapDB 返回的不是 UTF-8 文本，已停止。'}
        if not text.strip() or '\0' in text or text.startswith('\x1b'):
            return {'status': 'error',
                    'message': 'HubcapDB 返回的不是文本 Lua，已停止。'}
        # HubcapDB 清单里写的编号不一定是请求的那一款（桌面那份 4824280 的内容就是
        # 4824820），按内容里的 addappid 定文件名，编号不一致只作提示，不拦下载。
        encoded = base64.b64encode(raw).decode('ascii')
        try:
            meta = _lua_recipe(id_ + '.lua', encoded)
        except ValueError as exc:
            return {'status': 'error', 'message': str(exc)}
        actual = meta['id']
        name = actual + '.lua'
        note = ('' if actual == id_ else
                '清单内容编号是 %s，与当前游戏 %s 不一致；副本已按内容编号命名。'
                % (actual, id_))
        lua_store(id_, name, encoded)
        return {'status': 'ok', 'name': name, 'bytes': len(raw), 'part': part,
                'id': actual, 'note': note}

    # Cover art the search response points at. Steam's CDN is the only host
    # allowed, and the bytes are re-encoded as a data URI so the renderer never
    # loads a remote image directly.
    hub_image_hosts = ('steamstatic.com',)
    hub_image_lock = threading.Lock()
    hub_image_cache = {}

    def hub_image(url):
        if not isinstance(url, str) or len(url) > 400:
            raise ValueError('封面地址无效。')
        target = urlsplit(url)
        host = (target.hostname or '').lower()
        if (target.scheme != 'https' or target.fragment or target.query
                or not any(host == h or host.endswith('.'+h) for h in hub_image_hosts)
                or '..' in target.path or '%' in target.path):
            raise ValueError('封面地址不是受支持的 Steam 图床。')
        with hub_image_lock:
            if url in hub_image_cache:
                return {'status':'ok','image':hub_image_cache[url]}
        try:
            raw = _site_get(url, 900_000, timeout=10)
        except (OSError, ValueError):
            raise ValueError('读取封面失败。') from None
        mime = _cover_bytes(raw)
        if not mime:
            raise ValueError('封面不是可用的图片格式。')
        image = 'data:' + mime + ';base64,' + base64.b64encode(raw).decode('ascii')
        with hub_image_lock:
            if len(hub_image_cache) >= 60:
                hub_image_cache.pop(next(iter(hub_image_cache)))
            hub_image_cache[url] = image
        return {'status':'ok','image':image}

    depot_lock = threading.RLock()
    depot_mem = {}
    depot_executor = cf.ThreadPoolExecutor(max_workers=6)
    depot_prune = {'at': 0.0}

    def _depot_pics_dir():
        return os.path.join(_depot_dir(), 'pics')

    def _depot_tokens_load():
        path = os.path.join(_depot_dir(), 'appaccesstokens.json')
        try:
            st = os.stat(path)
        except OSError:
            return {}
        stamp = (path, st.st_mtime_ns, st.st_size)
        with depot_lock:
            if depot_mem.get('tstamp') == stamp and isinstance(depot_mem.get('tokens'), dict):
                return depot_mem['tokens']
        try:
            with open(path, 'rb') as handle:
                raw = handle.read(_DEPOT_TOKENS_MAX + 1)
            tokens = _depot_parse_tokens(raw) if len(raw) <= _DEPOT_TOKENS_MAX else {}
        except OSError:
            tokens = {}
        with depot_lock:
            depot_mem['tstamp'] = stamp
            depot_mem['tokens'] = tokens
        return tokens

    def _depot_keys_load():
        path = os.path.join(_depot_dir(), 'depotkeys.json')
        try:
            st = os.stat(path)
        except OSError:
            return None, {}
        stamp = (path, st.st_mtime_ns, st.st_size)
        with depot_lock:
            keys = depot_mem.get('keys') if depot_mem.get('stamp') == stamp else None
        if not isinstance(keys, dict):
            try:
                with open(path, 'rb') as handle:
                    raw = handle.read(_DEPOT_KEYS_MAX + 1)
                if len(raw) > _DEPOT_KEYS_MAX:
                    raise ValueError('too large')
                keys = _depot_parse_keys(raw)
            except (OSError, ValueError):
                raise ValueError('本地密钥库损坏或格式无效，请在「设置」里更新本地数据库。') from None
            with depot_lock:
                depot_mem['stamp'] = stamp
                depot_mem['keys'] = keys
        return keys, _depot_tokens_load()

    def _depot_pics_count():
        try:
            return len([n for n in os.listdir(_depot_pics_dir()) if n.endswith('.json')])
        except OSError:
            return 0

    def _depot_status_now():
        folder = _depot_dir()
        keys_path = os.path.join(folder, 'depotkeys.json')
        ready = os.path.isfile(keys_path)
        meta = _depot_read_meta(folder)
        kinfo = meta.get('keys') if isinstance(meta.get('keys'), dict) else {}
        tinfo = meta.get('tokens') if isinstance(meta.get('tokens'), dict) else {}
        count = kinfo.get('count') if isinstance(kinfo.get('count'), int) else 0
        updated = str(kinfo.get('updated') or '')
        updated_ts = kinfo.get('updatedTs') if isinstance(kinfo.get('updatedTs'), (int, float)) else 0
        if ready and (not count or not updated):
            try:
                keys, _ = _depot_keys_load()
                count = len(keys)
                try:
                    mtime = os.path.getmtime(keys_path)
                    updated = _depot_fmt_time(mtime)
                    updated_ts = mtime
                except OSError:
                    pass
            except ValueError:
                ready = False
        tokens_path = os.path.join(folder, 'appaccesstokens.json')
        tokens_ready = os.path.isfile(tokens_path)
        tcount = tinfo.get('count') if isinstance(tinfo.get('count'), int) else 0
        tupdated = str(tinfo.get('updated') or '')
        if tokens_ready and (not tcount or not tupdated):
            try:
                tcount = len(_depot_tokens_load())
                tupdated = _depot_fmt_time(os.path.getmtime(tokens_path))
            except OSError:
                pass
        total_bytes = 0
        for name in ('depotkeys.json', 'appaccesstokens.json', 'meta.json'):
            try:
                total_bytes += os.path.getsize(os.path.join(folder, name))
            except OSError:
                pass
        return {'status': 'ok', 'ready': bool(ready), 'count': int(count), 'updated': updated,
                'updatedTs': updated_ts, 'tokens': int(tcount) if tokens_ready else 0,
                'tokensUpdated': tupdated, 'pics': _depot_pics_count(),
                'bytes': total_bytes, 'dir': folder}

    def _depot_update_locked():
        folder = _depot_dir()
        try:
            os.makedirs(folder, exist_ok=True)
        except OSError as exc:
            return {'status': 'error', 'message': '无法创建本地缓存目录：%s' % exc}
        try:
            raw, modified = _depot_download(DEPOT_KEYS_URL, _DEPOT_KEYS_MAX, timeout=60)
        except Exception as exc:
            return {'status': 'error', 'message': '下载本地密钥库失败：%s' % _depot_net_reason(exc)}
        try:
            keys = _depot_parse_keys(raw)
        except ValueError as exc:
            return {'status': 'error', 'message': '下载的密钥库无效：%s' % exc}
        try:
            _depot_write(os.path.join(folder, 'depotkeys.json'), raw)
        except OSError as exc:
            return {'status': 'error', 'message': '写入本地密钥库失败：%s' % exc}
        now = time.time()
        meta = _depot_read_meta(folder)
        meta['keys'] = {'count': len(keys), 'updated': _depot_fmt_time(now), 'updatedTs': now,
                        'bytes': len(raw), 'sourceUpdated': modified}
        with depot_lock:
            depot_mem.pop('stamp', None)
            depot_mem.pop('keys', None)
        tokens_new = 0
        tokens_error = ''
        try:
            traw, _ = _depot_download(DEPOT_TOKENS_URL, _DEPOT_TOKENS_MAX, timeout=30)
            tokens = _depot_parse_tokens(traw)
            if not tokens:
                raise ValueError('empty')
            _depot_write(os.path.join(folder, 'appaccesstokens.json'), traw)
            tnow = time.time()
            meta['tokens'] = {'count': len(tokens), 'updated': _depot_fmt_time(tnow),
                              'updatedTs': tnow, 'bytes': len(traw)}
            tokens_new = len(tokens)
            with depot_lock:
                depot_mem.pop('tstamp', None)
                depot_mem.pop('tokens', None)
        except Exception as exc:
            tokens_error = _depot_net_reason(exc)
        _depot_save_meta(meta, folder)
        status = _depot_status_now()
        text = '本地数据库已更新：%s 个清单密钥' % format(status.get('count', len(keys)), ',')
        if status.get('tokens'):
            text += '、%s 个访问令牌' % format(status['tokens'], ',')
            if not tokens_new:
                text += '（访问令牌未刷新：%s）' % (tokens_error or '沿用旧数据')
        elif not tokens_new:
            text += '（访问令牌暂不可用：%s）' % (tokens_error or '下载失败')
        status['message'] = text + '。'
        return status

    def _depot_ensure_keys():
        folder = _depot_dir()
        if not os.path.isfile(os.path.join(folder, 'depotkeys.json')):
            with depot_lock:
                if not os.path.isfile(os.path.join(folder, 'depotkeys.json')):
                    result = _depot_update_locked()
                    if result.get('status') != 'ok':
                        raise ValueError('本地密钥库尚未初始化：%s' % (result.get('message') or '下载失败。'))
        return _depot_keys_load()

    def _depot_pics_fetch(id_, force=False):
        folder = _depot_pics_dir()
        path = os.path.join(folder, id_ + '.json')
        cached = None
        fresh = False
        try:
            st = os.stat(path)
            if st.st_size <= _DEPOT_PICS_MAX:
                payload = _depot_read_json(path)
                data = payload.get('data') if isinstance(payload, dict) else None
                info = data.get(id_) if isinstance(data, dict) else None
                if isinstance(info, dict) and info:
                    cached = info
                    fresh = (not force) and (time.time() - st.st_mtime < _DEPOT_PICS_TTL)
        except OSError:
            cached = None
        if fresh:
            return cached
        try:
            raw, _ = _depot_download(DEPOT_PICS_URL % id_, _DEPOT_PICS_MAX, timeout=20)
            payload = json.loads(raw.decode('utf-8'))
            data = payload.get('data') if isinstance(payload, dict) else None
            info = data.get(id_) if isinstance(data, dict) else None
            if not isinstance(info, dict) or not info:
                raise ValueError('empty')
            try:
                _depot_write(path, raw)
            except OSError:
                pass
            return info
        except Exception:
            return cached

    def _depot_prune_pics():
        folder = _depot_pics_dir()
        try:
            names = [n for n in os.listdir(folder) if n.endswith('.json')]
        except OSError:
            return
        if len(names) <= 2000:
            return
        rows = []
        for name in names:
            path = os.path.join(folder, name)
            try:
                rows.append((os.path.getmtime(path), path))
            except OSError:
                pass
        rows.sort()
        for _, path in rows[:max(0, len(rows) - 1500)]:
            try:
                os.remove(path)
            except OSError:
                pass

    def _depot_fields(built):
        if not isinstance(built, dict):
            return {}
        def slim(rows):
            out = []
            for row in rows[:40]:
                out.append({'id': row['id'], 'kind': row['kind'], 'dlc': row.get('dlc', ''),
                            'size': row.get('size', 0), 'os': row.get('os', ''),
                            'critical': bool(row.get('critical'))})
            return out
        critical = built.get('critical') or []
        optional = built.get('optional') or []
        return {'stats': built.get('stats') or {},
                'criticalCount': len(critical), 'optionalCount': len(optional),
                'missingCritical': slim(critical), 'missingOptional': slim(optional)}

    def _depot_hub_fallback(id_, part, reason, built):
        if not hub_key_read():
            return None, '未保存 HubcapDB API Key'
        result = hub_lua(id_, part)
        if isinstance(result, dict) and result.get('status') == 'ok':
            out = dict(result)
            out['source'] = 'hub'
            out['fallback'] = True
            out['warning'] = ('%s，已回退 HubcapDB 获取。' % reason)[:240]
            out.update(_depot_fields(built))
            out.pop('message', None)
            return out, ''
        message = str((result or {}).get('message') or 'HubcapDB 下载失败。')[:120]
        return None, message

    def depot_status():
        try:
            return _depot_status_now()
        except Exception as exc:
            return {'status': 'error', 'ready': False, 'count': 0, 'updated': '',
                    'updatedTs': 0, 'tokens': 0, 'tokensUpdated': '', 'pics': 0,
                    'bytes': 0, 'dir': _depot_dir(), 'message': str(exc)[:120]}

    def depot_update():
        with depot_lock:
            return _depot_update_locked()

    def depot_lua(value, part='full'):
        try:
            id_ = appid(value)
        except ValueError as exc:
            return {'status': 'error', 'message': str(exc)}
        if part not in hub_parts:
            return {'status': 'error', 'message': '未知的清单类型。'}
        try:
            keys, tokens = _depot_ensure_keys()
        except Exception as exc:
            return {'status': 'error', 'message': str(exc)[:200]}
        fetch = lambda target: _depot_pics_fetch(target)
        info = fetch(id_)
        if isinstance(info, dict) and info:
            dlc_ids = _depot_dlc_ids(info)
            if dlc_ids:
                try:
                    list(depot_executor.map(fetch, dlc_ids))
                except Exception:
                    pass
        if not isinstance(info, dict) or not info:
            reason = '无法读取 Steam PICS 信息'
            fallback, error = _depot_hub_fallback(id_, part, reason, None)
            if fallback is not None:
                return fallback
            if error and error != '未保存 HubcapDB API Key':
                message = '无法读取 AppID %s 的 Steam PICS 信息，HubcapDB 回退失败：%s' % (id_, error)
            else:
                message = '无法读取 AppID %s 的 Steam PICS 信息，也未保存 HubcapDB API Key。' % id_
            return {'status': 'error', 'message': message}
        try:
            built = _depot_build(id_, part, keys, tokens, fetch)
        except Exception as exc:
            built = {'status': 'error', 'message': '本地生成失败：%s' % (str(exc)[:120] or '未知错误')}
        if built.get('status') == 'missing_pics':
            fallback, error = _depot_hub_fallback(id_, part, '无法读取 Steam PICS 信息', None)
            if fallback is not None:
                return fallback
            return {'status': 'error', 'message': str(built.get('message') or '没有找到 Steam PICS 信息。')}
        if built.get('status') == 'no_dlc':
            return {'status': 'error', 'message': str(built.get('message') or '没有可生成的 DLC 清单。')}
        if built.get('status') != 'ok':
            return {'status': 'error', 'message': str(built.get('message') or '本地生成失败。')[:200]}
        raw = built['text'].encode('utf-8')
        if len(raw) > max_lua:
            return {'status': 'error', 'message': '生成的 Lua 清单超过 1 MiB，未保存。'}
        encoded = base64.b64encode(raw).decode('ascii')
        try:
            meta = _lua_recipe(id_ + '.lua', encoded)
        except ValueError as exc:
            return {'status': 'error', 'message': str(exc)}
        critical = built.get('critical') or []
        fallback_error = ''
        if critical:
            reason = '本地密钥库缺少 %d 个关键清单密钥' % len(critical)
            fallback, error = _depot_hub_fallback(id_, part, reason, built)
            if fallback is not None:
                return fallback
            fallback_error = error
        actual = meta['id']
        name = actual + '.lua'
        note = ('' if actual == id_ else
                '清单内容编号是 %s，与当前游戏 %s 不一致；副本已按内容编号命名。' % (actual, id_))
        try:
            lua_store(id_, name, encoded)
        except ValueError as exc:
            return {'status': 'error', 'message': str(exc)}
        result = {'status': 'ok', 'name': name, 'bytes': len(raw), 'part': part,
                  'id': actual, 'title': meta['header'], 'depots': meta['depots'],
                  'keys': meta['keys'], 'note': note, 'source': 'local', 'fallback': False}
        result.update(_depot_fields(built))
        warning = ''
        if critical:
            warning = ('%s，且无法回退 HubcapDB（%s），已先生成本地清单。'
                       % ('本地密钥库缺少 %d 个关键清单密钥' % len(critical), fallback_error))
        optional_count = result.get('optionalCount') or 0
        if warning:
            result['warning'] = warning[:260]
        if optional_count:
            extra = '另有 %d 个非关键清单密钥缺失。' % optional_count
            result['warning'] = ((result.get('warning', '') + ' ' + extra).strip())[:300]
        now = time.time()
        if now - depot_prune['at'] > 600:
            depot_prune['at'] = now
            try:
                _depot_prune_pics()
            except Exception:
                pass
        return result

    def trainer_check(term, value=''):
        # 全局匹配：任意一条作者条目包含关键词即可，不再要求标题完全相等。
        query = ' '.join(str(term or '').split())[:100]
        if not query:
            raise ValueError('需要一个游戏名来匹配修改器。')
        # 中文名在风灵月影里查不到，先用 Steam 英文名换一次再匹配。
        if re.search(r'[^\x00-\x7f]', query) and value:
            try:
                alt = fetch_trainer_name(appid(value))
                if alt.get('status') == 'ok' and alt.get('name'):
                    query = alt['name'][:100]
            except (TypeError, ValueError):
                pass
            except Exception:
                pass
        key = _title_key(query)
        if not key:
            raise ValueError('游戏名里没有可用于匹配的字符。')
        html = _site_get(_trainer_web_search(query), 2_000_000).decode('utf-8','replace')
        rows = _trainer_results(html)
        hits = [r for r in rows if key in _title_key(r['name'])]
        hits.sort(key=lambda r: (0 if _title_key(r['name']) == key else 1,
                                 0 if _title_key(r['name']).startswith(key) else 1))
        return {'status':'ok','found':bool(hits),
                'items':[{'name':r['name'],'url':r['url']} for r in hits[:3]]}

    def hub_lookup(value):
        # 按 AppID 精确查一条，用来把「AppID 3602290」换回真实游戏名并带封面。
        id_ = appid(value)
        raw = hub_request('/api/v1/search', {'q':id_, 'appid':'true', 'limit':5}, 512*1024, timeout=15)
        try:
            payload = json.loads(raw)
        except ValueError:
            raise ValueError('HubcapDB 返回了无法解析的结果。') from None
        rows = payload.get('results') if isinstance(payload, dict) else None
        for row in rows or []:
            if not isinstance(row, dict):
                continue
            try:
                if appid(row.get('game_id')) != id_:
                    continue
            except (TypeError, ValueError):
                continue
            art = row.get('header_image')
            ready = row.get('manifest_available')
            return {'status':'ok', 'found':True, 'id':id_,
                    'name':plain(row.get('game_name')) or '',
                    'ready':True if ready is None else bool(ready),
                    'image':art if isinstance(art,str) and 8 <= len(art) <= 400 else '',
                    'date':plain(row.get('uploaded_date'))}
        return {'status':'ok', 'found':False, 'id':id_}

    def steam_name(value):
        # HubcapDB 没收录时，用 Steam 商店的简体中文名兜底。
        id_ = appid(value)
        try:
            data = fetch_store(id_)
            if data.get('status') == 'ok' and data.get('name'):
                return {'status':'ok', 'name':data['name']}
        except Exception:
            pass
        try:
            alt = fetch_trainer_name(id_)
            if alt.get('status') == 'ok' and alt.get('name'):
                return {'status':'ok', 'name':alt['name']}
        except Exception:
            pass
        return {'status':'missing', 'name':''}

    # ------------------------------------------------------------ 本地存档
    # 存档位置以各账号 userdata/<AppID>/remotecache.vdf 为准，按 root 类型解析真实根目录。
    from functools import wraps
    save_lock = threading.RLock()

    def serialized(fn):
        @wraps(fn)
        def guarded(*args, **kwargs):
            with save_lock:
                return fn(*args, **kwargs)
        return guarded

    def save_root():
        saved = ctx.storage.get('saves_root')
        # 自定义盘符离线时不静默切换到别的库，特别是恢复存档时。
        if isinstance(saved, str) and saved:
            return saved
        steam = _steam_root()
        if steam:
            guess = os.path.join(steam, 'userdata')
            if os.path.isdir(guess):
                return guess
        return ''

    def default_backup_dir():
        base = os.environ.get('APPDATA') or os.path.expanduser('~')
        return os.path.join(base, 'SteamUnlock', 'plugins-data', 'reina-save-backups')

    def save_backup_dir():
        return ctx.storage.get('saves_backup_dir') or default_backup_dir()

    def disk_of(path):
        try:
            import shutil as _shutil
            usage = _shutil.disk_usage(path if os.path.isdir(path) else os.path.dirname(path) or '.')
            return {'free': usage.free, 'total': usage.total}
        except (OSError, ValueError):
            return {'free': None, 'total': None}

    def save_prefs():
        root = save_root()
        backup = save_backup_dir()
        steam = _steam_root()
        return {'status': 'ok', 'root': root, 'steamRoot': steam or '',
                'auto': not bool(ctx.storage.get('saves_root')),
                'exists': bool(root and os.path.isdir(root)),
                'backupDir': backup, 'backupExists': os.path.isdir(backup),
                'savedRoot': str(ctx.storage.get('saves_root') or ''),
                'savedBackup': str(ctx.storage.get('saves_backup_dir') or ''),
                'disk': disk_of(root or (os.environ.get('SystemDrive', 'C:') + os.sep))}

    def save_context(account, value, require_dir=True):
        prefs = save_prefs()
        if not prefs['exists']:
            raise ValueError('还没有找到 Steam 的 userdata 目录，请先在「存档 → 设置」里指定。')
        steam, userdata = prefs['steamRoot'], prefs['root']
        acc, app = str(account), appid(value)
        if not re.fullmatch(r'[0-9]{1,12}', acc):
            raise ValueError('SteamID 无效。')
        app_dir = _inside(userdata, acc, app)
        if require_dir and not os.path.isdir(app_dir):
            raise ValueError('这个账号下没有该游戏的存档目录。')
        users = _steam_user_names(steam)
        names = _appinfo_names(os.path.join(steam, 'appcache', 'appinfo.vdf')) if steam else {}
        manifests = _steam_manifest_map(steam) if steam else {}
        for key, item in manifests.items():
            if item.get('name') and int(key) not in names:
                names[int(key)] = item['name']
        common = _common_game_dirs(steam) if steam else []
        plan = _save_plan(userdata, steam, acc, app, manifests, common, users, names)
        return {'prefs': prefs, 'steam': steam, 'userdata': userdata, 'account': acc, 'app': app,
                'app_dir': app_dir, 'users': users, 'names': names, 'manifests': manifests,
                'common': common, 'plan': plan}

    def save_state(only_app=''):
        focus = appid(only_app) if only_app else ''
        prefs = save_prefs()
        steam, root = prefs['steamRoot'], prefs['root']
        if not prefs['exists']:
            return dict(prefs, status='missing_root', message='请在「存档 → 设置」中指定 Steam 的 userdata 目录。')
        users = _steam_user_names(steam) if steam else {}
        names = _appinfo_names(os.path.join(steam, 'appcache', 'appinfo.vdf')) if steam else {}
        manifests = _steam_manifest_map(steam) if steam else {}
        for key, item in manifests.items():
            if item.get('name') and int(key) not in names:
                names[int(key)] = item['name']
        common = _common_game_dirs(steam) if steam else []
        accounts, rows = [], []
        try:
            with os.scandir(root) as it:
                folders = [e for e in it if e.is_dir(follow_symlinks=False) and not _linked(e.path)]
        except OSError as error:
            return dict(prefs, status='error', message='读不到存档目录：%s' % error)
        for folder in sorted(folders, key=lambda e: e.name):
            if not re.fullmatch(r'[0-9]{1,12}', folder.name):
                continue
            user = users.get(folder.name) or {}
            account = {'id': folder.name,
                       'label': user.get('persona') or user.get('account') or ('SteamID ' + folder.name),
                       'games': 0, 'bytes': 0}
            try:
                with os.scandir(folder.path) as it:
                    subs = [e for e in it if (not focus or e.name == focus)
                            and e.is_dir(follow_symlinks=False) and not _linked(e.path)]
            except OSError:
                accounts.append(account)
                continue
            for sub in subs:
                if (sub.name in _SAVE_SKIP or not re.fullmatch(r'[1-9][0-9]{0,9}', sub.name)
                        or int(sub.name) > 4294967295):
                    continue
                plan = _save_plan(root, steam, folder.name, sub.name, manifests, common, users, names)
                if not plan['files']:
                    continue
                root_ids = sorted(plan['roots'], key=lambda x: int(x))
                account['games'] += 1
                account['bytes'] += plan['bytes']
                rows.append({'id': sub.name, 'account': folder.name, 'label': account['label'],
                             'name': names.get(int(sub.name)) or (manifests.get(sub.name) or {}).get('name') or '',
                             'files': plan['files'], 'bytes': plan['bytes'], 'updated': plan['updated'],
                             'rootIds': root_ids})
            accounts.append(account)
        # 重名账号显示数字 ID，登录名留在本地配置里。
        counts = {}
        for account in accounts:
            counts[account['label'].casefold()] = counts.get(account['label'].casefold(), 0) + 1
        for account in accounts:
            if counts[account['label'].casefold()] > 1:
                account['label'] = '%s（%s）' % (account['label'], account['id'])
            account['label'] = account['label'][:70]
        labels = {a['id']: a['label'] for a in accounts}
        accounts = [a for a in accounts if a['games']]
        for row in rows:
            row['label'] = labels.get(row['account'], row['account'])
        games = {}
        for row in rows:
            card = games.setdefault(row['id'], {'id': row['id'], 'name': row['name'],
                                               'files': 0, 'bytes': 0, 'updated': 0, 'accounts': [],
                                               'rootIds': set()})
            if not card['name'] and row['name']:
                card['name'] = row['name']
            card['files'] += row['files']
            card['bytes'] += row['bytes']
            card['updated'] = max(card['updated'], row['updated'])
            card['rootIds'].update(row['rootIds'])
            card['accounts'].append({'id': row['account'], 'label': row['label'],
                                     'files': row['files'], 'bytes': row['bytes'],
                                     'updated': row['updated'], 'rootIds': row['rootIds']})
        ordered = sorted(games.values(), key=lambda r: (-r['updated'], r['id']))
        for card in ordered:
            card['name'] = card['name'] or ('AppID ' + card['id'])
            card['roots'] = [_save_root_label(rid) for rid in sorted(card['rootIds'], key=lambda x: int(x))]
            card.pop('rootIds', None)
            card['accounts'].sort(key=lambda a: -a['updated'])
        return {**prefs, 'accounts': accounts,
                'games': ordered, 'total': len(ordered),
                'files': sum(c['files'] for c in ordered),
                'bytes': sum(c['bytes'] for c in ordered)}

    def save_list(account, value, rel=''):
        info = save_context(account, value)
        plan = info['plan']
        parts = _safe_rel(rel)
        root_list = [{'key': r['key'], 'id': r['id'], 'label': r['label'], 'base': r['base']}
                     for rid, r in sorted(plan['roots'].items(), key=lambda kv: int(kv[0])) if r['files']]
        if not parts:
            rows = []
            for rid, r in sorted(plan['roots'].items(), key=lambda kv: int(kv[0])):
                if not r['files']:
                    continue
                rows.append({'name': r['label'] + ' · root ' + rid, 'dir': True, 'root': True,
                             'rel': r['key'], 'key': r['key'], 'size': 0,
                             'mtime': max(f['mtime'] for f in r['files']),
                             'files': len(r['files']), 'bytes': sum(f['size'] for f in r['files']),
                             'missing': r['missing'], 'path': r['base'], 'resolved': r['resolved']})
            if not rows:
                raise ValueError('没有找到这个游戏的存档文件。')
            return {'status': 'ok', 'account': info['account'], 'appid': info['app'], 'rel': '',
                    'path': '', 'parent': '', 'entries': rows, 'files': plan['files'],
                    'hint': '按 remotecache.vdf 的 root 类型解析出 %d 个存档位置，共 %d 个文件。' % (len(rows), plan['files']),
                    'roots': root_list}
        root_key = parts[0]
        rid = root_key[1:] if re.fullmatch(r'r[0-9]{1,2}', root_key) else ''
        root = plan['roots'].get(rid) if rid else None
        if not root or not root['files']:
            raise ValueError('存档位置不存在。')
        rest = parts[1:]
        rest_fold = [p.casefold() for p in rest]
        dirs, file_rows = {}, []
        for f in root['files']:
            rel_parts = f['parts']
            if len(rel_parts) <= len(rest):
                continue
            if rest and [p.casefold() for p in rel_parts[:len(rest)]] != rest_fold:
                continue
            name = rel_parts[len(rest)]
            if len(rel_parts) == len(rest) + 1:
                file_rows.append({'name': name, 'dir': False, 'size': f['size'], 'mtime': f['mtime'],
                                  'files': 0, 'bytes': 0,
                                  'rel': root_key + '/' + '/'.join(rel_parts)})
            else:
                key = name.casefold()
                row = dirs.get(key)
                if row is None:
                    row = {'name': name, 'dir': True, 'size': 0, 'mtime': 0, 'files': 0, 'bytes': 0,
                           'rel': root_key + '/' + '/'.join(rel_parts[:len(rest) + 1])}
                    dirs[key] = row
                row['files'] += 1
                row['bytes'] += f['size']
                row['mtime'] = max(row['mtime'], f['mtime'])
        if rest and not dirs and not file_rows:
            raise ValueError('目录不存在。')
        entries = sorted(list(dirs.values()) + file_rows, key=lambda x: (not x['dir'], x['name'].lower()))
        target = os.path.join(root['base'], *rest) if rest else root['base']
        parent = root_key if len(rest) <= 1 else root_key + '/' + '/'.join(rest[:-1])
        return {'status': 'ok', 'account': info['account'], 'appid': info['app'], 'rel': '/'.join(parts),
                'path': target, 'parent': parent, 'entries': entries,
                'files': sum(e['files'] if e['dir'] else 1 for e in entries),
                'root': {'key': root['key'], 'id': root['id'], 'label': root['label'], 'base': root['base']},
                'roots': root_list}

    def save_cover(value):
        id_ = appid(value)
        steam = _steam_root()
        if not id_ or not steam:
            return {'status': 'missing'}
        cache_dir = os.path.join(steam, 'appcache', 'librarycache')
        candidates = [os.path.join(cache_dir, id_, item + '.jpg') for item in (
            'library_600x900_schinese', 'library_600x900')]
        candidates.append(os.path.join(cache_dir, id_ + '_library_600x900.jpg'))
        candidates.extend(os.path.join(cache_dir, id_, item + '.jpg') for item in ('header_schinese', 'header'))
        for path in candidates:
            try:
                stamp = os.stat(path).st_mtime_ns
            except OSError:
                continue
            key = (path, stamp)
            if key in _COVER_CACHE['map']:
                return {'status': 'ok', 'image': _COVER_CACHE['map'][key]}
            try:
                with open(path, 'rb') as handle:
                    raw = handle.read(4 * 1024**2)
            except OSError:
                continue
            mime = _cover_bytes(raw)
            if not mime:
                continue
            small = _shrink(raw) if mime == 'image/jpeg' else None
            if small is None and len(raw) > 260_000:
                continue
            data = 'data:' + (mime if small is None else 'image/jpeg') + ';base64,' + \
                   base64.b64encode(small or raw).decode('ascii')
            _COVER_CACHE['map'][key] = data
            _COVER_CACHE['order'].append(key)
            while len(_COVER_CACHE['order']) > 80:
                _COVER_CACHE['map'].pop(_COVER_CACHE['order'].pop(0), None)
            return {'status': 'ok', 'image': data}
        return {'status': 'missing'}

    def checked_backup_dir(create=False):
        out = save_backup_dir()
        _separate(save_root(), out)
        if create:
            os.makedirs(out, exist_ok=True)
        return out

    def backup_path(file):
        name = str(file)
        match = _SAVE_ZIP.fullmatch(name)
        if not match:
            raise ValueError('备份文件名无效。')
        path = _inside(checked_backup_dir(), name)
        if not os.path.isfile(path):
            raise ValueError('备份文件不存在。')
        return path, appid(match[1]), match[2]

    def unique_name(out, stem):
        # 同秒连点、连续恢复、移入回收目录时都保留之前的副本。
        for n in range(10000):
            name = stem + ('_%03d' % n if n else '') + '.zip'
            if not os.path.lexists(os.path.join(out, name)):
                return name
        raise ValueError('同名备份过多。')

    def backup_label(app):
        steam = _steam_root()
        if not steam:
            return ''
        names = _appinfo_names(os.path.join(steam, 'appcache', 'appinfo.vdf'))
        if names.get(int(app)):
            return names[int(app)]
        return (_steam_manifest_map(steam).get(str(app)) or {}).get('name', '')

    def snapshot_plan(plan):
        files, total = [], 0
        for rid in sorted(plan['roots'], key=lambda x: int(x)):
            root = plan['roots'][rid]
            for f in root['files']:
                full = _inside(root['base'], *f['parts'])
                if _linked(full) or not os.path.isfile(full):
                    raise ValueError('存档文件在读取过程中发生变化，请重试。')
                info = os.stat(full, follow_symlinks=False)
                if info.st_size > _SAVE_RESTORE_LIMIT or total + info.st_size > _SAVE_RESTORE_LIMIT * 2:
                    raise ValueError('超出可恢复范围（单文件 2 GB，合计 4 GB），请手动备份。')
                total += info.st_size
                files.append((full, root['key'] + '/' + f['rel'], info))
        return files, total

    def write_backup(files, account, app, label, suffix='', extra=None):
        import tempfile
        out = checked_backup_dir(create=True)
        stem = '%s_%s_%s%s' % (app, account, time.strftime('%Y%m%d-%H%M%S'), suffix)
        meta = {'appid': app, 'account': str(account), 'name': label[:120], 'created': int(time.time()), 'format': 2}
        if isinstance(extra, dict):
            meta.update(extra)
        fd, tmp = tempfile.mkstemp(prefix='.reina-', suffix='.tmp', dir=out)
        os.close(fd)
        try:
            with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED, compresslevel=6, strict_timestamps=False) as z:
                z.comment = json.dumps(meta, ensure_ascii=False).encode('utf-8')
                for full, rel, before in files:
                    if _linked(full):
                        raise ValueError('存档路径已变化，请重新备份。')
                    z.write(full, rel)
                    after = os.stat(full, follow_symlinks=False)
                    if (before.st_mtime_ns != after.st_mtime_ns or before.st_size != after.st_size
                            or z.getinfo(rel).file_size != before.st_size):
                        raise ValueError('存档正在变化，请退出游戏后再试。')
            with zipfile.ZipFile(tmp) as check:
                if len(check.infolist()) != len(files) or check.testzip() is not None:
                    raise ValueError('备份校验失败，原文件未改动。')
            name = unique_name(out, stem)
            path = os.path.join(out, name)
            os.rename(tmp, path)
            return name, path
        finally:
            if os.path.exists(tmp):
                os.unlink(tmp)

    @serialized
    def save_backup(account, value, force=False):
        app = appid(value)
        info = save_context(account, app)
        plan = info['plan']
        files, total = snapshot_plan(plan)
        if not files:
            return {'status': 'empty', 'message': '这个游戏在本地没有可备份的存档文件。'}
        if total > _SAVE_BACKUP_LIMIT and not force:
            return {'status': 'too_large', 'bytes': total,
                    'message': '存档有 %.0f MiB，备份需要较长时间。' % (total / 1048576.0)}
        roots_meta = {r['key']: {'id': r['id'], 'label': r['label']} for r in plan['roots'].values()}
        name, path = write_backup(files, account, app, backup_label(app), '', {'roots': roots_meta})
        return {'status': 'ok', 'file': name, 'files': len(files),
                'bytes': os.path.getsize(path), 'raw': total, 'dir': os.path.dirname(path),
                'roots': [r['label'] + ' · root ' + r['id'] for r in plan['roots'].values()]}

    def save_backups():
        out = checked_backup_dir()
        steam = _steam_root()
        names = _appinfo_names(os.path.join(steam, 'appcache', 'appinfo.vdf')) if steam else {}
        manifests = _steam_manifest_map(steam) if steam else {}
        rows = []
        try:
            with os.scandir(out) as it:
                entries = [e for e in it if _SAVE_ZIP.fullmatch(e.name)
                           and e.is_file(follow_symlinks=False) and not _linked(e.path)]
        except FileNotFoundError:
            entries = []
        for entry in entries:
            match = _SAVE_ZIP.fullmatch(entry.name)
            try:
                info = entry.stat()
            except OSError:
                continue
            label, fmt = '', 1
            try:
                with zipfile.ZipFile(entry.path) as archive:
                    meta = json.loads(archive.comment.decode('utf-8'))
                    if isinstance(meta, dict):
                        label = str(meta.get('name') or '')[:120]
                        fmt = 2 if str(meta.get('format')) == '2' else 1
            except (OSError, ValueError, RecursionError, zipfile.BadZipFile):
                pass
            fallback_name = (manifests.get(match[1]) or {}).get('name') or ''
            rows.append({'name': entry.name, 'appid': match[1], 'account': match[2],
                         'stamp': match[3], 'safety': bool(match[4]), 'format': fmt,
                         'bytes': info.st_size, 'mtime': info.st_mtime,
                         'game': label or names.get(int(match[1])) or fallback_name or ('AppID ' + match[1])})
        rows.sort(key=lambda row: (row['mtime'], row['name']), reverse=True)
        return {'status': 'ok', 'dir': out, 'items': rows, 'missing': not os.path.isdir(out),
                'bytes': sum(r['bytes'] for r in rows), 'total': len(rows), 'disk': disk_of(out)}

    def commit_restore(members, safety):
        undo, created = [], []
        try:
            for tmp, base, parts in members:
                target = _inside(base, *parts)
                # 目标上级目录可能不存在（例如尚未生成 remote 目录），从最近的已存在祖先开始逐级创建。
                folder = os.path.abspath(base)
                chain = []
                while folder and not os.path.isdir(folder):
                    chain.append(folder)
                    parent = os.path.dirname(folder)
                    if parent == folder:
                        break
                    folder = parent
                for path in reversed(chain):
                    os.mkdir(path)
                    created.append(path)
                folder = base
                for part in parts[:-1]:
                    folder = os.path.join(folder, part)
                    if not os.path.isdir(folder):
                        os.mkdir(folder)
                        created.append(folder)
                old = None
                if os.path.lexists(target):
                    if not safety or not os.path.isfile(target):
                        raise ValueError('目标目录有变化，请刷新后重试。')
                    old = tmp + '.old'
                    os.replace(target, old)
                undo.append((target, old))
                os.replace(tmp, target)
        except Exception as error:
            incomplete = False
            for target, old in reversed(undo):
                try:
                    if old:
                        os.replace(old, target)
                    elif os.path.isfile(target):
                        os.unlink(target)
                except OSError:
                    incomplete = True
            for folder in reversed(created):
                try:
                    os.rmdir(folder)
                except OSError:
                    pass
            note = '请检查恢复前副本：' + safety if incomplete else '已撤销本次写入。'
            raise ValueError('恢复失败：%s。%s' % (error, note)) from error

    @serialized
    def save_restore(file):
        import tempfile
        path, app, account = backup_path(file)
        if app in _SAVE_SKIP:
            raise ValueError('截图与公共配置目录不参与存档恢复。')
        info = save_context(account, app, require_dir=False)
        plan = info['plan']
        envdirs = _save_env_dirs()
        skipped = 0
        try:
            with zipfile.ZipFile(path) as archive:
                try:
                    meta = json.loads(archive.comment.decode('utf-8'))
                except (ValueError, RecursionError):
                    raise ValueError('缺少有效的存档备份信息。')
                if (not isinstance(meta, dict) or str(meta.get('appid')) != app
                        or str(meta.get('account')) != account):
                    raise ValueError('备份中的账号或 AppID 与文件名不符。')
                fmt = 2 if str(meta.get('format')) == '2' else 1
                items, seen, total = [], set(), 0
                for entry in archive.infolist():
                    if entry.is_dir():
                        continue
                    name = entry.filename
                    if fmt == 2:
                        match = re.fullmatch(r'r([0-9]{1,2})/(.+)', name)
                        if not match:
                            raise ValueError('备份包含无效的存档路径。')
                        rid = str(int(match.group(1)))
                        if rid not in _SAVE_ROOT_LABELS:
                            raise ValueError('备份包含不支持的存档位置（root %s）。' % rid)
                        try:
                            parts = _save_rel_parts(match.group(2))
                        except ValueError:
                            raise ValueError('备份包含无效的存档路径。')
                    else:
                        # 旧版备份直接打包了整个 userdata/<账号>/<AppID>；
                        # 只把 remote/ 下的文件按 root 0 还原，跳过 remotecache.vdf 与 ac 缓存。
                        norm = name.replace('\\', '/')
                        if norm.casefold().startswith('remote/'):
                            try:
                                parts = _save_rel_parts(norm.split('/', 1)[1])
                            except ValueError:
                                raise ValueError('备份包含无效的存档路径。')
                            rid = '0'
                        else:
                            skipped += 1
                            continue
                    key = (rid, '/'.join(parts).casefold())
                    if key in seen or (entry.external_attr >> 16) & 0o170000 == 0o120000:
                        raise ValueError('备份包含重复或无效的文件路径。')
                    seen.add(key)
                    total += entry.file_size
                    if (len(seen) > _SAVE_WALK_LIMIT or entry.file_size > _SAVE_RESTORE_LIMIT
                            or total > _SAVE_RESTORE_LIMIT * 2):
                        raise ValueError('备份解压后超出限制，已停止。')
                    items.append((entry, rid, parts))
                if not items:
                    raise ValueError('旧版备份中没有可还原的云存档文件（已跳过配置与缓存）。'
                                     if fmt == 1 else '备份是空的。')
                by_rid = {}
                for _, rid, parts in items:
                    by_rid.setdefault(rid, []).append(('/'.join(parts), parts))
                bases = {}
                for rid, rels in by_rid.items():
                    if rid == '0':
                        base = os.path.join(info['app_dir'], 'remote')
                    elif plan['roots'].get(rid, {}).get('base'):
                        base = plan['roots'][rid]['base']
                    elif rid == '1':
                        base = _resolve_game_install(app, rels, info['manifests'], info['common'])
                    elif rid == '11':
                        base = _resolve_cloud_docs(account, app, rels, info['steam'], info['users'], info['names'])
                    else:
                        base = _save_env_root_base(rid, envdirs)
                    if not base:
                        raise ValueError('无法确定 root %s（%s）对应的根目录：游戏可能未安装，或该位置不受支持。'
                                         % (rid, _save_root_label(rid)))
                    bases[rid] = base
                targets = []
                for entry, rid, parts in items:
                    base = bases[rid]
                    try:
                        target = _inside(base, *parts)
                    except ValueError as error:
                        raise ValueError('备份路径无效：%s' % error)
                    if os.path.exists(target) and not os.path.isfile(target):
                        raise ValueError('目标位置已被目录占用，无法还原。')
                    targets.append((entry, rid, parts, target))
                stage_dirs, stage_cache, staged = [], {}, []
                try:
                    for entry, rid, parts, target in targets:
                        drive = os.path.splitdrive(os.path.abspath(target))[0].casefold()
                        if drive not in stage_cache:
                            folder = os.path.dirname(os.path.abspath(target))
                            while folder and not os.path.isdir(folder):
                                parent = os.path.dirname(folder)
                                if parent == folder:
                                    break
                                folder = parent
                            if not folder or not os.path.isdir(folder):
                                raise ValueError('找不到可写入的暂存目录。')
                            try:
                                tmpdir = tempfile.mkdtemp(prefix='.reina-restore-', dir=folder)
                            except OSError as error:
                                raise ValueError('无法写入目标目录：%s' % error)
                            stage_dirs.append(tmpdir)
                            stage_cache[drive] = tmpdir
                        tmp = os.path.join(stage_cache[drive], str(len(staged)))
                        with archive.open(entry) as source, open(tmp, 'xb') as sink:
                            while True:
                                chunk = source.read(256 * 1024)
                                if not chunk:
                                    break
                                sink.write(chunk)
                            if sink.tell() != entry.file_size:
                                raise ValueError('备份文件大小不符。')
                        staged.append((tmp, bases[rid], parts))
                    safety = ''
                    if plan['files']:
                        current, _ = snapshot_plan(plan)
                        if current:
                            roots_meta = {r['key']: {'id': r['id'], 'label': r['label']}
                                          for r in plan['roots'].values()}
                            label = str(meta.get('name') or '') or backup_label(app)
                            safety, _ = write_backup(current, account, app, label, '_pre', {'roots': roots_meta})
                    commit_restore(staged, safety)
                finally:
                    for tmpdir in stage_dirs:
                        shutil.rmtree(tmpdir, ignore_errors=True)
                result = {'status': 'ok', 'restored': len(staged), 'safety': safety,
                          'target': bases[next(iter(bases))] if len(bases) == 1 else info['app_dir'],
                          'targets': sorted(set(bases.values())), 'files': len(staged)}
                if skipped:
                    result['skipped'] = skipped
                return result
        except (zipfile.BadZipFile, zipfile.LargeZipFile, RuntimeError, EOFError) as error:
            raise ValueError('备份文件已损坏或格式不支持。') from error

    @serialized
    def save_delete(file):
        path, _, _ = backup_path(file)
        trash = _inside(os.path.dirname(path), '.trash')
        os.makedirs(trash, exist_ok=True)
        name = unique_name(trash, os.path.basename(path)[:-4])
        os.rename(path, os.path.join(trash, name))
        return {'status': 'ok', 'moved': os.path.join('.trash', name)}

    def save_show(name=''):
        if str(name).strip():
            target, _, _ = backup_path(name)
            subprocess.Popen(['explorer', '/select,' + os.path.normpath(target)],
                             creationflags=_NO_WINDOW)
        else:
            target = checked_backup_dir(create=True)
            os.startfile(target)
        return {'status': 'ok', 'path': target}

    def save_reveal_root():
        """在资源管理器里打开存档根目录（设置页用）。"""
        root = save_root()
        if not root or not os.path.isdir(root):
            raise ValueError('还没有找到 userdata 目录。')
        try:
            os.startfile(root)
        except (OSError, AttributeError) as error:
            raise ValueError('无法打开目录：%s' % error)
        return {'status': 'ok', 'path': root}

    def save_open(account, value, rel=''):
        info = save_context(account, value)
        parts = _safe_rel(rel)
        if not parts:
            target = info['app_dir']
        else:
            root_key = parts[0]
            rid = root_key[1:] if re.fullmatch(r'r[0-9]{1,2}', root_key) else ''
            root = info['plan']['roots'].get(rid) if rid else None
            if not root:
                raise ValueError('存档位置不存在。')
            target = _inside(root['base'], *parts[1:])
        if not os.path.exists(target):
            raise ValueError('路径不存在。')
        try:
            if os.path.isdir(target):
                os.startfile(target)
            else:
                subprocess.Popen(['explorer', '/select,' + os.path.normpath(target)],
                                 creationflags=_NO_WINDOW)
        except (OSError, AttributeError) as error:
            raise ValueError('无法打开资源管理器：%s' % error)
        return {'status': 'ok', 'path': target}

    @serialized
    def save_settings(root='', backup=''):
        def absolute(value):
            text = str(value or '').strip().strip('"')
            if not text:
                return ''
            if not os.path.isabs(text) or (os.name == 'nt' and not re.match(r'^[A-Za-z]:[/\\]', text)):
                raise ValueError('请输入完整的本地目录路径。')
            return os.path.normpath(text)

        manual = absolute(root)
        dest = absolute(backup if backup is not None else ctx.storage.get('saves_backup_dir'))
        if manual and not os.path.isdir(manual):
            raise ValueError('存档目录不存在。')
        steam = _steam_root()
        source = manual or (os.path.join(steam, 'userdata') if steam else '')
        _separate(source, dest or default_backup_dir())
        if dest:
            os.makedirs(dest, exist_ok=True)
        # 两个目录一起校验并保存，任何一项失败都保留原设置。
        prefs = {'saves_root': manual, 'saves_backup_dir': dest}
        previous = {k: ctx.storage.get(k) for k in prefs}
        def update(values):
            for key, value in values.items():
                if value:
                    ctx.storage[key] = value
                else:
                    ctx.storage.pop(key, None)
        try:
            update(prefs)
            ctx.save_storage()
        except Exception:
            update(previous)
            raise
        return dict(save_prefs(), note='存档设置已保存。')

    for fn in (begin, poll, external, external_search, trainer_open, trainer_download, trainer_save, trainer_open_local, preferences_load, preferences_save, ui_state_load, ui_state_save, lua_load, lua_inspect, lua_pick, lua_save, lua_remove, lua_recipe, lua_steam_state, lua_import, lua_import_saved, lua_copies, lua_reveal, steam_restart, o_scan, o_text, o_export, hub_key_state, hub_key_save, hub_key_clear, hub_search, hub_usage, hub_lua, hub_image, depot_status, depot_update, depot_lua, trainer_check, hub_lookup, steam_name,
               steam_key_state, steam_key_save, steam_key_clear, steam_collections,
               library_stats, library_genres, save_prefs, save_state, save_list, save_cover, save_backup, save_backups, save_restore, save_delete, save_open, save_show, save_reveal_root, save_settings):
        ctx.expose(fn)
    def dispose():
        pool.shutdown(wait=False, cancel_futures=True)
        depot_executor.shutdown(wait=False, cancel_futures=True)
    return dispose

