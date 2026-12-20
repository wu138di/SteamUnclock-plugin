# My Games+ Theme V1.6

[简体中文](README.md) | English

Replaces the SteamUnlock interface with the Reina UI from My Games+: the sidebar
holds Home / Game Library / Extra Search / Trainers / Saves / Import / Favorites /
Statistics / Settings, while the "Software" button at the bottom keeps every
original SteamUnlock feature (app library, games, account switching, Denuvo sharing,
activation, plugins, software settings, restart Steam). Pages of other installed
plugins (for example FLiNG trainers) also appear under "Software → Plugin pages".

**The repository root (the GitHub Source code zip read by the SteamUnlock plugin center) is the all-in-one theme edition.** Installing or updating from the plugin center gives you the theme edition. The plain edition has no Reina theme replacement and ships in its own full package.

[Full package (plain)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.6/GameLibraryPlus-V1.6.zip) · [Full package (theme)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.6/GameLibraryPlus-V1.6-Theme.zip) · [V1.6 update package](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.6/GameLibraryPlus-V1.6-Update.zip) · [Release notes](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.6)

## What's new in V1.6

- **Home "launches this week / this month" now shows real local counts**: instead of counting only launch requests made in the current plugin session, it reads actual launch counts from the local Steam game logs (`logs/gameprocess_log*.txt`, the same source as the daily history on the Statistics page). The week/month toggle updates immediately, and a dash is shown when no matching log exists locally.
- **Simpler, self-updating local key database panel**: explanatory paragraphs and disk-usage details are removed from "Settings → Local key database", leaving a single status line (for example "已就绪 · 更新于 2026-12-20 22:50"). After the plugin starts, it checks in the background and refreshes automatically when the database is missing, access tokens are missing, or the data is older than 24 hours. The manual "Update local database" button only appears when automatic updating fails and hides again after a successful retry.
- **Cleaner Extra Search**: removed the description under the heading, the key status text, select tooltips, and the store-mode hint; removed the full / base-game-only / DLC-only dropdown so Extra Search always generates the full manifest (game details still offer all three scopes). The Steam library switch, Lua source selector (local generation / HubcapDB), key management button, and Search button remain.
- All V1.5 features (local key database Lua generation with automatic HubcapDB fallback) and everything from earlier versions remain unchanged.

## What's new in V1.5

