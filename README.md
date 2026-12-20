# 我的游戏+ 主题 V1.6

简体中文 | [English](README.en.md)

把 SteamUnlock 的界面直接替换成「我的游戏+」的 Reina 界面：左侧是
主页 / 游戏仓库 / 额外搜索 / 修改器 / 存档 / 导入 / 收藏夹 / 统计 / 设置，
底部「软件」按钮里保留原软件的全部功能（应用库、游戏、切换账号、D加密共享、
激活、插件、软件设置、重启 Steam），已安装插件的页面（例如风灵月影）也会出现在
「软件 → 插件页面」里。

**仓库根目录（GitHub Source code / 插件中心读取的源码包）就是一体化主题版。** 在 SteamUnlock 插件中心直接安装或更新，得到的就是主题版。普通版不含 Reina 主题替换，需要下载普通版完整包。

[普通版完整包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.6/GameLibraryPlus-V1.6.zip) · [主题版完整包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.6/GameLibraryPlus-V1.6-Theme.zip) · [V1.6 增量更新包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.6/GameLibraryPlus-V1.6-Update.zip) · [发布说明](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.6)

## V1.6 更新了什么

- **首页「本周启动 / 本月启动」改为本机真实统计**：不再只统计本次打开插件后的启动请求，改为读取本机 Steam 游戏日志（`logs/gameprocess_log*.txt`，与「统计」页的逐日记录同源）里的实际启动次数，「周 / 月」切换即时生效；本机没有可匹配的日志时显示「—」。
- **「设置 → 本地密钥数据库」更简洁、自动更新**：删除了面板里的说明文字和占用详情，只保留一行状态（如「已就绪 · 更新于 2026-12-20 22:50」）。插件启动后会在后台自动检查，本地数据库缺失、访问令牌缺失或超过 24 小时未更新时自动下载更新，无需手动点击；只有自动更新失败时才显示「更新本地数据库」按钮供重试，成功后按钮自动隐藏。
- **额外搜索更简洁**：删除标题下的说明文字、Key 状态文字、下拉框的悬停提示和商店模式的底部说明；删除「完整清单 / 仅基础游戏 / 仅 DLC」下拉框，额外搜索固定生成完整清单（游戏详情「自有 Lua」里仍可选择生成范围）；保留「我的 Steam 库」切换、Lua 来源选择（本地生成 / HubcapDB）、Key 管理按钮与「搜索」按钮。
- V1.5 的本地密钥库生成 Lua、缺关键密钥自动回退 HubcapDB，以及更早版本的全部功能保持不变。

## V1.5 更新了什么

