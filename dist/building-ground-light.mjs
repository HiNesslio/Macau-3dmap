// A soft ground-surface spill around the actual masks of the buildings
// we replace. It is separate from façade emission and signs.
const footprintFilter=['all',
 ['!=',['get','height_source'],'transit'],
 ['!=',['get','height_source'],'landmark'],
 ['!', ['has','podium_osm_id']],
 ['>=',['number',['get','height'],0],4],
 ['!', ['in',['get','kind'],['literal',['historic']]]]
];
const widths={outer:18,inner:8},blurs={outer:7.2,inner:3.5};
export const BUILDING_SPILL_IDS=['parkgo-building-ground-spill','parkgo-building-ground-core'];
export function buildingSpillOpacity(preset,core){
 const k=preset==='night'?1:preset==='dusk'?.30:0;
 return ['*',k,['match',['get','kind'],'hotel',core?.15:.24,'glass',core?.10:.19,'residence',core?.13:.23,'tonglau',core?.10:.19,core?.085:.145]];
}
const groundScale=n=>['interpolate',['exponential',2],['zoom'],16,n*.89,20.5,n*20.14];
export function buildingSpillLayers(source){
 return BUILDING_SPILL_IDS.map((id,i)=>{
  const key=i?'inner':'outer';
  return {id,source,type:'line',slot:'middle',minzoom:16.15,filter:footprintFilter,
   layout:{visibility:'none','line-join':'round','line-cap':'round'},
   paint:{'line-width':groundScale(widths[key]),'line-blur':groundScale(blurs[key]),'line-color':i?'#f9dba2':'#d5c390',
    'line-opacity':buildingSpillOpacity('day',!!i),'line-emissive-strength':.84}};
 });
}
