const MARCMAN = { whatsapp: "5531971491744", endpoint: "", privacyReady: false };
const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".nav-toggle");
function closeMenu(){nav?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Abrir menu");}
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav?.classList.contains("open")){closeMenu();toggle.focus();}});
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
