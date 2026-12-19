"""V1.1 · Install or undo the local game-card metadata update. No network requests."""
from pathlib import Path
import argparse
import hashlib
import json
import os
import re
import sys
import tempfile

HERE = Path(__file__).resolve().parent
ID = 'game-library-plus-reina'
HOME = Path(os.environ['APPDATA']) / 'SteamUnlock'
ROOT = HOME / 'plugins' / ID
RECEIPT = HOME / 'plugins-backup' / (ID + '-V1.1') / 'before.json'
FILES = ('main.js', 'backend.py', 'plugin.json')
CATALOG_HASH = '430aa6066bcd08aa1e12a74fbe43811365b980e2ea5465638f29db7f0a05f2b7'

def digest(b):
    return hashlib.sha256(b).hexdigest()

def checked(path, expected):
    content = path.read_bytes()
    if digest(content) != expected:
        raise ValueError('校验未通过：' + path.name)
    return content

def apply_delta(content, changes, reverse):
    # Accept only the fixed, hash-checked hunks created for this release.
    # The names in a diff are never used as file paths.
    lines = content.splitlines(keepends=True)
    delta = changes.splitlines(keepends=True)
    result = []
    i = 2
    offset = 0
    while i < len(delta):
        header = re.fullmatch(rb'@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@\n', delta[i])
        if not header:
            raise ValueError('更新数据格式有误。')
        pos, count, target, total = (int(x or 1) for x in header.groups())
        if reverse:
            pos, count, target, total = target, total, pos, count
        i += 1
        before, after = [], []
        while i < len(delta) and not delta[i].startswith(b'@@'):
            tag, line = delta[i][:1], delta[i][1:]
            if tag not in (b' ', b'+', b'-'):
                raise ValueError('更新行格式有误。')
            if tag != b'+':
                before.append(line)
            if tag != b'-':
                after.append(line)
            i += 1
        if reverse:
            before, after = after, before
        start = pos - 1
        if start < offset or len(before) != count or len(after) != total or lines[start:start+count] != before:
            raise ValueError('文件与更新内容不匹配，操作已停止。')
        result.extend(lines[offset:start])
        if len(result) != target - 1:
            raise ValueError('更新位置不匹配。')
        result.extend(after)
        offset = start + count
    result.extend(lines[offset:])
    return b''.join(result)

def replace(path, data, old):
    with tempfile.NamedTemporaryFile(dir=path.parent, prefix='.v11-', delete=False) as f:
        staged = Path(f.name)
    try:
        staged.write_bytes(data)
        if staged.read_bytes() != data or (path.read_bytes() if path.exists() else None) != old:
            raise ValueError('文件已发生变化，停止操作：' + path.name)
        os.replace(staged, path)
    finally:
        staged.unlink(missing_ok=True)

def run(undo):
    catalog = json.loads(checked(HERE / 'files.json', CATALOG_HASH))
    paths = [ROOT / n for n in FILES]
    if any(not p.is_file() or p.is_symlink() for p in paths):
        raise ValueError('未找到完整的「我的游戏+」插件。')
    before = [p.read_bytes() for p in paths]
    current = json.loads(before[2].decode('utf-8-sig'))
    if current.get('id') != ID:
        raise ValueError('插件 ID 不匹配。')
    hashes = list(map(digest, before))
    old = next((k for k,v in catalog['old'].items() if hashes == v), None)
    new = next((k for k,v in catalog['new'].items() if hashes == v), None)
    if (undo and old) or (not undo and new):
        print('已是目标状态：' + current['name'] + ' v' + current['version'] + '。未写入文件。')
        return
    if not (new if undo else old):
        raise ValueError('版本不匹配或源码已另行修改。没有覆盖任何文件。')
    prior = RECEIPT.read_bytes() if RECEIPT.is_file() else None
    if undo:
        if not prior:
            raise ValueError('没有找到本次更新的回退记录。')
        receipt = json.loads(prior)
        old = receipt['base']
        if old not in catalog['old'] or old.split('-')[0] != new:
            raise ValueError('回退记录与当前版本不匹配。')
        manifest = receipt['manifest'].encode('utf-8')
        target = catalog['old'][old]
    else:
        new = old.split('-')[0]
        manifest = checked(HERE / new / 'manifest.json', catalog['new'][new][2])
        target = catalog['new'][new]
    after = before[:2] + [manifest]
    if old != 'theme-hotfix':
        for i, name in enumerate(FILES[:2]):
            patch = checked(HERE / new / (name + '.diff'), catalog['diff'][new][i])
            after[i] = apply_delta(before[i], patch, undo)
    if list(map(digest, after)) != target:
        raise ValueError('更新前校验失败，未写入文件。')
    if not undo:
        receipt = json.dumps({'base': old, 'manifest': before[2].decode('utf-8')}, ensure_ascii=False)
        RECEIPT.parent.mkdir(parents=True, exist_ok=True)
        replace(RECEIPT, receipt.encode('utf-8'), prior)
    done = []
    try:
        for i,path in enumerate(paths):
            if before[i] != after[i]:
                replace(path, after[i], before[i])
                done.append(i)
        if [digest(p.read_bytes()) for p in paths] != target:
            raise ValueError('写入后校验失败。')
    except BaseException:
        for i in reversed(done):
            replace(paths[i], before[i], after[i])
        raise
    installed = json.loads(manifest)
    print(installed['name'] + ' v' + installed['version'] + (' 已回退。' if undo else ' 更新成功。'))
    print('请在「插件」页点“重新加载插件”。不需要重启 Steam。')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['install', 'restore'])
    try:
        run(parser.parse_args().action == 'restore')
    except Exception as exc:
        sys.exit('操作已停止：' + str(exc))
