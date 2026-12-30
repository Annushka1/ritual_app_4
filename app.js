const uid=()=>Math.random().toString(36).slice(2,9);
const ex=(name,sets,reps,weight,emoji='🏋️',opts={})=>({id:uid(),name,sets,reps,weight:String(weight).includes('|')?String(weight):`${weight}|0`,emoji,...opts,dual:true});
const slot=(label,items,extra=false)=>({id:uid(),label,items,selected:0,extra});
function starterProgram(){
 const d1=[
  slot('Приседания', [ex('Присед в Смите','3','8–10','30','🏋️'),ex('Присед со штангой','3','8–10','40','🏋️'),ex('Присед в гакк-тренажёре','3','8–10','0','🏋️')]),
  slot('Жим ногами',[ex('Жим ногами','3','10–12','45','🦵')]),
  slot('Вертикальная тяга',[ex('Гравитрон','3','8–12','23','🧗'),ex('Верхний блок','3','10–12','0','🧗')]),
  slot('Горизонтальная тяга',[ex('Горизонтальная тяга Matrix','3','12','18|5','🚣',{dual:true})]),
  slot('Разгибание ног',[ex('Разгибание ног','3','10–15','18','🦵')],true),
  slot('Подъёмы на носки',[ex('Подъёмы на носки','3','15–20','10','🦶')],true),
  slot('Пуловер',[ex('Пуловер в кроссовере','3','15','0','💪')],true)
 ];
 const d2=[
  slot('Ягодичный мост',[ex('Ягодичный мост','4','8–12','15','🍑')]),
  slot('Румынская тяга',[ex('Румынская тяга','3–4','10–12','40','🏋️')]),
  slot('Болгарские выпады',[ex('Болгарские выпады','3','10–12 на ногу','8','🦵')]),
  slot('Сгибание ног',[ex('Сгибание ног сидя','3','12–15','9','🦵'),ex('Сгибание ног лёжа','3','12–15','23','🦵')]),
  slot('Разведение ног',[ex('Разведение ног в тренажёре','2–3','15–20','27','🍑')],true),
  slot('Отведение ноги',[ex('Отведение ноги в кроссовере','3','15 на ногу','0','🍑')],true),
  slot('Ягодичная гиперэкстензия',[ex('Ягодичная гиперэкстензия','3','15','10','🍑')],true)
 ];
 const d3=[
  slot('Жим на грудь',[ex('Жим в тренажёре','3–4','10–12','18|5','🏋️',{dual:true}),ex('Жим гантелей','3–4','10–12','9 × 2','🏋️')]),
  slot('Разведение гантелей',[ex('Разведение гантелей в стороны','4','12–15','4','💪')]),
  slot('Сведение рук',[ex('Бабочка / Pec Deck','3','12–15','14|3.4','🦋',{dual:true})]),
  slot('Внутренняя поверхность бедра',[ex('Сведение ног в тренажёре','4','15–20','23|7.5','🦵',{dual:true})]),
  slot('Обратная бабочка',[ex('Обратная бабочка','2','12–15','9|1.1','🦋',{dual:true})],true),
  slot('Жим на плечи',[ex('Жим гантелей сидя','2','10–12','0','💪')],true),
  slot('Пресс',[ex('Планка','2–3','30–45 сек','0','✨'),ex('Скручивания','2–3','15–20','0','✨')],true)
 ];
 const d4=[
  slot('Трицепс на блоке',[ex('Разгибание рук на верхнем блоке','3','12–15','9','💪')]),
  slot('Бицепс',[ex('Сгибание рук с гантелями','3','12–15','5','💪')]),
  slot('Face Pull',[ex('Face Pull','2–3','12–15','6.8','🧵')]),
  slot('Французский жим',[ex('Французский жим с гантелью','2','12','8','💪')]),
  slot('Тяга на спину',[ex('Тяга гантели одной рукой','2','10–12','8','🚣'),ex('Тяга в рычажном тренажёре Hammer','2','10–12','0','🚣')],true),
  slot('Молотки',[ex('Молотки с гантелями','2','12','0','💪')],true),
  slot('Пресс',[ex('Подъём ног на пресс','2','12–15','0','✨'),ex('Скручивания в кроссовере','2','12–15','0','✨')],true),
  slot('Махи в стороны',[ex('Махи гантелями в стороны','2','15','0','💪')],true)
 ];
 return {id:uid(),name:'Первая',version:'1.0',days:[
  {name:'Ноги + спина',icon:'🏋️',slots:d1},
  {name:'Ягодицы + задняя поверхность',icon:'🍑',slots:d2},
  {name:'Грудь + плечи',icon:'⭐',slots:d3},
  {name:'Руки + спина + пресс',icon:'🌙',slots:d4}
 ]};
}
let state=load();let currentDay=null;let openAlts={};let editing=null;
function repairProgramStructure(p){
 if(!p?.days||p.days.length!==4)return;
 const d1=p.days[0],d2=p.days[1],d3=p.days[2],d4=p.days[3];
 p.days[2].name='Грудь + плечи + внутренняя поверхность бедра';
 const tune=(day,re,sets,reps)=>{for(const s of day.slots||[])for(const it of s.items||[])if(re.test(it.name)){it.sets=sets;it.reps=reps;}};
 tune(d1,/присед/, '3','8–10');tune(d1,/жим ногами/,'3','10–12');tune(d1,/гравитрон|верхний блок/,'3','8–12');tune(d1,/горизонтальная тяга/,'3','10–12');tune(d1,/разгибание ног/,'2','12–15');tune(d1,/пуловер/,'2','12–15');tune(d1,/подъём.*носки|подъем.*носки/,'2','15–20');
 tune(d2,/ягодичный мост/,'3','10–12');tune(d2,/румынская тяга/,'3','10–12');tune(d2,/болгарские|обратные выпады/,'3','10 на каждую ногу');tune(d2,/сгибание ног/,'3','12–15');tune(d2,/разведение ног/,'2–3','15–20');tune(d2,/отведение ноги/,'2','12–15');tune(d2,/гиперэкстензия/,'2','12–15');
 tune(d3,/жим в тренажёре|жим гантелей/,'3','10–12');tune(d3,/разведение гантелей в стороны/,'3','12–15');tune(d3,/бабочка|pec deck/,'3','12–15');tune(d3,/сведение ног/,'3','15–20');tune(d3,/обратная бабочка/,'2','12–15');tune(d3,/планка/,'2–3','30–45 сек');tune(d3,/скручивания/,'2–3','15–20');tune(d3,/жим гантелей сидя/,'2','10–12');
 tune(d4,/разгибание рук/,'3','12–15');tune(d4,/сгибание рук/,'3','12–15');tune(d4,/face pull/i,'2–3','12–15');tune(d4,/французский жим/,'2','12');tune(d4,/тяга гантели|рычажном тренажёре/,'2','10–12');tune(d4,/молотки/,'2','12');tune(d4,/подъём ног|подъем ног|скручивания в кроссовере/,'2','12–15');tune(d4,/мах.*стороны/,'2','15');
 for(const s of d2.slots||[])if(/разведени|отведени|гиперэкстенз/i.test(s.label||s.items?.[0]?.name||''))s.extra=true;
 for(const s of d3.slots||[])if(/обратная бабочка|жим на плечи|пресс/i.test(s.label||s.items?.[0]?.name||''))s.extra=true;
 const bulgarian=(d2.slots||[]).find(s=>/болгар/i.test(s.label||s.items?.[0]?.name||''));if(bulgarian&&!bulgarian.items.some(it=>/обратные выпады/i.test(it.name)))bulgarian.items.push(ex('Обратные выпады','3','10 на каждую ногу','0','legs'));
 if(d4?.slots){
  delete d4.core;delete d4.coreRest;delete d4.coreRounds;
  for(const s of d4.slots)if(/тяга на спину|молот|дополнительно|подъём ног|подъем ног|мах/i.test(s.label||s.items?.[0]?.name||''))s.extra=true;
  const split=[];
  for(const s of d4.slots){
   if(s.items?.length>1 && /дополнительно/i.test(s.label||'')){
    for(const it of s.items){split.push({...s,id:uid(),label:it.name,items:[it],selected:0,extra:true});}
   }else split.push(s);
  }
  d4.slots=split;
  let pressSlot=d4.slots.find(s=>s.items?.some(it=>/подъём ног|подъем ног|скручиван/i.test(it.name)));
  if(!pressSlot){pressSlot=slot('Пресс',[ex('Подъём ног на пресс','2','12–15','0','legs')],true);d4.slots.push(pressSlot);}
  if(!pressSlot.items.some(it=>/скручивания в кроссовере/i.test(it.name)))pressSlot.items.push(ex('Скручивания в кроссовере','2','12–15','0','core'));
 }
}
function normalizeWeights(programs){for(const p of programs||[])for(const d of p.days||[])for(const s of d.slots||[])for(const it of s.items||[]){const w=String(it.weight??'0');it.weight=w.includes('|')?w:`${w}|0`;it.dual=true;}}
function load(){try{const x=JSON.parse(localStorage.getItem('ritual-state'));if(x?.programs?.length){if(x.structureVersion!==2){repairProgramStructure(x.programs[x.active||0]);x.structureVersion=2;}for(const p of x.programs){if(p.name==='Моя программа')p.name='Первая';}normalizeWeights(x.programs);normalizeWeights(x.trash||[]);if(x.programs[x.active||0]?.days?.[2])x.programs[x.active||0].days[2].name='Грудь + плечи + внутренняя поверхность бедра';localStorage.setItem('ritual-state',JSON.stringify(x));return x;}}catch(e){}const fresh=starterProgram();normalizeWeights([fresh]);return {programs:[fresh],active:0,trash:[],structureVersion:2};}
function save(){localStorage.setItem('ritual-state',JSON.stringify(state));}
const app=document.getElementById('app');
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){if(currentDay===null)renderHome();else renderDay(currentDay);}
function renderHome(){const p=state.programs[state.active]||state.programs[0];app.innerHTML=`<div class="home-hero" aria-hidden="true"><img class="hero-art" src="assets/ritual-vertical-bg.png" alt=""/><div class="hero-shade"></div></div><div class="program-tabs">${state.programs.map((x,i)=>`<button class="tab ${i===state.active?'active':''}" data-program="${i}">${i===state.active?'✦ ':'☾ '}${esc(x.name)}</button>`).join('')}<button class="tab add" id="plusTab">＋</button></div><div class="home-spacer" aria-hidden="true"></div><div class="section-kicker">Выбери свой ритуал на сегодня</div><div class="days-grid">${p.days.map((d,i)=>`<button class="day-card felt" data-day="${i}"><span class="day-icon" aria-hidden="true"><img src="assets/day-icon-${i+1}.png" alt=""/></span><div class="day-num">День ${i+1}</div><div class="day-title">${esc(d.name)}</div></button>`).join('')}</div><div class="bottom-actions"><button class="soft-btn" id="exportBtn">Экспорт программы TXT</button><button class="soft-btn" id="copyBtn">Копировать программу</button><button class="soft-btn" id="trashBtn">Корзина (${state.trash.length})</button></div>`;
 app.querySelectorAll('[data-program]').forEach(b=>b.onclick=()=>{state.active=+b.dataset.program;save();render();});app.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{currentDay=+b.dataset.day;render();});document.getElementById('plusTab').onclick=()=>document.getElementById('fileInput').click();document.getElementById('exportBtn').onclick=exportProgram;document.getElementById('trashBtn').onclick=showTrash;document.getElementById('copyBtn').onclick=copyProgram;}
