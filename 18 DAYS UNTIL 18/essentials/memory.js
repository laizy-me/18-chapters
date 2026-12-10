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
function render(target){if(typeof target==='string')target=document.querySelector(target);if(!target)return;target.replaceChildren();target.classList.add('memory-box');const p=getProgress();const heading=document.createElement('h2');heading.textContent='🎁 Memory Box';target.append(heading);const status=document.createElement('p');status.textContent=`${p.collectibles}/${p.total} keepsakes · ${p.diary}/${p.total} diary notes · ${p.eggs} discoveries`;target.append(status);const grid=document.createElement('div');grid.className='memory-grid';const items=getCollectibles();for(let d=c.firstDay;d<=c.lastDay;d++){const item=items.find(x=>x.day===d);const tile=document.createElement('div');tile.className='memory-tile';tile.textContent=item?`${item.icon} ${item.title}`:'🔒 Day '+d;grid.append(tile);}target.append(grid);const diary=document.createElement('details');const summary=document.createElement('summary');summary.textContent='💌 Secret diary';diary.append(summary);for(const n of getDiaryNotes()){const line=document.createElement('p');line.textContent=`Day ${n.day}: ${n.note}`;diary.append(line);}if(!p.diary){const line=document.createElement('p');line.textContent='No notes discovered yet.';diary.append(line);}target.append(diary);}
const api={saveCollectible,saveDiary,saveDiaryNote:saveDiary,saveEgg,getCollectibles,getDiaryNotes,getEggs,isCollected,getProgress,showMemoryCollected:notify,render};window.MemoryBox=Object.freeze(api);Object.assign(window,api);
window.addEventListener('storage',e=>{if(e.key===c.storageKey)window.dispatchEvent(new Event('memorychange'));});
})();
