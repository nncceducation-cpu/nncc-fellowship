const Teaching = (() => {
 // Each row pairs a course lesson with a fictional transfer exercise.
 const medicine = [
 'A classifier memorizes every practice image. A second copy of the same image in the test set makes recognition look like generalization.|How would you split repeated images?|Keep all images from one subject together and test on unseen subjects.',
 'Try “Summarize this fictional memo” and then “Write three bullets for new staff. Quote each deadline and flag missing owners.” The second version makes errors easier to see.|What if the memo has no deadline?|Require “not stated” rather than a guess.',
 'One assistant writes elegantly but invents a reference. Another sounds plain and cites the correct paragraph. A single overall score can hide that trade-off.|Which feature needs a pass or fail check?|Factual support. Score style separately.',
 'A polished diagram with reversed labels teaches the wrong relationship more convincingly. Start with a sketch and compare each label to an approved source.|What would you put in alt text?|The relationship the learner should understand, including orientation if relevant.',
 'A poster says “80% improved.” That could mean 4 of 5 or 400 of 500. The percentages match, but the precision differs.|What should sit beside the percentage?|The numerator, denominator, group and time point.',
 'Mute a training clip. If the caption says “increase” while the slide says “decrease,” a learner can leave with the opposite message.|How would you check it?|Compare captions, narration and the visual at the same timestamp.',
 'A notebook says two studies agree. One measured confidence and the other measured exam scores. The word “improvement” concealed two different outcomes.|What should your comparison table include?|Outcome definition, timing and a supporting passage for each source.',
 'If a question asks for the “best tool” without a task, two options might work. Specify a constraint, such as retrieving a passage from an approved document.|How do you test a distractor?|Explain why it fails that specific constraint.',
 'A learner predicts that a citation proves a claim. Ask them to highlight the supporting sentence before showing an explanation.|Why wait for a prediction?|It reveals the assumption that feedback needs to address.',
 'A CV draft turns “helped recruit participants” into “led recruitment.” The edit changed responsibility, not just style.|How would you verify the wording?|Check the documented role and use a verb that matches it.',
 'A portfolio link works for its owner because the owner is signed in. An external reviewer sees a permission request.|What is the simplest check?|Open the link signed out and inspect exactly what a visitor can see.',
 'A search for “trainee AND resident” requires both words. A paper using only “resident” disappears.|How would you combine it with simulation?|Use (trainee OR resident) AND simulation, adapting syntax to the database.',
 'A search returns 100 records. Twelve duplicates leave 88. Excluding 30 at screening leaves 58 records to pursue.|Does that mean 58 studies?|No. Several reports may describe one study, and eligibility still needs checking.',
 '“Increase participation” has no finish line. “By June, raise completion from 60 to 75 of 100 enrolled trainees” gives you a measurable goal.|What if the roster changes?|Define who is eligible and recalculate the denominator at each measurement.',
 'Imagine coaching leads to more practice, then higher scores. Practice lies on that pathway. Prior experience might influence both coaching uptake and scores.|Why avoid adjusting for everything?|Adjusting for practice can remove part of the total coaching effect you want to estimate.',
 'Five waits are 4, 5, 5, 6 and 80 minutes. The mean is 20 and the median is 5. Both are correct, but they answer different questions.|Which helps plan total workload?|The mean reflects the long wait. The median describes the middle observation.',
 'Of 100 records, 80 report the outcome and 12 report an event. Dividing by 100 silently treats the unknown outcomes as non-events.|What can you report directly?|12 of 80 observed outcomes, or 15%, with 20 missing.',
 'A model ranks everyone correctly but consistently predicts probabilities that are too high. Ranking can be excellent while the probabilities are poorly calibrated.|How would you check calibration?|Compare predicted and observed frequencies in groups with similar predictions.',
 '“Scores rose by five points” is an observation. “Extra practice may explain the increase” is an interpretation.|Where do those sentences go?|Results first, then Discussion. Check whether the design supports causal language.',
 'An AI editor changes “associated with” to “caused.” Polished language has quietly changed the scientific claim.|What would you keep for review?|The original text, suggested change, final wording and record of assistance.',
 'A teaching app receives an empty score. Treating it as zero turns missing information into a failing grade.|What test would expose this?|Submit a blank, a valid zero and an out-of-range value. Expect three different responses.',
 'A slide looks correct but the narration reads an abbreviation as a word. Review the exported file without looking at the slides.|What if the term is hard to pronounce?|Spell it out in the narration script and verify the captions separately.',
 'A chatbot drafts an invitation. An agent with email access could send it. The same prompt now has consequences outside the draft.|Where should it stop?|After preparing the draft and recipient list, before sending.',
 'A report contains a calculated value even though the necessary inputs are missing. A plausible number can survive a casual review.|How would you audit it?|Trace each input to its source and reproduce the calculation. Flag missing inputs.',
 'Two screening agents agree on 99 of 100 papers. The one disagreement concerns the only eligible trial.|Why is agreement alone inadequate?|Check missed eligible records against independent decisions.',
 'A slide generator changes a table heading from “per 1,000” to “percent” and preserves the number.|What should you compare?|Match the number, unit, denominator and time period to the original table.',
 '“We could ask Sam” becomes “Sam will deliver Friday.” The assistant converted a suggestion into a commitment.|How should the minutes read?|Proposed action, owner and deadline unconfirmed.'
 ]
 const research = {
 '0.1':'Start with “handover feels slow.” Count handovers exceeding ten minutes during one week. You now have a question someone else can repeat.|What remains undefined?|Agree on the start and end of a handover.',
 '0.2':'A survey finds that tired trainees drink more coffee. Coffee might affect sleep, or tired people might reach for coffee.|What is missing?|The order of events. A snapshot measures prevalence but cannot establish direction.',
 '0.3':'Removing a name still leaves a rare role, exact date and small location. Someone familiar with the setting may recognize the person.|What can you use for practice?|Invent an example with no link to an individual.',
 '0.4':'A trial protocol describes what you plan to do. The final report explains what actually happened, including deviations.|Which checklist fits each stage?|SPIRIT for the randomized trial protocol and CONSORT for the results.',
 '0.5':medicine[15],
 '0.6':'A reviewer asks for clearer eligibility rules. “Fixed” forces them to search again.|What makes the reply useful?|Quote the revised criterion and identify its section and page.',
 '1.1':medicine[22],'1.2':medicine[23],'1.3':medicine[6],
 '2.1':'A broad search returns a persuasive summary dominated by one organization. Ask for independent sources and evidence that challenges the conclusion.|How do you detect recycled evidence?|Trace each summary to its original study before counting it.',
 '2.2':'A paper reports better confidence after training. Your draft says performance improved. The paper exists, yet the citation fails.|What would repair the claim?|Name the measured outcome and locate the exact result.',
 '3.1':'A study needs 80 completed responses. With an expected 80% response rate, invite 80 divided by 0.8, or 100 people.|Why not simply add 20%?|96 invitations yield about 77 responses on average. This adjusts recruitment only, after justifying the required sample.',
 '3.2':'A scale gives 65, 65 and 66 for a known weight of 60. The readings agree with each other while missing the target.|What does repetition tell you?|Consistency supports reliability. Accuracy needs comparison with the target.',
 '4.1':'Two studies estimate a gain of three points. Their intervals are 2 to 4 and −3 to 9. The second leaves room for harm and benefit.|Which estimate is more precise?|The first. The narrower interval still needs interpretation against a meaningful difference.',
 '4.2':'One duration is 120 while most are around 2. The outlier may be minutes entered in a column of hours.|Should you convert it immediately?|Check the source first. Document any confirmed unit correction.',
 '4.3':'A graph compares 12 events in 100 observations with 15 in 300. A count plot makes the second group look worse.|What would a rate plot show?|12% versus 5%. Label both denominators and check whether the groups are comparable.',
 '5.1':'To understand why learners leave a course, interviewing only graduates misses the people closest to the question.|Who else would you invite?|Seek varied experiences among those who left early, including people with different reasons for leaving.',
 '5.2':'“I had no time” and “my shift changed” might both relate to scheduling. A third person had time but lacked access.|What does that third account add?|It tests the boundary of the scheduling theme and may suggest a separate access barrier.',
 '6.1':'An audit finds 60 of 100 reports arrive on time. A team then tests a reminder weekly to improve the process.|What distinguishes the second step?|The team changes a process and studies what happens over time.',
 '6.2':'A reminder speeds discharge letters but increases overtime. Looking only at speed would miss the cost.|What would you track alongside turnaround time?|Staff overtime as a balancing measure, alongside whether the reminder was used.',
 '6.3':'Reports doubled from 5 to 10 while visits rose from 100 to 300. The rate fell from 5% to about 3.3%.|Does that prove improvement?|No. Check reporting practices, definitions and who was seen.',
 '7.1':'Choosing the most favorable follow-up after reading results can bias a review.|What should you decide in advance?|Specify the time window and how to select among multiple measurements.',
 '7.2':'A reviewer tests an agent on 20 records before screening 2,000. It misses two eligible papers with unusual terminology.|How should the team respond?|Investigate the missed terms and reassess performance on independent records before expanding use.',
 '7.3':'Two studies report “success.” One means attending a course and the other means passing an exam. A pooled percentage would blur the distinction.|What can be combined?|Group comparable outcomes and explain the others separately.',
 '8.1':'A search for “simulation” misses studies indexed as “scenario training.” An empty result can reflect vocabulary.|How do you test the gap?|Check whether a known paper appears and inspect its indexing terms.',
 '8.2':'A promising question requires follow-up data nobody collected. A narrower question uses a documented outcome and informs a decision.|Which FINER criterion changed?|Feasibility. Confirm that the narrower question is still relevant.',
 '9.1':medicine[11],'10.1':medicine[12],
 '11.1':'One trial reports results for everyone randomized and again for completers. Extracting whichever looks clearer can change the effect.|What goes in your extraction sheet?|Analysis population, losses, time point and exact table location.',
 '11.2':'A positive score means improvement on one scale and deterioration on another. Pooling without checking direction could cancel real effects.|What should you do first?|Verify scoring rules and harmonize direction with a documented transformation where justified.',
 '12.1':'Three papers describe two trials. Calling them three independent studies exaggerates the evidence.|How do you report them?|Link the reports to their trials and distinguish reports from studies throughout.',
 '13.1':medicine[18],
 '13.2':'A summary lists events in the order they were documented. That may differ from when they occurred.|How do you build a reliable timeline?|Distinguish event dates from entry dates and mark unresolved timing explicitly.',
 '14.1':'A journal publishes your topic but accepts only invited reviews. Topic similarity alone misses a submission restriction.|What do you check next?|The article categories and author instructions for unsolicited submissions.',
 '14.2':'Your abstract reports 120 participants, but Table 1 includes 112. Both might be correct if eight lacked baseline data.|What resolves the discrepancy?|Trace the flow and label the denominator for each analysis.',
 '14.3':medicine[19],
 '15.1':'A team used AI for language editing and also for coding interviews. A statement about spelling alone leaves out a methodological step.|What should a reader be able to reconstruct?|Which tasks used AI and how people verified each output.',
 '15.2':'Changing every verb leaves the original author’s idea intact. A low similarity score does not supply attribution.|What would you check?|Read the original passage, summarize its meaning independently and cite it.'
 }
 const sources={
 trial:['SPIRIT–CONSORT','https://www.consort-spirit.org/','Use SPIRIT 2025 for randomized trial protocols and CONSORT 2025 for reporting results. Check relevant extensions.'],
 review:['PRISMA','https://www.prisma-statement.org/prisma-2020','PRISMA 2020 provides reporting checklists and flow diagrams. Choose the diagram for a new or updated review.'],
 methods:['Cochrane Handbook','https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current','For intervention reviews, consult the Handbook for methods including study selection, bias assessment and synthesis.'],
 ai:['ICMJE','https://www.icmje.org/recommendations/browse/artificial-intelligence/ai-use-by-authors.html','ICMJE asks authors to disclose AI assistance at submission. Authors remain responsible for accuracy and attribution. Check the journal’s own policy.'],
 notebook:['Google Help','https://support.google.com/notebooklm/answer/16179559?hl=en','Open the citation to inspect its source context. Save the response as a note to retain clickable citations.'],
 deep:['OpenAI Help','https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt','ChatGPT deep research provides source links for verification. Trace important claims to the original publication.']
 }
 const links={'0.4':'trial','1.3':'notebook','2.1':'deep','3.1':'trial','7.1':'methods','7.2':'methods','7.3':'methods','9.1':'methods','10.1':'review','11.1':'methods','11.2':'methods','12.1':'review','13.1':'trial','14.2':'ai','15.1':'ai','15.2':'ai',m6:'notebook',m12:'review',m19:'ai',m25:'ai'}
 function card(key,latest=false,q=''){
  const variation=[
   ['m14',/sample size|power/i,research['3.1']],
   ['3.2',/data entry|prevent data/i,'A form accepts both 2 hours and 120 minutes as bare numbers. The values look different despite representing the same duration.|How could you prevent this?|Require one unit, label the field and test realistic boundary values.'],
   ['3.1',/protocol for inconsistencies/i,'A protocol promises six-month results, but its form stops at discharge.|What would you change?|Add the follow-up assessment and define who collects it, or revise the objective before starting.'],
   ['m11',/miss/i,research['8.1']],
   ['m19',/authorship|detector/i,'A detector flags a human-written draft. The score alone cannot reconstruct the writing process.|What evidence could help?|Review dated drafts, notes, revisions and disclosures.'],
   ['15.1',/detector/i,'Two tools return conflicting scores for the same paragraph. Neither observed its creation.|What can you examine instead?|Review version history and ask how claims were sourced and revised.'],
   ['9.1',/miss/i,research['8.1']],
   ['10.1',/disagree/i,'Two reviewers use different age limits for the same study. A majority vote would leave the underlying ambiguity in place.|How do you resolve it?|Check the protocol, document the interpretation and recheck earlier affected decisions.'],
   ['11.1',/bias/i,'A trial loses more participants in one arm. The missing outcomes may relate to response.|What do you inspect?|Compare reasons and timing of losses by group, then assess how missing outcomes could affect the estimate.']
  ].find(([k,re])=>key===k&&re.test(q))

  const exercise=variation?.[2]||(key.startsWith('m')?medicine[Number(key.slice(1))]:research[key])
  if(!exercise)return ''
  const [example,question,answer]=exercise.split('|'),source=sources[links[key]]
  return '<div style="margin:10px 0;padding:12px 14px;border-left:3px solid #22867d;background:#f4faf9;color:#18394a;line-height:1.55;font-size:.94em;white-space:normal"><strong>Worked example · for practice</strong><div>'+example+'</div><details style="margin:9px 0"><summary style="cursor:pointer;color:#12665f;font-weight:600">Try it · '+question+'</summary><div style="margin:6px 0">'+answer+'</div></details>'+(source?'<div style="border-top:1px solid #cee4e0;padding-top:8px"><strong>Beyond the lecture</strong> · '+source[2]+' <a style="text-decoration:underline;color:#145e66" target="_blank" rel="noopener noreferrer" href="'+source[1]+'">'+source[0]+' ↗</a><br><small>Source checked 17 Dec 2026 · No live search</small></div>':latest?'<small>No verified update is available here. This example illustrates the course material.</small>':'')+'</div>'
 }

 const updates=/\b(latest|recent|current|updates?|updated|newest|new|today|changes?|changed|202[5-9])\b/i
 const follow=/^(?:can you |please )?(?:why|why is that|how so|simpler|explain(?: that| more)?|go deeper|tell me more|(?:give me |show me )?(?:a |an |another )?(?:worked )?example|what changed|any updates?|what.s new|continue|repeat)[?.! ]*$/i
 const focus=[
 ['10.1',/prisma/,'PRISMA makes your review traceable. Think of the flow diagram as a reconciliation of search records, retrieved reports and included studies. The checklist addresses the rest of the report, including methods and limitations.'],
 ['7.2',/(?:ai|agent).*systematic review|systematic review.*(?:ai|agent)/,'Start with a pilot set independently screened by people. Ask the agent to flag the exact eligibility criterion behind each decision. Inspect missed studies and disagreements before using the workflow more broadly. Keep final decisions with the reviewers.'],
 ['7.3',/systematic review.*meta.analysis|meta.analysis.*systematic review/,'A systematic review is the method for identifying and assessing evidence. Meta-analysis is one way to combine comparable numerical results. You can complete the first without doing the second.'],
 ['3.1',/sample size|statistical power/,'Start with the primary outcome. Estimating a proportion requires a target precision. Comparing groups requires a meaningful difference, expected variability or baseline rate, power and significance level. Account for the design and anticipated losses separately.'],
 ['1.3',/notebooklm|notebook lm/,'Ask for a comparison with a quotation from each selected source. Open the cited passages and check what was measured. If one paper never assessed the outcome, mark that cell as missing instead of inferring agreement.'],
 ['m14',/sample size|statistical power/,'Choose the primary outcome and smallest difference worth detecting. Smaller differences are harder to distinguish from noise, so they usually require larger samples. Check assumptions about variation, power and design before accepting a calculation.'],
 ['m6',/notebooklm|notebook lm/,'Ask for a short comparison table with one supporting quotation per source. Follow each citation back to its paragraph. If a source never measured the outcome, label that gap explicitly.'],

 ['3.2',/cronbach|internal consistency/,'Cronbach’s alpha summarizes how consistently items move together. Repeating almost the same item can raise alpha without covering the concept well. Check what each item contributes before dropping one just to raise the score.'],
 ['3.2',/content validity|\bcvi\b/,'Content validity asks whether the items cover the intended concept. If four of five experts rate an item relevant, its item-level CVI is 4 ÷ 5 = 0.80. Review disagreements and missing domains before deciding to retain it.'],
 ['3.2',/reliability|validity/,'Reliability asks whether a measurement is consistent. Validity asks whether the interpretation fits what you intended to measure. A consistently wrong reading can be very repeatable.'],
 ['4.1',/p[ -]?value/,'A p-value asks how unusual a result at least this extreme would be under the null model and its assumptions. It does not give the probability that the null hypothesis is true. Look at the estimate and interval to judge the size of the effect.'],
 ['11.2',/heterogeneity|i²|\bi2\b/,'Heterogeneity means the studies differ. I² estimates the share of observed variation in effect estimates attributed to between-study heterogeneity rather than sampling error. It is not the percentage of studies that disagree. Look at populations, methods, effect sizes and uncertainty before deciding to pool.'],
 ['6.2',/\bpdsa\b/,'Plan a small change and predict its effect. Do the test on one shift. Study the result against your prediction. Act by adapting, adopting or abandoning the change. The prediction makes this a learning cycle.'],
 ['0.4',/consort|spirit/i,'For a randomized trial, first ask whether you are describing the plan or reporting what happened. The protocol and the results need different checklists.'],
 ['m17',/auc|roc|calibrat/,'AUC measures how well scores rank cases relative to non-cases. Calibration asks whether predicted probabilities agree with observed frequencies. Among 100 examples assigned a 20% probability, look for roughly 20 events, allowing for sampling variation.'],
 ['m14',/mediator|confound|causal diagram|\bdag\b/,'Draw arrows before selecting variables. A confounder can influence both exposure and outcome. A mediator carries part of the effect from one to the other. Whether to adjust depends on the effect you want to estimate.'],
 ['m0',/overfit|data leakage/,'Overfitting means learning quirks of the training examples. Leakage means information available during evaluation would be unavailable in real use. Both can make performance look better than it is.'],
 ['m7',/distractor|multiple choice|mcq/,'Start with one decision you want the learner to make. Write the best answer first, then give each distractor a plausible misconception. If two choices work, add the missing constraint to the question.']
 ]
 function targeted(q,keys){
  if(/answer key|graded|do my assignment|my patient|diagnose me/i.test(q))return
  const hit=focus.find(([key,re])=>keys.includes(key)&&re.test(q.toLowerCase()))
  if(hit)return {key:hit[0],text:hit[2]}
 }
 function words(q){
  return [...new Set((q.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>2&&!/^(the|and|for|why|how|what|where|when|which|this|that|those|does|are|use|you|can|could|would|should|will|did|was|has|any|more|there|with|from|about|into|have|explain|give|example|tell|please|difference|between|compare|course|lecture|module|help|understand|latest|recent|current|update|updates|updated|new|changed|today|202[0-9])$/.test(w)).map(w=>w.replace(/s$/,'')))]
 }
 function match(q,items){
  const terms=words(q)
  const ranks=items.map(([key,title,body])=>{
   const head=words(title),full=words(body)
   return {key,score:terms.reduce((n,w)=>n+(head.includes(w)?4:full.includes(w)?1:0),0)}
  }).sort((a,b)=>b.score-a.score)
  if(ranks[0]?.score>=Math.min(2,terms.length)&&terms.length)return ranks[0].key
 }
 function extension(key){
  const item=key.startsWith('m')?medicine[+key.slice(1)]:research[key]
  const [scenario,challenge,solution]=item.split('|')
  return scenario+' '+challenge+' '+solution
 }
 return {card,medicine,research,sources,links,updates,follow,targeted,match,words,extension}

})()
