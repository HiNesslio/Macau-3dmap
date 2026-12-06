# 澳門夜遊 · 公開網頁套件

Mapbox 互動遊覽，包含南灣、西灣湖同路環老街。網頁原始碼同預先生成嘅模型分開存放；唔需要 Node 套件安裝或重新下載資料先可以睇地圖。

## 本機開啟

1. 複製 `dist/mapbox-config.example.js` 去 `dist/mapbox-config.js`。
2. 喺新檔填入自己 Mapbox 帳戶嘅 **public token（pk.）**，只授權需要嘅網域；唔好放 secret token 或實際 token 入公開 Git。Mapbox 底圖仍需網絡同帳戶。
3. 在專案根目錄執行 `python3 -m http.server 8080 --directory dist`，再開 `http://localhost:8080/`。唔好直接雙擊 index.html。
4. GitHub Pages 或其他靜態主機嘅網站根目錄用 `dist/`。如果用 GitHub Pages，透過 Actions 把 `dist`（包括部署時生成嘅公開 token 設定）上載做 Pages artifact。所有模型網址用相對路徑，可放喺 repository 子路徑。用 [Mapbox token 管理指引](https://docs.mapbox.com/help/dive-deeper/access-tokens/) 設定 URL restrictions。

## 內容及授權

見 [模型清單](models.md) 與 [授權](../LICENSE.md)。
