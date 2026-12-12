# GLB 模型索引

原有 860 個 GLB：391 個地圖建築分區、27 個地標、16 個輕軌站模型、414 個獨立夜間燈光分區或模型，另有 12 個街道、季節佈置及共用夜間 GLB。夜間資產是疊加層，不一定可獨立渲染。

另有 2 個獨立的 [精細版地標 GLB](../dist/refined/README.md)，不屬於預設導覽載入清單。

## 地標

| 地標 | GLB |
| --- | --- |
| 葡京酒店 | [m-lisboa](../dist/city/m-lisboa.glb) |
| 新葡京 | [m-grand](../dist/city/m-grand.glb) |
| 中國銀行大廈 | [m-bank](../dist/city/m-bank.glb) |
| 澳門威尼斯人 | [m-venetian](../dist/city/m-venetian.glb) |
| 澳門倫敦人 | [m-londoner](../dist/city/m-londoner.glb) |
| 澳門巴黎人 | [m-parisian](../dist/city/m-parisian.glb) |
| 澳門銀河 | [m-galaxy](../dist/city/m-galaxy.glb) |
| 永利澳門 · 表演湖 | [m-wynnMacau](../dist/city/m-wynnMacau.glb) |
| 媽閣廟 | [m-ama](../dist/city/m-ama.glb) |
| 東望洋燈塔與炮台 | [m-guia](../dist/city/m-guia.glb) |
| 龍環葡韻 | [m-taipa-houses](../dist/city/m-taipa-houses.glb) |
| 皇朝觀音像 | [m-kun-iam](../dist/city/m-kun-iam.glb) |
| 路環聖方濟各聖堂 | [m-coloane-chapel](../dist/city/m-coloane-chapel.glb) |
| 西灣湖 · 民國大馬路 | [m-saiVan](../dist/city/m-saiVan.glb) |
| 主教山聖堂 | [m-penha](../dist/city/m-penha.glb) |
| 外港客運碼頭 | [m-outer-harbour-ferry](../dist/city/m-outer-harbour-ferry.glb) |
| 氹仔客運碼頭 | [m-taipa-ferry-terminal](../dist/city/m-taipa-ferry-terminal.glb) |
| 內港客運碼頭 | [m-inner-harbour-ferry](../dist/city/m-inner-harbour-ferry.glb) |
| 澳門國際機場客運大樓 | [m-macau-airport](../dist/city/m-macau-airport.glb) |
| 青茂口岸 | [m-qingmao-port](../dist/city/m-qingmao-port.glb) |
| 橫琴口岸 | [m-hengqin-port](../dist/city/m-hengqin-port.glb) |
| 關閘邊檢大樓 | [m-barrier-terminal](../dist/city/m-barrier-terminal.glb) |
| 澳門旅遊塔 | [原版 macau-tower](../dist/imports/macau-tower.glb) · [精細版](../dist/refined/macau-tower.glb) |
| 大三巴牌坊 | [原版 ruins-st-pauls](../dist/imports/ruins-st-pauls.glb) · [精細版](../dist/refined/ruins-st-pauls.glb) |
| 關閘拱門 | [barrier-gate](../dist/imports/barrier-gate.glb) |
| 澳門科學館 | [science-refined](../dist/imports/science-refined.glb) |
| 議事亭前地 | [senado-facades](../dist/imports/senado-facades.glb) |

## 輕軌車站

| 車站 | GLB |
| --- | --- |
| 媽閣 | [lrt-barra](../dist/stations/lrt-barra.glb) |
| 海洋 | [lrt-ocean](../dist/stations/lrt-ocean.glb) |
| 馬會 | [lrt-jockey-club](../dist/stations/lrt-jockey-club.glb) |
| 運動場 | [lrt-stadium](../dist/stations/lrt-stadium.glb) |
| 排角 | [lrt-pai-kok](../dist/stations/lrt-pai-kok.glb) |
| 路氹西 | [lrt-cotai-west](../dist/stations/lrt-cotai-west.glb) |
| 蓮花（氹仔線） | [lrt-taipa-lotus](../dist/stations/lrt-taipa-lotus.glb) |
| 蓮花（橫琴線） | [lrt-lotus-hengqin](../dist/stations/lrt-lotus-hengqin.glb) |
| 協和醫院 | [lrt-taipa-hospital](../dist/stations/lrt-taipa-hospital.glb) |
| 石排灣 | [lrt-seac-pai-van](../dist/stations/lrt-seac-pai-van.glb) |
| 東亞運 | [lrt-east-asian-games](../dist/stations/lrt-east-asian-games.glb) |
| 路氹東 | [lrt-cotai-east](../dist/stations/lrt-cotai-east.glb) |
| 科大 | [lrt-must](../dist/stations/lrt-must.glb) |
| 機場 | [lrt-airport](../dist/stations/lrt-airport.glb) |
| 氹仔碼頭 | [lrt-taipa-ferry-terminal](../dist/stations/lrt-taipa-ferry-terminal.glb) |
| 橫琴 | [lrt-hengqin](../dist/stations/lrt-hengqin.glb) |

## 街道設施

- [巴士站亭](../dist/imports/bus_stop.glb)、[站牌](../dist/imports/bus_stop_pole.glb)、[M277 站牌](../dist/imports/bus_stop_pole_m277.glb)。
- [路燈](../dist/imports/street_lamp.glb)、[闊葉樹](../dist/imports/tree_broadleaf.glb)、[針葉樹](../dist/imports/tree_conifer.glb)。
- [議事亭前地噴水池](../dist/imports/senado-fountain.glb)、[節慶佈置](../dist/imports/senado-christmas.glb)。
- 共用的站亭、站牌及路燈夜間資產在 [dist/imports](../dist/imports)。佈置位置見 [roadside.json](../dist/city/roadside.json)。

## 發佈範圍

Mapbox 底圖與預烘焙的高程版本不重新分發；額外的輕軌軌道匯入件也不在這次發佈範圍。輕軌站模型仍包含在庫內。

[來源及授權](../ATTRIBUTION.md) · [GLB 檔案校驗](../SHA256SUMS.txt)
