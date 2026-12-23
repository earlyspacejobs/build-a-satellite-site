const root = document.querySelector('#careers')
const search = document.querySelector('#query')
const escapeText = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const families = new Map()
for (const e of episodes) {
  const family = roleMap[e.role][0]
  if (family.startsWith('=')) continue
  if (!families.has(family)) families.set(family, [])
  families.get(family).push(e)
}
function episodeList(items) {
  return items.map(e=>`<a class="episode-line" href="index.html?episode=${e.id}">
    <img loading="lazy" src="stills/${e.id}.jpg" alt="">
    <span><small>S${e.s} · EP ${e.id} · ${e.role}</small><strong>${e.title}</strong></span></a>`).join('')
}
function card(j) {
  const count=episodes.filter(e=>jobsFor(e).includes(j)).length
  return `<a class="tile career" href="#${j.id}">
    <span class="thumb"><img src="stills/${j.still}.jpg" loading="lazy" alt="">
    <span class="tag">${careerSource(j)?'Play video':'Coming soon'}</span><span class="duration">${j.duration||j.id}</span></span>
    <span class="details"><strong>${j.title}</strong><span class="synopsis">${j.batch?j.story:j.summary}</span>
    <small>${j.batch?'Batch '+j.batch:j.posts.length+' example jobs'} · ${count} related ${count===1?'episode':'episodes'}</small></span></a>`
}
function directory(missing) {
  const query=search.value.toLowerCase().trim()
  const batch=query.match(/^batch\s+([1-4])$/)
  const words = query.split(/\s+/)
  const matches = s => words.every(w=>s.toLowerCase().includes(w))
  const results = careers.filter(j=>batch?j.batch===Number(batch[1]):matches([j.id,j.title,j.story,j.batch?'batch '+j.batch:'',j.summary,j.skills,j.study,...j.posts.flatMap(p=>p.slice(0,2))].join(' ')))
  const specialties = [...families].sort((a,b)=>b[1].length-a[1].length).filter(([name,items])=>batch?specialtyByName.get(name.toLowerCase()).batch===Number(batch[1]):matches(name+' '+specialtyByName.get(name.toLowerCase()).id+' '+specialtyByName.get(name.toLowerCase()).story+' '+items.map(e=>e.role+' '+e.title+' '+e.id).join(' ')))
  const intro = missing ? 'Expand a specialty to explore its career profile, job titles and satellite episodes.' : 'Meet the people who build satellites. Explore a workday, the skills you’ll use and internship or entry-level postings from Space Job Finder.'
  root.innerHTML = `<div class="eyebrow">Build a Satellite</div><h1>Space jobs</h1><p class="intro">${intro}</p>
    <div class="switcher"><a class="${missing?'':'chosen'}" href="#profiles">Career profiles · ${careers.length}</a>
    <a class="${missing?'chosen':''}" href="#specialties">Specialties · ${families.size}</a></div>
    <div aria-live="polite" class="note">${missing?specialties.length+' specialties · '+new Set(specialties.flatMap(x=>x[1].map(e=>e.role))).size+' spotlight titles':results.length+' profiles · '+results.reduce((a,j)=>a+j.posts.length,0)+' example jobs'}</div>
    ${missing?specialties.map(([name,items])=>`<details class="specialty"><summary>${name} <small>${items.length} ${items.length===1?'episode':'episodes'}</small></summary>
    <div class="pills"><a href="#${specialtyByName.get(name.toLowerCase()).id}">View career profile · ${specialtyByName.get(name.toLowerCase()).id}</a><a href="spacepedia.html?career=${specialtyByName.get(name.toLowerCase()).id}">Explore terms →</a></div>
    <p>${[...new Set(items.map(e=>e.role))].join(' · ')}</p><div class="episode-list">${episodeList(items)}</div></details>`).join(''):'<div class="career-grid">'+results.map(card).join('')+'</div>'}
    ${(missing?specialties:results).length?'':'<p>No matches. <button id="reset">Clear search</button></p>'}`
  const reset = document.querySelector('#reset')
  if (reset) reset.onclick=()=>{search.value='';directory(missing);search.focus()}
}
function profile(j) {
  const id=careerSource(j)
  const related=episodes.filter(e=>jobsFor(e).includes(j))
  const poster=`<img src="stills/${j.still}.jpg" alt="">`
  const media=id?`<iframe title="${j.title}" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; web-share" src="https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0"></iframe>`:poster+'<span>Video coming soon</span>'
  root.innerHTML=`<a href="#profiles" class="eyebrow">All space jobs</a><h1>${j.title}</h1>
    <div class="job-feature"><div><div id="player">${media}</div>
    <div class="story"><span>${j.duration||j.id+' · Batch '+j.batch} · ${j.story}</span></div></div>
    <div class="profile"><h2>What you’ll do</h2><p>${j.summary}</p>
    <h3>Education paths</h3><p>${j.study}</p><h3>Skills to practice</h3><p>${j.skills}</p>
    <div class="row">${id?`<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Watch on YouTube</a>`:`<a href="index.html?setup=${j.id}">Add YouTube link</a>`}</div></div></div>
    ${typeof spaceInline==='function'?spaceInline(j.id):''}
    ${j.transcript?`<details><summary>Read the career video transcript</summary><p>${escapeText(j.transcript)}</p></details>`:''}
    ${j.posts.length?`<h2>Example jobs</h2><p class="note">Space Job Finder · December 13, 2026. Check the employer’s page for availability and qualifications.</p>
    <div class="openings">${j.posts.map(([company,t,url])=>`<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer"><small>${escapeText(company)}</small><strong>${escapeText(t)}</strong></a>`).join('')}</div>`:''}
    <h2>Related jobs</h2><div class="pills">${j.related.map(n=>`<a href="#${careers[n-1].id}">${careers[n-1].title}</a>`).join('')}</div>
    <h2>Related satellite episodes · ${related.length}</h2><div class="episode-list">${episodeList(related.slice(0,6))}</div>
    ${related.length>6?`<details><summary>Show ${related.length-6} more episodes</summary><div class="episode-list">${episodeList(related.slice(6))}</div></details>`:''}`
}
function route() {
  const key=location.hash.slice(1)
  const job=careers.find(j=>j.id===key)
  document.title=(job?.title||'Jobs')+' · Build a Satellite'
  search.placeholder=key==='specialties'?'Search specialties and roles':'Search jobs, skills or employers'
  search.setAttribute('aria-label',search.placeholder)
  if(job)profile(job)
  else directory(key==='specialties')
  window.scrollTo(0,0)
}
search.oninput=()=>{
  if(careers.some(j=>'#'+j.id===location.hash))history.replaceState(null,'','#profiles')
  route()
}
addEventListener('hashchange',()=>{search.value='';route()})
route()

