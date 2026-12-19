# My Games+ Theme V1.3

[简体中文](README.md) | English

Replaces the SteamUnlock interface with the Reina UI from My Games+: the sidebar
holds Home / Game Library / Extra Search / Trainers / Saves / Import / Favorites /
Statistics / Settings, while the "Software" button at the bottom keeps every
original SteamUnlock feature (app library, games, account switching, Denuvo sharing,
activation, plugins, software settings, restart Steam). Pages of other installed
plugins (for example FLiNG trainers) also appear under "Software → Plugin pages".

**The repository root (the GitHub Source code zip read by the SteamUnlock plugin center) is the all-in-one theme edition.** Installing or updating from the plugin center gives you the theme edition. The plain edition has no Reina theme replacement and ships in its own full package.

[Full package (plain)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.3/GameLibraryPlus-V1.3.zip) · [Full package (theme)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.3/GameLibraryPlus-V1.3-Theme.zip) · [V1.3 update package](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.3/GameLibraryPlus-V1.3-Update.zip) · [Release notes](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.3)

## What's new in V1.3

- **Steam-style collections**: each game can belong to many collections instead of a plain list of free-text tags.
  - A **pinned collection bar** at the top of the Game Library: All, every collection with its game count, Uncategorized, plus "+ New collection / Manage collections". Click a collection to filter; the bar stays fixed while scrolling.
  - Game details now have a "My collections" chip row and a "Steam popular tags" chip row. Popular tags come from the Steam store page and end with a `+`; click a tag to add/remove the game from the matching collection, or click `+` / "Add collection" to pick an existing collection or create one.
  - In "Manage collections" you can create, rename, and delete collections, bulk-select games for a collection, or import the collections from your local Steam client with one click (import only adds; it never removes existing links in the plugin).
  - Legacy per-game custom tags are migrated into collections automatically on first launch; later collection changes are mirrored back to the legacy field, so older versions still see tags after a downgrade.
- **Steam library lookup in Extra Search**: a search-source selector is now available.
  - `Steam Store + HubcapDB`: the original catalog and manifest search; result cards show whether a game is owned/installed and can add it to a collection.
  - `My Steam Library`: search by game name or AppID across games you own, showing owned/installed badges, playtime, and existing collections, with direct "Add to collection" and details buttons.
  - With a free Steam Web API Key saved under "Settings → Steam Web API Key", the plugin reads your full library via the official `GetOwnedGames` endpoint; without a key or when the key is invalid it falls back to the local Steam index (installed manifests, local playtime records, Steam collections, and Steam store search to resolve names) so search never stalls. The key stays in local plugin data and is shown masked (first and last 4 characters only).
- Both the plain edition and the theme edition include all of the above.

## Install and update

**New install (theme edition)**: in SteamUnlock's plugin center, install or update "我的游戏+ 主题" (it reads this repository's Source code, the all-in-one theme edition); or download `GameLibraryPlus-V1.3-Theme.zip` and choose it under Plugins → Install plugin package. Enable it and confirm the `read / write / python` permissions when prompted; the UI switches to the Reina theme and opens the My Games+ home page.

**Update from older versions**: V1.1 (plain / theme / plugin-center builds) and V1.2 (plain / theme / plugin-center builds) can use `GameLibraryPlus-V1.3-Update.zip` directly, and the updater keeps whichever edition is installed. Builds older than that (3.14.1, 4.0.1, or the platform-badge hotfix) should install `GameLibraryPlus-V1.2-Update.zip` first and then run the V1.3 update, or install a V1.3 full package.

1. Save your work, then extract the whole ZIP. The update package is not a standalone plugin package.
2. Double-click `更新.cmd` (update script). It needs Windows and Python 3.9+; Git is not required.
3. In the Plugins page, reload "我的游戏+ 主题" and confirm the version shows **v1.3**.

To undo, double-click `回退.cmd` in the same folder. If you changed the source yourself, the updater stops and does not overwrite your changes.

Permissions requested on first load:

- `read`: read the game library, covers, launch games, and similar read-only data;
- `write`: set the light theme, launch games through the host, and import Lua files;
- `python`: run the bundled Python backend (game library, collections, saves, trainers, HubcapDB, etc.).

**It works only through the SteamUnlock plugin API: it does not modify the app's source or replace the main program.** Disable or uninstall the plugin and the original interface and theme return immediately.

## Features

- Global Reina sidebar and Software menu, keeping every original app feature;
- Game library with a pinned collection bar, extra search (Steam store + HubcapDB / My Steam Library), trainers, save backups, import, favorites, and playtime statistics;
- Steam-style multi-collections, Steam popular tags, Steam client collection import, and legacy tag migration;
- Platform badges on game cards for Windows, macOS, and SteamDeck (SteamDeck means a Linux build exists, not that it passed Valve verification);
- A dedicated Import page: drop a manifest to import; the plugin writes `<AppID>.o` directly and restart Steam to take effect;
- Collections, progress, added dates, favorites, and local save backups on game details.

## Data

All data stays in `%APPDATA%\SteamUnlock\plugins-data\game-library-plus-reina.json`,
and save backups live in `plugins-data\reina-save-backups\`. Collections (`game_collections_v1`),
progress, and added dates are stored in the same JSON (`ui_state`) and survive restarts.
Legacy `game_marks_v1.tags` entries are kept in sync for compatibility.

Maintain the HubcapDB API Key and Steam Web API Key under "Settings" in the sidebar; software theme,
background, cloud saves, and language live under "Software → Software settings". A Steam Web API Key
can be requested for free at `steamcommunity.com/dev/apikey` (a domain such as `localhost` works).

## Source and releases

Pages and visuals come from [wu138di/SteamUnclock-plugin](https://github.com/wu138di/SteamUnclock-plugin)
(V1.3, author wu138di). The theme edition adds the global Reina sidebar, Software
menu, `ui_state` persistence, host RC4 module compatibility, platform badges, Steam-style
collections, and Steam library search. See
[Releases](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.3) for full packages and updater.
