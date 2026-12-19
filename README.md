# 我的游戏+ 主题 V1.3

简体中文 | [English](README.en.md)

把 SteamUnlock 的界面直接替换成「我的游戏+」的 Reina 界面：左侧是
主页 / 游戏仓库 / 额外搜索 / 修改器 / 存档 / 导入 / 收藏夹 / 统计 / 设置，
底部「软件」按钮里保留原软件的全部功能（应用库、游戏、切换账号、D加密共享、
激活、插件、软件设置、重启 Steam），已安装插件的页面（例如风灵月影）也会出现在
「软件 → 插件页面」里。

**仓库根目录（GitHub Source code / 插件中心读取的源码包）就是一体化主题版。** 在 SteamUnlock 插件中心直接安装或更新，得到的就是主题版。普通版不含 Reina 主题替换，需要下载普通版完整包。

[普通版完整包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.3/GameLibraryPlus-V1.3.zip) · [主题版完整包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.3/GameLibraryPlus-V1.3-Theme.zip) · [V1.3 增量更新包](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.3/GameLibraryPlus-V1.3-Update.zip) · [发布说明](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.3)

## V1.3 更新了什么

- **Steam 式分类**：每个游戏可以同时属于多个分类，不再只是一串自由文本标签。
  - 游戏仓库顶部新增**置顶分类条**：全部、各分类（带数量）、未分类，以及「+ 新建分类 / 管理分类」。点分类即可筛选，滚动时固定在顶部。
  - 游戏详情新增「我的分类」标签行和「Steam 热门标签」标签行。热门标签取自 Steam 商店页，末尾带 `+`；点标签即可把它加入/移出该游戏对应的分类，点 `+` 或「添加分类」可以选择已有分类或新建分类。
  - 「管理分类」里可以新建、改名、删除分类，为某个分类批量勾选游戏，或一键读取本机 Steam 客户端已有的收藏集并**合并导入**（只补充，不会删掉插件里已有的分类关系）。
  - 旧版给单个游戏写的自定义标签会在首次启动时自动迁移成分类；之后分类的改动也会同步回旧字段，降级回旧版本仍能看到标签。
- **额外搜索接入 Steam 库**：「额外搜索」新增搜索来源选择。
  - `Steam 商店 + HubcapDB`：原来的商店目录与清单搜索，结果卡会标出是否已在库内/已安装，并支持「加入分类」。
  - `我的 Steam 库`：输入游戏名或 AppID 直接查找自己拥有的游戏，显示是否库内、已安装、已玩时长和已有分类，可直接「加入分类」或查看详情。
  - 在「设置 → Steam Web API Key」填入免费申请的 Key 后，通过 Steam 官方 `GetOwnedGames` 接口读取完整游戏库；没填或 Key 无效时自动改用本机 Steam 索引（已安装清单、本地配置的游玩记录、Steam 收藏集，并用 Steam 商店搜索补全游戏名），不会卡住搜索。Key 只保存在本机插件数据里，界面只显示首尾各 4 位。
- 普通版和主题版都包含以上功能。

## 安装与更新

**新装（主题版）**：在 SteamUnlock 的「插件中心」安装或更新「我的游戏+ 主题」（读取本仓库 Source code，即一体化主题版）；或下载 `GameLibraryPlus-V1.3-Theme.zip`，在「插件 → 安装插件包」中选择。启用后按提示确认 `read / write / python` 权限，界面会自动切换为 Reina 主题并进入「我的游戏+」主页。

**从旧版更新**：V1.1（普通版 / 主题版 / 插件中心版）和 V1.2（普通版 / 主题版 / 插件中心版）可以直接用 `GameLibraryPlus-V1.3-Update.zip`，更新包会按当前安装的版本保持原来的普通版或主题版。更早的 3.14.1、4.0.1 或装过平台标签补丁的版本，请先安装 `GameLibraryPlus-V1.2-Update.zip`，再运行 V1.3 增量包；或者直接安装 V1.3 完整包。

1. 先保存正在编辑的内容，再把 ZIP 完整解压。增量包不是单独的安装包。
2. 双击 `更新.cmd`。需要 Windows 和 Python 3.9 或以上版本，不需要 Git。
3. 在「插件」页重新加载「我的游戏+ 主题」，确认显示 **v1.3**。

想退回更新前的版本，双击同一目录里的 `回退.cmd`。如果你改过源码，更新程序会停下来，不覆盖你的修改。

首次加载会申请 `read / write / python`：

- `read`：读取游戏库、封面、启动游戏等；
- `write`：设置主题为浅色、通过主程序启动游戏 / 导入 Lua；
- `python`：运行插件自带的 Python 后端（游戏仓库、分类、存档、修改器、HubcapDB 等）。

**它只通过 SteamUnlock 的插件接口工作，不修改软件源码、不替换主程序。** 停用或卸载插件后，原界面和原主题立即恢复。

## 功能

- 全局 Reina 侧栏与「软件」菜单，原软件功能全部保留；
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
（V1.3，作者 wu138di），主题插件版补充了全局 Reina 侧栏、软件菜单、
ui_state 持久化、宿主 RC4 模块名兼容、平台标签、Steam 式分类与 Steam 库搜索。完整发布包与更新工具见
[Releases](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.3)。
