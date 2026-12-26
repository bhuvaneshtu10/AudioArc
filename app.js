(() => {
const q = id => document.getElementById(id)
const day = back => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString('en-CA') }
const QUOTES = ['One speech a day turns nerves into habit.','Your voice grows each time you use it.','Speak before you feel ready. Ready comes later.','Small talks today, big stages tomorrow.','A shaky start still counts as a start.','Clarity is a muscle. Train it today.','Do not break the chain. Two minutes is enough.']
const goAuth = () => window.goAuth ? window.goAuth() : location.replace('/auth.html')
let user
const stats = () => Object.assign({streak:0,longest:0,last:'',total:0,fields:{},topics:[]}, user?.user_metadata?.stats)
const current = s => s.last === day(0) || s.last === day(1) ? s.streak : 0
const add = (parent, tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; parent.append(e); return e }

function popup(build) {
  const d = document.createElement('dialog'); d.className = 'glass pop'; build(d); document.body.append(d)
  d.addEventListener('close', () => d.remove()); d.showModal(); return d
}
function askName() {
  if (q('newname')) return
  const d = popup(d => {
    add(d,'h2','Choose a username')
    const i = add(d,'input',''); i.id = 'newname'; i.maxLength = 30; i.value = user.email.split('@')[0]
    const err = add(d,'p','At least 3 characters.')
    add(d,'button','Save','primary').onclick = async () => {
      const username = i.value.trim()
      if (username.length < 3) return
      const {error} = await supabaseClient.auth.updateUser({data:{username}})
      if (error) return err.textContent = error.message
      user.user_metadata.username = username; render(); d.close()
    }
  })
  d.addEventListener('cancel', e => e.preventDefault())
}
function render() {
  const s = stats(), name = user.user_metadata.username || user.email.split('@')[0]
  if (q('account')) {
    q('account').textContent = 'Welcome, ' + name
    q('quote').textContent = QUOTES[Math.floor(Date.now() / 864e5) % QUOTES.length]
    q('streak').textContent = `🔥 ${current(s)}-day streak · ` + (s.last === day(0) ? 'done for today' : 'practise today to keep it going')
  }
  const p = q('profile'); if (!p) return
  p.innerHTML = ''
  add(p,'h2',name)
  add(p,'p',[user.email, user.created_at && 'joined ' + new Date(user.created_at).toLocaleDateString()].filter(Boolean).join(' · '))
  const tiles = add(p,'div','','tiles')
  ;[['Current streak',current(s)],['Longest streak',s.longest],['Speeches',s.total]].forEach(([label,n]) => { const t = add(tiles,'div','','glass'); add(t,'b',n); add(t,'span',label) })
  add(p,'h3','Fields you speak about most')
  const fields = Object.entries(s.fields).sort((a,b) => b[1] - a[1])
  if (!fields.length) add(p,'p','Finish a speech to see your fields here.')
  fields.forEach(([f,n]) => { add(p,'div',`${f} · ${n}`); add(add(p,'div','','bar'),'span','').style.width = n / fields[0][1] * 100 + '%' })
  add(p,'h3','Recent topics')
  const ul = add(p,'ul','')
  s.topics.forEach(t => add(ul,'li',t))
  if (!s.topics.length) add(p,'p','No topics yet.')
}
function celebrate(n) {
  const o = add(document.body,'div','','party')
  add(o,'div','🔥','flame'); add(o,'h2',`${n}-day streak!`); add(o,'p','Come back tomorrow to keep it alive.')
  for (let i = 0; i < 40; i++) { const c = add(o,'i',''); c.style.cssText = `left:${Math.random()*100}%;background:hsl(${Math.random()*360} 85% 60%);animation-delay:${Math.random()}s` }
  o.onclick = () => o.remove(); setTimeout(() => o.remove(), 4500)
}
// Counts a speech of at least 10 seconds
window.record = async (topic, field, total, left) => {
  if (!user || total - left < Math.min(total, 10000) - 300) return
  const s = stats(), first = s.last !== day(0)
  if (first) { s.streak = current(s) + 1; s.last = day(0) }
  s.longest = Math.max(s.longest, s.streak); s.total++
  s.fields = {...s.fields, [field]: (s.fields[field] || 0) + 1}
  s.topics = [topic, ...s.topics.filter(t => t !== topic)].slice(0, 10)
  user.user_metadata.stats = s; render()
  if (first) celebrate(s.streak)
  const {error} = await supabaseClient.auth.updateUser({data:{stats:s}})
  if (error) popup(d => { add(d,'p','Your streak could not be saved: ' + error.message); add(d,'button','OK').onclick = () => d.close() })
}
q('contact').onclick = () => popup(d => {
  add(d,'h2','Contact')
  for (const [label,url] of [['GitHub','https://github.com/bhuvaneshtu10'],['Instagram','https://instagram.com/artistic_btu']]) { const a = add(add(d,'p',''),'a',label); a.href = url; a.target = '_blank'; a.rel = 'noopener' }
  add(d,'button','Close').onclick = () => d.close()
})
if (typeof supabaseClient === 'undefined' || !supabaseClient) return goAuth()
q('logout').onclick = async () => { await supabaseClient.auth.signOut({scope:'local'}) }
supabaseClient.auth.onAuthStateChange((event, session) => {
  if (!session) return goAuth()
  user = session.user; user.user_metadata ||= {}
  document.querySelector('main').hidden = false
  render()
  if (!user.user_metadata.username) askName()
  if (location.hash === '#settings' && q('gear').onclick) { history.replaceState(null,'',location.pathname); q('gear').click() }
})
})()
