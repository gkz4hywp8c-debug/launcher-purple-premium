const CATALOG = [{"name": "YouTube", "category": "Vidéo", "glyph": "Y", "url": "https://www.youtube.com/"}, {"name": "TikTok", "category": "Réseaux sociaux", "glyph": "♪", "url": "https://www.tiktok.com/"}, {"name": "Instagram", "category": "Réseaux sociaux", "glyph": "◎", "url": "https://www.instagram.com/"}, {"name": "Snapchat", "category": "Réseaux sociaux", "glyph": "S", "url": "https://www.snapchat.com/"}, {"name": "Facebook", "category": "Réseaux sociaux", "glyph": "f", "url": "https://www.facebook.com/"}, {"name": "X", "category": "Réseaux sociaux", "glyph": "𝕏", "url": "https://x.com/"}, {"name": "Threads", "category": "Réseaux sociaux", "glyph": "@", "url": "https://www.threads.net/"}, {"name": "WhatsApp", "category": "Communication", "glyph": "◉", "url": "https://www.whatsapp.com/"}, {"name": "Discord", "category": "Communication", "glyph": "◈", "url": "https://discord.com/app"}, {"name": "Telegram", "category": "Communication", "glyph": "➤", "url": "https://web.telegram.org/"}, {"name": "Gmail", "category": "Productivité", "glyph": "M", "url": "https://mail.google.com/"}, {"name": "ChatGPT", "category": "Productivité", "glyph": "✳", "url": "https://chatgpt.com/"}, {"name": "Google Drive", "category": "Productivité", "glyph": "△", "url": "https://drive.google.com/"}, {"name": "Notion", "category": "Productivité", "glyph": "N", "url": "https://www.notion.so/"}, {"name": "Spotify", "category": "Musique & audio", "glyph": "≋", "url": "https://open.spotify.com/"}, {"name": "Apple Music", "category": "Musique & audio", "glyph": "♫", "url": "https://music.apple.com/"}, {"name": "Twitch", "category": "Vidéo", "glyph": "◉", "url": "https://www.twitch.tv/"}, {"name": "Netflix", "category": "Vidéo", "glyph": "N", "url": "https://www.netflix.com/"}, {"name": "Prime Video", "category": "Vidéo", "glyph": "▶", "url": "https://www.primevideo.com/"}, {"name": "Rocket League", "category": "Jeux", "glyph": "RL", "url": "https://www.rocketleague.com/"}, {"name": "Roblox", "category": "Jeux", "glyph": "R", "url": "https://www.roblox.com/"}, {"name": "Minecraft", "category": "Jeux", "glyph": "▦", "url": "https://www.minecraft.net/"}, {"name": "Google Maps", "category": "Navigation", "glyph": "⌖", "url": "https://maps.google.com/"}, {"name": "Waze", "category": "Navigation", "glyph": "➤", "url": "https://www.waze.com/"}, {"name": "Safari", "category": "Apple & utilitaires", "glyph": "◉", "url": "https://www.apple.com/safari/"}, {"name": "Réglages iPhone", "category": "Apple & utilitaires", "glyph": "⚙", "url": "https://support.apple.com/guide/iphone/"}];
const DEFAULTS = ["YouTube","ChatGPT","TikTok",null,null,null];
const STORAGE_KEY = "launcher-purple-premium-v1";
const BACKUP_KEY = "launcher-purple-premium-backup-v1";
const categories = ["Favoris","Tout","Réseaux sociaux","Vidéo","Musique & audio","Jeux","Productivité","Apple & utilitaires","Navigation","Communication"];
let slots = loadSlots();
let activeCategory = "Favoris";
const $ = id => document.getElementById(id);
const appByName = name => CATALOG.find(a => a.name === name);

