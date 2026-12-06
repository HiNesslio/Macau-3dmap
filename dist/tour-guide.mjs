export const TOURS={
 night:{label:'澳門夜遊',preset:'night',stops:[
  {scene:'southBayNight',name:'南灣天際線',district:'澳門半島',copy:'從湖邊看向葡京與永利。留意新葡京的蓮瓣輪廓，以及湖畔與住宅樓群不同的燈光。'},
  {scene:'saiVanNight',name:'西灣湖畔',district:'澳門半島',copy:'把鏡頭拉低，沿民國大馬路看榕樹、石堤和湖畔老屋。轉向山上，可看到主教山聖堂。'},
  {scene:'busColoaneNight',name:'路環老街',district:'路環',copy:'放慢腳步，近看彩色小屋、候車亭下的暖光和街角樹影。沿岸轉一轉鏡頭，看看海旁小屋的屋頂。'}
 ]},
 day:{label:'日間散步',preset:'day',stops:[
  {scene:'historic',name:'議事亭前地',district:'澳門半島',copy:'從噴水池向兩邊看，葡石地面把廣場與兩旁的歷史立面連起來。'},
  {scene:'taipa-houses',name:'龍環葡韻',district:'氹仔',copy:'看五座薄荷綠葡式老屋，再拉近地面層的走馬式拱廊。'},
  {scene:'coloaneWaterfront',name:'路環海旁',district:'路環',copy:'由水邊回望老街，彩色小屋、瓦頂與聖堂在同一個鏡位。'}
 ]}
};
export const findTourStop=scene=>{
 for(const [route,{stops}] of Object.entries(TOURS)){
  const index=stops.findIndex(p=>p.scene===scene);
  if(index>=0)return {route,index};
 }
 return null;
};

export function mountTour(root,onSelect){
 if(!root?.querySelector||!root.querySelector('[data-tour-name]'))return null;
 const qs=s=>root.querySelector(s);
 const tabs=[...root.querySelectorAll('[data-tour-route]')];
 const steps=[...root.querySelectorAll('[data-tour-step]')];
 let state={route:'night',index:0};
 const part=()=>TOURS[state.route];
 const current=()=>part().stops[state.index];
 function render(){
  const route=part(),p=current();
  root.dataset.route=state.route;
  qs('[data-tour-name]').textContent=p.name;
  qs('[data-tour-copy]').textContent=p.copy;
  qs('[data-tour-count]').textContent=String(state.index+1).padStart(2,'0')+' / 03';
  qs('[data-tour-district]').textContent=p.district;
  qs('[data-tour-prev]').disabled=state.index===0;
  const next=qs('[data-tour-next]');
  next.textContent=state.index===route.stops.length-1?'返回第一站':'下一站：'+route.stops[state.index+1].name;
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.tourRoute===state.route));
  for(const [i,step] of steps.entries()){
   step.querySelector('span').textContent=route.stops[i].name;
   if(i===state.index)step.setAttribute('aria-current','step');else step.removeAttribute('aria-current');
  }
 }
 function go(route,index,notify=true){
  if(!TOURS[route]?.stops[index])return;
  state={route,index};render();
  if(notify)onSelect(current(),part().preset);
 }
 for(const tab of tabs)tab.onclick=()=>go(tab.dataset.tourRoute,tab.dataset.tourRoute===state.route?state.index:0);
 for(const [i,b] of steps.entries())b.onclick=()=>go(state.route,i);
 qs('[data-tour-prev]').onclick=()=>go(state.route,state.index-1);
 qs('[data-tour-next]').onclick=()=>go(state.route,(state.index+1)%part().stops.length);
 render();
 return {sync(scene){const v=findTourStop(scene);if(v)go(v.route,v.index,false);},scene:()=>current().scene};
}
