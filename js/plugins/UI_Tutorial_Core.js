//=============================================================================
// UI_Tutorial_Core.js
//=============================================================================
// Copyright (c) 2026 eggeggegg02
// Released under the MIT License
// https://opensource.org/licenses/MIT
//=============================================================================

/*:
 * @target MZ
 * @plugindesc [教學範例] 圖片點擊 UI 核心（標題按鈕＋地圖點擊＋年月輪替＋設定/存讀檔＋三語切換）
 * @author eggeggegg02
 *
 * @help
 * ============================================================================
 * 【RPG Maker MZ 自製圖片 UI 教學範例插件】
 * Author / 作者：eggeggegg02
 * License / 授權：MIT License（商業／非商業專案皆可自由使用、修改與二次散佈）
 * ============================================================================
 * 本插件示範如何「不靠複雜外部套件，只用 1 支插件＋圖片點擊＋原生事件」
 * 打造完整的 RPG Maker MZ 自製 UI 教學範例：
 *
 * 1. 【標題畫面圖片按鈕（不需跳過標題插件）】
 *    - 保留原生 Scene_Title，隱藏預設文字框，改以圖片按鈕呈現開始／繼續／設定。
 *    - 在插件參數填寫圖檔名與 X/Y 座標（X 填 0 代表自動水平置中）。
 *
 * 2. 【地圖圖片點擊綁定（配合原生「顯示圖片」）】
 *    - 用原生「顯示圖片」擺放按鈕，再呼叫插件指令 `BindPicture` 綁定公共事件。
 *    - 綁定資料存於 $gameScreen，存檔與讀檔皆自動還原。
 *
 * 3. 【動態年月文字圖層 (DrawDateText)】
 *    - 讀取「年份 / 月份 / 累計月數」變數，自動繪製日期與春／夏／秋／冬季節。
 *
 * 4. 【自適應系統設定介面 (OpenSettings)】
 *    - 依 1280×720 比例隨視窗縮放（不爆框、無捲軸），支援圖片底圖＋原生 Window.png
 *      系統框線、10 格可點擊音量條（BGM/BGS/ME/SE）、顯示模式、解析度與三語切換。
 *
 * 5. 【自適應存檔／讀檔介面 (OpenSaveLoad)】
 *    - 透過 DataManager.makeSavefileInfo() 寫入年月資訊，每個存檔槽皆可預覽
 *      「第 X 年 Y 月（季節）｜累計 Z 個月」，支援點兩下直接存／讀檔。
 *
 * 6. 【防草皮閃爍與鎖定原生選單】
 *    - 可一鍵關閉地圖右鍵／ESC 原生選單與右上角 ☰ 按鈕，並隱藏底層草皮圖塊、
 *      等待圖片解碼完成再淡入場景，徹底消除讀檔閃爍。
 *
 * 7. 【三語圖片自動對應（繁體中文 / English / 日本語）】
 *    - 切換英文／日文時會自動尋找 `<檔名>_en` 或 `<檔名>_ja`（PNG 優先、SVG 備援），
 *      事件裡的「顯示圖片」無需重複製作。
 *
 * ----------------------------------------------------------------------------
 * MIT License
 * Copyright (c) 2026 eggeggegg02
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * ============================================================================
 *
 * @param --- 標題畫面圖片設定 ---
 * @default
 *
 * @param titleLogoImage
 * @text 標題 Logo 圖片
 * @parent --- 標題畫面圖片設定 ---
 * @desc 位於 img/pictures/ 的檔名（不含副檔名），留空則不顯示
 * @default UI_Title_Logo
 *
 * @param titleLogoX
 * @text 標題 Logo X 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @desc 填 0 代表自動水平置中
 * @default 0
 *
 * @param titleLogoY
 * @text 標題 Logo Y 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @default 175
 *
 * @param startBtnImage
 * @text 「開始遊戲」按鈕圖片
 * @parent --- 標題畫面圖片設定 ---
 * @default UI_Title_Start
 *
 * @param startBtnX
 * @text 「開始遊戲」X 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @desc 填 0 代表自動水平置中
 * @default 0
 *
 * @param startBtnY
 * @text 「開始遊戲」Y 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @default 395
 *
 * @param continueBtnImage
 * @text 「繼續遊戲」按鈕圖片
 * @parent --- 標題畫面圖片設定 ---
 * @default UI_Title_Continue
 *
 * @param continueBtnX
 * @text 「繼續遊戲」X 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @desc 填 0 代表自動水平置中
 * @default 0
 *
 * @param continueBtnY
 * @text 「繼續遊戲」Y 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @default 485
 *
 * @param optionsBtnImage
 * @text 「系統設定」按鈕圖片
 * @parent --- 標題畫面圖片設定 ---
 * @default UI_Title_Options
 *
 * @param optionsBtnX
 * @text 「系統設定」X 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @desc 填 0 代表自動水平置中
 * @default 0
 *
 * @param optionsBtnY
 * @text 「系統設定」Y 座標
 * @parent --- 標題畫面圖片設定 ---
 * @type number
 * @default 575
 *
 * @param --- 彈出視窗外觀（設定／存讀檔共用） ---
 * @default
 *
 * @param settingsBgImage
 * @text 彈出視窗底圖圖片
 * @parent --- 彈出視窗外觀（設定／存讀檔共用） ---
 * @desc 位於 img/pictures/ 的檔名（不含副檔名），支援同名 .png 自動覆蓋
 * @default UI_Settings_Bg
 *
 * @param settingsUseSystemFrame
 * @text 使用原生系統框線 (Window.png)
 * @parent --- 彈出視窗外觀（設定／存讀檔共用） ---
 * @type boolean
 * @on 使用原生框線
 * @off 僅顯示底圖
 * @desc 是否將 img/system/Window.png 的原生 9-slice 框線套用在彈出視窗外框
 * @default true
 *
 * @param disableNativeMenu
 * @text 鎖定原生右鍵選單與右上角按鈕
 * @parent --- 彈出視窗外觀（設定／存讀檔共用） ---
 * @type boolean
 * @on 鎖定原生選單
 * @off 允許原生選單
 * @desc 關閉地圖右鍵／ESC 呼叫 MZ 原生選單，並隱藏右上角原生 ☰ 選單按鈕
 * @default true
 *
 * @param hideMapTilemap
 * @text 隱藏底層地圖圖塊（防止讀檔閃現草皮）
 * @parent --- 彈出視窗外觀（設定／存讀檔共用） ---
 * @type boolean
 * @on 隱藏底層圖塊
 * @off 顯示底層地圖
 * @desc 純圖片 UI 場景下隱藏原生草皮圖塊並鋪上深色底板，避免切換場景或讀檔瞬間閃爍
 * @default true
 *
 * @param --- 年月顯示變數設定 ---
 * @default
 *
 * @param yearVarId
 * @text 年份變數編號
 * @parent --- 年月顯示變數設定 ---
 * @type variable
 * @desc 存放目前年份的變數編號（預設：變數 1）
 * @default 1
 *
 * @param monthVarId
 * @text 月份變數編號
 * @parent --- 年月顯示變數設定 ---
 * @type variable
 * @desc 存放目前月份 (1~12) 的變數編號（預設：變數 2）
 * @default 2
 *
 * @param totalMonthVarId
 * @text 累計經過月數變數編號
 * @parent --- 年月顯示變數設定 ---
 * @type variable
 * @desc 存放累計經過月數的變數編號（預設：變數 3）
 * @default 3
 *
 * @command BindPicture
 * @text 綁定圖片點擊事件
 * @desc 讓指定編號的圖片變成可點擊按鈕，點擊後觸發指定的公共事件
 *
 * @arg pictureId
 * @text 圖片編號
 * @type number
 * @min 1
 * @max 100
 * @default 20
 *
 * @arg commonEventId
 * @text 觸發的公共事件
 * @type common_event
 * @default 2
 *
 * @command ClearPictureBind
 * @text 解除圖片點擊綁定
 * @desc 取消指定圖片編號的點擊功能
 *
 * @arg pictureId
 * @text 圖片編號
 * @type number
 * @min 1
 * @max 100
 * @default 20
 *
 * @command DrawDateText
 * @text 更新動態年月文字圖片
 * @desc 在指定圖片編號上繪製日期與累計月數
 *
 * @arg pictureId
 * @text 文字圖層圖片編號
 * @type number
 * @min 1
 * @max 100
 * @default 11
 *
 * @arg x
 * @text 顯示 X 座標
 * @type number
 * @default 106
 *
 * @arg y
 * @text 顯示 Y 座標
 * @type number
 * @default 34
 *
 * @command OpenSettings
 * @text 開啟自訂系統設定介面
 * @desc 開啟自適應系統設定視窗（含音量條、解析度、視窗模式與中/英/日語言切換）
 *
 * @command OpenSaveLoad
 * @text 開啟自訂存檔／讀檔介面
 * @desc 開啟可預覽年月的自訂存讀檔視窗（支援 Slot 0~19）
 *
 * @arg mode
 * @text 預設分頁模式
 * @type select
 * @option 儲存進度
 * @value save
 * @option 讀取進度
 * @value load
 * @default save
 */

