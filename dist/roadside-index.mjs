// Citywide procedural sidewalk furniture, split into small geographic cells.
const resolution=.003;
const cell=(x,y)=>[Math.floor((x-113.5)/resolution),Math.floor((y-22.1)/resolution)];
export function roadsideIndex(all,illumination){
 const assetCosts={},cells={};
 const night=new Map(illumination.map(p=>[p.parentId,p]));
 for(const p of all){
  const [x,y]=p.anchor,key=cell(x,y).join(','),a=p.asset;
  if(!assetCosts[a]){
   const n=night.get(p.id);
   assetCosts[a]=[p.bytes,n?.asset||null,n?.bytes||0];
  }
  (cells[key]??=[]).push([p.id,p.anchor[0],p.anchor[1],a,p.heading]);
 }
 return {assetCosts,cells};
}
export function nearbyRoadside(index,center,view,zoom){
 if(!index||zoom<16.55)return [];
 const pad=.00064,p=zoom>=18?.0033:.0066;
 const extent=view.map((v,i)=>i<2?Math.max(v-pad,center[i]-p):Math.min(v+pad,center[i%2]+p));
 const [x0,y0]=cell(extent[0],extent[1]),[x1,y1]=cell(extent[2],extent[3]);
 const found=[];
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)for(const row of index.cells[x+','+y]||[]){
  const [id,lng,lat,asset,heading]=row;
  if(lng<extent[0]||lat<extent[1]||lng>extent[2]||lat>extent[3])continue;
  const [bytes,nightAsset,nightBytes]=index.assetCosts[asset],r=.000038;
  found.push({id,anchor:[lng,lat],bounds:[lng-r,lat-r,lng+r,lat+r],asset,bytes,heading,group:'street',terrainFit:'anchored',nightAsset,nightBytes,
   distance:((lng-center[0])*.925)**2+(lat-center[1])**2});
 }
 found.sort((a,b)=>a.distance-b.distance||a.id.localeCompare(b.id));
 let lamps=0,trees=0;
 return found.filter(p=>p.nightAsset?++lamps<=136:++trees<=136);
}
export function roadsideGlow(p){
 return p.nightAsset?{id:'illum-'+p.id,parentId:p.id,asset:p.nightAsset,bytes:p.nightBytes,anchor:p.anchor,bounds:p.bounds,heading:p.heading,kind:'streetFurniture'}:null;
}
