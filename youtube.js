let links={}
try{links=JSON.parse(localStorage.satelliteVideos||'{}')||{}}catch{}
function youtubeId(v){
 v=v.trim();const valid=x=>/^[\w-]{11}$/.test(x||'')
 if(!v||valid(v))return v
 try{
 const u=new URL(/^https?:\/\//i.test(v)?v:'https://'+v),h=u.hostname.replace(/^(www\.|m\.|music\.)/,'')
 const p=u.pathname.split('/')
 const id=h==='youtu.be'?p[1]:['youtube.com','youtube-nocookie.com'].includes(h)?(p[1]==='watch'?u.searchParams.get('v'):['shorts','embed','live'].includes(p[1])?p[2]:null):null
 if(valid(id))return id
 }catch{}
 throw Error('Enter a YouTube video URL or an 11-character video ID.')
}
function sourceFor(e){
 const key=links[e.id]?e.id:'S'+e.s,id=links[key]
 if(!/^[\w-]{11}$/.test(id||''))return null
 const season=key!==e.id
 return {id,season,t:season?(e.id-[0,1,9,20,101][e.s])*60:0}
}
function persist(updated){
 try{localStorage.satelliteVideos=JSON.stringify(updated)}catch{throw Error('Allow site storage in your browser to save links.')}
 links=updated
}
function editLink(id){
 page='downloads';input.value='';show()
 $('#pick').value=id;$('#single').value=links[id]||'';$('#single').focus()
}
function statusMsg(t,error=false){const m=$('#notice');m.textContent=t;m.classList.toggle('bad',error)}
function summaryCount(){$('#linked').textContent=episodes.filter(sourceFor).length+' of 193 episodes linked'}
function setup(){
 $('#downloads').innerHTML=`<div class="heading"><h2>YouTube links</h2><span id="linked"></span></div>
 <p>Paste full-season links or connect individual episodes. Links stay in this browser. Export a CSV to back them up or move them to another device.</p>
 <div class="seasons"><form class="season" id="long"><h3>Full seasons</h3><p>Use the separate 8-, 11-, 81- and 93-minute season videos in order. Each episode starts one minute after the previous one.</p>
 <label>Season 1 · Bus subsystems<input id="s1" placeholder="YouTube URL or ID"></label>
 <label>Season 2 · Payload subsystems<input id="s2" placeholder="YouTube URL or ID"></label>
 <label>Season 3 · Satellite Bus<input id="s3" placeholder="YouTube URL or ID"></label>
 <label>Season 4 · Satellite Payload<input id="s4" placeholder="YouTube URL or ID"></label>
 <button class="primary">Save seasons</button></form>
 <form class="season" id="one"><h3>Individual episodes</h3><p>Individual links take priority over the season video. Clear a link and save to use the season again.</p>
 <label>Episode<select id="pick">${episodes.map(e=>'<option value="'+e.id+'">'+e.id+' · '+e.title+'</option>').join('')}</select></label>
 <label>Video link<input id="single" placeholder="YouTube URL or ID"></label><button class="primary">Save episode</button></form></div>
 <div id="notice" role="status"></div>
 <div class="season"><h3>Bulk import</h3><p>Export the template, fill the YouTube URL column, and import the CSV. Blank entries leave existing links unchanged.</p><div class="row"><button id="export">Export CSV</button><button id="import">Import CSV</button><input hidden id="file" type="file" accept=".csv,text/csv"></div></div>`
 function sync(){for(let s of [1,2,3,4])$('#s'+s).value=links['S'+s]||'';$('#single').value=links[$('#pick').value]||'';summaryCount()}
 sync()
 $('#pick').onchange=()=>{$('#single').value=links[$('#pick').value]||'';statusMsg('')}
 $('#long').onsubmit=e=>{e.preventDefault();try{persist({...links,S1:youtubeId($('#s1').value),S2:youtubeId($('#s2').value),S3:youtubeId($('#s3').value),S4:youtubeId($('#s4').value)});summaryCount();statusMsg('Season links saved. Select Browse to watch.')}catch(x){statusMsg(x.message,true)}}
 $('#one').onsubmit=e=>{e.preventDefault();try{persist({...links,[$('#pick').value]:youtubeId($('#single').value)});summaryCount();statusMsg('Episode '+$('#pick').value+' updated. Select Browse to watch.')}catch(x){statusMsg(x.message,true)}}
 $('#export').onclick=()=>{
 const rows=[['Episode','WBS','Title','YouTube URL'],['S1','','Bus subsystems'],['S2','','Payload subsystems'],['S3','','Satellite Bus'],['S4','','Satellite Payload'],...episodes.map(e=>[e.id,e.w,e.title])]
 for(const r of rows.slice(1))r.push(links[r[0]]?'https://youtu.be/'+links[r[0]]:'')
 const csv=rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='Satellite_YouTube_Links.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 $('#import').onclick=()=>$('#file').click()
 $('#file').onchange=async ev=>{
 const file=ev.target.files[0];if(!file)return
 let row=1
 try{
 const lines=(await file.text()).trim().split(/\r?\n/),parse=line=>line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v=>v.trim().replace(/^"|"$/g,'').replaceAll('""',''))
 const headers=parse(lines.shift()).map(x=>x.toLowerCase()),a=headers.indexOf('episode'),b=headers.indexOf('youtube url')
 if(a<0||b<0)throw Error('Use the Episode and YouTube URL columns from the exported template.')
 const update={...links};let n=0
 for(const l of lines){row++;const r=parse(l),key=r[a];if(!r[b])continue
 if(!['S1','S2','S3','S4'].includes(key)&&!episodes.some(e=>String(e.id)===key))throw Error('Unknown episode.')
 update[key]=youtubeId(r[b]);n++}
 persist(update);sync();statusMsg(n+' links imported.')
 }catch(x){statusMsg('Row '+row+' · '+x.message,true)}
 ev.target.value=''
 }
}
