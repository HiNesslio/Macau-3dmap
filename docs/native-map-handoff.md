# 澳泊 App 地圖接入交接

**狀態：接入規格，未改動原生 App，未取代任何正式地圖。** 本次工作環境只有網頁預覽原始碼，未能讀取到正式 App repo；亦未核實兩端目前鎖定嘅 SDK 版本。先從可回退嘅測試版驗收，唔好將公開網站本身當成 App 後端。

## 先換畫面，唔換現有功能

| 入口 | 接入方法 |
| --- | --- |
| iOS 避曬／跟車、Android Flutter 3D | 過往 Codex 記錄顯示兩邊已有 Mapbox 原生 GeoJSON / GLB 圖層。先喺呢個入口加「澳門 3D」功能旗標，沿用現有地圖手勢、鏡頭控制、車輛模型及資料管線，只接新嘅城市外觀圖層。 |
| 其他地圖入口（包括仍用 MapKit 或其他底圖嘅畫面） | 唔好直接換成 WebView。若最終要共用同一畫風，逐個入口盤點實際 renderer，先用同一套站點、停車場、ETA、選取及鏡頭協定做原生 adapter，再逐個替換。MapKit 唔會直接讀 Mapbox Model Layer 或 Mapbox Style。 |
| 公開導覽網頁 | 網頁繼續做瀏覽同導覽。可共用鏡位 ID、經緯度及介紹，但 App 只喺用戶進入導覽／探索模式時啟用導覽 UI；跟車、找車站或巡航唔應被定點飛行打斷。 |

保留正式 App 現有資料來源及點選行為：定位權限、跟車及回到目前位置、巴士 ETA／路線／方向／站序、輕軌、停車位與巡航、交通消息、收藏、深連結、既有 sheet／搜尋及日夜設定。街道模型同站牌只係外觀，不提供班次或可導航資料；唔應攔住原有可點擊 marker。CarPlay 繼續用既有介面，唔納入今次替換。

## 共用資產，不共用網頁 runtime

- 同一版本嘅 `city/manifest.json`、`city/<id>.glb`、`city/<id>.json` 同 `roadside.json` 一起發佈。App 端適宜另外加版本化 schema 和雜湊（現有 manifest 已有 `assetRevision` 和位元組大小，但未有每檔雜湊）；由 App CDN 私有／已清權資產分發，唔直接依賴公開站或 GitHub Pages。核對 HTTP 錯誤／大小／雜湊，且只允許白名單 HTTPS 主機。Mapbox 客戶端 token 按平台配置，唔將既有網站 token 複製到 App 或公開 repo。
- `tiles` 同 `landmarks`：`id`、`anchor`、`bounds`、`count`、`bytes`；座標為 WGS84 `[lng, lat]`，bounds 為 `[west, south, east, north]`；同 ID GeoJSON 係被替換建築嘅精確輪廓。GLB 為本地米制、Y 向上。一般模型對地錨定；有 `terrainAsset` 時，開地形才用該海平面基準版本，唔再加 terrain elevation。只有資料及參照基準已齊先替換；失敗／斜坡未對位時保留原樓。
- `night` 以 `parentId` 連返同版本底模，唔可獨立顯示；有 `terrainAsset` 嘅夜景需跟底模一同切換。樓腳柔光沿已載入建築輪廓貼地，日間關閉；窗燈及街燈係裝飾圖層，唔係額外功能。街道設施和季節佈置應按鏡頭近距離顯示。
- `transport`、`stations`、`roadside.json` 屬靜態視覺補充。模型名稱含 `asset` 時，`stationAsset` 使用 `stations/`，其他使用 `imports/`；`heading` 同 `anchor` 用現成路段做跨平台方向驗證。按 viewport 揀 `roadside` 格，去重共用模型 URL。日景唔請求夜景 GLB，離開鏡位取消過期請求。App 可以沿用自己已授權嘅巴士站／車輛資產；未清權素材唔隨公開 repo 發佈。

## 原生渲染與失敗回退

1. 先核對兩端鎖定嘅 SDK（Android 同 Flutter wrapper 分開），用一幢樓、一個路燈及一個 live marker 做小樣。Mapbox 原生可用 GeoJSON Point + Model Layer；Standard 嘅實際圖層次序、`clip` scope、地形基準、透明材質、夜間發光需按各端支援驗證，唔照抄 GL JS 寫法。官方：[iOS Model Layer](https://docs.mapbox.com/ios/maps/examples/3D-model-layer/) · [Android Model Layer](https://docs.mapbox.com/android/maps/examples/3D-model-layer/) · [Standard 樣式與 clip](https://docs.mapbox.com/map-styles/guides/standard-styles/)。
2. 配對載入輪廓同 GLB：驗證下載、確認 SDK 已成功載入及定位模型，再局部 clip 原版建築。若該 SDK 唔支援所需 scope，或者未能確認模型 ready，保留 stock，唔應全區關閉建築硬蓋。切樣式、退出探索、模型失敗或回到原版時，先取消相關 mask，再卸載裝飾資產。新舊資料層分開命名，唔覆寫業務資料 source。
3. 由小範圍開始（議事亭、西灣湖、路環）。可參考網頁每個鏡位最多 9 個普通建築 chunk、總 GLB 約 6.5 MB 作初期傳輸上限，但呢個唔係 GPU 記憶體預算。量度後調低細節、貼圖、地形陰影及夜景用量，唔一開始打包全澳入 APK／IPA。
4. 以版本化功能旗標推出：開發機 → 測試版 → 小比例，保留即時停用同手動返回原版入口。弱網、離線、舊裝置、地圖 SDK 錯誤或資產版本不一致時，回退現有 renderer／樣式，唔重置已選車輛、站點、路線、縮放或位置。失敗事件記錄平台、資產版本、原因及耗時，避免記錄精確用戶位置、token 或完整私人網址。

## 切換正式預設之前

- [ ] iPhone 同 Android 實機（包括較舊／低記憶體 Android）逐個比較南灣、西灣湖、路環；測快速放大、縮小、傾斜、移動、日夜、地形及上／下橋。唔可有甩樓、牆面互相閃、街燈浮起或原生定位誤位。
- [ ] 回歸定位授權、跟車／取消跟車、車輛與站點點選、各種 sheet、深連結及回到 App 後嘅鏡頭；營運資料有獨立失效提示，唔以裝飾遮擋錯誤。
- [ ] 比較同一場景、同一裝置嘅冷啟動首個可操作畫面、首次模型可見時間、滑動 p95 frame time、峰值記憶體與網絡用量；需先同現行版定基線，無崩潰／記憶體回收重啟，核心操作無回歸，先可擴量。測斷網、慢網、GLB 404／解碼失敗、地形未就緒及中途棄用。
- [ ] 驗證 remotely disable 同手動原版切換，無須重新安裝；保留 Mapbox／OSM 署名，以及用戶提供素材嘅使用授權清單。

下一步需可讀到正式 iOS／Android checkout，同確認首個要換嘅 App 入口。建議先接既有避曬／跟車 3D，唔好同一版一次取代所有地圖。

## 導覽鏡位交接檔

`dist/tour-scenes.v1.json` 係網頁六個導覽鏡位嘅純 JSON 版本（WGS84、手動切站、日夜 preset），iOS／Android 可以解碼後套入自己已授權嘅 renderer。佢唔會接管 live route、定位、車輛狀態或原生導航。更新網頁鏡位後執行 `node tools/export-tour-contract.mjs`，CI 用 `--check` 核對。
