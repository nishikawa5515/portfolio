(()=>{"use strict";
const root=document.documentElement;
root.classList.remove("no-js");
root.classList.add("js");
const header=document.getElementById("site-header");
const toggleButton=document.getElementById("menu-toggle");
const themeButton=document.getElementById("theme-toggle");
const nav=document.getElementById("site-nav");
const mobileQuery=window.matchMedia("(max-width: 767px)");
const darkQuery=window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotionQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
const THEME_STORAGE_KEY="portfolio-theme";
const readStoredTheme=()=>{try{const value=window.localStorage.getItem(THEME_STORAGE_KEY);
return value==="light"||value==="dark"?value:null;
}catch{return null;
}
};
const saveStoredTheme=(theme)=>{try{window.localStorage.setItem(THEME_STORAGE_KEY,theme);
}catch{}
};
const getActiveTheme=()=>{const attr=root.getAttribute("data-theme");
if(attr==="light"||attr==="dark"){return attr;
}
return darkQuery.matches?"dark":"light";
};
const syncThemeButton=(theme)=>{if(!themeButton){return;
}
const isDark=theme==="dark";
const icon=themeButton.querySelector(".theme-toggle-icon");
const label=themeButton.querySelector(".theme-toggle-label");
if(icon){icon.textContent=isDark?"☀":"☾";
}
if(label){label.textContent=isDark?"Light":"Dark";
}
themeButton.setAttribute("aria-pressed",String(isDark));
themeButton.setAttribute("aria-label",isDark?"ライトモードに切り替える":"ダークモードに切り替える");
};
const applyTheme=(theme,persist)=>{root.setAttribute("data-theme",theme);
if(persist){saveStoredTheme(theme);
}
syncThemeButton(theme);
};
const storedTheme=readStoredTheme();
if(storedTheme){applyTheme(storedTheme,false);
}else{syncThemeButton(getActiveTheme());
}
if(themeButton){themeButton.addEventListener("click",()=>{const nextTheme=getActiveTheme()==="dark"?"light":"dark";
applyTheme(nextTheme,true);
});
}
const handleSystemThemeChange=(event)=>{if(!readStoredTheme()){syncThemeButton(getActiveTheme());
}
};
if(typeof darkQuery.addEventListener==="function"){darkQuery.addEventListener("change",handleSystemThemeChange);
}else if(typeof darkQuery.addListener==="function"){darkQuery.addListener(handleSystemThemeChange);
}
if(header&&toggleButton&&nav){const setMenuState=(isOpen)=>{toggleButton.setAttribute("aria-expanded",String(isOpen));
toggleButton.setAttribute("aria-label",isOpen?"メニューを閉じる":"メニューを開く");
nav.classList.toggle("is-open",isOpen);
};
const closeMenu=(returnFocus)=>{if(toggleButton.getAttribute("aria-expanded")!=="true"){return;
}
setMenuState(false);
if(returnFocus){toggleButton.focus();
}
};
toggleButton.addEventListener("click",()=>{const isOpen=toggleButton.getAttribute("aria-expanded")==="true";
setMenuState(!isOpen);
});
nav.querySelectorAll("a").forEach((link)=>{link.addEventListener("click",()=>{if(mobileQuery.matches){closeMenu(false);
}
});
});
document.addEventListener("keydown",(event)=>{if(event.key==="Escape"){closeMenu(true);
}
});
document.addEventListener("click",(event)=>{if(mobileQuery.matches&&!header.contains(event.target)){closeMenu(false);
}
});
const handleViewportChange=(event)=>{if(!event.matches){setMenuState(false);
}
};
if(typeof mobileQuery.addEventListener==="function"){mobileQuery.addEventListener("change",handleViewportChange);
}else if(typeof mobileQuery.addListener==="function"){mobileQuery.addListener(handleViewportChange);
}
}
const revealTargets=Array.from(document.querySelectorAll(".reveal"));
if(revealTargets.length>0&&!reducedMotionQuery.matches&&"IntersectionObserver"in window){document.body.classList.add("reveal-enabled");
const revealObserver=new IntersectionObserver((entries,observer)=>{entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");
observer.unobserve(entry.target);
}
});
},{rootMargin:"0px 0px -8% 0px",threshold:0.05});
revealTargets.forEach((section)=>revealObserver.observe(section));
}else{revealTargets.forEach((section)=>section.classList.add("is-visible"));
}
if(nav&&"IntersectionObserver"in window){const navLinks=Array.from(nav.querySelectorAll('a[href^="#"]'));
const linkMap=new Map();
navLinks.forEach((link)=>{const id=link.getAttribute("href").slice(1);
if(id){linkMap.set(id,link);
}
});
const sections=Array.from(linkMap.keys()).map((id)=>document.getElementById(id)).filter(Boolean);
const setActiveLink=(activeId)=>{navLinks.forEach((link)=>{const isCurrent=link.getAttribute("href")===`#${activeId}`;
link.classList.toggle("is-active",isCurrent);
if(isCurrent){link.setAttribute("aria-current","location");
}else{link.removeAttribute("aria-current");
}
});
};
if(sections.length>0){const sectionObserver=new IntersectionObserver((entries)=>{entries.forEach((entry)=>{if(entry.isIntersecting){setActiveLink(entry.target.id);
}
});
},{rootMargin:"-25% 0px -60% 0px",threshold:0});
sections.forEach((section)=>sectionObserver.observe(section));
}
}
(()=>{
"use strict";
const cat=document.getElementById("neko");
if(!cat)return;
const el=s=>cat.querySelector(s);
const face=el("#neko-face"),pet=el("#neko-pet"),nap=el("#neko-nap");
const line=el("#neko-line"),hello=line.textContent,look=el(".neko-look"),pop=el(".neko-pop");
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const voices={
pet:["ごろごろ……","そこ、もうちょい右。","にゃー。","サーバーばっかり見てないで。","もう一回、いい？"],
rub:["顔ない"],
ear:["ぴくっ。","今、電車の音した？","サーバーのファンの音か。"],
nose:["ぷにっ。","そこ、リセットボタンじゃないよ。","鼻で再起動はできません。"],
paw:["はい、タッチ！","お手。おかわりは？","肉球、押してみる？"],
cheek:["むに。","これは冬毛です。","にゃっ。"],
wake:["えっ、もう長岡？","……おはよ。","寝過ごしたかと思った。"],
sleep:["長岡に着いたら起こして。","留守番、サーバーに任せた。","すぴー……"]
};
const expressions={pet:"love",paw:"love",rub:"blank",nose:"boop",cheek:"boop",sleep:"sleep"};
const counts={};
// Both counts come from the same transaction. The anonymous ID stays in an HttpOnly cookie.
const mine=el("#pet-mine"),tally=el("#pet-total"),retry=el("#pet-retry"),box=el(".neko-tally");
const api="/api/pets",pending=[];
const counterEnabled=location.origin==="https://nishikawa5515.dev";
let confirmed=-1,writing=false,reading=false,updated=0;
function showCount(output,value){
  const digits=document.createElement("strong");
  digits.textContent=value.toLocaleString("ja-JP");
  output.replaceChildren(digits,"回");
}
async function requestCounts(key){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),7000);
  try{
    const res=await fetch(api,{method:key?"POST":"GET",body:key||undefined,
      credentials:"same-origin",cache:"no-store",referrerPolicy:"same-origin",
      signal:controller.signal,keepalive:!!key});
    if(!res.ok)throw Error(res.status===409?"cookie":"offline");
    const data=await res.json();
    if(![data.mine,data.total].every(v=>Number.isSafeInteger(v)&&v>=0)||data.mine>data.total)throw Error("Invalid counts");
    showCount(mine,data.mine);
    showCount(tally,data.total);
    if(confirmed>=0&&data.total>confirmed&&data.total%100===0)announceMilestone();
    confirmed=data.total;
    updated=Date.now();
    box.hidden=false;
  }finally{clearTimeout(timeout)}
}
function showFailure(error){
  if(confirmed<0){pending.length=0;return}
  retry.textContent=error.message==="cookie"?"Cookieを許可して再接続":"再接続";
  retry.hidden=false;
}
async function refreshCounts(){
  if(!counterEnabled||reading||writing||document.hidden)return;
  reading=true;
  try{
    const locks=window.navigator?.locks;
    if(confirmed<0&&locks)await locks.request("neko-init",()=>requestCounts());
    else await requestCounts();
    retry.hidden=true;
  }catch(error){showFailure(error);return}
  finally{reading=false}
  if(pending.length)await sendPets();
}
async function sendPets(){
  if(writing||reading||confirmed<0)return;
  writing=true;
  try{
    while(pending.length){
      const event=pending[0];
      if(Date.now()-event.at>840000){pending.shift();continue}
      await requestCounts(event.key);
      pending.shift();
      for(const output of [mine,tally])animate(output,[{transform:"scale(1.16)"},{transform:"scale(1)"}],250);
    }
    retry.hidden=true;
  }catch(error){showFailure(error)}
  finally{writing=false}
}
function countPet(){
  if(!counterEnabled||pending.length>=100||(confirmed<0&&!reading))return;
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  const key=Array.from(bytes,n=>n.toString(16).padStart(2,"0")).join("");
  pending.push({key,at:Date.now()});
  animate(el(".neko-tally svg"),[{transform:"scale(1)"},{transform:"scale(1.42) rotate(-12deg)"},{transform:"scale(1)"}],320);
  if(!retry.hidden)refreshCounts();
  else sendPets();
}
retry.addEventListener("click",refreshCounts);
if(counterEnabled){
  window.addEventListener("online",refreshCounts);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-updated>5000)refreshCounts()});
  setInterval(()=>{if(confirmed>=0&&!document.hidden&&Date.now()-updated>30000&&cat.getBoundingClientRect().bottom>0)refreshCounts()},45000);
  refreshCounts();
}

