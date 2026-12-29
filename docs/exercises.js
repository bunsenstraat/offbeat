const library=[
 ['Chord Quality','Harmony','Tell seventh chords apart.',0,'#bba6ee'],
 ['Melodic Recall','Melody','Play back a short phrase.',1,'#ffcb48'],
 ['Rhythm Echo','Rhythm','Tap a syncopated pattern.',2,'#90c3ed'],
 ['Find the Changes','Harmony','Hear a progression in context.',3,'#9bcca4'],
 ['Guide Tones','Melody','Follow a third or seventh.',4,'#f5a492'],
 ['Bass Motion','Harmony','Trace the roots below the keys.',0,'#99c9e6'],
 ['Color Tones','Harmony','Compare dominant tensions.',5,'#ffc752'],
 ['Inside the Beat','Rhythm','Distinguish subdivision feels.',2,'#b8a8ee'],
 ['Trading Fours','Improvisation','Answer a four-bar idea.',1,'#a6cea7'],
 ['Hold the Form','Rhythm','Count through a band break.',3,'#edada0'],
 ['Reharmonize','Composition','Change the harmony under a note.',0,'#c1adeb'],
 ['Inner Hearing','Melody','Imagine a missing resolution.',5,'#91c7ef']
]
const pick=a=>a[Math.floor(Math.random()*a.length)]
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const names='C D♭ D E♭ E F G♭ G A♭ A B♭ B'.split(' ')
const note=m=>names[m%12]
const tone=(root,intervals)=>intervals.map(i=>root+i)
const ticks=(n,start=0)=>Array.from({length:n},(_,i)=>[start+i,i%4?79:86,.14,'tick',.62])
const chordTypes=[[0,4,7,11],[0,3,7,10],[0,4,7,10],[0,3,6,10]]
function make(id,variant,previous,fixed){
 let r=fixed??pick(Array.from({length:12},(_,i)=>48+i).filter(m=>m!==previous))
 const R=note(r), choose=n=>variant??Math.floor(Math.random()*n)
 let data={}
 function select(prompt,labels,tip,build,hints){
  const answer=choose(labels.length)
  return {prompt,labels,tip,answer,build,why:hints[answer]}
 }
 if(id===0)data=select('Which chord do you hear?',['Major 7','Minor 7','Dominant 7','Half-diminished'],'Sing the root, then listen for the third and seventh.',i=>[[0,r-12,.8,'bass'],[1,tone(r,chordTypes[i]),2.6]],['Major third, major seventh. The top note sits a semitone below the octave.','The minor third and minor seventh give this chord its sound.','A major third with a minor seventh creates a tritone.','Listen for the lowered fifth inside the minor seventh chord.'])
 if(id===1){
  const lines=[[0,2,4,7],[0,4,2,0],[0,7,5,4],[0,5,4,2],[0,4,7,5],[0,2,5,4]]
  const answer=choose(lines.length),line=lines[answer]
  const seq=a=>[[0,tone(r,[0,4,7]),1],...a.map((x,j)=>[1.5+[0,1,1.66,2][j],r+12+x,j===3?1:.32])]
  data={kind:'echo',answer,line,build:()=>seq(line),seq,prompt:'Play the phrase back',tip:'After the chord, sing the four notes. Enter them in order using scale degrees.',why:'The first note is the tonic. Listen for changes of direction.'}
 }
 if(id===2){
  const answer=choose(5),line=[[0,.5,1.5,2],[0,1,1.5,3],[0,.5,2,3],[0,1.5,2.5,3],[0,1,2.5,3]][answer]
  const seq=a=>a.map(x=>[x,67,.2,'tick'])
  data={kind:'tap',answer,line,seq,build:()=>[...ticks(4),...seq(line).map(([x,...y])=>[x+4,...y])],prompt:'Tap the rhythm back',tip:'Hear four high clicks, then four low hits. Tap the low pattern from memory. Your first tap starts the clock.',why:'Each pair of slots is one beat. Timing tolerance is a quarter beat per onset.'}
 }
 if(id===3){
  const changes=[[[2,5,9,12],[7,11,14,17],[0,4,7,11]],[[0,4,7,11],[9,12,16,19],[2,5,9,12]],[[5,9,12,16],[5,8,12,15],[0,4,7,11]],[[2,5,9,12],[1,5,8,11],[0,4,7,11]]]
  data=select('Which changes did you hear?',['ii–V–I','I–vi–ii','IV–iv–I','ii–♭II7–I'],'After the tonic, listen for three chords. Sing the bass line first.',i=>[[0,r,.8],...changes[i].flatMap((a,k)=>[[1+2*k,r+a[0]-12,1.8,'bass'],[1+2*k,tone(r,a.map(x=>x>12?x-12:x)),1.9]])],['The bass moves up a fourth, then resolves home.','The roots outline 1, 6, 2. Hear the open ending on ii.','The bass stays put as the third of IV falls a semitone.','The tritone substitute gives a descending chromatic bass.'])
 }
 if(id===4)data=select('Where does the top voice move?',['Down a half step','Up a half step','Stays put','Up a whole step'],'Follow the highest note as V7 resolves to I.',i=>[[0,tone(r,[-5,5,11]),2],[2,tone(r,[0,4,[10,12,11,13][i]]),2]],['The leading tone slips to the flat seventh of I7.','The third of V7 rises to the tonic.','The third of V7 becomes the major seventh of I.','The top voice reaches a flat ninth over the tonic.'])
 if(id===5){
  const a=[[0,-2,-4,-5],[0,2,4,5],[0,4,7,9],[0,-3,2,-5]]
  data=select('Trace the bass line',['1–♭7–♭6–5','1–2–3–4','1–3–5–6','1–6–2–5'],'Listen beneath the repeated piano notes. The bass starts on 1.',i=>a[i].flatMap((x,k)=>[[k,r-7+x,.94,'bass'],[k+.5,[r+9,r+12],.38,'keys',.42]]),['Two whole steps down, then a half step.','A walk up the major scale to 4.','A major triad, then a step up.','A turnaround with two descending leaps.'])
  data.key=note(r-7)
 }
 if(id===6)data=select('Which color is added to V7?',['♭9','9','♯9','♯11'],'Hear the shell, then sing the new top note relative to the root.',i=>[[0,tone(r,[0,4,10]),1.5],[1.6,tone(r,[0,4,10,[13,14,15,18][i]]),2]],['A half step above the octave.','A whole step above the octave.','Hear the clash between major and minor thirds.','The added tone is a tritone above the octave.'])
 if(id===7)data=select('How are the beats divided?',['Straight','Triplet swing','Dotted'],'Compare the length of the first and second parts of each beat.',i=>ticks(4).flatMap(([x])=>[[x,74,.15,'tick'],[x+[.5,2/3,.75][i],65,.13,'tick',.78]]),['The beat splits evenly, 1 to 1.','The longer part takes two thirds of the beat.','The longer part takes three quarters of the beat.'])
 if(id===8){
  const answer=choose(3),call=[[0,3,5,7],[7,5,3,0],[3,5,7,10]][answer]
  data={kind:'open',answer,prompt:'Trade four bars',tip:'Count in, listen for four bars, then sing or play for four bars over the clicks. Keep the rhythm and change the ending.',build:()=>[...ticks(36).map(([x,m,d,k])=>[x,m,d,k,.34]),...Array.from({length:8},(_,j)=>[4+4*j,tone(r,[-12,3,10]),2.8,'keys',.55]),...call.flatMap((m,j)=>[[4+j*4,r+m+12,1],[5.66+j*4,r+12+call[(j+1)%4],.33],[6+j*4,r+12+call[(j+2)%4],1.2]])],why:'Try it again with more space between statements.'}
 }
 if(id===9)data=select('When does the band return?',['A beat early','On the downbeat','A beat late'],'Count one bar of clicks, then two silent bars in 4/4. Expect the chord on the next 1.',i=>[...ticks(4),[11+i,tone(r,chordTypes[0]),2]],['The chord landed on beat 4.','The chord arrived on beat 1.','The chord landed on beat 2.'])
 if(id===10){
  const colors=[[0,4,7,11,16],[-3,0,7,11,16],[5,9,12,16],[1,5,11,16]]
  data={kind:'write',answer:0,prompt:'One melody, four endings',tip:'Hear a ii–V and a bare melody note. Imagine a chord underneath it, then audition the options and keep your favorite.',labels:[R+'maj7',note(r-3)+'m9',note(r+5)+'maj7',note(r+1)+'7♯9'],build:i=>[[0,tone(r,[2,5,9,12]),2],[2,tone(r,[-5,5,11,14]),2],[4,tone(r,i==null?[16]:colors[i]),3]],why:'The same melody note becomes a third, fifth, major seventh or sharp ninth. Try singing it through each change.'}
 }
 if(id===11)data=select('Was that the tonic?',['Yes','A half step low','A half step high'],'Hear ii–V. Sing the tonic in the gap before the single note sounds.',i=>[[0,tone(r,[2,5,9,12]),2],[2,tone(r,[-5,5,11,14]),2],[7,r+12+[0,-1,1][i],1.5]],['The note completes the cadence.','That was the leading tone, one semitone below home.','That was the flat second, a semitone above home.'])
 return {...data,id,r,key:data.key||R}
}
