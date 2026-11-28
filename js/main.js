"use strict";
const root=document.documentElement;
const themeButton=document.querySelector(".theme-toggle");
const themeMeta=document.querySelector('meta[name="theme-color"]');
function setTheme(theme){
  root.dataset.theme=theme;
  const night=theme==="night";
  themeButton.setAttribute("aria-pressed",String(night));
  themeButton.setAttribute("aria-label",night?"Activar modo claro":"Activar modo nocturno");
  themeButton.querySelector("[aria-hidden]").textContent=night?"☀":"☾";
  themeButton.querySelector(".theme-text").textContent=night?"Día":"Noche";
  themeMeta.content=night?"#171d35":"#f7f3e9";
}
let savedTheme=null;
try{savedTheme=localStorage.getItem("notebook-theme");}catch{}
setTheme(savedTheme==="night"?"night":"day");
themeButton.hidden=false;
themeButton.addEventListener("click",()=>{
 const next=root.dataset.theme==="night"?"day":"night";
 setTheme(next);try{localStorage.setItem("notebook-theme",next);}catch{}
});
const menu=document.querySelector(".menu-toggle"), nav=document.querySelector("#navigation");
const mobile=matchMedia("(max-width:680px)");
function setMenu(open){nav.hidden=!open;menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Cerrar navegación":"Abrir navegación");}
function syncMenu(){menu.hidden=!mobile.matches;setMenu(!mobile.matches);}
syncMenu();mobile.addEventListener("change",syncMenu);
menu.addEventListener("click",()=>setMenu(menu.getAttribute("aria-expanded")!=="true"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{if(mobile.matches)setMenu(false);}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mobile.matches&&!nav.hidden){setMenu(false);menu.focus();}});
const mix=document.querySelector("#mix"), preview=document.querySelector("#color-preview"), output=document.querySelector("#mix-value");
function updateMix(){const value=Number(mix.value);preview.style.setProperty("--mix",String(value));output.value=value+"%";}
mix.addEventListener("input",updateMix);
document.querySelector("#reset-mix").addEventListener("click",()=>{mix.value="50";updateMix();});
updateMix();
