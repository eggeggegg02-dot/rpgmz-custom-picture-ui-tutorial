# RPG Maker MZ 自製圖片 UI 教學範例

這是一個極簡、零外部套件依賴的 **RPG Maker MZ 自製圖片 UI 教學專案**。全專案只使用 **1 支繁體中文註解插件**（`js/plugins/UI_Tutorial_Core.js`），完整示範如何不靠複雜插件堆疊，用「圖片點擊＋原生事件＋輕量自適應彈窗」做出專業感十足的遊戲介面。

## 一、專案包含的 6 大核心範例

1. **標題畫面純圖片按鈕（不使用跳過標題插件）**
   - 保留原生 `Scene_Title`，隱藏預設文字選單框，直接顯示 `UI_Title_Logo`、`開始遊戲`、`繼續遊戲`、`系統設定` 圖片按鈕。
   - 無存檔時「繼續遊戲」自動半透明停用；滑鼠懸停會微亮放大並播放游標音效。
2. **地圖畫面圖片點擊 UI（配合原生「顯示圖片」）**
   - 主畫面背景、左上日期面板與右側功能按鈕都在 **公共事件 1** 裡用原生「顯示圖片」擺放，再用插件指令 `綁定圖片點擊事件` 連到對應公共事件。
   - 綁定資料存在 `$gameScreen` 內，存檔／讀檔後會自動還原。
3. **基礎年份與月份輪替（1年12月 → 2年1月）**
   - 變數 `1 = 年份`、`2 = 月份`、`3 = 累計經過月數`。
   - 輪替邏輯完全寫在 **公共事件 2**（純原生事件指令），點擊右下角「下個月 ▶」即可推進並即時更新左上角 `第 X 年 Y 月（春/夏/秋/冬）` 與累計月數。
4. **自適應系統設定介面（圖片底圖＋原生系統框線＋10 格音量條）**
   - 依 `1280×720` 畫布比例隨視窗拉伸等比例縮放，手動拖窄、拉大或切換解析度都不會爆框或出現捲軸。
   - 底圖讀取 `img/pictures/UI_Settings_Bg`，外框裁切套用 MZ 原生 `img/system/Window.png` 系統框線。
   - **BGM / BGS / ME / SE 音量**皆附 **10 格可點擊條狀音量格**（每格 10%，可點格子或按左右箭頭調整），並提供 **顯示模式（視窗／全螢幕）**、**視窗解析度（800×450 / 1280×720 / 1600×900 / 1920×1080）** 與 **介面語言（繁體中文 / English / 日本語）**，設定即時存入 `config.rmmzsave`。
   - 配套教學文件亦提供三語版本：`README_教學說明.md`（繁體中文）、`README_Tutorial_EN.md`（English）、`README_チュートリアル_JA.md`（日本語）。
5. **自適應存檔／讀檔介面（預覽年／月／季節）**
   - 與設定介面共用圖片底圖、原生 `Window.png` 框線與等比例縮放。
   - 採 2×5 槽位卡片（支援 `Slot 00–09` / `Slot 10–19` 分頁），每格直接預覽 **`第 X 年 Y 月（春/夏/秋/冬）｜累計 Z 個月`**、存檔時間與遊玩時間；支援「選格後按底部確認鍵」或「直接對格子連點兩下」存／讀檔。
   - 標題畫面的「繼續遊戲」與主畫面 **公共事件 4** 皆直接套用此介面。
6. **鎖定原生右鍵選單與右上角 `☰` 觸控按鈕**
   - 避免玩家按右鍵／ESC 或點到右上角原生按鈕跳進 MZ 傳統隊伍選單；在插件參數可一鍵開關。

## 二、UI 設計與實作原理解析（對應 `UI_Tutorial_Core.js` 教學區）

如果你想學習背後的做法並改寫成自己的系統，可以對照 `js/plugins/UI_Tutorial_Core.js` 裡的 8 個教學區段：

- **1. 為什麼拉動視窗不會跑版？（等比例縮放原理）**
  - 地圖上的「顯示圖片」由 MZ 畫布自動縮放；而 HTML 彈出視窗（設定／存讀檔）若直接寫死 `px` 寬高，拉窄視窗時就會超出畫面或冒出捲軸。
  - 解法：將彈窗固定設計在 `920×616` 邏輯尺寸（對應 `1280×720` 基準畫布），在 `syncLayout()` 計算 `scale = Math.min(rect.width / 1280, rect.height / 720)`，以 `transform: translate(-50%, -50%) scale(scale)` 精準貼合 `#gameCanvas` 中心，並掛載在 `Graphics._updateAllElements` 與 `window.resize` 上即時重算。
