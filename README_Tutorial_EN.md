# RPG Maker MZ Custom Picture UI Tutorial

A minimal, zero-external-dependency **RPG Maker MZ Custom Picture-Click UI Tutorial Project**. The entire project uses only **1 single plugin** (`js/plugins/UI_Tutorial_Core.js`) so beginners can immediately learn how to build and customize clickable picture UIs, calendar loops, responsive settings, custom save/load menus, and multi-language switching.

Other language versions: `README_教學說明.md` (Traditional Chinese) | `README_チュートリアル_JA.md` (Japanese)

## 1. Six Core Features Included

1. **Picture-Button Title Screen (No "Skip Title" Plugin)**
   - Keeps native `Scene_Title`, hides the default text command window, and displays clickable image buttons (`UI_Title_Logo`, `New Game`, `Continue`, `Settings`) with hover zoom and sound effects.
   - `Continue` automatically dims and disables when no save file exists.
2. **Clickable Map Picture UI (Built with Native `Show Picture`)**
   - The main stage background, top-left date panel, and right-side action buttons are placed in **Common Event 1** using standard MZ `Show Picture` commands and bound via the `BindPicture` plugin command.
   - Picture bindings are stored on `$gameScreen`, so they persist automatically across Save/Load.
3. **Year & Month Calendar Loop (Year 1 Month 12 → Year 2 Month 1)**
   - Uses Variable `1 = Year`, Variable `2 = Month`, and Variable `3 = Elapsed Months`.
   - All calendar rollover logic lives inside **Common Event 2** using native MZ event commands, updating the top-left date & season display (`Spring / Summer / Autumn / Winter`) on every click.
4. **Responsive Settings Modal (Image Background + Native `Window.png` Frame + 10-Bar Volume + 3 Languages)**
   - Designed at a `920×616` logical layout against the `1280×720` canvas and scaled proportionally via `transform: scale(...)` so resizing or stretching the window never clips or shows scrollbars.
   - Uses `img/pictures/UI_Settings_Bg` as the panel background and crops RPG Maker MZ's native `img/system/Window.png` 9-slice frame around the edges.
   - Features clickable **10-segment volume bars** (BGM / BGS / ME / SE), **Display Mode** (Windowed / Fullscreen), **Window Resolution** (`800×450`, `1280×720`, `1600×900`, `1920×1080`), and **Language Switching (`繁體中文` / `English` / `日本語`)**, all saved to `config.rmmzsave`.
5. **Responsive Save / Load Modal with Year & Month Preview**
   - Shares the same image background, native `Window.png` frame, and proportional scaling.
   - Displays a 2×5 slot grid (`Slot 00–09` / `Slot 10–19`) with live **Year, Month, Season & Total Elapsed Months** previews, timestamp, and playtime. Supports both clicking the confirm button and double-clicking any slot.
6. **Locked Native Right-Click Menu & Top-Right `☰` Button**
   - Prevents right-click / ESC or the default Touch UI button from opening MZ's traditional party menu (toggleable in Plugin Manager).

## 2. How It Works (Architecture Breakdown)

- **Proportional Scaling**: `syncLayout()` reads `#gameCanvas.getBoundingClientRect()`, computes `scale = Math.min(rect.width / 1280, rect.height / 720)`, and centers the modal with `transform: translate(-50%, -50%) scale(scale)` on every `Graphics._updateAllElements` and `resize` event.
- **Image Background + Native System Frame**: `loadNativeSystemFrameUrl()` extracts the top-right `96×96` 9-slice frame from `img/system/Window.png` onto an offscreen canvas and applies it as `border-image` (without `fill`) over `UI_Settings_Bg`.
- **Savefile Year/Month Preview**: Overrides `DataManager.makeSavefileInfo()` to write `uiYear`, `uiMonth`, and `uiTotalMonths` into `global.rmmzsave`, allowing instant slot previews without loading full save data.
- **Live 3-Language Switching**: Language code (`zh` / `en` / `ja`) is saved in `ConfigManager.uiLanguage`. `resolvePictureUrl()` automatically checks `<filename>_en` or `<filename>_ja` (`.png` first, then `.svg`) before falling back to `<filename>`, so events never need to be duplicated for each language.
- **Preventing Grass Map Flash on Load / New Game**: In RPG Maker MZ, the underlying map `Tilemap` renders immediately while `Show Picture` images decode asynchronously, causing a 1–3 frame flash of grass tiles on scene transitions. This plugin hides `this._tilemap` behind a matching `#0f172a` solid backdrop (`Spriteset_Map.prototype.createTilemap`) and waits in `Scene_Map.prototype.isReady()` until all active pictures finish loading before fading in. If your game mixes walkable maps with picture UI, simply toggle **Hide Map Tilemap** (`hideMapTilemap`) off in Plugin Manager.

## 3. Quick 3-Minute Customization Guide

### Swap Button & Panel Artwork
Default vector SVGs are located in `img/pictures/` (with `_en` and `_ja` variants for text buttons):
- `UI_Title_Logo`, `UI_Title_Start`, `UI_Title_Continue`, `UI_Title_Options`
- `UI_Bg_MainStage`, `UI_Hud_DatePanel`, `UI_Settings_Bg`
- `UI_Btn_NextMonth`, `UI_Btn_Save`, `UI_Btn_Options`, `UI_Btn_Title`

**Fastest way to replace art**: Drop a same-name `.png` into `img/pictures/` (for example, `UI_Btn_NextMonth_en.png` or `UI_Settings_Bg.png`). The plugin automatically prioritizes `.png` over `.svg`.

### Move or Add Main Screen Buttons
1. Open **Database → Common Events → 0001**.
2. Edit any `Show Picture` command to move coordinates or change the image.
3. To add a new button: add a `Show Picture` command (Center origin recommended), then add Plugin Command `UI_Tutorial_Core → BindPicture` pointing to your new Common Event ID.

### Customize Calendar Events
Open **Common Event 2** to add yearly bonuses, seasonal dialogue, or custom checks inside the `Month > 12` branch, keeping the final `DrawDateText` plugin command to refresh the HUD.

## 4. Quick Reference Table

| Item | ID / Name | Purpose |
| :--- | :--- | :--- |
| Variable 1 | `Year` | Starts at `1`, increments after Month 12 |
| Variable 2 | `Month` | `1–12` (Spring 3–5, Summer 6–8, Autumn 9–11, Winter 12–2) |
| Variable 3 | `Elapsed Months` | Increments each month; shown on HUD and Save slots |
| Switch 1 | `UI Initialized` | Ensures `Map001` runs initialization once |
| Common Event 1 | `Init Main UI` | Displays stage background, HUD, and binds all buttons |
| Common Event 2 | `Next Month` | Native event calendar rollover logic + `DrawDateText` |
| Common Event 3 | `Open Settings` | Calls `OpenSettings` plugin command |
| Common Event 4 | `Open Save/Load` | Calls `OpenSaveLoad` plugin command (`mode: save`) |
| Common Event 5 | `Return to Title` | Native Return to Title command |

## 5. Author & License

- **Author**: `eggeggegg02`
- **License**: [MIT License](./LICENSE) (Free for commercial and non-commercial use, modification, and redistribution with attribution)
- **Steam Workshop (Complete Sample Project)**: [Subscribe on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3856590915) (Ready-to-run project for licensed RPG Maker MZ users on Steam)
- **Changelog**: [CHANGELOG.md](./CHANGELOG.md)

## 6. AI-Assisted Notice

> Note: Code, SVG assets, and trilingual docs were developed with AI assistance and tested by the author.
