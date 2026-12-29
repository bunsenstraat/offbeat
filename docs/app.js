const $=s=>document.querySelector(s), main=$('#main'),modal=$('#modal')
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('offbeat-'+k))??d}catch{return d}}
const prefs={rounds:10,volume:65,tempo:102,voice:'Bright',focus:'All',...read('prefs',{})}
const log=read('log',[]),day=86400000
function save(){try{localStorage.setItem('offbeat-prefs',JSON.stringify(prefs));localStorage.setItem('offbeat-log',JSON.stringify(log))}catch{alert('Storage is unavailable. Progress will only last until you reload.')}}
const date=t=>new Date(t).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})
const cats=['All',...new Set(library.map(a=>a[1]))]
let page='Practice',filter='All',session,q,reply,done,selection,ready
function streak(){
 const d=new Date(),dates=new Set(log.map(e=>new Date(e.t).toDateString()))
 if(!dates.has(d.toDateString()))d.setDate(d.getDate()-1)
 let n=0
 while(dates.has(d.toDateString())){n++;d.setDate(d.getDate()-1)}
 return n
}
const btn=(label,fn,cl='',attrs='')=>`<button class="${cl}" onclick="${fn}" ${attrs}>${label}</button>`
const circle=(symbol,fn,title)=>btn(icon(symbol),fn,'circle',`title="${title}" aria-label="${title}"`)
function header(){
 $('#nav').innerHTML=btn(logo+'Offbeat',"go('Practice')",'logo')+
 '<nav>'+['Practice','Library','Progress'].map(p=>btn(p,`go('${p}')`,page===p&&!session?'current':'')).join('')+'</nav>'+
 `<div class="tools">${btn(icon('flame',24)+streak()+' day streak',"go('Progress')",'streak')}<i></i>${btn(icon('gear',23),'settings()','gear','aria-label="Settings"')}</div>`
}
function go(p,f='All'){
 if(session&&session.pos<session.queue.length&&!confirm('Leave this session? Completed rounds are saved.'))return
 silence();session=null;page=p;filter=f;header();window.scrollTo(0,0)
 if(p==='Practice')home()
 if(p==='Library')catalog()
 if(p==='Progress')progress()
}
function grid(ids){
 return '<div class="grid">'+ids.map(id=>{
 const [title,type,desc,n,color]=library[id]
 return `<button class="card" onclick="start(${id})" style="--color:${color}"><div class="cover ink">${drawing(n)}</div><div class="copy"><small>${type}</small><strong>${title}</strong>${icon('up',22)}</div></button>`
 }).join('')+'</div>'
}
function home(){
 main.innerHTML=`<section class="hero ink">
 <div class="poster"><div class="sun"></div><img src="player.png" alt=""><svg viewBox="0 0 560 364">${star(92,75,.89)}${star(127,40,.43)}${star(570,44,.68)}<path transform="translate(24 42)" d="M56 185 0 169l6-11 53 22zm10-15-50-42 12-10 42 48zm8-18-28-51 12-5 21 55Z" fill="#171613"/></svg></div>
 <div class="heroCopy"><small>${icon('spark',19)} ${date(Date.now())}</small>
 <h1>Daily Session</h1>
 <div class="meta">${icon('clock')} ~${Math.round(prefs.rounds*.8)} min <b></b> ${icon('layers')} ${prefs.rounds} rounds <b></b> ${icon('bars')} ${prefs.focus==='All'?'Adaptive':prefs.focus}</div>
 <div class="row">${btn(icon('play',18)+' Start session','start()','primary')}${circle('tune','settings(true)','Customize session')}</div></div></section>
 ${log.length&&Date.now()-log.at(-1).t>=3*day&&memory().some(x=>x.due<=Date.now())?`<div class="welcome"><div><h3>Welcome back</h3><p>Try a few familiar sounds in new keys before you warm up.</p></div>${btn('Try a cold start '+icon('arrow'),'start(-3)','outline')}</div>`:''}
 <div class="section"><h2>Quick practice</h2>${btn('View all exercises '+icon('arrow'),"go('Library')",'link')}</div>${grid([0,1,2,3])}
 <div class="more">${btn(icon('book')+' How training works','method()','link')}${btn('Your progress '+icon('arrow'),"go('Progress')",'link')}</div>`
}
function catalog(){
 main.innerHTML=`<h1>Exercise library</h1><div class="row filters">${cats.map(c=>btn(c,`go('Library','${c}')`,filter===c?'active':'')).join('')}</div>${grid(library.map((_,i)=>i).filter(i=>filter==='All'||library[i][1]===filter))}`
}
function dialog(title,html){
 modal.innerHTML=`<div class="section"><h2>${title}</h2>${circle('close','modal.close()','Close')}</div>${html}`
 modal.showModal()
}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()}
function settings(mix=false){
 const select=(label,k,options)=>`<label>${label}<select name="${k}">${options.map(x=>`<option ${prefs[k]==x?'selected':''}>${x}</option>`).join('')}</select></label>`
 dialog(mix?'Customize session':'Settings',`<form onsubmit="apply(event)">${select('Daily rounds','rounds',[5,10,15,20])}${select('Daily focus','focus',cats)}
 ${select('Tempo (BPM)','tempo',[72,84,90,102,120,140])}${select('Keyboard tone','voice',['Bright','Soft'])}
 <label>Volume<input type="range" min="1" max="100" name="volume" value="${prefs.volume}"></label>
 <p>Changes to rounds and focus apply to your next daily session.</p><button class="primary">Save settings</button></form>`)
}
function apply(e){
 e.preventDefault()
 for(const [k,v] of new FormData(e.target))prefs[k]=Number(v)||v
 save();modal.close()
 if(!session&&page==='Practice')home()
}
function method(){
 dialog('How training works',`<h3>Listen before you look</h3><p>Sing the answer, tap it or find it on your instrument before choosing. Use the comparison buttons to hear exactly what changed.</p><h3>Come back cold</h3><p>Daily sessions prioritize due sounds and mix in new ones. A miss can return after two intervening questions. A replay helps practice, but only a correct first listen after 24 hours counts as delayed recall.</p><h3>Carry a phrase</h3><p>Choose All and at least 10 daily rounds. Remember a phrase from round two, transpose it from memory later, then compose an ending.</p><h3>Make it yours</h3><p>Try Trading Fours and Reharmonize in the library. Your creative work stays separate from scored answers.</p><a href="design.html" target="_blank">Explore the research and design ↗</a>`)
}
const scored=id=>![8,10].includes(id)
function memory(){
 const m=new Map()
 for(const x of log)if(scored(x.id))m.set(x.id+'-'+x.a,x)
 return [...m.values()].sort((a,b)=>a.due-b.due)
}
function progress(){
 const attempts=log.filter(x=>scored(x.id)), cold=attempts.filter(x=>x.cold),due=memory().filter(x=>x.due<=Date.now())
 const trans=log.filter(e=>e.transfer)
 const ratio=a=>a.length?a.filter(x=>x.ok&&!x.help).length+' / '+a.length:'—'
 main.innerHTML=`<h1>Your progress</h1><div class="stats">${[['Rounds played',log.length],['First listen',ratio(attempts)],['Delayed recall',ratio(cold)],['Due for review',due.length]].map(([k,v])=>`<div><small>${k}</small><h2>${v}</h2></div>`).join('')}</div>
 <p>Delayed recall counts first-listen successes on sounds last practiced at least 24 hours ago. Replays count as assisted. Creative rounds are unscored.</p>
 ${trans.length?'<p><strong>Phrase transposition · '+ratio(trans)+'</strong> on the first attempt after intervening rounds.</p>':''}
 ${due.length?btn(icon('play',16)+' Review due sounds (up to 10)','start(-2)','primary'):''}
 ${attempts.length?`<div class="section"><h2>What sticks?</h2></div>
 <div class="retention"><small>Exercise</small><small>First listen</small><small>After 24h+</small><small>Next review</small>
 ${library.map(([title],i)=>{
    const rows=attempts.filter(x=>x.id===i)
    if(!rows.length)return ''
    const mins=Math.ceil((memory().find(x=>x.id===i).due-Date.now())/60000)
    const when=mins<=0?'Due now':mins<60?mins+' min':mins<1440?Math.ceil(mins/60)+' hr':Math.ceil(mins/1440)+' d'
    return '<strong>'+title+'</strong><span>'+ratio(rows)+'</span><span>'+ratio(rows.filter(x=>x.cold))+'</span><span>'+when+'</span>'
 }).join('')}</div>`:''}
 <div class="section"><h2>Practice history</h2>${btn('Method '+icon('book'),'method()','link')}</div>
 ${log.length?[...log].reverse().slice(0,50).map(e=>`<div class="entry"><div><strong>${library[e.id][0]}</strong><p>${date(e.t)} · ${e.detail}</p></div><div class="row">${e.id===10?btn(icon('play',14),'playEnding('+log.indexOf(e)+',this)','circle','aria-label="Play saved ending"'):''}<b>${e.ok==null?'Creative':e.ok?e.help?'Assisted':e.cold?'Recalled':'Correct':'Review'}</b></div></div>`).join(''):'<p>Complete a round to see your history here.</p>'+btn('Start session','start()','primary')}
 <p>Saved on this browser only. History shows your last 50 rounds.</p>`
}
function start(id=-1){
 const ids=library.map((_,i)=>i).filter(i=>prefs.focus==='All'||library[i][1]===prefs.focus)
 const reviews=memory().filter(x=>x.due<=Date.now()&&(id<=-2||ids.includes(x.id))).map(x=>({id:x.id,a:x.a}))
 let queue=[]
 if(id>=0)queue=Array.from({length:5},()=>({id}))
 else if(id===-2)queue=reviews.slice(0,10)
 else if(id===-3)queue=reviews.filter((x,i)=>reviews.findIndex(y=>y.id===x.id)===i).slice(0,4)
 else{
  queue=reviews.slice(0,Math.ceil(prefs.rounds*.5))
  let pool=[]
  while(queue.length<prefs.rounds){
   if(!pool.length)pool=shuffle(ids)
   const next=queue.length===0?ids[0]:pool.find(i=>!queue.some(x=>x.id===i))??pool.find(i=>i!==queue.at(-1)?.id)??pool[0]
   pool.splice(pool.indexOf(next),1);queue.push({id:next})
  }
 }
 if(id===-1&&prefs.focus==='All'&&queue.length>=10){
  // Fold a delayed transposition into the mix, preserving scheduled reviews.
  const from=queue.findIndex(x=>x.id===1)
  if(from!==-1)[queue[1],queue[from]]=[queue[from],queue[1]]
  else queue.splice(1,0,{id:1})
  queue[1].seed=true
  const seed=queue[1]
  const rest=queue.filter(x=>x.id!==1&&x.id!==10)
  const length=prefs.rounds
  while(rest.length<length-3)rest.push({id:pick(ids.filter(x=>x!==1&&x!==10))})
  queue=rest.slice(0,length-3)
  queue.splice(1,0,seed)
  queue.splice(Math.floor(length*.65),0,{id:1,transfer:true})
  queue.push({id:10,ending:true})
 }
 session={queue,pos:0,results:[],title:id===-1?'Daily Session':id===-2?'Due review':id===-3?'Cold start':'Quick practice',mix:id===-1}
 header();round()
}
function round(){
 silence()
 const {queue,pos,title}=session, item=queue[pos]
 window.scrollTo(0,0)
 if(!item){summary();return}
 q=make(item.id,item.a)
 const prev=log.findLast(x=>x.id===q.id&&x.a===q.answer)
 if(prev?.r===q.r)q=make(q.id,q.answer,q.r)
 if(item.seed){
  session.seed=q
  q.tip='Remember these four notes for later. Sing them, then play them back with scale degrees. The chord gives you 1.'
 }
 if(item.transfer){
  q=make(1,session.seed.answer,session.seed.r)
  session.transfer=q
  q.transfer=true
  q.prompt='Can you bring it back?'
  q.tip='Only the new tonic chord will play. Sing the phrase from round two in this new key, starting on 1. Then enter all four notes.'
  q.build=()=>[[0,tone(q.r,[0,4,7]),2]]
  q.why='The starting pitch changed. The distances between the notes stayed the same.'
 }
 if(item.ending){
  const m=session.transfer, root=m.r+m.line[3]-4
  q=make(10,0)

  q.origin=m.r;q.phrase=m.answer
  q.key=m.key
  q.labels=[note(root)+'maj7',note(root-3)+'m9',note(root+5)+'maj7',note(root+1)+'7♯9']
  q.prompt='Give the phrase an ending'
  q.tip='Here’s your earlier phrase. Imagine a chord under its last note, try the four colors, then save an ending to Progress.'
  q.build=i=>ending(m.r,m.answer,i)
 }
 reply=[];selection=null;done=false;ready=false
 const [name,cat,,,color]=library[q.id]
 main.innerHTML=`<div class="work"><div class="section"><strong>${title}</strong><small>Round ${pos+1} / ${queue.length}</small>${circle('close','go(page)','End session')}</div>
 <div class="track"><div style="width:${100*(pos+1)/queue.length}%"></div></div>
 <section class="question ink" style="background:${color}"><small>${cat} · ${name} ${[2,7].includes(q.id)?'':' · '+q.key+(q.id===8?'m7':'')}</small><h2>${q.prompt}</h2><p>${q.tip}</p>
 <div class="row">${btn(icon('sound')+' Replay','listen()','primary','id="listen"')}${[2,7,8,9].includes(q.id)?'<b>'+prefs.tempo+' BPM</b>':''}</div></section>
 <div id="response" aria-live="polite"></div></div>`
 listen()
}
function listen(){
 if(!done&&q.heard)q.help=true
 q.heard=true
 if(!done){reply=[];$('#response').innerHTML='<p class="listening">Listen…</p>'}
 play(q.build(q.kind==='write'?null:q.answer),$('#listen'),()=>{if(!done){ready=true;respond()}})
}
function respond(){
 let s=''
 if(q.kind==='echo'){
 s=`<div class="row notes">${repeat(4,i=>`<strong>${reply[i]===undefined?'·':note(q.r+reply[i])}</strong>`)}</div><div class="row keys">${[0,2,4,5,7,9,11,12].map((x,i)=>btn((i+1)+'<br><small>'+note(q.r+x)+'</small>',`enterNote(${x})`,'',reply.length===4?'disabled':'')).join('')}</div>
 <div class="row">${btn('Undo','reply.pop();respond()','outline')}${btn('Check phrase','grade()','primary',reply.length===4?'':'disabled')}</div>`
 }else if(q.kind==='tap'){
 s=btn('Tap here · 0 / 4','tap()','primary pad','id="pad"')+'<p>Tap or press the space bar four times.</p>'
 }else if(q.kind==='open'){
 s='<h3>Did your reply keep the rhythm?</h3><div class="row">'+btn('Still exploring','grade(0)','outline')+btn('Kept it','grade(1)','primary')+'</div>'
 }else{
 s='<div class="choices">'+q.labels.map((x,i)=>btn(x,q.kind==='write'?`audition(${i})`:`grade(${i})`,i===selection?'active':'')).join('')+'</div>'
 if(q.kind==='write')s+=btn('Keep this ending','grade(selection)','primary',selection==null?'disabled':'')
 }
 $('#response').innerHTML=s
}
function audition(i){selection=i;respond();play(q.build(i),document.querySelectorAll('.choices button')[i])}
function enterNote(x){reply.push(x);play([[0,q.r+12+x,.43]]);respond()}
let first
function tap(){
 if(!$('#pad')||done)return
 const now=performance.now()
 if(!reply.length){first=now;q.tapTempo=prefs.tempo}
 reply.push((now-first)*q.tapTempo/60000)
 play([[0,67,.16,'tick']])
 $('#pad').textContent='Tap here · '+reply.length+' / 4'
 if(reply.length===4)grade()
}
window.onkeydown=e=>{
 if(modal.open||!session)return
 if(e.code==='Space'&&$('#pad')){e.preventDefault();if(!e.repeat)tap()}
}
function grade(i){
 if(done)return
 done=true;silence()
 const {id,answer:a,kind,line,labels,r}=q,t=Date.now(),help=!!q.help
 let ok=scored(id)?(line?line.every((x,j)=>Math.abs(x-reply[j])<=(kind==='tap'?.25:0)):i===a):null
 let detail=q.key+' · '+(labels?.[kind==='write'?i:a]??'')
 if(kind==='open')detail+=i?'Kept the rhythm':'Still exploring'
 if(kind==='echo')detail+=line.map(x=>note(r+x)).join(' ')
 if(kind==='tap')detail='Beats '+line.map(x=>x+1).join(', ')
 if(id===7)detail=labels[a]
 if(id===10)detail=labels[i]+' · Saved ending'
 const prev=log.findLast(x=>x.id===id&&x.a===a)
 const cold=!!prev&&t-prev.t>=day
 const level=!ok||help?0:!prev?1:cold?Math.min(5,prev.level+1):Math.max(1,prev.level)
 const due=ok&&!help?(prev&&!cold&&prev.due>t+day?prev.due:t+[0,1,3,7,14,30][level]*day):t+600000
 if(q.transfer)detail+=' · Transposed'
 const result={id,a,r,t,help,ok,cold,due,level,detail,transfer:q.transfer,phrase:q.phrase,origin:q.origin,choice:i}
 log.push(result);session.results.push(result);save()
 const {queue,pos,mix}=session
 if(ok===false&&!queue[pos].seed&&mix&&pos+3<queue.length&&!queue[pos+3].ending&&!queue[pos+3].transfer&&!queue[pos+3].retry&&queue[pos+3].a==null)queue[pos+3]={id,a,retry:true}
 const yours=kind==='tap'?reply.map(x=>(x+1).toFixed(2)).join(', '):kind==='echo'?reply.map(x=>note(r+x)).join(' '):labels?.[i]
 const compare=ok===false?btn(icon('sound',17)+' Your answer','compare(true,this)','outline'):''
 $('#response').innerHTML=`<div class="feedback"><small>${ok==null?'Creative round':ok?help?'Correct with replay':cold?'Recalled after a break':'Correct':'Listen for the difference'}</small><h2>${detail}</h2>${ok===false?'<p>You played or chose '+yours+'</p>':''}<p>${q.why}</p>
 <div class="row">${btn(icon('sound',17)+(ok==null?' Listen again':' Target'),'compare(false,this)','outline')}${compare}${btn((pos===queue.length-1?'Finish':'Next')+icon('arrow'),'session.pos++;round()','primary')}</div></div>`
 q.choice=i
 $('#response').scrollIntoView({block:'nearest',behavior:'smooth'})
}
function compare(mine,el){
 const seq=q.line?q.seq(mine?reply:q.line):q.build(mine||q.kind==='write'?q.choice:q.answer)
 play(seq,el)
}
function summary(){
 const a=session.results.filter(x=>x.ok!=null),good=a.filter(x=>x.ok&&!x.help).length,miss=a.find(x=>!x.ok)
 main.innerHTML=`<div class="work end"><small>${session.title} · ${session.results.length} rounds</small><h1>Set complete.</h1><h3>${a.length?good+' of '+a.length+' correct on first listen.':'Creative practice saved.'}</h3>
 <p>${miss?'Revisit '+miss.detail+' in '+library[miss.id][0]+'. Sing it before you play it.':'Take one sound from this session and find it on your instrument in another key.'}</p>
 <div class="row">${btn('Back to practice',"go('Practice')",'primary')}${btn('See progress',"go('Progress')",'outline')}</div></div>`
}
go('Practice')

function ending(root,phrase,choice){
 const m=make(1,phrase)
 const c=[[0,4,7,11,16],[-3,0,7,11,16],[5,9,12,16],[1,5,11,16]]
 const seq=m.line.map((v,j)=>[[0,1,1.66,2][j],root+12+v,j===3?2.8:.35])
 if(choice!=null)seq[3][1]=tone(root+m.line[3]-4,c[choice])
 return seq
}
function playEnding(index,el){
 const x=log[index]
 play(x.origin?ending(x.origin,x.phrase,x.choice):make(10,0,undefined,x.r).build(x.choice),el)
}