- **2. 如何同時使用「自訂圖片底圖」與「MZ 原生系統框線」？**
  - 底圖直接透過 `resolvePictureUrl()` 讀取 `img/pictures/UI_Settings_Bg`（`.png` 優先，無則讀 `.svg`）。
  - 外框由 `loadNativeSystemFrameUrl()` 讀取 `img/system/Window.png`，用離屏 `<canvas>` 裁切出右上角 `96×96` 的 9-slice 框線區塊，轉成 DataURL 後套在 `.uit-sys-frame` 的 `border-image`（不加 `fill`，中間保持透明），就能讓自訂底圖與原生系統框線完美疊合。
- **3. 如何讓存檔預覽顯示自訂的「年／月／季節」？**
  - 覆寫 `DataManager.makeSavefileInfo()`，在存檔時把 `uiYear`、`uiMonth`、`uiTotalMonths` 寫進 MZ 原生存檔摘要（`global.rmmzsave`）。
  - 打開存讀檔視窗時，直接呼叫 `DataManager.savefileInfo(slotId)` 就能立即讀出每個槽位的年月，不需要把整份存檔載入記憶體。
- **4. 如何在不裝「跳過標題插件」下把標題改成圖片按鈕？**
  - 在 `Scene_Title.prototype.createCommandWindow` 裡把原本的 `this._commandWindow` 隱藏並停用（`visible = false; deactivate()`），再掛上自製的 `Sprite_TitleImageButton` 監聽滑鼠懸停與點擊，分別呼叫 `commandNewGame()`、`UITutorialSaveLoad.open("load", false)`、`UITutorialSettings.open()`。
- **5. 如何實作 10 格條狀音量條？**
  - 依目前 `ConfigManager[key]`（0～100）算出亮燈格數 `Math.round(val / 10)`，渲染 10 顆按鈕；點擊第 `N` 格直接設為 `N * 10`（點擊已亮起的第 1 格則歸零 `0%`），並同步呼叫 `ConfigManager.save()`。
- **6. 如何鎖定原生右鍵／ESC 選單與右上角 `☰` 按鈕？**
  - 覆寫 `Scene_Map.prototype.isMenuEnabled`、`isMenuCalled` 回傳 `false`，並覆寫 `createMenuButton` 為空函式即可（已做成插件參數 `disableNativeMenu`）。
- **7. 如何實作三語切換（圖片＋文字即時同步）？**
  - 語言代碼（`zh` / `en` / `ja`）存入 `ConfigManager.uiLanguage`。
  - 圖片載入器 `resolvePictureUrl()` 在英文／日文模式下，會自動優先尋找 `<檔名>_en` 或 `<檔名>_ja`（支援 `.png` 優先、`.svg` 備援），找不到才退回預設檔名；因此事件裡的「顯示圖片」完全不用改寫，切換語言後標題、主畫面按鈕、背景與年月文字會同步即時更新。
- **8. 為什麼開新遊戲或讀檔會閃一下原生草皮？（常見防閃爍解法）**
  - **原因**：RPG Maker MZ 進入地圖場景時，底層原生 `Tilemap`（草皮圖塊）會立刻繪製，但前景的「顯示圖片」是非同步載入解碼，中間會有 1～3 幀的空窗期，導致瞬間露出底層草皮。
  - **解法**：本範例在 `Spriteset_Map.prototype.createTilemap` 隱藏底層 `_tilemap` 並鋪上與 UI 同色系的深藍底板（`#0f172a`），再於 `Scene_Map.prototype.isReady()` 等待 `$gameScreen._pictures` 內所有圖片都 `isReady()` 後才淡入畫面，徹底消除閃爍。若之後需要混用可走路的地圖，只要在插件管理器將 **`隱藏底層地圖圖塊`** 關閉即可。

## 三、新手 3 分鐘上手修改指南

### 1. 如何換成自己的圖片素材？
預設向量圖片全部放在 `img/pictures/` 底下：
- `UI_Title_Logo.svg`（標題 Logo）
- `UI_Title_Start.svg` / `UI_Title_Continue.svg` / `UI_Title_Options.svg`（標題三顆按鈕）
- `UI_Bg_MainStage.svg`（主畫面背景）
- `UI_Hud_DatePanel.svg`（左上角日期底板）
- `UI_Btn_NextMonth.svg` / `UI_Btn_Save.svg` / `UI_Btn_Options.svg` / `UI_Btn_Title.svg`（主畫面按鈕）
- `UI_Settings_Bg.svg`（設定頁與存讀檔頁共用的彈出視窗底圖）

