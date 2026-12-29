/* Seasonal delivery theatre. It only changes the appearance of the current delivery:
   the existing gift model, minimum one-minute interval and collection are untouched. */
(()=>{
'use strict';
const species={
 dog:{name:'柴犬',fur:'#bd8553',light:'#f0d7ae',dark:'#835738',gait:'walk'},
 tanuki:{name:'タヌキ',fur:'#9e846c',light:'#d5c0a6',dark:'#615447',gait:'walk'},
 fox:{name:'キツネ',fur:'#d38a4f',light:'#f6e6c5',dark:'#8a573b',gait:'walk'},
 hare:{name:'うさぎ',fur:'#e6d8c6',light:'#fff2e0',dark:'#a58a77',gait:'hop'},
 penguin:{name:'ペンギン',fur:'#52636a',light:'#f5ecda',dark:'#38454e',gait:'waddle'},
 squirrel:{name:'リス',fur:'#b37b4f',light:'#e6c69a',dark:'#825237',gait:'hop'},
 cat:{name:'ねこ',fur:'#c3a58a',light:'#f5e7d2',dark:'#8d634a',gait:'walk'},
 blackcat:{name:'黒ねこ',fur:'#50505b',light:'#c4b1ac',dark:'#3e3d49',gait:'walk'},
 deer:{name:'小鹿',fur:'#b58b63',light:'#ead9b8',dark:'#7d5b43',gait:'walk'},
 hedgehog:{name:'ハリネズミ',fur:'#ac8d6b',light:'#ecd8b8',dark:'#795e47',gait:'walk'},
 frog:{name:'カエル',fur:'#82aa76',light:'#d4e0a7',dark:'#527c5c',gait:'hop'},
 duck:{name:'アヒル',fur:'#f3e7cb',light:'#fff6df',dark:'#bca27b',gait:'waddle'},
 turtle:{name:'カメ',fur:'#83a57a',light:'#dce0ae',dark:'#587c59',gait:'crawl'},
 snail:{name:'カタツムリ',fur:'#b1bd80',light:'#e7d8ae',dark:'#a37a56',gait:'crawl'},
 swallow:{name:'ツバメ',fur:'#5e7894',light:'#f4e9d5',dark:'#405870',gait:'fly'},
 gull:{name:'カモメ',fur:'#c5d5d6',light:'#fff4dc',dark:'#647d82',gait:'fly'},
 owl:{name:'フクロウ',fur:'#a88a6e',light:'#e1c8a6',dark:'#765b48',gait:'fly'},
 bat:{name:'コウモリ',fur:'#655266',light:'#a58b9d',dark:'#483c53',gait:'fly'},
 crane:{name:'ツル',fur:'#e8e5db',light:'#fff5e2',dark:'#526367',gait:'fly'},
 crab:{name:'カニ',fur:'#d68260',light:'#f0ac83',dark:'#a65342',gait:'side'},
 otter:{name:'カワウソ',fur:'#b68a68',light:'#e8d1ad',dark:'#785b46',gait:'walk'},
 ghost:{name:'おばけ',fur:'#f5eedf',light:'#fff8e7',dark:'#a7a1ac',gait:'float'}
};
// Three ordinary visitors and one rare visitor in each scene, individually chosen.
const plans={
 yearend:[['tanuki','cart','前掛け'],['dog','walk','手ぬぐい'],['fox','walk','マフラー'],['crane','fly','紅白の包み']],
 jan:[['dog','walk','はんてん'],['hare','hop','紅白の襟巻き'],['tanuki','cart','福袋'],['crane','fly','紅白の包み']],
 feb:[['penguin','waddle','ニット帽'],['fox','walk','マフラー'],['hare','sled','耳あて'],['owl','fly','雪の包み']],
 mar:[['hare','hop','桃の花'],['cat','walk','花のリボン'],['swallow','fly','花便り'],['squirrel','cart','桃の花']],
 apr:[['swallow','fly','桜便り'],['hare','hop','桜の花'],['cat','cart','桜のリボン'],['squirrel','balloon','花風船']],
 may:[['squirrel','cart','若葉帽子'],['deer','walk','花冠'],['hedgehog','walk','園芸帽子'],['duck','waddle','花の包み']],
 jun:[['frog','hop','雨傘'],['duck','waddle','雨具'],['snail','crawl','雨粒'],['turtle','cart','雨傘']],
 jul:[['owl','fly','星の便り'],['tanuki','cart','星の襟巻き'],['hare','hop','短冊'],['squirrel','balloon','星風船']],
 aug:[['gull','fly','海の便り'],['crab','side','貝殻'],['otter','walk','麦わら帽子'],['turtle','cart','夏祭り']],
 sep:[['hare','hop','月見'],['owl','fly','月便り'],['tanuki','cart','秋草'],['deer','walk','すすき']],
 oct:[['blackcat','walk','魔女帽子'],['bat','fly','キャンディー'],['tanuki','cart','かぼちゃ帽子'],['ghost','float','おばけの包み']],
 nov:[['squirrel','cart','木の実'],['fox','walk','マフラー'],['hedgehog','walk','落ち葉'],['deer','walk','紅葉の花冠']]
};
function choose(key,last,rng=Math.random){
 const p=plans[key]||plans.apr;
 // Never repeat the previous species. A rare arrival is 12% when it is eligible.
 let common=p.slice(0,3).filter(x=>x[0]!==last),rare=p[3][0]!==last?p[3]:null;
 let r=rng(),row=rare&&r<.12?rare:common[Math.min(common.length-1,Math.floor((rare?(r-.12)/.88:r)*common.length))]||common[0];
 return {id:row[0],mode:row[1],accessory:row[2],rare:row===rare,name:species[row[0]].name};
}
function selector(rng=Math.random){let key=null,previous=null,step=Infinity,current=null,away=true;return (theme,e)=>{
 if(e.visit==='away'){away=true;return null;}
 if(!current||theme!==key||away||e.step<step){if(theme!==key)previous=null;current=choose(theme,previous,rng);previous=current.id;key=theme;}
 away=false;step=e.step;return current;
}}
function placement(e,mode){
 let p=Math.max(0,Math.min(1,(1508-e.x)/408)),walk=e.visit!=='delivering',wave=Math.sin(e.step*.016);
 let height=0;
 if(mode==='fly')height=(1-p)*(95+20*Math.sin(e.step*.0018))*(!walk?0:1);
 if(mode==='balloon')height=(1-p)*80;
 if(mode==='float')height=8+4*Math.sin(e.step*.004)+(1-p)*22;
 if(mode==='hop')height=walk?Math.pow(Math.max(0,Math.sin(e.step*.013)),2)*13:0;
 if(mode==='waddle')height=walk?Math.abs(wave)*3:0;
 if(mode==='walk'||mode==='side')height=walk?Math.abs(wave)*2:0;
 return {x:e.x,y:e.y-height,height,p,walk,wave,flip:e.visit!=='leaving'?-1:1};
}
if(typeof module!=='undefined'){module.exports={species,plans,choose,selector,placement};return;}
const pick=selector();
const ink='#5c463d',cream='#fcf1d8',gold='#e6ba72';
function oval(g,x,y,rx,ry,c,a=0){g.beginPath();g.ellipse(x,y,rx,ry,a,0,6.283);g.fillStyle=c;g.fill()}
function rect(g,x,y,w,h,c,r=3){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function poly(g,c,...p){g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);g.closePath();g.fillStyle=c;g.fill();}
function line(g,c,w,...p){g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function bez(g,d,c){g.fillStyle=c;g.fill(new Path2D(d))}
function flare(g,x,y,r,c){poly(g,c,[x,y-r],[x+r*.3,y-r*.3],[x+r,y],[x+r*.3,y+r*.3],[x,y+r],[x-r*.3,y+r*.3],[x-r,y],[x-r*.3,y-r*.3]);}
function gift(g,x,y,A,F,s=1){g.save();g.translate(x,y);g.scale(s,s);rect(g,-13,-13,26,24,A,3);rect(g,-15,-15,30,7,A,3);rect(g,-3,-15,6,26,gold,1);line(g,gold,2,[-1,-15],[-9,-24],[-14,-17],[-1,-15],[7,-24],[12,-17],[-1,-15]);line(g,F,1,[-10,-9],[-10,6]);g.restore()}
function cart(g,A,F,t,sled=false,loaded=true){if(sled){line(g,'#8c674b',4,[-47,0],[-37,6],[15,6],[23,0]);rect(g,-45,-19,61,17,'#b68b61',4);line(g,'#806146',2,[-39,-10],[12,-10]);}else{rect(g,-52,-24,64,23,'#b48c5a',4);rect(g,-55,-25,69,6,A,2);for(let x of [-40,2]){oval(g,x,1,10,10,'#6b5948');oval(g,x,1,6,6,'#d8b587');line(g,'#836648',2,[x-5,1],[x+5,1]);line(g,'#836648',2,[x,1-5],[x,1+5]);}line(g,'#8c674b',3,[12,-14],[32,-22]);}if(loaded)gift(g,-23,-29,A,F,1.1)}
function bird(g,id,d,w,t){let wing=Math.sin(t*.022),c=d.fur,l=d.light,dk=d.dark;
 if(id==='bat'){poly(g,dk,[-2,-33],[-34,-62+wing*13],[-24,-39],[-12,-47],[-7,-31],[0,-32],[7,-31],[13,-47],[25,-39],[39,-63-wing*13],[29,-26],[15,-15],[0,-13],[-17,-15],[-29,-26]);oval(g,0,-30,13,16,c);poly(g,c,[-12,-34],[-13,-52],[-2,-42]);poly(g,c,[4,-43],[16,-51],[13,-33]);oval(g,8,-31,2,2,cream);return;}
 if(id==='crane'){oval(g,-7,-25,27,13,c,-.25);poly(g,dk,[-32,-24],[-48,-16],[-25,-11]);line(g,c,10,[10,-26],[16,-47],[26,-55]);oval(g,27,-55,9,7,c);oval(g,26,-61,6,3,'#ba6852');poly(g,'#bd9a63',[33,-56],[48,-53],[33,-51]);oval(g,29,-56,1.8,1.8,ink);poly(g,l,[-9,-22],[-34,-45-wing*11],[-46,-47-wing*15],[-38,-26],[-13,-16]);if(!w){line(g,dk,2,[-6,-14],[-8,-1],[2,0]);line(g,dk,2,[1,-14],[7,-2],[15,0]);}return;}
 if(id==='owl'){oval(g,-2,-31,23,28,c);oval(g,-3,-32,16,23,l);oval(g,3,-52,21,19,c);oval(g,-6,-50,11,11,l);oval(g,12,-50,11,11,l);oval(g,-6,-50,4,5,ink);oval(g,12,-50,4,5,ink);poly(g,gold,[2,-45],[9,-45],[5,-37]);oval(g,-18,-27,8,23,dk,wing*.55-.3);oval(g,17,-27,8,23,dk,-wing*.55+.3);return;}
 oval(g,-6,-24,27,15,c,-.24);oval(g,9,-35,14,13,c);oval(g,12,-30,11,8,l);oval(g,17,-39,2.5,2.5,ink);
 poly(g,id==='gull'?gold:'#ac8755',[22,-36],[36,-32],[22,-29]);poly(g,dk,[-27,-22],[-47,-31],[-37,-8],[-24,-12]);
 poly(g,id==='swallow'?dk:l,[-3,-26],[-29,-49-wing*17],[-47,-44-wing*14],[-31,-22],[-11,-14]);
 if(!w){line(g,gold,2,[1,-13],[3,-1],[8,0]);line(g,gold,2,[-8,-12],[-8,0]);}
}
function animal(g,id,d,t,walking,A,F){
 const c=d.fur,l=d.light,dk=d.dark,sw=walking?Math.sin(t*.018):0;
 if(['crane','owl','gull','swallow','bat'].includes(id)){bird(g,id,d,walking,t);return;}
 if(id==='ghost'){bez(g,'M-25 -7Q-22 -18 -25 -34Q-27 -64 -3 -66Q24 -65 24 -35Q22 -20 30 -6Q16 1 8 -9Q0 3 -8 -7Q-18 1 -25 -7Z',c);oval(g,-3,-42,3,6,ink);oval(g,11,-42,3,6,ink);oval(g,6,-28,4,3,ink);return;}
 if(id==='snail'){oval(g,-4,-13,34,13,c);oval(g,-11,-33,23,24,dk);oval(g,-11,-33,18,18,l);g.strokeStyle=dk;g.lineWidth=3;g.beginPath();g.arc(-11,-33,12,0,Math.PI*1.85);g.stroke();oval(g,24,-20,12,12,c);for(let a of [-1,1]){line(g,c,3,[22+a*6,-28],[24+a*9,-46]);oval(g,24+a*9,-46,3,3,ink);}return;}
 if(id==='crab'){oval(g,0,-22,23,17,c);for(let a of [-1,1]){for(let i=0;i<3;i++)line(g,dk,3,[a*18,-20+i*4],[a*(27+i*2),-7+i*3+sw*3]);line(g,c,6,[a*19,-24],[a*32,-39]);oval(g,a*34,-42,11,10,c,a*.4);poly(g,l,[a*31,-46],[a*43,-47],[a*38,-38]);line(g,dk,2,[a*8,-34],[a*8,-46]);oval(g,a*8,-46,3.5,4,ink);}oval(g,0,-14,9,3,l);return;}
 if(id==='turtle'){oval(g,-9,-29,30,23,dk);oval(g,-10,-29,25,19,'#a2ad70');for(let i=0;i<4;i++)line(g,dk,1,[-29+i*12,-36],[-24+i*12,-18]);oval(g,24,-22,13,11,c);oval(g,29,-24,2,2,ink);for(let x of [-23,13])oval(g,x,-5,9,5,c,sw*.2);return;}
 if(id==='frog'){oval(g,-1,-21,25,18,c);oval(g,8,-35,22,19,c);oval(g,0,-50,10,10,c);oval(g,20,-50,10,10,c);oval(g,1,-50,3.5,3.5,ink);oval(g,21,-50,3.5,3.5,ink);oval(g,10,-35,13,7,l);line(g,dk,1.6,[4,-31],[15,-31]);for(let i of [-1,1])oval(g,i*18,-5,13,6,c,sw*.2);return;}
 if(id==='penguin'||id==='duck'){oval(g,-7,-26,21,27,c);oval(g,2,-23,14,23,l);oval(g,9,-47,17,17,c);oval(g,14,-43,12,9,l);oval(g,15,-49,2.6,2.6,ink);poly(g,'#e9b26a',[25,-45],[36,-40],[25,-37]);oval(g,-19,-24,7,17,c,sw*.3);for(let x of [-8,9])oval(g,x+(x<0?sw:-sw)*5,-1,10,4,'#d6a358');return;}
 if(id==='hedgehog'){for(let i=0;i<10;i++){let x=-34+i*6;poly(g,dk,[x-6,-14],[x,-42-i%3*5],[x+10,-13]);}oval(g,10,-18,23,19,l);oval(g,25,-21,11,10,l);oval(g,29,-24,2.1,2.1,ink);oval(g,36,-19,3,3,dk);for(let x of [-17,17])oval(g,x+sw*3,-2,7,4,dk);return;}
 if(id==='deer'){oval(g,-8,-27,27,16,c);oval(g,-12,-31,20,7,l);for(let x of [-24,-11,11,22]){line(g,dk,5,[x,-18],[x+sw*(x%2?5:-5),-2]);oval(g,x+sw*(x%2?5:-5),-2,4,2,ink);}oval(g,19,-40,9,16,c,.3);oval(g,27,-49,16,11,c);oval(g,35,-47,10,6,l);oval(g,39,-48,2.5,2.5,ink);oval(g,26,-52,2.5,2.5,ink);for(let x of [19,31]){oval(g,x,-62,6,12,c,x===19?-.4:.35);line(g,dk,2,[x,-57],[x-3,-76],[x-9,-81]);}for(let x of [-16,-5,7])oval(g,x,-31,3,2,l);return;}
 if(id==='squirrel'){oval(g,-24,-36,19,32,c,-.48);oval(g,-28,-39,12,25,dk,-.48);oval(g,-5,-33,15,24,c);oval(g,0,-30,10,19,l);}
 else if(id==='hare'){oval(g,-20,-17,8,7,l);oval(g,-5,-25,19,25,c);}
 else if(id==='tanuki'){oval(g,-27,-15,22,10,dk,.2);for(let k=0;k<3;k++)oval(g,-31+k*9,-15,3,8,c,.3);oval(g,-4,-25,23,24,c);}
 else if(id==='fox'){oval(g,-29,-19,25,11,c,-.35);oval(g,-44,-15,11,8,l,-.35);oval(g,-2,-25,21,23,c);}
 else if(id==='otter'){oval(g,-25,-12,23,6,dk,-.22);oval(g,-2,-24,22,24,c);}
 else {oval(g,-24,-24,8,18,c,-.6);oval(g,-2,-25,21,22,c);}
 oval(g,4,-25,12,16,l);oval(g,10,-45,20,17,c);
 if(id==='hare'){for(const x of [4,17]){oval(g,x,-66,6,22,c,x===4?-.18:.2);oval(g,x,-67,2.6,14,'#c79f9d',x===4?-.18:.2);}}
 else if(id==='fox'||id==='cat'||id==='blackcat'||id==='dog'){poly(g,c,[-4,-53],[-6,-73],[8,-58]);poly(g,c,[15,-58],[30,-72],[31,-51]);poly(g,l,[-3,-57],[-3,-66],[3,-58]);poly(g,l,[20,-58],[28,-65],[28,-56]);}
 else {oval(g,-4,-59,7,8,c,-.25);oval(g,23,-60,7,8,c,.25);oval(g,-4,-59,3,4,l);oval(g,23,-60,3,4,l);}
 if(id==='tanuki'){oval(g,6,-45,8,6,dk,.2);oval(g,23,-45,8,6,dk,-.25);}
 oval(g,23,-40,13,8,l);oval(g,24,-46,2.4,3,ink);oval(g,34,-41,3.2,2.8,ink);
 if(id==='cat'||id==='blackcat'){line(g,dk,1,[25,-38],[37,-35]);line(g,dk,1,[25,-40],[39,-42]);}
 for(let x of [-12,10])oval(g,x+sw*(x<0?-5:5),-3,9,5,dk);
}
function accessory(g,c,A,F){
 let a=c.accessory,id=c.id;if(!a)return;
 if(a.includes('帽子')||a==='ニット帽'||a==='耳あて'){g.save();if(id==='hedgehog')g.translate(13,28);if(a==='魔女帽子'){oval(g,10,-64,23,5,'#4e4055');poly(g,'#61506d',[-4,-64],[9,-91],[22,-64]);rect(g,0,-70,20,4,A,1);}else if(a==='麦わら帽子'){oval(g,9,-63,26,7,'#d9bc79');oval(g,9,-68,15,10,'#debf75');rect(g,-6,-66,30,4,A,1);}else {oval(g,11,-66,19,12,A);rect(g,-9,-65,39,5,F,2);oval(g,11,-78,5,5,F);}g.restore();return;}
 if(a.includes('雨傘')||a==='雨具'){line(g,ink,2,[33,-22],[33,-83]);bez(g,'M-5 -65Q8 -91 33 -91Q57 -91 71 -65Q59 -71 47 -65Q35 -71 23 -65Q12 -71 -5 -65Z',A);line(g,F,1,[33,-90],[33,-65]);return;}
 if(a.includes('花')||a.includes('若葉')||a.includes('紅葉')){g.save();if(['gull','swallow'].includes(id))g.translate(1,19);if(id==='hedgehog')g.translate(13,24);for(let i=0;i<4;i++)oval(g,-6+i*9,-59-Math.sin(i)*5,6,4,i%2?F:A,i*.3);g.restore();return;}
 if(['ghost','crab','snail','turtle','frog','bat','crane','swallow','gull','owl'].includes(id))return;
 rect(g,-11,-38,32,6,A,3);rect(g,-8,-33,9,19,F,3);
}
function paint(g,e,theme,c,ambient=false){const d=species[c.id];if(!d)return;
 let A=theme.accent||'#a9554c',F=theme.flower||'#e8c896',p=placement(e,c.mode);
 let scale=ambient==='guest'?1.03:ambient?.62:1.03;
 g.save();g.globalAlpha*=ambient?.92:1;oval(g,p.x,e.y+2,ambient?17:30,4,'#4f4f4533');g.translate(p.x,p.y);g.scale(p.flip*scale,scale);
 if(c.mode==='cart'||c.mode==='sled'){g.save();g.translate(-25,0);cart(g,A,F,e.step,c.mode==='sled',!ambient&&e.visit==='arriving');g.restore();g.translate(15,0);}
 if(c.mode==='balloon'){let y=-110+Math.sin(e.step*.006)*3;line(g,'#967a57',1,[0,-37],[0,y+24]);oval(g,0,y,23,31,A);oval(g,-7,y-10,6,13,'#fff4db55',-.35);poly(g,F,[-5,y+27],[5,y+27],[0,y+35]);}
 animal(g,c.id,d,e.step,p.walk,A,F);accessory(g,c,A,F);
 if(!ambient&&c.mode!=='cart'&&c.mode!=='sled'){if(e.visit==='arriving'){g.save();g.translate(c.id==='crab'?0:23,c.mode==='fly'?-10:-14);gift(g,0,0,A,F,c.mode==='fly'?.68:.84);g.restore();}else if(e.visit==='delivering'){flare(g,38,-34,5,'#f5ce82');}}
 if(c.rare&&!ambient){for(let i=0;i<3;i++){let a=e.step*.002+i*2;g.globalAlpha=.48+.3*Math.sin(a);flare(g,-16+i*17,-75+Math.sin(a)*8,3+i%2,F);} }
 g.restore();}
function draw(g,e,theme){const c=pick(theme.key,e);if(!c)return null;paint(g,e,theme,c);return c;}
function background(g,t,theme){if(theme.key==='christmas')return;let cycle=Math.floor(t/47000),p=(t%47000-21500)/6800;if(p<0||p>=1)return;const pool=plans[theme.key]||plans.apr,raw=pool[cycle%pool.length],id=raw[0],mode=species[id].gait==='fly'?'fly':species[id].gait;let q={id,mode,accessory:'',rare:false};let x=1455-p*265,y=877+Math.sin(p*Math.PI)*7;let e={x,y,visit:'arriving',walk:true,step:p*6800};g.save();g.globalAlpha=Math.min(1,p*8,(1-p)*8);paint(g,e,theme,q,true);g.restore();}
function guest(g,e,theme,c){paint(g,e,theme,c,'guest');}
function resident(g,c,x,y,pose,t,theme,prop,s=.7){
 const d=species[c.id];if(!d)return;let A=theme.accent||'#b15f4a',F=theme.flower||'#e5c06e';
 g.save();g.translate(x,y);g.scale(s,s);
 const asleep=pose==='sleep'||pose==='nap',rest=pose==='rest';
 if(asleep||rest){
   const breathe=1+Math.sin(t*.002)*.025;g.scale(1,breathe);
   let f=d.fur,l=d.light,dk=d.dark;
   oval(g,0,-1,38,5,'#5b4a3930');
   if(c.id==='snail'||c.id==='turtle'){oval(g,-8,-12,26,18,dk);oval(g,-8,-12,19,13,l);oval(g,19,-6,13,9,f);}
   else if(c.id==='crab'){oval(g,0,-12,24,13,f);oval(g,-24,-8,10,6,f);oval(g,24,-8,10,6,f);}
   else {oval(g,-12,-13,28,15,f);oval(g,13,-12,15,13,f);if(['hare','cat','blackcat','fox','dog'].includes(c.id)){poly(g,f,[3,-20],[3,-36],[13,-23]);poly(g,f,[17,-22],[25,-35],[27,-19]);}else oval(g,7,-24,5,5,dk);oval(g,-15,-6,17,6,l);}
   line(g,dk,1.7,[14,-13],[18,-10],[21,-13]);if(asleep){let k=(Math.sin(t*.003)+1)*.5;g.globalAlpha=.45+k*.28;flare(g,31,-38-k*7,3,cream);}
   g.restore();return;
 }
 // Sit or walk on the available floor; body proportions are smaller than a courier.
 const seated=pose==='seat';if(seated){g.translate(0,-9);g.scale(1,.83);}
 if(pose==='window')g.scale(-1,1);
 animal(g,c.id,d,t,pose==='move',A,F);
 if(pose==='read'){
   g.save();g.translate(25,-22);if(prop==='cards'){rect(g,-10,-7,20,14,cream,2);for(let i=0;i<3;i++)line(g,ink,1,[-5+i*4,-5],[-5+i*4,3]);}
   else{poly(g,'#b88354',[-17,-14],[0,-9],[17,-14],[17,6],[0,10],[-17,6]);poly(g,cream,[-15,-13],[0,-8],[15,-13],[15,4],[0,8],[-15,4]);line(g,'#ae8d60',1,[0,-8],[0,8]);for(let i=0;i<3;i++){line(g,'#bb9b73',.8,[-12,-5+i*4],[-3,-3+i*4]);line(g,'#bb9b73',.8,[3,-3+i*4],[12,-5+i*4]);}}g.restore();
 }
 if(pose==='sip'){
  g.save();g.translate(29,-25+Math.sin(t*.004)*1.7);
  if(prop==='soba'){oval(g,0,4,14,5,'#886044');poly(g,'#996244',[-14,-5],[14,-5],[9,6],[-9,6]);oval(g,0,-5,13,4,'#d2b87c');}
  else{rect(g,-9,-11,18,16,prop==='glass'||prop==='ramune'?'#b6d1ca':A,4);oval(g,0,-11,8,3,'#dbbf91');line(g,F,2,[9,-8],[14,-8],[14,-1],[9,0]);}g.restore();
 }
 if(pose==='hearth'){g.globalAlpha=.38;oval(g,22,-13,13,6,'#ffd07c');}
 g.restore();
}

globalThis.CabinCouriers={draw,background,paint,plans,species,choose,guest,resident};
})();
