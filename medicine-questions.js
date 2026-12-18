const medicineQuestions = [
['How does a model learn from examples?', 'Why test a model on unseen cases?', 'Who might be missing from the training data?'],
['What should I include in a prompt?', 'How can I keep a summary grounded in the source?'],
['How do I compare AI tools fairly?', 'How do I check citations when two tools agree?'],
['What should I check before sharing an AI illustration?'],
['What belongs on a scientific poster?'],
['How do I check a teaching video for accessibility?'],
['What if two NotebookLM sources disagree?'],
['How do I check whether an MCQ has one best answer?'],
['How can a tutor give hints without revealing the answer?'],
['How can I tailor my CV without overstating my role?', 'What if a date is missing from my CV?'],
['How do I check that my portfolio is accessible and private?'],
['How do I turn PICOT into a database search?', 'How can I check whether my search misses key papers?'],
['How do I track exclusions for PRISMA?'],
['How do I turn a vague goal into a measurable objective?'],
['What distinguishes a confounder from a mediator?', 'What assumptions should I record for sample size?'],
['How do I summarize skewed waiting times?'],
['How do I check percentages when records are missing?'],
['Does a high AUC mean predicted risks are accurate?'],
['What belongs in each IMRAD section?'],
['What should I disclose about AI editing?', 'Can an AI detector establish authorship?'],
['How do I specify a teaching app?', 'Which edge cases should I test before sharing an app?'],
['What should I check before sharing AI narration?'],
['When does an agent need human approval?'],
['What if an agent invents missing measurements?'],
['How do I audit an agent’s screening decisions?'],
['What should I verify before publishing AI-generated slides?'],
['How do I separate meeting decisions from proposed actions?']
]
function showMedicineQuestions(){
 const box=$('high-yield'), module=current()[0]
 if(box.dataset.module===module)return
 box.dataset.module=module
 box.replaceChildren()
 scope.forEach((row,index)=>{
  if(row[0]!==module)return
  for(const question of medicineQuestions[rows.indexOf(row)]){
   const button=document.createElement('button')
   button.type='button'
   button.textContent=question
   button.style.cssText='text-align:left;white-space:normal;font-size:.92em;padding:8px 12px;margin:0'
   button.onclick=()=>{
    halt()
    topics.selectedIndex=index
    say(question,true)
    explain()
    showWorked(question)
    $('log').scrollIntoView({block:'nearest'})
   }
   box.append(button)
  }
 })
}
