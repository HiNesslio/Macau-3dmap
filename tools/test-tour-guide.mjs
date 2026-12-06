import assert from 'node:assert/strict';
import fs from 'node:fs';
import {start,SCENES} from '../dist/city-view.mjs';
import {TOURS,findTourStop} from '../dist/tour-guide.mjs';
const stub=(dataset={})=>({disabled:false,hidden:false,dataset,attrs:{},children:[],textContent:'',setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},append(x){this.children.push(x)}});
function harness(url,interactive=true){
 const fields=Object.fromEntries(['name','copy','count','district','prev','next'].map(k=>['[data-tour-'+k+']',stub()]));
 const tabs=['night','day'].map(tourRoute=>stub({tourRoute}));
 const steps=Array.from({length:3},(_,i)=>{const n=stub({tourStep:i});n.span=stub();n.querySelector=()=>n.span;return n;});
 const root=stub();root.querySelector=k=>fields[k];root.querySelectorAll=k=>k==='[data-tour-route]'?tabs:steps;
 const nodes={'tour-guide':root},layers={},sources={},events={},config={},hashes=[],jumps=[];
 const d={body:{dataset:{}},getElementById:k=>nodes[k]??(nodes[k]=stub()),querySelectorAll:()=>[],createElement:k=>k==='canvas'?{getContext:()=>interactive?{getExtension(){}}:null}:stub()};
 class MockMap{
  constructor(camera){this.camera=camera;this.config=camera.config;this.setConfigProperty('basemap','lightPreset',camera.config.basemap.lightPreset);}
  addControl(){} setConfigProperty(scope,k,v){config[k]=v;}
  setFog(){}setTerrain(){}
  queryTerrainElevation(){return 3.5}
  addSource(k,x){sources[k]={...x,setData(d){this.data=d}};}getSource(k){return sources[k];}
  addLayer(l){layers[l.id]=structuredClone(l);}getLayer(k){return layers[k];}removeLayer(k){delete layers[k];}
  setLayoutProperty(k,p,v){layers[k].layout[p]=v;}setPaintProperty(k,p,v){layers[k].paint[p]=v;}
  on(k,f){events[k]=f;}once(k,f){events[k]=f;}
  getCenter(){return {lng:this.camera.center[0],lat:this.camera.center[1]};}
  getZoom(){return this.camera.zoom;}
  getBounds(){const [x,y]=this.camera.center;return {getWest:()=>x-.0025,getEast:()=>x+.0025,getNorth:()=>y+.0025,getSouth:()=>y-.0025};}
  easeTo(c){jumps.push(c);this.camera=c;events.moveend?.();}
 }
 const win={PARKGO_MAPBOX_PUBLIC_TOKEN:'pk.test',mapboxgl:{Map:MockMap,NavigationControl:class{},AttributionControl:class{}},setTimeout:()=>1,clearTimeout(){},history:{replaceState(a,b,c){hashes.push(c)}},matchMedia:()=>({matches:true})};
 const initializing=start({document:d,window:win,location:{href:url},fetch:async u=>{
  const name=new URL(u).pathname.split('/').at(-1);return {ok:true,redirected:false,json:async()=>JSON.parse(fs.readFileSync('dist/city/'+name))};
 }});
 return {fields,tabs,steps,events,config,nodes,hashes,jumps,initializing};
}
assert.deepEqual(findTourStop('busColoaneNight'),{route:'night',index:2});
assert.deepEqual(findTourStop('taipa-houses'),{route:'day',index:1});
assert.ok(Object.values(TOURS).flatMap(t=>t.stops).every(s=>SCENES[s.scene]));
const f=harness('https://example.invalid/map/');
const {events,tabs,fields,steps,config,hashes,jumps}=f;
const field=k=>fields['[data-tour-'+k+']'];
await f.initializing;await events.load();assert.equal(config.lightPreset,'night');
assert.equal(field('name').textContent,'南灣天際線');assert.deepEqual(jumps,[],'no automatic tour progression');
field('next').onclick();assert.equal(field('name').textContent,'西灣湖畔');
assert.equal(hashes.at(-1),'#saiVanNight');assert.equal(jumps.at(-1).duration,0);
assert.equal(steps[1].attrs['aria-current'],'step');
field('next').onclick();assert.equal(field('name').textContent,'路環老街');
field('prev').onclick();assert.equal(field('name').textContent,'西灣湖畔');
tabs[1].onclick();assert.equal(field('name').textContent,'議事亭前地');assert.equal(config.lightPreset,'day');
steps[1].onclick();assert.equal(field('name').textContent,'龍環葡韻');
assert.equal(hashes.at(-1),'#taipa-houses');
const fallback=harness('https://example.invalid/map/#coloaneWaterfront',false);
await fallback.initializing;assert.equal(fallback.fields['[data-tour-name]'].textContent,'路環海旁');
assert.match(fallback.nodes['map-error'].textContent,/WebGL/);
fallback.fields['[data-tour-prev]'].onclick();assert.equal(fallback.fields['[data-tour-name]'].textContent,'龍環葡韻');
console.log('Pass: initial night, manual route, next/previous, jump-any-stop, reduced motion, share hashes, day switch and no-WebGL readable guide.');
