// Mapbox real-elevation preview. This controller owns the DEM source, not
// application camera or custom-model visibility.
export const TERRAIN_SOURCE_ID='parkgo-terrain-dem';
export const SHADE_LAYER_ID='parkgo-relief-shade';
const TILESET='mapbox.mapbox-terrain-dem-v1';

export function makeTerrain(map,{
 onChange=()=>{}, onStatus=()=>{}, timeoutMs=23_000,
 startTimer=(f,ms)=>globalThis.setTimeout(f,ms), stopTimer=id=>globalThis.clearTimeout(id),
}={}){
 let active=false,pending=false,timer,lastStatus='',owned=false,installed=false;
 const clearTimer=()=>{
  if(timer!=null){stopTimer(timer);timer=undefined;}
 };
 function publish(status,message,elevation=null){
  const key=status+'|'+elevation;
  if(key!==lastStatus){
   lastStatus=key;
   onStatus(message,{status,elevation});
  }
 }
 function deactivate({drop=false,status='off',message=''}={}){
  clearTimer();
  const changed=active||pending;
  active=pending=false;
  if(installed){
   installed=false;
   try{
    // If another consumer has replaced terrain, leave its source alone.
    const terrain=map.getTerrain?.();
    if(!terrain||terrain.source===TERRAIN_SOURCE_ID)map.setTerrain(null);
   }catch{}
  }
  try{if(map.getLayer(SHADE_LAYER_ID))map.removeLayer(SHADE_LAYER_ID);}catch{}
  if(drop&&owned){
   try{if(map.getSource(TERRAIN_SOURCE_ID))map.removeSource(TERRAIN_SOURCE_ID);}catch{}
   owned=false;
  }
  if(changed)onChange(active,pending);
  publish(status,message);
 }
 const unavailable=()=>deactivate({drop:true,status:'error',message:'地形資料未能載入，已切回平面底圖。'});
 function enable(){
  if(active)return true;
  // Do not take control of an unrelated terrain source.
  if(typeof map.setTerrain!=='function'||typeof map.getSource!=='function'||
     typeof map.addSource!=='function'||typeof map.queryTerrainElevation!=='function'){
   publish('error','呢個瀏覽器未能顯示地形。');
   return false;
  }
  try{
   const existing=map.getTerrain?.();
   if(existing&&existing.source!==TERRAIN_SOURCE_ID){
    publish('error','底圖已有另一個地形來源。');
    return false;
   }
   if(map.getSource(TERRAIN_SOURCE_ID)&&!owned){
    publish('error','地形圖層未能啟用。');
    return false;
   }
   active=pending=true;
   onChange(active,pending);
   publish('loading','載入地形資料中…');
   if(!map.getSource(TERRAIN_SOURCE_ID)){
    owned=true;
    map.addSource(TERRAIN_SOURCE_ID,{type:'raster-dem',url:'mapbox://'+TILESET,tileSize:512,maxzoom:14});
   }
   if(!active)return false; // a synchronous source failure already rolled back
   installed=true;
   map.setTerrain({source:TERRAIN_SOURCE_ID,exaggeration:1});
   if(!active)return false;
   try{
    map.addLayer({id:SHADE_LAYER_ID,type:'hillshade',slot:'bottom',source:TERRAIN_SOURCE_ID,
     paint:{'hillshade-exaggeration':.58,'hillshade-illumination-anchor':'map',
      'hillshade-illumination-direction':315,'hillshade-shadow-color':'#2d4a3e',
      'hillshade-highlight-color':'#fbefd3','hillshade-accent-color':'#6b7b56'}});
   }catch{} // Terrain remains real even if shading cannot render.
   // Cap time spent waiting for a valid sample rather than reporting a fake 0 m.
   timer=startTimer(()=>{if(pending)unavailable();},timeoutMs);
   return true;
  }catch{
   unavailable();
   return false;
  }
 }
 function update(){
  if(!active||!installed)return null;
  let elevation;
  try{elevation=map.queryTerrainElevation(map.getCenter(),{exaggerated:false});}catch{}
  if(!Number.isFinite(elevation)){
   if(!pending)publish('unavailable','已開地形；呢個鏡位暫時未有高度讀數。');
   return null;
  }
  if(pending){
   pending=false;clearTimer();onChange(active,pending);
  }
  const rounded=Math.round(elevation);
  publish('ready','實際比例地形 · 地圖中心約 '+rounded+' 米',rounded);
  return elevation;
 }
 function error(e){
  if(!active)return false;
  const found=[e?.sourceId,e?.source?.id,e?.error?.sourceId].includes(TERRAIN_SOURCE_ID)||
   [e?.error?.url,e?.url,e?.error?.message,e?.message]
    .some(v=>typeof v==='string'&&(v.includes(TILESET)||v.includes(TERRAIN_SOURCE_ID)));
  if(!found)return false;
  // One missing tile shouldn't flatten a working map. A missing centre
  // tile on startup still hits the timer; service-auth errors fail fast.
  const status=e?.error?.status??e?.status;
  if(status===401||status===403||!e?.tile)unavailable();
  return true;
 }
 return {
  enable,disable:()=>deactivate(),update,error,
  get active(){return active;},get pending(){return pending;},get sourceId(){return TERRAIN_SOURCE_ID;},
 };
}
