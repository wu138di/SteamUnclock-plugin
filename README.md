# 我的游戏+ 主题 V1.4

简体中文 | [English](README.en.md)

把 SteamUnlock 的界面直接替换成「我的游戏+」的 Reina 界面：左侧是
主页 / 游戏仓库 / 额外搜索 / 修改器 / 存档 / 导入 / 收藏夹 / 统计 / 设置，
底部「软件」按钮里保留原软件的全部功能（应用库、游戏、切换账号、D加密共享、
激活、插件、软件设置、重启 Steam），已安装插件的页面（例如风灵月影）也会出现在
「软件 → 插件页面」里。

**仓库根目录（GitHub Source code / 插件中心读取的源码包）就是一体化主题版。** 在 SteamUnlock 插件中心直接安装或更新，得到的就是主题版。普通版不含 Reina 主题替换，需要下载普通版完整包。

[普通版完整包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.4/GameLibraryPlus-V1.4.zip) · [主题版完整包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.4/GameLibraryPlus-V1.4-Theme.zip) · [V1.4 增量更新包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.4/GameLibraryPlus-V1.4-Update.zip) · [发布说明](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.4)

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

**新装（主题版）**：在 SteamUnlock 的「插件中心」安装或更新「我的游戏+ 主题」（读取本仓库 Source code，即一体化主题版）；或下载 `GameLibraryPlus-V1.4-Theme.zip`，在「插件 → 安装插件包」中选择。启用后按提示确认 `read / write / python` 权限，界面会跟随主程序当前主题切换为 Reina 主题并进入「我的游戏+」主页。

**从旧版更新**：V1.3（普通版 / 主题版 / 插件中心版）可以直接用 `GameLibraryPlus-V1.4-Update.zip`，更新包会按当前安装的版本保持原来的普通版或主题版。V1.1 / V1.2 请先安装 `GameLibraryPlus-V1.3-Update.zip`，再运行 V1.4 增量包；或者直接安装 V1.4 完整包。

1. 先保存正在编辑的内容，再把 ZIP 完整解压。增量包不是单独的安装包。
2. 双击 `更新.cmd`。需要 Windows 和 Python 3.9 或以上版本，不需要 Git。
3. 在「插件」页重新加载「我的游戏+ 主题」，确认显示 **v1.4**。

想退回更新前的版本，双击同一目录里的 `回退.cmd`。如果你改过源码，更新程序会停下来，不覆盖你的修改。

首次加载会申请 `read / write / python`：

- `read`：读取游戏库、封面、启动游戏等；
- `write`：通过主程序启动游戏 / 导入 Lua，写回存档与导入结果；
- `python`：运行插件自带的 Python 后端（游戏仓库、分类、存档、修改器、HubcapDB 等）。

**它只通过 SteamUnlock 的插件接口工作，不修改软件源码、不替换主程序。** 停用或卸载插件后，原界面和原主题立即恢复。

## 功能

- 全局 Reina 侧栏与「软件」菜单，原软件功能全部保留，支持浅色 / 暗色主题；
- 游戏仓库（置顶分类条）、额外搜索（Steam 商店 + HubcapDB / 我的 Steam 库）、修改器、存档备份、导入、收藏夹、游玩统计；
- Steam 式多分类、Steam 热门标签、从本机 Steam 客户端导入收藏集、旧标签迁移；
- 游戏卡片底部显示 Windows、macOS、SteamDeck 平台标签（SteamDeck 指 Linux 版本，不代表通过 Valve 兼容性验证）；
- 独立「导入」页：拖入清单即导入，插件直接写出 `<AppID>.o`，重启 Steam 生效；
- 游戏详情里的分类、进度与入库日期、收藏夹与本地存档备份。

## 数据

所有数据继续保存在 `%APPDATA%\SteamUnlock\plugins-data\game-library-plus-reina.json`，
存档备份在 `plugins-data\reina-save-backups\`。分类（`game_collections_v1`）、进度、入库日期等界面状态
也写入同一份 JSON（`ui_state`），重启后不丢。旧版 `game_marks_v1.tags` 会继续同步保留。

HubcapDB API Key 和 Steam Web API Key 在侧栏「设置」里维护；软件主题 / 背景 / 云存档 / 语言在
「软件 → 软件设置」里维护。Steam Web API Key 可在 `steamcommunity.com/dev/apikey` 免费申请（域名可填 `localhost`）。

## 来源与发布

页面功能与视觉来自 [wu138di/SteamUnclock-plugin](https://github.com/wu138di/SteamUnclock-plugin)
（V1.4，作者 wu138di），主题插件版补充了全局 Reina 侧栏、软件菜单、
ui_state 持久化、宿主 RC4 模块名兼容、平台标签、Steam 式分类、Steam 库搜索、
基于 remotecache.vdf root 的存档浏览与备份，以及暗色主题适配。完整发布包与更新工具见
[Releases](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.4)。
