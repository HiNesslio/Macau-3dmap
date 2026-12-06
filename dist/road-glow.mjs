// Georeferenced light pools, not point lights. Mapbox drapes these fills
// on its road/terrain surface, including under a pitched camera.
export const ROAD_GLOW_SOURCE='parkgo-road-glow';
export const ROAD_GLOW_LAYER='parkgo-road-glow-fill';
const profiles={
 'street-lamp-night-v25':{x:1.75,z:0,along:5.3,across:4.1,opacity:.27,tint:'#ffc27b',type:'lamp'},
 'bus-shelter-night-v25':{x:0,z:.10,along:3.4,across:2.25,opacity:.20,tint:'#ffdab0',type:'shelter'}
};
const STEPS=14, VERTICES=24;
export function glowFeatures(entries){
 const result=[];
 for(const entry of entries){
  const p=profiles[entry.asset];if(!p||entry.kind!=='streetFurniture')continue;
  const [lng,lat]=entry.anchor,h=Math.round((entry.heading||0)/5)*5*Math.PI/180;
  const c=Math.cos(h),s=Math.sin(h),mLon=111195.08*Math.cos(lat*Math.PI/180);
  function mapLocal(x,z){return [lng+(c*x-s*z)/mLon,lat-(s*x+c*z)/111195.08];}
  // A concentric alpha falloff. Every band is wholly inside the next.
  // No alpha-tested planes or world Z offsets, so tilting cannot lift the spill.
  let coverage=0;
  for(let i=STEPS;i>=1;i--){
   const r=i/STEPS,alpha=p.opacity*(1-r*r)**2.0;
   const band=(alpha-coverage)/(1-coverage);coverage=alpha;
   if(band<=0)continue;
   const ring=Array.from({length:VERTICES},(_,k)=>{
    const a=-2*Math.PI*k/VERTICES;
    return mapLocal(p.x+p.along*r*Math.cos(a),p.z+p.across*r*Math.sin(a));
   });
   ring.push(ring[0]);
   result.push({type:'Feature',geometry:{type:'Polygon',coordinates:[ring]},
    properties:{lamp:entry.parentId,type:p.type,tint:p.tint,alpha:band,depth:STEPS-i}});
  }
 }
 return result;
}
export const glowOpacity=preset=>['*',['number',['get','alpha'],0],preset==='night'?1:preset==='dusk'?.34:0];
export function glowLayer(){
 return {id:ROAD_GLOW_LAYER,source:ROAD_GLOW_SOURCE,type:'fill',slot:'middle',minzoom:16.55,
  layout:{visibility:'none','fill-sort-key':['number',['get','depth'],0]},
  paint:{'fill-color':['to-color',['get','tint']],'fill-opacity':glowOpacity('day'),'fill-emissive-strength':.92,'fill-antialias':false}};
}