function weightMarkup(item,slotId){const [a,b]=(String(item.weight??'0|0').includes('|')?String(item.weight):`${item.weight??0}|0`).split('|');return `<div class="weight-wrap"><button class="weight-chip dual" data-edit="${item.id}" data-slot="${slotId}" aria-label="Изменить два значения веса"><input tabindex="-1" readonly value="${esc(a)}"><span>+</span><input tabindex="-1" readonly value="${esc(b)}"></button><small class="unit">кг</small></div>`;}
function renderDay(dayIndex){const p=state.programs[state.active],d=p.days[dayIndex];if(!d){currentDay=null;renderHome();return;}const main=d.slots.filter(s=>!s.extra),extra=d.slots.filter(s=>s.extra);app.innerHTML=`<div class="screen-head"><button class="back-btn" id="backBtn">‹</button><div><div class="screen-title">День ${dayIndex+1}. ${esc(d.name)}</div><div class="screen-subtitle">Выбирай комфортный вес и береги технику ✦</div></div></div>${main.length?'<div class="exercise-section main-section">✦ Основные упражнения</div>':''}${main.map(s=>slotMarkup(s)).join('')}${extra.length?`<button class="extra-toggle felt" id="extraToggle" aria-expanded="${!!openAlts['extras-'+dayIndex]}">${openAlts['extras-'+dayIndex]?'− Скрыть дополнительные упражнения':'＋ Дополнительные упражнения'} <span>${extra.length}</span></button>${openAlts['extras-'+dayIndex]?`<div class="extra-panel">${extra.map(s=>slotMarkup(s)).join('')}</div>`:''}`:''}${d.core?`<div class="exercise-section">✦ Интервальный комплекс на пресс</div><div class="core-round">${d.core.map(([n,t])=>`<div class="core-row"><span>${esc(n)}</span><b>${esc(t)}</b></div>`).join('')}<div class="hint">${esc(d.coreRest)} · ${esc(d.coreRounds)}</div></div>`:''}<div class="bottom-actions"><button class="soft-btn" id="exportBtn">Экспорт программы TXT</button><button class="soft-btn danger" id="deleteProgramBtn">Удалить программу</button></div>`;
 document.getElementById('backBtn').onclick=()=>{currentDay=null;render();};document.getElementById('extraToggle')?.addEventListener('click',()=>{const key='extras-'+dayIndex;openAlts[key]=!openAlts[key];renderDay(dayIndex);});app.querySelectorAll('[data-alt-toggle]').forEach(b=>b.onclick=()=>{const id=b.dataset.altToggle;openAlts[id]=!openAlts[id];renderDay(dayIndex);});app.querySelectorAll('[data-alt-select]').forEach(b=>b.onclick=()=>{const [sid,idx]=b.dataset.altSelect.split(':');const s=findSlot(sid);if(s){s.selected=+idx;save();}renderDay(dayIndex);});app.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editWeight(b.dataset.slot,b.dataset.edit));document.getElementById('exportBtn').onclick=exportProgram;document.getElementById('deleteProgramBtn').onclick=deleteProgram;}
