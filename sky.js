(() => {
"use strict";
// Minute in the viewer's local day, then zenith, lower sky, color strength and stars.
const stops=[
 [0, [24,39,68],[69,89,129],1,1],
 [285,[24,39,68],[69,89,129],1,1],
 [335,[54,65,106],[145,115,153],1,.64],
 [385,[105,132,181],[246,175,154],.97,.05],
 [450,[151,196,231],[255,221,183],.76,0],
 [510,[177,218,249],[196,225,249],0,0],
 [920,[177,218,249],[196,225,249],0,0],
 [975,[145,176,218],[251,204,156],.82,0],
 [1035,[113,116,170],[241,157,144],.97,.08],
 [1095,[64,72,124],[166,111,140],1,.48],
 [1185,[24,39,68],[69,89,129],1,1],
 [1440,[24,39,68],[69,89,129],1,1],
];
const sat=n=>Math.max(0,Math.min(1,n));
const mix=(a,b,t)=>a+(b-a)*t;
function forMinute(value){
 const m=((value%1440)+1440)%1440;
 const j=stops.findIndex(v=>v[0]>m),a=stops[j-1],b=stops[j];
 const v=(m-a[0])/(b[0]-a[0]),u=v*v*(3-2*v);
 const colors=i=>a[i].map((n,k)=>Math.round(mix(n,b[i][k],u)));
 // Keep the smoke legible as the sky goes from light to dark.
 const top=colors(1),bottom=colors(2),strength=mix(a[3],b[3],u),stars=mix(a[4],b[4],u);
 const zenithLight=.2126*top[0]+.7152*top[1]+.0722*top[2];
 const smokeLight=sat((181-mix(214,zenithLight,strength))/20);
 const phase=m<335||m>=1130?"night":m<475?"dawn":m<965?"day":"dusk";
 return {top,bottom,strength,stars,smokeLight,phase};
}
const localMinute=d=>d.getHours()*60+d.getMinutes();
function skyMaskAlpha(r,g,b,y){
 if(y>867||b<203||b<g+12||g<r+21)return 0;
 const distance=Math.hypot(r-179,g-219,b-248);
 return Math.round(255*(1-sat((distance-13)/37)));
}
if(typeof module!=="undefined"){module.exports={forMinute,localMinute,skyMaskAlpha};return;}
const sky=document.getElementById("sky"),canvas=sky.getContext("2d"),picture=document.querySelector(".room img"),gW=sky.width,gH=sky.height;
const mask=document.createElement("canvas");mask.width=gW;mask.height=gH;
const mx=mask.getContext("2d",{willReadFrequently:true});
const colored=document.createElement("canvas");colored.width=gW;colored.height=gH;const cc=colored.getContext("2d");
let prepared=false,minute=-1,current=null,sceneKey=null;
function prepare(){
 if(!picture.complete||!picture.naturalWidth)return;
 mx.clearRect(0,0,gW,gH);mx.drawImage(CabinSeasons.ready&&CabinSeasons.active.key!=="christmas"?CabinSeasons.scene:picture,0,0,gW,gH);
 const pixels=mx.getImageData(0,0,gW,gH),a=pixels.data;
 for(let i=0,j=0;i<a.length;i+=4,j++){
  a[i+3]=skyMaskAlpha(a[i],a[i+1],a[i+2],Math.floor(j/gW));
  a[i]=a[i+1]=a[i+2]=255;
 }
 mx.putImageData(pixels,0,0);
 prepared=true;minute=-1;
}
if(picture.complete)prepare();else picture.addEventListener("load",()=>{prepare();sceneKey=null;},{once:true});
const rgb=c=>"rgb("+c.join(",")+")";
const stars=Array.from({length:73},(_,i)=>{
 const rand=k=>{const n=Math.sin((i+1)*(k+.57))*43758.5453;return n-Math.floor(n);};
 return [rand(111)*gW,24+rand(18)*580,.55+rand(29)*1.3,.34+rand(80)*.55];
});
function paint(date){
 const t=localMinute(date),season=CabinSeasons.active;
 if(sceneKey!==season.key&&CabinSeasons.ready){sceneKey=season.key;prepare();}
 if(t===minute)return current;
 minute=t;current=forMinute(t);
 const {top,bottom,strength,stars:twilight,phase}=current;
 sky.dataset.phase=phase;
 canvas.clearRect(0,0,gW,gH);
 if(!prepared)return current;
 const bg=document.body.style,rim=top.map((v,i)=>Math.round(mix([185,216,235][i],v,strength)));
 const ground=season.land?season.land[2].slice(1).match(/.{2}/g).map(v=>parseInt(v,16)):[246,240,234];
 const snow=ground.map((v,i)=>Math.round(mix(v,[91,113,145][i],twilight*.42)));
 bg.setProperty("--sky-matte",rgb(rim));bg.setProperty("--snow-matte",rgb(snow));
 if(strength===0)return current;
 canvas.save();
 // A gentle blue cast at night keeps the untouched, warmly lit house recognizable.
 if(twilight>.01){
  canvas.globalAlpha=.19*twilight;canvas.fillStyle="#263d65";canvas.fillRect(0,0,gW,gH);
 }
 canvas.globalAlpha=1;
 canvas.globalCompositeOperation="source-over";
 cc.globalCompositeOperation="source-over";
 const skyColor=cc.createLinearGradient(0,0,0,865);
 skyColor.addColorStop(0,rgb(top));skyColor.addColorStop(.46,rgb(top));skyColor.addColorStop(1,rgb(bottom));
 cc.fillStyle=skyColor;cc.fillRect(0,0,gW,gH);
 if(twilight>.015)for(const [x,y,r,a] of stars){
  cc.globalAlpha=twilight*a;cc.fillStyle="#fff5d9";cc.beginPath();cc.arc(x,y,r,0,Math.PI*2);cc.fill();
 }
 cc.globalAlpha=1;cc.globalCompositeOperation="destination-in";cc.drawImage(mask,0,0);
 canvas.globalAlpha=strength;canvas.drawImage(colored,0,0);canvas.restore();
 return current;
}
globalThis.CabinSky={paint};
})();