function loadSlots(){
  try{
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(Array.isArray(saved) && saved.length === 6) return saved;
  }catch(e){}
  return [...DEFAULTS];
}
function saveSlots(){
  const data = JSON.stringify(slots);
  try{
    localStorage.setItem(STORAGE_KEY,data);
    localStorage.setItem(BACKUP_KEY,JSON.stringify({savedAt:new Date().toISOString(),slots}));
  }catch(e){ showToast("Stockage indisponible sur cet appareil"); }
}
function tileMarkup(name,index,preview=false){
  const app = appByName(name);
  if(!app) return `<div class="app-tile empty" aria-label="Emplacement libre"><div class="icon-shell"><span class="app-glyph">＋</span></div><span class="app-name">À choisir</span></div>`;
  const selected = preview ? " selected" : "";
  const content = `<div class="icon-shell"><span class="app-glyph">${escapeHtml(app.glyph)}</span></div><span class="app-name">${escapeHtml(app.name)}</span>`;
  if(preview) return `<div class="app-tile${selected}">${content}</div>`;
  return `<a class="app-tile" href="${escapeAttr(app.url)}" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir ${escapeAttr(app.name)}">${content}</a>`;
}
function renderGrids(){
  $("launcherGrid").innerHTML = slots.map((n,i)=>tileMarkup(n,i)).join("");
  $("previewGrid").innerHTML = slots.map((n,i)=>tileMarkup(n,i,true)).join("");
}
function renderCategories(){
  $("categoryTabs").innerHTML = categories.map(c=>`<button class="category-tab ${c===activeCategory?"active":""}" data-category="${escapeAttr(c)}">${escapeHtml(c)}</button>`).join("");
  $("categoryTabs").querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{
    activeCategory=btn.dataset.category; renderCategories(); renderCatalog();
  }));
}
function renderCatalog(){
  const q=$("searchInput").value.trim().toLocaleLowerCase("fr");
  let list=CATALOG.filter(a=>{
    const categoryMatch=activeCategory==="Tout" || (activeCategory==="Favoris" ? slots.includes(a.name) : a.category===activeCategory);
    const searchMatch=!q || a.name.toLocaleLowerCase("fr").includes(q) || a.category.toLocaleLowerCase("fr").includes(q);
    return categoryMatch && searchMatch;
  });
  // In "Tout", show popular apps first; otherwise keep the curated catalog order.
  if(activeCategory==="Tout"){
    const order=["YouTube","ChatGPT","TikTok","Instagram","Spotify","WhatsApp"];
    list.sort((a,b)=>{const ia=order.indexOf(a.name),ib=order.indexOf(b.name);return (ia<0?999:ia)-(ib<0?999:ib);});
  }
  $("catalogCount").textContent=`${list.length} app${list.length>1?"s":""}`;
  $("catalogList").innerHTML=list.length?list.map(a=>{
    const used=slots.includes(a.name);
    return `<button class="catalog-item ${used?"is-used":""}" data-app="${escapeAttr(a.name)}"><span class="catalog-icon">${escapeHtml(a.glyph)}</span><span class="catalog-info"><strong>${escapeHtml(a.name)}</strong><small>${escapeHtml(a.category)}</small></span><span class="catalog-action">${used?"⇄":"＋"}</span></button>`;
  }).join(""):`<div class="empty-result">Aucune application dans cette catégorie.</div>`;
  $("catalogList").querySelectorAll(".catalog-item").forEach(btn=>btn.addEventListener("click",()=>chooseApp(btn.dataset.app)));
}
function chooseApp(name){
  const existing=slots.indexOf(name);
  if(existing>=0){
    // If already present, move it into the first empty slot if possible; otherwise swap with the first slot.
    const empty=slots.indexOf(null);
    const target=empty>=0?empty:0;
    if(target!==existing){const previous=slots[target];slots[target]=name;slots[existing]=previous;}
  }else{
    const empty=slots.indexOf(null);
    if(empty>=0) slots[empty]=name;
    else slots[0]=name;
  }
  saveSlots(); renderGrids(); renderCatalog();
  showToast(`${name} ajouté au Launcher`);
}
function showToast(message){
  const toast=$("toast");toast.textContent=message;toast.classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2100);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
function openSettings(){
  $("settingsModal").hidden=false;
  activeCategory="Favoris";$("searchInput").value="";
  renderGrids();renderCategories();renderCatalog();
  document.body.style.overflow="hidden";
}
function closeSettings(){$("settingsModal").hidden=true;document.body.style.overflow="";}
$("settingsBtn").addEventListener("click",openSettings);
$("closeSettings").addEventListener("click",closeSettings);
$("settingsModal").addEventListener("click",e=>{if(e.target===$("settingsModal"))closeSettings();});
$("searchInput").addEventListener("input",renderCatalog);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("settingsModal").hidden)closeSettings();});
renderGrids();
if("serviceWorker" in navigator && location.protocol!=="file:"){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}