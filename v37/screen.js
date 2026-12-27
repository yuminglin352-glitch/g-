const $=id=>document.getElementById(id),modal=$('modal'),hand=document.querySelector('.player-hands');
let chop=hand.cloneNode();chop.classList.add('chop');hand.after(chop);
let g=start(),target=-1,sound=true,timers=[],stats={coins:0,stories:0,draws:0,xp:0,wins:0,games:0,high:0};
try{Object.assign(stats,JSON.parse(localStorage.hot37||'{}'))}catch{}
$('sound').onclick=options37;modal.onclose=idle;
function show(title,body,close=true){
 modal.innerHTML='<h2>'+title+'</h2>'+body+(close?'<p><button onclick="modal.close()">返回火锅桌</button></p>':'');if(!modal.open)modal.showModal();modal.scrollTop=0
}
modal.oncancel=e=>{if(g.pack)e.preventDefault()};
function rules(){show('红油翻倍 · 局规',`<p>三碗随机扣盖，你先选一碗，知夏再选。菜单只公开种类。清汤 +2、冰粉 −5、热辣 +8、特辣 +12。先达到上限者输，同轮达到平局。24 轮后比较辣度占比，低者胜。</p>
<p>第 3 轮起手两张配合牌，之后每轮摸一张，上限四张。连续受辣、盲吃特辣、反制、联动命中可另得二选一，普通奖励间隔至少两轮，最多暂存两个。双方首次达到 80% 存活后下轮触发危机。</p>
<p>每轮可出一张核心牌和一张辅助或响应。直接点牌立即用，目标牌拖到碗上或点牌再点碗，长按看说明。最后点击自己吃的碗。知夏有行动时先出响应牌即可拦截，直接选碗表示接受。推碗优先红油再辣椒。</p>
<p>第 8、12、16 轮锅底升至 ×1.5、×2、×3。第 4 轮起调火后隔两轮可再调，双方本轮生效。加火可能额外升温、暗火翻倍、加料或让知夏警觉。添汤可能稀释、恢复、削弱锅心或让知夏放松。两种都有机会摸牌。</p>
<p>第 10–12、14–16 轮各有一次隐藏锅心。只揭食材，倍率位置等开碗才知道。先加料再乘碗和锅底倍率，非正数不翻倍，四舍五入封顶 199，再防御或转移。知夏根据公开信息决策，普通行动至少隔一轮。抢先夹菜能公开清淡碗，不能看锅心。</p>
<details><summary>双牌配合</summary>${pairs.map(([x,y,n])=>deck[x][0]+' ＋ '+deck[y][0]+' · '+n).join('<br>')}</details>`+deck.map(([n,d,k],i)=>'<p><b>'+ (i>=12?'危机':k)+' · '+n+'</b>　'+d+'</p>').join('')+'<hr>'+actions.join('<br>'))}
function history36(){show('围炉战绩',`本机 ${stats.games} 局 · 胜 ${stats.wins} · 平 ${stats.draws} · 最高单口 ${stats.high}<p>${stats.xp} XP · ${stats.coins} 火锅币</p><details><summary>围炉故事 · ${stats.stories}/3</summary>${stories.map(([name,body],i)=>'<p><b>'+name+'</b>　'+(i<stats.stories?body:'未解锁')+'</p>').join('')}<button onclick="unlock36()" ${stats.coins<5||stats.stories===3?'disabled':''}>5 火锅币解锁下一段</button></details><details><summary>本局语音包 · 已替换 ${voicePack.size} 条</summary>选取名为 win、lose、pepper、wait 的音频文件，刷新后复原。<input type="file" multiple accept="audio/*" onchange="import36(this.files)"></details><p>本局峰值 ${g.record}</p>`+g.log.slice().reverse().map(h=>`第 ${h.r} 轮　你 ${sign(h.x)} / 知夏 ${sign(h.y)}　${h.links.join(' · ')}<br>`).join(''))}
function reset36(){show('重新开锅？','<p>当前进度会清空。</p><button onclick="fresh(150)">标准 · 150</button> <button onclick="fresh(170)">轻松 · 170</button>')}
function clear36(){timers.forEach(clearTimeout);timers=[];$('punch').hidden=true;$('room').classList.remove('impact');duck()}
function fresh(n){clear36();voice.pause();modal.close();target=-1;g=start(n);render()}
const sign=x=>x>0?'+'+x:x;
function tile(id,click,disabled=false){let [n,d,k]=deck[id];return `<button data-id="${id}" class="tile ${k==='核'?'':'other'} ${target===id?'active':''}" onclick="${click}" ${disabled?'disabled':''}><span>${id>=12?'危机 · ':''}${{核:'核心',辅:'辅助',应:'响应'}[k]}</span><b>${n}</b><small>${d}</small></button>`}
function reward(){
 let pack=g.pack;
 show(pack.label,'<p>选一张加入手牌 · 当前 '+g.hand.length+'/4</p><div class="row">'+pack.options.map((id,i)=>tile(id,'accept('+i+')')).join('')+'</div>'+(pack.swap?'':'<p><button onclick="accept(-1)">放弃奖励</button></p>'),false)
}
function accept(i,j=-1){
 if(i>=0&&g.hand.length===4&&j<0)return show('替换哪张手牌？','<p>获得「'+deck[g.pack.options[i]][0]+'」</p>'+g.hand.map((id,k)=>`<button onclick="accept(${i},${k})">${deck[id][0]}</button>`).join(' ')+'<p><button onclick="reward()">返回二选一</button></p>',false);
 take(g,i,j);modal.close();render()
}
function select(id){
 if(performance.now()<suppress)return;
 if(target===id){target=-1;return render()}
 if(!can(g,id))return;
 if(deck[id][3]){target=id;return render()}
 if(id===3)return show('换掉哪一张？',g.hand.filter(n=>n!==3).map((n,i)=>`<button onclick="use(3,${i})">${deck[n][0]}</button>`).join(' '));
 use(id)
}
function use(id,i){fx('play');modal.close();target=-1;play(g,id,i);render()}
function adjust(n){fx('fire');target=-1;adjustHeat(g,n);render()}
function bite(i){
 if(target>=0)return use(target,i);
 if(!settle(g,i))return;
 let t=g.t;chop.animate([{translate:'0 0'},{translate:(t.p-1)*16+'vw -9vh'},{translate:'0 0'}],{duration:540});
 stats.xp+=Math.max(0,t.u.base);save36();
 if(g.end){stats.coins+=g.end==='你赢了'?5:g.end==='平局'?3:2;stats.draws+=+(g.end==='平局');stats.games++;stats.wins+=+(g.end==='你赢了');stats.high=Math.max(g.record,stats.high);try{localStorage.hot37=JSON.stringify(stats)}catch{};speak(g.end==='你赢了'?'win':g.end==='知夏胜'?'lose':'')}
 else if(t.add===t.a||t.oil===t.a)speak('pepper');
 fx(t.links.length?'combo':'reveal');
 render();
 let high=Math.max(t.x,t.y),food=t.x>t.y?t.u:t.v;
 if(!prefs.fast&&high>=20&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 let stages=[['食物加料',food.base+food.extra],['碗倍率 ×'+food.m,(food.base+food.extra)*food.m],['锅底 ×'+food.k,food.n],[high>=99?'川渝地狱辣！':high>=60?'魔鬼辣':high>=40?'辣到冒烟':'麻辣暴击',high]];
 let step=high>=99?430:high>=60?270:high>=40?180:110;
 $('punch').dataset.level=high>=99?5:high>=60?4:high>=40?3:2;
 stages.forEach(([name,n],i)=>timers.push(setTimeout(()=>{let el=$('punch');el.hidden=false;duck();fx(i===3?'hit':'tick',i);el.innerHTML=(t.x>t.y?'你':'知夏')+' · '+name+'<b>'+sign(n)+'</b>';if(i===3&&high>=40){
 $('room').classList.add('impact');
 for(let j=0;j<(high>=99?48:16);j++){let dot=document.createElement('i');el.append(dot);let angle=j*2.4;
 dot.animate([{opacity:1},{transform:'translate('+Math.cos(angle)*(100+j*4)+'px,'+Math.sin(angle)*(80+j*4)+'px) rotate(260deg)',opacity:0}],{duration:step*1.9,fill:'forwards'})}
 }el.animate([{scale:'.86'},{scale:'1'}],{duration:170})},step*i)));
 timers.push(setTimeout(clear36,step*5))
 }
}
function advance(){fx('deal');clear36();if(g.end)return fresh(g.limit);next(g);render()}
function meter(n,x,max){return `<section>${n}<b>${x} / ${max}</b><i><em style="width:${Math.min(100,x/max*100)}%"></em></i></section>`}
function render(){
 idle();
 let t=g.t,d=t.done,f=pushed(t),a=t.act,cd=Math.max(0,(g.adjusted||0)+3-g.r);
 $('meters').innerHTML=meter('你',g.p,g.limit)+meter('姜知夏',g.a,180);
 $('round37').textContent='第 '+g.r+' 轮';
 let locked=d||cd||g.r<4;
 $('flame').innerHTML=d?'':`<button onclick="adjust(-.5)" ${locked||heat(g)<=(t.core===9?2:1)?'disabled':''}>添汤降辣<small>${heat(g)<=(t.core===9?2:1)?'已最低':'调至 ×'+(heat(g)-(t.core===9?1:.5))}</small></button><div>当前辣度<b>×${heat(g)}</b></div><button onclick="adjust(.5)" ${locked?'disabled':''}>加火增辣<small>调至 ×${heat(g)+(t.core===9?1:.5)}</small></button><aside>${t.event|| (g.r<4?'第 4 轮可调火':cd?'冷却 '+cd+' 轮':'双方本轮生效 · 触发随机事件')}</aside>`;
 $('flame').hidden=d;
 $('opp').innerHTML='知夏手牌 '+('▰ '.repeat(g.enemy.length)||'空')+'<br>'+(t.block!=null?'反制成功':a>=0?actions[a]:g.a>=144?'背水一战':g.hot>=2?'不服气 · 蓄势':'观察中');
 $('art').dataset.stage=g.stage;
 if(a>=0&&!t.announced){t.announced=true;fx('counter')}
 $('speech').textContent=g.end?(g.end==='你赢了'?'好吧，算你厉害。':g.end==='平局'?'这口算咱俩的。':'下次，要赢我哦。'):d?t.y>=99?'你把整锅底料都倒进来了？！':t.x>=40?'自己加的料，香不香嘛？':t.y>=30?'嘶……快给我拿杯冰水！':(t.a===t.add||t.a===t.oil)?'切，一点都不辣。':'再来，看谁先认输！':t.block!=null?'哎呀，被你看穿了！':['这勺红油，你尝尝。','清淡那碗归我咯！','你加的料，你先请！','这回我自己夹。','等我喝口冰的。'][a]||(t.boil>=0?'有一碗暗藏辣劲，敢不敢？':t.menu.includes(-5)?'这轮有冰粉，看你找不找得到。':'有一碗清汤，你先挑嘛。');
 $('strip').textContent=t.menu.map(x=>({8:'热辣',12:'特辣',2:'清汤','-5':'冰粉'})[x]).join(' · ')+'　位置随机'+(t.boil>=0?' ｜ 暗藏 ×'+t.factor:'');
 $('bowls').innerHTML=idx.map(i=>{
 let seen=d||t.peek===i||t.claim===i,v=t.b[i],type=seen?v===-5?'cold':v===2?'mild':'hot':'hidden';
 let label=d?i===t.p?'你':i===t.a?'知夏':'未选':target>=0?'点此指定':reserved(t)===i?'知夏':f===i?'推给你':'自己吃';
 let tags=[d&&t.boil===i?'锅心×'+t.factor:d&&t.secret===i?sign(t.delta):'',t.oil===i?'红油':'',t.add===i?'+料':'',t.clue===i&&!seen?'必辣':''].filter(Boolean);
 return `<button class="bowl ${type} ${d&&t.boil===i?'flare':''}" data-ring="${reserved(t)===i?'reserve':target>=0?'peek':'self'}" onclick="bite(${i})" ${d||target<0&&(i===reserved(t)||f>=0&&f!==i)?'disabled':''}>${seen?'<span class="meal" data-food="'+v+'"></span>':bowlArt(type,true)}<span class="owner">${tags.join(' ')}</span><span class="bowl-detail">${seen?sign(v)+' 基础':''}</span><span class="bowl-index">${i+1} · ${label}</span></button>`
 }).join('');
 let line=target>=0?deck[target][0]+' · 点击目标碗，再点原牌取消':f>=0?'知夏推碗！可先反制或防护':g.r<3?'点一碗自己吃 · 第 3 轮拿两张牌':(t.core<0?'核心可用':deck[t.core][0])+' ｜ '+(t.aux<0?'辅助 / 响应可用':deck[t.aux][0])+' · 点碗开吃';
 $('play').innerHTML=d?`<div class="score36">${g.end||'本轮'}　你 ${sign(t.x)}　知夏 ${sign(t.y)}</div><p>${t.missed?'红油未被选中 · ':''}${t.links.join(' · ')||'开碗结算'} ${t.transfer?'转移 '+t.transfer:''}</p><p>${t.heal?'你已减 '+t.heal+' ':''}${t.healA?'她已减 '+t.healA+' ':''}你 (${t.u.base}+${t.u.extra})×${t.u.m}×${t.u.k}　她 (${t.v.base}+${t.v.extra})×${t.v.m}×${t.v.k}</p><button class="go" onclick="advance()">${g.end?'再开一局':'下一轮 →'}</button>`:`<div class="line">${line}</div><div class="row">${g.hand.map(id=>tile(id,'select('+id+')',!can(g,id))).join('')||'<p>'+(g.r<3?'先凭直觉 · 找出清淡那碗':'下一轮自动摸牌')+'</p>'}</div>`;
 if(g.r<3&&!d)$('play').insertAdjacentHTML('beforeend','<div class="teach">'+['直觉开碗','留意锅底','准备选牌'].map((n,i)=>'<div class="'+(i===g.r-1?'on':'')+'"><b>0'+(i+1)+' · '+n+'</b>'+['先到上限输','第 8 轮升温','第 3 轮摸牌'][i]+'</div>').join('')+'</div>');
 if(!d&&g.r>=3){
 let pair=pairs.find(([l,r])=>[l,r].every(id=>can(g,id)||[t.aux,t.core].includes(id)));
 if(pair)for(let el of document.querySelectorAll('#play .tile'))if(pair.includes(+el.dataset.id))el.classList.add('match');
 $('play').insertAdjacentHTML('beforeend','<div class="pair">'+[t.deal,pair?deck[pair[0]][0]+'＋'+deck[pair[1]][0]+' → '+pair[2]:'',t.act>=0?'可出响应牌，选碗即接受':''].filter(Boolean).join(' · ')+'</div>')
 }
 if(g.pack)reward()
}
document.addEventListener('keydown',e=>{if(modal.open||$('welcome')?.classList.contains('visible')||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape'){target=-1;render()}if(['1','2','3'].includes(e.key))$('bowls').children[+e.key-1].click()});
render()
const stories=[['巷口的第一次','知夏说，她最喜欢这条街的火锅香，小时候总跟着家人来。'],['老客的暗号','她把菜单推过来：下回来就说老样子，老板晓得我们喜欢啥。'],['下次我请客','打完一局，她笑着收好筷子：输赢都好说，下次换我请嘛。']];
function unlock36(){
 if(stats.coins<5||stats.stories>=stories.length)return;
 stats.coins-=5;stats.stories++;save36();history36()
}
function save36(){try{localStorage.hot37=JSON.stringify(stats)}catch{}}
function import36(files){
 for(let file of files){
 const key=file.name.split('.')[0].toLowerCase();
 if(!['win','lose','pepper','wait'].includes(key))continue;
 if(voicePack.has(key))URL.revokeObjectURL(voicePack.get(key));
 voicePack.set(key,URL.createObjectURL(file))
 }
 history36()
}
let gesture=null,suppress=0;
$('punch').onclick=clear36;
$('play').addEventListener('pointerdown',e=>{
 let b=e.target.closest('.tile');if(!b||e.button!==0||gesture)return;
 let id=+b.dataset.id;
 gesture={id,b,x:e.clientX,y:e.clientY,pid:e.pointerId};
 b.setPointerCapture(e.pointerId);
 gesture.timer=setTimeout(()=>{gesture.long=true;show(deck[id][0],'<p>'+deck[id][1]+'</p>'+pairs.filter(([x,y])=>x===id||y===id).map(([x,y,n])=>'配合'+deck[x===id?y:x][0]+' · '+n).join('<br>'))},420)
});
function hit(e){
 let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('#bowls button');
 return [...$('bowls').children].indexOf(el)
}
document.addEventListener('pointermove',e=>{
 let h=gesture;if(!h||h.pid!==e.pointerId||h.long)return;
 if(!h.drag&&Math.hypot(h.x-e.clientX,h.y-e.clientY)<9)return;
 clearTimeout(h.timer);h.drag=true;
 if(!deck[h.id][3])return;
 h.b.style.transform='translate('+(e.clientX-h.x)+'px,'+(e.clientY-h.y)+'px) scale(.82)';h.b.style.pointerEvents='none';h.b.style.opacity='.65';
 [...$('bowls').children].forEach((el,i)=>el.classList.toggle('over',i===hit(e)))
});
function release(e){
 let h=gesture;if(!h||h.pid!==e.pointerId)return;
 clearTimeout(h.timer);gesture=null;
 let i=hit(e);h.b.removeAttribute('style');document.querySelectorAll('.over').forEach(el=>el.classList.remove('over'));
 if(h.drag||h.long||e.type==='pointercancel'){
 suppress=performance.now()+180;
 if(h.drag&&e.type==='pointerup'&&deck[h.id][3]&&i>=0&&can(g,h.id))use(h.id,i)
 }
}
document.addEventListener('pointerup',release);
document.addEventListener('pointercancel',release);
document.addEventListener('click',e=>{if(performance.now()<suppress&&e.target.closest('#room')){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('pointerdown',idle)
document.addEventListener('keydown',idle)

/* V3.8 welcome screen */
(function(){
 const welcome=$('welcome'),enter=$('welcome-start');
 if(!welcome||!enter)return;
 enter.addEventListener('click',()=>{
   welcome.classList.remove('visible');
   welcome.setAttribute('aria-hidden','true');
   if(typeof startAudio==='function')startAudio();
   idle();
 });
})();
