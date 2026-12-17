async function extractDraft(f){
 if(!f||f.size>8000000)throw Error('Choose a document under 8 MB.')
 let t=''
 if(/\.txt$/i.test(f.name))t=await f.text()
 else if(/\.docx$/i.test(f.name))t=(await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()})).value
 else if(/\.pdf$/i.test(f.name)){
 const pdf=await import('./studio-lib/pdf.mjs')
 pdf.GlobalWorkerOptions.workerSrc='./studio-lib/pdf.worker.mjs'
 const doc=await pdf.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise
 try{if(doc.numPages>60)throw Error('Choose up to 60 pages.')
 for(let i=1;i<=doc.numPages;i++){
 const page=(await (await doc.getPage(i)).getTextContent()).items.map(x=>x.str).join(' ')
 if(!page.trim())throw Error('Page '+i+' has no readable text. Paste the document text instead.')
 t+=page+'\n'
 }}finally{await doc.destroy()}
 }else throw Error('Choose PDF, DOCX or TXT.')
 if(!t.trim())throw Error('No readable text found.')
 return t
}
async function coachAPI(b,token){
 const res=await fetch(PORTAL_CONFIG.SUPABASE_URL+'/functions/v1/research-coach',{method:'POST',headers:{'Content-Type':'application/json',apikey:PORTAL_CONFIG.SUPABASE_ANON_KEY,...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(b),signal:AbortSignal.timeout(50000)})
 if(res.status===502&&(await res.clone().json()).provider===402){document.getElementById('cloud')?.removeAttribute('checked');for(const id of ['cloud','reviewAI']){const item=document.getElementById(id);if(item){item.checked=false;item.disabled=true}}const label=document.getElementById('cloudlabel');if(label)label.textContent='Gemini billing unavailable. Lecture search remains active.';throw Error('Gemini billing unavailable.')}
 if(!res.ok)throw Error(res.status===429?'Daily limit reached.':'Service unavailable or access denied.')
 return res.json()
}
