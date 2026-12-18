const researchQuestions = [
[
['0.2','Which design fits a prevalence question?','Use a cross-sectional sample to estimate how common a condition is at a specified time. Define the population and denominator first. A snapshot alone cannot tell you which event came first.'],
['0.3','What should I check before sharing a dataset with AI?','Check ethics approval, consent, institutional policy and the tool’s authorization for that data. For practice, use fictional records. Removing names alone can leave people identifiable.'],
['0.4','Which reporting checklist fits my study?','Start with the design. Check STROBE for observational studies, CONSORT for randomized trials and PRISMA for systematic reviews. Read the checklist before collecting data to catch missing fields early.'],
['0.5','When might the mean be misleading?','A few unusually long admissions can pull the mean above the typical stay. Plot the distribution and report the median and interquartile range when describing a skewed sample.'],
['0.1','How do I turn a clinical observation into a research question?','Name the population, specify the exposure or intervention and define a measurable outcome. Replace “Are delays common?” with “What proportion of discharges on this ward occurred after noon last month?”'],
['0.6','How should I respond to peer reviewers?','List each comment, explain the action you took and point to the revised passage. If you disagree, give the evidence and explain your decision respectfully.']
],
[
['1.1','What can an agent do beyond answering a question?','An agent can use permitted tools to complete steps such as sorting files and drafting a summary. Specify which files it may read, what it may produce and when it must stop for review.'],
['1.2','Where should I put human checkpoints in a workflow?','Review the plan before execution, check a small sample before scaling up and require approval before changing original files or sharing results.'],
['1.3','How do I check a notebook answer against its sources?','Open the cited passage. Compare its population, methods and results with the claim. If the passage only discusses a hypothesis, the claim still needs evidence.']
],
[
['2.1','What should a deep research brief include?','Define the question, population, dates, eligible sources and exclusions. Ask for a table linking each claim to a source and a separate list of unresolved questions.'],
['2.2','How do I catch a real citation used for the wrong claim?','Open the paper and locate the relevant result. Compare the population, outcome, direction and numerical estimate with the sentence you plan to cite.'],
['2.2','How do I turn a stack of papers into a narrative review?','Group studies by the question they answer. Compare designs and findings within each group, then explain where the evidence agrees, conflicts or remains incomplete.']
],
[
['3.1','What should I decide before calculating sample size?','Specify the primary outcome, design, planned analysis and target precision or effect. For a power calculation, justify the expected variability or event rate, significance level and power.'],
['3.1','How can I check an AI-generated protocol for inconsistencies?','Trace the primary objective through eligibility, data collection and analysis. If the outcome is measured at six months, verify that the follow-up plan captures it at six months.'],
['3.2','How can I prevent data entry errors?','Define each field, unit, allowed range and missing-value code in a data dictionary. Pilot a few records and check that two people interpret the fields consistently.']
],
[
['4.1','What does a confidence interval add to a p-value?','It shows the range of effect sizes compatible with the data under the model at the chosen confidence level. Compare that range with a meaningful effect threshold.'],
['4.2','Should I delete an outlier flagged by AI?','Check the original record, units and entry history. Correct verified errors, document decisions and examine how valid extreme observations influence the result.'],
['4.3','How can I audit an AI-generated graph?','Recalculate one plotted value from the source data. Check the denominator, exclusions, axis limits, units and uncertainty labels before interpreting the pattern.']
],
[
['5.1','How do I choose participants for qualitative interviews?','Start with whose experience can answer the question. Use purposive sampling to include relevant perspectives and document which voices may be missing.'],
['5.2','How do codes become themes?','Code short passages, compare codes across interviews and group related meanings. Write one sentence describing the pattern and test it against contradictory accounts.'],
['5.2','How do I catch invented interview quotes?','Trace every quotation to the authorized transcript and check surrounding context. Keep a source locator and remove any quotation you cannot verify.']
],
[
['6.1','Is my project an audit or quality improvement?','An audit compares current performance with a standard. Quality improvement tests changes to a process over time. A project can include both. Check local oversight requirements.'],
['6.2','How would I test a change to reduce discharge delays?','Plan a morning checklist on one shift. Try it, compare discharge times with your prediction and ask staff what slowed them down. Adapt the checklist before the next cycle.'],
['6.3','What could make a dashboard trend misleading?','Check for changes in definitions, reporting completeness and denominators. A rising incident count might reflect improved reporting, so inspect the underlying process before drawing conclusions.']
],
[
['7.3','Does every systematic review need a meta-analysis?','No. First compare populations, interventions, outcomes and designs. If a pooled estimate would be misleading, use a structured synthesis and explain the differences.'],
['7.1','What should I specify before starting a review?','Write down the question, eligibility rules, search plan, screening process, outcomes and synthesis strategy. Record subsequent changes with reasons.'],
['7.2','Which review tasks can I delegate to an agent?','Try organizing records and drafting extraction tables. Validate a sample against the papers and retain human review of eligibility, bias judgments and conclusions.']
],
[
['8.1','How can I tell whether a research gap is real?','Search synonyms and multiple databases, check recent reviews and protocols, then follow citations. Describe precisely which population, comparison or outcome remains unresolved.'],
['8.2','How do I choose between two review questions?','Compare feasibility, interest, novelty, ethics and relevance using FINER. Run a small search for both and document which decision the answer could change.'],
['8.2','How do I narrow an overly broad question?','Specify the population, intervention, comparator and outcome. Pilot the criteria on a few abstracts and refine ambiguous terms before formal screening.']
],
[
['9.1','When should I use AND versus OR?','Use OR for synonyms within a concept and AND between concepts. For example, (newborn OR neonate) AND ultrasound. Check the syntax in each database.'],
['9.1','Why did my search miss a paper I expected?','Find its indexed terms and title words. Test each search block separately, then inspect date, language and design filters to identify the exclusion.'],
['9.1','What makes a search reproducible?','Save each database and platform, exact query, limits, search date and result count. Also record supplementary searches and how duplicates were handled.']
],
[
['10.1','What if the abstract lacks key eligibility details?','Keep the record for full-text assessment when eligibility remains uncertain. Document the unresolved criterion so reviewers know what to check.'],
['10.1','How should two reviewers resolve disagreements?','Compare independent decisions against the written criteria. Discuss the specific discrepancy, involve an adjudicator if needed and record the final rationale.'],
['10.1','How do I reconcile the PRISMA counts?','Track records, reports and studies separately. Reconcile duplicates, screened records, unavailable reports and full-text exclusions. Several reports may describe one study.']
],
[
['11.1','What should I verify in an extraction table?','Check study identity, group sizes, outcome definitions, time points, units and effect estimates against the paper. Record page or table locations for independent checking.'],
['11.1','How do I justify a risk-of-bias judgment?','Choose a tool appropriate to the design. For each domain, link the judgment to evidence from the paper and explain how the issue could affect the result.'],
['11.2','What should I check before pooling inconsistent results?','Compare populations, methods, effect direction, units and time points. Check extraction errors first. A random-effects model cannot make incompatible outcomes comparable.']
],
[
['12.1','How should I structure the review results?','Start with study selection, then describe included studies and risk of bias. Present findings by outcome, including uncertainty and any limitations on pooling.'],
['12.1','How can I spot errors in an AI-written abstract?','Cross-check study counts, participant totals, effect direction and confidence intervals against the final tables and flow diagram. Remove conclusions stronger than the evidence.'],
['12.1','What belongs in the discussion of a systematic review?','Summarize the main findings, relate them to prior evidence and address limitations of both the studies and the review process. Explain what remains uncertain.']
],
[
['13.1','Where do results end and interpretation begin?','Report observed estimates and uncertainty in Results. Use Discussion to explore explanations, alternative interpretations and implications.'],
['13.2','What should I check before drafting a case report?','Confirm consent and local requirements. Build a verified timeline, remove identifying details and check the reporting checklist. Keep confidential summaries out of unapproved tools.'],
['13.1','How do I prevent AI from inventing manuscript details?','Provide verified tables and methods, require a source for each number and ask for missing facts to be flagged. Compare the draft line by line with the source material.']
],
[
['14.1','How do I judge journal fit?','Check scope, recent articles, accepted study types, audience, indexing and fees. Compare your abstract with several recent papers in the journal.'],
['14.2','What should I audit before submission?','Reconcile the abstract, text, tables and figures. Check author approvals, disclosures, reporting checklists, references and journal requirements.'],
['14.3','How can I improve a paragraph without changing its meaning?','Ask for one edit at a time. For example, shorten this paragraph while preserving every estimate, qualifier and citation. Compare the versions before accepting changes.']
],
[
['15.1','What should I disclose about AI assistance?','Check the applicable journal and institutional policies. Document the tool, task, material affected and how the authors verified the output.'],
['15.1','Can an AI detector prove who wrote a paper?','A score alone cannot establish authorship. Keep drafts, version history and records of assistance so the writing process can be reviewed.'],
['15.2','Does paraphrasing remove the need for a citation?','No. Cite the original source of the idea, verify that the paraphrase preserves its meaning and clearly mark direct quotations.']
]]
document.addEventListener('DOMContentLoaded',()=>{
 const box=document.createElement('section')
 box.style.cssText='margin:12px 0;min-width:0'
 box.innerHTML='<strong>High-yield questions</strong><select aria-label="Question module" style="display:block;max-width:100%;margin:8px 0;padding:6px"></select><div style="display:grid;gap:6px"></div>'
 el('instant').before(box)
 const select=box.querySelector('select'),buttons=box.querySelector('div')
 db.mods.forEach((title,i)=>{
  if(db.lessons.some(v=>parseInt(v.id)===i))select.add(new Option(title,i))
 })
 select.hidden=select.length===1
 if(select.hidden)select.style.display='none'
 function refresh(){
  buttons.replaceChildren()
  for(const [id,q] of researchQuestions[select.value]){
   const button=document.createElement('button')
   button.type='button'
   button.className='study'
   button.style.cssText='text-align:left;white-space:normal;line-height:1.4'
   button.textContent=q
   button.onclick=()=>{
    if(waiting||cloudBusy)return
    state.contextVideoId=id
    submitChatPrompt(q)
   }
   buttons.append(button)
  }
 }
 select.onchange=refresh
 refresh()
})
