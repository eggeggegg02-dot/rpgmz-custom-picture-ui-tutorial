# RPG Maker MZ Custom Picture UI Tutorial

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/eggeggegg02-dot/rpgmz-custom-picture-ui-tutorial/actions/workflows/ci.yml/badge.svg)](https://github.com/eggeggegg02-dot/rpgmz-custom-picture-ui-tutorial/actions/workflows/ci.yml)
[![Release](https://img.shields.io/badge/release-v1.0.2-green.svg)](https://github.com/eggeggegg02-dot/rpgmz-custom-picture-ui-tutorial/releases)

[教學說明 (繁體中文)](README_教學說明.md) · [Tutorial (English)](README_Tutorial_EN.md) · [チュートリアル (日本語)](README_チュートリアル_JA.md)

A minimal, beginner-friendly **RPG Maker MZ Custom Picture-Click UI Tutorial** powered by **1 single MIT-licensed plugin** (`UI_Tutorial_Core.js`) and original vector SVG UI assets — with zero external plugin dependencies and full **Traditional Chinese / English / Japanese** support.

> 🎮 **Ready-to-Run Sample Project (Steam Workshop)**: [Subscribe on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3856590915)
> *(For licensed RPG Maker MZ users on Steam who want the complete pre-configured sample project without manually creating the 5 Common Events.)*

## Features

- **Picture-Button Title Screen (No Skip-Title Plugin)**: Keeps native `Scene_Title`, hides the default text command box, and replaces it with clickable image buttons (`New Game` / `Continue` / `Settings`).
- **Clickable Map Picture UI**: Works with native MZ `Show Picture` commands via the `BindPicture` plugin command; bindings persist automatically across Save/Load.
- **Basic Calendar Loop (`Year 1 M12 → Year 2 M1`)**: Pure native event logic with live top-left Year / Month / Season / Elapsed Months rendering.
- **Responsive Settings Modal**: Scales proportionally with the game canvas (no clipping or scrollbars), uses a custom image background (`UI_Settings_Bg`) + MZ's native `Window.png` 9-slice frame, clickable **10-bar volume meters** (BGM / BGS / ME / SE), Display Mode, Window Resolution (`800×450` to `1920×1080`), and **live 3-language switching**.
- **Responsive Save / Load Modal**: Displays **Year / Month / Season / Elapsed Months** previews on every slot (`Slot 00–19`) with click-to-confirm and double-click support.
- **Clean UX Guards**: Locks native right-click/ESC party menu, hides the top-right `☰` Touch UI button, and eliminates 1-frame grass tilemap flashing on load/start.

## What Is Included in This Repository

To strictly respect RPG Maker MZ's license and copyright terms, this repository uses a **strict whitelist `.gitignore`** and distributes **only 100% original files**:

- `js/plugins/UI_Tutorial_Core.js` — Single self-contained tutorial plugin (with built-in `/*:`, `/*:en`, and `/*:ja` Plugin Manager headers)
- `img/pictures/UI_*.svg` — 29 original vector UI graphics (Traditional Chinese, English `_en`, and Japanese `_ja` variants)
- `README_教學說明.md` / `README_Tutorial_EN.md` / `README_チュートリアル_JA.md` — Complete trilingual guides
- `LICENSE` — MIT License

*No RPG Maker MZ engine scripts, RTP assets, audio, fonts, or default database files are included.*

## Quick Setup (3 Minutes in Your Own RPG Maker MZ Project)

1. **Create a new project** in RPG Maker MZ (recommended screen size in **Database → System 2**: `1280 × 720`, enable **Start Transparent**, and uncheck **Draw Game Title**).
2. **Copy original files** from this repository into your project folder:
   - `js/plugins/UI_Tutorial_Core.js` → `<YourProject>/js/plugins/`
   - `img/pictures/UI_*.svg` → `<YourProject>/img/pictures/`
3. **Enable the plugin** in **Plugin Manager** (`UI_Tutorial_Core`).
4. **Create 3 Variables & 1 Switch** in **Database**:
   - Variables: `0001: Year`, `0002: Month`, `0003: Elapsed Months`
   - Switch: `0001: UI Initialized`
5. **Create 5 Common Events**:
   - **CE 1 (Init Main UI)**:
     - Set `V[1] = 1`, `V[2] = 1`, `V[3] = 0`
     - `Show Picture #1`: `UI_Bg_MainStage` (Upper Left, `0, 0`)
     - `Show Picture #10`: `UI_Hud_DatePanel` (Upper Left, `24, 20`)
     - Plugin Command `DrawDateText` (`pictureId: 11, x: 106, y: 34`)
     - `Show Picture #20`: `UI_Btn_NextMonth` (Center, `1130, 655`) → `BindPicture (20 → CE 2)`
     - `Show Picture #21`: `UI_Btn_Save` (Center, `1150, 104`) → `BindPicture (21 → CE 4)`
     - `Show Picture #22`: `UI_Btn_Options` (Center, `1150, 180`) → `BindPicture (22 → CE 3)`
     - `Show Picture #23`: `UI_Btn_Title` (Center, `1150, 256`) → `BindPicture (23 → CE 5)`
   - **CE 2 (Next Month)**:
     - `V[2] += 1`, `V[3] += 1`
     - Conditional Branch `V[2] > 12` → `V[1] += 1`, `V[2] = 1`
     - Plugin Command `DrawDateText` (`pictureId: 11, x: 106, y: 34`)
   - **CE 3 (Settings)**: Plugin Command `OpenSettings`
   - **CE 4 (Save / Load)**: Plugin Command `OpenSaveLoad` (`mode: save`)
   - **CE 5 (Return to Title)**: Native `Return to Title Screen` command
6. **Add 1 Autorun Event on Map001**:
   - Page 1 (Trigger: Autorun): Call `Common Event 1`, then set `Switch 1 = ON`.
   - Page 2 (Condition: `Switch 1 = ON`): Empty.

For detailed customization instructions and architecture explanations, read the full guide in your preferred language:
- [繁體中文完整教學 (README_教學說明.md)](README_教學說明.md)
- [Full English Tutorial (README_Tutorial_EN.md)](README_Tutorial_EN.md)
- [日本語チュートリアル (README_チュートリアル_JA.md)](README_チュートリアル_JA.md)

## Author & License Scope

- **Author**: `eggeggegg02`
- **License**: [MIT License](LICENSE) — applies strictly to the original plugin (`UI_Tutorial_Core.js`), original SVG assets (`img/pictures/UI_*.svg`), and documentation in this repository.
- **Changelog**: [CHANGELOG.md](CHANGELOG.md)
- **Disclaimer**: *RPG Maker MZ* is a registered trademark / copyright of Gotcha Gotcha Games Inc. / YOJI OJIMA. A valid RPG Maker MZ license is required to run this template. This repository is an independent community tutorial and is not affiliated with or endorsed by Gotcha Gotcha Games Inc.

## AI-Assisted Notice / AI 輔助開發聲明 / AI支援に関するお知らせ

- ※ 本專案程式碼、向量 SVG 與三語教學由作者結合 AI 輔助開發並經實測驗證。
- Note: Code, SVG assets, and trilingual docs were developed with AI assistance and tested by the author.
- ※ 本プロジェクトのコード・SVG素材・三言語解説はAI支援を活用し、作者の実機検証を経て制作しています。
