(() => {
"use strict";
const CHIMNEY_X=499, CHIMNEY_Y=299, WISPS=33;
const CLOCK_SCALE=1.32;
// Enlarge around the same visual center so the digits stay well above the roof.
const clockPoint=(x,y)=>[982+(x-982)*CLOCK_SCALE,181+(y-181)*CLOCK_SCALE];
const PERIOD=11350, TRAVEL=1900, GAP=400, FADE_FROM=8600, GONE=10800, CLOCK_FROM=3350;
const sat=n=>Math.min(1,Math.max(0,n));
const smooth=(a,b,n)=>{const u=sat((n-a)/(b-a));return u*u*(3-2*u);};
function advent(date){
 const day=date.getDate(),dec=date.getMonth()===11;
 return {lit:dec?Math.max(0,Math.min(12,day-13)):0,star:dec&&day===25};
}
const rnd=n=>{const v=Math.sin(n*27.318+4.92)*43758.5453;return v-Math.floor(v)};
const localTime=d=>[d.getHours(),d.getMinutes()].map(n=>String(n).padStart(2,"0")).join(":");
const strokes=[
 "M29 9 C12 8 7 25 7 54 C7 83 16 101 31 101 C47 101 57 83 57 54 C57 25 48 9 29 9",
 "M12 28 Q24 22 33 10 Q32 47 32 100",
 "M9 27 C17 1 54 4 55 28 C56 55 17 65 9 98 Q32 94 58 97",
 "M10 22 Q26 1 48 13 Q64 27 45 45 Q40 51 27 52 Q56 48 57 74 Q58 99 31 101 Q17 101 7 91",
 "M45 11 Q30 30 8 67 Q31 68 58 66 M47 21 Q45 55 45 101",
 "M54 11 Q34 13 15 12 L12 48 Q48 37 56 65 Q62 88 44 98 Q21 108 8 93",
 "M53 14 Q31 0 16 31 Q3 56 11 82 Q18 108 42 99 Q60 92 55 71 Q48 45 15 60",
 "M8 13 Q33 9 57 11 Q37 38 25 66 Q17 83 16 100",
 "M31 51 C-1 40 11 8 33 9 C58 10 61 41 31 51 C-5 62 5 102 31 101 C61 101 68 64 31 51",
 "M50 58 Q17 72 9 44 Q2 24 20 12 Q46 -1 55 29 Q63 55 47 85 Q37 104 14 98"
];
function pose(age,x,y,i,group){
 const elapsed=age-group*GAP-((i%23)*6+rnd(i+9)*92);
 if(elapsed<0||age>=GONE)return null;
 const p=sat(elapsed/TRAVEL), lift=smooth(0,.69,p), form=smooth(.59,1,p);
 const curl=Math.sin(p*8+i*.19);
 const visc=(1-form)*lift;
 const px=CHIMNEY_X+(x-CHIMNEY_X)*smooth(.15,1,p) + visc*((rnd(i+19)-.5)*50+curl*15);
 const jetY=CHIMNEY_Y-(CHIMNEY_Y-117)*lift;
 const py=jetY+(y-117)*form+visc*((rnd(i+30)-.5)*62+curl*16);
 const fade=smooth(FADE_FROM,GONE,age), drift=3.8*Math.sin(age/850+i*.12)*form;
 const cloud=.97+.11*Math.sin(i*.24-age*.0011)+.09*Math.cos(i*.11+age*.0014);
 const billow=(1-form)*lift;
 return {x:px+drift+fade*(38+rnd(i+8)*42),y:py-25*fade+form*3.2*Math.sin(age/1210+i*.17),
  r:(10+18*lift-8*form)*cloud*(1+fade*.65),opacity:smooth(0,170,elapsed)*(1-fade)*(.92+.08*Math.sin(elapsed*.003+i)),form,billow};
}
// The hearth breathes between clock bursts as well as during them.
function hearthWisp(t,i){
 const u=((t/5300+i/WISPS)%1+1)%1, a=smooth(0,.08,u)*(1-smooth(.35,1,u));
 return {
  x:CHIMNEY_X+u*u*94+Math.sin(u*8.6-t*.00115)*22*u+(rnd(i+111)-.5)*28*u,
  y:CHIMNEY_Y-144*u,
  r:(9+29*Math.sqrt(u))*(.76+.44*rnd(i+201)),
  opacity:(.57+.3*rnd(i+293))*a,
  form:0,billow:u
 };
}
if(typeof module!=="undefined"){module.exports={pose,hearthWisp,advent,clockPoint,CLOCK_SCALE,localTime,PERIOD,FADE_FROM,GONE,CLOCK_FROM};return;}
const cv=document.getElementById("smoke"),g=cv.getContext("2d"),
 reduce=matchMedia("(prefers-reduced-motion: reduce)");
function samples(d){
 const p=document.createElementNS("http://www.w3.org/2000/svg","path");
 p.setAttribute("d",d);const l=p.getTotalLength(), n=Math.ceil(l/4.4);
 return Array.from({length:n+1},(_,i)=>{const v=p.getPointAtLength(l*i/n);return [v.x,v.y];});
}
const marks=strokes.map(samples);
const snow=Array.from({length:46},(_,i)=>[rnd(i+77)*1536,rnd(i+147)*840,1+rnd(i+331)*2.2,rnd(i+66)]);
const ox=[809,898,1010,1099];
function makeDots(time){
 const list=[];
 [...time.replace(":","")].forEach((d,grp)=>{
  marks[+d].forEach(([x,y])=>list.push([...clockPoint(ox[grp]+x,126+y),grp]));
  if(grp===1)for(const cy of [162,200])for(const dx of [-2.5,2.5])list.push([...clockPoint(975+dx,cy),grp]);
 });return list;
}
// Paint two uninterrupted volumes: a cool underside and a warmer lit top.
 // Each brush is an asymmetrical blend without any hard rim.
function cloudBrush(shadow,seed,night=false){
 const brush=document.createElement("canvas");brush.width=brush.height=96;
 const c=brush.getContext("2d");
 const tone=night?(shadow?"136,156,180":"231,235,231"):(shadow?"78,98,110":"137,147,151");
 for(let lobe=0;lobe<3;lobe++){
  const x=[0,-.27,.25][lobe]+(rnd(seed*11+lobe)-.5)*.18;
  const y=[0,-.20,.14][lobe]+(rnd(seed*17+lobe)-.5)*.20;
  c.save();c.translate(48+x*39,48+y*39);
  c.rotate((rnd(seed*5+lobe)-.5)*.95);
  c.scale([40,27,26][lobe],[37,24,24][lobe]);
  const grad=c.createRadialGradient(-.08,-.12,0,0,0,1);
  const a=[.58,.38,.30][lobe];
  grad.addColorStop(0,"rgba("+tone+","+a+")");
  grad.addColorStop(.34,"rgba("+tone+","+a*.71+")");
  grad.addColorStop(.62,"rgba("+tone+","+a*.33+")");
  grad.addColorStop(.85,"rgba("+tone+","+a*.075+")");
  grad.addColorStop(1,"rgba("+tone+",0)");
  c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore();
 }
 return brush;
}
const shadowClouds=Array.from({length:7},(_,i)=>cloudBrush(true,i));
const lightClouds=Array.from({length:7},(_,i)=>cloudBrush(false,i));
const nightShadows=Array.from({length:7},(_,i)=>cloudBrush(true,i,true));
const nightLights=Array.from({length:7},(_,i)=>cloudBrush(false,i,true));
function paintSmoke(flows,timing,night){
 g.save();
 for(const shade of [true,false]){
  const palette=shade?shadowClouds:lightClouds,darkSky=shade?nightShadows:nightLights;
  for(const [p,i] of flows){
   if(p.opacity<.008)continue;
   const {r,x,y,form,billow=0}=p;
   const spread=1+.13*Math.sin(i*.15+timing*.00105)+.18*billow;
   const radiusX=r*spread*(shade?1.14:1.06), radiusY=r*(shade?1.14:1);
   const px=x+(shade?2:-1), py=y+(shade?4.5:-2.2);
   const a=p.opacity*(shade?(.22-.045*form):(.46-.14*form));
   if(night<1){g.globalAlpha=a*(1-night);g.drawImage(palette[i%7],px-radiusX,py-radiusY,radiusX*2,radiusY*2);}
   if(night>0){g.globalAlpha=a*night;g.drawImage(darkSky[i%7],px-radiusX,py-radiusY,radiusX*2,radiusY*2);}
  }
 }
 g.restore();
}
const scene=document.querySelector(".room");
function halo(x,y,r,alpha){
 const fill=g.createRadialGradient(x,y,1,x,y,r);
 fill.addColorStop(0,"rgba(255,193,97,"+alpha+")");fill.addColorStop(.45,"rgba(255,179,78,"+(alpha*.38)+")");fill.addColorStop(1,"rgba(255,184,91,0)");
 g.fillStyle=fill;g.fillRect(x-r,y-r,r*2,r*2);
}
function oval(x,y,rx,ry,c,tilt=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,tilt,0,Math.PI*2);g.fill();
}
function box(x,y,w,h,r,c){
 g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
}
function shape(c,points){
 g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);g.closePath();g.fill();
}
function santa(e){
 const w=e.walk?Math.sin(e.step*.024):0, bob=e.walk?Math.abs(Math.cos(e.step*.024))*2.6:0;
 oval(e.x,e.y-1,24,5,"rgba(82,94,97,.18)");
 g.save();g.translate(e.x,e.y-bob);if(e.visit!=="leaving")g.scale(-1,1);
 // Gift sack, small boots, wool coat, mittens and cap.
 oval(-24,-39,17,24,"#9a6b49",-.42);box(-30,-62,13,7,3,"#b58761");
 box(-13+w*5,-14,13,13,3,"#564943");box(4-w*5,-14,15,13,3,"#423934");
 box(-19,-51,40,40,13,"#a7473d");box(-19,-20,40,7,3,"#e9dfc9");box(-18,-26,39,5,2,"#5d4740");box(1,-27,7,7,1,"#d5ad63");
 oval(18,-37,7,11,"#b15446",-.38);oval(23,-31,6,6,"#f0e5cc");
 oval(0,-63,14,13,"#e8bb96");oval(4,-56,15,10,"#f1e9d7",.3);
 shape("#aa4c40",[[-15,-69],[1,-88],[13,-84],[20,-73],[13,-75],[14,-69]]);
 box(-16,-72,32,7,3,"#f5ebd3");oval(19,-75,5.8,5.8,"#f6ecd7");
 oval(7,-64,1.5,1.6,"#503e34");
 g.restore();
}
function rabbit(progress){
 const hop=Math.max(0,Math.sin(progress*28))**1.5, x=1272+96*progress,y=871;
 const appear=smooth(0,.15,progress)*(1-smooth(.75,1,progress));
 g.save();g.globalAlpha=appear;oval(x,y+2,12,3,"rgba(93,108,105,.15)");
 g.translate(x,y-hop*13);
 oval(-10,-8,5,5,"#f2eae1");oval(0,-8,11,7,"#bbb4a5");oval(8,-14,6.7,6,"#c8bead");
 oval(6,-22,2.3,7,"#c4bbad",-.26);oval(10,-22,2.3,6,"#d4c8ba",.05);oval(11,-15,1.3,1.2,"#534e47");
 g.restore();
}
function deliveryDeer(e){
 const w=e.walk?Math.sin(e.step*.024):0;
 g.save();g.translate(e.x,e.y-21);if(e.visit!=="leaving")g.scale(-1,1);
 oval(0,21,27,4,"rgba(82,94,97,.18)");
 for(const [x,dir] of [[-17,1],[-8,-1],[9,1],[17,-1]]){
  shape("#805640",[[x-3,0],[x+3,0],[x+w*6*dir+2,19],[x+w*6*dir-3,19]]);
 }
 oval(-1,-7,25,13,"#a56a49",-.1);oval(-22,-15,6,4,"#ebdfcc");
 oval(-9,-18,13,13,"#a6463c",-.2);box(-20,-25,23,4,2,"#e6c084");
 oval(17,-15,8,14,"#aa6e4a",.33);oval(25,-27,12,8,"#af7650");oval(33,-25,6,4,"#dab38f");
 oval(36,-26,3.1,3.1,"#b34639");oval(27,-30,1.7,1.7,"#55392d");
 for(const x of [19,25]){
  shape("#765440",[[x,-30],[x-2,-40],[x-8,-45],[x-6,-47],[x,-44],[x+2,-51],[x+5,-50],[x+2,-40],[x+3,-31]]);
 }
 g.restore();
}
function paintHearth(t,night){
 // The same slow pulse drives the flames, the hot coals and their reflected light.
 const seconds=t*.001, sw=(speed,phase=0)=>Math.sin(seconds*speed+phase);
 const pulse=.62+.22*sw(2.28)+.10*sw(4.91,1.1)+.06*sw(8.2,2.7);
 const color=(rgb,a)=>"rgba("+rgb+","+Math.max(0,Math.min(1,a))+")";
 function light(x,y,rx,ry,a,rgb){
  g.save();g.translate(x,y);g.scale(1,ry/rx);
  const wash=g.createRadialGradient(0,0,0,0,0,rx);
  wash.addColorStop(0,color(rgb,a));wash.addColorStop(.38,color(rgb,a*.74));
  wash.addColorStop(.75,color(rgb,a*.24));wash.addColorStop(1,color(rgb,0));
  g.fillStyle=wash;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore();
 }
 // Keep the reflected light inside the open wall and off the snow outside.
 g.save();g.beginPath();g.moveTo(174,712);g.lineTo(313,612);
 g.lineTo(684,565);g.lineTo(880,705);g.lineTo(880,945);g.lineTo(168,945);g.closePath();g.clip();
 g.globalCompositeOperation="screen";
 light(492+sw(1.8)*11,863,340,228,(.107+night*.10)*(.68+pulse*.32),"255,143,49");
 light(617+sw(2.6)*11,847,187,115,(.093+night*.12)*(.55+pulse*.45),"255,119,27");
 light(509+sw(2.1)*13,924,284,33,(.12+night*.20)*(.65+pulse*.35),"255,172,65");
 g.restore();
 // Repaint only inside the original stone arch. The stonework stays intact.
 g.save();g.beginPath();g.moveTo(378,899);g.bezierCurveTo(374,848,383,810,407,782);
 g.bezierCurveTo(432,750,464,748,500,746);g.bezierCurveTo(539,746,575,754,598,782);
 g.bezierCurveTo(621,809,626,850,620,899);g.closePath();g.clip();
 const chamber=g.createRadialGradient(500,860,12,500,827,151);
 chamber.addColorStop(0,"#78421f");chamber.addColorStop(.46,"#502911");chamber.addColorStop(1,"#2e170d");
 g.fillStyle=chamber;g.fillRect(373,742,253,162);
 light(500+sw(1.95)*9,861,114,93,.30+pulse*.23,"246,97,15");
 function tongue(x,y,w,h,lean,twist,hot,cool){
  const tip=x+lean,top=y-h;
  const fill=g.createLinearGradient(x,y,x,top);
  fill.addColorStop(0,hot);fill.addColorStop(.52,cool);fill.addColorStop(1,color("224,75,9",.07+twist*.08));
  g.fillStyle=fill;g.beginPath();g.moveTo(x-w*.37,y);
  g.bezierCurveTo(x-w*1.11,y-h*.15,x-w*.73,y-h*.41,x-w*.43,y-h*.55);
  g.bezierCurveTo(x-w*.10,y-h*.72,tip-w*.19,top+h*.17,tip,top);
  g.bezierCurveTo(tip+w*.24,top+h*.32,x+w*.21,y-h*.45,x+w*.43,y-h*.36);
  g.bezierCurveTo(x+w*.84,y-h*.17,x+w*.48,y-h*.02,x+w*.29,y);
  g.closePath();g.fill();
 }
 // Slightly different rhythms make each tongue fold and sway on its own.
 g.globalCompositeOperation="screen";
 tongue(464,880,42,72+13*sw(2.59,.8)+7*sw(5.7),-20+13*sw(2.3),pulse,"#e0500d","#bb390e");
 tongue(536,880,43,82+10*sw(2.37,2)+7*sw(4.2),24+15*sw(2.68,1),pulse,"#e3540c","#af340c");
 tongue(503,879,55,105+12*sw(2.10)+7*sw(4.75,2.7),sw(2.52)*15+sw(4.1)*4,pulse,"#f9780b","#de4b09");
 tongue(480,881,34,57+9*sw(3.4,2),-11+9*sw(2.9),pulse,"#ffb42b","#d8560c");
 tongue(523,880,36,65+10*sw(3.1),16+8*sw(2.7,3),pulse,"#fca816","#df650c");
 tongue(502,879,28,50+8*sw(3.18,.7),sw(3.4)*8,pulse,"#ffe999","#f9a41d");
 g.globalCompositeOperation="source-over";
 // A few embers rise only inside the firebox.
 for(let i=0;i<6;i++){
  const u=(seconds*(.34+i*.023)+.183*i)%1, x=467+i*13+Math.sin(i+u*3)*u*17;
  const y=866-u*(55+i%3*14),a=Math.sin(Math.PI*u)*(.37+.35*pulse);
  oval(x,y,.6+(1-u)*1.3,.7+(1-u)*1.5,color("255,202,98",a));
 }
 oval(501,888,96,10,"#392014");oval(501,886,83,6,color("233,69,17",.58+pulse*.28));
 function log(x,y,len,angle){
  g.save();g.translate(x,y);g.rotate(angle);
  const bark=g.createLinearGradient(0,-10,0,11);
  bark.addColorStop(0,"#b47940");bark.addColorStop(.55,"#7d4b28");bark.addColorStop(1,"#542b16");
  box(0,-10,len,21,9,bark);oval(4,0,9,11,"#a46d3b");
  oval(3,0,6,8,"#c08b52");oval(3,0,3.7,5,"#ab7442");oval(3,1,1.7,2.5,"#cb9659");
  g.beginPath();g.moveTo(15,-4);g.quadraticCurveTo(len*.56,-1,len-7,-5);
  g.lineWidth=1.3;g.strokeStyle="#d49a5d68";g.stroke();g.restore();
 }
 log(427,881,151,.069);log(574,878,119,Math.PI-.11);
 for(let i=0;i<13;i++){
  const x=447+i*8.7,y=895+Math.sin(i*4.6)*2.3;
  oval(x,y,1+(i%3)*.65,.85,color("255,122,30",.38+pulse*.38+sw(2.9,i)*.12));
 }
 g.restore();
}
function warmScene(t,e,now,season){
 const bunny=now<25300?-1:(now-25300)%37500;
 if(!reduce.matches&&bunny>=0&&bunny<5700&&e.visit==="away")rabbit(bunny/5700);
 if(!reduce.matches&&e.visit!=="away"&&(!e.falling||season.key!=="christmas")){if(season.key!=="christmas")seasonCourier(e,season);else if(e.resident)deliveryDeer(e);else santa(e);}
}
function seasonCourier(e,season){
 const bob=e.walk?Math.abs(Math.sin(e.step*.014))*5:0;
 oval(e.x,e.y,22,5,"#5e725344");g.save();g.translate(e.x,e.y-bob);
 if(e.visit!=="leaving")g.scale(-1,1);
 oval(-10,-14,10,9,"#ede6d9");oval(1,-23,16,22,"#c6b69f");oval(7,-38,14,13,"#e7dbcb");
 oval(4,-54,5,17,"#e7dbcb",-.2);oval(14,-53,4,16,"#d4c0a9",.15);
 oval(4,-54,2,11,"#bc958d",-.2);oval(14,-53,1.7,10,"#bc958d",.15);
 oval(15,-39,2,2,"#5e483b");oval(20,-35,2,2,"#bb8b77");
 box(-13,-31,27,7,3,season.accent);box(-10,-29,8,16,2,season.accent);
 box(11,-25,22,19,3,season.flower);box(20,-25,4,19,1,"#b17e49");g.restore();
}
let last=-1000, lastCycle=-1, digits="",points=[];
function paint(now){
 const date=new Date(), season=CabinSeasons.switchTo(date), holiday=season.key==="christmas"&&season.manual?{lit:12,star:true}:advent(date), sky=CabinSky.paint(date), light=sky.smokeLight;
 const t=reduce.matches?5400:now+240, cycle=Math.floor(t/PERIOD), age=t%PERIOD, actual=localTime(date);
 if(cycle!==lastCycle||(!digits)||(reduce.matches&&actual!==digits)){
  digits=actual;lastCycle=cycle;points=makeDots(digits);cv.setAttribute("aria-label","煙突のけむり時計、現在 "+digits);
 }
 cv.dataset.phase=age>=GONE?"clear":age>=FADE_FROM?"fading":age>=CLOCK_FROM?"clock":"forming";
 g.clearRect(0,0,1536,1024);
 if(season.weather==="snow")for(const [x,y,r,o] of snow){
  const yy=(y+t*(.008+o*.015))%870, xx=x+Math.sin(t*.0007+o*55)*16;
  if(yy>390&&xx>78&&xx<960&&yy>385+Math.abs(xx-525)*.73&&yy<966)continue;
  g.fillStyle="rgba(255,252,245,"+(.20+o*.52)+")";g.beginPath();g.arc(xx,yy,r,0,Math.PI*2);g.fill();
 }
 CabinSeasons.particles(g,t,season,sky.stars);
 paintHearth(t,sky.stars);
 const festivities=CabinGifts.tick(now);
 scene.dataset.santa=festivities.visit;
 CabinGifts.paint(g,t,holiday,date,season);
 warmScene(t,festivities,now,season);
 const flows=[];
 for(let i=WISPS-1;i>=0;i--)flows.push([hearthWisp(t,i),i+233]);
 if(age<GONE)for(let i=0;i<points.length;i++){
  const [x,y,group]=points[i],p=pose(age,x,y,i,group);
  if(p)flows.push([p,i]);
 }
 paintSmoke(flows,t,light);
}
function frame(t){if(document.visibilityState!=="hidden"&&t-last>(reduce.matches?800:39)){paint(t);last=t;}requestAnimationFrame(frame);}
paint(0);requestAnimationFrame(frame);
})();
