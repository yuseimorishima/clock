/* A very occasional new housemate. Local save per theme, independent of Christmas Santa.
   Only real, already-owned furnishings may be used. */
(()=>{
'use strict';
const KEY='smoke-cabin-season-residents-v1',MIN=42,ODDS=.11,ARRIVE=8500;
const keys=['yearend','jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov'];
const clamp=(x)=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
function available(owned,hour,typeFor=()=>null){
 const a=['window','hearth'];
 if(owned.has('chair'))a.push('seat');
 if(owned.has('books')&&['books','cards',null].includes(typeFor('books')))a.push('read');
 if(owned.has('mug')&&['cup','glass','ramune','soba',null].includes(typeFor('mug')))a.push('sip');
 if(owned.has('rug'))a.push('rest');
 if(owned.has('bed')&&(hour>=21||hour<7))return ['sleep'];
 if(owned.has('bed'))a.push('nap');
 return a;
}
function model(storage,choose,rng=Math.random){
 let saved={},pending=null,lastTheme=null,next=Infinity,action=null,actionUntil=0,enteredAt=-Infinity;
 try{const v=JSON.parse(storage.getItem(KEY)||'{}');for(const k of keys)if(v&&v[k]&&typeof v[k].id==='string')saved[k]=v[k];}catch{}
 function persist(){try{storage.setItem(KEY,JSON.stringify(saved));}catch{}}
 function tick(key,now,owned,free,hour,typeFor){
  if(!keys.includes(key)){lastTheme=null;pending=null;return null;}
  if(key!==lastTheme){lastTheme=key;pending=null;next=now+65000+Math.floor(rng()*45001);action=null;actionUntil=0;enteredAt=-Infinity;}
  let c=saved[key];
  if(!c&&pending){
   if(now-pending.start>=ARRIVE){saved[key]=c=pending.c;pending=null;enteredAt=now;persist();action=null;actionUntil=0;}
   else return {kind:'arrival',...pending,elapsed:now-pending.start};
  }
  if(!c&&owned.size>=MIN&&free&&now>=next){
   next=now+75000+Math.floor(rng()*60001);
   if(rng()<ODDS){const candidate=choose(key);if(candidate){pending={c:candidate,start:now};return {kind:'arrival',...pending,elapsed:0};}}
  }
  if(!c)return null;
  const opts=available(owned,hour,typeFor);
  if(now>=actionUntil||!opts.includes(action)){
   const pool=opts.filter(x=>x!==action);const items=pool.length?pool:opts;
   const prev=action;action=items[Math.min(items.length-1,Math.floor(rng()*items.length))];
   actionUntil=now+13000+Math.floor(rng()*16000);enteredAt=now;
   return {kind:'resident',c,action,previous:prev,elapsed:0};
  }
  return {kind:'resident',c,action,elapsed:now-enteredAt};
 }
 function reset(){saved={};pending=null;lastTheme=null;next=Infinity;action=null;actionUntil=0;try{storage.removeItem(KEY);}catch{}}
 return {tick,reset,get residents(){return {...saved}}};
}
if(typeof module!=='undefined'){module.exports={KEY,MIN,ODDS,ARRIVE,available,model};return;}
let storage;try{storage=localStorage;}catch{storage={getItem:()=>null,setItem:()=>{},removeItem:()=>{}};}
const state=model(storage,k=>CabinCouriers.choose(k,null));
const room=document.querySelector('.room'),status=document.getElementById('gift-status');
let prevTheme=null,wasArrival=false,announced=false,lastPose=null,lastPos=null,movingFrom=null,poseStart=0;
function position(a,theme){
 const pos={window:[855,916,.88],hearth:[657,914,.98],seat:[789,898,.94],read:[708,917,.88],sip:[708,917,.88],rest:[770,939,.96],sleep:[611,601,.85],nap:[611,601,.85]};
 return pos[a]||pos.hearth;
}
function door(g,amount){g.save();g.beginPath();g.moveTo(951,923);g.lineTo(951,807);g.bezierCurveTo(951,764,1031,764,1031,807);g.lineTo(1031,923);g.closePath();g.clip();let l=g.createLinearGradient(951,800,1031,920);l.addColorStop(0,'#6c4630');l.addColorStop(1,'#cda66f');g.fillStyle=l;g.fillRect(949,775,85,148);g.fillStyle='#48654b';g.fillRect(951,775,Math.max(12,80*(1-amount*.82)),148);g.restore();}
function paint(g,now,theme,e,owned,hour){
 if(theme.key!==prevTheme){prevTheme=theme.key;lastPose=null;lastPos=null;movingFrom=null;wasArrival=false;announced=false;}
 const typeFor=id=>SeasonDecor.objectFor(id,theme)?.type;
 const f=state.tick(theme.key,now,owned,e.visit==='away'&&!e.pending,hour,typeFor);
 if(!f){delete room.dataset.housemate;delete room.dataset.housemateAction;wasArrival=false;return;}
 const c=f.c;
 if(f.kind==='arrival'){
  room.dataset.housemate=c.id;room.dataset.housemateAction='arriving';wasArrival=true;
  let u=ease(f.elapsed/6500),x=1515-(1515-995)*u,y=1000-(1000-925)*u;
  let mode=c.mode;if(['fly','balloon'].includes(mode)){x=1515-520*u;y=mode==='fly'?470+455*u:370+555*u;y+=Math.sin(u*Math.PI*3)*10;}else if(mode==='float'){y-=Math.sin(Math.PI*u)*52;}
  const entering=f.elapsed>=6500,alpha=entering?1-ease((f.elapsed-6500)/(ARRIVE-6500)):Math.min(1,f.elapsed/350);
  if(entering)door(g,Math.sin(Math.PI*clamp((f.elapsed-6500)/(ARRIVE-6500))));
  g.save();g.globalAlpha=alpha;CabinCouriers.guest(g,{x,y,visit:'arriving',walk:!entering,step:f.elapsed},theme,{...c,mode:['fly','balloon','float'].includes(mode)?'walk':mode});g.restore();
  return;
 }
 if(wasArrival&&!announced){status.textContent=c.name+'がこの家で暮らし始めました。';announced=true;}wasArrival=false;
 room.dataset.housemate=c.id;room.dataset.housemateAction=f.action;
 let [x,y,s]=position(f.action,theme);if((f.action==='read'||f.action==='sip')&&owned.has('chair')){x=789;y=895;s=.94;}const target=[x,y,s];
 if(lastPose!==f.action){movingFrom=lastPos;lastPose=f.action;poseStart=now;}
 const moving=movingFrom&&now-poseStart<1800&&Math.abs(y-movingFrom[1])<75&&['sleep','nap'].includes(f.action)===false;
 if(moving){let p=ease((now-poseStart)/1800);x=movingFrom[0]+(x-movingFrom[0])*p;y=movingFrom[1]+(y-movingFrom[1])*p;s=movingFrom[2]+(s-movingFrom[2])*p;CabinCouriers.resident(g,c,x,y,'move',now,theme,null,s);}
 else{
  g.save();if(f.elapsed<400)g.globalAlpha=.4+f.elapsed/400*.6;
  CabinCouriers.resident(g,c,x,y,f.action,now,theme,f.action==='sip'?typeFor('mug'):f.action==='read'?typeFor('books'):null,s);g.restore();
 }
 lastPos=target;
}
globalThis.CabinSeasonResidents={paint,reset:()=>{state.reset();lastPose=null;lastPos=null;movingFrom=null;announced=false;wasArrival=false;}};
})();
