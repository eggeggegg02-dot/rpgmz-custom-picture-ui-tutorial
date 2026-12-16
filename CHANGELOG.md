# Changelog / 版本迭代紀錄

All notable changes to **RPG Maker MZ Custom Picture UI Tutorial** are documented in this file.

## [1.0.2] - 2026-12-17

### Added & Changed
- Added GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `node --check js/plugins/UI_Tutorial_Core.js` and verifying the copyright-safe whitelist.
- Standardized `LICENSE` copyright holder to `eggeggegg02 and Contributors`.
- Published GitHub Release `v1.0.2` aligned with `CHANGELOG.md`.

## [1.0.1] - 2026-12-15

### Added
- Added Steam Workshop link (`https://steamcommunity.com/sharedfiles/filedetails/?id=3856590915`) across all trilingual guides so licensed RPG Maker MZ owners can subscribe to the ready-to-run sample project directly.
- Added trilingual **AI-Assisted Notice** across `README.md`, `README_教學說明.md`, `README_Tutorial_EN.md`, and `README_チュートリアル_JA.md`.
- Added this `CHANGELOG.md` (and whitelisted it in `.gitignore`) to track open-source release history.

## [1.0.0] - 2026-12-15

### Initial Public Release (MIT)
- Released single zero-dependency MIT plugin `js/plugins/UI_Tutorial_Core.js` (with built-in `/*:`, `/*:en`, and `/*:ja` Plugin Manager headers):
  - Picture-button Title Screen preserving native `Scene_Title`
  - Clickable Map Picture UI (`BindPicture` / `ClearPictureBind`) with Save/Load persistence
  - Dynamic Year / Month / Season / Elapsed Months date layer (`DrawDateText`)
  - Responsive Settings Modal (`OpenSettings`) with 10-bar clickable volume meters, display mode, resolution presets, and live 3-language switching
  - Responsive Save / Load Modal (`OpenSaveLoad`) with calendar previews on `Slot 00–19`
  - UX guards (native right-click/ESC menu lock, Touch UI `☰` hide, 1-frame tilemap flash prevention)
- Included 29 original vector SVG UI assets (`img/pictures/UI_*.svg`) covering Traditional Chinese, English (`_en`), and Japanese (`_ja`).
- Published complete trilingual guides (`README.md`, `README_教學說明.md`, `README_Tutorial_EN.md`, `README_チュートリアル_JA.md`) under a strict copyright-safe whitelist `.gitignore`.
- Verified on RPG Maker MZ with `node --check` passing and zero official RTP / engine scripts bundled.
