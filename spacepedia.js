const spaceInline = (() => {
  const terms = spaceTerms.map(t => {
    t.slug = t.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
    t.jobs = t.jobs.map(n=>'J'+n.padStart(2,'0'))
    t.refs = [...new Set([...t.ids,...Object.keys(t.hits).map(Number)])].map(i=>episodes[i-1])
    t.specialists = t.ids.map(i=>specialtyByName.get(roleMap[episodes[i-1].role][0].toLowerCase())?.id).filter(Boolean)
    t.jobs = [...new Set([...t.specialists,...t.jobs])]
    t.title = t.name+(t.abbr?' ('+t.abbr+')':'')
    return t
  })
  const inline = id => {
    const job = typeof id==='string'
    const list = job ? terms.filter(t=>t.jobs.includes(id)).sort((a,b)=>Number(b.specialists.includes(id))-Number(a.specialists.includes(id))) :
      terms.filter(t=>t.refs.some(e=>e.id===id)).sort((a,b)=>Number(b.ids.includes(id))-Number(a.ids.includes(id)))
    const url = 'spacepedia.html?'+(job?'career=':'episode=')+id
    return `<section class="sp-inline"><h3>Spacepedia</h3>${list.slice(0,4).map(t=>
      `<details><summary>${t.title}</summary><p>${t.defn}</p><a href="spacepedia.html#${t.slug}">Explore term →</a></details>`).join('')}
      <a href="${url}">View all ${list.length} related term${list.length===1?'':'s'} →</a></section>`
  }
  if (!document.querySelector('#sp')) return inline
  const el = id=>document.getElementById(id)
  const params = new URLSearchParams(location.search)
  const dialog = el('entry')
  const selections = ['topic','season','career','q']
  const options = (id,rows)=>rows.forEach(([value,label])=>el(id).add(new Option(label,value)))
  options('topic',[...new Set(terms.map(t=>t.topic))].sort().map(v=>[v,v]))
  options('season',[...new Set(episodes.map(e=>e.s))].map(s=>[s,'Season '+s]))
  options('career',careers.map(j=>[j.id,j.title]))
  let episode = episodes.find(e=>String(e.id)===params.get('episode'))
  let letter = '', saved = new Set()
  try { saved = new Set(JSON.parse(localStorage.spacepediaSaved||'[]')) } catch {}
  const on = id=>el(id).getAttribute('aria-pressed')==='true'
  const press = (id,v)=>el(id).setAttribute('aria-pressed',String(v))
  const norm = s=>s.toLowerCase().replace(/[^a-z0-9Δδ]+/g,' ').trim()
  terms.sort((a,b)=>a.name.localeCompare(b.name))
  for(const t of terms) {
    t.search = norm([t.title,t.defn,t.topic,t.abbr.replace('&',''),t.refs.map(e=>'WBS '+e.w+' '+e.title).join(' ')].join(' '))
  }
  function render(){
    const q = el('q').value.trim(), query=norm(q).split(' ')
    const rows = terms.filter(t=>
      (!episode||t.refs.includes(episode)) && (!letter||t.name[0]===letter) &&
      (!on('only')||saved.has(t.slug)) && (!on('abbr')||t.abbr) &&
      (!el('topic').value||t.topic===el('topic').value) &&
      (!el('career').value||t.jobs.includes(el('career').value)) &&
      (!el('season').value||t.refs.some(e=>String(e.s)===el('season').value)) &&
      (/^(wbs\s*)?\d+\./i.test(q) ? t.refs.some(e=>e.w.startsWith(q.replace(/^wbs\s*/i,''))) : query.every(w=>t.search.includes(w))))
    if(q) {
      const rank=t=>[norm(t.name),norm(t.abbr)].includes(norm(q))?0:norm(t.title).includes(norm(q))?1:2
      rows.sort((a,b)=>rank(a)-rank(b))
    }
    el('total').textContent=rows.length+' of '+terms.length+' terms'+(episode?' · Episode '+episode.id+' · '+episode.title:'')
    el('directory').innerHTML=rows.map(t=>`<a href="#${t.slug}"><span class="sp-tag">${t.topic}</span><h2>${t.title}</h2><p>${t.defn}</p><b>${saved.has(t.slug)?'★ Saved':'Explore term'} →</b></a>`).join('') ||
      `<p>${on('only')&&!saved.size?'Open a term and select “Save term” to keep it in this browser.':'No matches. Try another search or clear your filters.'}</p>`
    for(const b of el('letters').children)b.setAttribute('aria-pressed',String(letter===b.value))
    const url=new URL(location.href)
    for(const id of selections) {
      if(el(id).value)url.searchParams.set(id,el(id).value)
      else url.searchParams.delete(id)
    }
    if(!episode)url.searchParams.delete('episode')
    history.replaceState(null,'',url)
  }
  for(const id of selections){
    if(params.has(id))el(id).value=params.get(id)
    el(id).oninput=render
  }
  for(const id of ['only','abbr'])el(id).onclick=()=>{press(id,!on(id));render()}
  for(const c of ['',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']){
    const b=document.createElement('button')
    b.textContent=c||'All'
    b.value=c
    b.disabled=!!c&&!terms.some(t=>t.name[0]===c)
    b.onclick=()=>{letter=c;render()}
    el('letters').append(b)
  }
  el('clear').onclick=()=>{
    selections.forEach(id=>el(id).value='')
    press('only',false);press('abbr',false);letter='';episode=null;render()
    el('q').focus()
  }
  function open(){
    const t=terms.find(t=>t.slug===location.hash.slice(1))
    if(!t){dialog.close();return}
    const related=terms.filter(x=>x!==t&&x.topic===t.topic).sort((a,b)=>
      Number(b.ids.some(i=>t.ids.includes(i)))-Number(a.ids.some(i=>t.ids.includes(i)))).slice(0,5)
    const example=t.refs[0]
    el('bodyText').innerHTML=`<div class="sp-tag">${t.topic}</div><h2 id="term-title">${t.title}</h2><p>${t.defn}</p>
      <div class="sp-row"><button id="keep"></button><button id="copy">Copy link</button></div>
      <h3>In the series</h3><p>${example.d}</p>
      <div class="sp-refs">${t.refs.map(e=>{
        const sec=t.hits[e.id], src=sourceFor(e)
        const stamp=sec==null?'':' · Caption '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
        return `<div><a href="index.html?episode=${e.id}"><strong>${e.title} →</strong><small>Season ${e.s} · WBS ${e.w}${stamp}</small></a>${src?`<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${src.id}&amp;t=${src.t+(sec||0)}s">YouTube ↗</a>`:''}</div>`
      }).join('')}</div>
      <h3>Related terms</h3><div class="sp-row">${related.map(x=>`<a href="#${x.slug}">${x.name}</a>`).join('')}</div>
      <h3>Explore careers</h3><div class="sp-row">${t.jobs.map(id=>careers.find(j=>j.id===id)).map(j=>`<a href="jobs.html#${j.id}">${j.title} →</a>`).join('')}</div>`
    const label=()=>el('keep').textContent=saved.has(t.slug)?'★ Saved · Remove':'☆ Save term'
    label()
    el('keep').onclick=()=>{
      saved.has(t.slug)?saved.delete(t.slug):saved.add(t.slug)
      label();render()
      try{localStorage.spacepediaSaved=JSON.stringify([...saved])}catch{el('keep').textContent='Changed for this visit only'}
    }
    el('copy').onclick=async()=>{
      const url=location.href.split(/[?#]/)[0]+'#'+t.slug
      try{await navigator.clipboard.writeText(url);el('copy').textContent='Copied!'}catch{prompt('Copy this link',url)}
    }
    if(!dialog.open)dialog.showModal()
    dialog.querySelector('button').focus()
    dialog.scrollTop=0
  }
  dialog.onclose=()=>history.replaceState(null,'',location.pathname+location.search)
  window.addEventListener('hashchange',open)
  render();open()
  return inline
})()
