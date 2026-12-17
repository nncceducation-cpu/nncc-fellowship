const InstructorVoices = (() => {
  const people = {
    khorshid: ['Prof. Khorshid', 1, /\b(Andrew|Liam|Daniel|Guy|David)\b/i, 'What would change your conclusion? Take a moment, then tell me why.'],
    sharon: ['Dr. Sharon', 1.04, /\b(Ryan|Prabhat|Christopher|Alex|Mark)\b/i, 'Let’s take this one step at a time. Start with a simple example.'],
    urvish: ['Dr. Urvish', .96, /\b(Brian|Rishi|Ravi|James|George)\b/i, 'Let’s practise together. First, identify the problem. What would you try next?']
  }
  const synth = window.speechSynthesis
  const key = id => 'nncc-reply-voice-' + id
  const choices = {}
  for (const id in people) {
    try { choices[id] = localStorage.getItem(key(id)) } catch {}
  }
  const identity = v => v.name + ' · ' + v.lang
  const male = /\b(Andrew|Liam|Daniel|Guy|David|Ryan|Prabhat|Christopher|Alex|Mark|Brian|Rishi|Ravi|James|George|Davis|Eric|William|Thomas|Oliver|Arthur|Aaron|Tom|Nathan|Evan|Gordon|Sean|Richard|Lee|Matthew|Reed|Albert|Roger|Bruce|Jamie|Male)\b/i
  function resolve() {
    const list = (synth?.getVoices() || []).filter(v => /^en([-_]|$)/i.test(v.lang))
    const candidates = list.filter(v => male.test(v.name) && !/female|novelty/i.test(v.name))
    const quality = v => /natural|neural|premium|enhanced/i.test(v.name) ? 10 : /google/i.test(v.name) ? 5 : 0
    const speaker = v => v.name.match(male)[0].toLowerCase()
    const used = new Set(), selected = {}, auto = {}
    for (const id in people) {
      const v = candidates.find(v => identity(v) === choices[id])
      if (v) { selected[id] = v; used.add(speaker(v)) }
    }
    for (const id in people) {
      const score = v => quality(v) + (people[id][2].test(v.name) ? 3 : 0) - (used.has(speaker(v)) ? 20 : 0)
      auto[id] = [...candidates].sort((a,b) => score(b)-score(a))[0]
      selected[id] ||= auto[id]
      if (selected[id]) used.add(speaker(selected[id]))
    }
    return { candidates, selected, auto, count: used.size }
  }
  function apply(u,id) {
    const voice = resolve().selected[id]
    if (voice) u.voice = voice
    u.lang = voice?.lang || 'en-US'
    u.pitch = people[id]?.[1] ?? 1
  }
  function bind(root,preview) {
    if (!synth) { root.textContent = 'Browser speech unavailable.'; return }
    function render() {
      const { candidates, auto, count } = resolve()
      root.replaceChildren()
      for (const [id,[name,,,sample]] of Object.entries(people)) {
        const label = document.createElement('label'), select = document.createElement('select')
        label.textContent = name
        select.style.cssText = 'display:block;width:100%;min-width:0;margin:4px 0;padding:6px;border:1px solid #bdd1d6;border-radius:8px'
        select.add(new Option('Auto · ' + (auto[id]?.name || 'Browser default'), ''))
        for (const v of candidates) select.add(new Option(identity(v), identity(v)))
        if (candidates.some(v => identity(v) === choices[id])) select.value = choices[id]
        select.onchange = () => {
          choices[id] = select.value
          try { localStorage.setItem(key(id),select.value) } catch {}
          render()
          root.querySelector('#voice-'+id).focus()
        }
        select.id = 'voice-'+id
        label.append(select)
        const button = document.createElement('button')
        button.type = 'button'
        button.textContent = '▶ Preview ' + name
        button.style.cssText = 'font-size:13px;margin:0 0 12px;padding:5px 9px;border:1px solid #bdd1d6;border-radius:8px'
        button.onclick = () => preview(id,sample)
        root.append(label,button)
      }
      const note = document.createElement('p')
      note.textContent = !count ? 'No male voice recognized. The browser default may vary.' :
        count < 3 ? 'Some instructors share a browser voice.' : 'Browser voices approximate each teaching style.'
      root.append(note)
    }
    render()
    synth.addEventListener?.('voiceschanged',render)
  }
  return {apply,bind}
})()
