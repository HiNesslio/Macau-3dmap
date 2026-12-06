import fs from 'node:fs';
import {SCENES} from '../dist/city-view.mjs';
import {TOURS} from '../dist/tour-guide.mjs';
const routes=Object.entries(TOURS).map(([id,route])=>({
 id,label:route.label,preset:route.preset,stops:route.stops.map(({scene,name,district,copy})=>{
  const v=SCENES[scene];
  if(!v||!v.center.every(Number.isFinite))throw Error('Missing public camera: '+scene);
  return {scene,name,district,description:copy,camera:{center:v.center,zoom:v.zoom,bearing:v.bearing,pitch:v.pitch}};
 })
}));
const artifact={schemaVersion:1,coordinateSystem:'WGS84 [longitude, latitude]',presentation:'manual',routes};
const path=new URL('../dist/tour-scenes.v1.json',import.meta.url);
const content=JSON.stringify(artifact,null,2)+'\n';
if(process.argv.includes('--check')){
 if(!fs.existsSync(path)||fs.readFileSync(path,'utf8')!==content)throw Error('Regenerate the shared scene contract.');
}else fs.writeFileSync(path,content);
console.log(routes.length+' routes / '+routes.reduce((n,r)=>n+r.stops.length,0)+' stops');
