(() => {
"use strict";
const C=[
["tree","もみの木","t"],["wreath","玄関のリース","s"],["chair","赤いひじ掛け椅子","l"],["lanterns","玄関のランタン","m"],["rug","しましまのラグ","w"],["snowman","雪だるま","l"],["garland","日ごとに灯る電球","w"],["boots","雪の日のブーツ","s"],
["curtains","窓のカーテン","t"],["birdhouse","小鳥の餌台","t"],["books","暖炉の上の本","s"],["fence","雪をかぶった柵","w"],["stockings","暖炉の靴下","s"],["doormat","玄関マット","w"],["mug","ココアのマグカップ","s"],["sleigh","赤いそり","l"],
["logs","軒下の薪","m"],["gingerbread","ジンジャーブレッドのおうち","m"],["yardlights","庭の星のランタン","l"],["star","ツリーの星","s"],["music","雪だるまのオルゴール","s"],["cookies","星型クッキー","s"],["train","走る木のミニ鉄道","w"],["blanket","赤いブランケット","m"],
["bell","玄関のベル","s"],["nutcracker","くるみ割り人形","t"],["mailbox","サンタ宛ての赤いポスト","t"],["minitree","窓辺のミニツリー","m"],["arch","庭の光るアーチ","l"],["deer","木のトナカイ","l"],["path","星の小道","w"],["igloo","小さなかまくら","l"],
["poinsettia","ポインセチア","m"],["picture","雪山の額絵","w"],["side-table","木のサイドテーブル","m"],["candle","星形のキャンドル","s"],
["skates","赤いスケート靴","m"],["bunting","玄関の三角ガーランド","w"],["welcome","木のトナカイ看板","t"],["basket","編みかごのりんご","m"],
["feeder","雪をかぶった餌皿","t"],["penguin","雪で作ったペンギン","m"],["tiny-cabin","雪の庭のミニハウス","l"],["windbell","星と月のウィンドチャイム","t"],
["ice-rink","雪うさぎのミニスケートリンク","l"],["snow-globe","雪が舞うスノードーム","s"],["pinwheel","雪の風車","t"],
["icicle-lights","軒先のつららイルミネーション","w"],["cocoa-cart","湯気の立つココア屋台","l"],["loft-star","屋根裏の回る星飾り","m"],
["cuckoo-clock","木彫りの振り子時計","t"],["paper-village","灯りのともる紙のミニ村","w"],
["letter-desk","サンタへの手紙を書いた机","l"],["glass-moon","窓に揺れるお月さま","s"],
["snow-fox","雪の上で眠るキツネ","m"],["ski-rack","木のスキー置き場","t"],
["sock-mouse","靴下で眠る小さなネズミ","s"],["ginger-friends","仲良しジンジャークッキー人形","m"],
["sky-sleigh","トナカイが引くサンタの空飛ぶそり","l"],["bed","屋根裏の木のベッド","l"],
["tea-set","冬の赤いティーポット","m"],["camera","思い出を撮る小さなカメラ","s"],["postcards","冬の絵はがきの額","s"],["herb-bottles","スパイスの小瓶","s"],["telescope","屋根裏の小さな望遠鏡","t"],["distant-station","灯りのともる雪の駅舎","l"],["footbridge","雪の木製橋","w"],["weather-vane","小さな風見鶏","t"],["mushroom-patch","冬の木の実と雪のきのこ","m"],["umbrella-stand","雪かさ立て","t"],["picnic-hamper","冬のランチバスケット","m"],["bird-flight","冬空を飛ぶ小鳥の群れ","w"]
];
const S={s:[31,25],m:[43,36],l:[60,48],t:[35,65],w:[65,29]},KEY="smoke-cabin-decor-v2";
const by=new Map(C.map(x=>[x[0],x]));
// Keep the first delivery approachable; subsequent visits are intentionally irregular.
const SLEIGH_PRIZE="sky-sleigh";
const firstDelay=owned=>owned?60000:900;
const visitDelay=rng=>60000+Math.floor(rng()*30001);
function model(storage,rng=Math.random){
 const owned=new Set();let next=Infinity,at=-Infinity,pending=null,chosen=null,last=null;
 function read(){owned.clear();try{const v=JSON.parse(storage.getItem(KEY)||"[]");if(Array.isArray(v))v.forEach(id=>{if(by.has(id))owned.add(id);});}catch{}}
 read();next=firstDelay(owned.size);
 function tick(now,draw=rng){
  if(now>=next&&owned.size<C.length){
   const left=C.filter(x=>!owned.has(x[0]));
   const roll=draw(), sky=left.find(x=>x[0]===SLEIGH_PRIZE);
   // Make the sky surprise easier to encounter without prescribing an opening order.
   const odds=.14, pool=sky?left.filter(x=>x!==sky):left;
   const pick=sky?(roll-odds)/(1-odds):roll;
   chosen=(sky&&(roll<odds||!pool.length))?sky:pool[Math.min(pool.length-1,Math.floor(pick*pool.length))];
   at=now;next=Infinity;
  }
  if(chosen&&now>=at+5100){pending=chosen;chosen=null;}
  const e=now-at,s=n=>Math.max(0,Math.min(1,n)),curve=n=>n*n*(3-2*n);
  const visit=e<0||e>=12900?"away":e<5100?"arriving":e<7700?"delivering":"leaving";
  const p=e<5100?curve(s(e/5100)):e<7700?1:1-curve(s((e-7700)/5200));
  return {visit,x:1508-408*p,y:1003-34*p,walk:visit==="arriving"||visit==="leaving",step:e,pending};
 }
 function open(now){
  if(!pending||owned.has(pending[0]))return null;
  const prize=pending;owned.add(prize[0]);pending=null;last={id:prize[0],at:now};next=Math.max(now+visitDelay(rng),at+14100);
  try{storage.setItem(KEY,JSON.stringify([...owned]));}catch{}return prize;
 }
 function reset(now){owned.clear();pending=null;chosen=null;at=-Infinity;last=null;next=now+firstDelay(0);try{storage.removeItem(KEY);}catch{}}
 return {owned,tick,open,reset,get last(){return last;}};
}
const DOOR_KEY="smoke-cabin-door-v1", DOOR_TARGET=100;
const BONUS=["窓辺の金色の星飾り","暖炉横の木彫りトナカイ","庭の青い光のクリスマスツリー"];
function doorModel(storage){
 let count=0,claimed=0,isOpen=false,changed=-Infinity,surprise=0;
 try{
  const saved=JSON.parse(storage.getItem(DOOR_KEY)||"{}")||{};
  if(Number.isInteger(saved.count))count=Math.min(DOOR_TARGET,Math.max(0,saved.count));
  if(count===DOOR_TARGET&&Number.isInteger(saved.claimed))claimed=Math.min(BONUS.length,Math.max(0,saved.claimed));
 }catch{}
 const save=()=>{try{storage.setItem(DOOR_KEY,JSON.stringify({count,claimed}));}catch{}};
 function tick(now){if(isOpen&&now-changed>=1500){isOpen=false;changed+=1500;}}
 function toggle(now){
  tick(now);
  isOpen=!isOpen;changed=now;
  if(!isOpen)return false;
  surprise=(surprise+1)%3;
  if(count<DOOR_TARGET){count++;save();return count===DOOR_TARGET;}
  return false;
 }
 function claim(){
  if(count!==DOOR_TARGET||claimed===BONUS.length)return null;
  const prize=BONUS[claimed++];save();return prize;
 }
 function reset(){count=claimed=surprise=0;isOpen=false;changed=-Infinity;try{storage.removeItem(DOOR_KEY);}catch{}}
 return {toggle,tick,claim,reset,get count(){return count;},get claimed(){return claimed;},get open(){return isOpen;},get changed(){return changed;},get surprise(){return surprise;},get remaining(){return count===DOOR_TARGET?BONUS.length-claimed:0;}};
}
const RESIDENT_KEY="smoke-cabin-santa-resident-v1", RESIDENT_MIN=42, RESIDENT_ODDS=.12;
const LAND_MS=7600;
function residentModel(storage,rng=Math.random){
 let moved=false,fallAt=null,activity=null,until=-Infinity;
 try{moved=storage.getItem(RESIDENT_KEY)==="1";}catch{}
 function tryFlight(now,owned,free){
  if(moved||fallAt!==null||owned.size<RESIDENT_MIN||!free||rng()>=RESIDENT_ODDS)return false;
  fallAt=now;return true;
 }
 function tick(now){
  if(fallAt===null||now-fallAt<LAND_MS)return false;
  fallAt=null;moved=true;
  try{storage.setItem(RESIDENT_KEY,"1");}catch{}
  return true;
 }
 function choose(now,owned,hour){
  if(!moved)return null;
  if(owned.has("bed")&&(hour>=22||hour<6))return "sleep";
  const options=["window","hearth"];
  if(owned.has("chair"))options.push("sit");
  if(owned.has("mug"))options.push("cocoa");
  if(owned.has("books"))options.push("read");
  if(now>=until||!options.includes(activity)){
   const other=options.filter(x=>x!==activity);
   activity=other[Math.floor(rng()*other.length)];until=now+11000+rng()*14000;
  }
  return activity;
 }
 function reset(){moved=false;fallAt=null;activity=null;until=-Infinity;try{storage.removeItem(RESIDENT_KEY);}catch{}}
 return {tryFlight,tick,choose,reset,get moved(){return moved;},get fallAt(){return fallAt;}};
}
// Browser-local collection repair: no server, account or other visitor is affected.
const BAK="smoke-cabin-collection-checkpoint-v1";
function collectionCommand(storage,restore=false){
 const prev={items:storage.getItem(KEY),door:storage.getItem(DOOR_KEY)};
 const archived=storage.getItem(BAK);
 const apply=(snapshot)=>{for(const [k,v] of [[KEY,snapshot.items],[DOOR_KEY,snapshot.door]]){if(v===null)storage.removeItem(k);else storage.setItem(k,v);}};
 if(restore){
  if(!archived)return false;
  let snapshot;try{snapshot=JSON.parse(archived);}catch{return false;}
  if(!snapshot||![snapshot.items,snapshot.door].every(v=>v===null||typeof v==="string"))return false;
  try{apply(snapshot);storage.removeItem(BAK);return true;}catch(e){try{apply(prev);}catch{}throw e;}
 }
 try{
  if(!archived)storage.setItem(BAK,JSON.stringify(prev));
  apply({items:JSON.stringify(C.map(x=>x[0])),door:JSON.stringify({count:DOOR_TARGET,claimed:BONUS.length})});
  return C.length+BONUS.length;
 }catch(e){try{apply(prev);if(!archived)storage.removeItem(BAK);}catch{}throw e;}
}
function sceneZone(x,y){
 if(x>=421&&x<=574&&y>=290&&y<=353)return "a";
 if(x>=302&&x<=692&&y>=688&&y<=730)return "b";
 return null;
}
function sceneGesture(){
 let first=null,count=0,second=0,began=0,last=0;
 const reset=()=>{first=null;count=0;second=0;began=0;last=0;};
 return (zone,now)=>{
  if(!zone){reset();return null;}
  if(first&&(now-last>4300||now-began>20000||now<last))reset();
  if(!first){first=zone;count=1;began=last=now;return null;}
  last=now;
  if(count<7){if(zone===first){count++;return null;}reset();first=zone;count=1;began=last=now;return null;}
  if(zone===first){if(second){reset();first=zone;count=1;began=last=now;}return null;}
  if(++second!==3)return null;
  const action=first==="a"?"grant":"undo";reset();return action;
 };
}
if(typeof module!=="undefined"){module.exports={C,S,model,firstDelay,visitDelay,doorModel,DOOR_TARGET,BONUS,residentModel,RESIDENT_MIN,RESIDENT_ODDS,LAND_MS,collectionCommand,sceneZone,sceneGesture};return;}
let storage;try{storage=localStorage;}catch{}
const local=storage||{getItem:()=>null,setItem:()=>{},removeItem:()=>{}};
// Deliberately no menu or button; this command operates only on the caller's local save.
Object.defineProperty(window,"_k47",{
 enumerable:false,configurable:false,writable:false,
 value:function(code,mode){
  if(code!=="Q7m-29"||!storage||(mode!==undefined&&mode!=="undo"))return false;
  const result=collectionCommand(storage,mode==="undo");
  if(result)location.reload();
  return result;
 }
});

const state=model(local),secret=doorModel(local),resident=residentModel(local);
const room=document.querySelector(".room"),gift=document.querySelector("#open-gift"),reset=document.querySelector("#reset-gifts"),ask=document.querySelector("#reset-dialog"),status=document.querySelector("#gift-status"),reduce=matchMedia("(prefers-reduced-motion: reduce)");
const door=document.querySelector("#door"),bonus=document.querySelector("#bonus-gift");
const sceneSequence=sceneGesture();
room.addEventListener("click",event=>{
 if(!storage||event.button!==0||event.target.closest("button,dialog,select,a")){sceneSequence(null,performance.now());return;}
 const bounds=room.getBoundingClientRect();
 if(!bounds.width||!bounds.height)return;
 const hit=sceneZone((event.clientX-bounds.left)/bounds.width*1536,(event.clientY-bounds.top)/bounds.height*1024);
 const action=sceneSequence(hit,performance.now());
 if(action){const result=collectionCommand(storage,action==="undo");if(result)location.reload();}
});

bonus.append(gift.querySelector("svg").cloneNode(true));
let activeTime=0,prev=null,phase,doorRewardAt=-Infinity;
function syncDoor(){
 const open=String(secret.open),remaining=secret.remaining, marks="✦".repeat(remaining);
 if(door.getAttribute("aria-pressed")!==open){
  door.setAttribute("aria-pressed",open);
  door.setAttribute("aria-label",secret.open?"玄関のドアを閉める":"玄関のドアを開ける");
 }
 if(bonus.dataset.marks!==marks){
  bonus.hidden=!remaining;bonus.dataset.marks=marks;
  bonus.setAttribute("aria-label","ひみつのプレゼントを開ける（あと"+remaining+"個）");
  bonus.style.setProperty("--wrap",["#557b96","#ad6951","#477f72"][secret.claimed]||"#557b96");
 }
 reset.hidden=!state.owned.size&&!secret.count;
}
door.addEventListener("click",()=>{
 const won=secret.toggle(activeTime);syncDoor();
 if(won){doorRewardAt=activeTime;status.textContent="玄関からひみつのプレゼントが3個届きました。";}
});
bonus.addEventListener("click",()=>{
 const prize=secret.claim();if(!prize)return;
 doorRewardAt=activeTime;syncDoor();
 status.textContent=(CabinSeasons.active.key==="christmas"?prize:["季節の吊り飾り","季節の動物の置物","季節の花鉢"][secret.claimed-1])+"が届きました。"+(secret.remaining?" ひみつのプレゼントはあと"+secret.remaining+"個。":"");
 if(!secret.remaining)door.focus({preventScroll:true});
});
function tick(now){
 if(prev!==null&&!document.hidden)activeTime+=Math.min(1000,now-prev);prev=now;
 phase=state.tick(activeTime);
 if(activeTime===0&&now>0)phase=state.tick(activeTime);
 const id=phase.pending?.[0]||"";
 const giftLabel=CabinSeasons.active.key==="christmas"?"サンタのプレゼントを開ける":"季節のプレゼントを開ける";if(gift.getAttribute("aria-label")!==giftLabel)gift.setAttribute("aria-label",giftLabel);
 if(gift.dataset.id!==id){
  gift.dataset.id=id;gift.hidden=!id;
  if(id){
   const [w,h]=S[phase.pending[2]], palette=["#b7493b","#3d785e","#bd8548","#577d9a"];
   gift.style.setProperty("--gw",w);gift.style.setProperty("--gh",h);
   gift.style.setProperty("--wrap",palette[C.indexOf(phase.pending)%4]);
   gift.setAttribute("aria-label",CabinSeasons.active.key==="christmas"?"サンタのプレゼントを開ける":"季節のプレゼントを開ける");
  }
 }
 if(room.dataset.gifts!==String(state.owned.size))room.dataset.gifts=String(state.owned.size);
 secret.tick(activeTime);syncDoor();
 if(resident.tick(activeTime))status.textContent="そりから落ちたサンタが、家の中で暮らし始めました。";
 return {...phase, activeTime, resident:resident.moved, falling:resident.fallAt!==null};
}
gift.addEventListener("click",()=>{
 const prize=state.open(activeTime);if(!prize)return;
 gift.hidden=true;reset.hidden=false;reset.focus({preventScroll:true});
 status.textContent=(CabinSeasons.active.key==="christmas"?prize[1]:(SeasonDecor.objectFor(prize[0],CabinSeasons.active)?.name||"季節の飾り"))+"が届きました。"+(prize[0]==="sky-sleigh"&&CabinSeasons.active.key==="christmas"?"空の右端を見てみよう。":"")+(state.owned.size===C.length?"すべての飾りがそろいました。":"");
});
reset.addEventListener("click",()=>{if(state.owned.size||secret.count){ask.returnValue="";ask.showModal();}});
ask.addEventListener("close",()=>{if(ask.returnValue==="clear"){state.reset(activeTime);secret.reset();resident.reset();globalThis.CabinSeasonResidents?.reset();try{storage?.removeItem(BAK);}catch{}
 flightStart=lastFlightGift=-Infinity;flyAgain=Infinity;hadSleigh=false;spillFlight=-1;
 doorRewardAt=-Infinity;gift.hidden=true;syncDoor();status.textContent="飾りをすべて片付けました。";}});
document.addEventListener("visibilitychange",()=>{prev=null;});
const wood="#a46a41",dark="#664734",cream="#fff0cb",snow="#fcf7ec",green="#50856a",pine="#376b55",red="#b74f43",gold="#eac476",blue="#85adbb",silver="#e0ecea";
let g;
function oval(x,y,rx,ry,c,a=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,2*Math.PI);g.fill();}
function rect(x,y,w,h,c,r=3){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();}
function poly(c,...p){g.fillStyle=c;g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length;i++)g.lineTo(...p[i]);g.closePath();g.fill();}
function line(c,w,...p){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length;i++)g.lineTo(...p[i]);g.stroke();}
function star(x,y,r,c){const p=Array.from({length:10},(_,i)=>[x+Math.sin(i*Math.PI/5)*r*(i%2?.45:1),y-Math.cos(i*Math.PI/5)*r*(i%2?.45:1)]);poly(c,...p);}
function glow(x,y,r,a=.48){const b=g.createRadialGradient(x,y,1,x,y,r);b.addColorStop(0,"rgba(255,225,157,"+a+")");b.addColorStop(1,"rgba(255,225,157,0)");g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r);}
function tree(x,y,h){
 const w=h*.38;oval(x,y+3,w*.75,6,"#644f3b24");rect(x-h*.052,y-h*.24,h*.104,h*.24,dark);
 for(const i of [2,1,0]){const top=y-h+i*h*.22, s=w*(.65+i*.22);poly(i%2?pine:green,[x,top],[x-s,top+h*.43],[x+s,top+h*.43]);}
 for(const [dx,dy,c] of [[0,.19,red],[-.13,.39,gold],[.1,.43,blue],[-.19,.61,blue],[.18,.65,red],[0,.73,gold]])oval(x+dx*h,y-h+dy*h,h*.034,h*.033,c);
}
function giftArt(id,t,day){
 switch(id){
 case "tree":tree(240,896,151);break;
 case "rug":oval(790,924,109,16,"#86624646");oval(790,922,105,13,green);oval(790,922,92,10,gold);oval(790,922,85,7,"#4b7a5e");oval(790,922,55,4,"#97ba99");break;
 case "bed":{
  // A little loft to the right of the chimney; leave the moon above it untouched.
  rect(580,640,149,9,"#8c5737",2);line("#cb965d",2,[583,641],[726,641]);
  poly("#8b5637",[590,649],[611,649],[590,669]);poly("#8b5637",[707,649],[720,649],[720,670]);
  rect(589,590,9,50,"#875035",4);rect(708,612,8,28,"#915635",4);
  rect(593,606,121,30,"#a86a42",8);rect(597,609,107,19,"#fae5bd",5);
  rect(600,608,29,15,"#fff0d2",5);line("#d7b892",1.2,[606,619],[622,619]);
  bedQuilt(0);
  line("#bf8855",1.4,[597,633],[711,633]);
  break;
 }
 case "chair":oval(794,917,75,9,"#6c483929");rect(735,882,13,38,dark);rect(838,882,13,38,dark);rect(744,818,103,78,"#bf5546",24);rect(752,836,88,63,"#bd594a",17);rect(726,853,32,52,"#a44237",15);rect(827,853,37,52,"#a44237",15);rect(746,876,94,28,"#bd5545",9);break;
 case "blanket":{
  const x=state.owned.has("chair")?775:834,y=state.owned.has("chair")?830:888;
  poly(cream,[x,y],[x+53,y],[x+57,y+66],[x-4,y+66]);for(let i=0;i<3;i++)rect(x-1,y+10+i*19,56,4,red,1);for(let k=0;k<10;k++)rect(x+k*5,y+65,2,6,cream,0);break;}
 case "wreath":oval(990,818,28,28,pine);oval(990,818,16,16,"#41604c");for(let i=0;i<13;i++){const a=i*.483;oval(990+22*Math.cos(a),818+22*Math.sin(a),7,4,i%2?green:"#698f59",a+1.6);}oval(983,839,9,5,red,-.65);oval(998,839,9,5,red,.65);break;
 case "lanterns":for(const x of [926,1056]){glow(x,812,32,.33+.12*Math.sin(t*.005+x));line(dark,2,[x,793],[x,804]);poly(dark,[x,798],[x-10,807],[x+10,807]);poly("#ad783f",[x-8,807],[x+8,807],[x+6,830],[x-6,830]);rect(x-4,810,8,16,"#ffe2a2",1);}break;
 case "snowman":oval(1150,966,32,6,"#86a0a138");oval(1150,944,24,22,snow);oval(1150,918,17,17,snow);line(wood,3,[1133,938],[1119,925]);line(wood,3,[1167,936],[1178,926]);rect(1133,923,35,6,red);rect(1156,925,6,18,red);oval(1144,915,2,2,dark);oval(1156,915,2,2,dark);poly("#e8a868",[1150,919],[1163,922],[1150,923]);rect(1130,903,41,5,dark);rect(1138,889,25,15,dark);break;
 case "garland":{
  const q=[[340,592],[370,605],[402,604],[437,607],[468,591],[502,576],[568,579],[595,598],[629,611],[662,612],[691,605],[721,593]];
  line("#775e46",2.8,...q.map(([x,y])=>[x,y-7]));
  q.forEach(([x,y],i)=>{if(i<day.lit)glow(x,y,22,.64+.1*Math.sin(t*.002+i));oval(x,y,5.7,8,i<day.lit?[gold,red,blue,green][i%4]:"#a38d5c");if(i<day.lit)oval(x-1,y-2,1.8,2.6,cream);});break;}
 case "boots":for(const x of [1037,1056]){rect(x,894,14,29,wood);rect(x-4,919,20,8,dark,3);rect(x-1,890,16,7,cream);}break;
 case "curtains":for(const s of [-1,1]){const x=781;poly("#f5d8a6",[x+s*8,699],[x+s*48,696],[x+s*48,792],[x+s*39,792],[x+s*31,755]);line("#ad7350",3,[x+s*30,754],[x+s*48,750]);}break;
 case "birdhouse":rect(1347,804,8,70,wood);rect(1334,782,32,33,"#b88152");poly(red,[1329,785],[1350,764],[1371,785]);oval(1351,796,5,5,dark);line(dark,2,[1346,806],[1357,806]);break;
 case "books":rect(586,680,74,13,"#52859e");rect(592,668,65,12,gold);rect(587,656,66,12,red);line(cream,1,[602,673],[649,673]);break;
 case "fence":{
  const pts=[[1136,867],[1252,878],[1370,892],[1510,907]];
  for(const k of [3,16]){line("#966d55",5,...pts.map(([x,y])=>[x,y+k]));line("#f0eae0",1.6,...pts.map(([x,y])=>[x,y+k-2]));}
  for(const [x,y] of pts){rect(x-4,y-13,9,42,"#987358");oval(x+.5,y-11,6.5,3,snow);}break;}
 case "stockings":for(const [x,c] of [[349,red],[647,green]]){line(dark,2,[x,711],[x,725]);rect(x-11,726,21,37,c);rect(x-11,751,31,15,c,6);rect(x-12,725,23,8,cream);}break;
 case "doormat":poly("#936646",[949,925],[1022,925],[1029,942],[943,942]);line(gold,2,[949,939],[1023,939]);break;
 case "mug":rect(654,668,18,25,red,3);oval(673,680,5,6,red);oval(674,680,3,3,"#af7a50");oval(663,670,8,3,"#885233");line(silver,1,[663,662],[661+2*Math.sin(t*.004),654]);break;
 case "sleigh":line(dark,5,[1342,992],[1403,1010],[1418,1005]);line(wood,4,[1357,981],[1353,994]);line(wood,4,[1395,992],[1398,1007]);line(red,9,[1348,979],[1401,991],[1413,988]);break;
 case "logs":for(const [x,y] of [[914,930],[926,930],[938,930],[921,918],[933,918],[928,906]]){rect(x-10,y-5,16,10,wood);oval(x+3,y,6,5,"#d2a36e");oval(x+3,y,3,2,"#ae8256");}break;
 case "gingerbread":rect(381,656,35,38,"#b47847");poly("#925638",[375,659],[399,638],[424,659]);line(cream,2,[377,658],[399,640],[422,657]);rect(394,677,10,17,red,2);oval(399,669,4,4,cream);break;
 case "yardlights":for(const [x,y] of [[1148,987],[1230,1001],[1311,1008]]){line(wood,4,[x,y-25],[x,y]);glow(x,y-27,23,.55);star(x,y-28,10,gold);}break;
 case "star":if(day.star){const x=state.owned.has("tree")?240:446,y=state.owned.has("tree")?735:678;glow(x,y,35,.75);star(x,y,17,"#ffe38a");}else{star(446,685,9,gold);}break;
 case "music":rect(315,682,28,12,red,3);oval(329,680,6,6,cream);oval(329,672,4,4,snow);rect(325,666,8,3,pine);break;
 case "cookies":oval(571,691,23,4,silver);for(const [x,y] of [[558,689],[571,688],[580,691]]){star(x,y-2,7,"#d49b61");oval(x,y-2,2,1,cream);}break;
 case "train":{
  oval(520,936,132,11,"#8b623e75");oval(520,934,127,7,"#c69356");const x=520+115*Math.sin(t*.00085);
  rect(x-19,919,34,12,red);rect(x-16,912,13,13,pine);rect(x+9,915,4,7,dark);oval(x-12,932,4,4,dark);oval(x+7,932,4,4,dark);break;}
 case "bell":poly(gold,[1010,844],[1014,835],[1018,835],[1021,845]);oval(1016,846,2.5,2.5,dark);line(red,2,[1016,834],[1016,829]);break;
 case "nutcracker":rect(894,847,18,11,dark,2);rect(898,858,11,13,"#ebbf94");rect(893,870,21,22,red);line(gold,2,[895,878],[912,878]);rect(896,892,15,18,"#668c9e",1);rect(893,905,21,5,dark);break;
 case "mailbox":rect(1124,825,8,52,wood);rect(1114,808,38,25,red,7);rect(1142,811,9,17,"#923e36",4);line(gold,2,[1130,815],[1130,803],[1138,803]);break;
 case "minitree":rect(739,784,20,15,wood);tree(749,788,40);break;
 case "arch":line(pine,11,[1212,972],[1212,923],[1229,900],[1251,886],[1278,890],[1298,909],[1310,934],[1310,984]);for(const [x,y] of [[1213,943],[1215,923],[1229,903],[1252,892],[1279,894],[1298,915],[1308,937],[1310,959]]){glow(x,y,12,.6);oval(x,y,3,3,cream);}break;
 case "deer":oval(1423,864,21,11,wood);for(const x of [1411,1435])line(wood,4,[x,865],[x-2,889]);line(wood,10,[1435,861],[1447,839]);oval(1452,841,12,6,wood);line(dark,2,[1443,834],[1440,824],[1434,820]);line(dark,2,[1449,834],[1449,823],[1456,817]);oval(1461,842,3,3,red);break;
 case "path":for(let i=0;i<8;i++){const x=1114+27*i,y=974+4.9*i;oval(x,y,9,3,"#d4b17a");star(x,y-4,6,i%2?gold:cream);}break;
 case "poinsettia":rect(495,672,31,21,red,5);for(const [dx,dy] of [[-9,-5],[6,-8],[15,-1],[-14,2]])oval(511+dx,670+dy,11,5,pine,dx*.04);for(const a of [0,1.26,2.51,3.77,5.03])oval(511+7*Math.cos(a),657+7*Math.sin(a),9,4,"#c4594b",a);oval(511,657,3,3,gold);break;
 case "picture":rect(196,715,61,38,dark,4);rect(201,720,51,28,"#b9d5dd",1);poly("#749ba8",[201,747],[221,724],[238,747]);poly(snow,[215,730],[221,724],[228,733],[223,731]);poly("#8eacb4",[226,747],[243,729],[252,740],[252,747]);break;
 case "side-table":oval(703,915,22,4,"#65442c2f");rect(700,870,6,43,wood,2);oval(703,912,16,3,dark);oval(703,869,24,6,wood);line(gold,1,[683,868],[722,868]);break;
 case "candle":{const table=state.owned.has("side-table"), x=table?702:470,y=table?868:692;glow(x,y-20,22,.38+.14*Math.sin(t*.006));star(x,y-8,11,"#ba6155");oval(x,y-21,3,6,"#ffcf79");break;}
 case "skates":for(const [x,y] of [[965,879],[976,893]]){line(wood,1,[x,y-14],[x+1,y-31]);rect(x-5,y-16,11,13,red,2);rect(x-5,y-8,17,8,red,3);line(silver,2,[x-5,y+5],[x+9,y+5],[x+12,y+1]);line(cream,1,[x,y-10],[x+5,y-7]);}break;
 case "bunting":{const pts=[[905,758],[936,770],[969,773],[1000,774],[1031,783],[1067,793]];line(dark,2,...pts);pts.forEach(([x,y],i)=>poly([red,green,gold,blue][i%4],[x-5,y],[x+8,y],[x+1,y+12]));break;}
 case "welcome":rect(1110,905,7,42,wood);rect(1091,894,45,23,"#b48355",6);oval(1113,906,5,4,cream);line(cream,1.5,[1109,903],[1105,897],[1102,897]);line(cream,1.5,[1117,903],[1121,897],[1124,897]);oval(1116,909,2,2,red);break;
 case "basket":{const x=699,y=929;oval(x,y-8,16,11,wood);line("#c5955e",2,[686,y-12],[689,y-23],[700,y-27],[710,y-22],[715,y-12]);for(const [dx,dy] of [[-7,-16],[3,-20],[8,-15]])oval(x+dx,y+dy,5,5,red);poly("#be8e59",[683,y-14],[715,y-14],[711,y],[689,y]);line(gold,1,[688,y-8],[712,y-8]);break;}
 case "feeder":{const x=1394,y=900;rect(x-3,y-28,6,29,wood);oval(x,y-32,20,7,"#8da6a7");oval(x,y-35,16,5,snow);const p=(t%14500)/14500;if(p<.45){const yy=y-38-Math.max(0,Math.sin(p*24))*3;oval(x+6,yy,8,5,"#a97757");oval(x+11,yy-4,4,4,dark);poly(gold,[x+15,yy-5],[x+20,yy-3],[x+15,yy-2]);}break;}
 case "penguin":{const x=1462,y=974;oval(x,y+2,17,4,"#9eb3b940");oval(x,y-15,12,17,"#738c99");oval(x,y-13,8,12,snow);oval(x,y-29,9,8,"#738c99");oval(x+1,y-27,6,4,cream);oval(x+4,y-29,1.5,1.4,dark);poly(gold,[x+5,y-28],[x+12,y-26],[x+5,y-24]);line(red,4,[x-9,y-22],[x+8,y-22]);break;}
 case "tiny-cabin":{const x=1261,y=850;rect(x-22,y-32,46,36,wood);poly(red,[x-29,y-30],[x,y-55],[x+30,y-30]);line(snow,4,[x-28,y-31],[x,y-54],[x+29,y-31]);rect(x-8,y-24,17,14,gold);glow(x,y-17,23,.44);line(dark,1,[x,y-23],[x,y-11]);break;}
 case "windbell":{const x=858,y=697,a=Math.sin(t*.0027)*4;line(dark,1.5,[x,y],[x+a,y+20]);star(x+a,y+22,9,gold);for(let i=0;i<3;i++){line(pine,1,[x+a,y+23],[x-8+i*8+a*1.5,y+35+i%2*8]);oval(x-8+i*8+a*1.5,y+37+i%2*8,2,5,silver);}break;}
 case "ice-rink":{
  const x=228,y=986,u=reduce.matches?0:t*.00072;
  oval(x,y+3,87,23,"#bfd3d9");oval(x,y,78,17,"#a6c9d9");oval(x-8,y-1,62,12,"#c6e0e7");
  line("#eef4f1",2,[x-67,y+1],[x-35,y-3],[x+10,y-7]);line("#eef4f1",1.5,[x+17,y+8],[x+52,y+3],[x+65,y-2]);
  const px=x+54*Math.cos(u),py=y+8*Math.sin(u),dir=Math.sin(u)>0?-1:1;
  oval(px,py+1,12,3,"#7b9dab55");g.save();g.translate(px,py);g.scale(dir,1);
  oval(-5,-23,2.5,10,snow,-.2);oval(2,-24,2.5,10,snow,.14);oval(0,-10,10,9,snow);oval(5,-16,7,7,snow);
  oval(8,-17,1.2,1.2,dark);line(red,3,[-3,-9],[7,-9]);line(red,2,[-3,-9],[-10,-6]);
  line(blue,2,[-7,0],[1,1],[4,-1]);line(blue,2,[3,-1],[10,0],[12,-2]);g.restore();break;}
 case "snow-globe":{
  const x=700,y=791;line(wood,4,[682,813],[716,813]);rect(x-12,y+13,24,7,red,3);
  oval(x,y,14,14,"#a4c8d9");oval(x-3,y-2,9,11,"#c6dce2");
  poly(pine,[x,y-7],[x-7,y+7],[x+7,y+7]);poly(green,[x,y-10],[x-5,y+2],[x+5,y+2]);
  g.save();g.beginPath();g.arc(x,y,12,0,Math.PI*2);g.clip();
  for(let j=0;j<9;j++)oval(x-11+((j*11)%23),y-12+(j*7+(reduce.matches?0:t*.015*(1+j%3*.35)))%24,1.2,1.2,snow);
  g.restore();break;}
 case "pinwheel":{
  const x=52,y=888;line(wood,4,[x,y+3],[x,y+56]);oval(x,y+56,11,3,"#c8d4cf");
  g.save();g.translate(x,y);g.rotate(reduce.matches?.15:t*.003);
  for(let k=0;k<4;k++){g.rotate(Math.PI/2);poly(k%2?pine:red,[0,0],[3,-22],[18,-19],[20,-12],[10,-10]);}
  oval(0,0,4,4,gold);g.restore();break;}
 case "icicle-lights":{
  for(const [n,[x,y]] of [[111,739],[143,707],[174,674],[206,644],[241,616],[276,585],[311,553],[347,520],[382,487],[418,456],[460,421],[504,391],[551,400],[596,434],[639,469],[682,501],[725,536],[768,573],[811,609],[852,650],[893,682]].entries()){
   const a=reduce.matches?.49:.45+.16*Math.sin(t*.003+n*.63),h=8+n%3*4;
   glow(x,y+5,14,a);poly("#daeff2",[x-3,y],[x+3,y],[x,y+h]);oval(x,y+3,1.6,2.6,cream);
  }break;}
 case "cocoa-cart":{
  const x=1175,y=841;oval(x,y+5,22,4,"#9a877754");rect(x-18,y-23,36,25,wood);
  for(const dx of [-16,16])line(dark,2,[x+dx,y-48],[x+dx,y+1]);
  poly("#a3463d",[x-22,y-41],[x-16,y-55],[x+16,y-55],[x+23,y-41]);
  for(const dx of [-15,-5,5,15])rect(x+dx-3,y-42,6,5,cream,1);
  line(cream,2,[x-12,y-12],[x+12,y-12]);rect(x-5,y-32,10,9,red,2);
  for(let i=0;i<3;i++){const u=(i/3+(reduce.matches?0:t*.0008))%1;oval(x+3*u,y-34-u*15,2+3*u,1.4+u*2,"rgba(253,240,213,"+(.52*(1-u))+")");}break;}
 case "loft-star":{
  const x=522,y=483,phase=reduce.matches?.7:t*.00135;
  line("#865b40",1.8,[x,y-60],[x,y-2]);glow(x,y,30,.56+.1*Math.sin(phase));
  g.save();g.translate(x,y);g.rotate(.12*Math.sin(phase));g.scale(.64+.34*Math.cos(phase),1);
  star(0,0,18,gold);star(0,-1,12,cream);g.restore();break;}
 case "cuckoo-clock":{
  const x=865,y=741,s=reduce.matches?0:Math.sin(t*.003)*8;
  line(dark,2,[x,y+12],[x+s,y+38]);oval(x+s,y+39,4,6,gold);
  rect(x-15,y-12,30,31,wood,3);poly(red,[x-20,y-10],[x,y-28],[x+20,y-10]);line(gold,2,[x-18,y-10],[x,y-25],[x+18,y-10]);
  oval(x,y+3,10,10,cream);line(dark,1.7,[x,y-3],[x,y+3],[x+5,y+5]);break;}
 case "paper-village":{
  line(wood,3,[240,696],[297,696]);
  for(const [x,y,h,c] of [[251,696,24,blue],[270,696,36,red],[286,696,21,pine]]){
   rect(x-8,y-h*.56,16,h*.6,c,1);poly(c,[x-11,y-h*.52],[x,y-h],[x+11,y-h*.52]);
   line(snow,2,[x-10,y-h*.53],[x,y-h],[x+10,y-h*.53]);glow(x,y-8,9,.48);rect(x-2,y-13,5,8,cream,1);
  }break;}
 case "letter-desk":{
  const x=345,y=907;oval(x,y+6,34,5,"#694f3d35");rect(x-24,y-24,7,28,dark);rect(x+19,y-24,7,28,dark);
  rect(x-31,y-32,62,12,wood);line("#d0a477",2,[x-27,y-31],[x+27,y-31]);
  poly(cream,[x-16,y-34],[x+4,y-37],[x+13,y-32],[x-8,y-29]);oval(x+1,y-33,3,2,red);
  rect(x+20,y-45,6,12,pine);line(gold,2,[x+21,y-46],[x+13,y-54]);break;}
 case "glass-moon":{
  const x=587,y=519, sway=reduce.matches?0:Math.sin(t*.0018)*3;
  line(wood,1.7,[x,y-33],[x+sway,y]);glow(x+sway,y+5,26,.42);
  g.save();g.translate(x+sway,y+5);g.rotate(.17);g.fillStyle=gold;
  g.beginPath();g.arc(0,0,13,.82,5.4);g.quadraticCurveTo(-2,0,9,9.5);g.fill();
  star(12,-6,3,cream);g.restore();break;}
 case "snow-fox":{
  const x=98,y=996,b=reduce.matches?0:Math.sin(t*.002)*1.5;
  oval(x,y+3,28,6,"#86a1a841");oval(x-3,y-11,19,11,"#be774e");
  oval(x-14,y-7,17,7,"#ca865a",.18);oval(x-26,y-9,7,5,cream,.23);
  oval(x+13,y-17+b,12,9,"#ca865a");poly("#ca865a",[x+5,y-20+b],[x+7,y-32+b],[x+14,y-23+b]);
  poly("#b86c48",[x+14,y-23+b],[x+22,y-29+b],[x+22,y-18+b]);
  oval(x+18,y-12+b,9,4,cream);line(dark,1.4,[x+16,y-17+b],[x+20,y-17+b]);oval(x+26,y-14+b,2.2,1.8,dark);break;}
 case "ski-rack":{
  const x=1084,y=904;
  line(dark,4,[x-15,y],[x-14,y-37],[x+18,y-37],[x+19,y]);line(wood,4,[x-15,y-15],[x+19,y-15]);
  for(const [dx,c] of [[-8,red],[5,pine]]){line(c,7,[x+dx-6,y],[x+dx+7,y-57],[x+dx+6,y-63]);line(cream,2,[x+dx,y-29],[x+dx+3,y-41]);}
  break;}
 case "sock-mouse":{
  const x=684,y=964,b=reduce.matches?0:Math.sin(t*.002)*1.6;
  oval(x,y+4,18,4,"#63463330");oval(x,y,16,7,"#b38456");oval(x-1,y-3,11,7,cream);
  oval(x+2,y-10+b,7,5,silver);oval(x-1,y-15+b,3,3,blue);oval(x+4,y-15+b,3,3,blue);
  oval(x+7,y-11+b,1,1,dark);oval(x+10,y-9+b,1.5,1.3,red);line(pine,2,[x-4,y-6],[x+5,y-5]);break;}
 case "ginger-friends":{
  line(wood,3,[668,769],[721,775]);
  for(const [x,y,a] of [[680,753,-.19],[707,758,.18]]){g.save();g.translate(x,y);g.rotate(a);
   line("#a76b43",6,[-10,-2],[0,1],[10,-2]);line("#a76b43",6,[-6,12],[0,4],[6,12]);
   oval(0,1,7,9,"#b5794b");oval(0,-9,7,7,"#be8250");
   oval(-2,-10,1,1,cream);oval(2,-10,1,1,cream);line(cream,1,[-2,-7],[0,-6],[2,-7]);
   oval(0,0,1.2,1.2,red);oval(0,4,1.2,1.2,pine);g.restore();}break;}
 case "igloo":oval(1490,850,40,20,"#9dbcc2");oval(1490,843,38,26,snow);line("#d6e4e5",2,[1462,835],[1516,835]);line("#d6e4e5",2,[1456,846],[1523,846]);oval(1481,857,15,13,"#8aaab5");oval(1481,862,10,9,"#688c9a");break;
 }
}
const layers=["fence","tiny-cabin","feeder","cocoa-cart","birdhouse","mailbox","deer","igloo","arch","path","yardlights","snowman","sleigh","garland","curtains","bed","rug","tree","star","chair","blanket","books","gingerbread","music","cookies","mug","stockings","train","doormat","logs","boots","nutcracker","wreath","lanterns","bell","minitree","poinsettia","picture","side-table","candle","skates","bunting","welcome","basket","penguin","windbell","snow-globe","loft-star","icicle-lights","pinwheel","ice-rink","cuckoo-clock","paper-village","letter-desk","glass-moon","snow-fox","ski-rack","sock-mouse","ginger-friends"];
// Enter beyond the right edge; fly above the smoke digits.
const FLY_MS=10500;
const nextFly=()=>160000+Math.random()*85000;
let lastFlightGift=-Infinity,flightStart=-Infinity,flyAgain=Infinity,hadSleigh=false,spillFlight=-1;
const clamp01=n=>Math.max(0,Math.min(1,n));
function skyDeer(t){
 const swing=Math.sin(t*17)*12;
 line("#77503e",5,[-15,-1],[-19,10],[-28+swing,20]);
 line("#77503e",5,[12,-2],[12,10],[25-swing,17]);
 line("#9c674b",4,[-8,0],[-5,13],[-12-swing,20]);
 line("#9c674b",4,[15,-3],[20,6],[29+swing,14]);
 oval(-3,-8,24,12,"#a36848",-.12);oval(11,-5,9,7,"#ce9b75");
 line("#a36848",13,[12,-12],[24,-28]);oval(30,-29,12,7,"#a36848");
 oval(38,-27,7,4,"#dab390");oval(44,-28,3.2,3.2,red);oval(33,-31,1.6,1.6,"#382d31");
 line("#6b4838",3,[23,-33],[18,-42],[18,-52],[13,-56]);line("#6b4838",2,[18,-45],[11,-48]);
 line("#6b4838",3,[28,-33],[26,-46],[31,-54]);line("#6b4838",2,[27,-47],[34,-47]);
 line(red,4,[17,-22],[26,-17]);oval(23,-17,2.6,3,gold);
}
function skySanta(wave){
 const ink="#633636", cap="#b13e43";
 line(ink,6,[-6,9],[-9,17],[-15,17]);line(ink,6,[5,9],[10,17],[16,17]);
 line(cap,6,[-7,-2],[-14,-8],[-18+wave*.35,-16+wave]);line(cap,6,[7,-1],[16,3]);
 oval(-18+wave*.35,-16+wave,3.5,3.5,cream);oval(17,3,3.5,3.5,cream);
 oval(0,1,12,14,cap);line(ink,3,[-9,7],[9,7]);rect(-2,5,5,5,gold,1);
 oval(1,-16,10,9,"#edb28d");oval(2,-12,10,7,snow);oval(5,-16,3,2.2,"#d39b7d");oval(6,-20,1.3,1.5,dark);
 poly(cap,[-9,-22],[-5,-36],[8,-32],[11,-23]);line(snow,4,[-9,-23],[11,-23]);oval(-6,-34,4,4,snow);
}
function paintSkyGift(){
 const hasSleigh=state.owned.has(SLEIGH_PRIZE), eligible=state.owned.size>=RESIDENT_MIN&&!resident.moved;
 if(!hasSleigh&&!eligible&&resident.fallAt===null){
  hadSleigh=false;flightStart=lastFlightGift=-Infinity;flyAgain=Infinity;return;
 }
 const latest=state.last;
 if(hasSleigh&&latest?.id===SLEIGH_PRIZE&&latest.at!==lastFlightGift){
  lastFlightGift=latest.at;flightStart=latest.at;flyAgain=activeTime+nextFly();
 }else if(flyAgain===Infinity||(hasSleigh&&!hadSleigh)){flyAgain=activeTime+28000;}
 else if(activeTime>=flyAgain){
  if(phase.visit!=="away"||resident.fallAt!==null){flyAgain=activeTime+14000;}
  else{
   // No pity timer or automatic move-in: each eligible pass is a fresh roll.
   // Before the sleigh gift, only the special pass is visible.
   const spill=resident.tryFlight(activeTime,state.owned,true);
   if(spill||hasSleigh){flightStart=activeTime;if(spill)spillFlight=flightStart;}
   flyAgain=activeTime+nextFly();
  }
 }
 hadSleigh=hasSleigh;
 const elapsed=activeTime-flightStart;
 if(!(elapsed>=0&&elapsed<FLY_MS))return;
 const still=reduce.matches, p=elapsed/FLY_MS;
 const event=spillFlight===flightStart;
 const x=still?1470:event&&elapsed<2750?1765-645*elapsed/2750:event?1120-1240*(elapsed-2750)/(FLY_MS-2750):1765-1875*p;
 const rise=clamp01((p-.09)/.20), eased=rise*rise*(3-2*rise);
 const y=still?175:90+158*(1-eased)+2.3*Math.sin(p*24);
 const gait=still?0:elapsed*.001, lift=still?0:2.6*Math.sin(gait*8);
 g.save();
 g.translate(x,y);g.scale(-1.24,1.24);
 if(!still)for(let i=0;i<9;i++){
  const u=(gait*.75+i*.127)%1;
  g.save();g.globalAlpha=.65*(1-u);
  star(-56-u*77,10+Math.sin(i*2.4)*u*17,2+i%4,i%2?gold:snow);
  g.restore();
 }
 // The reindeer stays out front; the reins remain attached through the whole flight.
 line("#856343",2,[40,-9],[84,-19+lift*.6],[124,-24+lift]);
 oval(-28,-12,20,14,"#b88a5f",-.3);line(gold,2,[-39,-22],[-16,-19]);
 g.save();g.translate(3,-21);g.scale(.93,.93);if(event?elapsed<2750:!resident.moved)skySanta(still?0:4*Math.sin(gait*10));g.restore();
 poly("#a6423f",[-52,-10],[38,-10],[28,11],[-39,10],[-50,2]);
 line("#edbb72",3,[-52,-10],[-34,-6],[14,-5],[39,-13],[43,-20]);
 line("#886142",4,[-48,17],[24,18],[47,11]);line("#926848",3,[-28,9],[-30,17]);line("#926848",3,[20,9],[22,17]);
 g.save();g.translate(103,-6+lift);skyDeer(gait);g.restore();
 g.restore();
}
function bedQuilt(breath){
 const y=607+breath;
 rect(625,y,82,23,"#49765e",5);
 rect(625,y+3,82,5,"#87a27b",3);
 for(const x of [640,659,678,697]){
  poly("#e4c184",[x,y+9],[x+4,y+14],[x,y+19],[x-4,y+14]);
 }
 line("#334e40",1.5,[628,y+22],[703,y+22]);
}
function bodySanta(x,y,pose,t,facing=1){
 const walk=pose==="walk", seated=pose==="sit"||(["cocoa","read"].includes(pose)&&state.owned.has("chair"));
 const sway=reduce.matches?0:Math.sin(t*.012),step=walk?sway*6:0;
 const coat="#a64739", rim="#f8e7cc", ink="#50392e";
 oval(x,y+1,21,4,"#6743333b");
 g.save();g.translate(x,y+(walk?-Math.abs(step)*.38:0));g.scale(facing,1);
 const h=seated?8:0;
 for(const [dx,dy] of [[-8,-step],[8,step]]){
  line(coat,9,[dx,-20+h],[dx+step*.34,-7+dy]);line(ink,7,[dx+step*.34,-5+dy],[dx+4+step*.34,-4+dy]);
 }
 oval(0,-27+h,17,20,coat,-.11);
 line(rim,4,[-13,-15+h],[12,-15+h]);line(ink,4,[-15,-21+h],[14,-21+h]);rect(0,-24+h,6,6,gold,1);
 const sipping=pose==="cocoa"&&sway>.2, hand=pose==="hearth"?[22,-34]:sipping?[18,-47+h]:[18,-21+h+step];
 line("#873d33",8,[9,-34+h],hand);oval(...hand,4,4,rim);
 oval(2,-50+h,12,10,"#deab84");oval(4,-44+h,13,9,rim);
 oval(11,-51+h,4,3,"#d69570");oval(8,-55+h,1.3,1.5,ink);
 poly(coat,[-10,-58+h],[-10,-70+h],[-19,-72+h],[-7,-77+h],[7,-72+h],[14,-58+h]);
 line(rim,5,[-11,-57+h],[14,-57+h]);oval(-20,-71+h,4,4,rim);
 if(pose==="read"){
  poly("#668674",[3,-29+h],[13,-26+h],[24,-31+h],[23,-20+h],[13,-16+h],[3,-20+h]);
  line(rim,1.6,[5,-28+h],[13,-25+h],[23,-30+h]);line(gold,1.3,[13,-25+h],[13,-17+h]);
 }else if(pose==="cocoa"){
  const [hx,hy]=hand;
  rect(hx-1,hy-9,12,9,"#b95b49",2);oval(hx+12,hy-5,3,3,"#b95b49");oval(hx+12,hy-5,1.3,1.4,rim);
  oval(hx+5,hy-8,5,1.5,"#885233");
  for(let i=0;i<2;i++){const u=(t*.001+i*.5)%1;oval(hx+5+u*4,hy-12-u*10,1+u,2,"rgba(255,236,204,"+(.5*(1-u))+")");}
 }
 g.restore();
}
function fallSanta(){
 const elapsed=activeTime-resident.fallAt;
 if(elapsed<2750)return;
 if(reduce.matches){bodySanta(1037,935,"window",0,-1);return;}
 if(elapsed<4670){
  const p=clamp01((elapsed-2750)/1920);
  const skyY=90+2.3*Math.sin(2750/FLY_MS*24)-26;
  const roof=clamp01(p/.76);
  const x=1116-190*roof-35*Math.sin(Math.PI*roof);
  const y=p<.76?skyY+(705-skyY)*roof**1.55:705+(p-.76)*130;
  g.save();g.translate(x,y);g.rotate(-p*6.5);
  skySanta(-3);g.restore();
  for(let j=0;j<4;j++)star(x+16+j*9,y-10-j*10,3-j*.4,cream);
  return;
 }
 if(elapsed<6250){
  const p=(elapsed-4670)/1580, x=926+69*p,y=732+202*p;
  g.save();g.translate(x,y);g.rotate((1-p)*1.6+Math.sin(p*15)*.38);skySanta(0);g.restore();
  if(p>.7){
   const u=(p-.7)/.3;
   for(let j=0;j<6;j++){g.save();g.globalAlpha=1-u;oval(994+Math.cos(j)*u*49,932+Math.sin(j)*u*12,4+j,3+j*.4,snow);g.restore();}
  }
  return;
 }
 const p=clamp01((elapsed-6250)/(LAND_MS-6250));
 // Slide to the porch, then appear inside the cutaway, without changing the actual door.
 if(p<.38){
  g.save();g.globalAlpha=1-p/.38;bodySanta(994,929-20*p,"walk",elapsed,-1);g.restore();
 }else{
  g.save();g.globalAlpha=clamp01((p-.38)*4);bodySanta(880-52*(p-.38),919,"walk",elapsed,-1);g.restore();
 }
}
function paintResident(hour){
 if(resident.fallAt!==null){fallSanta();return;}
 if(!resident.moved)return;
 const pose=resident.choose(activeTime,state.owned,hour),t=reduce.matches?0:activeTime;
 if(pose==="sleep"){
  const breath=Math.sin(t*.0022)*.8;
  oval(614,609+breath,11,7,"#daaa89");oval(619,612+breath,9,5,cream);
  line(dark,1.3,[616,608+breath],[620,608+breath]);
  poly("#965149",[604,610],[605,601],[598,593],[611,598],[615,608]);
  line(cream,2.4,[603,610],[615,609]);oval(598,594,2.8,2.8,snow);
  bedQuilt(breath);
 }else if(pose==="window"){bodySanta(854,918,pose,t,-1);}
 else if(pose==="hearth"){bodySanta(661,915,pose,t,-1);}
 else if(pose==="sit"){bodySanta(793,909,pose,t,-1);}
 else if(pose==="cocoa"||pose==="read"){
  const seated=state.owned.has("chair");
  g.save();if(!seated)g.translate(12,-4);
  bodySanta(seated?793:780,seated?909:918,pose,t,-1);g.restore();
 }
}
function paintDoor(){
 const elapsed=activeTime-secret.changed;
 const q=reduce.matches?(secret.open?1:0):Math.max(0,Math.min(1,elapsed/185));
 const amount=secret.open?q:1-q;
 if(!(amount>0))return 0;
 g.save();
 g.beginPath();
 g.moveTo(951,923);g.lineTo(951,807);g.bezierCurveTo(951,764,1031,764,1031,807);g.lineTo(1031,923);g.closePath();g.clip();
 const interior=g.createLinearGradient(951,820,1031,920);
 interior.addColorStop(0,"#5e3540");interior.addColorStop(1,"#e3aa68");
 g.fillStyle=interior;g.fillRect(949,770,85,155);
 glow(1018,861,51,.65);
 const bob=reduce.matches?0:2*Math.sin(elapsed*.013);
 const x=1008,y=897+bob;
 if(secret.surprise===1){ // A white hare peeks out.
  oval(x,y-20,4,12,snow,-.18);oval(x+8,y-21,4,12,snow,.13);oval(x+3,y-9,13,11,snow);
  oval(x+8,y-11,1.6,1.6,dark);oval(x+15,y-7,2,1.7,"#cb9384");
 }else if(secret.surprise===2&&CabinSeasons.active.key==="christmas"){ // A little elf, mostly hat.
  oval(x+3,y-6,12,11,"#ebba8c");poly("#9a4641",[x-11,y-9],[x+13,y-10],[x+7,y-35],[x-2,y-26]);
  line(cream,4,[x-10,y-9],[x+13,y-10]);oval(x+7,y-35,4,4,cream);oval(x+8,y-4,1.5,1.5,dark);
 }else{for(const [dx,dy,r] of [[-3,-26,5],[11,-44,8],[12,-14,4]])star(x+dx,y+dy,r,cream);}
 g.translate(951,0);g.scale(1-.76*amount,1);g.translate(-951,0);
 poly("#476449",[951,924],[951,776],[1031,776],[1031,924]);
 rect(964,803,53,49,"#3d583e",7);rect(965,866,51,43,"#3d583e",3);oval(1022,858,5,5,gold);
 g.restore();return amount;
}
function paintSecretDecor(){
 if(secret.claimed>=1){
  line("#987142",2,[736,696],[765,712],[802,714],[828,696]);
  for(const [x,y] of [[751,712],[778,723],[807,718]]){glow(x,y,16,.58);star(x,y,7,cream);}
 }
 if(secret.claimed>=2){
  oval(288,909,26,5,"#674a322d");oval(281,884,19,10,wood);
  for(const x of [272,291])line(dark,3,[x,888],[x-2,906]);
  line(wood,8,[295,883],[305,867]);oval(310,866,10,6,wood);oval(320,866,2,2,red);
  line(dark,2,[304,861],[301,850],[296,846]);line(dark,2,[311,861],[311,849],[317,844]);
  line(red,3,[300,879],[309,882]);
 }
 if(secret.claimed>=3){
  tree(1200,935,100);
  for(const [x,y] of [[1200,839],[1191,862],[1209,875],[1186,890],[1217,899],[1195,911]]){
   glow(x,y,18,.65);star(x,y,5,"#d7f4ff");
  }
 }
 if(activeTime-doorRewardAt<1150&&!reduce.matches){
  const u=(activeTime-doorRewardAt)/1150;g.save();g.globalAlpha=1-u;
  for(let i=0;i<12;i++){const a=i*2.399;star(1150+Math.cos(a)*u*168,889+Math.sin(a)*u*48,4+(i%3),i%2?cream:gold);}
  g.restore();
 }
}
function paint(ctx,t,dateState,date,season){
 const christmas=season.key==="christmas";
 g=ctx;const current=state.last,doorAmount=paintDoor();
 if(christmas){
  for(const id of layers)if(state.owned.has(id)){
   g.save();if(!reduce.matches&&current?.id===id)g.globalAlpha=Math.min(1,.27+(activeTime-current.at)/620);
   if(doorAmount&&(id==="wreath"||id==="bell"||id==="skates")){g.translate(951,0);g.scale(1-.76*doorAmount,1);g.translate(-951,0);}
   giftArt(id,t,dateState);g.restore();
  }
  SeasonDecor.paintChristmasExtras(g,t,state.owned);paintSecretDecor();paintSkyGift();paintResident(date.getHours());
 }else{
  SeasonDecor.paint(g,t,season,state.owned,secret.claimed,!reduce.matches&&current&&activeTime-current.at<620?current.id:null);
 }
 if(!reduce.matches&&current&&activeTime-current.at<900){const u=(activeTime-current.at)/900;g.save();g.globalAlpha=1-u;const x=1070,y=929;for(let i=0;i<6;i++)star(x+Math.cos(i)*u*62,y-16+Math.sin(i)*u*32,3+4*(1-u),cream);g.restore();}
}
globalThis.CabinGifts={tick,paint,getOwned:()=>state.owned};
})();
