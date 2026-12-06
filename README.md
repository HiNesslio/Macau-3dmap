# Macau-3dmap · 遊覽澳門

沿着南灣看城景、在西灣湖散步，再到路環老街。這是澳泊的 3D 澳門導覽網頁與 GLB 模型庫。

[**遊覽澳門 ↗**](https://parkgo-senado-3d.chi-lio.chatgpt.site/) · [瀏覽模型清單](docs/models.md) · [本機開啟](#本機開啟)

[![澳泊 3D 夜景預覽：南灣沿岸的樓宇與窗燈](dist/tour-night-poster.webp)](https://parkgo-senado-3d.chi-lio.chatgpt.site/)

## 走一趟澳門

選擇 **澳門夜遊** 或 **日間散步**，逐站移動鏡頭，也可以直接拖動地圖自由探索。網頁以 Mapbox 顯示底圖，以 Three.js 將澳泊的地標、建築及輕軌車站模型放到地圖上。

| 想做甚麼 | 從這裡開始 |
| --- | --- |
| **挑一個地標模型** | [地標及輕軌車站索引](docs/models.md)，附 GLB 連結 |
| **批量載入模型** | [資產清單（JSON）](dist/city/manifest.json)、[檔案驗證（SHA-256）](SHA256SUMS.txt) |
| **重現六個導覽鏡位** | [日夜導覽設定](dist/tour-scenes.v1.json) |

## 本機開啟

下載並解壓原始碼後，在專案根目錄執行：

```sh
cp dist/mapbox-config.example.js dist/mapbox-config.js
python3 -m http.server 8080 --directory dist
```

在 `dist/mapbox-config.js` 填入你自己的 Mapbox **公開 token**，再開啟 [localhost:8080](http://localhost:8080/)。GLB 可單獨下載；只有載入線上底圖才需要 Mapbox。詳見[部署及 token 設定](docs/run-and-deploy.md)。

## 資料來源與授權

建築及地理資料來自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。Mapbox 底圖不隨套件分發。庫內包括科學館、議事亭前地，以及巴士站、路燈、樹木等街道設施。Mapbox 預烘焙高程及額外的輕軌軌道匯入件不在這次發佈範圍。澳泊原創 GLB 採 CC BY 4.0，自有網頁程式碼採 MIT。詳見[授權](LICENSE.md)、[來源](ATTRIBUTION.md)與[發佈範圍](docs/models.md#發佈範圍)。
