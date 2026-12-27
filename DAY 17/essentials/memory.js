(()=>{'use strict';
const c=window.MemoryConfig||{firstDay:9,lastDay:18,storageKey:'18chapters.memory.v1'};
const empty=()=>({collectibles:{},diary:{},eggs:{}});
function read(){try{const s=JSON.parse(localStorage.getItem(c.storageKey));return {...empty(),...s};}catch{return empty();}}
function dayOK(d){return Number.isInteger(d)&&d>=c.firstDay&&d<=c.lastDay;}
function save(kind,key,value){const s=read();if(Object.hasOwn(s[kind],key))return false;s[kind][key]=value;try{localStorage.setItem(c.storageKey,JSON.stringify(s));}catch{notify('Memory could not be saved. Check browser storage.');return false;}window.dispatchEvent(new Event('memorychange'));return true;}
function notify(message='Memory collected! ✨'){let el=document.getElementById('memory-toast');if(!el){el=document.createElement('div');el.id='memory-toast';el.setAttribute('role','status');document.body.append(el);}el.textContent=message;el.classList.add('visible');clearTimeout(notify.timer);notify.timer=setTimeout(()=>el.classList.remove('visible'),3000);}
function saveCollectible(day,icon,title){if(!dayOK(day))return false;const ok=save('collectibles',day,{day,icon:String(icon),title:String(title)});if(ok)notify('Keepsake collected! '+icon);return ok;}
function saveDiary(day,note){if(!dayOK(day))return false;const ok=save('diary',day,{day,note:String(note)});if(ok)notify('Secret diary note saved! 💌');return ok;}
function saveEgg(day,id){if(!dayOK(day)||!id)return false;const ok=save('eggs',day+':'+String(id),{day,id:String(id)});if(ok)notify('Easter egg discovered! ✨');return ok;}
const sorted=k=>Object.values(read()[k]).sort((a,b)=>a.day-b.day);
const getCollectibles=()=>sorted('collectibles'),getDiaryNotes=()=>sorted('diary'),getEggs=()=>sorted('eggs');
const isCollected=d=>Object.hasOwn(read().collectibles,d);
const getProgress=()=>({collectibles:getCollectibles().length,diary:getDiaryNotes().length,eggs:getEggs().length,total:c.lastDay-c.firstDay+1});
/* Additive Day 17 treasure album. Existing collectibles, diary, eggs and counts remain unchanged. */
const DAY17_KEYS={treasures:'bday18_day17_treasures_v1',sketches:'bday18_saved_sketches_v1'};
const DAY17_LEGACY_META={
        'egg-pink-teddy':['🧸','Little Pink Teddy Bear'],
        'egg-pressed-flower':['🌼','Pressed Yellow Flower'],
        'egg-crayon-box':['🖍️','Little Crayon Box'],
        'p2-jagriti-teddy':['🧸','Official Guardian Teddy'],
        'p2-devanshu-plane':['✈️','Childhood Paper Airplane'],
        'p2-paths-connected':['✏️','Two Childhood Paths'],
        'p2-art-teddy':['🧸','Pink Teddy Illustration Note'],
        'p2-art-bench':['🪑','Wooden Bench Illustration Note'],
        'p2-art-butterfly':['🦋','Butterfly Illustration Note'],
        'p3-swing':['🌳','Wooden Swing'],
        'p3-chalk':['🖍️','Colorful Chalk'],
        'p3-plane':['✈️','Little Paper Airplane'],
        'p3-butterfly':['🦋','Childhood Butterfly'],
        'p3-icecream':['🍦','Little Ice Cream'],
        'p3-tree-note':['💌','Hidden Tree Note'],
        'p3-toy-camera':['📷','Toy Camera'],
        'p4-childhood-camera':['📸','Childhood Polaroid'],
        'p4-folded-corner':['🦋','Folded Corner Note'],
        'p4-secret-mailbox':['📮','Childhood Postcard'],
        'p4-three-heartbeats':['💖','Three Gentle Heartbeats'],
        'p4-certificate-opened':['📜','Certificate of Little Adventures'],
        'p5-missing-childhood-page':['⭐','The Missing Childhood Page'],
        'p5-chapter-complete':['🎁','Chapter XVII Completed'],
        'p5-tomorrow-teaser':['💌','Tomorrow’s Secret Teaser'],
        'p3-teddy-picnic':['🍪','Teddy’s Picnic']
      };
function getDay17Treasures(){
  let result={};
  try{const x=JSON.parse(localStorage.getItem(DAY17_KEYS.treasures)||'{}');for(const v of Object.values(x||{}))if(v&&v.day===17&&typeof v.id==='string')result[v.id]=v;}catch{}
  // A previously visited Day 17 can contribute its old flags even before reopening the updated chapter.
  try{
    const flags=JSON.parse(localStorage.getItem('bday18_day17_phase1_v1')||'{}')||{};
    for(const e of getEggs())if(e.day===17)flags[e.id]=true;
    for(const [id,meta] of Object.entries(DAY17_LEGACY_META))if(flags[id]&&!result[id])result[id]={id,day:17,icon:meta[0],title:meta[1]};
  }catch{}
  return Object.values(result);
}
function getDay17Sketches(){try{const x=JSON.parse(localStorage.getItem(DAY17_KEYS.sketches)||'[]');return Array.isArray(x)?x.filter(v=>v&&v.chapter===17&&typeof v.dataUrl==='string'):[];}catch{return [];}}
function safeImage(item){
  if(typeof item.dataUrl==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(item.dataUrl))return item.dataUrl;
  if(typeof item.imagePath==='string'){try{const u=new URL(item.imagePath,location.href);if(u.origin===location.origin&&['http:','https:','file:'].includes(u.protocol))return u.href;}catch{}}
  return '';
}
function day17ImageDialog(item,src){
  let dialog=document.getElementById('day17-memory-preview');
  if(!dialog){
    dialog=document.createElement('dialog');dialog.id='day17-memory-preview';
    dialog.style.cssText='width:min(90vw,520px);max-height:88vh;overflow:auto;box-sizing:border-box;border:2px solid #c8a17d;border-radius:16px;padding:16px;background:#fff7e9;color:#433228;text-align:center;';
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    document.body.append(dialog);
  }
  dialog.replaceChildren();
  const h=document.createElement('h3');h.textContent=item.title;dialog.append(h);
  const im=document.createElement('img');im.src=src;im.alt=item.title;im.style.cssText='display:block;width:100%;height:auto;max-height:57vh;object-fit:contain;border-radius:8px;margin:0 auto 12px;';dialog.append(im);
  if(item.description){const p=document.createElement('p');p.textContent=item.description;dialog.append(p);}
  const dl=document.createElement('a');dl.href=src;dl.download=(item.id||'day17-memory').replace(/[^a-z0-9_-]/gi,'-')+'.png';dl.textContent='Save image';dl.style.cssText='display:inline-block;padding:10px;color:inherit;';dialog.append(dl);
  const close=document.createElement('button');close.type='button';close.textContent='Close';close.style.cssText='min-height:44px;padding:8px 16px;cursor:pointer;';close.onclick=()=>dialog.close();dialog.append(close);
  if(typeof dialog.showModal==='function'){if(!dialog.open)dialog.showModal();}else{dialog.setAttribute('open','');close.onclick=()=>dialog.removeAttribute('open');}
}
function renderDay17(target,wasOpen=false){
  if(typeof target==='string')target=document.querySelector(target);if(!target)return;
  const records=getDay17Treasures(),sketches=getDay17Sketches(),items=records.concat(sketches.map(x=>({...x,title:(x.source||'Drawing')+' — by Jagriti',icon:'🎨'})));
  if(!items.length)return;
  const previous=target.querySelector('[data-day17-album]');if(previous){wasOpen=previous.open;previous.remove();}
  const details=document.createElement('details');details.dataset.day17Album='';details.open=wasOpen;details.style.cssText='margin-top:14px;padding:10px 0;border-top:1px dashed currentColor;';
  const summary=document.createElement('summary');summary.textContent='🧸 Day 17 — Drawings & Treasures ('+items.length+')';summary.style.cssText='cursor:pointer;font-weight:700;padding:8px 0;';details.append(summary);
  const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-top:8px;';details.append(grid);
  for(const item of items){
    const card=document.createElement('div');card.className='memory-tile';card.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:0;overflow-wrap:anywhere;text-align:center;padding:8px;';
    const src=safeImage(item);
    if(src){
      const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','View '+item.title);b.style.cssText='width:100%;border:0;padding:0;background:none;cursor:zoom-in;';
      const im=document.createElement('img');im.src=src;im.alt=item.title;im.loading='lazy';im.style.cssText='display:block;width:100%;height:90px;object-fit:contain;border-radius:5px;background:#fff7e9;';
      im.addEventListener('error',()=>{im.remove();b.textContent=item.icon||'🎁';b.style.fontSize='28px';b.disabled=true;});b.append(im);b.onclick=()=>day17ImageDialog(item,src);card.append(b);
    }else{const icon=document.createElement('span');icon.textContent=item.icon||'🎁';icon.style.fontSize='29px';card.append(icon);}
    const label=document.createElement('span');label.textContent=item.title||'Keepsake';card.append(label);
    if(item.description){const desc=document.createElement('small');desc.textContent=item.description;card.append(desc);}
    grid.append(card);
  }
  target.append(details);
}
function render(target){if(typeof target==='string')target=document.querySelector(target);if(!target)return;const wasOpen=Boolean(target.querySelector('[data-day17-album]')?.open);target.replaceChildren();target.classList.add('memory-box');const p=getProgress();const heading=document.createElement('h2');heading.textContent='🎁 Memory Box';target.append(heading);const status=document.createElement('p');status.textContent=`${p.collectibles}/${p.total} keepsakes · ${p.diary}/${p.total} diary notes · ${p.eggs} discoveries`;target.append(status);const grid=document.createElement('div');grid.className='memory-grid';const items=getCollectibles();for(let d=c.firstDay;d<=c.lastDay;d++){const item=items.find(x=>x.day===d);const tile=document.createElement('div');tile.className='memory-tile';tile.textContent=item?`${item.icon} ${item.title}`:'🔒 Day '+d;grid.append(tile);}target.append(grid);const diary=document.createElement('details');const summary=document.createElement('summary');summary.textContent='💌 Secret diary';diary.append(summary);for(const n of getDiaryNotes()){const line=document.createElement('p');line.textContent=`Day ${n.day}: ${n.note}`;diary.append(line);}if(!p.diary){const line=document.createElement('p');line.textContent='No notes discovered yet.';diary.append(line);}target.append(diary);renderDay17(target,wasOpen);}
const api={saveCollectible,saveDiary,saveDiaryNote:saveDiary,saveEgg,getCollectibles,getDiaryNotes,getEggs,isCollected,getProgress,showMemoryCollected:notify,render,getDay17Treasures,getDay17Sketches,renderDay17};window.MemoryBox=Object.freeze(api);Object.assign(window,api);
window.addEventListener('storage',e=>{if(e.key===c.storageKey||e.key===DAY17_KEYS.treasures||e.key===DAY17_KEYS.sketches||e.key==='bday18_day17_phase1_v1')window.dispatchEvent(new Event('memorychange'));});
})();
