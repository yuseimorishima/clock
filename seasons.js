(() => {
'use strict';
// The house's geometry, chimney and clickable door stay fixed. All scenery is drawn separately.
const themes={
 yearend:{label:'年越しの雪景色',roof:'#637783',land:['#e0e6e7','#f7f1e8','#c4d2dc'],hill:'#a5bbcb',tree:['#647c80','#8eaaa7'],wall:'#f7e2bf',accent:'#b05b49',flower:'#e2bd7e',weather:'snow',prop:'newyear'},
 jan:{label:'お正月の小さな家',roof:'#746d60',land:['#d6e2e2','#f6efe5','#c3d6dc'],hill:'#9db4bf',tree:['#456b64','#7b9385'],wall:'#fae5bb',accent:'#b34836',flower:'#e9c172',weather:'snow',prop:'newyear'},
 feb:{label:'冬の静かな森',roof:'#6e8298',land:['#d2dfe7','#eaf1ef','#bdcddd'],hill:'#a0b7cb',tree:['#557581','#809a9c'],wall:'#efdfd0',accent:'#aa727d',flower:'#d3a6b0',weather:'snow',prop:'winter'},
 mar:{label:'梅の咲く早春',roof:'#a77c65',land:['#c5cdad','#e3e4c6','#b3c29a'],hill:'#b9c4a5',tree:['#92716e','#d8a49f'],wall:'#f7e1be',accent:'#b66d7f',flower:'#e6afbe',weather:'petal',prop:'plum'},
 apr:{label:'桜の庭',roof:'#b4837d',land:['#bed6b2','#e4ecd0','#a2c8a0'],hill:'#a9c7ad',tree:['#bd839a','#f6c2d1'],wall:'#f5e1d2',accent:'#cc8d9e',flower:'#f5c7d0',weather:'petal',prop:'sakura'},
 may:{label:'新緑と花の家',roof:'#799878',land:['#a6c695','#d7e7b6','#8db486'],hill:'#9bbd91',tree:['#4c8055','#99c777'],wall:'#f0e8bd',accent:'#719560',flower:'#f8d478',weather:'petal',prop:'flower'},
 jun:{label:'紫陽花と雨の午後',roof:'#677f8d',land:['#8fb6a4','#c4d6c3','#739b89'],hill:'#92b8b2',tree:['#507d73','#83afa0'],wall:'#e6e6d5',accent:'#7184b7',flower:'#a5a5d9',weather:'rain',prop:'hydrangea'},
 jul:{label:'七夕の緑の庭',roof:'#477a7b',land:['#a7c896','#e0e4b5','#83ae86'],hill:'#92bbaa',tree:['#397b65','#83b878'],wall:'#e2edcd',accent:'#457d83',flower:'#a4d6c7',weather:'firefly',prop:'tanabata'},
 aug:{label:'ひまわりの夏休み',roof:'#7597af',land:['#b6cf83','#ede6a6','#dbc894'],hill:'#9cbd9f',tree:['#508653','#88bd63'],wall:'#fcf0cf',accent:'#c59644',flower:'#ffcb46',weather:'firefly',prop:'sunflower'},
 sep:{label:'お月見の庭',roof:'#9c896d',land:['#c3c18c','#eee0b3','#abaa79'],hill:'#aeb58d',tree:['#81854f','#c4b56a'],wall:'#fae6c6',accent:'#937caa',flower:'#e4ca93',weather:'leaf',prop:'moon'},
 oct:{label:'かぼちゃの秋',roof:'#9d6958',land:['#cbb383','#f1d9a4','#bda06f'],hill:'#c8a87a',tree:['#aa6b42','#e9ac65'],wall:'#f4dcaa',accent:'#b66b38',flower:'#e79848',weather:'leaf',prop:'pumpkin'},
 nov:{label:'紅葉と木の実',roof:'#815b48',land:['#c0ad90','#ead0a9','#ad9475'],hill:'#bf9d85',tree:['#9b5141','#d69a53'],wall:'#edd4a7',accent:'#a56349',flower:'#c88450',weather:'leaf',prop:'autumn'},
 christmas:{label:'クリスマスの家',weather:'snow',prop:'christmas'}
};
const monthKeys=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','christmas'];
function keyFor(d){return d.getMonth()===11&&d.getDate()>25?'yearend':monthKeys[d.getMonth()]}
function themeFor(d,selection='auto'){const key=Object.hasOwn(themes,selection)?selection:keyFor(d);return {key,...themes[key],manual:selection!=='auto'&&Object.hasOwn(themes,selection)}}
if(typeof module!=='undefined'){module.exports={themes,keyFor,themeFor};return;}
const img=document.querySelector('.room img'),room=document.querySelector('.room'),layer=document.getElementById('season-scene'),ctx=layer.getContext('2d');
const W=1536,H=1024;
let current=null,ready=false;
const chooser=document.getElementById('season-mode');
let choice='auto';try{const saved=sessionStorage.getItem('cabin-season-selection-v1');if(saved==='auto'||Object.hasOwn(themes,saved))choice=saved;}catch{}
chooser.value=choice;
chooser.addEventListener('change',()=>{choice=chooser.value;try{sessionStorage.setItem('cabin-season-selection-v1',choice);}catch{}});

const rand=n=>{const v=Math.sin(n*73.218+5.29)*43758.5453;return v-Math.floor(v)};
function path(g,d,fill,stroke,width=1){const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke(p)}return p}
function oval(g,x,y,rx,ry,color,a=0){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);g.fill()}
function rect(g,x,y,w,h,r,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function line(g,color,w,...p){g.strokeStyle=color;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(v=>g.lineTo(...v));g.stroke()}
function flower(g,x,y,r,color,center='#e4bc68'){for(let i=0;i<5;i++){const a=i*6.283/5;oval(g,x+Math.cos(a)*r*.66,y+Math.sin(a)*r*.66,r*.56,r*.37,color,a)}oval(g,x,y,r*.3,r*.3,center)}
function tree(g,x,y,h,t,seed,conifer=false){
 g.save();g.translate(x,y);g.scale(h/200,h/200);
 oval(g,0,2,40,8,'#566b5530');line(g,'#806e54',11,[0,-3],[0,-140]);
 if(conifer){for(let i=0;i<3;i++){const yy=-174+i*44;path(g,`M0 ${yy-27} Q-16 ${yy+4} ${-43-i*10} ${yy+61} Q0 ${yy+50} ${43+i*10} ${yy+61}Z`,t.tree[i%2]);}}
 else{for(let i=0;i<5;i++){const a=-2.8+i*.66;line(g,'#806e54',5,[0,-50-i*13],[Math.cos(a)*52,-112-i%3*16])}for(let i=0;i<27;i++){const a=i*2.399,rr=57*Math.sqrt(rand(seed+i*3));const xx=Math.cos(a)*rr,yy=-132+Math.sin(a)*rr*.84;oval(g,xx,yy,17+rand(seed+i)*14,15+rand(seed+i+7)*11,t.tree[i%3===0?0:1]);if(['plum','sakura'].includes(t.prop)&&i%2===0)flower(g,xx,yy,5,t.flower,'#fff0d5')}}
 g.restore();
}
const cabinMask='M435 348L430 339V323Q431 301 452 299L541 300Q560 303 561 322L564 340L555 340L555 387Q575 396 601 413L921 676Q946 697 963 704L1099 738Q1128 743 1125 762L1106 782L1093 771V923L1105 927L1105 945L1092 960L897 963Q878 975 850 976L470 980L286 971L112 962L111 948L122 944V737L110 745L96 723Q80 721 85 701Q90 680 130 649L465 405L438 426Z';
// Use the original illustrated timber, stone and roof edges; edit only the actual
// snow pixels in the original illustration. No flat colored polygon over the beams.
const houseLayers=new Map();
function originalHouse(t,winter){
 const key=winter?'winter':t.key;if(houseLayers.has(key))return houseLayers.get(key);
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const h=c.getContext('2d',{willReadFrequently:true});h.save();h.clip(new Path2D(cabinMask));h.drawImage(img,0,0,W,H);h.restore();
 const image=h.getImageData(0,0,W,H),d=image.data;
 const palette=['mar','apr','may'].includes(t.key)?[174,119,77]:['jun','jul','aug'].includes(t.key)?[151,113,83]:[164,105,67];
 for(let y=290;y<980;y++)for(let x=78;x<1129;x++){
  const i=(y*W+x)*4;if(!d[i+3])continue;let r=d[i],gg=d[i+1],b=d[i+2];
  const window=x>720&&x<845&&y>684&&y<802;
  // The original picture's sky has blue edges at the silhouette. Do not bring those along.
  if(!window&&b>203&&b>gg+10&&gg>r+14){d[i+3]=0;continue;}
  if(winter)continue;
  if(y<322&&x>427&&x<568){d[i+3]=0;continue;} // remove snow including its antialiasing
  const snow=r>224&&gg>215&&b>203&&r-b<47&&r>=gg-5;
  if(!snow)continue;
  if(y>929){d[i+3]=0;continue;} // exposed earth instead of white snow on the threshold
  if(y>795)continue;
  // Follow the roof's original curved slope with subtle staggered individual shingle joints.
  const roofY=x<525?679-(x-110)*.72:x<924?381+(x-525)*.766:686+(x-924)*.31;
  let depth=y-roofY,row=Math.floor(depth/14),along=x+(row%2?22:0);
  const across=((depth%14)+14)%14,join=((along%43)+43)%43;
  const shading=(r+gg+b-722)*.22 + (across<1.4?-12:across<3?8:0) + (join<1.3?-8:0)+Math.sin(x*.23+y*.11)*1.9;
  d[i]=Math.min(255,palette[0]+shading);d[i+1]=Math.min(255,palette[1]+shading);d[i+2]=Math.min(255,palette[2]+shading);
 }
 h.putImageData(image,0,0);houseLayers.set(key,c);return c;
}
function landscape(t){
 const g=ctx;g.clearRect(0,0,W,H);const enhanced=globalThis.SeasonArchitecture; if(enhanced?.profiles[t.key]){enhanced.paintTerrain(g,t);}else{g.fillStyle='#b3dbf8';g.fillRect(0,0,W,H);
 // Distant rolling hills, a layered grove, and a natural foreground. Leave the clock area empty.
 path(g,'M0 731 Q165 678 343 744 Q530 812 728 744 Q904 690 1070 759 Q1250 678 1536 735 L1536 1024H0Z',t.hill);
 path(g,'M0 854 Q240 779 480 835 Q688 884 905 820 Q1090 792 1250 847 Q1395 791 1536 815 V1024H0Z',t.land[0]);
 path(g,'M0 897 Q130 836 330 898 Q510 954 760 898 Q1000 845 1220 910 Q1392 935 1536 890 V1024H0Z',t.land[1]);
 const winter=t.weather==='snow';
 for(let i=0;i<10;i++){const x=50+i*157+rand(i)*38,y=826+rand(i+8)*30;tree(g,x,y,67+rand(i+26)*42,t,i+90,winter||i%3===0)}
 tree(g,82,876,280,t,18,winter);tree(g,1410,879,230,t,77,winter||t.prop==='tanabata');tree(g,1500,903,155,t,32,winter);
 path(g,'M0 954 Q202 913 373 967 Q571 1015 785 962 Q963 910 1179 967 Q1370 1010 1536 971 L1536 1024H0Z',t.land[2]);
 // Curving path to the original entrance.
 path(g,'M959 942 Q1005 956 1132 973 Q1256 991 1414 1024H1229 Q1110 991 999 965 L936 949Z',winter?'#e9dfd1':'#d9c3a0');
 for(let i=0;i<43;i++){const x=rand(i+53)*W,y=914+rand(i+110)*103;if(x>100&&x<1110)continue;const s=2+rand(i+80)*5;if(!winter){line(g,t.tree[0],1.5,[x,y],[x-2,y-s*2]);if(i%2===0)flower(g,x-2,y-s*2,s,t.flower)}else{line(g,'#b8a58e',2,[x,y],[x-4,y-s*3]);}}
 }
 const winter=t.weather==='snow';
 // The original house, with intact stonework, wood, shape and fireplace.
 g.drawImage(originalHouse(t,winter),0,0,W,H);
 // The view through the existing window tracks the seasons too.
 for(const [x,y,w,h] of [[732,696,45,44],[786,696,45,44],[732,751,45,40],[786,751,45,40]]){
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#b3dbf8';g.fillRect(x,y,w,h);path(g,`M${x} ${y+h-13}Q${x+w/2} ${y+h-32} ${x+w} ${y+h-9}V${y+h}H${x}Z`,t.land[0]);g.restore();
 }
 // Keep the original timber window frame and roof beams, not painted outlines.
 if(!winter&&['hydrangea','tanabata','sunflower'].includes(t.prop)){
  const cloth=t.prop==='hydrangea'?'#8095a0':t.prop==='tanabata'?'#849b7b':'#cfb274';
  path(g,'M724 676H842L850 693H716Z',cloth,'#9b7650',1);
  for(let i=0;i<5;i++)path(g,`M${726+i*23} 677h9l-1 15h-10Z`,'#f4e6ca');
  rect(g,716,692,134,4,2,'#9e7854');
 }
 // Seasonal fixed ornaments are kept outside existing gift positions and the door hitbox.
 if(enhanced?.profiles[t.key])enhanced.paintFeatures(g,t);else seasonalGarden(g,t);
}
function planter(g,x,y,t,scale=1){g.save();g.translate(x,y);g.scale(scale,scale);oval(g,0,0,45,8,'#534a3b30');path(g,'M-35 -21H35L27 0H-27Z','#b78357');rect(g,-38,-25,76,9,4,'#d6a16c');for(let i=0;i<7;i++){const xx=-27+i*9,yy=-29-rand(i+19)*22;line(g,t.tree[0],2,[xx,-22],[xx,yy]);flower(g,xx,yy,6,t.flower)}g.restore()}
function bamboo(g,x,y,t,scale=1){g.save();g.translate(x,y);g.scale(scale,scale);
 oval(g,0,1,39,8,'#68624825');path(g,'M-29 -26H29L24 0H-24Z','#bba17b');
 for(let i=0;i<12;i++)line(g,'#9b7545',1.5,[-26+i*4,-25],[-22+i*4,0]);
 for(let j=0;j<3;j++)line(g,'#845d3e',3,[-28,-5-j*7],[28,-5-j*7]);
 for(let i=0;i<3;i++){const xx=-17+i*17,yy=[-87,-113,-98][i];
 rect(g,xx-7,yy,14,-yy-24,3,'#72965a');rect(g,xx+2,yy,3,-yy-24,1,'#9bb77b');
 oval(g,xx,yy,8,4,'#ede4ae',-.36);oval(g,xx,yy,5,2,'#4a7350',-.36);
 for(let j=0;j<2;j++)line(g,'#4f784e',2,[xx-6,yy+21+j*18],[xx+6,yy+21+j*18]);
 }
 for(let i=0;i<22;i++){const a=-2.9+rand(i+41)*2.7,x2=Math.cos(a)*(20+rand(i)*21),y2=-32+Math.sin(a)*35;line(g,'#315d49',2.1,[0,-29],[x2,y2]);}
 for(let i=0;i<5;i++)oval(g,-17+i*8,-24-rand(i+22)*8,3.2,3.2,'#a84736');
 g.restore();}
function kagami(g,x,y,scale=1){g.save();g.translate(x,y);g.scale(scale,scale);
 rect(g,-34,-11,68,12,2,'#af8251');rect(g,-21,1,42,13,2,'#af8251');rect(g,-31,14,62,6,2,'#8d633c');
 path(g,'M-29 -13L-24 -29L-13 -14L0 -27L13 -14L24 -29L29 -13Z','#fff5e7');oval(g,0,-19,28,12,'#f3eee5');oval(g,0,-35,20,11,'#fff9ed');oval(g,0,-48,8,7,'#e38d3d');oval(g,5,-53,7,2,'#66855a',-.4);g.restore();}
function shime(g,x,y){g.save();g.translate(x,y);oval(g,0,0,19,16,'#b28d53');oval(g,0,0,12,10,'#744b32');for(let i=0;i<10;i++){const a=i*Math.PI/5;line(g,'#e0c78b',1.5,[Math.cos(a)*13,Math.sin(a)*11],[Math.cos(a+.18)*18,Math.sin(a+.18)*15]);}for(const i of [-1,1]){path(g,`M${i*10} 9l6 4 -4 4 7 4 -5 6 -10 -5 3 -5 -5 -4Z`,'#fff5e7');}oval(g,0,-12,5,5,'#bb6543');g.restore()}
function doll(g,x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);path(g,'M0 -31Q-20 -23 -26 0H26Q20 -23 0 -31Z',c);path(g,'M0 -30L-15 -13L0 -4L15 -13Z','#eac18c');oval(g,0,-37,10,10,'#eed0a8');oval(g,0,-46,12,5,'#675244');oval(g,-3,-37,1,1,'#644a41');oval(g,3,-37,1,1,'#644a41');g.restore();}
function fish(g,x,y,w,col){path(g,`M${x} ${y}q${w*.36} -16 ${w*.72} 0l${w*.28} -13 -6 14 6 13 -${w*.28} -12q-${w*.4} 13 -${w*.72} 0Z`,col);oval(g,x+10,y,5,5,'#fff5e3');oval(g,x+9,y,2.6,2.6,'#594943');for(let i=0;i<3;i++)path(g,`M${x+24+i*13} ${y-7}q8 7 0 14`,null,'#f2e0b060',1.7);}
function pumpkin(g,x,y,r){oval(g,x,y,r,r*.68,'#b76c36');oval(g,x-r*.3,y,r*.58,r*.71,'#d28b42');oval(g,x+r*.3,y,r*.58,r*.71,'#e4a14d');oval(g,x,y,r*.46,r*.72,'#e8ac59');line(g,'#65734f',4,[x,y-r*.66],[x+3,y-r*.95]);}
function seasonalGarden(g,t){
 const p=t.prop;
 if(p==='newyear'){
  bamboo(g,908,948,t,.98);bamboo(g,1076,948,t,.98);
  // Shimekazari and understated red-white mizuhiki, above the arch and not over the button.
  shime(g,990,770);
  kagami(g,231,879,1.04);
  if(t.key==='yearend'){rect(g,664,681,53,5,2,'#9b7552');oval(g,691,675,19,6,'#65463b');oval(g,691,673,15,4,'#bd9468');for(let i=0;i<5;i++)line(g,'#ead5ad',1,[682,671+i],[700,670+i]);line(g,'#9b7552',2,[684,663],[707,676]);} 
 }else if(p==='plum'){rect(g,189,894,108,10,3,'#a65c52');doll(g,218,892,.86,'#687eae');doll(g,268,892,.86,'#cb817b');planter(g,1147,948,t,.9);
 }else if(p==='sakura'){planter(g,1132,951,t,1);g.save();g.translate(1260,976);path(g,'M-70 -23H35L66 12H-47Z','#d5a2a8');for(let i=0;i<6;i++)line(g,'#f6dfca',2,[-60+i*17,-22],[-41+i*18,11]);oval(g,-12,-8,17,5,'#f5e9d0');for(let i=0;i<3;i++)oval(g,-23+i*11,-10,5,5,['#e8b7bc','#f5e9d0','#a6b68b'][i]);g.restore();
 }else if(p==='flower'){line(g,'#846d54',4,[1410,955],[1410,717]);oval(g,1410,715,7,7,'#e4c07c');fish(g,1291,740,112,'#687e9c');fish(g,1312,778,91,'#b65f53');fish(g,1331,816,72,'#6f9c76');planter(g,1148,948,t,1);
 }else if(p==='winter'){
  planter(g,1100,950,t,.8);rect(g,196,861,70,44,9,'#a88078');for(let i=0;i<5;i++)line(g,'#ead5cc',2,[200,868+i*6],[262,868+i*6]);oval(g,232,850,22,7,'#d3b487');for(let i=0;i<12;i++)oval(g,218+rand(i)*27,847+rand(i+2)*5,3,2,'#a78457');
 }else if(p==='tanabata'){
  line(g,'#668754',7,[1130,959],[1150,805]);for(let i=0;i<8;i++){const yy=828+i*15;line(g,'#638d58',2,[1146-i*1.5,yy],[1183-i*6,yy-13]);oval(g,1178-i*6,yy-13,17,5,t.tree[1],-.4);rect(g,1173-i*6,yy-4,8,24,1,['#ce777c','#e0c279','#709cbd'][i%3]);}
  planter(g,905,950,t,.6);
 }else if(p==='pumpkin'){pumpkin(g,1124,946,28);pumpkin(g,1165,956,19);pumpkin(g,1360,972,33);}
 else if(p==='moon'){rect(g,204,888,58,12,2,'#ad875d');oval(g,233,884,24,6,'#765741');for(let row=0;row<3;row++)for(let k=0;k<4-row;k++)oval(g,217+row*5+k*10,879-row*10,5.7,5.7,'#f9edcc');for(let i=0;i<8;i++){const x=1431+i*7;line(g,'#918657',2,[x,942],[x-5,883+i%3*9]);oval(g,x-5,879+i%3*9,3,12,'#e4ce9b',-.3)}}
 else if(p==='sunflower'){
  for(let i=0;i<6;i++){const x=1120+i*25,y=924-rand(i)*48;line(g,'#6e9452',5,[x,957],[x,y]);oval(g,x+7,y+19,13,6,'#71964e',-.4);flower(g,x,y,15,'#eec04b','#805938');}
 }else if(p==='hydrangea'){
  for(let i=0;i<6;i++){const x=1127+i*25,y=930+rand(i+11)*10;oval(g,x,y,22,16,'#597d68');for(let j=0;j<13;j++)flower(g,x+(rand(i*13+j)-.5)*33,y-11+(rand(j+44)-.5)*27,4,j%2?'#b4a5d8':'#8eaacd');}
  path(g,'M1138 810Q1162 767 1186 810Z','#8198b8');line(g,'#5e6a72',3,[1162,790],[1162,842],[1154,844]);
 }else{planter(g,1125,951,t,.84);planter(g,1431,988,t,1.15);if(p==='autumn'){for(let i=0;i<8;i++)oval(g,1210+rand(i)*174,970+rand(i+8)*33,8,3,i%2?'#b97742':'#b64f3b',rand(i+81)*3)}}
}
function switchTo(date){
 const next=themeFor(date,choice);if(!img.complete||!img.naturalWidth)return next;
 if(current?.key===next.key&&ready){current=next;room.dataset.seasonMode=choice;return current;}
 current=next;room.dataset.season=next.key;room.dataset.seasonMode=choice;layer.dataset.season=next.key;
 layer.hidden=next.key==='christmas';
 if(next.key==='christmas'){ctx.clearRect(0,0,W,H)}else landscape(next);
 room.style.setProperty('--season-ground',next.land?.[2]||'#f6f0ea');
 img.alt=next.label+'。煙突の煙で時刻が分かる家。';
 ready=true;return current;
}
function particles(g,t,theme,night){
 if(theme.weather==='snow')return;
 const n=theme.weather==='rain'?54:theme.weather==='firefly'?14:32;
 for(let i=0;i<n;i++){
  let x=(rand(i+101)*W+Math.sin(t*.00048+i)*40+W)%W,y=(rand(i+10)*850+t*(theme.weather==='rain'?.11:.011+rand(i+7)*.016))%940;
  if(y>390&&x>78&&x<1100&&y>385+Math.abs(x-525)*.73&&y<966)continue;
  g.save();g.globalAlpha=theme.weather==='firefly'?night*(.15+.65*(.5+.5*Math.sin(t*.002+i))):.53;
  if(theme.weather==='rain')line(g,'#90a5b5',1.4,[x,y],[x-8,y+24]);else if(theme.weather==='firefly'){oval(g,x,y,5,5,'#fff0aa38');oval(g,x,y,2,2,'#fff0aa')}else oval(g,x,y,3+rand(i+74)*3,2,theme.flower,Math.sin(t*.001+i)*2);
  g.restore();
 }
}
// An owned holiday decoration becomes a seasonal display counterpart. Christmas returns unchanged.
function seasonalOwned(g,t,theme,owned,claimed){
 if(theme.key==='christmas')return;
 const color=theme.accent;
 // fixed positions along the mantle, left wall, window and garden; no overlay on fireplace or door.
 if(owned.has('tree')){g.save();g.translate(239,893);oval(g,0,1,38,7,'#65523e30');rect(g,-25,-30,50,30,6,'#986b50');line(g,'#88684c',5,[0,-29],[0,-107]);for(let i=0;i<18;i++){const x=(rand(i+11)-.5)*72,y=-66-rand(i+24)*62;oval(g,x,y,12,8,theme.tree[i%2],rand(i)*2);if(i%3===0)flower(g,x,y,5,theme.flower)}g.restore()}
 if(owned.has('wreath')){oval(g,252,713,22,22,color);oval(g,252,713,13,13,'#f0d2a1');for(let i=0;i<9;i++){let a=i*6.28/9;flower(g,252+Math.cos(a)*18,713+Math.sin(a)*18,4,theme.flower)}}
 if(owned.has('stockings'))for(const x of [349,647]){line(g,'#99774f',2,[x,722],[x,754]);for(let i=0;i<3;i++)flower(g,x+(i-1)*7,749+i%2*6,5,theme.flower);}
 if(owned.has('garland')){line(g,'#8b775c',2,[190,757],[230,771],[270,758],[301,769]);for(let i=0;i<8;i++)path(g,`M${191+i*15} ${756+Math.sin(i*.9)*7}l12 1 -5 12Z`,i%2?theme.flower:color)}
 if(owned.has('snowman')||owned.has('igloo'))planter(g,1180,983,theme,.72);
 if(owned.has('poinsettia')||owned.has('minitree'))planter(g,751,789,theme,.43);
 if(owned.has('sleigh')||owned.has('ski-rack')){rect(g,1322,977,82,9,4,'#b58b60');rect(g,1330,986,8,15,2,'#70563f');rect(g,1387,986,8,15,2,'#70563f');rect(g,1326,959,72,13,4,'#c59b6c')}
 if(owned.has('icicle-lights')||claimed>=1)for(let i=0;i<6;i++){const x=916+i*31,y=746+i*8;line(g,'#a58154',1,[x,y],[x,y+9]);oval(g,x,y+11,3,4,theme.flower)}
 if(owned.has('star')){flower(g,446,682,12,theme.flower);}
 if(owned.has('gingerbread')||owned.has('ginger-friends')){rect(g,376,670,42,20,4,'#c68e59');for(let i=0;i<3;i++)flower(g,385+i*10,673,5,theme.flower);}
 if(owned.has('music')||owned.has('snow-globe')){oval(g,329,681,15,7,theme.accent);oval(g,329,667,13,13,'#d7eceb');flower(g,329,667,6,theme.flower);}
 if(owned.has('nutcracker')){doll(g,903,909,.47,theme.accent);}
 if(owned.has('deer')){oval(g,1450,875,16,9,'#b89a74');oval(g,1461,865,7,7,'#b89a74');for(const x of [1458,1464])oval(g,x,854,2.5,8,'#b89a74');}
 if(owned.has('welcome')){rect(g,1110,912,5,35,2,'#946d48');rect(g,1090,903,42,23,4,'#c69e6d');flower(g,1111,914,7,theme.flower);}
 if(owned.has('loft-star')){line(g,'#967752',1,[592,522],[592,546]);flower(g,592,551,9,theme.flower);}
 if(owned.has('letter-desk')){rect(g,678,897,45,6,2,'#996c45');rect(g,682,903,5,22,1,'#996c45');rect(g,714,903,5,22,1,'#996c45');rect(g,687,886,25,10,1,'#eedeb7');}
 if(owned.has('arch')){line(g,'#9e7b56',7,[1212,971],[1212,923],[1230,900],[1252,891],[1278,896],[1308,929],[1308,974]);for(let i=0;i<6;i++)flower(g,1216+i*17,921-Math.sin(i*.63)*27,7,theme.flower);}
 if(owned.has('yardlights'))for(let i=0;i<3;i++){const x=1150+i*80,y=995+i*4;line(g,'#806148',3,[x,y],[x,y-25]);oval(g,x,y-25,7,8,theme.flower);}
 if(owned.has('sky-sleigh')){line(g,'#94734f',2,[1382,871],[1382,843]);path(g,'M1363 844L1382 829L1401 844L1382 857Z',theme.accent);flower(g,1382,844,6,theme.flower);}
 if(claimed>=2)planter(g,284,914,theme,.42);
 if(claimed>=3)planter(g,1235,968,theme,1.04);
}
globalThis.CabinSeasons={themeFor,switchTo,particles,seasonalOwned,get scene(){return layer},get active(){return current||themeFor(new Date(),choice)},get ready(){return ready}};
})();
