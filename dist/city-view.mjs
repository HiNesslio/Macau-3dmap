import {mountTour} from './tour-guide.mjs?v=macau-guide-v29';
import {BUILDING_SPILL_IDS,buildingSpillLayers,buildingSpillOpacity} from './building-ground-light.mjs?v=macau-port-lights-v28';
import {nearbyRoadside,roadsideGlow} from './roadside-index.mjs?v=macau-port-lights-v28';
import {ROAD_GLOW_SOURCE,ROAD_GLOW_LAYER,glowFeatures,glowLayer,glowOpacity} from './road-glow.mjs?v=macau-port-lights-v28';
import {makeTerrain} from './terrain-mode.mjs?v=macau-port-lights-v28';
export const SCENES={
 campusNight:{center:[113.54495,22.12235],pitch:55,bearing:21,zoom:17.65},
 taipaNight:{center:[113.55166,22.15562],pitch:57,bearing:24,zoom:17.35},
 coloaneNight:{center:[113.55127,22.11772],pitch:52,bearing:63,zoom:17.92},
 penha:{center:[113.53522,22.18687],pitch:55,bearing:-68,zoom:18.27},
 saiVan:{center:[113.53410,22.18359],pitch:61,bearing:-33,zoom:16.60},
 saiVanNight:{center:[113.53410,22.18359],pitch:61,bearing:-33,zoom:16.60},
 saiVanShore:{center:[113.53494,22.18510],pitch:54,bearing:-38,zoom:18.13},
 wynnMacau:{center:[113.54588,22.18843],pitch:55,bearing:91,zoom:17.33},
 wynnEncore:{center:[113.54766,22.18788],pitch:48,bearing:-107,zoom:16.98},
 // Look over low ground TOWARD the summit, rather than orbiting above it.
 guiaRidge:{center:[113.5520,22.19467],pitch:83,bearing:-47,zoom:17.50},
 coloaneRidge:{center:[113.57215,22.12267],pitch:84,bearing:-101,zoom:16.10},
 guia:{center:[113.54968,22.19656],pitch:53,bearing:-28,zoom:18.65},
 guiaLantern:{center:[113.549707,22.196435],pitch:61,bearing:-32,zoom:19.50},
 'kun-iam':{center:[113.55210,22.18590],pitch:43,bearing:154,zoom:18.95},
 kunIamHarbour:{center:[113.55207,22.18599],pitch:45,bearing:46,zoom:18.23},
 guiaTerrace:{center:[113.54972,22.19654],pitch:37,bearing:120,zoom:18.60},
 'taipa-houses':{center:[113.55988,22.15400],pitch:48,bearing:-27,zoom:18.28},
 taipaVerandas:{center:[113.559850,22.154031],pitch:63,bearing:-30,zoom:19.70},
 'coloane-chapel':{center:[113.55125,22.11697],pitch:48,bearing:104,zoom:19.12},
 coloaneVillage:{center:[113.55118,22.11652],pitch:54,bearing:77,zoom:18.25},
 coloaneWaterfront:{center:[113.55117,22.11697],pitch:33,bearing:85,zoom:18.37},
 manduco:{center:[113.53461,22.18992],pitch:61,bearing:20,zoom:18.95},
 iaohon:{center:[113.54970,22.21156],pitch:58,bearing:-24,zoom:18.45},
 haksavan:{center:[113.55058,22.20968],pitch:56,bearing:34,zoom:18.66},
 sanMeiCourt:{center:[113.55076,22.20941],pitch:37,bearing:67,zoom:19.42},
 wengHoi:{center:[113.54278,22.20825],pitch:49,bearing:25,zoom:18.61},
 faichikei:{center:[113.54422,22.20859],pitch:57,bearing:48,zoom:18.53},
 amizade:{center:[113.54622,22.19013],pitch:59,bearing:-26,zoom:18.95},
 busBarra:{center:[113.529259,22.1846684],pitch:49,bearing:-26,zoom:19.35},
 busGarden:{center:[113.5392526,22.1903702],pitch:47,bearing:18,zoom:19.35},
 busNape:{center:[113.5478595,22.1872509],pitch:47,bearing:-20,zoom:19.35},
 busColoaneNight:{center:[113.55174,22.11821],pitch:61,bearing:23,zoom:19.2},
 busColoane:{center:[113.5516595,22.1181661],pitch:47,bearing:-25,zoom:19.35},
 scienceStreet:{center:[113.55667,22.18613],pitch:49,bearing:-129,zoom:17.7},
 scienceAbove:{center:[113.55679,22.18619],pitch:26,bearing:37,zoom:17.85},
 railTaipa:{center:[113.55786,22.14509],pitch:48,bearing:32,zoom:16.82},
 railTransfer:{center:[113.5621,22.13905],pitch:49,bearing:-32,zoom:17.08},
 senadoModel:{center:[113.53987,22.19379],pitch:54,bearing:-18,zoom:17.95},
 bankFront:{center:[113.54318,22.18985],pitch:52,bearing:-8,zoom:17.04},
 bankAerial:{center:[113.54287,22.18987],pitch:32,bearing:128,zoom:16.89},
 lisboaStreet:{center:[113.54443,22.18983],pitch:58,bearing:-27,zoom:17.55},
 lisboaRoof:{center:[113.54444,22.18990],pitch:29,bearing:134,zoom:17.45},
 grandFront:{center:[113.54341,22.19085],pitch:56,bearing:7,zoom:16.63},
 grandSide:{center:[113.54339,22.19094],pitch:40,bearing:94,zoom:16.63},
 roofHarbour:{center:[113.53675,22.1979],pitch:28,bearing:18,zoom:17.8},
 roofNorth:{center:[113.5499,22.2116],pitch:34,bearing:-21,zoom:17.6},
 roofTaipa:{center:[113.55722,22.15330],pitch:29,bearing:-14,zoom:17.8},
 southBayNight:{center:[113.54487,22.18948],pitch:54,bearing:20,zoom:16.43},
 'ama-temple':{center:[113.531205,22.18612],pitch:51,bearing:78,zoom:19.0},
 historic:{center:[113.53985,22.19353],pitch:56,bearing:31,zoom:17.7},
 rosary:{center:[113.54038,22.19476],pitch:57,bearing:-12,zoom:18.80},
 felicidade:{center:[113.53758,22.19435],pitch:59,bearing:-17,zoom:18.75},
 tonglau:{center:[113.53649,22.19543],pitch:59,bearing:40,zoom:18.15},
 residence:{center:[113.55268,22.18809],pitch:57,bearing:-30,zoom:17.5},
 glass:{center:[113.55202,22.18856],pitch:59,bearing:-35,zoom:17.65},
 hotel:{center:[113.56044,22.14714],pitch:54,bearing:24,zoom:16.55}
};
export const LIMITS={chunks:9,bytes:6_500_000,zoom:16.15,landmarkZoom:13.65,landmarks:7};
export const TYPES={historic:'歷史低層',tonglau:'舊區唐樓',residence:'現代住宅塔樓',glass:'玻璃商廈',hotel:'酒店度假村',neutral:'一般樓宇'};
const heritageCameras=new Set(['guiaRidge','guia','guiaTerrace','guiaLantern','kun-iam','kunIamHarbour','taipa-houses','taipaVerandas','coloane-chapel','coloaneWaterfront','coloaneVillage']);
const maskSource='parkgo-city-masks',modelSource='parkgo-city-points',clipLayer='parkgo-city-clip',modelLayer='parkgo-city-model',inspectLayer='parkgo-city-inspect',stationSource='parkgo-visible-stations',stationLayer='parkgo-station-labels',busSource='parkgo-visible-bus-stops',busLayer='parkgo-bus-stop-dots';
const ridgeScene=k=>k==='guiaRidge'||k==='coloaneRidge';
const saiVanScene=k=>k==='saiVan'||k==='saiVanNight'||k==='saiVanShore'||k==='penha';
export const OLD_QUARTERS={manduco:'下環街',iaohon:'祐漢',haksavan:'黑沙環',faichikei:'筷子基'};
const oldQuarterScene=k=>k==='sanMeiCourt'||k==='wengHoi'||Object.hasOwn(OLD_QUARTERS,k);
// These scene bookmarks have individually modelled decks or stepped ground.
const nightScene=k=>k.endsWith('Night');
const flatScene=k=>oldQuarterScene(k)||['southBayNight','taipaNight','coloaneNight','campusNight'].includes(k)||k==='ama-temple'||k==='wynnMacau'||k==='wynnEncore';
const nightLayer='parkgo-night-accents',nightSource='parkgo-night-points';
const modelSeaLayer='parkgo-city-model-sea',nightSeaLayer='parkgo-night-accents-sea';
const groundFilter=['!=',['get','absolute'],true],seaFilter=['==',['get','absolute'],true];
const NIGHT_BUDGET=2_050_000;
export const MODEL_TILING={maxzoom:14,buffer:128};
const safeBytes=p=>Math.max(p.bytes,p.terrainBytes||0);
const assetKey=p=>p.asset||p.id;
const lightModes={
 day:{strength:0,opacity:0,base:0,fog:['#e1e9e8','#b9d6e6','#b9d6e6',0]},
 dusk:{strength:.78,opacity:.82,base:.045,fog:['#b7a3b5','#6d7fab','#536787',.08]},
 night:{strength:1,opacity:1,base:.105,fog:['#2f3e62','#1c284c','#111b37',.17]}
};
const mountainScene=k=>k.startsWith('guia')||ridgeScene(k);
export function frameRidge(camera,height){
 // Compensate for the map's height to keep the viewpoint at comparable
 // ground distance on a compact phone and a large desktop.
 return {...camera,zoom:camera.zoom+Math.log2(Math.max(350,Math.min(900,height||540))/540)};
}
export function frameSouthBay(camera,width){
 // Turn a narrow viewport down the length of the waterfront. A desktop
 // can use a broader angle; both keep the planned residential LOD.
 return width>0&&width<470?{...camera,bearing:-12,pitch:46,zoom:16.16}:camera;
}
export const BUS_ZOOM=17.8;
// GeoJSON is converted to vector-tile features; keep the property scalar.
const headingStyle=['match',['number',['get','headingSlot'],0],
 ...Array.from({length:72},(_,i)=>[i-36,['literal',[0,0,(i-36)*5]]]).flat(),['literal',[0,0,0]]];