**最簡單的替換方式**：畫一張**同名 `.png`** 放進 `img/pictures/`（例如 `UI_Btn_NextMonth.png` 或 `UI_Settings_Bg.png`），插件會自動優先讀取 `.png` 覆蓋預設 `.svg`，完全不用改任何設定。若想更換系統框線，直接替換專案的 `img/system/Window.png` 即可。

### 2. 如何調整標題按鈕位置或開關原生框線／原生選單？
打開 RPG Maker MZ → **插件管理器** → 點兩下 `UI_Tutorial_Core`：
- 調整各標題按鈕的檔名與 `X / Y` 座標（`X 填 0` 代表自動水平置中）。
- 可切換 **使用原生系統框線 (Window.png)** 與 **鎖定原生右鍵選單與右上角按鈕**。

### 3. 如何移動主畫面按鈕或新增一顆自己的按鈕？
1. 打開 **資料庫 → 公共事件 → 0001【初始化】建立主畫面圖片與按鈕**。
2. 移動既有按鈕：點兩下對應的「顯示圖片」指令，修改 `X / Y` 座標即可。
3. 新增一顆新按鈕：
   - 新增一行「顯示圖片」（例如圖片編號 `24`，原點建議選「中心」，懸停放大會從正中央縮放）。
   - 新增一行「插件指令 → `UI_Tutorial_Core` → `綁定圖片點擊事件 (BindPicture)`」，將圖片編號 `24` 綁定到你要執行的公共事件編號（例如 `公共事件 6`）。

### 4. 如何修改月份規則（例如加入新年事件或收支結算）？
打開 **資料庫 → 公共事件 → 0002【按鈕】下個月（年份與月份輪替）**：
- 在跨年條件分歧（`變數 2 > 12`）裡可直接加入原生事件指令（例如發放年度獎勵、播放音效或顯示劇情對話）。
- 修改完變數後，保留最後一行的 `更新動態年月文字圖片 (DrawDateText)`，左上角日期就會同步刷新。

## 四、公共事件、變數與插件指令速查表

| 項目 | 編號 / 名稱 | 用途說明 |
| :--- | :--- | :--- |
| 變數 1 | `年份` | 起始為 `1`，每年 12 月過後自動 +1 |
| 變數 2 | `月份` | 範圍 `1～12`，對應春 (3-5)／夏 (6-8)／秋 (9-11)／冬 (12-2) |
| 變數 3 | `累計經過月數` | 每次按下「下個月 ▶」自動 +1，同步顯示於日期板與存檔預覽 |
| 開關 1 | `UI已初始化` | 確保 `Map001` 進場只執行一次初始化事件 |
| 公共事件 1 | `【初始化】建立主畫面圖片與按鈕` | 擺放所有主畫面圖片並綁定點擊事件 |
| 公共事件 2 | `【按鈕】下個月（年份與月份輪替）` | 純事件版年月輪替與跨年邏輯 |
| 公共事件 3 | `【按鈕】開啟系統設定` | 呼叫插件指令 `OpenSettings` |
| 公共事件 4 | `【按鈕】開啟存檔畫面` | 呼叫插件指令 `OpenSaveLoad`（預設開啟「儲存進度」分頁） |
| 公共事件 5 | `【按鈕】返回標題畫面` | 呼叫原生返回標題指令 |
| 插件指令 | `BindPicture` / `ClearPictureBind` | 綁定或解除指定圖片編號的點擊公共事件 |
| 插件指令 | `DrawDateText` | 重新繪製動態年月文字圖層（圖片 #11） |
| 插件指令 | `OpenSettings` / `OpenSaveLoad` | 開啟自適應系統設定或年月預覽存讀檔介面 |

## 五、作者與授權資訊

- **製作作者**：`eggeggegg02`
- **授權條款**：[MIT License](./LICENSE)（商業與非商業專案皆可自由使用、修改與二次散佈，僅需保留著作權與授權聲明）
- **Steam 工作坊完整範例專案**：[前往 Steam 工作坊訂閱](https://steamcommunity.com/sharedfiles/filedetails/?id=3856590915)（正版 Steam 用戶可直接取得已設定好的完整教學專案）
- **版本迭代紀錄**：[CHANGELOG.md](./CHANGELOG.md)

## 六、AI 輔助開發聲明

> ※ 本專案程式碼、向量 SVG 與三語教學由作者結合 AI 輔助開發並經實測驗證。
