(() => {
"use strict";
const button=document.getElementById("bgm-toggle");
const track=document.getElementById("hearth-bgm");
const notice=document.getElementById("bgm-status");
let request=0;
track.volume=.72;
function sync(){
 const playing=!track.paused&&!track.ended&&!track.error;
 button.setAttribute("aria-pressed",String(playing));
 button.textContent=playing?"Ⅱ BGM":"♫ BGM";
 button.title=playing?"焚き火とジャズを停止":"焚き火とジャズを再生";
}
for(const type of ["play","playing","pause","ended","error"])track.addEventListener(type,sync);
button.addEventListener("click",async()=>{
 const id=++request;
 notice.textContent="";
 if(!track.paused){track.pause();return;}
 if(!track.getAttribute("src"))track.src=track.dataset.track;
 try {await track.play();}
 catch(err){
  if(id!==request||err.name==="AbortError")return;
  notice.textContent="BGMを再生できませんでした。もう一度押してみてください。";
  track.removeAttribute("src");track.load();
 }
 if(id===request)sync();
});
})();
