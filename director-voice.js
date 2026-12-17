// Public teaching clips only. The voice reference stays off the site.
function directorReview(course) {
  const moduleId = new URLSearchParams(location.search).get('module')
  const valid = course === 'medicine' ? /^(?:[0-9]|10)$/ : /^(?:[0-9]|1[0-5])$/
  const scoped = valid.test(moduleId)
  const index = (course === 'medicine' ? (scoped ? 2 : 0) : (scoped ? 13 : 1)) + (scoped ? Number(moduleId) : 0)
  const scripts = [
  "Welcome to Practical AI in Medicine! Let's try a real teaching challenge. How would you check an answer before sharing it with a colleague?",
  "When you read a research paper, what do you look for first? Let's start with the question, then check whether the methods really answer it.",
  "A model does well on its training cases. Would you trust it on cases it's never seen? Let's look at why that difference matters.",
  "Try the same prompt with two different assistants. Which one follows your instructions more closely, and how would you verify its sources?",
  "Imagine you're making a teaching poster. Before you share it, how would you check the illustration and make sure everyone can understand it?",
  "Let's build a study companion. Pick one teaching point. Can you trace its answer back to the exact passage in your source?",
  "Take one line from your academic C V. Can you make it clearer without overstating your role?",
  "Here's a quick challenge. If a colleague repeated your literature search tomorrow, what would they need to reproduce it?",
  "Think of a research idea you care about. How would you turn it into a measurable objective with a realistic deadline?",
  "Before you interpret a percentage, check the denominator. Were any observations missing, and would that change your conclusion?",
  "Let's look at your manuscript. Which claims can you support with evidence, and how will you describe the help you received from A I?",
  "Let's test your teaching app. What happens when someone leaves a required field blank?",
  "Before you delegate a task to an agent, decide where it should stop. Which step needs your approval?",
  "Think about a question from your own work. Who would you study, and what outcome would you measure?",
  "Let's give your assistant a clear task. What should it produce, and what must you check yourself?",
  "A search result looks convincing. Can you open the original paper and find the exact evidence behind the claim?",
  "Imagine your dataset is ready. What does each row represent, and how did you define the outcome?",
  "Let's pause before choosing a statistical test. What kind of data do you have, and are your observations independent?",
  "Read one short interview excerpt. What code would you give it, and which words support your choice?",
  "Think of a small change you could test this week. How would you know it helped without causing another problem?",
  "A systematic review starts with a plan. What evidence would you include, and when would pooling results make sense?",
  "What's missing from the existing research? Let's turn that gap into a focused review question.",
  "Think of two ways to describe the same concept. How would you combine those terms without missing relevant papers?",
  "Two reviewers disagree about a paper. Which eligibility criterion would you check first?",
  "Before combining results, compare the studies. Did they measure the same outcome in a similar way?",
  "Can a reader trace your main conclusion back to the results? Let's follow one claim through your review.",
  "Start with one finding. How would you describe what you observed separately from what you think it means?",
  "Who needs to read your paper? Let's compare that audience with the journal's scope before you submit.",
  "Think about how you used artificial intelligence. What did the tool do, and what did you independently verify?"
]
  return {
    text: scripts[index],
    url: 'director-audio/' + course + (scoped ? '-' + moduleId : '') + '.mp3'
  }
}
