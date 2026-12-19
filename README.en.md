# My Games+ V1.2

[简体中文](README.md) | English

Organize your game library, track progress, back up saves, and see where your gaming time went lately.

[Full package (plain)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.2/GameLibraryPlus-V1.2.zip) · [Full package (theme)](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.2/GameLibraryPlus-V1.2-Theme.zip) · [V1.2 update package](https://github.com/wu138di/SteamUnclock-plugin/releases/download/v1.2/GameLibraryPlus-V1.2-Update.zip) · [Release notes](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.2) · [History](https://github.com/wu138di/SteamUnclock-plugin/releases/tag/v1.0)

## What's new in V1.2

- **Localization**: the manifest now includes English name, description, and author fields (`name_en` / `description_en` / `author`). The English UI shows **My Games+** / **My Games+ Theme** on plugin cards, permission dialogs, and details. An English README (`README.en.md`) and bilingual release notes are provided.
- **Standardization**: the repository root now contains only the files a standard plugin package needs (`plugin.json`, `main.js`, `backend.py`, `icon.ico`, and documentation). It can be reviewed and installed from source by the plugin center without carrying update scripts or other executables. Theme source and incremental update tooling ship inside Release assets instead.
- **Platform badges** (since V1.1): game cards show a row of platform badges for Windows, macOS, and SteamDeck. SteamDeck here means a Linux build exists; it does not mean the game passed Valve's compatibility verification. Platform data is read locally first; where records are missing, only games near the viewport are looked up, and nothing found shows "Platform unknown".

## Install and update

First install: in SteamUnlock, open Plugins → Install plugin package and choose a full package (plain or all-in-one theme). Enable it and confirm the `read / write / python` permissions when prompted.

Updating from older versions: plain 3.14.1, all-in-one 4.0.1, the all-in-one build with the platform-badge hotfix, and V1.1 (plain / theme / plugin-center builds) can all use the same incremental update package. Builds that already have the hotfix or V1.1 only update `plugin.json` and keep the existing theme.

1. Save your work, then extract the whole ZIP. The update package is not a standalone plugin package.
2. Double-click `更新.cmd` (update script). It needs Windows and Python 3.9+; Git is not required.
3. In the Plugins page, reload "我的游戏+" or "我的游戏+ 主题" and confirm the version shows **v1.2**.

To undo, double-click `回退.cmd` in the same folder. If you changed the source yourself, the updater stops and does not overwrite your changes.

The plain source lives at the repository root; the full all-in-one theme source ships in `GameLibraryPlus-V1.2-Theme.zip`, and the incremental update tooling ships in `GameLibraryPlus-V1.2-Update.zip`. The theme edition keeps its sidebar and Reina styling.

## Import changes from V1.0

Previously a wrong filename could file a manifest under another game. The plugin now identifies the primary game by the manifest's main AppID, so the filename no longer decides ownership. Old copies with a wrong name are renamed by content while their text stays untouched.

Importing the same game again compares manifest content. For example, if the first copy only contained the base game and the new one also includes DLC, the two are no longer treated as the same manifest.

Search results and game details both offer two easy-to-confuse actions:

- **Download to plugin**: keeps a local copy only. Later, use the saved copy on the Import page without downloading again or spending more HubcapDB download quota.
- **Download and import**: downloads and imports immediately. After a successful import, restart Steam to see the change.

Note: **dropping a file onto the Import page imports it as soon as you release it**, with no second confirmation. To just view content, click an existing manifest on the page.

## Find games and track progress

The Game Library lets you search by title, AppID, or a pasted Steam store link. Open a game card and use "Categories and progress" to add tags, record added/completed dates, or mark a game as Want to play, Playing, Completed, or On hold.

For example, tag a few games "Co-op" to filter them next time you play with a friend. Frequently played games can go straight into Favorites.

- **Home** launches games directly; the right side only shows launch history from the current plugin session. Tap "Random game" when you cannot decide.
- **Extra search** queries both the Steam store and HubcapDB, handy for games not yet in your library. To use HubcapDB, enter your own API Key in Settings.
- **Trainers** lists installed games by default. Click the icon to query immediately; hovering for 5 seconds also triggers a query. You choose where to save downloads; the plugin never extracts, runs, or overwrites existing files automatically.

## Save backup and restore

Find a game on the Saves page, or open "Local saves" from game details. When multiple Steam accounts exist on one PC, each game shows a single card; **check the account before backing up or restoring**.

Every backup is its own ZIP. Before restoring, the plugin saves current files as a backup marked `_pre`. If that step fails, restore stops. Restore only overwrites files with the same name and keeps all other files. Deleted backups move to `.trash`.

Only local files inside Steam's `userdata` are visible here. Saves kept in Documents, `AppData`, or only in the cloud will not appear.

## Playtime statistics

A single game's log is under "Playtime statistics" in its details. Library-wide data lives on the Statistics page, with weekly, monthly, yearly, all-time, and custom date ranges.

The top row summarizes total playtime, games played, games completed, games added, active days, and average playtime per active day for the selected range. Below are playtime rankings, play trends, a 24-hour distribution, and a weekday distribution. Click a ranked game to jump back to its details.

"Average per active day" only counts days on which you actually played. For example, playing 1 hour on one day and 2 hours on another in the same week gives an average of 1 hour 30 minutes.

Statistics come from this PC's Steam logs. Playtime is counted after a game exits, and sessions crossing midnight are split across the two days. If several processes of the same game run at once, overlapping time is counted only once. After switching PCs or accounts, or after old logs are pruned, numbers may not match Steam's cumulative totals. **A dash (—) means no record was found, not 0 minutes.**