- **本地生成 Lua 清单（缺关键密钥自动回退 HubcapDB）**：插件内置本地清单生成器，日常生成不再消耗 HubcapDB 下载额度。
  - 设置里新增「本地密钥数据库」面板：点「更新本地数据库」下载 `depotkeys.json`（约 18 MB，24 万+ 条 Steam 清单密钥）和 `appaccesstokens.json`（访问令牌）；首次本地生成时也会自动下载。文件缓存在 `plugins-data\reina-depot\`，并缓存每款游戏的 Steam PICS 信息（6 小时），面板会显示密钥数、令牌数、更新时间、已缓存 PICS 数量与占用空间。
  - 游戏详情 →「自有 Lua」新增「从本地密钥库生成」：支持「完整清单 / 仅基础游戏 / 仅 DLC」三种生成方式，可「本地生成并导入」或「本地生成到插件」。生成时实时读取 Steam PICS 中的主游戏、共享清单、DLC 与 depot 关系，输出 Hub 风格 Lua（含主程序与 DLC 密钥清单、共享清单、带独立清单的 DLC、仅声明的 DLC、缺失密钥列表、构建号与构建日期）。
  - 额外搜索新增「Lua 清单来源」：默认「本地生成」（不消耗 HubcapDB 额度），也可切回「HubcapDB」。本地数据库缺少主程序 / 关键清单密钥或读取 PICS 失败时，如果设置里保存了 HubcapDB API Key，会自动回退 HubcapDB 并提示「已回退 HubcapDB」；没有保存 Key 时仍会尽量生成本地清单，并在末尾列出缺失的密钥（`-- MISSING KEYS` / `-- MISSING DLC KEYS`）。
  - 导入逻辑保持不变：插件直接写出 `<AppID>.o`，成功提示「导入 <游戏名> 成功，重启 Steam 生效」。
- **V1.4 功能全部保留**：存档按 `remotecache.vdf` 的 `root` 类型定位真实目录、按位置分层浏览与多位置备份恢复、暗色主题适配、额外搜索连点五次彩蛋。

## V1.4 更新了什么

- **存档按 `remotecache.vdf` 的 `root` 类型定位真实目录**：不再只显示 `userdata\<SteamID>\<AppID>` 文件夹。
  - 读取每个账号、每款游戏的 `userdata\<SteamID>\<AppID>\remotecache.vdf`，按条目里的数字 `root`（`ERemoteStorageFileRoot`）解析真实存档位置：`0` Steam 云存档（`userdata\...\remote`）、`1` 游戏安装目录、`2` 我的文档、`3` `AppData\Local`、`4` `AppData\Roaming`、`9` 保存的游戏、`10` `ProgramData`、`11` Steam Cloud 文档、`12` `AppData\LocalLow`、`18` 用户主目录等；`5`（未公开）和 Android / 其他系统位置会标注但不列出。
  - 游戏安装目录优先按 `appmanifest_*.acf` 的 `installdir` 查找；SteamUnlock 解锁、没有清单的游戏会扫描各 Steam 库的 `steamapps\common` 目录按名称匹配。
  - `root 11`（Steam Cloud 文档）按账号名 / 昵称在「文档\Steam Cloud」下匹配命中的目录；云存档 `remote` 目录里的未跟踪文件也会列出。
- **按存档位置分层浏览**：游戏卡片上显示涉及的位置标签（如「游戏安装目录」「AppData\LocalLow」）；进入后先列出每个 `root` 位置及其文件数、大小，再逐层查看真实目录和文件，面包屑标明 `root` 类型，点文件会在资源管理器中定位真实路径。记录在 `remotecache.vdf` 但本机不存在的文件会标注数量。
- **多位置备份与恢复**：备份 ZIP 内按 `r<root>\<相对路径>` 保存每个位置的存档，并在 ZIP 注释记录各位置类型；恢复时按 `root` 写回对应的真实目录（缺失的目录会自动重建），恢复前仍会自动生成一份 `_pre` 安全备份。旧版只包含 `userdata\remote` 的备份仍可还原，配置 / 缓存等条目会跳过并提示。
- **暗色主题适配**：界面跟随 SteamUnlock 主程序当前的主题（浅色 / 暗色 / 跟随系统），不再强制切换成浅色；暗色下所有页面、对话框、输入框、拖放框以及内嵌的 iframe 都使用暗色调色板与主程序一致的文字 / 背景对比度。
- **小彩蛋**：在左侧导航连点 5 次「额外搜索」（或连点页面标题「额外搜索」5 次），标题旁会出现「提取已入库游戏LUA」按钮，点击即可把 `stplug-in` 里已入库的 `.o` 还原成 `.lua` 并导出到桌面 `stplug-in-lua` 文件夹（解锁状态会记住）。
- 普通版和主题版都包含以上功能。

## 安装与更新

**新装（主题版）**：在 SteamUnlock 的「插件中心」安装或更新「我的游戏+ 主题」（读取本仓库 Source code，即一体化主题版）；或下载 `GameLibraryPlus-V1.6-Theme.zip`，在「插件 → 安装插件包」中选择。启用后按提示确认 `read / write / python` 权限，界面会跟随主程序当前主题切换为 Reina 主题并进入「我的游戏+」主页。

**从旧版更新**：V1.5（普通版 / 主题版 / 插件中心版）可以直接用 `GameLibraryPlus-V1.6-Update.zip`，更新包会按当前安装的版本保持原来的普通版或主题版。V1.4 及更早版本请先安装 `GameLibraryPlus-V1.5-Update.zip` 升级到 V1.5，再运行 V1.6 增量包；或者直接安装 V1.6 完整包。

1. 先保存正在编辑的内容，再把 ZIP 完整解压。增量包不是单独的安装包。
2. 双击 `更新.cmd`。需要 Windows 和 Python 3.9 或以上版本，不需要 Git。
3. 在「插件」页重新加载「我的游戏+ 主题」，确认显示 **v1.6**。

想退回更新前的版本，双击同一目录里的 `回退.cmd`。如果你改过源码，更新程序会停下来，不覆盖你的修改。

首次加载会申请 `read / write / python`：

- `read`：读取游戏库、封面、启动游戏等；
- `write`：通过主程序启动游戏 / 导入 Lua，写回存档与导入结果；
- `python`：运行插件自带的 Python 后端（游戏仓库、分类、存档、修改器、本地 Lua 生成、HubcapDB 等）。

**它只通过 SteamUnlock 的插件接口工作，不修改软件源码、不替换主程序。** 停用或卸载插件后，原界面和原主题立即恢复。

## 功能

- 全局 Reina 侧栏与「软件」菜单，原软件功能全部保留，支持浅色 / 暗色主题；
- 游戏仓库（置顶分类条）、额外搜索（Steam 商店 + HubcapDB / 我的 Steam 库）、修改器、存档备份、导入、收藏夹、游玩统计；
- 本地密钥数据库生成 Lua 清单：游戏详情「自有 Lua」可选完整清单 / 仅基础游戏 / 仅 DLC，额外搜索固定生成完整清单，缺关键密钥自动回退 HubcapDB；本地数据库在后台自动检查并更新，仅在更新失败时显示手动更新按钮；
- 首页统计「本周启动 / 本月启动」读取本机 Steam 游戏日志的真实启动次数；
- Steam 式多分类、Steam 热门标签、从本机 Steam 客户端导入收藏集、旧标签迁移；
- 游戏卡片底部显示 Windows、macOS、SteamDeck 平台标签（SteamDeck 指 Linux 版本，不代表通过 Valve 兼容性验证）；
- 独立「导入」页：拖入清单即导入，插件直接写出 `<AppID>.o`，重启 Steam 生效；
- 游戏详情里的分类、进度与入库日期、收藏夹与本地存档备份。

## 数据

所有数据继续保存在 `%APPDATA%\SteamUnlock\plugins-data\game-library-plus-reina.json`，
存档备份在 `plugins-data\reina-save-backups\`，本地密钥数据库与 PICS 缓存放在
`plugins-data\reina-depot\`（`depotkeys.json`、`appaccesstokens.json`、`meta.json`、`pics\`）。
分类（`game_collections_v1`）、进度、入库日期等界面状态也写入同一份 JSON（`ui_state`），
重启后不丢。旧版 `game_marks_v1.tags` 会继续同步保留。

HubcapDB API Key 和 Steam Web API Key 在侧栏「设置」里维护；本地密钥数据库在后台自动更新，更新失败时可在「设置 → 本地密钥数据库」手动重试；
软件主题 / 背景 / 云存档 / 语言在「软件 → 软件设置」里维护。Steam Web API Key 可在
`steamcommunity.com/dev/apikey` 免费申请（域名可填 `localhost`）。

## 来源与发布

页面功能与视觉来自 [wu138di/SteamUnclock-plugin](https://github.com/wu138di/SteamUnclock-plugin)
（V1.6，作者 wu138di），主题插件版补充了全局 Reina 侧栏、软件菜单、
ui_state 持久化、宿主 RC4 模块名兼容、平台标签、Steam 式分类、Steam 库搜索、
基于 remotecache.vdf root 的存档浏览与备份、本地密钥库 Lua 生成与 HubcapDB 回退，以及暗色主题适配。完整发布包与更新工具见
[Releases](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.6)。