/*:en
 * @target MZ
 * @plugindesc [Tutorial] Picture-Click UI Core (Title Buttons, Map Clicks, Calendar, Settings, Save/Load & 3 Languages)
 * @author eggeggegg02
 *
 * @help
 * ============================================================================
 * [RPG Maker MZ Custom Picture UI Tutorial Plugin]
 * Author: eggeggegg02
 * License: MIT License (Free for commercial & non-commercial use/modification)
 * ============================================================================
 * A single-plugin tutorial demonstrating how to build a clean, beginner-friendly
 * custom picture UI in RPG Maker MZ without heavy external plugin stacks:
 *
 * 1. [Picture-Button Title Screen (No Skip-Title Plugin Needed)]
 *    - Keeps native Scene_Title, hides the default text box, and places clickable
 *      image buttons (New Game / Continue / Settings). Set X = 0 to auto-center.
 *
 * 2. [Clickable Map Pictures (Works with Native "Show Picture")]
 *    - Place buttons with native Show Picture, then call `BindPicture` to link
 *      a Picture ID to a Common Event. Bindings persist automatically on Save/Load.
 *
 * 3. [Dynamic Date & Season Text Layer (DrawDateText)]
 *    - Reads Year / Month / Elapsed Months variables and renders localized date
 *      and season text onto a picture layer.
 *
 * 4. [Responsive Settings Modal (OpenSettings)]
 *    - Scales proportionally with the game canvas (no clipping or scrollbars).
 *    - Combines a custom background image (`UI_Settings_Bg`) with MZ's native
 *      `Window.png` 9-slice frame, clickable 10-bar volume meters (BGM/BGS/ME/SE),
 *      Display Mode, Window Resolution, and 3-Language Switching (ZH / EN / JA).
 *
 * 5. [Responsive Save / Load Modal (OpenSaveLoad)]
 *    - Stores Year/Month/Elapsed Months in `DataManager.makeSavefileInfo()` for
 *      instant slot previews, supporting both confirm button and double-click.
 *
 * 6. [Anti-Grass-Flash & Native Menu Lock]
 *    - Hides the underlying map tilemap behind a matching dark backdrop and waits
 *      in `Scene_Map.prototype.isReady()` until all pictures finish decoding.
 *    - Locks right-click/ESC native menu and hides the top-right ☰ Touch UI button.
 *
 * 7. [Automatic 3-Language Image Lookup (ZH / EN / JA)]
 *    - Automatically loads `<name>_en` or `<name>_ja` (.png first, .svg fallback)
 *      when switching languages, without changing any Show Picture event commands.
 *
 * ----------------------------------------------------------------------------
 * MIT License — Copyright (c) 2026 eggeggegg02
 * Free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of this software under the terms of the MIT License.
 * ============================================================================
 *
 * @param --- Title Screen Pictures ---
 * @default
 *
 * @param titleLogoImage
 * @text Title Logo Image
 * @parent --- Title Screen Pictures ---
 * @desc Filename in img/pictures/ (without extension). Leave blank to hide.
 * @default UI_Title_Logo
 *
 * @param titleLogoX
 * @text Title Logo X
 * @parent --- Title Screen Pictures ---
 * @type number
 * @desc 0 = auto-center horizontally
 * @default 0
 *
 * @param titleLogoY
 * @text Title Logo Y
 * @parent --- Title Screen Pictures ---
 * @type number
 * @default 175
 *
 * @param startBtnImage
 * @text New Game Button Image
 * @parent --- Title Screen Pictures ---
 * @default UI_Title_Start
 *
 * @param startBtnX
 * @text New Game Button X
 * @parent --- Title Screen Pictures ---
 * @type number
 * @desc 0 = auto-center horizontally
 * @default 0
 *
 * @param startBtnY
 * @text New Game Button Y
 * @parent --- Title Screen Pictures ---
 * @type number
 * @default 395
 *
 * @param continueBtnImage
 * @text Continue Button Image
 * @parent --- Title Screen Pictures ---
 * @default UI_Title_Continue
 *
 * @param continueBtnX
 * @text Continue Button X
 * @parent --- Title Screen Pictures ---
 * @type number
 * @desc 0 = auto-center horizontally
 * @default 0
 *
 * @param continueBtnY
 * @text Continue Button Y
 * @parent --- Title Screen Pictures ---
 * @type number
 * @default 485
 *
 * @param optionsBtnImage
 * @text Settings Button Image
 * @parent --- Title Screen Pictures ---
 * @default UI_Title_Options
 *
 * @param optionsBtnX
 * @text Settings Button X
 * @parent --- Title Screen Pictures ---
 * @type number
 * @desc 0 = auto-center horizontally
 * @default 0
 *
 * @param optionsBtnY
 * @text Settings Button Y
 * @parent --- Title Screen Pictures ---
 * @type number
 * @default 575
 *
 * @param --- Modal Appearance & Map Guards ---
 * @default
 *
 * @param settingsBgImage
 * @text Modal Background Image
 * @parent --- Modal Appearance & Map Guards ---
 * @desc Filename in img/pictures/ (supports same-name .png override)
 * @default UI_Settings_Bg
 *
 * @param settingsUseSystemFrame
 * @text Use Native System Frame (Window.png)
 * @parent --- Modal Appearance & Map Guards ---
 * @type boolean
 * @on Use Window.png Frame
 * @off Background Image Only
 * @desc Overlay MZ's native img/system/Window.png 9-slice border on modals
 * @default true
 *
 * @param disableNativeMenu
 * @text Lock Native Right-Click Menu & ☰ Button
 * @parent --- Modal Appearance & Map Guards ---
 * @type boolean
 * @on Lock Native Menu
 * @off Allow Native Menu
 * @desc Disable map right-click/ESC party menu and hide top-right Touch UI button
 * @default true
 *
 * @param hideMapTilemap
 * @text Hide Underlying Map Tilemap
 * @parent --- Modal Appearance & Map Guards ---
 * @type boolean
 * @on Hide Tilemap
 * @off Show Tilemap
 * @desc Hide grass tilemap under picture UI to prevent 1-frame flash on Load/Start
 * @default true
 *
 * @param --- Calendar Variables ---
 * @default
 *
 * @param yearVarId
 * @text Year Variable ID
 * @parent --- Calendar Variables ---
 * @type variable
 * @default 1
 *
 * @param monthVarId
 * @text Month Variable ID
 * @parent --- Calendar Variables ---
 * @type variable
 * @default 2
 *
 * @param totalMonthVarId
 * @text Elapsed Months Variable ID
 * @parent --- Calendar Variables ---
 * @type variable
 * @default 3
 *
 * @command BindPicture
 * @text Bind Picture Click Event
 * @desc Turn a Picture ID into a clickable button that triggers a Common Event
 *
 * @arg pictureId
 * @text Picture ID
 * @type number
 * @min 1
 * @max 100
 * @default 20
 *
 * @arg commonEventId
 * @text Common Event
 * @type common_event
 * @default 2
 *
 * @command ClearPictureBind
 * @text Clear Picture Click Binding
 * @desc Remove click behavior from a Picture ID
 *
 * @arg pictureId
 * @text Picture ID
 * @type number
 * @min 1
 * @max 100
 * @default 20
 *
 * @command DrawDateText
 * @text Refresh Dynamic Date Picture
 * @desc Draw localized Year/Month/Season and Elapsed Months onto a Picture ID
 *
 * @arg pictureId
 * @text Picture ID
 * @type number
 * @min 1
 * @max 100
 * @default 11
 *
 * @arg x
 * @text X Coordinate
 * @type number
 * @default 106
 *
 * @arg y
 * @text Y Coordinate
 * @type number
 * @default 34
 *
 * @command OpenSettings
 * @text Open Custom Settings Modal
 * @desc Open responsive Settings UI (10-bar volume, display mode, resolution & language)
 *
 * @command OpenSaveLoad
 * @text Open Custom Save/Load Modal
 * @desc Open responsive Save/Load UI with Year/Month slot previews (Slot 0–19)
 *
 * @arg mode
 * @text Default Tab
 * @type select
 * @option Save
 * @value save
 * @option Load
 * @value load
 * @default save
 */

