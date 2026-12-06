'use strict';
// Original procedural compositions and new synthesized arrangements of public-domain melodies.
const GameAudio=(()=>{
 const tracks=[
 ['detective','Sneaky Detective','المحقق المتخفي','original',100,[48,55,51,55,46,53,50,53]],
 ['undercover','Undercover','متخفٍ','original',110,[45,45,57,52,43,43,55,50]],
 ['cafe','Suspicious Café','المقهى الغامض','original',88,[60,64,67,71,62,65,69,72]],
 ['studio','Quiz Studio','استوديو المسابقة','original',112,[60,67,64,72,62,69,65,74]],
 ['orbit','Orbit','المدار','original',95,[48,60,55,63,50,62,57,65]],
 ['groove','Neon Groove','إيقاع النيون','original',118,[48,48,55,58,51,51,58,60]],
 ['desert','Desert Night','ليلة الصحراء','original',84,[50,53,57,60,58,57,53,52]],
 ['arcade','Arcade Dash','سباق الأركيد','original',132,[60,64,67,76,62,65,69,77]],
 ['lounge','Late Night Lounge','جلسة ليلية','original',76,[55,59,62,65,57,60,64,67]],
 ['stage','Main Stage','المسرح الرئيسي','original',120,[48,55,60,64,53,60,65,69]],
 ['ode','Ode to Joy','نشيد الفرح','public domain',100,[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62]],
 ['twinkle','Twinkle Twinkle','نجمة صغيرة','public domain',100,[60,60,67,67,69,69,67,65,65,64,64,62,62,60]],
 ['jacques','Frère Jacques','الأخ جاك','public domain',108,[60,62,64,60,60,62,64,60,64,65,67,64,65,67,67,69,67,65,64,60,67,69,67,65,64,60,60,55,60,60,55,60]],
 ['mary','Mary Had a Little Lamb','مريم والخروف الصغير','public domain',104,[64,62,60,62,64,64,64,62,62,62,64,67,67,64,62,60,62,64,64,64,64,62,62,64,62,60]]
 ];
 const questionTracks=[{id:'chase',en:'The Chase',ar:'المطاردة',notes:[38,38,45,41,38,43,45,36],pattern:[0,2,4,6]},{id:'final',en:'Final Seconds',ar:'الثواني الأخيرة',notes:[36,43,39,43,34,41,37,41],pattern:[0,3,4,7]},{id:'pulse',en:'Pulse',ar:'النبض',notes:[40,40,40,47,40,40,43,47],pattern:[0,4]},{id:'show',en:'Game Show',ar:'المسابقة',notes:[48,55,51,58,50,57,53,60],pattern:[0,2,4,6]}];
 const tempo=f=>Math.round(85*Math.pow(240/85,1-Math.max(0,Math.min(1,f))));
 let previewTimer=null,previewPhase=null;
 let ctx,master,bus,beatTimer=null,p=null,phase='background',progress=1,media=false,step=0,voices=new Set(),trackId='',lastBackground='';
 const midi=n=>440*2**((n-69)/12);
 const cues={click:[660],correct:[523,659,784],incorrect:[330,247],countdown:[880],expiry:[98,73],victory:[523,659,784,1047,784,1047],three:[392],two:[494],one:[659],go:[523,659,784,1047]};
 function unlock(){try{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();master=ctx.createGain();bus=ctx.createGain();const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-12;limiter.ratio.value=8;master.connect(limiter);bus.connect(master);limiter.connect(ctx.destination);levels();}if(ctx.state==='suspended')ctx.resume().then(sync).catch(()=>{});else sync();}catch{}}
 function levels(){if(master)master.gain.setTargetAtTime((p?.volume??50)/100*.85,ctx.currentTime,.025);if(bus)bus.gain.setTargetAtTime(((previewPhase||phase)==='question'?(p?.questionVolume??75):(p?.musicVolume??80))/100,ctx.currentTime,.025);}
 function tone(f,at,len,amp=.3,type='sine',music=false){if(!ctx||ctx.state!=='running'||amp<=0)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(Math.max(.001,amp),at+.018);g.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(g);g.connect(music?bus:master);const v={o,music};voices.add(v);o.onended=()=>{voices.delete(v);o.disconnect();g.disconnect()};o.start(at);o.stop(at+len+.02);}
 function stopMusic(){clearTimeout(beatTimer);beatTimer=null;for(const v of voices)if(v.music)try{v.o.stop()}catch{}}
 function cue(name){const setting=['three','two','one','go'].includes(name)?'countdown':name;if(!p?.sfx||!p[setting]||media)return;unlock();if(ctx?.state!=='running')return;const now=ctx.currentTime;const volume=(setting==='countdown'?p.countdownVolume:p.effectsVolume)/100;if(name==='expiry'){[0,.29].forEach((d,i)=>{tone(i?73:98,now+d,.24,.72*volume,'sine');tone(i?110:147,now+d,.16,.28*volume,'triangle')});return;}if(['three','two','one','go'].includes(name)){const f={three:330,two:440,one:587,go:784}[name];tone(f,now,.26,.38*volume,'sine');tone(f*2,now,.13,.13*volume,'triangle');if(name==='go'){tone(98,now,.19,.35*volume,'sine');tone(523,now+.09,.22,.23*volume,'triangle');tone(1047,now+.15,.23,.19*volume,'sine');}return;}const list=cues[name]||[];list.forEach((f,i)=>tone(f,now+i*(name==='go'?.07:.12),name==='go'?.23:.16,.4*volume,'triangle'));}
 function selectedTrack(){if(p?.musicTrack==='shuffle'){if(!trackId||!tracks.some(t=>t[0]===trackId))trackId=tracks[Math.floor(Math.random()*tracks.length)][0];}else trackId=p?.musicTrack||'detective';return tracks.find(t=>t[0]===trackId)||tracks[0];}
 function shouldPlay(){return !!p&&!media&&!document.hidden&&ctx?.state==='running'&&(previewPhase?true:phase==='background'?p.music:phase==='question'?p.questionMusic:false);}
 function beat(){beatTimer=null;if(!shouldPlay())return;let bpm,notes;const now=ctx.currentTime;if((previewPhase||phase)==='question'){const track=questionTracks.find(x=>x.id===p.questionTrack)||questionTracks[0];bpm=tempo(previewPhase?Math.max(0,1-step/20):progress);const dur=60/bpm,idx=step%8,n=track.notes[idx];tone(midi(n),now,Math.min(.19,dur*.66),.29,'triangle',true);if(track.pattern.includes(idx)){tone(67,now,Math.min(.16,dur*.55),.48,'sine',true);tone(128,now,.055,.13,'sine',true);}if(idx%2===1)tone(midi(80+idx%3),now,.035,.085,'triangle',true);if(idx===3||idx===7){tone(midi(n+24),now+.03,Math.min(.13,dur*.55),.13,'sine',true);tone(210,now,.045,.10,'triangle',true);}step++;}else{const track=selectedTrack();bpm=track[4];notes=track[5];const n=notes[step%notes.length];const dur=60/bpm;tone(midi(n),now,dur*.8,.47,'triangle',true);if(step%4===0)tone(midi(n-12),now,dur*.85,.23,'sine',true);step++;if(p.musicTrack==='shuffle'&&step>=notes.length*4){let next=tracks.filter(t=>t[0]!==trackId);trackId=next[Math.floor(Math.random()*next.length)][0];step=0;}}
 beatTimer=setTimeout(beat,60000/bpm);}
 function sync(){levels();if(shouldPlay()){if(beatTimer===null)beat();}else stopMusic();}
 function configure(v){p=v;if(lastBackground!==p.musicTrack){lastBackground=p.musicTrack;trackId='';if(phase==='background'){stopMusic();step=0;}}sync();}
 function stopPreview(){clearTimeout(previewTimer);previewTimer=null;if(previewPhase){previewPhase=null;stopMusic();step=0;sync();}}
 function preview(v){if(phase!=='background'||media)return false;unlock();if(previewPhase===v){stopPreview();return true;}stopPreview();stopMusic();previewPhase=v;step=0;sync();previewTimer=setTimeout(stopPreview,8000);return true;}
 function setPhase(v){if(previewPhase)stopPreview();if(phase===v){sync();return;}stopMusic();phase=v;step=0;sync();}
 function setProgress(f){progress=Math.max(0,Math.min(1,Number(f)||0));}
 function silence(v){if(media===v)return;media=v;if(v){stopMusic();for(const x of voices)try{x.o.stop()}catch{}}sync();}
 document.addEventListener('pointerdown',unlock,{passive:true});document.addEventListener('keydown',unlock);document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#awardButtons,#nobody,#revealQuestion'))cue('click')});document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMusic();if(ctx)ctx.suspend().catch(()=>{});}else if(ctx)ctx.resume().then(sync).catch(()=>{});});
 return {configure,cue,silence,setPhase,setProgress,preview,stopPreview,tempo,questionTracks,tracks:tracks.map(t=>({id:t[0],en:t[1],ar:t[2],source:t[3]})),status:()=>({phase,progress,media,trackId,previewPhase,playing:beatTimer!==null,bpm:phase==='question'?tempo(progress):null})};
})();
