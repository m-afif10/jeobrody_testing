'use strict';
// Original synthesized cues; no downloads or external media required.
const GameAudio=(()=>{
 let ctx,master,musicTimer=null,step=0,voices=[],p=null,quiet=false;
 const melodies={click:[660],correct:[523,659,784],incorrect:[330,247],countdown:[880],expiry:[220,165],victory:[523,659,784,1047,784,1047]};
 function unlock(){try{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();master=ctx.createGain();const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-8;limiter.ratio.value=8;master.connect(limiter);limiter.connect(ctx.destination);master.gain.value=(p?.volume??50)/100*.65;}if(ctx.state==='suspended')ctx.resume().then(sync).catch(()=>{});}catch{}}
 function tone(f,at,len,amp=0.3,type='sine'){if(!ctx||ctx.state!=='running')return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.001,at);g.gain.linearRampToValueAtTime(amp,at+.018);g.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(g);g.connect(master);o.start(at);o.stop(at+len+.02);voices.push(o);o.onended=()=>{voices=voices.filter(x=>x!==o);o.disconnect();g.disconnect()};}
 function cue(name){if(!p||quiet||!p.sfx||!p[name])return;unlock();if(!ctx||ctx.state!=='running')return;const list=melodies[name]||[];list.forEach((f,i)=>tone(f,ctx.currentTime+.12*i,.15,(name==='countdown'?.20*(p.countdownVolume??80)/100:.36*(p.effectsVolume??80)/100)));}
 function sync(){if(master)master.gain.value=(p?.volume??50)/100*.65;if(p?.music&&!quiet&&!musicTimer&&ctx?.state==='running'){const notes=[261.63,329.63,392,329.63,220,261.63,329.63,392];musicTimer=setInterval(()=>{if(ctx?.state==='running'&&!quiet)tone(notes[step++%notes.length],ctx.currentTime,.42,.42*(p.musicVolume??80)/100,'triangle')},470)}else if((!p?.music||quiet)&&musicTimer){clearInterval(musicTimer);musicTimer=null;}}
 function configure(v){p=v;sync()}
 function silence(v){quiet=v;sync();if(v)for(const o of [...voices])try{o.stop()}catch{}}
 document.addEventListener('pointerdown',()=>{unlock();sync()},{passive:true});document.addEventListener('keydown',()=>{unlock();sync()});document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#awardButtons,#nobody'))cue('click')});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInterval(musicTimer);musicTimer=null;if(ctx)ctx.suspend().catch(()=>{});}else{if(ctx)ctx.resume().then(sync).catch(()=>{})}});
 return {configure,cue,silence};
})();