/*:ja
 * @target MZ
 * @plugindesc [チュートリアル] 画像クリックUIコア（タイトル画像ボタン＋マップ操作＋年月進行＋設定/セーブ＋3言語切替）
 * @author eggeggegg02
 *
 * @help
 * ============================================================================
 * 【RPGツクールMZ 自作ピクチャUI チュートリアルプラグイン】
 * 作者：eggeggegg02
 * ライセンス：MIT License（商用・非商用問わず利用・改変・再配布可能）
 * ============================================================================
 * 外部プラグインに頼らず、この 1 本だけで自作画像ボタンUIと基本システムを
 * 学べるチュートリアル用プラグインです：
 *
 * 1. 【タイトル画面の画像ボタン化（タイトルスキップ不使用）】
 *    - 標準の Scene_Title を維持したまま文字コマンド枠を非表示にし、画像ボタンを
 *      配置します。X 座標に 0 を指定すると自動で水平中央揃えになります。
 *
 * 2. 【マップ画面のピクチャクリック連携（標準「ピクチャの表示」対応）】
 *    - 標準の「ピクチャの表示」でボタンを配置し、`BindPicture` でコモンイベントを
 *      紐づけます。設定は $gameScreen に保存され、セーブ＆ロード後も復元されます。
 *
 * 3. 【動的年月テキストレイヤー (DrawDateText)】
 *    - 年／月／累計月数の変数を読み込み、現在の言語に合わせて年月と季節を描画します。
 *
 * 4. 【自動スケーリング対応システム設定 (OpenSettings)】
 *    - ウィンドウ伸縮に追従して等倍スケーリング（枠崩れ・スクロールバーなし）。
 *    - 背景画像（UI_Settings_Bg）＋標準 Window.png 枠線、10段階クリック式音量バー、
 *      表示モード、ウィンドウ解像度、3言語切替（繁體中文 / English / 日本語）を搭載。
 *
 * 5. 【年月プレビュー付きセーブ／ロード画面 (OpenSaveLoad)】
 *    - DataManager.makeSavefileInfo() に年月を記録し、各スロットで
 *      「X年目 Y月（季節）｜累計 Z ヶ月」を即座にプレビュー。ダブルクリック保存対応。
 *
 * 6. 【草原一瞬チラつき防止＆標準メニューのロック】
 *    - 下層タイルマップを非表示にして濃紺背景を敷き、Scene_Map.prototype.isReady()
 *      で全ピクチャの読み込み完了を待ってからフェードインさせることでチラつきを防止。
 *    - 右クリック／ESC メニューと右上 ☰ ボタンもワンクリックでロック可能です。
 *
 * 7. 【3言語ピクチャ自動差し替え（繁體中文 / English / 日本語）】
 *    - 言語切替時に `<ファイル名>_ja` や `<ファイル名>_en`（.png 優先、.svg 補完）を
 *      自動検索するため、イベント側のファイル名を変更せずに一括多言語化できます。
 *
 * ----------------------------------------------------------------------------
 * MIT License — Copyright (c) 2026 eggeggegg02
 * 本プラグインは MIT ライセンスのもとで公開されています。
 * ============================================================================
 *
 * @param --- タイトル画面画像設定 ---
 * @default
 *
 * @param titleLogoImage
 * @text タイトルロゴ画像
 * @parent --- タイトル画面画像設定 ---
 * @desc img/pictures/ 内のファイル名（拡張子不要）。空欄で非表示。
 * @default UI_Title_Logo
 *
 * @param titleLogoX
 * @text タイトルロゴ X 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @desc 0 で自動中央揃え
 * @default 0
 *
 * @param titleLogoY
 * @text タイトルロゴ Y 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @default 175
 *
 * @param startBtnImage
 * @text 「はじめから」ボタン画像
 * @parent --- タイトル画面画像設定 ---
 * @default UI_Title_Start
 *
 * @param startBtnX
 * @text 「はじめから」X 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @desc 0 で自動中央揃え
 * @default 0
 *
 * @param startBtnY
 * @text 「はじめから」Y 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @default 395
 *
 * @param continueBtnImage
 * @text 「つづきから」ボタン画像
 * @parent --- タイトル画面画像設定 ---
 * @default UI_Title_Continue
 *
 * @param continueBtnX
 * @text 「つづきから」X 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @desc 0 で自動中央揃え
 * @default 0
 *
 * @param continueBtnY
 * @text 「つづきから」Y 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @default 485
 *
 * @param optionsBtnImage
 * @text 「システム設定」ボタン画像
 * @parent --- タイトル画面画像設定 ---
 * @default UI_Title_Options
 *
 * @param optionsBtnX
 * @text 「システム設定」X 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @desc 0 で自動中央揃え
 * @default 0
 *
 * @param optionsBtnY
 * @text 「システム設定」Y 座標
 * @parent --- タイトル画面画像設定 ---
 * @type number
 * @default 575
 *
 * @param --- ウィンドウ外観・マップ制御 ---
 * @default
 *
 * @param settingsBgImage
 * @text モーダル背景画像
 * @parent --- ウィンドウ外観・マップ制御 ---
 * @desc img/pictures/ 内のファイル名（同名 .png があれば優先）
 * @default UI_Settings_Bg
 *
 * @param settingsUseSystemFrame
 * @text 標準システム枠線を使用 (Window.png)
 * @parent --- ウィンドウ外観・マップ制御 ---
 * @type boolean
 * @on 標準枠線を使用
 * @off 背景画像のみ
 * @desc img/system/Window.png の 9-slice 枠線をモーダル外枠に適用
 * @default true
 *
 * @param disableNativeMenu
 * @text 標準右クリックメニュー＆右上ボタンをロック
 * @parent --- ウィンドウ外観・マップ制御 ---
 * @type boolean
 * @on ロックする
 * @off 許可する
 * @desc マップ上の右クリック／ESC メニューと右上 ☰ タッチボタンを無効化
 * @default true
 *
 * @param hideMapTilemap
 * @text 下層マップタイルを非表示（チラつき防止）
 * @parent --- ウィンドウ外観・マップ制御 ---
 * @type boolean
 * @on 非表示にする
 * @off 表示する
 * @desc ロード／開始時に下の草原タイルが一瞬見える現象を防止します
 * @default true
 *
 * @param --- 年月変数設定 ---
 * @default
 *
 * @param yearVarId
 * @text 年の変数番号
 * @parent --- 年月変数設定 ---
 * @type variable
 * @default 1
 *
 * @param monthVarId
 * @text 月の変数番号
 * @parent --- 年月変数設定 ---
 * @type variable
 * @default 2
 *
 * @param totalMonthVarId
 * @text 累計経過月数の変数番号
 * @parent --- 年月変数設定 ---
 * @type variable
 * @default 3
 *
 * @command BindPicture
 * @text ピクチャクリックを紐づけ
 * @desc 指定番号のピクチャをクリック可能にし、コモンイベントを実行します
 *
 * @arg pictureId
 * @text ピクチャ番号
 * @type number
 * @min 1
 * @max 100
 * @default 20
 *
 * @arg commonEventId
 * @text コモンイベント
 * @type common_event
 * @default 2
 *
 * @command ClearPictureBind
 * @text ピクチャクリック紐づけ解除
 * @desc 指定番号のピクチャのクリック判定を解除します
 *
 * @arg pictureId
 * @text ピクチャ番号
 * @type number
 * @min 1
 * @max 100
 * @default 20
 *
 * @command DrawDateText
 * @text 年月テキストピクチャを更新
 * @desc 指定ピクチャ番号に年月・季節・累計月数を描画します
 *
 * @arg pictureId
 * @text ピクチャ番号
 * @type number
 * @min 1
 * @max 100
 * @default 11
 *
 * @arg x
 * @text X 座標
 * @type number
 * @default 106
 *
 * @arg y
 * @text Y 座標
 * @type number
 * @default 34
 *
 * @command OpenSettings
 * @text カスタム設定画面を開く
 * @desc 自動スケーリング対応の設定画面（音量バー・解像度・言語切替）を開きます
 *
 * @command OpenSaveLoad
 * @text カスタムセーブ／ロード画面を開く
 * @desc 年月プレビュー付きセーブ／ロード画面（Slot 0〜19）を開きます
 *
 * @arg mode
 * @text 初期タブ
 * @type select
 * @option セーブ
 * @value save
 * @option ロード
 * @value load
 * @default save
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "UI_Tutorial_Core";
    const params = PluginManager.parameters(PLUGIN_NAME);

    // =========================================================================
    // 【教學區 1】讀取插件參數與多語系字典（繁體中文 / English / 日本語）
    // =========================================================================
    const CFG = {
        titleLogoImage: String(params.titleLogoImage || "UI_Title_Logo"),
        titleLogoX: Number(params.titleLogoX || 0),
        titleLogoY: Number(params.titleLogoY || 175),

        startBtnImage: String(params.startBtnImage || "UI_Title_Start"),
        startBtnX: Number(params.startBtnX || 0),
        startBtnY: Number(params.startBtnY || 395),

        continueBtnImage: String(params.continueBtnImage || "UI_Title_Continue"),
        continueBtnX: Number(params.continueBtnX || 0),
        continueBtnY: Number(params.continueBtnY || 485),

        optionsBtnImage: String(params.optionsBtnImage || "UI_Title_Options"),
        optionsBtnX: Number(params.optionsBtnX || 0),
        optionsBtnY: Number(params.optionsBtnY || 575),

        settingsBgImage: String(params.settingsBgImage || "UI_Settings_Bg"),
        settingsUseSystemFrame: String(params.settingsUseSystemFrame || "true") !== "false",
        disableNativeMenu: String(params.disableNativeMenu || "true") !== "false",
        hideMapTilemap: String(params.hideMapTilemap || "true") !== "false",

        yearVarId: Number(params.yearVarId || 1),
        monthVarId: Number(params.monthVarId || 2),
        totalMonthVarId: Number(params.totalMonthVarId || 3)
    };

    const RESOLUTION_PRESETS = [
        { width: 800, height: 450, tag: { zh: "800 × 450 (精巧)", en: "800 × 450 (Compact)", ja: "800 × 450 (コンパクト)" } },
        { width: 1280, height: 720, tag: { zh: "1280 × 720 (HD)", en: "1280 × 720 (HD)", ja: "1280 × 720 (HD)" } },
        { width: 1600, height: 900, tag: { zh: "1600 × 900 (HD+)", en: "1600 × 900 (HD+)", ja: "1600 × 900 (HD+)" } },
        { width: 1920, height: 1080, tag: { zh: "1920 × 1080 (FHD)", en: "1920 × 1080 (FHD)", ja: "1920 × 1080 (FHD)" } }
    ];

    const I18N = {
        zh: {
            windowTitle: "自製圖片 UI 教學範例",
            settingsTitle: "系統設定",
            saveAndClose: "儲存並關閉 ESC",
            applyReturn: "套用並返回",
            bgmLabel: "背景音樂音量 (BGM)",
            bgsLabel: "環境音效音量 (BGS)",
            meLabel: "演出短樂音量 (ME)",
            seLabel: "介面音效音量 (SE)",
            displayMode: "畫面顯示模式",
            fsOn: "全螢幕（點此切回視窗）",
            fsOff: "視窗模式（點此切全螢幕）",
            resolution: "視窗解析度",
            language: "介面語言 (Language)",
            settingsFooter: "所有設定變更均會即時寫入 RPG Maker MZ 原生設定檔（可直接點擊音量格調整）。",
            saveLoadTitle: "存檔／讀檔管理",
            loadOnlyTitle: "讀取存檔",
            closeEsc: "關閉 ESC",
            tabSave: "儲存進度",
            tabLoad: "讀取進度",
            slotAuto: "Slot 00（自動存檔）",
            badgeSaved: "已存檔",
            badgeEmpty: "空白",
            emptySlot: "（空存檔槽）",
            subAutoOnly: "自動存檔專用槽",
            subClickSelect: "點擊選取此槽位",
            subSavedFallback: "已保存進度",
            playtimePrefix: "遊玩時間 ",
            hintSave: "選擇 Slot 01～19 後按右側按鈕或連點兩下即可儲存（自動記錄目前年／月）",
            hintLoad: "選擇任一已存檔槽位後按右側按鈕或連點兩下即可讀取進度",
            btnSaveExec: "確認儲存至此槽位",
            btnLoadExec: "確認讀取此存檔",
            msgSaved: (slot) => "已成功儲存至 Slot " + slot + "！",
            msgSaveFail: "存檔失敗，請再試一次。",
            msgEmptyWarn: "這個槽位目前是空的，請選擇已存檔的槽位。",
            msgLoadFail: "讀取存檔失敗。",
            seasons: { spring: "春", summer: "夏", autumn: "秋", winter: "冬" },
            dateMain: (y, m) => "第 " + y + " 年 " + m + " 月",
            dateSeason: (s) => "（" + s + "）",
            dateTotal: (t) => "累計經過：" + t + " 個月",
            slotDate: (y, m, s, c, t) => `第 ${y} 年 ${m} 月 <span style="color:${c};">（${s}）</span>｜累計 ${t} 個月`,
            fontFace: "Microsoft JhengHei, PingFang TC, sans-serif"
        },
        en: {
            windowTitle: "Custom Picture UI Tutorial",
            settingsTitle: "Settings",
            saveAndClose: "Save & Close ESC",
            applyReturn: "Apply & Back",
            bgmLabel: "BGM Volume",
            bgsLabel: "BGS Volume",
            meLabel: "ME Volume",
            seLabel: "SE Volume",
            displayMode: "Display Mode",
            fsOn: "Fullscreen (Switch to Window)",
            fsOff: "Windowed (Switch to Fullscreen)",
            resolution: "Window Resolution",
            language: "Language / 語言",
            settingsFooter: "All changes save automatically to RPG Maker MZ config. Click volume bars to adjust.",
            saveLoadTitle: "Save / Load",
            loadOnlyTitle: "Load Game",
            closeEsc: "Close ESC",
            tabSave: "Save",
            tabLoad: "Load",
            slotAuto: "Slot 00 (Autosave)",
            badgeSaved: "Saved",
            badgeEmpty: "Empty",
            emptySlot: "(Empty Slot)",
            subAutoOnly: "Autosave slot only",
            subClickSelect: "Click to select this slot",
            subSavedFallback: "Saved progress",
            playtimePrefix: "Playtime ",
            hintSave: "Select Slot 01–19 and click confirm or double-click to save with Year/Month preview.",
            hintLoad: "Select any saved slot and click confirm or double-click to load.",
            btnSaveExec: "Save to Slot",
            btnLoadExec: "Load Selected Slot",
            msgSaved: (slot) => "Successfully saved to Slot " + slot + "!",
            msgSaveFail: "Save failed. Please try again.",
            msgEmptyWarn: "This slot is empty. Please choose a saved slot.",
            msgLoadFail: "Failed to load save data.",
            seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
            dateMain: (y, m) => "Year " + y + ", M" + m,
            dateSeason: (s) => "(" + s + ")",
            dateTotal: (t) => "Elapsed: " + t + (t === 1 ? " month" : " months"),
            slotDate: (y, m, s, c, t) => `Year ${y}, Month ${m} <span style="color:${c};">(${s})</span> | Total ${t} mo`,
            fontFace: "Segoe UI, Noto Sans, sans-serif"
        },
        ja: {
            windowTitle: "自作ピクチャUI チュートリアル",
            settingsTitle: "システム設定",
            saveAndClose: "保存して閉じる ESC",
            applyReturn: "適用して戻る",
            bgmLabel: "BGM 音量",
            bgsLabel: "BGS 音量",
            meLabel: "ME 音量",
            seLabel: "SE 音量",
            displayMode: "画面表示モード",
            fsOn: "フルスクリーン（ウィンドウへ）",
            fsOff: "ウィンドウ（フルスクリーンへ）",
            resolution: "ウィンドウ解像度",
            language: "表示言語 (Language)",
            settingsFooter: "変更内容は自動で設定ファイルに保存されます（音量バーをクリックして調整可能）。",
            saveLoadTitle: "セーブ／ロード管理",
            loadOnlyTitle: "ロード",
            closeEsc: "閉じる ESC",
            tabSave: "セーブ",
            tabLoad: "ロード",
            slotAuto: "Slot 00（オートセーブ）",
            badgeSaved: "保存済",
            badgeEmpty: "空き",
            emptySlot: "（空きスロット）",
            subAutoOnly: "オートセーブ専用",
            subClickSelect: "クリックして選択",
            subSavedFallback: "保存済みデータ",
            playtimePrefix: "プレイ時間 ",
            hintSave: "Slot 01〜19 を選んで右のボタンまたはダブルクリックで保存（年月を自動記録）",
            hintLoad: "保存済みスロットを選んで右のボタンまたはダブルクリックでロード",
            btnSaveExec: "このスロットに保存",
            btnLoadExec: "このデータをロード",
            msgSaved: (slot) => "Slot " + slot + " に保存しました！",
            msgSaveFail: "保存に失敗しました。",
            msgEmptyWarn: "空きスロットです。保存済みデータを選んでください。",
            msgLoadFail: "データの読み込みに失敗しました。",
            seasons: { spring: "春", summer: "夏", autumn: "秋", winter: "冬" },
            dateMain: (y, m) => y + "年目 " + m + "月",
            dateSeason: (s) => "（" + s + "）",
            dateTotal: (t) => "累計経過：" + t + " ヶ月",
            slotDate: (y, m, s, c, t) => `${y}年目 ${m}月 <span style="color:${c};">（${s}）</span>｜累計 ${t} ヶ月`,
            fontFace: "Yu Gothic, Meiryo, Noto Sans JP, sans-serif"
        }
    };

    function getCurrentLang() {
        const lang = ConfigManager.uiLanguage;
        return (lang === "en" || lang === "ja") ? lang : "zh";
    }

    function T() {
        return I18N[getCurrentLang()] || I18N.zh;
    }

    function getSeasonInfo(month) {
        const seasons = T().seasons;
        if (month >= 3 && month <= 5) return { name: seasons.spring, color: "#86efac" };
        if (month >= 6 && month <= 8) return { name: seasons.summer, color: "#fde047" };
        if (month >= 9 && month <= 11) return { name: seasons.autumn, color: "#fdba74" };
        return { name: seasons.winter, color: "#93c5fd" };
    }

    function formatTimestamp(ts) {
        if (!ts) return "";
        const d = new Date(ts);
        const pad = (n) => (n < 10 ? "0" + n : String(n));
        return (
            d.getFullYear() + "/" + pad(d.getMonth() + 1) + "/" + pad(d.getDate()) +
            " " + pad(d.getHours()) + ":" + pad(d.getMinutes())
        );
    }

    // =========================================================================
    // 【教學區 2】多語圖片自動解析（PNG 優先 / SVG 備援）＋ 原生系統框線裁切
    // -------------------------------------------------------------------------
    // 規則：若目前語言為 en 或 ja，會依序尋找：
    //   1) <檔名>_en.png  2) <檔名>_en.svg  3) <檔名>.png  4) <檔名>.svg
    // 因此事件裡完全不用改檔名，切換語言時所有按鈕與背景會自動換圖！
    // =========================================================================
    const LOCALIZED_UI_SET = {
        UI_Title_Logo: true,
        UI_Title_Start: true,
        UI_Title_Continue: true,
        UI_Title_Options: true,
        UI_Bg_MainStage: true,
        UI_Btn_NextMonth: true,
        UI_Btn_Save: true,
        UI_Btn_Options: true,
        UI_Btn_Title: true
    };

    function resolvePictureUrl(filename) {
        if (!filename) return "";
        const lang = getCurrentLang();
        const candidates = [];
        if (lang !== "zh") {
            candidates.push(filename + "_" + lang);
        }
        candidates.push(filename);

        if (typeof Utils !== "undefined" && Utils.isNwjs()) {
            try {
                const fs = require("fs");
                const path = require("path");
                const baseDir = path.dirname(process.mainModule.filename);
                for (let i = 0; i < candidates.length; i++) {
                    const name = candidates[i];
                    const pngPath = path.join(baseDir, "img", "pictures", name + ".png");
                    if (fs.existsSync(pngPath)) {
                        return "img/pictures/" + Utils.encodeURI(name) + ".png";
                    }
                    const svgPath = path.join(baseDir, "img", "pictures", name + ".svg");
                    if (fs.existsSync(svgPath)) {
                        return "img/pictures/" + Utils.encodeURI(name) + ".svg";
                    }
                }
            } catch (e) {}
        }

        // 瀏覽器模式備援
        if (lang !== "zh" && LOCALIZED_UI_SET[filename]) {
            return "img/pictures/" + Utils.encodeURI(filename + "_" + lang) + ".svg";
        }
        const ext = filename.indexOf("UI_") === 0 ? ".svg" : ".png";
        return "img/pictures/" + Utils.encodeURI(filename) + ext;
    }

    const _ImageManager_loadPicture = ImageManager.loadPicture;
    ImageManager.loadPicture = function(filename) {
        if (!filename) {
            return this.loadEmptyBitmap();
        }
        const url = resolvePictureUrl(filename);
        if (url && url.slice(-4).toLowerCase() === ".svg") {
            return Bitmap.load(url);
        }
        if (url && url.indexOf("img/pictures/") === 0 && url.slice(-4).toLowerCase() === ".png") {
            const resolvedName = decodeURIComponent(url.slice("img/pictures/".length, -4));
            return _ImageManager_loadPicture.call(this, resolvedName);
        }
        return _ImageManager_loadPicture.call(this, filename);
    };

    let _cachedSystemFrameDataUrl = null;
    function loadNativeSystemFrameUrl(callback) {
        if (_cachedSystemFrameDataUrl) {
            callback(_cachedSystemFrameDataUrl);
            return;
        }
        const img = new Image();
        img.onload = function() {
            try {
                const canvas = document.createElement("canvas");
                canvas.width = 96;
                canvas.height = 96;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 96, 0, 96, 96, 0, 0, 96, 96);
                _cachedSystemFrameDataUrl = canvas.toDataURL("image/png");
                callback(_cachedSystemFrameDataUrl);
            } catch (e) {
                callback("");
            }
        };
        img.onerror = function() {
            callback("");
        };
        img.src = "img/system/Window.png";
    }

    const _DataManager_makeSavefileInfo = DataManager.makeSavefileInfo;
    DataManager.makeSavefileInfo = function() {
        const info = _DataManager_makeSavefileInfo.call(this);
        info.uiYear = $gameVariables ? Number($gameVariables.value(CFG.yearVarId)) || 1 : 1;
        info.uiMonth = $gameVariables ? Number($gameVariables.value(CFG.monthVarId)) || 1 : 1;
        info.uiTotalMonths = $gameVariables ? Number($gameVariables.value(CFG.totalMonthVarId)) || 0 : 0;
        return info;
    };

    // =========================================================================
    // 【教學區 3】系統設定資料（ConfigManager）、視窗縮放與即時切換語言
    // =========================================================================
    ConfigManager.uiResolutionIndex = 1; // 預設 1280×720
    ConfigManager.uiFullscreen = false;  // 預設視窗模式
    ConfigManager.uiLanguage = "zh";     // 預設繁體中文（zh / en / ja）

    function isAnyOverlayOpen() {
        return (
            (window.UITutorialSettings && window.UITutorialSettings.isOpen()) ||
            (window.UITutorialSaveLoad && window.UITutorialSaveLoad.isOpen())
        );
    }

    function syncAllOverlays() {
        if (window.UITutorialSettings && window.UITutorialSettings.isOpen()) {
            window.UITutorialSettings.syncLayout();
        }
        if (window.UITutorialSaveLoad && window.UITutorialSaveLoad.isOpen()) {
            window.UITutorialSaveLoad.syncLayout();
        }
    }

    function applyLanguageLive() {
        if (document) {
            document.title = T().windowTitle;
        }
        const scene = SceneManager._scene;
        if (scene && typeof scene._refreshTitleLanguage === "function") {
            scene._refreshTitleLanguage();
        }
        if (scene && scene._spriteset && scene._spriteset._pictureContainer) {
            const children = scene._spriteset._pictureContainer.children;
            for (let i = 0; i < children.length; i++) {
                const sp = children[i];
                if (sp) {
                    sp._uiDateRenderKey = null;
                    sp._uiLoadedLang = null;
                }
            }
        }
        if (window.UITutorialSettings && window.UITutorialSettings.isOpen()) {
            window.UITutorialSettings.render();
        }
        if (window.UITutorialSaveLoad && window.UITutorialSaveLoad.isOpen()) {
            window.UITutorialSaveLoad.render();
        }
    }

    function applyDisplaySettings() {
        const idx = Math.max(0, Math.min(RESOLUTION_PRESETS.length - 1, Number(ConfigManager.uiResolutionIndex) || 0));
        const preset = RESOLUTION_PRESETS[idx];

        if (typeof Utils !== "undefined" && Utils.isNwjs()) {
            try {
                const win = nw.Window.get();
                if (ConfigManager.uiFullscreen) {
                    if (!win.isFullscreen) {
                        win.enterFullscreen();
                    }
                } else {
                    if (win.isFullscreen) {
                        win.leaveFullscreen();
                    }
                    const chromeW = Math.max(0, window.outerWidth - window.innerWidth);
                    const chromeH = Math.max(0, window.outerHeight - window.innerHeight);
                    const availW = (window.screen && window.screen.availWidth) ? window.screen.availWidth : 1920;
                    const availH = (window.screen && window.screen.availHeight) ? window.screen.availHeight : 1080;
                    const finalW = Math.min(preset.width + chromeW, availW);
                    const finalH = Math.min(preset.height + chromeH, availH);
                    win.resizeTo(finalW, finalH);
                    win.setPosition("center");
                }
            } catch (e) {}
        } else {
            if (ConfigManager.uiFullscreen && !Graphics._isFullScreen()) {
                Graphics._requestFullScreen();
            } else if (!ConfigManager.uiFullscreen && Graphics._isFullScreen()) {
                Graphics._cancelFullScreen();
            }
        }

        if (Graphics && typeof Graphics._updateAllElements === "function") {
            Graphics._updateAllElements();
        }
        setTimeout(syncAllOverlays, 60);
    }

    const _ConfigManager_makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _ConfigManager_makeData.call(this);
        config.uiResolutionIndex = this.uiResolutionIndex;
        config.uiFullscreen = this.uiFullscreen;
        config.uiLanguage = getCurrentLang();
        return config;
    };

    const _ConfigManager_applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _ConfigManager_applyData.call(this, config);
        if (config.uiResolutionIndex !== undefined) {
            this.uiResolutionIndex = Math.max(
                0,
                Math.min(RESOLUTION_PRESETS.length - 1, Number(config.uiResolutionIndex))
            );
        } else {
            this.uiResolutionIndex = 1;
        }
        this.uiFullscreen = Boolean(config.uiFullscreen);
        this.uiLanguage = (config.uiLanguage === "en" || config.uiLanguage === "ja") ? config.uiLanguage : "zh";
    };

    const _Graphics_updateAllElements = Graphics._updateAllElements;
    Graphics._updateAllElements = function() {
        _Graphics_updateAllElements.call(this);
        syncAllOverlays();
    };

    let _displayAppliedOnBoot = false;
    const _Scene_Title_start_display = Scene_Title.prototype.start;
    Scene_Title.prototype.start = function() {
        _Scene_Title_start_display.call(this);
        if (document) {
            document.title = T().windowTitle;
        }
        if (!_displayAppliedOnBoot) {
            _displayAppliedOnBoot = true;
            setTimeout(applyDisplaySettings, 60);
        }
    };

    // =========================================================================
    // 【教學區 4】共用彈出視窗樣式（設定頁與存讀檔頁共用同一套縮放與框線）
    // =========================================================================
    const SHARED_STYLE_ID = "ui-tut-modal-shared-style";
    const ICON_GEM_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="12,2 21,9 12,22 3,9" fill="#38bdf8" stroke="#fbe5a2" stroke-width="2"/><polygon points="12,2 16,9 12,22 8,9" fill="#7dd3fc" fill-opacity="0.55"/></svg>';
    const ICON_SAVE_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="#1e3a5f" stroke="#fbe5a2" stroke-width="2"/><rect x="7" y="3" width="10" height="7" fill="#38bdf8" fill-opacity="0.7"/><rect x="6" y="13" width="12" height="6" rx="1" fill="#fde68a"/></svg>';
    const ICON_LEFT_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polygon points="11,3 4,8 11,13" fill="#fbe5a2"/></svg>';
    const ICON_RIGHT_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polygon points="5,3 12,8 5,13" fill="#fbe5a2"/></svg>';

    function ensureSharedModalStyles() {
        if (document.getElementById(SHARED_STYLE_ID)) return;
        const style = document.createElement("style");
        style.id = SHARED_STYLE_ID;
        style.textContent = `
            .uit-backdrop {
                position: fixed; top: 0; right: 0; bottom: 0; left: 0;
                z-index: 9700; background: rgba(7, 10, 20, 0.72);
                user-select: none;
            }
            .uit-modal {
                position: fixed; z-index: 9800;
                width: 920px; height: 616px;
                transform-origin: center center;
                display: flex; flex-direction: column;
                border-radius: 10px;
                background-color: #10192d;
                background-size: 100% 100%;
                background-repeat: no-repeat;
                box-shadow: 0 20px 56px rgba(0, 0, 0, 0.78);
                color: #f8fafc; overflow: hidden; box-sizing: border-box;
                font-family: "Microsoft JhengHei", "Yu Gothic", "Segoe UI", sans-serif;
                user-select: none;
            }
            .uit-sys-frame {
                position: absolute; top: 0; right: 0; bottom: 0; left: 0;
                pointer-events: none; z-index: 10;
                border: 18px solid transparent;
                border-image-slice: 24;
                border-image-repeat: stretch;
                box-sizing: border-box;
            }
            .uit-inner {
                position: relative; z-index: 2;
                flex: 1; height: 100%; min-height: 0;
                display: flex; flex-direction: column;
                padding: 14px 22px 14px;
                box-sizing: border-box;
            }
            .uit-header {
                flex-shrink: 0;
                display: flex; align-items: center; justify-content: space-between; gap: 12px;
                padding: 2px 8px 10px; border-bottom: 2px solid rgba(212, 168, 83, 0.55);
            }
            .uit-title {
                display: flex; align-items: center; gap: 10px;
                font-size: 25px; font-weight: 700; color: #fbe5a2;
                letter-spacing: 2px; text-shadow: 2px 2px 0 #08060a;
            }
            .uit-body {
                flex: 1; min-height: 0;
                display: flex; flex-direction: column; justify-content: space-between;
                padding: 10px 4px; gap: 7px;
            }
            .uit-row {
                display: flex; align-items: center; justify-content: space-between; gap: 12px;
                padding: 8px 16px; border: 2px solid rgba(120, 140, 185, 0.45); border-radius: 10px;
                background: rgba(10, 16, 32, 0.56);
                font-size: 17px; font-weight: 600; color: #f1f5f9;
                text-shadow: 1px 1px 0 #08060a;
            }
            .uit-ctrl { display: flex; align-items: center; gap: 10px; }
            .uit-arrow {
                width: 32px; height: 32px; cursor: pointer;
                background: #1e293b; border: 2px solid #d4a853; border-radius: 50%;
                display: inline-flex; align-items: center; justify-content: center;
                padding: 0; transition: transform 0.1s ease, filter 0.1s ease;
            }
            .uit-arrow:hover { filter: brightness(1.25); transform: scale(1.06); }
            .uit-arrow:active { transform: scale(0.95); }
            .uit-vol-bars {
                display: flex; align-items: center; gap: 5px;
                padding: 4px 6px; border-radius: 8px;
                background: rgba(6, 10, 20, 0.55);
                border: 1px solid rgba(148, 163, 184, 0.25);
            }
            .uit-bar-seg {
                width: 18px; height: 20px; border-radius: 4px;
                border: 1px solid rgba(251, 229, 162, 0.35);
                background: rgba(51, 65, 85, 0.55);
                cursor: pointer; padding: 0;
                transition: transform 0.08s ease, background 0.12s ease;
            }
            .uit-bar-seg:hover { transform: scaleY(1.12); border-color: #fde68a; }
            .uit-bar-seg.filled {
                background: linear-gradient(180deg, #fde68a 0%, #d97706 100%);
                border-color: #fffbeb;
                box-shadow: 0 0 6px rgba(251, 191, 36, 0.45);
            }
            .uit-val {
                min-width: 56px; text-align: right; color: #fbe5a2;
                font-variant-numeric: tabular-nums; font-weight: 700; font-size: 17px;
            }
            .uit-val.wide { min-width: 210px; text-align: center; font-size: 16px; }
            .uit-lang-group { display: flex; align-items: center; gap: 8px; }
            .uit-lang-btn {
                padding: 6px 16px; cursor: pointer; border-radius: 8px;
                font-family: inherit; font-size: 15px; font-weight: 700;
                color: #cbd5e1; border: 2px solid #475569;
                background: rgba(30, 41, 59, 0.78);
                text-shadow: 1px 1px 0 #08060a;
                transition: filter 0.1s ease, border-color 0.1s ease;
            }
            .uit-lang-btn:hover { filter: brightness(1.18); border-color: #d4a853; }
            .uit-lang-btn.active {
                color: #fffbeb; border-color: #fde68a;
                background: linear-gradient(180deg, #2e5fa8 0%, #1b3a6e 100%);
                box-shadow: 0 0 8px rgba(56, 189, 248, 0.35);
            }
            .uit-btn {
                padding: 7px 18px; cursor: pointer; border-radius: 8px;
                font-family: inherit; font-size: 15px; font-weight: 700; letter-spacing: 1px;
                color: #ffffff; border: 2px solid #d4a853;
                background: linear-gradient(180deg, #2e5fa8 0%, #1b3a6e 100%);
                text-shadow: 1px 1px 0 #08060a;
                transition: filter 0.1s ease, transform 0.1s ease;
            }
            .uit-btn:hover { filter: brightness(1.18); transform: translateY(-1px); }
            .uit-btn:active { transform: translateY(0); }
            .uit-btn.crimson {
                background: linear-gradient(180deg, #991b1b 0%, #5c1111 100%);
                border-color: #f87171;
            }
            .uit-btn.iron {
                background: linear-gradient(180deg, #475569 0%, #1e293b 100%);
                min-width: 260px;
            }
            .uit-btn.sm {
                padding: 5px 12px; font-size: 14px; min-width: auto;
            }
            .uit-btn.sm.active-page {
                background: linear-gradient(180deg, #2e5fa8 0%, #1b3a6e 100%);
                border-color: #fde68a;
            }
            .uit-footer {
                flex-shrink: 0;
                display: flex; align-items: center; justify-content: space-between; gap: 12px;
                padding: 10px 8px 2px; border-top: 2px solid rgba(212, 168, 83, 0.55);
                font-size: 13px; color: #cbd5e1; text-shadow: 1px 1px 0 #08060a;
            }
            /* 存讀檔分頁列與 2×5 槽位格線 */
            .uit-tabs {
                flex-shrink: 0;
                display: flex; align-items: center; gap: 8px;
                padding: 8px 6px 6px; border-bottom: 1px solid rgba(212, 168, 83, 0.35);
            }
            .uit-tab {
                padding: 6px 18px; cursor: pointer; border-radius: 8px;
                font-size: 15px; font-weight: 700; color: #94a3b8;
                background: rgba(15, 23, 42, 0.65); border: 2px solid #475569;
                text-shadow: 1px 1px 0 #08060a;
                transition: filter 0.1s ease, border-color 0.1s ease;
            }
            .uit-tab:hover { filter: brightness(1.15); color: #e2e8f0; }
            .uit-tab.active {
                color: #fbe5a2; border-color: #d4a853;
                background: linear-gradient(180deg, #2e5fa8 0%, #1b3a6e 100%);
            }
            .uit-page-ctrl {
                margin-left: auto; display: flex; align-items: center; gap: 6px;
            }
            .uit-slot-grid {
                flex: 1; min-height: 0; display: grid;
                grid-template-columns: 1fr 1fr;
                grid-template-rows: repeat(5, minmax(0, 1fr));
                gap: 6px; padding: 8px 4px;
            }
            .uit-slot {
                min-height: 0; overflow: hidden;
                display: flex; flex-direction: column; justify-content: center; gap: 2px;
                padding: 5px 12px; cursor: pointer; border-radius: 9px;
                border: 2px solid rgba(100, 116, 139, 0.55);
                background: rgba(10, 16, 32, 0.62);
                text-shadow: 1px 1px 0 #08060a;
                transition: border-color 0.1s ease, background 0.1s ease;
            }
            .uit-slot:hover { border-color: #d4a853; background: rgba(25, 38, 68, 0.75); }
            .uit-slot.selected {
                border-color: #fde68a; background: rgba(46, 95, 168, 0.45);
                box-shadow: 0 0 0 1px rgba(253, 230, 138, 0.4) inset;
            }
            .uit-slot.disabled { opacity: 0.45; cursor: not-allowed; }
            .uit-slot-head {
                display: flex; align-items: center; justify-content: space-between;
                font-size: 14px; font-weight: 700; color: #fbe5a2; line-height: 1.2;
            }
            .uit-slot-badge {
                font-size: 11px; padding: 1px 7px; border-radius: 999px;
                background: rgba(217, 119, 6, 0.35); border: 1px solid #d4a853; color: #fef3c7;
            }
            .uit-slot-badge.empty {
                background: rgba(51, 65, 85, 0.5); border-color: #64748b; color: #94a3b8;
            }
            .uit-slot-info {
                font-size: 14px; font-weight: 600; color: #f1f5f9; line-height: 1.25;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .uit-slot-sub {
                font-size: 11px; color: #94a3b8; line-height: 1.2;
                display: flex; justify-content: space-between; gap: 8px;
            }
        `;
        document.head.appendChild(style);
    }

    function applyModalScaleAndFrame(modalEl) {
        if (!modalEl) return;
        const canvas = document.getElementById("gameCanvas");
        const rect = canvas
            ? canvas.getBoundingClientRect()
            : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
        const baseW = (Graphics && Graphics.width) ? Graphics.width : 1280;
        const baseH = (Graphics && Graphics.height) ? Graphics.height : 720;
        const scale = Math.min(rect.width / baseW, rect.height / baseH);
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        modalEl.style.left = cx + "px";
        modalEl.style.top = cy + "px";
        modalEl.style.transform = "translate(-50%, -50%) scale(" + scale + ")";
    }

    function mountSystemFrame(modalEl) {
        const frameEl = modalEl.querySelector(".uit-sys-frame");
        if (!frameEl) return;
        if (CFG.settingsUseSystemFrame) {
            loadNativeSystemFrameUrl((dataUrl) => {
                if (frameEl && dataUrl) {
                    frameEl.style.borderImageSource = 'url("' + dataUrl + '")';
                }
            });
        } else {
            frameEl.style.display = "none";
        }
    }

    // =========================================================================
    // 【教學區 5】自適應系統設定介面（音量 10 格條＋顯示模式＋解析度＋三語切換）
    // =========================================================================
    class UITutorialSettings {
        static isOpen() {
            return Boolean(this._modalEl);
        }

        static open() {
            if (window.UITutorialSaveLoad && window.UITutorialSaveLoad.isOpen()) {
                window.UITutorialSaveLoad.close(true);
            }
            if (this._modalEl) {
                this.render();
                this.syncLayout();
                return;
            }
            ensureSharedModalStyles();

            const backdrop = document.createElement("div");
            backdrop.className = "uit-backdrop";
            backdrop.onclick = (e) => {
                if (e.target === backdrop) this.close();
            };

            const modal = document.createElement("div");
            modal.className = "uit-modal";
            const bgUrl = resolvePictureUrl(CFG.settingsBgImage);
            if (bgUrl) {
                modal.style.backgroundImage = 'url("' + bgUrl + '")';
            }

            document.body.appendChild(backdrop);
            document.body.appendChild(modal);
            this._backdropEl = backdrop;
            this._modalEl = modal;

            this._keyHandler = (e) => {
                if (e.key === "Escape") {
                    e.preventDefault();
                    e.stopPropagation();
                    this.close();
                }
            };
            this._resizeHandler = () => this.syncLayout();
            window.addEventListener("keydown", this._keyHandler, true);
            window.addEventListener("resize", this._resizeHandler);

            this.render();
            this.syncLayout();
        }

        static syncLayout() {
            applyModalScaleAndFrame(this._modalEl);
        }

        static render() {
            if (!this._modalEl) return;
            const t = T();
            const lang = getCurrentLang();
            const cm = window.ConfigManager || {
                bgmVolume: 100, bgsVolume: 100, meVolume: 100, seVolume: 100,
                uiFullscreen: false, uiResolutionIndex: 1, uiLanguage: "zh"
            };

            const volDefs = [
                { key: "bgmVolume", label: t.bgmLabel },
                { key: "bgsVolume", label: t.bgsLabel },
                { key: "meVolume",  label: t.meLabel },
                { key: "seVolume",  label: t.seLabel }
            ];

            const volRows = volDefs.map((r) => {
                const val = Math.max(0, Math.min(100, Number(cm[r.key]) || 0));
                const filledCount = Math.round(val / 10);
                let barsHtml = "";
                for (let step = 1; step <= 10; step++) {
                    const cls = step <= filledCount ? "uit-bar-seg filled" : "uit-bar-seg";
                    barsHtml += `<button class="${cls}" data-vol-set="${r.key}" data-val="${step * 10}" title="${step * 10}%"></button>`;
                }
                return `
                    <div class="uit-row">
                        <span>${r.label}</span>
                        <div class="uit-ctrl">
                            <button class="uit-arrow" data-vol="${r.key}" data-delta="-10">${ICON_LEFT_SVG}</button>
                            <div class="uit-vol-bars">${barsHtml}</div>
                            <button class="uit-arrow" data-vol="${r.key}" data-delta="10">${ICON_RIGHT_SVG}</button>
                            <span class="uit-val">${val}%</span>
                        </div>
                    </div>
                `;
            }).join("");

            const resIdx = Math.max(0, Math.min(RESOLUTION_PRESETS.length - 1, Number(cm.uiResolutionIndex) || 0));
            const resLabel = RESOLUTION_PRESETS[resIdx].tag[lang] || RESOLUTION_PRESETS[resIdx].tag.zh;
            const fsText = cm.uiFullscreen ? t.fsOn : t.fsOff;

            this._modalEl.innerHTML = `
                <div class="uit-sys-frame"></div>
                <div class="uit-inner">
                    <div class="uit-header">
                        <div class="uit-title">${ICON_GEM_SVG}<span>${t.settingsTitle}</span></div>
                        <button class="uit-btn crimson" id="uit-set-close">${t.saveAndClose}</button>
                    </div>
                    <div class="uit-body">
                        ${volRows}
                        <div class="uit-row">
                            <span>${t.displayMode}</span>
                            <button class="uit-btn iron" id="uit-set-fs">${fsText}</button>
                        </div>
                        <div class="uit-row">
                            <span>${t.resolution}</span>
                            <div class="uit-ctrl">
                                <button class="uit-arrow" id="uit-res-prev">${ICON_LEFT_SVG}</button>
                                <span class="uit-val wide">${resLabel}</span>
                                <button class="uit-arrow" id="uit-res-next">${ICON_RIGHT_SVG}</button>
                            </div>
                        </div>
                        <div class="uit-row">
                            <span>${t.language}</span>
                            <div class="uit-lang-group">
                                <button class="uit-lang-btn${lang === "zh" ? " active" : ""}" data-lang="zh">繁體中文</button>
                                <button class="uit-lang-btn${lang === "en" ? " active" : ""}" data-lang="en">English</button>
                                <button class="uit-lang-btn${lang === "ja" ? " active" : ""}" data-lang="ja">日本語</button>
                            </div>
                        </div>
                    </div>
                    <div class="uit-footer">
                        <span>${t.settingsFooter}</span>
                        <button class="uit-btn" id="uit-set-ok">${t.applyReturn}</button>
                    </div>
                </div>
            `;

            mountSystemFrame(this._modalEl);

            const finish = () => this.close();
            this._modalEl.querySelector("#uit-set-close").onclick = finish;
            this._modalEl.querySelector("#uit-set-ok").onclick = finish;

            const arrowBtns = this._modalEl.querySelectorAll(".uit-arrow[data-vol]");
            for (let i = 0; i < arrowBtns.length; i++) {
                const btn = arrowBtns[i];
                btn.onclick = () => {
                    const key = btn.getAttribute("data-vol");
                    const delta = Number(btn.getAttribute("data-delta"));
                    ConfigManager[key] = Math.max(0, Math.min(100, (ConfigManager[key] || 0) + delta));
                    ConfigManager.save();
                    SoundManager.playCursor();
                    this.render();
                };
            }

            const segBtns = this._modalEl.querySelectorAll(".uit-bar-seg[data-vol-set]");
            for (let i = 0; i < segBtns.length; i++) {
                const seg = segBtns[i];
                seg.onclick = () => {
                    const key = seg.getAttribute("data-vol-set");
                    const targetVal = Number(seg.getAttribute("data-val"));
                    const curVal = Number(ConfigManager[key]) || 0;
                    ConfigManager[key] = (targetVal === 10 && curVal === 10) ? 0 : targetVal;
                    ConfigManager.save();
                    SoundManager.playCursor();
                    this.render();
                };
            }

            this._modalEl.querySelector("#uit-set-fs").onclick = () => {
                ConfigManager.uiFullscreen = !ConfigManager.uiFullscreen;
                ConfigManager.save();
                SoundManager.playOk();
                applyDisplaySettings();
                this.render();
            };

            this._modalEl.querySelector("#uit-res-prev").onclick = () => {
                const cur = Number(ConfigManager.uiResolutionIndex) || 0;
                ConfigManager.uiResolutionIndex = (cur - 1 + RESOLUTION_PRESETS.length) % RESOLUTION_PRESETS.length;
                ConfigManager.uiFullscreen = false;
                ConfigManager.save();
                SoundManager.playCursor();
                applyDisplaySettings();
                this.render();
            };

            this._modalEl.querySelector("#uit-res-next").onclick = () => {
                const cur = Number(ConfigManager.uiResolutionIndex) || 0;
                ConfigManager.uiResolutionIndex = (cur + 1) % RESOLUTION_PRESETS.length;
                ConfigManager.uiFullscreen = false;
                ConfigManager.save();
                SoundManager.playCursor();
                applyDisplaySettings();
                this.render();
            };

            const langBtns = this._modalEl.querySelectorAll(".uit-lang-btn[data-lang]");
            for (let i = 0; i < langBtns.length; i++) {
                const lb = langBtns[i];
                lb.onclick = () => {
                    const nextLang = lb.getAttribute("data-lang");
                    if (nextLang === getCurrentLang()) return;
                    ConfigManager.uiLanguage = nextLang;
                    ConfigManager.save();
                    SoundManager.playOk();
                    applyLanguageLive();
                };
            }
        }

        static close(silent) {
            try {
                if (window.ConfigManager && ConfigManager.save) {
                    ConfigManager.save();
                }
            } catch (e) {}
            if (!silent) SoundManager.playCancel();
            if (this._keyHandler) {
                window.removeEventListener("keydown", this._keyHandler, true);
                this._keyHandler = null;
            }
            if (this._resizeHandler) {
                window.removeEventListener("resize", this._resizeHandler);
                this._resizeHandler = null;
            }
            if (this._backdropEl && this._backdropEl.parentNode) {
                this._backdropEl.parentNode.removeChild(this._backdropEl);
            }
            if (this._modalEl && this._modalEl.parentNode) {
                this._modalEl.parentNode.removeChild(this._modalEl);
            }
            this._backdropEl = null;
            this._modalEl = null;
            TouchInput.clear();
        }
    }
    window.UITutorialSettings = UITutorialSettings;

    // =========================================================================
    // 【教學區 6】自適應存檔／讀檔介面（預覽年／月／季節／累計月數，支援三語）
    // =========================================================================
    class UITutorialSaveLoad {
        static isOpen() {
            return Boolean(this._modalEl);
        }

        static open(mode, allowSave) {
            if (window.UITutorialSettings && window.UITutorialSettings.isOpen()) {
                window.UITutorialSettings.close(true);
            }
            this._allowSave = allowSave !== false;
            this._mode = (mode === "save" && this._allowSave) ? "save" : "load";
            this._page = 0;
            this._selectedSlot = this._mode === "save" ? 1 : this._findFirstExistingSlot();
            this._statusMsg = "";

            if (this._modalEl) {
                this.render();
                this.syncLayout();
                return;
            }
            ensureSharedModalStyles();

            const backdrop = document.createElement("div");
            backdrop.className = "uit-backdrop";
            backdrop.onclick = (e) => {
                if (e.target === backdrop) this.close();
            };

            const modal = document.createElement("div");
            modal.className = "uit-modal";
            const bgUrl = resolvePictureUrl(CFG.settingsBgImage);
            if (bgUrl) {
                modal.style.backgroundImage = 'url("' + bgUrl + '")';
            }

            document.body.appendChild(backdrop);
            document.body.appendChild(modal);
            this._backdropEl = backdrop;
            this._modalEl = modal;

            this._keyHandler = (e) => {
                if (e.key === "Escape") {
                    e.preventDefault();
                    e.stopPropagation();
                    this.close();
                }
            };
            this._resizeHandler = () => this.syncLayout();
            window.addEventListener("keydown", this._keyHandler, true);
            window.addEventListener("resize", this._resizeHandler);

            this.render();
            this.syncLayout();
        }

        static _findFirstExistingSlot() {
            for (let s = 0; s <= 19; s++) {
                if (DataManager.savefileInfo(s)) return s;
            }
            return 1;
        }

        static syncLayout() {
            applyModalScaleAndFrame(this._modalEl);
        }

        static render() {
            if (!this._modalEl) return;
            const t = T();
            const isSave = this._mode === "save";
            const startSlot = this._page === 0 ? 0 : 10;
            const endSlot = this._page === 0 ? 9 : 19;

            let slotsHtml = "";
            for (let s = startSlot; s <= endSlot; s++) {
                const info = DataManager.savefileInfo(s);
                const slotLabel = s === 0
                    ? t.slotAuto
                    : "Slot " + (s < 10 ? "0" + s : String(s));
                const isDisabled = isSave && s === 0;
                const selectedCls = s === this._selectedSlot ? " selected" : "";
                const disabledCls = isDisabled ? " disabled" : "";

                let previewHtml = `<span style="color:#64748b;">${t.emptySlot}</span>`;
                let subLeft = isDisabled ? t.subAutoOnly : t.subClickSelect;
                let subRight = "";

                if (info) {
                    const y = info.uiYear || 1;
                    const m = info.uiMonth || 1;
                    const tot = info.uiTotalMonths || 0;
                    const season = getSeasonInfo(m);
                    previewHtml = t.slotDate(y, m, season.name, season.color, tot);
                    subLeft = formatTimestamp(info.timestamp) || t.subSavedFallback;
                    subRight = info.playtime ? (t.playtimePrefix + info.playtime) : "";
                }

                slotsHtml += `
                    <div class="uit-slot${selectedCls}${disabledCls}" data-slot="${s}">
                        <div class="uit-slot-head">
                            <span>${slotLabel}</span>
                            <span class="uit-slot-badge${info ? "" : " empty"}">${info ? t.badgeSaved : t.badgeEmpty}</span>
                        </div>
                        <div class="uit-slot-info">${previewHtml}</div>
                        <div class="uit-slot-sub"><span>${subLeft}</span><span>${subRight}</span></div>
                    </div>
                `;
            }

            const saveTabHtml = this._allowSave
                ? `<button class="uit-tab${isSave ? " active" : ""}" data-mode="save">${t.tabSave}</button>`
                : "";
            const defaultHint = isSave ? t.hintSave : t.hintLoad;

            this._modalEl.innerHTML = `
                <div class="uit-sys-frame"></div>
                <div class="uit-inner">
                    <div class="uit-header">
                        <div class="uit-title">${ICON_SAVE_SVG}<span>${this._allowSave ? t.saveLoadTitle : t.loadOnlyTitle}</span></div>
                        <button class="uit-btn crimson" id="uit-sl-close">${t.closeEsc}</button>
                    </div>
                    <div class="uit-tabs">
                        ${saveTabHtml}
                        <button class="uit-tab${!isSave ? " active" : ""}" data-mode="load">${t.tabLoad}</button>
                        <div class="uit-page-ctrl">
                            <button class="uit-btn iron sm${this._page === 0 ? " active-page" : ""}" id="uit-sl-p0">Slot 00–09</button>
                            <button class="uit-btn iron sm${this._page === 1 ? " active-page" : ""}" id="uit-sl-p1">Slot 10–19</button>
                        </div>
                    </div>
                    <div class="uit-slot-grid">${slotsHtml}</div>
                    <div class="uit-footer">
                        <span>${this._statusMsg || defaultHint}</span>
                        <button class="uit-btn" id="uit-sl-exec">${isSave ? t.btnSaveExec : t.btnLoadExec}</button>
                    </div>
                </div>
            `;

            mountSystemFrame(this._modalEl);

            this._modalEl.querySelector("#uit-sl-close").onclick = () => this.close();

            const tabBtns = this._modalEl.querySelectorAll(".uit-tab[data-mode]");
            for (let i = 0; i < tabBtns.length; i++) {
                const tb = tabBtns[i];
                tb.onclick = () => {
                    const nextMode = tb.getAttribute("data-mode");
                    if (nextMode === this._mode) return;
                    SoundManager.playCursor();
                    this._mode = nextMode;
                    if (this._mode === "save" && this._selectedSlot === 0) {
                        this._selectedSlot = 1;
                    }
                    this._statusMsg = "";
                    this.render();
                };
            }

            this._modalEl.querySelector("#uit-sl-p0").onclick = () => {
                if (this._page === 0) return;
                SoundManager.playCursor();
                this._page = 0;
                this.render();
            };

            this._modalEl.querySelector("#uit-sl-p1").onclick = () => {
                if (this._page === 1) return;
                SoundManager.playCursor();
                this._page = 1;
                this.render();
            };

            const execSlotAction = () => {
                const s = this._selectedSlot;
                const curT = T();
                if (isSave) {
                    if (s <= 0) {
                        SoundManager.playBuzzer();
                        return;
                    }
                    $gameSystem.onBeforeSave();
                    DataManager.saveGame(s).then(() => {
                        SoundManager.playSave();
                        const padS = s < 10 ? "0" + s : String(s);
                        this._statusMsg = curT.msgSaved(padS);
                        this.render();
                    }).catch(() => {
                        SoundManager.playBuzzer();
                        this._statusMsg = curT.msgSaveFail;
                        this.render();
                    });
                } else {
                    if (!DataManager.savefileInfo(s)) {
                        SoundManager.playBuzzer();
                        this._statusMsg = curT.msgEmptyWarn;
                        this.render();
                        return;
                    }
                    DataManager.loadGame(s).then(() => {
                        SoundManager.playLoad();
                        this.close(true);
                        $gameSystem.onAfterLoad();
                        if ($gameScreen && typeof $gameScreen.startFadeOut === "function") {
                            $gameScreen.startFadeOut(1);
                        }
                        SceneManager.goto(Scene_Map);
                        if ($gameScreen && typeof $gameScreen.startFadeIn === "function") {
                            $gameScreen.startFadeIn(12);
                        }
                    }).catch(() => {
                        SoundManager.playBuzzer();
                        this._statusMsg = curT.msgLoadFail;
                        this.render();
                    });
                }
            };

            const slotNodes = this._modalEl.querySelectorAll(".uit-slot[data-slot]");
            for (let i = 0; i < slotNodes.length; i++) {
                const node = slotNodes[i];
                node.onclick = () => {
                    const s = Number(node.getAttribute("data-slot"));
                    if (isSave && s === 0) {
                        SoundManager.playBuzzer();
                        return;
                    }
                    SoundManager.playCursor();
                    this._selectedSlot = s;
                    this._statusMsg = "";
                    this.render();
                };
                node.ondblclick = () => {
                    const s = Number(node.getAttribute("data-slot"));
                    if (isSave && s === 0) {
                        SoundManager.playBuzzer();
                        return;
                    }
                    this._selectedSlot = s;
                    execSlotAction();
                };
            }

            this._modalEl.querySelector("#uit-sl-exec").onclick = execSlotAction;
        }

        static close(silent) {
            if (!silent) SoundManager.playCancel();
            if (this._keyHandler) {
                window.removeEventListener("keydown", this._keyHandler, true);
                this._keyHandler = null;
            }
            if (this._resizeHandler) {
                window.removeEventListener("resize", this._resizeHandler);
                this._resizeHandler = null;
            }
            if (this._backdropEl && this._backdropEl.parentNode) {
                this._backdropEl.parentNode.removeChild(this._backdropEl);
            }
            if (this._modalEl && this._modalEl.parentNode) {
                this._modalEl.parentNode.removeChild(this._modalEl);
            }
            this._backdropEl = null;
            this._modalEl = null;
            TouchInput.clear();
        }
    }
    window.UITutorialSaveLoad = UITutorialSaveLoad;

    // =========================================================================
    // 【教學區 7】標題畫面改為純圖片按鈕點擊（支援即時三語切換圖片）
    // =========================================================================
    class Sprite_TitleImageButton extends Sprite {
        constructor(imageName, x, y, enabled, onClick) {
            super();
            this._baseImageName = imageName;
            this.bitmap = ImageManager.loadPicture(imageName);
            this.anchor.set(0.5, 0.5);
            this.x = x > 0 ? x : Math.floor(Graphics.width / 2);
            this.y = y;
            this._enabled = enabled;
            this._onClick = onClick;
            this._hovered = false;
            this.opacity = enabled ? 255 : 120;
        }

        reloadLocalizedBitmap() {
            this.bitmap = ImageManager.loadPicture(this._baseImageName);
        }

        isPointInside(px, py) {
            if (!this.bitmap || !this.bitmap.isReady()) return false;
            const w = this.bitmap.width * this.scale.x;
            const h = this.bitmap.height * this.scale.y;
            const left = this.x - w * this.anchor.x;
            const top = this.y - h * this.anchor.y;
            return px >= left && px <= left + w && py >= top && py <= top + h;
        }

        update() {
            super.update();
            if (isAnyOverlayOpen()) {
                this._hovered = false;
                return;
            }
            const inside = this.isPointInside(TouchInput.x, TouchInput.y);
            if (inside !== this._hovered) {
                this._hovered = inside;
                if (this._hovered && this._enabled) {
                    SoundManager.playCursor();
                }
            }
            if (this._enabled) {
                const targetScale = this._hovered ? 1.05 : 1.0;
                this.scale.x += (targetScale - this.scale.x) * 0.25;
                this.scale.y += (targetScale - this.scale.y) * 0.25;
                this.setColorTone(this._hovered ? [24, 24, 24, 0] : [0, 0, 0, 0]);
            }
            if (inside && TouchInput.isTriggered()) {
                if (this._enabled) {
                    SoundManager.playOk();
                    if (typeof this._onClick === "function") {
                        this._onClick();
                    }
                } else {
                    SoundManager.playBuzzer();
                }
            }
        }
    }

    const _Scene_Title_createCommandWindow = Scene_Title.prototype.createCommandWindow;
    Scene_Title.prototype.createCommandWindow = function() {
        _Scene_Title_createCommandWindow.call(this);
        this._commandWindow.visible = false;
        this._commandWindow.deactivate();
        this._createTitleImageUI();
    };

    Scene_Title.prototype._createTitleImageUI = function() {
        this._titleUiContainer = new Sprite();
        this.addChild(this._titleUiContainer);

        if (CFG.titleLogoImage) {
            this._titleLogoSprite = new Sprite(ImageManager.loadPicture(CFG.titleLogoImage));
            this._titleLogoSprite.anchor.set(0.5, 0.5);
            this._titleLogoSprite.x = CFG.titleLogoX > 0 ? CFG.titleLogoX : Math.floor(Graphics.width / 2);
            this._titleLogoSprite.y = CFG.titleLogoY;
            this._titleUiContainer.addChild(this._titleLogoSprite);
        }

        const hasSave = DataManager.isAnySavefileExists();
        const btnStart = new Sprite_TitleImageButton(
            CFG.startBtnImage, CFG.startBtnX, CFG.startBtnY, true,
            () => this.commandNewGame()
        );
        const btnContinue = new Sprite_TitleImageButton(
            CFG.continueBtnImage, CFG.continueBtnX, CFG.continueBtnY, hasSave,
            () => UITutorialSaveLoad.open("load", false)
        );
        const btnOptions = new Sprite_TitleImageButton(
            CFG.optionsBtnImage, CFG.optionsBtnX, CFG.optionsBtnY, true,
            () => UITutorialSettings.open()
        );

        this._titleImageButtons = [btnStart, btnContinue, btnOptions];
        for (let i = 0; i < this._titleImageButtons.length; i++) {
            this._titleUiContainer.addChild(this._titleImageButtons[i]);
        }
    };

    Scene_Title.prototype._refreshTitleLanguage = function() {
        if (this._titleLogoSprite && CFG.titleLogoImage) {
            this._titleLogoSprite.bitmap = ImageManager.loadPicture(CFG.titleLogoImage);
        }
        if (this._titleImageButtons) {
            for (let i = 0; i < this._titleImageButtons.length; i++) {
                this._titleImageButtons[i].reloadLocalizedBitmap();
            }
        }
    };

    const _Scene_Title_update = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        _Scene_Title_update.call(this);
        if (this._titleImageButtons && document && document.body) {
            let anyHover = false;
            if (!isAnyOverlayOpen()) {
                for (let i = 0; i < this._titleImageButtons.length; i++) {
                    const b = this._titleImageButtons[i];
                    if (b._enabled && b._hovered) {
                        anyHover = true;
                        break;
                    }
                }
            }
            document.body.style.cursor = anyHover ? "pointer" : "default";
        }
    };

    const _Scene_Title_terminate = Scene_Title.prototype.terminate;
    Scene_Title.prototype.terminate = function() {
        if (UITutorialSettings.isOpen()) UITutorialSettings.close(true);
        if (UITutorialSaveLoad.isOpen()) UITutorialSaveLoad.close(true);
        if (document && document.body) {
            document.body.style.cursor = "default";
        }
        _Scene_Title_terminate.call(this);
    };

    // =========================================================================
    // 【教學區 8】地圖圖片點擊綁定 ＋ 動態年月文字圖層 ＋ 鎖定原生選單
    // =========================================================================
    const _Game_Screen_clear = Game_Screen.prototype.clear;
    Game_Screen.prototype.clear = function() {
        _Game_Screen_clear.call(this);
        this._uiTutorialBindings = {};
        this._uiTutorialDateTexts = {};
    };

    Game_Screen.prototype.uiBindPicture = function(pictureId, commonEventId) {
        if (!this._uiTutorialBindings) this._uiTutorialBindings = {};
        this._uiTutorialBindings[pictureId] = commonEventId;
    };

    Game_Screen.prototype.uiClearPictureBind = function(pictureId) {
        if (!this._uiTutorialBindings) return;
        delete this._uiTutorialBindings[pictureId];
    };

    Game_Screen.prototype.uiGetPictureBind = function(pictureId) {
        if (!this._uiTutorialBindings) return 0;
        return this._uiTutorialBindings[pictureId] || 0;
    };

    Game_Screen.prototype.uiSetDateTextPicture = function(pictureId, x, y) {
        if (!this._uiTutorialDateTexts) this._uiTutorialDateTexts = {};
        this._uiTutorialDateTexts[pictureId] = {
            x: x,
            y: y,
            version: Date.now() + Math.random()
        };
        this.showPicture(pictureId, "", 0, x, y, 100, 100, 255, 0);
    };

    PluginManager.registerCommand(PLUGIN_NAME, "BindPicture", function(args) {
        const pictureId = Number(args.pictureId || 0);
        const commonEventId = Number(args.commonEventId || 0);
        if (pictureId > 0 && commonEventId > 0) {
            $gameScreen.uiBindPicture(pictureId, commonEventId);
        }
    });

    PluginManager.registerCommand(PLUGIN_NAME, "ClearPictureBind", function(args) {
        const pictureId = Number(args.pictureId || 0);
        if (pictureId > 0) {
            $gameScreen.uiClearPictureBind(pictureId);
        }
    });

    PluginManager.registerCommand(PLUGIN_NAME, "DrawDateText", function(args) {
        const pictureId = Number(args.pictureId || 11);
        const x = Number(args.x || 106);
        const y = Number(args.y || 34);
        $gameScreen.uiSetDateTextPicture(pictureId, x, y);
    });

    PluginManager.registerCommand(PLUGIN_NAME, "OpenSettings", function() {
        UITutorialSettings.open();
    });

    PluginManager.registerCommand(PLUGIN_NAME, "OpenSaveLoad", function(args) {
        const mode = String((args && args.mode) || "save");
        UITutorialSaveLoad.open(mode, true);
    });

    const _Sprite_Picture_updateBitmap = Sprite_Picture.prototype.updateBitmap;
    Sprite_Picture.prototype.updateBitmap = function() {
        const dateMap = $gameScreen && $gameScreen._uiTutorialDateTexts;
        const dateCfg = dateMap ? dateMap[this._pictureId] : null;
        const picture = this.picture();
        const lang = getCurrentLang();

        if (picture && dateCfg) {
            this.visible = true;
            const year = $gameVariables.value(CFG.yearVarId);
            const month = $gameVariables.value(CFG.monthVarId);
            const total = $gameVariables.value(CFG.totalMonthVarId);
            const key = lang + "_" + year + "_" + month + "_" + total + "_" + dateCfg.version;
            if (this._uiDateRenderKey !== key) {
                this._uiDateRenderKey = key;
                this._pictureName = "";
                const t = T();
                const bmp = new Bitmap(280, 76);
                const season = getSeasonInfo(month);
                bmp.fontFace = t.fontFace;
                bmp.fontBold = true;

                bmp.fontSize = lang === "en" ? 22 : 24;
                bmp.outlineWidth = 4;
                bmp.outlineColor = "rgba(0, 0, 0, 0.75)";
                bmp.textColor = "#fff7e0";
                const mainText = t.dateMain(year, month);
                bmp.drawText(mainText, 0, 4, 170, 36, "left");

                bmp.textColor = season.color;
                bmp.drawText(t.dateSeason(season.name), lang === "en" ? 148 : 164, 4, 112, 36, "left");

                bmp.fontSize = 15;
                bmp.fontBold = false;
                bmp.textColor = "#cbd5e1";
                bmp.drawText(t.dateTotal(total), 2, 42, 260, 26, "left");

                this.bitmap = bmp;
            }
            return;
        }

        this._uiDateRenderKey = null;
        // 偵測語言變更時，強制重新載入該圖片的對應語系版本
        if (picture && this._uiLoadedLang !== lang) {
            this._uiLoadedLang = lang;
            this._pictureName = "";
        }
        _Sprite_Picture_updateBitmap.call(this);
    };

    Sprite_Picture.prototype.uiIsPointInside = function(px, py) {
        if (!this.visible || !this.bitmap || !this.bitmap.isReady() || this.opacity <= 0) {
            return false;
        }
        const w = this.bitmap.width * Math.abs(this.scale.x);
        const h = this.bitmap.height * Math.abs(this.scale.y);
        const left = this.x - w * this.anchor.x;
        const top = this.y - h * this.anchor.y;
        return px >= left && px <= left + w && py >= top && py <= top + h;
    };

    const _Sprite_Picture_update = Sprite_Picture.prototype.update;
    Sprite_Picture.prototype.update = function() {
        _Sprite_Picture_update.call(this);
        if (!this.visible || !$gameScreen) return;

        const ceId = $gameScreen.uiGetPictureBind(this._pictureId);
        if (!ceId) {
            this._uiBtnHovered = false;
            return;
        }

        const busy = $gameMap.isEventRunning() || $gameMessage.isBusy() || isAnyOverlayOpen();
        const inside = !busy && this.uiIsPointInside(TouchInput.x, TouchInput.y);

        if (inside !== this._uiBtnHovered) {
            this._uiBtnHovered = inside;
            if (inside) {
                SoundManager.playCursor();
            }
        }

        if (this._uiBtnHovered) {
            this.scale.x *= 1.04;
            this.scale.y *= 1.04;
            this.setColorTone([24, 24, 24, 0]);
        } else {
            this.setColorTone([0, 0, 0, 0]);
        }

        if (inside && TouchInput.isTriggered()) {
            SoundManager.playOk();
            TouchInput.clear();
            $gameTemp.reserveCommonEvent(ceId);
        }
    };

    const _Scene_Map_processMapTouch = Scene_Map.prototype.processMapTouch;
    Scene_Map.prototype.processMapTouch = function() {
        if (isAnyOverlayOpen() || this._uiIsPointerOverBoundPicture()) {
            return;
        }
        _Scene_Map_processMapTouch.call(this);
    };

    const _Scene_Map_isMenuEnabled = Scene_Map.prototype.isMenuEnabled;
    Scene_Map.prototype.isMenuEnabled = function() {
        if (CFG.disableNativeMenu) return false;
        return _Scene_Map_isMenuEnabled.call(this);
    };

    const _Scene_Map_isMenuCalled = Scene_Map.prototype.isMenuCalled;
    Scene_Map.prototype.isMenuCalled = function() {
        if (CFG.disableNativeMenu) return false;
        return _Scene_Map_isMenuCalled.call(this);
    };

    const _Scene_Map_createMenuButton = Scene_Map.prototype.createMenuButton;
    Scene_Map.prototype.createMenuButton = function() {
        if (CFG.disableNativeMenu) return;
        _Scene_Map_createMenuButton.call(this);
    };

    // 隱藏底層原生草皮圖塊並鋪上深色底板，防止開新遊戲／讀檔瞬間閃出草皮
    const _Spriteset_Map_createTilemap = Spriteset_Map.prototype.createTilemap;
    Spriteset_Map.prototype.createTilemap = function() {
        _Spriteset_Map_createTilemap.call(this);
        if (CFG.hideMapTilemap) {
            this._tilemap.visible = false;
            const bg = new Sprite(new Bitmap(Graphics.width, Graphics.height));
            bg.bitmap.fillAll("#0f172a");
            this._baseSprite.addChildAt(bg, 0);
            this._uiSolidBackdrop = bg;
        }
    };

    // 場景切換／讀檔時等所有圖片載入完成再淡入顯示，徹底消除圖片閃爍
    const _Scene_Map_isReady = Scene_Map.prototype.isReady;
    Scene_Map.prototype.isReady = function() {
        if (!_Scene_Map_isReady.call(this)) return false;
        if ($gameScreen && $gameScreen._pictures) {
            const pics = $gameScreen._pictures;
            for (let i = 1; i < pics.length; i++) {
                const p = pics[i];
                if (p && p.name()) {
                    const bmp = ImageManager.loadPicture(p.name());
                    if (bmp && !bmp.isReady()) {
                        return false;
                    }
                }
            }
        }
        return true;
    };

    Scene_Map.prototype._uiIsPointerOverBoundPicture = function() {
        if (!this._spriteset || !this._spriteset._pictureContainer) return false;
        const children = this._spriteset._pictureContainer.children;
        for (let i = children.length - 1; i >= 0; i--) {
            const sp = children[i];
            if (sp && sp._pictureId && $gameScreen.uiGetPictureBind(sp._pictureId)) {
                if (sp.uiIsPointInside(TouchInput.x, TouchInput.y)) {
                    return true;
                }
            }
        }
        return false;
    };

    const _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);
        if (document && document.body) {
            const busy = $gameMap.isEventRunning() || $gameMessage.isBusy() || isAnyOverlayOpen();
            document.body.style.cursor = (!busy && this._uiIsPointerOverBoundPicture()) ? "pointer" : "default";
        }
    };

    const _Scene_Map_terminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        if (UITutorialSettings.isOpen()) UITutorialSettings.close(true);
        if (UITutorialSaveLoad.isOpen()) UITutorialSaveLoad.close(true);
        if (document && document.body) {
            document.body.style.cursor = "default";
        }
        _Scene_Map_terminate.call(this);
    };
})();
