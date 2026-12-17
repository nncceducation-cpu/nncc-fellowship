(()=>{
const param=new URLSearchParams(location.search),n=param.get('module')
if(!/^(?:[0-9]|1[0-5])$/.test(n))return
const m=Number(n),title=db.mods[m],belongs=v=>parseInt(v.id)===m
const prompts=['Which design fits a prevalence question?','How do I verify a notebook citation?','How do I audit a reference?','What affects sample size?','When should I report the median?','How do codes become themes?','Explain PDSA','How does a systematic review differ from meta-analysis?','How do I apply FINER?','How do I combine synonyms?','How should I document exclusions?','Explain heterogeneity','What belongs in the introduction?','How should I structure a case report?','How do I assess journal fit?','When should I disclose AI use?']
const filter=(a,p)=>a.splice(0,a.length,...a.filter(p))
filter(db.lessons,belongs);filter(bank,b=>belongs(b.v));filter(cases,c=>belongs({id:c[2]}))
filter(ALL_VIDEOS,belongs);filter(COURSE_MODULES,c=>c.num===m)
filter(SKILLS_VAULT,s=>s.module==='M'+m)
const first=db.lessons[0].id
const oldQuick=renderQuickPrompts
renderQuickPrompts=function(){oldQuick();el('quick-prompts').replaceChildren();for(const q of [prompts[m],...db.lessons.map(x=>'Explain lecture '+x.id)]){let b=document.createElement('button');b.className='study';b.textContent=q;b.onclick=()=>submitChatPrompt(q);el('quick-prompts').append(b)}}
document.addEventListener('DOMContentLoaded',()=>{
const label=param.get('portal')||n
document.title='AI instructor · '+title
el('desk').querySelector('h1').textContent=title
el('desk').firstElementChild.textContent='Module '+label+' · AI instructor'
el('desk').querySelector('details summary').textContent='Review this module’s lecture notes'
el('desk').querySelectorAll('details')[1].remove()
el('instant').querySelector('input').placeholder=prompts[m]
let example=document.createElement('button');example.className='study';example.textContent=prompts[m];example.onclick=()=>submitChatPrompt(prompts[m]);el('instant').after(example)
let sel=el('draft-module-select');sel.value='M'+m;sel.dispatchEvent(new Event('change'));sel.disabled=true
state.contextVideoId=first
el('resume').textContent='Review '+first
el('resume').onclick=()=>reference(first)
el('context-video-label').textContent='Lecture '+first
el('context-video-pill').classList.remove('hidden')
for(const t of document.querySelectorAll('.tab-btn')){
 if(t.dataset.tab==='quiz'||(t.dataset.tab==='skills'&&!SKILLS_VAULT.length))t.style.display='none'
 if(t.dataset.tab==='curriculum')t.textContent='Module lectures'
}
el('desk').nextElementSibling.style.display='none'
el('desk').insertAdjacentHTML('beforeend','<div class="mt-3">'+refs(db.lessons.map(x=>x.id))+'</div>')
renderQuickPrompts()
})
})()