function feltIcon(name){
 const n=String(name).toLowerCase();
 let kind='dumbbell';
 if(/присед|гакк|жим ногами|сгибан|разгибан|сведени|отведени|подъём ног|подъем ног|выпад|мост|гиперэкстенз/.test(n)) kind='legs';
 if(/гравитрон|верхн|горизонтальн|тяга|face pull|пуловер/.test(n)) kind='cable';
 if(/бабоч|pec deck|разведени/.test(n)) kind='butterfly';
 if(/планк|скручив|пресс/.test(n)) kind='core';
 if(/бицепс|молот|трицепс|француз|жим гантел|мах/.test(n)) kind='arms';
 const drawings={
  dumbbell:'<g stroke="#76506f"><path d="M17 31h30"/><rect x="9" y="23" width="8" height="16" rx="3"/><rect x="47" y="23" width="8" height="16" rx="3"/><path d="M13 25v12M51 25v12" stroke="#f8e6e9" stroke-width="2"/></g>',
  legs:'<g stroke="#76506f"><path d="M17 17h30v10H17z"/><path d="M22 28l-5 19h12l6-12 8 12h10L42 27"/><path d="M13 49h40" stroke="#f8e6e9" stroke-width="2"/></g>',
  cable:'<g stroke="#76506f"><path d="M15 49V13h34v36M32 13v13l-8 9M32 26l9 9M20 49h24"/><circle cx="32" cy="26" r="3" fill="#f4d8e8"/><path d="M32 35v10" stroke="#f8e6e9" stroke-width="2"/></g>',
  butterfly:'<g stroke="#76506f"><path d="M32 15v33M32 25C21 12 11 20 17 32c3 7 9 10 15 10M32 25c11-13 21-5 15 7-3 7-9 10-15 10"/><path d="M12 49h40" stroke="#f8e6e9" stroke-width="2"/><circle cx="32" cy="16" r="3" fill="#f4d8e8"/></g>',
  core:'<g stroke="#76506f"><path d="M13 39c8-13 29-19 39-7M15 41l-3 8M50 32l5-1-1 6"/><circle cx="25" cy="26" r="6" fill="#f4d8e8"/><path d="M25 33l-4 9m4-9 9 4"/></g>',
  arms:'<g stroke="#76506f"><path d="M17 46c3-10 4-18 10-22l5 5 5-5c6 4 7 12 10 22"/><path d="M14 48h36M32 18v-7M22 14h20"/><path d="M28 25l4 4 4-4" stroke="#f8e6e9" stroke-width="2"/></g>'
 };
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>
  <linearGradient id="patch-${kind}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f5dce8"/><stop offset="1" stop-color="#b88fb9"/></linearGradient>
  <pattern id="knit-${kind}" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1.5h5M1.5 0v5" stroke="#fff" stroke-opacity=".28" stroke-width=".8"/><path d="M0 4h5" stroke="#684568" stroke-opacity=".1" stroke-width=".7"/></pattern>
 </defs>
 <path d="M9 17Q12 10 20 11L43 9Q54 11 54 20L56 43Q53 54 44 54L18 55Q8 52 9 43Z" fill="#744f70" opacity=".28" transform="translate(1 2)"/>
 <path d="M9 17Q12 10 20 11L43 9Q54 11 54 20L56 43Q53 54 44 54L18 55Q8 52 9 43Z" fill="url(#patch-${kind})" stroke="#fff0e8" stroke-width="1.7"/>
 <path d="M9 17Q12 10 20 11L43 9Q54 11 54 20L56 43Q53 54 44 54L18 55Q8 52 9 43Z" fill="url(#knit-${kind})"/>
 <path d="M13 18Q16 14 21 15L42 13Q50 14 50 21L52 42Q49 50 43 50L19 51Q13 49 13 42Z" fill="none" stroke="#fff9f3" stroke-width="1.5" stroke-dasharray="2.2 2.8"/>
 <g fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${drawings[kind]}</g>
 <path d="M47 8q5-4 8 0" fill="none" stroke="#f3d9e8" stroke-width="2" stroke-linecap="round"/><circle cx="54" cy="8" r="2" fill="#f1c47b"/>
 </svg>`;
}
function slotMarkup(s){const item=s.items[s.selected||0];const isOpen=!!openAlts[s.id];return `<section class="exercise-card"><div class="exercise-top"><div class="exercise-illustration">${feltIcon(item.name)}</div><div class="exercise-main"><div class="exercise-name">${esc(item.name)}</div><div class="exercise-meta">${esc(item.sets)} подхода · ${esc(item.reps)} повторений</div></div>${weightMarkup(item,s.id)}</div>${s.items.length>1?`<button class="alt-toggle" data-alt-toggle="${s.id}">${isOpen?'Скрыть варианты':'＋ Другие варианты'} (${s.items.length-1})</button>${isOpen?`<div class="alt-panel">${s.items.map((it,i)=>`<button class="alt-option ${i===(s.selected||0)?'selected':''}" data-alt-select="${s.id}:${i}">${esc(it.name)} · ${esc(it.weight.replace('|',' / '))} кг</button>`).join('')}</div>`:''}`:''}</section>`;}
function findSlot(id){for(const d of state.programs[state.active].days)for(const s of d.slots)if(s.id===id)return s;return null;}
function findItem(id){for(const d of state.programs[state.active].days)for(const s of d.slots)for(const it of s.items)if(it.id===id)return it;return null;}
function editWeight(slotId,itemId){const it=findItem(itemId);if(!it)return;const vals=String(it.weight??'0|0').split('|');const html=`<div class="modal-backdrop" id="modal"><div class="modal"><h3>Вес — ${esc(it.name)}</h3><p>Два независимых значения. Если второе не нужно, оставь 0.</p><div style="display:flex;gap:8px"><label style="flex:1;font-size:11px;font-weight:900">Вес 1<input id="w1" type="text" inputmode="decimal" value="${esc(vals[0]||'0')}"></label><label style="flex:1;font-size:11px;font-weight:900">Вес 2<input id="w2" type="text" inputmode="decimal" value="${esc(vals[1]||'0')}"></label></div><div class="modal-actions"><button class="cancel" id="cancelEdit">Отмена</button><button id="saveEdit">Сохранить</button></div></div></div>`;document.body.insertAdjacentHTML('beforeend',html);const modal=document.getElementById('modal');document.getElementById('cancelEdit').onclick=()=>modal.remove();document.getElementById('saveEdit').onclick=()=>{it.weight=`${document.getElementById('w1').value.trim()||0}|${document.getElementById('w2').value.trim()||0}`;it.dual=true;it.updatedAt=Date.now();save();modal.remove();render();toast('Вес сохранён ✨');};setTimeout(()=>document.querySelector('#w1')?.focus(),80);}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),1900);}
function exportProgram(){const p=state.programs[state.active];let lines=[`RITUAL|${p.name}|${p.version||'1.0'}`];p.days.forEach((d,i)=>{lines.push(`DAY|${i+1}|${d.name}`);d.slots.forEach(s=>s.items.forEach((it,j)=>lines.push(`EX|${s.id}-${j}|${it.name}|${it.sets}|${it.reps}|${it.weight}|${s.extra?'extra':'main'}|${s.label}|${it.dual?'dual':''}`)));if(d.core){lines.push('CORE|'+JSON.stringify({items:d.core,rest:d.coreRest,rounds:d.coreRounds}));}});const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${p.name.replace(/[^\p{L}\p{N}-]+/gu,'_')}.txt`;a.click();URL.revokeObjectURL(a.href);}
function parseImport(text){const lines=text.split(/\r?\n/).filter(Boolean);if(!lines[0]?.startsWith('RITUAL|'))throw Error('Не найден заголовок RITUAL.');const [,name,version]=lines[0].split('|');const days=[];let d=null,slots=new Map();for(const line of lines.slice(1)){const parts=line.split('|');if(parts[0]==='DAY'){d={name:parts.slice(2).join('|'),icon:'✦',slots:[]};days.push(d);slots=new Map();}else if(parts[0]==='EX'){if(!d)throw Error('Упражнение найдено до первого дня.');const [,id,n,sets,reps,weight,kind,label,dual]=parts;let s=slots.get(id.split('-')[0]);if(!s){s={id:uid(),label:label||n,items:[],selected:0,extra:kind==='extra'};slots.set(id.split('-')[0],s);d.slots.push(s);}s.items.push({id:uid(),name:n,sets,reps,weight:(weight||'0').includes('|')?(weight||'0'):`${weight||'0'}|0`,emoji:'✦',dual:true});}else if(parts[0]==='CORE'&&d){try{const c=JSON.parse(line.slice(5));d.core=c.items;d.coreRest=c.rest;d.coreRounds=c.rounds;}catch(e){}}}if(!days.length)throw Error('В файле нет тренировочных дней.');return{id:uid(),name:name||'Новая программа',version:version||'1.0',days};}
function normName(s){return String(s).toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').trim();}
function allExercises(program){return program.days.flatMap(d=>d.slots.flatMap(s=>s.items.map(it=>({...it,programName:program.name}))));}
function findSuggestedMatches(incoming){const old=state.programs.flatMap(p=>allExercises(p));const fresh=allExercises(incoming);const out=[];for(const n of fresh){const nn=normName(n.name);let best=null,bestScore=0;for(const o of old){const on=normName(o.name);let score=nn===on?1:(nn.includes(on)||on.includes(nn)?0.82:0);if(!score){const a=new Set(nn.split(' ')),b=new Set(on.split(' '));const overlap=[...a].filter(x=>b.has(x)).length/Math.max(1,new Set([...a,...b]).size);if(overlap>=0.58)score=overlap;}if(score>bestScore){bestScore=score;best=o;}}if(best&&bestScore>=0.58)out.push({fresh:n,old:best,score:bestScore,checked:true});}return out;}
function showImportMatches(program){const matches=findSuggestedMatches(program);if(!matches.length){state.programs.push(program);state.active=state.programs.length-1;save();render();toast('Программа импортирована ✨');return;}const rows=matches.map((m,i)=>`<label style="display:flex;gap:8px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #805c7022;font-size:12px"><input type="checkbox" data-match="${i}" checked style="width:auto;margin-top:3px"><span><b>${esc(m.fresh.name)}</b><br><span style="color:#86647f">Похоже на: ${esc(m.old.name)} · сейчас ${esc(m.old.weight.replace('|',' / '))} кг</span></span></label>`).join('');document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="matchModal"><div class="modal"><h3>Проверим совпадения?</h3><p>Отметь упражнения, которые считаешь теми же. Для подтверждённых совпадений последний сохранённый вес перенесётся в новую программу как стартовый ориентир. Остальные веса останутся из TXT.</p><div style="max-height:45vh;overflow:auto">${rows}</div><div class="modal-actions"><button class="cancel" id="cancelImport">Отмена</button><button id="confirmImport">Импортировать</button></div></div></div>`);const modal=document.getElementById('matchModal');document.getElementById('cancelImport').onclick=()=>modal.remove();document.getElementById('confirmImport').onclick=()=>{matches.forEach((m,i)=>{if(modal.querySelector(`[data-match="${i}"]`)?.checked){m.fresh.weight=m.old.weight;m.fresh.updatedAt=Date.now();}});state.programs.push(program);state.active=state.programs.length-1;save();modal.remove();currentDay=null;render();toast('Программа импортирована ✨');};}
document.getElementById('fileInput').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const p=parseImport(await file.text());showImportMatches(p);}catch(err){alert('Не удалось импортировать файл: '+err.message);}e.target.value='';});
document.getElementById('addProgramBtn').onclick=()=>document.getElementById('fileInput').click();
function copyProgram(){const p=JSON.parse(JSON.stringify(state.programs[state.active]));p.id=uid();p.name=p.name+' — копия';p.days.forEach(d=>d.slots.forEach(s=>s.items.forEach(it=>{it.id=uid();})));state.programs.push(p);state.active=state.programs.length-1;save();render();toast('Копия программы создана ✨');}
function deleteProgram(){if(state.programs.length<2){alert('Нельзя удалить последнюю программу.');return;}if(!confirm('Переместить программу в корзину? Её можно будет восстановить.'))return;state.trash.push(state.programs.splice(state.active,1)[0]);state.active=Math.max(0,state.active-1);currentDay=null;save();render();}
function showTrash(){const body=state.trash.length?state.trash.map((p,i)=>`<p><b>${esc(p.name)}</b> <button data-restore="${i}">Восстановить</button> <button data-purge="${i}">Удалить навсегда</button></p>`).join(''):'<p>Корзина пока пуста.</p>';document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="trashModal"><div class="modal"><h3>Корзина</h3>${body}<div class="modal-actions"><button id="closeTrash">Закрыть</button></div></div></div>`);const m=document.getElementById('trashModal');m.querySelector('#closeTrash').onclick=()=>m.remove();m.querySelectorAll('[data-restore]').forEach(b=>b.onclick=()=>{const [p]=state.trash.splice(+b.dataset.restore,1);state.programs.push(p);save();m.remove();render();});m.querySelectorAll('[data-purge]').forEach(b=>b.onclick=()=>{if(confirm('Удалить программу без возможности восстановления?')){state.trash.splice(+b.dataset.purge,1);save();m.remove();render();}});}
function showSettings(){document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="settingsModal"><div class="modal"><h3>RITUAL · настройки</h3><p>Данные хранятся локально в этом браузере. Экспортируй программу в TXT как резервную копию перед очисткой данных браузера или сменой телефона.</p><p>Для установки на главный экран открой приложение по HTTPS и выбери в меню браузера «Установить приложение» или «Добавить на главный экран».</p><div class="modal-actions"><button id="closeSettings">Понятно</button></div></div></div>`);document.getElementById('closeSettings').onclick=()=>document.getElementById('settingsModal').remove();}
document.getElementById('settingsBtn').onclick=showSettings;
render();