let pawMotion,padMotion,clawMotion,idle,hold,gesture=null,earMotion,headMotion,lastHeart=0;
const asleep=()=>cat.dataset.face==="sleep";
function animate(node,frames,duration){
if(!reduce.matches&&node.animate)return node.animate(frames,{duration,easing:"ease-out"});
}
function resetLook(){look.style.removeProperty("transform")}
let beforeSleep,milestoneTimer,reactionWords=hello;
function announceMilestone(){
  clearTimeout(milestoneTimer);
  line.textContent="不思議な感覚になった";
  milestoneTimer=setTimeout(()=>{
    milestoneTimer=null;
    line.textContent=reactionWords;
  },4000);
}
function setFace(kind,words){
const sleep=kind==="sleep";
if(sleep!==asleep()){
  root.classList.toggle("neko-night",sleep);
  if(sleep){
    beforeSleep=root.getAttribute("data-theme");
    applyTheme("dark",false);
  }else if(beforeSleep===null){
    root.removeAttribute("data-theme");
    syncThemeButton(getActiveTheme());
  }else{
    applyTheme(beforeSleep,false);
  }
}
clearTimeout(idle);
resetLook();
cat.dataset.face=kind;
reactionWords=words;
if(!milestoneTimer)line.textContent=words;
face.setAttribute("aria-label",asleep()?"猫を起こす":"猫をつつく");
nap.querySelector("span").textContent=asleep()?"起こす":"おやすみ";
}
function react(key,right=false){
// Keep the milestone readable during repeated pets, but let a new action speak.
if(key!=="pet"&&milestoneTimer){
  clearTimeout(milestoneTimer);
  milestoneTimer=null;
}
const i=counts[key]||0;
counts[key]=i+1;
setFace(expressions[key]||"normal",voices[key][i%voices[key].length]);
headMotion?.cancel();
earMotion?.cancel();
pawMotion?.cancel();
padMotion?.cancel();
clawMotion?.cancel();
if(key==="paw"){
  const dir=right?1:-1;
  const paw=el(right?".paw-r":".paw-l");
  const duration=950;
  const pose=(lift,angle,scale)=>({transform:"translate("+dir*lift*.24+"px,"+(-lift)+"px) rotate("+angle*dir+"deg) scale("+scale+")"});
  pawMotion=animate(paw,[pose(0,0,1),pose(-3,0,.96),pose(47,19,1.15),pose(47,-7,1.15),pose(44,12,1.15),pose(0,0,1)],duration);
  clawMotion=animate(paw.querySelector(".paw-claws"),[{opacity:0},{opacity:0}],duration);
  padMotion=animate(paw.querySelector(".paw-pads"),[{opacity:0},{opacity:1,offset:.32},{opacity:1,offset:.8},{opacity:0}],duration);
  spark(right ? .82 : .18,.76,"✦");
}
if(key==="ear"){
const r=right?1:-1;
earMotion=animate(el(right?".ear-r":".ear-l"),[0,16,-6,10,0].map(a=>({transform:"rotate("+a*r+"deg)"})),550);
headMotion=animate(el(".neko-head"),[0,5,5,0].map(a=>({transform:"rotate("+a*r+"deg)"})),880);
}else if(key!=="sleep"){
headMotion=animate(el(".neko-head"),[{transform:"translateY(6px) scale(1.02,.95)"},{transform:"translateY(-10px) scale(.98,1.04)",offset:.42},{}],430);
}
animate(line,[{transform:"scale(.94)"},{transform:"scale(1.03)"},{transform:"none"}],300);
if(key==="pet"){
countPet();
spark(.22,.35,"♥");
spark(.79,.29,"♥");
}else if(key==="sleep")spark(.8,.32,"Z");
else if(key==="nose")spark(.82,.3,"!");
else if(key==="wake")spark(.16,.25,"♪");
if(!asleep())idle=setTimeout(()=>setFace("normal",hello),4000);
}
function spark(x,y,s){
if(reduce.matches||!pop.animate||pop.childElementCount>=9)return;
const dot=document.createElement("i");
dot.textContent=s;
dot.style.left=(x*100-3)+"%";
dot.style.top=(y*100-5)+"%";
pop.append(dot);
const drift=x<.5?-1:1;
const a=dot.animate([{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"translateY(-18px) scale(1.05)",offset:.24},{opacity:0,transform:"translate("+drift*19+"px,-65px) rotate("+drift*22+"deg) scale(.65)"}],{duration:1030,easing:"ease-out"});
a.onfinish=a.oncancel=()=>dot.remove();
}
function coords(e){
const box=face.getBoundingClientRect();
return [(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height];
}
const onFace=(x,y)=>x>=.14&&x<=.86&&y>.38&&y<.76;
let sweep=null;
function trackRub(e,x,y){
  if(e.pointerType!=="mouse"||e.buttons||asleep()||cat.dataset.face==="blank"){
    sweep=null;
    return;
  }
  if(!onFace(x,y))return;
  // Count only back-and-forth movement, not a single pass across the cat.
  const now=performance.now();
  if(!sweep||now-sweep.start>850)sweep={start:now,first:x,last:x,travel:0};
  sweep.travel+=Math.abs(x-sweep.last);
  sweep.last=x;
  if(sweep.travel-Math.abs(x-sweep.first)>.2){
    sweep=null;
    react("rub");
  }
}
function tap(x,y){
if(asleep())return react("wake");
if(y>=.745&&y<=1&&((x>=.22&&x<=.42)||(x>=.58&&x<=.78)))return react("paw",x>.5);
if(y<.39&&(x<.39||x>.64))return react("ear",x>.5);
if(y<.44)return react("pet");
if(x>.41&&x<.59&&y>.54&&y<.79)return react("nose");
return react("cheek");
}
themeButton?.addEventListener("click",()=>{
if(asleep()){
  beforeSleep=getActiveTheme();
  react("wake");
}
});
face.addEventListener("keydown",e=>{
if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
e.preventDefault();
if(!e.repeat)react(asleep()?"wake":"paw",e.key==="ArrowRight");
});
face.addEventListener("pointerdown",e=>{
if(!e.isPrimary||e.button!==0||gesture)return;
sweep=null;
const [x,y]=coords(e);
gesture={id:e.pointerId,x,y,last:e.clientX,travel:0,done:false};
face.setPointerCapture(e.pointerId);
hold=setTimeout(()=>{
if(!gesture)return;
gesture.done=true;
react(asleep()?"wake":"sleep");
},620);
});
face.addEventListener("pointermove",e=>{
if(!e.isPrimary)return;
const [x,y]=coords(e);
if(gesture&&gesture.id===e.pointerId){
gesture.travel+=Math.abs(e.clientX-gesture.last);
gesture.last=e.clientX;
if(gesture.travel>12||Math.abs(gesture.y-y)>.07)clearTimeout(hold);
if(!gesture.done&&Math.abs(gesture.y-y)>.09&&gesture.travel<18)gesture.done=true;
if(!gesture.done&&gesture.travel>17){
gesture.done=true;
gesture.petting=!onFace(gesture.x,gesture.y)&&!onFace(x,y);
react(gesture.petting?"pet":"rub");
}
if(gesture.petting&&performance.now()-lastHeart>145){
lastHeart=performance.now();
if(x>.05&&x<.95&&y>0&&y<1)spark(x,y,"♥");
}
}else trackRub(e,x,y);
if(!reduce.matches&&!asleep()){
const clamp=n=>Math.min(1,Math.max(-1,n));
look.style.transform="translate("+clamp(x*2-1)*10+"px,"+clamp(y*2-1)*6+"px)";
}
});
function endTouch(e){
if(!gesture||gesture.id!==e.pointerId)return;
const touch=gesture;
gesture=null;
clearTimeout(hold);
resetLook();
if(e.type==="pointerup"&&!touch.done){
const [x,y]=coords(e);
if(x>=0&&x<=1&&y>=0&&y<=1&&Math.abs(y-touch.y)<.18)tap(touch.x,touch.y);
}
}
for(const event of ["pointerup","pointercancel","lostpointercapture"])face.addEventListener(event,endTouch);
face.addEventListener("pointerleave",()=>{sweep=null;resetLook()});
face.addEventListener("click",e=>{if(e.detail===0||!window.PointerEvent)tap(.5,.65)});
pet.addEventListener("click",()=>react("pet"));
nap.addEventListener("click",()=>react(asleep()?"wake":"sleep"));
document.documentElement.classList.add("has-neko");
})();
})();
