# My Games+ Theme V1.2

[简体中文](README.md) | English

Replaces the SteamUnlock interface with the Reina UI from My Games+: the sidebar
holds Home / Game Library / Extra Search / Trainers / Saves / Import / Favorites /
Statistics / Settings, while the "Software" button at the bottom keeps every
original SteamUnlock feature (app library, games, account switching, Denuvo sharing,
activation, plugins, software settings, restart Steam). Pages of other installed
plugins (for example FLiNG trainers) also appear under "Software → Plugin pages".

**The repository root (the GitHub Source code zip read by the SteamUnlock plugin center) is the all-in-one theme edition.** Installing or updating from the plugin center gives you the theme edition. The plain edition has no Reina theme replacement and ships in its own full package.

[Full package (plain)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.2/GameLibraryPlus-V1.2.zip) · [Full package (theme)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.2/GameLibraryPlus-V1.2-Theme.zip) · [V1.2 update package](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.2/GameLibraryPlus-V1.2-Update.zip) · [Release notes](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.2)

## What's new in V1.2

- **Localization**: localized manifest fields (`name_en` / `description_en` / `author`); the English UI shows **My Games+ Theme** on plugin cards, permission dialogs, and details. English documentation (`README.en.md`) and bilingual release notes are included.
- **Standardization**: the repository root contains only standard plugin package files (`plugin.json`, `main.js`, `backend.py`, `icon.ico`, and docs) and can be reviewed and installed from source by the plugin center without carrying update scripts or other executables. The plain edition full package and incremental update tooling ship as Release assets.
- **Platform badges** (since V1.1): game cards show platform badges for Windows, macOS, and SteamDeck. SteamDeck means a Linux build exists, not that the game passed Valve's compatibility verification. Platform data is read locally first; missing records are queried only for games near the viewport, and nothing found shows "Platform unknown".

## Install and update

**New install (theme edition)**: in SteamUnlock's plugin center, install or update "我的游戏+ 主题" (it reads this repository's Source code, the all-in-one theme edition); or download `GameLibraryPlus-V1.2-Theme.zip` and choose it under Plugins → Install plugin package. Enable it and confirm the `read / write / python` permissions when prompted; the UI switches to the Reina theme and opens the My Games+ home page.

**Update from older versions**: plain 3.14.1, theme 4.0.1, the all-in-one build with the platform-badge hotfix, and V1.1 (plain / theme / plugin-center builds) can all use `GameLibraryPlus-V1.2-Update.zip`. Builds that already have the hotfix or V1.1 only refresh `plugin.json` and keep the existing theme.

1. Save your work, then extract the whole ZIP. The update package is not a standalone plugin package.
2. Double-click `更新.cmd` (update script). It needs Windows and Python 3.9+; Git is not required.
3. In the Plugins page, reload "我的游戏+ 主题" and confirm the version shows **v1.2**.

To undo, double-click `回退.cmd` in the same folder. If you changed the source yourself, the updater stops and does not overwrite your changes.

Permissions requested on first load:

- `read`: read the game library, covers, launch games, and similar read-only data;
- `write`: set the light theme, launch games through the host, and import Lua files;
- `python`: run the bundled Python backend (game library, saves, trainers, HubcapDB, etc.).

**It works only through the SteamUnlock plugin API: it does not modify the app's source or replace the main program.** Disable or uninstall the plugin and the original interface and theme return immediately.

## Features

- Global Reina sidebar and Software menu, keeping every original app feature;
- Game library, extra search (Steam store + HubcapDB), trainers, save backups, import, favorites, and playtime statistics;
- Platform badges on game cards for Windows, macOS, and SteamDeck (SteamDeck means a Linux build exists, not that it passed Valve verification);
- A dedicated Import page: drop a manifest to import; the plugin writes `<AppID>.o` directly and restart Steam to take effect;
- Categories and progress, custom tags, favorites, and local save backups on game details.

## Data

All data stays in `%APPDATA%\SteamUnlock\plugins-data\game-library-plus-reina.json`,
and save backups live in `plugins-data\reina-save-backups\`. UI state such as
categories, progress, and added dates is stored in the same JSON (`ui_state`) and
survives restarts.

Maintain the HubcapDB API Key under "Settings" in the sidebar; software theme,
background, cloud saves, and language live under "Software → Software settings".

## Source and releases

Pages and visuals come from [wu138di/SteamUnclock-plugin](https://github.com/wu138di/SteamUnclock-plugin)
(v1.2, author wu138di). The theme edition adds the global Reina sidebar, Software
menu, `ui_state` persistence, host RC4 module compatibility, and platform badges.
See [Releases](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.2) for full packages and updater.
