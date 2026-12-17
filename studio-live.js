const landmarks={'6.2':['09:14','Turning numbers into an aim'],'6.1':['06:28','Model for Improvement'],'6.3':['21:27','Hospital dashboard'],'0.4':['03:11','Reporting guidelines'],'2.2':['06:17','Citation errors'],'3.1':['09:16','Choosing a sample size formula'],'13.1':['06:25','Manuscript demonstration'],'13.2':['04:40','Case report illustration']}
const baseRef=reference,baseSubmit=submitChatPrompt,baseCase=practiceCase
reference=function(id){baseRef(id);if(landmarks[id])el('reading').querySelector('h2').insertAdjacentHTML('afterend','<p class="study">Video '+id+' · '+landmarks[id].join(' — ')+'</p>')}
let memory={},mic,active=false,cloudBusy=false
const keyName='studio-learning-v2'
function remember(){
 try{if(el('keep').checked)localStorage.setItem(keyName,JSON.stringify({...memory,person:state.persona,level:state.level}));else localStorage.removeItem(keyName)}catch{el('report').textContent='Storage unavailable.'}
}
function adapt(good,id){
 memory.last=id;memory.streak=good?(memory.streak||0)+1:0
 if(!good||memory.streak>=2)el(good?'level-experienced':'level-beginner').click()
 el('report').textContent=good?(memory.streak>=2?'Ready for trade-offs. Experienced level selected.':'Try applying the idea to a different population.'):'Let’s revisit '+id+' using simpler examples.'
 remember()
}
practiceCase=function(i,p){baseCase(i,p);if(p!=null)adapt(p===panels[i][3],panels[i][5])}
function endTalk(msg='Voice off'){
 active=false;mic?.abort();window.speechSynthesis?.cancel();el('talk').textContent='Start voice';el('report').textContent=msg
}
function listen(){
 if(!active)return
 let heard=false
 mic=new (window.SpeechRecognition||window.webkitSpeechRecognition)();mic.lang='en-US'
 mic.onerror=()=>endTalk('Microphone unavailable or no speech detected. You can type below.')
 mic.onend=()=>{if(!heard&&active)endTalk('Paused. Tap Start voice to resume.')}
 mic.onresult=event=>{heard=true;if(active)submitChatPrompt(event.results[0][0].transcript)}
 el('report').textContent='Listening…';try{mic.start()}catch{endTalk()}
}
function say(text,who,again){
 const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang)).sort((a,b)=>Number(/Natural|Neural|Premium/i.test(b.name))-Number(/Natural|Neural|Premium/i.test(a.name)))
 const u=new SpeechSynthesisUtterance(text),i=['sharon','urvish','khorshid'].indexOf(who)
 if(v.length)u.voice=v[i%v.length]
 u.rate=[.92,1,.88][i];u.pitch=[1.08,1,.93][i];u.onend=()=>{if(again&&active)listen()};u.onerror=()=>{if(again)endTalk()};speechSynthesis.speak(u)
}
submitChatPrompt=async function(q){
 if(waiting||cloudBusy||!q.trim())return
 const who=state.persona,g=gen,old=state.chatMessages.length
 let used=false
 if(el('cloud').checked&&!isAssignmentAnswerRequest(q.toLowerCase())&&!/graded|assignment|answer key/i.test(q)){
 cloudBusy=true;el('report').textContent='Thinking…'
 try{
 const rows=matchNotes(q).slice(0,10),ids=[...new Set(rows.map(x=>x.v.id))].slice(0,2)
 if(!ids.length&&memory.last)ids.push(memory.last)
 const sources=ids.map(id=>[id,db.lessons.find(l=>l.id===id)?.body.slice(0,4800)])
 const {answer}=await coachAPI({kind:'chat',person:who,level:state.level,question:q.slice(0,2000),history:learning.slice(-2),sources})
 if(gen!==g)return
 if(!answer)throw Error()
 state.chatMessages.push({role:'user',text:q},{role:'assistant',persona:who,text:answer,mode:'Gemini · Check against course notes',ids})
 learning.push({id:ids[0],text:q,answer});el('chat-input').value='';renderChatMessages();el('chat-form').scrollIntoView({block:'center'});used=true;el('report').textContent='Gemini'
 }catch{el('report').textContent='Gemini unavailable. Using course notes.'}finally{cloudBusy=false}}
 if(!used)await baseSubmit(q)
 if(state.chatMessages.length<=old)return
 const last=state.chatMessages.at(-1)
 if(last.ids?.length)memory.last=last.ids[0]
 remember();if(active){el('report').textContent='Speaking…';say(last.text,who,true)}
}
document.addEventListener('DOMContentLoaded',()=>{
 el('instant').insertAdjacentHTML('afterend','<div><button class="study" id="talk">Start voice</button><button class="study" id="simplify">I’m stuck</button><button class="study" id="ready">I understand</button></div><div id="report" role="status"></div><label><input style="width:auto" id="keep" type="checkbox"> Remember my last lecture, tutor and level on this device</label><br><label><input style="width:auto" type="checkbox" disabled id="cloud"> <span id="cloudlabel">Checking Gemini availability…</span></label><p class="text-xs">Voice may use browser speech services. Gemini receives questions, recent turns and lecture excerpts when enabled. Avoid personal data.</p>')
 try{let x=JSON.parse(localStorage.getItem(keyName));if(x&&db.lessons.some(l=>l.id===x.last)){
 memory=x;el('keep').checked=true;if(['sharon','urvish','khorshid'].includes(x.person))setPersona(x.person,false)
 el(x.level==='experienced'?'level-experienced':'level-beginner').click()
 el('resume').textContent='Resume '+x.last;el('resume').onclick=()=>reference(x.last)
 }}catch{}
 el('keep').onchange=()=>{memory.last??='0.1';remember()}
 el('simplify').onclick=()=>{adapt(false,memory.last||'0.1');submitChatPrompt('Explain '+memory.last+' more simply with another example')}
 el('ready').onclick=()=>adapt(true,memory.last||'0.1')
 el('talk').onclick=()=>{if(active)return endTalk();if(!(window.SpeechRecognition||window.webkitSpeechRecognition)||!window.speechSynthesis)return endTalk('Voice requires a speech-enabled browser.');active=true;el('talk').textContent='Stop voice';listen()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)endTalk()})
 el('clear-chat-btn').addEventListener('click',()=>endTalk())
 el('draft-textarea').insertAdjacentHTML('beforebegin','<label>Import a draft (PDF, DOCX or TXT, ≤8 MB)<input type="file" id="filedraft" accept=".txt,.pdf,.docx"></label><p id="filemsg" role=status></p>')
 el('filedraft').onchange=async event=>{try{const value=await extractDraft(event.target.files[0]);el('draft-textarea').value=value;el('draft-textarea').dispatchEvent(new Event('input'));el('filemsg').textContent='Text imported locally. Check it and remove identifiers before sharing.'}catch{el('filemsg').textContent='Cannot import. Use a text PDF, DOCX or TXT under 8 MB, or paste text.'}}
 el('draft-textarea').insertAdjacentHTML('afterend','<button class="study" disabled id="reviewAI">Send anonymized draft to Gemini for coaching</button><div style="white-space:pre-wrap" id="feedbackAI" role=status></div>')
 el('reviewAI').onclick=async()=>{
 const work=el('draft-textarea').value
 if(!work.trim()||work.length>20000){el('feedbackAI').textContent='Use 1–20,000 characters.';return}
 el('reviewAI').disabled=true;el('feedbackAI').textContent='Reviewing…'
 try{el('feedbackAI').textContent=(await coachAPI({kind:'draft',work,criteria:db.checks[el('draft-module-select').selectedIndex],person:state.persona})).answer}catch{el('feedbackAI').textContent='Gemini unavailable. Use the local checklist.'}finally{el('reviewAI').disabled=el('cloud').disabled}}
 coachAPI({kind:'health'}).then(x=>{if(!x.ready)throw Error();el('reviewAI').disabled=false;el('cloud').disabled=false;el('cloudlabel').textContent='Use Gemini for this conversation'}).catch(()=>el('cloudlabel').textContent='Gemini offline · Lecture search available')
})
