const episodeVideos = {"1":"KGZv1DkXOho","2":"jg069ejsw48","3":"iyN-6B3ptM0","4":"5dyjjD9Aovk","5":"KJY625LSlJg","6":"TjLuw-758qQ","7":"SFuOoepc8AU","8":"pipn0hjJoFI","9":"zZd25qsyL9A","10":"_vl4z5y5aZ4","11":"0W_yFh6yNwI","12":"J_P8JY8pXZU","13":"nWViMC1IiX4","14":"zzHtgcncXMU","15":"lFNNbaTlh2Q","16":"A3U2oX3WVYo","17":"D2ucncm8Xs8","18":"exWCAMtmO04","19":"J6yjpRGywqQ","20":"NWBj9HG0BD0","21":"9JkJVjNjpI0","22":"zjcB1T8okLY","23":"veynLHtkAQ0","24":"l-MMl___8Dw","25":"Iwz1nPtDkcg","26":"yco6tMjV__s","27":"V-i40TD2I6c","28":"KEsGADEezss","29":"rLlSUeiCQdQ"}
const seasonVideos = {"S1":"ZKQolYQbPWM","S2":"mxxhe1Hg-ZY"}
function fullSeasonId(s){
 const id=links['S'+s]||seasonVideos['S'+s]
 return /^[\w-]{11}$/.test(id||'')?id:null
}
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
 const single=links[e.id]||episodeVideos[e.id]
 const id=single||fullSeasonId(e.s)
 if(!/^[\w-]{11}$/.test(id||''))return null
 const season=!single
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
function summaryCount(){$('#linked').textContent=episodes.filter(sourceFor).length+' of '+episodes.length+' episodes · '+careers.filter(careerSource).length+' of '+careers.length+' careers linked'}
function setup(){
 $('#downloads').innerHTML=`<div class="heading"><h2>YouTube links</h2><span id="linked"></span></div>
 <p>Paste full-season links or connect individual episodes. Your overrides stay in this browser. Site owners can set shared job video IDs in career-videos.js. Export a CSV to back them up or move them to another device.</p>
 <div class="seasons"><form class="season" id="long"><h3>Full seasons</h3><p>Use the separate 8-, 11-, 81- and 93-minute season videos in order. Each episode starts one minute after the previous one.</p>
 <label>Season 1 · Bus subsystems<input id="s1" placeholder="YouTube URL or ID"></label>
 <label>Season 2 · Payload subsystems<input id="s2" placeholder="YouTube URL or ID"></label>
 <label>Season 3 · Satellite Bus<input id="s3" placeholder="YouTube URL or ID"></label>
 <label>Season 4 · Satellite Payload<input id="s4" placeholder="YouTube URL or ID"></label>
 <button class="primary">Save seasons</button></form>
 <form class="season" id="one"><h3>Episodes and jobs</h3><p>Job videos have their own links. Episode links override full seasons.</p>
 <label>Video<select id="pick"><optgroup label="Space Careers">${careers.map(j=>'<option value="'+j.id+'">'+j.id+' · '+j.title+'</option>').join('')}</optgroup><optgroup label="Episodes">${episodes.map(e=>'<option value="'+e.id+'">'+e.id+' · '+e.title+'</option>').join('')}</optgroup></select></label>
 <label>Video link<input id="single" placeholder="YouTube URL or ID"></label><button class="primary">Save video</button></form></div>
 <div id="notice" role="status"></div>
 <div class="season"><h3>Bulk import</h3><p>Export the template, fill the YouTube URL column, and import the CSV. Blank entries leave existing links unchanged.</p><div class="row"><button id="export">Export CSV</button><button id="import">Import CSV</button><input hidden id="file" type="file" accept=".csv,text/csv"></div></div>`
 function sync(){for(let s of [1,2,3,4])$('#s'+s).value=links['S'+s]||'';$('#single').value=links[$('#pick').value]||'';summaryCount()}
 sync()
 $('#pick').value='1';sync()
 $('#pick').onchange=()=>{$('#single').value=links[$('#pick').value]||'';statusMsg('')}
 $('#long').onsubmit=e=>{e.preventDefault();try{persist({...links,S1:youtubeId($('#s1').value),S2:youtubeId($('#s2').value),S3:youtubeId($('#s3').value),S4:youtubeId($('#s4').value)});summaryCount();statusMsg('Season links saved. Select Browse to watch.')}catch(x){statusMsg(x.message,true)}}
 $('#one').onsubmit=e=>{e.preventDefault();try{persist({...links,[$('#pick').value]:youtubeId($('#single').value)});summaryCount();statusMsg($('#pick').value+' updated. '+($('#pick').value.startsWith('J')?'Open Jobs to watch.':'Select Browse to watch.'))}catch(x){statusMsg(x.message,true)}}
 $('#export').onclick=()=>{
 const rows=[['Episode','WBS','Title','YouTube URL'],['S1','','Bus subsystems'],['S2','','Payload subsystems'],['S3','','Satellite Bus'],['S4','','Satellite Payload'],...episodes.map(e=>[e.id,e.w,e.title]),...careers.map(j=>[j.id,"",j.title])]
 for(const r of rows.slice(1)){const id=links[r[0]]||episodeVideos[r[0]]||seasonVideos[r[0]]||careerVideos[r[0]];r.push(id?'https://youtu.be/'+id:'')}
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
 if(!careers.some(j=>j.id===key)&&!['S1','S2','S3','S4'].includes(key)&&!episodes.some(e=>String(e.id)===key))throw Error('Unknown episode.')
 update[key]=youtubeId(r[b]);n++}
 persist(update);sync();statusMsg(n+' links imported.')
 }catch(x){statusMsg('Row '+row+' · '+x.message,true)}
 ev.target.value=''
 }
}
