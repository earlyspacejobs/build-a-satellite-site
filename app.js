const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paths={play:'M5 3L21 12 5 21Z',star:'M12 2l2.8 6.5L22 9l-5.5 4.8L18 21l-6-3.8L6 21l1.5-7.2L2 9l7.2-.5Z',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',save:'M5 3h14v18l-7-5-7 5z',filter:'M3 7h6m4 0h8M3 17h10m4 0h4M9 5h4v4H9zM13 15h4v4h-4z',down:'M6 9l6 6 6-6',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',rows:'M4 6h1m4 0h12M4 12h1m4 0h12M4 18h1m4 0h12',close:'M5 5l14 14M5 19L19 5',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'}
function icon(n,fill=false){return '<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" stroke-width="1.8" fill="'+(fill||['play','star','grid'].includes(n)?'currentColor':'none')+'"><path d="'+paths[n]+'"/></svg>'}
all('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
let page='browse',season=0,mode='grid',saved=new Set(),current,queue
try{saved=new Set(JSON.parse(localStorage.satSaved||'[]'))}catch{}
const input=$('input'),select=$('select'),player=$('#player'),dialog=$('dialog'),match=id=>episodes.find(e=>e.id===id)
function options(){select.innerHTML='<option value="">All subsystems</option>'+[1,2,3,4].filter(s=>!season||s===season).map(s=>'<optgroup label="Season '+s+'">'+groups.map((g,i)=>g.s===s?'<option value="'+i+'">'+g.name+'</option>':'').join('')+'</optgroup>').join('')}
function bookmarks(){all('[data-save]').forEach(b=>{const id=+b.dataset.save,yes=saved.has(id);b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',(yes?'Remove from my list · ':'Add to my list · ')+match(id).title);b.innerHTML=icon('save',yes)+(b.classList.contains('mark')?'':yes?'In my list':'My list')})}
function filtered(){let words=input.value.trim().toLowerCase().replace(/^wbs\s*/,'').split(/\s+/)
return episodes.filter(e=>(page!='list'||saved.has(e.id))&&(!season||e.s===season)&&(select.value===''||e.g==select.value)&&words.every(w=>[e.title,e.w,e.name,e.role,...jobsFor(e).map(j=>j.title),e.id,groups[e.g].name,e.s%2?'satellite bus':'satellite payload',e.s<3?'subsystems level 4':'components level 5','episode '+e.id,'season '+e.s].join(' ').toLowerCase().includes(w)))}
const banners = {4:'power.jpg', 6:'orbit.jpg', 7:'radio.jpg', 56:'hero.png'}
const featured = pickFeature(episodes.filter(e => banners[e.id]), 'bas.episode', e => e.id)
const hero = $('#hero')
const artwork = pickFeature(
  ['art-' + featured.id + '-0.jpg', 'art-' + featured.id + '-1.jpg', banners[featured.id]],
  'bas.art.' + featured.id, file => file
)
hero.style.setProperty('--banner', 'url(' + artwork + ')')
hero.classList.toggle('scene', artwork !== banners[featured.id])
hero.classList.toggle('wide-art', artwork === banners[featured.id] && featured.id !== 56)
$('#hero h1').textContent = featured.title
$('#hero .meta').innerHTML = 'Season ' + featured.s + ' <em></em> Episode ' + featured.id + ' <em></em> 1 min'
$('#hero p').textContent = featured.d
$('#hero [data-play]').dataset.play = featured.id
$('#hero [data-save]').dataset.save = featured.id

function show(){
 $('#hero [data-play]').innerHTML=icon('play')+(sourceFor(featured)?'Play episode':'View episode')
 const data=filtered(),list=page==='list',dl=page==='downloads'
 $('#hero').hidden=page!='browse'||!!input.value.trim()||!!season||select.value!=='';document.body.classList.toggle('without',$('#hero').hidden);$('#library').hidden=dl;$('#downloads').hidden=!dl
 all('nav button').forEach(b=>b.classList.toggle('active',page===b.dataset.page))
 all('[data-season]').forEach(b=>b.classList.toggle('active',season==b.dataset.season))
 all('[data-mode]').forEach(b=>b.classList.toggle('active',mode===b.dataset.mode))
 $('#count').textContent=data.length+(data.length===1?' episode':' episodes');$('h2').textContent=list?'My list':input.value.trim()?'Search results':'Episode library'
 const includeSeasons=page==='browse'&&!input.value.trim()&&select.value===''
 const seasonEnds=new Map()
 if(includeSeasons){
  for(const s of [1,2]){
   const items=data.filter(e=>e.s===s)
   if(items.length&&fullSeasonId(s))seasonEnds.set(items[items.length-1].id,items)
  }
 }
 if(seasonEnds.size)$('#count').textContent+=' · '+seasonEnds.size+' full season'+(seasonEnds.size===1?'':'s')
 const results=$('#results');results.className=mode
 results.innerHTML=data.map(e=>`<article class="card"><button class="tile" data-play="${e.id}"><span class="thumb"><img loading="lazy" src="stills/${e.id}.jpg" alt=""><span class="tag">EP ${e.id}</span><span class="duration">${sourceFor(e)?icon("play"):""}1:00</span></span><span class="details"><span class="wbs">S${e.s} &nbsp;·&nbsp; ${groups[e.g].name}</span><strong>${e.title}</strong><small>WBS ${e.w} · ${e.name}</small></span></button><button class="mark" data-save="${e.id}"></button></article>${seasonEnds.has(e.id)?seasonCard(seasonEnds.get(e.id)):""}`).join('')||`<div class="empty"><h3>${list&&!saved.size?'Your list is empty':'No matching episodes'}</h3><p>${list&&!saved.size?'Use the bookmark on an episode to save it here.':'Try a different WBS number or clear your filters.'}</p><button data-page="${list&&saved.size?'list':'browse'}">${list&&!saved.size?'Browse episodes':'Clear filters'}</button></div>`
 bookmarks()
}
function seasonCard(items){
 const s=items[0].s
 const label=s===1?'Bus subsystems':'Payload subsystems'
 return `<article class="card"><a class="tile" href="?season=${s}" style="color:inherit;text-decoration:none"><span class="thumb"><img loading="lazy" src="stills/${s===1?4:16}.jpg" alt=""><span class="tag" style="background:#7fe6ff;color:#07101e">FULL SEASON</span><span class="duration">${icon('play')}${items.length}:00</span></span><span class="details"><span class="wbs">S${s} · ${label}</span><strong>Watch full Season ${s}</strong><small>All ${items.length} episodes · ${s===1?'Satellite bus':'Satellite payload'}</small></span></a></article>`
}
function embedVideo(title,yt){
  const f=document.createElement('iframe')
  f.title=title;f.allowFullscreen=true;f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
  f.referrerPolicy='strict-origin-when-cross-origin'
  f.src='https://www.youtube-nocookie.com/embed/'+yt.id+'?playsinline=1&rel=0&autoplay=1'+(yt.season?'&start='+yt.t+'&end='+(yt.t+60):'')
  player.append(f)
}
function openSeason(s){
 const id=fullSeasonId(s)
 if(!id)return
 current=null
 const list=episodes.filter(e=>e.s===s)
 const title='Season '+s+' · '+(s===1?'Bus subsystems':s===2?'Payload subsystems':s===3?'Bus components':'Payload components')
 $('#which').textContent='Full season'
 player.replaceChildren()
 embedVideo(title,{id})
 $('#info').innerHTML='<h2>'+title+'</h2><p>Watch all '+list.length+' episodes in order.</p><div class="row"><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+id+'">Watch on YouTube</a></div>'
 history.replaceState(null,'','?season='+s)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function openEpisode(id){
 current=id;const e=match(id),next=queue[queue.indexOf(id)+1]
 $('#which').textContent='Season '+e.s+'  /  Episode '+id+'  /  '+groups[e.g].name
 const parent=episodes.find(p=>p.w===e.w.slice(0,e.w.lastIndexOf('.')))
 const children=episodes.filter(c=>c.w.startsWith(e.w+'.'))
 const related=parent?'<button class="related" data-play="'+parent.id+'">Subsystem overview · '+parent.title+' →</button>':children.length?'<button class="related" data-components="'+children[0].g+'">Explore '+children.length+' component episodes →</button>':''
 const yt=sourceFor(e)
 player.replaceChildren()
 if(yt){
  embedVideo(e.title,yt)
 }else player.innerHTML='<img src="stills/'+id+'.jpg" alt=""><span>Episode preview · YouTube link pending</span>'
 $('#info').innerHTML=`<h2>${e.title}</h2><small>WBS ${e.w} · ${e.name}</small><p>${e.d}</p>${typeof spaceInline==='function'?spaceInline(id):''}<section class="job-links"><h3>Related jobs</h3><small>Featured role · ${e.role}</small><div class="pills">${jobsFor(e).map(j=>`<a href="jobs.html#${j.id}">${j.title}</a>`).join('')}</div></section><div class="row">${next?'<button class="primary" data-next="'+next+'">'+icon('play')+'Next episode</button>':''}<button data-save="${id}"></button>${yt?'<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+yt.id+'&t='+yt.t+'s">Watch on YouTube</a>':'<button data-setup="'+id+'">Add YouTube link</button>'}${fullSeasonId(e.s)?'<button data-full="'+e.s+'">Watch full Season '+e.s+'</button>':''}</div>${related}<details><summary>Episode transcript</summary><div id="transcript">Loading transcript…</div></details>`
 fetch('cc/'+id+'.vtt').then(r=>{if(!r.ok)throw Error();return r.text()}).then(t=>{if(current===id)$('#transcript').textContent=t.split(/\r?\n/).filter(l=>l&&!/^\d+$/.test(l)&&!l.includes('-->')&&!l.startsWith('WEBVTT')).join(' ')}).catch(()=>{if(current===id)$('#transcript').textContent='Transcript unavailable.'})
 bookmarks();if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
dialog.onclose=()=>{player.replaceChildren();if(/[?&](episode|season)=/.test(location.search))history.replaceState(null,'',location.pathname)}
$('#close').onclick=()=>dialog.close()
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;const d=b.dataset
 if(d.components){
  dialog.close();page='browse';input.value='';season=groups[+d.components].s
  options();select.value=d.components;show();window.scrollTo(0,0);select.focus();return
 }
 if(d.setup){dialog.close();editLink(d.setup);return}
 if(d.page){history.replaceState(null,'',location.pathname);page=d.page;input.value='';season=0;options();show();window.scrollTo(0,0)}
 if(d.mode){mode=d.mode;show()}
 if(d.season){season=+d.season;options();show()}
 if(d.save){let id=+d.save;saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.satSaved=JSON.stringify([...saved])}catch{}if(page==='list')show();else bookmarks()}
 if(d.play){queue=filtered().map(e=>e.id);if(!queue.includes(+d.play))queue=episodes.map(e=>e.id);openEpisode(+d.play)}
 if(d.full)openSeason(+d.full)
 if(d.next)openEpisode(+d.next)
})
input.oninput=()=>{if(page==='downloads')page='browse';show();window.scrollTo(0,0)}
select.onchange=show
setup()
options();show()

const route = new URLSearchParams(location.search)
const setupId = route.get('setup')
if (careers.some(j=>j.id===setupId)) editLink(setupId)
else if (['list','downloads'].includes(route.get('view'))) {page=route.get('view');show()}
else if (match(Number(route.get('episode')))) {
 queue=episodes.map(e=>e.id)
 openEpisode(Number(route.get('episode')))
}

else if(fullSeasonId(Number(route.get('season')))){season=Number(route.get('season'));options();show();openSeason(season)}