export const headingSlot=deg=>((Math.round((deg||0)/5)+36)%72+72)%72-36;
const fc=features=>({type:'FeatureCollection',features});
const boundary=(b,c)=>b[0]<=c[2]&&c[0]<=b[2]&&b[1]<=c[3]&&c[1]<=b[3];
const dist=(c,a)=>((c[0]-a[0])*.925)**2+(c[1]-a[1])**2;
export function chooseNightPacks(city,parents,preset,rejected=new Set(),cap=NIGHT_BUDGET){
 if(preset==='day'||cap<=0)return [];
 cap=Math.min(cap,NIGHT_BUDGET);
 const included=new Map(parents.map((p,i)=>[p,i])),assets=new Set();
 const priority=p=>p.parentId.startsWith('m-')?0:p.kind==='streetFurniture'?1:2;
 return (city.night||[]).filter(p=>included.has(p.parentId)).sort((a,b)=>priority(a)-priority(b)||(included.get(a.parentId)??1e3)-(included.get(b.parentId)??1e3)).filter(p=>{
  if(!included.has(p.parentId)||rejected.has(p.id)||rejected.has(p.asset)||rejected.has(p.terrainAsset)||!(p.bytes>0))return false;
  const key=assetKey(p), extra=assets.has(key)?0:safeBytes(p);
  if(extra>cap)return false;
  cap-=extra;assets.add(key);return true;
 });
}
// Share assets across instances. Day, wider views, and transports that
// cannot appear at this zoom must not reserve their bytes.
export function reserveNightBytes(city,viewport,preset,zoom=18){
 if(preset==='day')return 0;
 const pad=viewport.map((x,i)=>x+(i<2?-.0016:.0016));
 const assets=new Map((city.night||[]).filter(p=>p.bounds&&boundary(p.bounds,pad)&&
  !(p.kind==='streetFurniture'&&zoom<16.55)&&!(/^b\d/.test(p.parentId)&&zoom<LIMITS.zoom)).map(p=>[assetKey(p),safeBytes(p)]));
 return Math.min(NIGHT_BUDGET,[...assets.values()].reduce((a,b)=>a+b,0));
}
export function choosePacks(city,c,viewport,z,rejected=new Set(),maxBytes=LIMITS.bytes){
 if(z<LIMITS.landmarkZoom)return [];
 const p=z<LIMITS.zoom?.0016:.00115;
 const pad=viewport.map((x,i)=>x+(i<2?-p:p));
 const near=arr=>arr.filter(t=>!rejected.has(t.id)&&boundary(t.bounds,pad)).sort((a,b)=>Number(boundary(b.bounds,viewport))-Number(boundary(a.bounds,viewport))||dist(c,a.anchor)-dist(c,b.anchor)||a.id.localeCompare(b.id));
 const tiles=z>=LIMITS.zoom?near(city.tiles):[];
 const closest=tiles.find(x=>boundary(x.bounds,viewport)&&safeBytes(x)<=maxBytes);
 const entries=[];let n=0,size=0;
 for(const x of near(city.landmarks)){
  if(entries.length>=LIMITS.landmarks)break;
  if(size+safeBytes(x)+(closest?safeBytes(closest):0)<=maxBytes){entries.push(x);size+=safeBytes(x);}
 }
 if(z>=LIMITS.zoom){
  for(const a of tiles){
   if(n===LIMITS.chunks)break;
   if(size+safeBytes(a)>maxBytes)continue;
   entries.push(a);n++;size+=safeBytes(a);
  }
 }
 return entries;
}
export function chooseOverlay(city,c,viewport,z,{rail=false,season=false,bus=true,rejected=new Set(),bytes=1_850_000}={}){
 if(z<16.55||bytes<=0)return [];
 const pad=viewport.map((x,i)=>x+(i<2?-.00055:.00055));
 const busPad=viewport.map((x,i)=>x+(i<2?-.00012:.00012));
 const found=(city.transport||[]).filter(p=>!rejected.has(p.id)&&!rejected.has(p.asset)&&boundary(p.bounds,p.group==='bus'?busPad:pad)&&
 (p.group==='bus'&&bus&&z>=BUS_ZOOM||p.group==='street'||p.group==='season'&&season||(p.group==='rail'||p.group==='station')&&rail));
 const own=p=>Math.max(p.bounds[0]-c[0],0,c[0]-p.bounds[2])**2+Math.max(p.bounds[1]-c[1],0,c[1]-p.bounds[3])**2;
 const priority=p=>p.group==='station'?0:p.group==='season'||p.id==='senado-fountain'?1:p.group==='bus'?2:3;
 const entries=[],assets=new Set();let size=0,busCount=0,trees=0,lamps=0,others=0;
 for(const p of found.sort((a,b)=>priority(a)-priority(b)||own(a)-own(b)||dist(c,a.anchor)-dist(c,b.anchor)||a.id.localeCompare(b.id))){
  const isBus=p.group==='bus';
  const isTree=p.asset==='tree_broadleaf'||p.asset==='tree_conifer',isLamp=p.asset==='street_lamp';
  if(isBus?busCount>=14:isTree?trees>=(z>=17.4?58:24):isLamp?lamps>=(z>=17.4?34:12):others>=28)continue;
  const key=assetKey(p),extra=assets.has(key)?0:safeBytes(p);
  if(size+extra>bytes)continue;
  if(isBus)busCount++;else if(isTree)trees++;else if(isLamp)lamps++;else others++;
  entries.push(p);assets.add(key);size+=extra;
 }
 return entries;
}
// A packed GLB has one base. Its local heights cannot follow a steep slope.
export function groundPlacement(pack,sample){
 if(pack.terrainAsset)return 0;
 const base=sample(pack.anchor);
 if(!Number.isFinite(base))return null;
 // Individually ground-fitted models use the native anchor; never add a second lift.
 // Guia also retains its original unraised courtyard geometry.
 if(pack.slug==='guia'||pack.group==='bus'||pack.terrainFit==='anchored')return 0;
 const [w,s,e,n]=pack.bounds;
 const grid=[0,.5,1];
 const z=grid.flatMap(i=>grid.map(j=>sample([w+i*(e-w),s+j*(n-s)])));
 if(z.some(v=>!Number.isFinite(v)))return null;
 return z.every(v=>Math.abs(v-base)<=3.5)?0:false;
}
export function describe(r,manifest){
 if(r.height_source==='transit')return (r.name||'輕軌站')+' · 參考實景重建 · 高度為示意';

 if(r.height_source==='landmark'){const m=manifest.landmarks.find(v=>v.slug===r.kind);
   return m?m.name+' · '+m.subtitle+'（風格模型）':'地標風格模型';
 }
 const kind=TYPES[r.kind]||'一般樓宇';
 const detail={manduco:'下環 · 窄面街舖與金屬簷篷',iaohon:'祐漢 · 鐵窗花與整列封露台',haksavan:'黑沙環 · 服務露台與混色磁磚',faichikei:'筷子基 · 淺綠馬賽克與橫向樓板',coloanePastel:'路環低層小屋 · 按街景配色演繹',rosary:'手製巴洛克立面',mercy:'手製券廊',senado:'手製石窗框',felicidade:'福隆新街木窗與簷篷',innerharbour:'舊區鐵欄與騎樓',napePink:'皇朝住宅露台',napeIvory:'皇朝住宅露台',napeBlue:'皇朝住宅露台'}[r.style_detail];
 const roof={clay:'赤陶瓦',darkTile:'深色瓦面',blueMetal:'藍灰波紋板',greenMetal:'灰綠波紋板',warmFlat:'暖色平頂',coolFlat:'淺色平頂',roseFlat:'磚紅平頂',greenDeck:'灰綠平台'}[r.roof];
 const shape={gable:'雙斜頂',shed:'單斜頂'}[r.roof_shape];
 const quality={height:'OSM 標註高度',levels:'按標註樓層推算',estimated:'高度估算'}[r.height_source];
 return [r.name||kind,r.name?kind:null,r.height!=null?Number(r.height).toLocaleString('zh-Hant')+' 米':null,quality,detail,roof?'生成屋頂：'+roof+(shape?' · '+shape:''):null].filter(Boolean).join(' · ');
}
export async function start({document,window,fetch,location}){
 const $=id=>document.getElementById(id);
 const note=s=>{$('map-note').textContent=s};
 const tour=mountTour($('tour-guide'),(stop,preset)=>{
  lightPreset=preset;applyLight();
  if(map){jump(stop.scene);void refresh();}
  try{if(window.history?.replaceState)window.history.replaceState(null,'','#'+stop.scene);}catch{}
 });
 const directory=$('all-spots');
 document.querySelector?.('.tour-top-link')?.addEventListener('click',()=>{if(directory)directory.open=true;});
 const error=s=>{$('map-error').textContent=s;$('map-error').hidden=!s};
 const rev='macau-port-lights-v28';
 const url=(id,ext)=>new URL('./city/'+id+'.'+ext+'?v='+rev,location.href).href;
 const absolute=p=>!!(terrain?.active&&p.terrainAsset);
 const modelUrl=p=>absolute(p)?url(p.terrainAsset,'glb'):p.asset?new URL((p.stationAsset?'./stations/':'./imports/')+p.asset+'.glb?v='+rev,location.href).href:url(p.id,'glb');
 const modelFeature=p=>({type:'Feature',geometry:{type:'Point',coordinates:p.anchor},
  properties:{uri:modelUrl(p),pack:p.id,headingSlot:headingSlot(p.heading),absolute:absolute(p)}});
 const fmt=n=>n.toLocaleString('zh-Hant');
 const catalog=fetch(url('manifest','json')).then(r=>{if(!r.ok||r.redirected)throw Error('catalog');return r.json()});
 const sceneButtons=[...document.querySelectorAll('[data-scene]')];
 const lightButtons=[...document.querySelectorAll('[data-light-preset]')].filter(el=>Object.hasOwn(lightModes,el.dataset.lightPreset));
 let lightPreset='day',nightParents=[],dayBytes=0,nightIds='',roadsideData,activeRoadsideLights=[];
 let manifest, map, ready=false, mode='stock', lastScene='historic', generation=0, visible='', lastError='', activeRequested=[];
 const rejected=new Set(), jsonCache=new Map(), landmarkButtons=[];
 const terrainBtn=$('terrain-toggle'),terrainHill=$('terrain-hill'),terrainNote=$('terrain-note');
 let terrain,retryGround=false,readyGround=false;
 const galleryBtn=$('gallery-toggle'),busBtn=$('bus-toggle'),busDetail=$('bus-detail'),railBtn=$('rail-toggle'),seasonBtn=$('season-toggle'),cleanBtn=$('clean-toggle'),stationPicker=$('station-picker'), stationLink=$('station-model-link'),stationDetail=$('station-detail');
 let rail=false,season=false,clean=false,bus=true,gallery=false;
 function syncBuildingSpill(){
  if(!ready)return;
  const show=mode==='custom'&&lightPreset!=='day';
  for(const [i,id] of BUILDING_SPILL_IDS.entries())if(map.getLayer(id)){
   map.setLayoutProperty(id,'visibility',show?'visible':'none');
   map.setPaintProperty?.(id,'line-opacity',buildingSpillOpacity(lightPreset,!!i));
  }
 }
 function syncNight(){
  if(!ready||!map.getLayer(nightLayer))return;
  syncBuildingSpill();
  const entries=mode==='custom'?chooseNightPacks({night:[...(manifest?.night||[]),...activeRoadsideLights]},nightParents,lightPreset,rejected,Math.min(NIGHT_BUDGET,LIMITS.bytes-dayBytes)):[];
  const ids=entries.map(p=>p.id+'|'+modelUrl(p)).join(',');
  if(ids!==nightIds){
   map.getSource(nightSource).setData(fc(entries.map(modelFeature)));
   const pools=glowFeatures(entries);
   map.getSource(ROAD_GLOW_SOURCE).setData(fc(pools));
   map.setLayoutProperty(ROAD_GLOW_LAYER,'visibility',pools.length?'visible':'none');
   nightIds=ids;
  }
  for(const layer of [nightLayer,nightSeaLayer])map.setLayoutProperty(layer,'visibility',ids?'visible':'none');
 }
 function applyLight(){
  const config=lightModes[lightPreset];
  document.body.dataset.lightPreset=lightPreset;
  for(const b of lightButtons)b.setAttribute('aria-pressed',String(b.dataset.lightPreset===lightPreset));
  if(!ready)return;
  try{map.setConfigProperty('basemap','lightPreset',lightPreset);}catch{}
  const [color,high,space,stars]=config.fog;
  try{map.setFog?.({range:[.75,16],color,'high-color':high,'space-color':space,'horizon-blend':.13,'star-intensity':stars});}catch{}
  if(map.getLayer(ROAD_GLOW_LAYER))map.setPaintProperty?.(ROAD_GLOW_LAYER,'fill-opacity',glowOpacity(lightPreset));
  for(const layer of [modelLayer,modelSeaLayer])if(map.getLayer(layer))map.setPaintProperty?.(layer,'model-emissive-strength',config.base);
  for(const layer of [nightLayer,nightSeaLayer])if(map.getLayer(layer)){
   map.setPaintProperty?.(layer,'model-emissive-strength',config.strength);
   map.setPaintProperty?.(layer,'model-opacity',config.opacity);
  }
  syncNight();
 }
 for(const b of lightButtons)b.onclick=()=>{lightPreset=b.dataset.lightPreset;applyLight();void refresh();};
 const updateBasemap=()=>{
  if(!ready||typeof map.setConfigProperty!=='function')return;
  for(const k of ['show3dBuildings','show3dLandmarks','show3dFacades']){
   try{map.setConfigProperty('basemap',k,mode==='stock'||!clean||!!terrain?.active);}catch{}
  }
 };
 const updateGallery=()=>{
  const on=mode==='custom'&&gallery;
  galleryBtn?.setAttribute('aria-pressed',String(on));
  if(!ready)return;
  for(const k of ['showPointOfInterestLabels','showTransitLabels','showRoadLabels']){
   try{map.setConfigProperty('basemap',k,!on);}catch{}
  }
  for(const layer of [busLayer,stationLayer])map.setLayoutProperty(layer,'visibility',on?'none':'visible');
 };
 if(galleryBtn)galleryBtn.onclick=()=>{
  if(mode==='stock'){gallery=true;setMode('custom');return;}
  gallery=!gallery;showInspector('');updateGallery();
 };
 if(cleanBtn)cleanBtn.onclick=()=>{
  clean=!clean;cleanBtn.setAttribute('aria-pressed',String(clean));
  if(clean&&mode==='stock')setMode('custom');else updateBasemap();
 };
 if(stationPicker)stationPicker.onchange=()=>{if(stationPicker.value)jump(stationPicker.value);};
 function syncStationMarkers(){
  if(!ready||!map.getSource(stationSource))return;
  const data=mode==='custom'&&rail?fc((manifest?.stations||[]).map(p=>({type:'Feature',geometry:{type:'Point',coordinates:p.stationPoint||p.anchor},properties:{name:p.name,route:p.lines.join(' / '),id:p.id,below:p.belowGrade||false}}))):fc([]);
  map.getSource(stationSource).setData(data);
 }

 const syncOverlay=()=>{busBtn?.setAttribute('aria-pressed',String(bus));railBtn?.setAttribute('aria-pressed',String(rail));seasonBtn?.setAttribute('aria-pressed',String(season));};
 if(busBtn)busBtn.onclick=()=>{bus=!bus;syncOverlay();showInspector('');if(bus&&mode==='stock')setMode('custom');else void refresh();};
 if(railBtn)railBtn.onclick=()=>{rail=!rail;syncOverlay();if(rail&&mode==='stock')setMode('custom');else void refresh();};
 if(seasonBtn)seasonBtn.onclick=()=>{season=!season;syncOverlay();if(season&&mode==='stock')setMode('custom');else void refresh();};
 syncOverlay();
 function indicateScene(k){
  for(const b of [...sceneButtons,...landmarkButtons])b.setAttribute('aria-pressed',String((b.dataset.scene||b.dataset.landmark)===k));
 }
 function showInspector(s){
  $('inspection').hidden=!s;$('inspection-text').textContent=s;
 }
 $('inspection-close').onclick=()=>showInspector('');
 function updateMode(){
  const custom=mode==='custom';
  $('stock').setAttribute('aria-pressed',String(!custom));
  $('custom').setAttribute('aria-pressed',String(custom));
  document.body.dataset.buildingMode=mode;
  const elevation=!!terrain?.active;
  cleanBtn?.setAttribute('aria-pressed',String(custom&&clean&&!elevation));
  if(cleanBtn){cleanBtn.disabled=elevation;cleanBtn.title=elevation?'保留斜坡上未貼地嘅原版建築；關閉地形先可全部隱藏。':'';}
  updateBasemap();updateGallery();
  if(!custom)showInspector('');
 }
 function clear(){
  nightParents=[];activeRoadsideLights=[];dayBytes=0;syncNight();
  if(!ready||!visible)return;
  map.setLayoutProperty(clipLayer,'visibility','none');
  for(const layer of [modelLayer,modelSeaLayer])map.setLayoutProperty(layer,'visibility','none');
  map.setLayoutProperty(inspectLayer,'visibility','none');
  map.getSource(maskSource).setData(fc([]));
  map.getSource(modelSource).setData(fc([]));
  map.getSource(busSource)?.setData(fc([]));
  visible='';
 }
 const modelChecks=new Map();
 function checkModel(tile){
  const url=modelUrl(tile);
  if(!modelChecks.has(url)){
   if(modelChecks.size>=85){
    const oldest=[...modelChecks.keys()].find(key=>!/\/imports\/bus_stop(?:_pole(?:_m277)?)?\.glb[?]/.test(key));
    modelChecks.delete(oldest);
   }
   modelChecks.set(url,fetch(url,{method:'HEAD'}).then(head=>{
    if(!head.ok||head.redirected||head.headers?.get('content-type')?.includes('text/html'))throw Error('assets unavailable');
   }).catch(err=>{modelChecks.delete(url);throw err;}));
  }
  return modelChecks.get(url);
 }
 function safeAsset(tile){
  const key=modelUrl(tile), failedKey=absolute(tile)?tile.terrainAsset:tile.id;
  if(jsonCache.has(key))return jsonCache.get(key);
  const job=(async()=>{
   const [r]=await Promise.all([tile.group?null:fetch(url(tile.id,'json')),checkModel(tile)]);
   if(tile.group)return tile.group==='station'?(tile.masks||[]):[];
   if(!r.ok||r.redirected)throw Error('masks unavailable');
   const collection=await r.json();
   if(collection.type!=='FeatureCollection'||collection.features.length!==tile.count)throw Error('invalid mask');
   return collection.features;
  })().catch(()=>{jsonCache.delete(key);rejected.add(failedKey);return null});
  if(jsonCache.size>=55)jsonCache.delete(jsonCache.keys().next().value);
  jsonCache.set(key,job);return job;
 }
 async function refresh(canRetry=true){
  const own=++generation;syncStationMarkers();
  if(!ready||mode!=='custom'){
   activeRequested=[];clear();
   if(ready)note('Mapbox Standard · 原裝建築');
   return;
  }
  if(!manifest)return;
  const b=map.getBounds(), c=map.getCenter(), zoom=map.getZoom();
  const coords=[c.lng,c.lat],extent=[b.getWest(),b.getSouth(),b.getEast(),b.getNorth()];
  if(ridgeScene(lastScene)){
   // At high pitch the bounds can reach the horizon. Keep the custom GLB
   // budget local; the Mapbox basemap and DEM still extend into the distance.
   for(let i=0;i<4;i++){
    const limit=coords[i%2]+(i<2?-.012:.012);
    extent[i]=i<2?Math.max(extent[i],limit):Math.min(extent[i],limit);
   }
  }
  if(terrain?.pending){
   activeRequested=[];clear();note('等高程資料載入，再放置 3D 模型');return;
  }
  const groundRejected=new Set(rejected);
  const nearbyStreet=nearbyRoadside(roadsideData,coords,extent,zoom);
  const transport=nearbyStreet.length?[...manifest.transport,...nearbyStreet]:manifest.transport;
  if(terrain?.active){
   const grid=new Map();
   const sample=coords=>{
    const key=coords.join(',');
    if(!grid.has(key)){
     let z;
     try{z=map.queryTerrainElevation(coords,{exaggerated:false});}catch{}
     grid.set(key,z);
    }
    return grid.get(key);
   };
   const nearby=extent.map((x,i)=>x+(i<2?-.0016:.0016));
   let unresolved=false;
   for(const p of [...manifest.landmarks,...manifest.tiles,...transport]){
    if(groundRejected.has(p.id)||!boundary(p.bounds,nearby))continue;
    if((!p.slug&&!p.group&&zoom<LIMITS.zoom)||(p.group&&zoom<16.55))continue;
    const placement=groundPlacement(p,sample);
    if(placement===null||placement===false){groundRejected.add(p.id);unresolved||=placement===null;}
   }
   retryGround=canRetry&&unresolved;
  }
  // A visible building and its mask stay ahead of optional foliage or glow.
  const viewBytes=LIMITS.bytes-reserveNightBytes(manifest,extent,lightPreset,zoom);
  const packs=choosePacks(manifest,coords,extent,zoom,new Set([...groundRejected,...[...manifest.landmarks,...manifest.tiles].filter(p=>(p.asset&&rejected.has(p.asset))||(absolute(p)&&rejected.has(p.terrainAsset))).map(p=>p.id)]),viewBytes);
  const buildingBytes=packs.reduce((n,p)=>n+safeBytes(p),0);
  packs.push(...chooseOverlay({transport},coords,extent,zoom,{rail,season,bus,rejected:groundRejected,bytes:Math.min(1_850_000,viewBytes-buildingBytes)}));
  activeRequested=packs.flatMap(p=>[p.id,p.asset,absolute(p)?p.terrainAsset:null].filter(Boolean));
  const desired=packs.map(p=>p.id+'|'+modelUrl(p)).join(',');
  if(visible===desired&&visible)return;
  if(!packs.length){
   clear();note(lastError|| (terrain?.active&&zoom>=LIMITS.zoom?'實際地形 · 斜坡保留 Mapbox 原版建築':zoom<LIMITS.zoom?'放大睇 3D 地標及街區':'附近暫無已載入模型 · Mapbox 原版'));return;
  }
  note('正在載入附近 3D 建築');
  const res=await Promise.all(packs.map(async p=>[p,await safeAsset(p)]));
  if(own!==generation||mode!=='custom')return;
  const current=res.filter(([,polys])=>polys);
  if(!current.length){clear();note('模型未能載入 · 保留 Mapbox 原版');return}
  visible=current.map(([p])=>p.id+'|'+modelUrl(p)).join(',');
  const points=current.map(([p])=>modelFeature(p));
  map.getSource(modelSource).setData(fc(points));
  nightParents=current.map(([p])=>p.id);
  activeRoadsideLights=current.map(([p])=>roadsideGlow(p)).filter(Boolean);
  dayBytes=[...new Map(current.map(([p])=>[assetKey(p),safeBytes(p)])).values()].reduce((sum,n)=>sum+n,0);
  syncNight();
  const busStops=current.filter(([p])=>p.group==='bus').map(([p])=>p);
  map.getSource(busSource).setData(fc(busStops.map(p=>({type:'Feature',geometry:{type:'Point',coordinates:p.anchor},properties:{id:p.id}}))));
  map.getSource(maskSource).setData(fc(current.flatMap(([,polys])=>polys)));
  for(const layer of [modelLayer,modelSeaLayer])map.setLayoutProperty(layer,'visibility','visible');
  map.setLayoutProperty(inspectLayer,'visibility','visible');
  map.setLayoutProperty(clipLayer,'visibility','visible');
  const landmarks=current.filter(([p])=>p.slug).length;
  const ordinary=current.reduce((sum,[p])=>sum+(p.slug||p.group?0:p.count||0),0);
  note('澳泊 3D · '+([ordinary?fmt(ordinary)+' 個附近輪廓':null,landmarks?landmarks+' 個地標':null].filter(Boolean).join(' ＋ ')||'街道模型')+(busStops.length?' · '+busStops.length+' 個巴士站':'')+(current.some(([p])=>p.group==='rail'||p.group==='station')?' · 輕軌 3D 示範':'')+(res.length===current.length?'':' · 部分用原版'));
 }
 function setMode(v){
  mode=v;lastError='';updateMode();void refresh();
 }
 function switchTerrain(show){
  if(!terrain||show===terrain.active)return;
  if(show)terrain.enable();
  else terrain.disable();
 }
 if(terrainBtn)terrainBtn.onclick=()=>switchTerrain(!terrain?.active);
 if(terrainHill)terrainHill.onclick=()=>{
  jump('coloaneRidge');
 };
 $('stock').onclick=()=>setMode('stock');
 $('custom').onclick=()=>setMode('custom');
 function jump(k,animate=true){
  if(k==='ama')k='ama-temple';
  const lm=manifest?.landmarks.find(m=>m.slug===k);
  const station=manifest?.stations?.find(s=>s.id===k);
  let camera=SCENES[k]||(station?{center:station.anchor,zoom:station.belowGrade?17.65:17.45,bearing:-24,pitch:49}:lm?{center:lm.anchor,zoom:lm.zoom,bearing:lm.bearing,pitch:55}:SCENES.historic);
  if(ridgeScene(k))camera=frameRidge(camera,$('map')?.clientHeight);
  if(k==='southBayNight')camera=frameSouthBay(camera,$('map')?.clientWidth);
  if((k==='saiVan'||k==='saiVanNight')&&$('map')?.clientWidth>0&&$('map').clientWidth<470)camera={...camera,zoom:16.25,pitch:53};
  lastScene=k;tour?.sync(k);indicateScene(k);showInspector('');
  if(stationPicker)stationPicker.value=station?.id||'';
  if(stationLink){stationLink.hidden=!station;if(station){stationLink.href=modelUrl(station);stationLink.download=station.asset+'.glb';stationLink.textContent=station.belowGrade?'下載橫琴站地下剖面 GLB':'下載 '+station.name+' GLB';}}
  if(stationDetail){stationDetail.hidden=!station;stationDetail.textContent=!station?'':station.belowGrade?'橫琴站在口岸地底。地圖只標站位，GLB 是地下月台剖面示意。':station.slug==='barra'?'媽閣站在地底，只展示地面出入口。':'車站按 OSM 建築輪廓定位；外觀及高度以照片重建。';}
  if(animate&&mountainScene(k)){
   switchTerrain(true);
   if(ridgeScene(k))$('map')?.scrollIntoView?.({block:'nearest'});
  }
  if(nightScene(k)){
   lightPreset='night';
   applyLight();
  }
  if(animate&&saiVanScene(k)){switchTerrain(k==='penha');if(mode==='stock')setMode('custom');$('map')?.scrollIntoView?.({block:'nearest'});}
  if(animate&&flatScene(k)){
   switchTerrain(false);
   if(mode==='stock')setMode('custom');
   $('map')?.scrollIntoView?.({block:'nearest'});
  }
  if(animate&&mode==='stock'&&(heritageCameras.has(k)||lm?.portExterior))setMode('custom');
  if(animate&&lm)$('map')?.scrollIntoView?.({block:'nearest'});
  if(k.startsWith('bus')&&SCENES[k]){bus=true;syncOverlay();if(animate&&mode==='stock')setMode('custom');}
  if(station||k==='railTaipa'||k==='railTransfer'){rail=true;syncOverlay();if(animate&&mode==='stock')setMode('custom');else syncStationMarkers();}
  if(animate&&map)map.easeTo({...camera,duration:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:760});
  return camera;
 }
 for(const b of sceneButtons)b.onclick=()=>{jump(b.dataset.scene);if(directory?.contains?.(b))$('map')?.scrollIntoView?.({block:'nearest'});};
 $('reset').onclick=()=>jump(lastScene);
 const gotCatalog=async()=>{try{
  manifest=await catalog;
  if(manifest.roadside)void fetch(url(manifest.roadside,'json')).then(r=>{
   if(!r.ok||r.redirected)throw Error('roadside');
   return r.json();
  }).then(data=>{
   if(data?.cells&&data?.assetCosts){roadsideData=data;if(ready)void refresh();}
  }).catch(()=>{});
  const s=manifest.stats;
  $('coverage').textContent='已處理 '+fmt(s.buildings)+' 個普通建築輪廓及 '+manifest.landmarks.length+' 個獨立地標：'+fmt(s.heights.height)+' 個有 OSM 標註高度，'+fmt(s.heights.levels)+' 個按標註樓層推算，'+fmt(s.heights.estimated)+' 個估算。數字係資料集輪廓數，唔係官方樓宇統計。'+(s.localDetail?' 舊城及新口岸有 '+fmt(s.localDetail)+' 個輪廓加咗地區專用細節。':'')+(s.coloaneDetail?' 路環老街有 '+fmt(s.coloaneDetail)+' 個低層輪廓重新配色同建模。':'');
  for(const m of manifest.landmarks){
   const b=document.createElement('button');b.type='button';b.textContent=m.name;b.title=m.subtitle;b.dataset.landmark=m.slug;b.disabled=!ready;b.setAttribute('aria-pressed','false');
   b.onclick=()=>jump(m.slug);(m.portExterior&&$('port-views')||$('landmarks')).append(b);landmarkButtons.push(b);
   if(m.portExterior){
    const d=$('port-downloads');
    if(d){
     const a=document.createElement('a');a.href=modelUrl(m);a.download=m.id+'.glb';a.textContent=m.name+' GLB';d.append(a);
    }
   }
  }
  const streetSummary=$('old-quarter-count');
  if(streetSummary&&s.oldQuarterDetail){
   const rows=Object.entries(OLD_QUARTERS).map(([id,name])=>name+' '+fmt(s.oldQuarterDetail[id]||0));
   streetSummary.textContent='本次精修樓宇輪廓：'+rows.join('、')+'。普通樓宇以街區實景風格重建，唔係逐棟掃描。';
  }
  if(busDetail){const entries=manifest.transport.filter(p=>p.group==='bus');const roofs=entries.filter(p=>p.asset==='bus_stop').length;busDetail.textContent=fmt(entries.length)+' 個已定位站位：'+fmt(roofs)+' 個用候車亭，其餘用站牌。放大後顯示附近模型，點地面小圓點可睇站名及已標註站號。';}
  if(stationPicker){
   const lineName={taipa:'氹仔線',seac:'石排灣線',hengqin:'橫琴線'};
   for(const st of manifest.stations||[]){
    const o=document.createElement('option');o.value=st.id;o.textContent=st.name+' · '+st.lines.map(l=>lineName[l]).join('／');
    stationPicker.append(o);
   }
  }
  return true;
 }catch{ $('coverage').textContent='暫時未能載入覆蓋資料。';return false}};
 const catalogLoading=gotCatalog();
 const rawHash=new URL(location.href).hash.slice(1);
 tour?.sync(rawHash);
 if(directory&&['all-spots','port-title'].includes(rawHash)){
  directory.open=true;
  window.requestAnimationFrame?.(()=>$((rawHash==='port-title')?'port-title':'all-spots')?.scrollIntoView?.({block:'start'}));
 }
 window.addEventListener?.('hashchange',()=>{
  const k=new URL(location.href).hash.slice(1);
  tour?.sync(k);
  if(directory&&['all-spots','port-title'].includes(k))directory.open=true;
  if(map&&(SCENES[k]||manifest?.landmarks?.some(p=>p.slug===k)))jump(k);
 });
 const token=window.PARKGO_MAPBOX_PUBLIC_TOKEN;
 if(!token?.startsWith('pk.')||!window.mapboxgl){
  error('未能載入 Mapbox 底圖。請重新整理再試。');note('底圖未能載入');return;
 }
 const canvas=document.createElement('canvas');
 try{const gl=canvas.getContext('webgl2');if(!gl)throw Error('WebGL 2 unavailable');gl.getExtension('WEBGL_lose_context')?.loseContext()}
 catch{error('目前瀏覽器不支援 WebGL 2，無法顯示 Mapbox 3D。請用較新版本的 Safari 或 Chrome 開啟。');note('3D 需要 WebGL 2');return}
 const requested=new URL(location.href).hash.slice(1);
 const hash=requested==='ama'?'ama-temple':requested;
 let first=SCENES[hash]?hash:tour?.scene()||'historic';
 if(hash&&!SCENES[hash]){await catalogLoading;if(manifest?.landmarks.some(x=>x.slug===hash)||manifest?.stations?.some(x=>x.id===hash))first=hash}
 const camera=jump(first,false);
 map=new window.mapboxgl.Map({container:'map',accessToken:token,style:'mapbox://styles/mapbox/standard',projection:'mercator',...camera,minZoom:11.5,maxZoom:20.5,maxPitch:85,antialias:true,language:['zh-Hant','zh','en'],config:{basemap:{show3dObjects:true,lightPreset}},attributionControl:false});
 map.addControl(new window.mapboxgl.NavigationControl({visualizePitch:true}),'top-right');
 map.addControl(new window.mapboxgl.AttributionControl({customAttribution:'<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>'}),'bottom-right');
 let basemap=false;
 const timer=window.setTimeout(()=>{if(!basemap){error('Mapbox 底圖載入逾時。請檢查網絡，再重新整理。');note('底圖未能載入')}},15000);
 map.on('error',e=>{
  if(terrain?.error(e))return;
  const message=String(e.error?.message||'');const m=message.match(/\/(?:city|imports|stations)\/([a-z0-9_-]+)\.glb/i);
  if(!basemap&&(e.error?.status===401||e.error?.status===403)){error('Mapbox 拒絕載入底圖，請檢查授權。');return}
  if(mode!=='custom')return;
  const id=m?.[1];
  const accent=[...(manifest?.night||[]),...activeRoadsideLights].find(p=>id&&[p.id,p.asset,p.terrainAsset].some(k=>k?.toLowerCase()===id.toLowerCase()));
  if(e.sourceId===nightSource||accent){
   const bad=accent&&(accent.asset||accent.id);
   if(bad)rejected.add(bad);else for(const n of manifest?.night||[])rejected.add(n.id);
   syncNight();return;
  }
  if(id){rejected.add(id);for(const key of jsonCache.keys())if(key.split('/').at(-1)?.startsWith(id+'.glb?'))jsonCache.delete(key);if(!activeRequested.includes(id))return;clear();lastError='部分 3D 模型未能載入 · 保留 Mapbox 原版';void refresh();}
  else if(e.sourceId===modelSource){clear();setMode('stock');note('3D 模型未能載入 · 已切回 Mapbox 原版')}
 });
 map.once('load',async()=>{
  basemap=true;window.clearTimeout(timer);error('');
  // Atmospheric colour is separate from terrain; the DEM occludes the sky.
  terrain=makeTerrain(map,{
   startTimer:(f,ms)=>window.setTimeout(f,ms),stopTimer:id=>window.clearTimeout(id),
   onChange:(on,pending)=>{
    terrainBtn?.setAttribute('aria-pressed',String(on));
    terrainBtn?.setAttribute('aria-busy',String(pending));
    document.body.dataset.terrain=on?(pending?'loading':'on'):'off';
    if(!ready)return;
    updateMode();
    if(pending||!on){readyGround=retryGround=false;clear();void refresh();}
    else readyGround=true;
   },
   onStatus:message=>{
    if(terrainNote){terrainNote.textContent=message;terrainNote.hidden=!message;}
   }
  });
  if(terrainBtn)terrainBtn.disabled=false;if(terrainHill)terrainHill.disabled=false;
  map.on('render',()=>{if(terrain.pending)terrain.update();});
  map.on('idle',()=>{
   terrain.update();
   if(!ready||!terrain.active||terrain.pending)return;
   if(readyGround||retryGround){
    readyGround=retryGround=false;
    // Retry at most once per camera move/initial load, not on our own data writes.
    void refresh(false);
   }
  });
  if(!flatScene(lastScene)&&(!saiVanScene(lastScene)||lastScene==='penha'))switchTerrain(true);
  $('reset').disabled=false;for(const b of [...sceneButtons,...landmarkButtons])b.disabled=false;
  note('Mapbox Standard · 原裝建築');
  if(!await catalogLoading){note('模型目錄未能載入 · Mapbox 原版');return}
  try{
   map.addSource(maskSource,{type:'geojson',data:fc([]),tolerance:0.1});
   map.addSource(modelSource,{type:'geojson',data:fc([]),...MODEL_TILING});
   map.addSource(nightSource,{type:'geojson',data:fc([]),...MODEL_TILING});
   map.addSource(ROAD_GLOW_SOURCE,{type:'geojson',data:fc([]),tolerance:.02});
   map.addSource(busSource,{type:'geojson',data:fc([])});
   map.addSource(stationSource,{type:'geojson',data:fc([])});
   map.addLayer({id:clipLayer,type:'clip',source:maskSource,minzoom:LIMITS.landmarkZoom,layout:{visibility:'none','clip-layer-types':['model'],'clip-layer-scope':['basemap']}});
   for(const layer of buildingSpillLayers(maskSource))map.addLayer(layer);
   map.addLayer(glowLayer());
   // Baked DEM heights for the long shoreline must be referenced to sea
   // level. Adding live anchor terrain again would lift each whole mesh.
   for(const [reference,baseId,lightId,filter] of [['ground',modelLayer,nightLayer,groundFilter],['sea',modelSeaLayer,nightSeaLayer,seaFilter]]){
    const common={type:'model',slot:'middle',minzoom:LIMITS.landmarkZoom,filter,
     layout:{visibility:'none','model-id':['get','uri'],'model-allow-density-reduction':false}};
    const paint={'model-type':'common-3d','model-cast-shadows':false,'model-rotation':headingStyle,'model-elevation-reference':reference};
    map.addLayer({id:baseId,source:modelSource,...common,paint:{...paint,'model-opacity':1}});
    map.addLayer({id:lightId,source:nightSource,...common,paint:{...paint,'model-opacity':0,'model-emissive-strength':0,'model-receive-shadows':false}});
   }
   map.addLayer({id:inspectLayer,type:'fill',source:maskSource,minzoom:LIMITS.landmarkZoom,layout:{visibility:'none'},paint:{'fill-opacity':.001,'fill-color':'#5d766a'}});
   map.addLayer({id:stationLayer,type:'circle',slot:'top',source:stationSource,layout:{visibility:'visible'},minzoom:15.35,paint:{'circle-radius':4.2,'circle-stroke-color':'#ffffff','circle-stroke-width':1.4,'circle-color':['case',['get','below'],'#74518e','#368473']}});
   map.addLayer({id:busLayer,type:'circle',slot:'top',source:busSource,layout:{visibility:'visible'},minzoom:BUS_ZOOM,paint:{'circle-radius':4,'circle-color':'#9b3634','circle-stroke-color':'#ffffff','circle-stroke-width':1.1}});
   if(!map.getLayer(clipLayer)||!map.getLayer(modelLayer))throw Error('model layers');
   ready=true;if(galleryBtn)galleryBtn.disabled=false;if(busBtn)busBtn.disabled=false;if(railBtn)railBtn.disabled=false;if(seasonBtn)seasonBtn.disabled=false;if(cleanBtn)cleanBtn.disabled=false;if(stationPicker)stationPicker.disabled=false;document.body.dataset.map='ready';$('custom').disabled=false;$('stock').disabled=false;
   for(const b of landmarkButtons)b.disabled=false;
   for(const b of lightButtons)b.disabled=false;
   applyLight();
   indicateScene(lastScene);map.on('moveend',()=>void refresh());
   map.on('click',e=>{
    if(mode!=='custom'||!visible&&!rail)return;
    const bpin=!gallery&&map.queryRenderedFeatures([[e.point.x-6,e.point.y-6],[e.point.x+6,e.point.y+6]],{layers:[busLayer]})[0]?.properties;
    const stop=bpin&&manifest.transport.find(p=>p.group==='bus'&&p.id===bpin.id);
    if(stop){const type=stop.asset==='bus_stop'?'候車亭通用模型':stop.asset==='bus_stop_pole_m277'?'M277 專用站牌':'通用站牌';showInspector([stop.name,stop.asset!=='bus_stop_pole_m277'&&stop.ref,stop.bay?'站位 '+stop.bay:'',type].filter(Boolean).join(' · '));return;}
    const pin=!gallery&&map.queryRenderedFeatures(e.point,{layers:[stationLayer]})[0]?.properties;
    const st=manifest.stations?.find(s=>s.id===pin?.id);
    if(st){showInspector(st.name+(st.belowGrade?' · 地下車站，地面不額外建模':' · 輕軌車站 3D 示範'));return;}
    const hits=map.queryRenderedFeatures(e.point,{layers:[inspectLayer]});showInspector(hits[0]?.properties?describe(hits[0].properties,manifest):'');
   });
   setMode('custom');
  }catch{note('3D 圖層未能啟用 · Mapbox 原版')}
 });
}
if(typeof window!=='undefined') {
 const launch=()=>void start({document,window,fetch,location}).catch(()=>{const n=document.getElementById('map-error');n.hidden=false;n.textContent='未能開啟互動地圖，請重新整理再試。'});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});else launch();
}
