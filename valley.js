const find=id=>document.getElementById(id);
const art=(i,title)=>'<img loading="lazy" src="valley/'+i+'.webp" alt="'+title+'">';
const histories=[
['1957',3,'A signal in the static','In October, science teacher Eleanor Stone gathered her students around a homemade receiver. A repeating beep cut through the static. Sputnik 1 was passing overhead. The next morning the children wanted to build their own antennas. Eleanor opened the Astronomy and Engineering Club in a borrowed workshop.'],
['1975',4,'A clear view of the sky','The Moon landing had filled the workshop with new students. They carried receivers up Observatory Ridge, where the mountains blocked less of the sky. With a tracking station of their own, they could predict the next satellite pass and invite the whole town to listen.'],
['1982',5,'The workshop grows up','The community laboratory became Block Valley Space Center. Its charter gave the engineers three jobs. Explore space, put the results to work on Earth and always leave a place at the bench for a student.'],
['1995',12,'A campus by the river','Block Valley Institute of Technology opened its doors. Students built instruments alongside local machinists, radio operators and software developers. The valley could finally train a spacecraft team close to home.'],
['2004',6,'The first call home','Pioneer-1 carried a radio and a little flight computer. When the first status message arrived, students at Observatory Ridge read it aloud. Their town had built a spacecraft and heard it answer.'],
['2019',11,'A new teammate','The Space Center needed someone to record exactly when each instrument responded. BOLT took the assignment seriously. Soon the little robot was spotting timing errors and helping students make sense of test results.'],
['2022',1,'Two requests after the storms','The Aurora River flooded roads and farmland. The river team wanted repeated pictures of the banks. Across the mountains, a school needed a more reliable radio link. At a town meeting, someone asked if one satellite could help both.'],
['2026',16,'One spacecraft, two jobs','Alex brought the teams together for Aurora-1. The camera and radio compete for power, so the crew rehearses when to take each picture, store it and call the school. The mission begins with a question the whole town can understand. Will it work when both teams need it?'],
['2027+',17,'Beyond the valley','The next generation wants to link satellites into networks, study the forests and send a rover to the Moon. These are future stories. The students building radios today could help decide which mission flies next.']
];
const missions=[
['Pioneer-1',6,'2004 · Historical mission','A small technology demonstrator tested basic communications and operations. How could a team on the ground tell whether a command reached orbit?', 'Marcus'],
['Aurora-1',16,'2026 · Current story','One camera maps the Aurora River. A radio experiment connects the mountain school. How can the crew schedule both jobs without drawing too much power?', 'Alex'],
['Horizon-1',15,'2028 · Proposed','A network demonstrator would pass messages from satellite to satellite. How can a call continue when one spacecraft disappears below the horizon?', 'Jordan'],
['Sentinel Valley',1,'2030 · Proposed','A monitoring mission would track changing shorelines, forest cover and water levels. How can the team compare images taken in different seasons?', 'BOLT'],
['Luna Explorer',23,'2033 · Proposed','A lunar rover would cross rocky ground and survive large temperature swings. How would you test a wheel before sending it to the Moon?', 'Maya'],
['Odyssey',24,'2040 · Proposed','A deep-space probe would travel far beyond Earth. Which decisions must its software make while a message is still on its way home?', 'Sofia']
];
function gallery(bar,target,rows,initial){
 const panel=find(target);
 panel.setAttribute('aria-live','polite');
 const buttons=rows.map(([label,img,title,story,person])=>{
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>{
   buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
   panel.innerHTML=art(img,label+' · '+title)+'<div><small>'+ (person?title:label)+'</small><h3>'+(person?label:title)+'</h3><p>'+story+'</p>'+(person?'<a href="crew.html#'+person+'">Meet '+person+' →</a>':'')+'</div>';
  };
  find(bar).append(b);return b;
 });buttons[initial].click();
}
gallery('years','chapter',histories,0);
gallery('flights','mission',missions,1);
const stops=[
['Space Center',7,81,49,'The crew designs, builds and tests spacecraft here. Walk from the integration lab to mission control.','#center'],
['Institute of Technology',12,28,63,'Student teams turn physics, electronics and computer science into working instruments.','jobs.html'],
['Observatory Ridge',4,23,32,'The old tracking station gave generations of students their first glimpse of a satellite pass.','#history'],
['Horizon Launch Complex',13,84,19,'On the open plains, ground crews prepare rockets and check the spacecraft before liftoff.','#missions'],
['Aurora River',1,54,70,'The river feeds farms and passes through town. Its changing banks inspired the Aurora-1 camera mission.','#missions'],
['Town Center',2,20,75,'The original workshop stood near the school and the shops. This is where Eleanor taught the first club members to build radios.','#history'],
['Innovation District',14,83,73,'Local suppliers build optics, robotics and electronics. Their technicians work alongside spacecraft engineers.','jobs.html'],
['Deep Space Station',15,65,39,'Large antennas listen for faint signals and help the team practice talking to spacecraft far from Earth.','crew.html#Marcus']
];
const markers=[];
stops.forEach(([title,img,x,y,story,url],i)=>{
 for(const pin of [true,false]){
 const b=document.createElement('button');b.textContent=pin?i+1:(i+1)+' · '+title;
 b.setAttribute('aria-label',(i+1)+' '+title);
 if(pin){b.style.left=x+'%';b.style.top=y+'%'}
 b.onclick=()=>{
 markers.forEach(([el,j])=>el.setAttribute('aria-pressed',String(i===j)));
 find('place').innerHTML=art(img,title)+'<h3>'+title+'</h3><p>'+story+' <a style="color:var(--sky)" href="'+url+'">'+(url==='jobs.html'?'Explore jobs':url.startsWith('crew')?'Meet Marcus':url==='#center'?'Tour the labs':url==='#history'?'Read the story':'Explore missions')+' →</a></p>';
 };
 find(pin?'pins':'places').append(b);markers.push([b,i]);
 }
});
markers[0][0].click();
for(const [img,title,copy,name] of [
 [10,'Advanced manufacturing','Machinists turn lighter designs into flight hardware. Maya checks that the camera mount can take the shaking of launch.','Maya'],
 [8,'Spacecraft integration','In the cleanroom, Alex brings the camera, radio and power system together for a full rehearsal.','Alex'],
 [11,'Robotics and software','Sofia and BOLT feed the computer stale measurements to see whether it knows when to wait.','Sofia'],
 [9,'Mission operations','Marcus tracks each pass and looks for proof that the spacecraft carried out its instructions.','Marcus']
])find('labs').innerHTML+='<a href="crew.html#'+name+'">'+art(img,title)+'<div><h3>'+title+'</h3><p>'+copy+'</p><span>Meet '+name+' →</span></div></a>';
for(const n of ['Alex','Maya','Jordan','Sofia','Marcus','BOLT'])find('roster').innerHTML+='<a href="crew.html#'+n+'">'+n+'</a>';
for(const [i,n] of [[20,'Happy Block Valley seal'],[21,'Space Center emblem'],[22,'Aurora-1 mission patch']])find('marks').innerHTML+='<div>'+art(i,n)+'<h3>'+n+'</h3></div>';
