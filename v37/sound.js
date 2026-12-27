const voice=new Audio();
const bg=new Audio('data:audio/mpeg;base64,@theme.mp3');
bg.loop=true;bg.volume=.22;
let prefs={music:true,voice:true,fx:true,fast:false};
try{Object.assign(prefs,JSON.parse(localStorage.pot37||'{}'))}catch{}
let ctx,started=false,waiting,lastWait=-Infinity;
function startAudio(){
 started=true;
 if(prefs.music&&bg.paused&&!document.hidden)bg.play().catch(()=>{});
 if(window.AudioContext){ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()}
}
document.addEventListener('pointerdown',startAudio);
document.addEventListener('keydown',startAudio);
function fx(kind,index=0){
 if(!ctx||!prefs.fx)return;
 const [freq,end,duration,type]=({deal:[900,180,.09,'triangle'],play:[290,68,.13,'triangle'],fire:[92,510,.29,'sawtooth'],reveal:[780,735,.12,'sine'],combo:[540,1450,.24,'sine'],hit:[155,32,.47,'triangle'],tick:[420+index*190,510+index*190,.16,'sine'],counter:[440,220,.26,'triangle']})[kind];
 let o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime;
 o.type=type;o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(end,t+duration);
 v.gain.setValueAtTime(type==='sawtooth'?.025:kind==='hit'?.32:.105,t);v.gain.exponentialRampToValueAtTime(.0001,t+duration);
 o.connect(v).connect(ctx.destination);o.start();o.stop(t+duration);
}
function duck(){bg.volume=!voice.paused?.045:!$('punch').hidden?.085:.22}
voice.onplaying=voice.onpause=voice.onended=duck;
function speak(key){
 if(!prefs.voice||!built[key])return;
 voice.src=voicePack.get(key)||built[key];voice.play().catch(duck)
}
function options37(){
 show('声音与演出',Object.keys(prefs).map((k,i)=>'<p><label><input type="checkbox" '+(prefs[k]?'checked':'')+' onchange="toggle37(\''+k+'\',this.checked)"> '+['棋牌配乐','知夏语音','出牌与结算音效','快速结算'][i]+'</label></p>').join(''))
}
function toggle37(k,on){
 prefs[k]=on;try{localStorage.pot37=JSON.stringify(prefs)}catch{}
 if(!prefs.music)bg.pause();else startAudio();
 if(!prefs.voice)voice.pause()
}
function idle(){
 clearTimeout(waiting);
 if(!started||document.hidden||modal.open||document.getElementById('welcome')?.classList.contains('visible')||g.pack||g.t.done||g.t.waited)return;
 waiting=setTimeout(()=>{
 if(document.hidden||modal.open||g.t.done||g.t.waited||g.pack)return;
 lastWait=Date.now();g.t.waited=true;$('speech').textContent='纠结这么久，要不要我喂你？';speak('wait')
 },Math.max(10000,30000-(Date.now()-lastWait)))
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){bg.pause();voice.pause()}else if(started)startAudio();idle()});
