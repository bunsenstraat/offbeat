// Short educational stimuli. Event times are in beats, pitches in MIDI numbers.
let ctx,master,bus,timer
function silence(){
 clearTimeout(timer)
 document.querySelectorAll('.playing').forEach(el=>el.classList.remove('playing'))
 if(bus){
   bus.gain.setTargetAtTime(0,ctx.currentTime,.009)
   const old=bus
   setTimeout(()=>old.disconnect(),80)
   bus=null
 }
}
function play(events,el,finished){
 silence()
 if(!ctx){ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination)}
 ctx.resume()
 master.gain.value=prefs.volume/100
 bus=ctx.createGain();bus.connect(master)
 const beat=60/prefs.tempo, start=ctx.currentTime+.045
 let length=0
 for(const [offset,chord,duration=1,kind='keys',velocity=1] of events){
   const pitches=[chord].flat()
   const t=start+offset*beat,d=beat*duration
   length=Math.max(length,(offset+duration)*beat)
   pitches.forEach((m,j)=>{
    const at=t+j*.006
    const f=440*2**((m-69)/12)
    const percussive=kind==='tick', bass=kind==='bass'
    const partials=percussive?[1,.38]:bass?[1,.62,.34,.15,.06]:prefs.voice==='Soft'?[1,.17,.08]:[1,.4,.21,.08,.04,.025]
    partials.forEach((level,h)=>{
     const osc=ctx.createOscillator(),env=ctx.createGain()
     osc.frequency.value=f*(h+1)*(1+.00013*h*h)
     if(percussive)osc.frequency.exponentialRampToValueAtTime(f*.4,at+.05)
     const amp=.22*velocity*level/Math.sqrt(pitches.length)
     env.gain.setValueAtTime(0,at)
     env.gain.linearRampToValueAtTime(amp,at+(percussive?.001:.007))
     env.gain.setTargetAtTime(.00001,at+.009,percussive?.025:(bass?.48:.93)/(1+h*.84))
     env.gain.setTargetAtTime(0,at+d,.044)
     osc.connect(env);env.connect(bus);osc.start(at);osc.stop(at+d+.24)
    })
   })
 }
 el?.classList.add('playing')
 timer=setTimeout(()=>{el?.classList.remove('playing');finished?.()},(length+.08)*1000)
}