- **Local Lua manifest generation (automatic HubcapDB fallback when critical keys are missing)**: the plugin now includes a local manifest generator, so everyday generation no longer spends HubcapDB download quota.
  - Settings gains a "Local key database" panel. Click "Update local database" to download `depotkeys.json` (about 18 MB with 240,000+ Steam depot keys) and `appaccesstokens.json` (access tokens); the first local generation also downloads them automatically. Files are cached under `plugins-data\reina-depot\`, and Steam PICS data is cached per game for 6 hours. The panel shows key count, token count, update time, cached PICS count, and disk usage.
  - Game details → "Own Lua" gains a "Generate from local key database" box with three manifest scopes (full / base game only / DLC only) and two actions ("generate locally and import" or "generate locally into the plugin"). It reads Steam PICS live for the main app, shared depots, DLC and their depot relationships, then emits Hub-style Lua (main app and DLC key lines, shared depots, DLCs with dedicated depots, declaration-only DLCs, missing-key sections, build ID and build date).
  - Extra Search gains a "Lua manifest source" selector. "Local generation" is the default (no HubcapDB quota used), and "HubcapDB" can still be selected. When the local database lacks the main app or a critical depot key, or PICS cannot be fetched, a saved HubcapDB API Key triggers an automatic HubcapDB fallback with an explicit "已回退 HubcapDB" note. Without a key, the plugin still generates the local manifest as far as possible and lists missing keys under `-- MISSING KEYS` / `-- MISSING DLC KEYS`.
  - Import behaves as before: the plugin writes `<AppID>.o` directly and reports "导入 <游戏名> 成功，重启 Steam 生效".
- **All V1.4 features remain**: save locations resolved from `remotecache.vdf` root types, browse by root, multi-root backup / restore, dark theme support, and the Extra Search easter egg.

## What's new in V1.4

- **Saves resolve real directories via the `root` type in `remotecache.vdf`**: the Saves page no longer stops at `userdata\<SteamID>\<AppID>`.
  - For every account and game the backend reads `userdata\<SteamID>\<AppID>\remotecache.vdf` and maps each entry's numeric `root` (`ERemoteStorageFileRoot`) to its real location: `0` Steam cloud saves (`userdata\...\remote`), `1` game install directory, `2` Documents, `3` `AppData\Local`, `4` `AppData\Roaming`, `9` Saved Games, `10` `ProgramData`, `11` Steam Cloud Documents, `12` `AppData\LocalLow`, `18` user home, and more; `5` (undisclosed) and Android / other-platform roots are labelled but not listed.
  - The install directory comes from the `installdir` in `appmanifest_*.acf` first; for games unlocked by SteamUnlock without a manifest, the plugin scans each Steam library's `steamapps\common` folders by name.
  - `root 11` (Steam Cloud Documents) is matched under `Documents\Steam Cloud` by account / persona name; untracked files inside the cloud `remote` folder are listed too.
- **Browse by save root**: game cards show chips for the roots involved (for example "Game install folder", "AppData\LocalLow"); opening a game lists every `root` location with file count and size first, then lets you drill into real folders and files. Breadcrumbs name the root type, clicking a file locates the real path in Explorer, and files recorded in `remotecache.vdf` but missing locally are counted.
- **Multi-root backup and restore**: backups are ZIPs storing each root as `r<root>\<relative path>`, with the root labels recorded in the ZIP comment. Restore writes every file back to its real directory (recreating missing folders) and still creates a `_pre` safety backup first. Legacy backups that only contain `userdata\remote` still restore; config / cache entries are skipped with a note.
- **Dark theme support**: the UI follows SteamUnlock's current theme (light / dark / follow system) instead of forcing light mode. In dark mode every page, dialog, input, drop zone, and embedded iframe uses a dark palette consistent with the host's text and background contrast.
- **Easter egg**: click the "Extra Search" item in the left rail 5 times in a row (or click the "Extra Search" page heading 5 times) and a "提取已入库游戏LUA" button appears beside the heading. Clicking it decrypts the `.o` files already in `stplug-in` back into `.lua` and exports them to `stplug-in-lua` on the Desktop (the unlock is remembered).
- Both the plain edition and the theme edition include all of the above.
- (V1.6) Home week/month launch counts come from real local Steam game logs; the local key database updates automatically in the background and only shows a manual update button after a failure.

## Install and update

**New install (theme edition)**: in SteamUnlock's plugin center, install or update "我的游戏+ 主题" (it reads this repository's Source code, the all-in-one theme edition); or download `GameLibraryPlus-V1.6-Theme.zip` and choose it under Plugins → Install plugin package. Enable it and confirm the `read / write / python` permissions when prompted; the UI switches to the Reina theme following the host's current theme and opens the My Games+ home page.

**Update from older versions**: V1.5 (plain / theme / plugin-center builds) can use `GameLibraryPlus-V1.6-Update.zip` directly, and the updater keeps whichever edition is installed. V1.4 and earlier should install `GameLibraryPlus-V1.5-Update.zip` first to reach V1.5 and then run the V1.6 update, or install a V1.6 full package.

1. Save your work, then extract the whole ZIP. The update package is not a standalone plugin package.
2. Double-click `更新.cmd` (update script). It needs Windows and Python 3.9+; Git is not required.
3. In the Plugins page, reload "我的游戏+ 主题" and confirm the version shows **v1.6**.

To undo, double-click `回退.cmd` in the same folder. If you changed the source yourself, the updater stops and does not overwrite your changes.

Permissions requested on first load:

- `read`: read the game library, covers, launch games, and similar read-only data;
- `write`: launch games through the host, import Lua files, and write back saves / import results;
- `python`: run the bundled Python backend (game library, collections, saves, trainers, local Lua generation, HubcapDB, etc.).

**It works only through the SteamUnlock plugin API: it does not modify the app's source or replace the main program.** Disable or uninstall the plugin and the original interface and theme return immediately.

## Features

- Global Reina sidebar and Software menu, keeping every original app feature, with light and dark themes;
- Game library with a pinned collection bar, extra search (Steam store + HubcapDB / My Steam Library), trainers, save backups, import, favorites, and playtime statistics;
- Local Lua generation from the local key database in both game details ("Own Lua") and Extra Search (full / base game / DLC), with automatic HubcapDB fallback when critical keys are missing; update the database and inspect cache status from Settings;
- Steam-style multi-collections, Steam popular tags, Steam client collection import, and legacy tag migration;
- Platform badges on game cards for Windows, macOS, and SteamDeck (SteamDeck means a Linux build exists, not that it passed Valve verification);
- A dedicated Import page: drop a manifest to import; the plugin writes `<AppID>.o` directly and restart Steam to take effect;
- Collections, progress, added dates, favorites, and local save backups on game details.

## Data

All data stays in `%APPDATA%\SteamUnlock\plugins-data\game-library-plus-reina.json`,
and save backups live in `plugins-data\reina-save-backups\`. The local key database and PICS cache
live in `plugins-data\reina-depot\` (`depotkeys.json`, `appaccesstokens.json`, `meta.json`, `pics\`).
Collections (`game_collections_v1`), progress, and added dates are stored in the same JSON (`ui_state`) and survive restarts.
Legacy `game_marks_v1.tags` entries are kept in sync for compatibility.

Maintain the HubcapDB API Key and Steam Web API Key under "Settings" in the sidebar; the local key database updates automatically in the background and can be retried under "Settings → Local key database" if an update fails; software theme, background, cloud saves, and language live under "Software → Software settings". A Steam Web API Key can be requested for free at `steamcommunity.com/dev/apikey` (a domain such as `localhost` works).

## Source and releases

Pages and visuals come from [wu138di/SteamUnclock-plugin](https://github.com/wu138di/SteamUnclock-plugin)
(V1.6, author wu138di). The theme edition adds the global Reina sidebar, Software
menu, `ui_state` persistence, host RC4 module compatibility, platform badges, Steam-style
collections, Steam library search, save browsing / backup based on remotecache.vdf roots,
local key database Lua generation with HubcapDB fallback, and dark theme support. See
[Releases](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.6) for full packages and updater.
