const deck=[
['查验辣度','揭开一碗，配合投喂或转移','辅',1],
['加一勺辣椒','指定碗 +4，同碗红油再 +4','辅',1],
['捞一捞','随机排除一碗低辣候选','辅'],
['再来一份','换一张其他手牌，二选一','辅'],
['双倍红油','指定碗 ×2，特辣升级 ×3','核',1],
['这碗你吃','指定知夏吃，查过的辣碗 ×1.5','核',1],
['红油转移','转移一半，特辣或查过的辣碗转 75%','核'],
['冰粉降辣','减 12，配辣椒再减 4，吃冰粉再减 8','核'],
['鸳鸯锅','减免 70%，特辣全免','核'],
['老火锅','双方本轮食物 ×2','核'],
['等一下','阻止预告，截胡时保留情报','应'],
['礼尚往来','偷偷加辣双倍返还','应'],
['绝地反击','吃辣转移 85%，其余食物正常结算','核'],
['救命冰粉','立即减 24 辣','核']
];
const actions=['偷偷加辣 · 你的碗 +9','抢先夹菜 · 先拿清淡碗','你先请 · 把加码碗推给你','我不吃 · 禁止指定','喝口冰饮 · 她减 20'];
const choose=a=>a[Math.floor(Math.random()*a.length)];
const idx=[0,1,2], slot=id=>deck[id][2]=='核'?'core':'aux';
const heat=g=>Math.max(1,(g.r>=16?3:g.r>=12?2:g.r>=8?1.5:1)+g.t.adjust)*(g.t.core===9?2:1);
function start(limit=150){
 let g={queue:[],stage:0,surge:[choose([10,11,12]),choose([14,15,16])],r:1,p:0,a:0,limit,hand:[],enemy:[],last:-9,packAt:0,streak:0,hot:0,record:0,log:[]};begin(g);return g
}
function offer(g,label,pool,swap=false){
 const candidates=[...new Set(pool.filter(x=>!g.hand.includes(x)))];
 for(let i=0;candidates.length<2;i++)if(!g.hand.includes(i)&&!candidates.includes(i))candidates.push(i);
 let x=choose(candidates);
 const partners=[5,4,8,-1,1,0,0,1,2,11,5,9];
 const partner=g.hand.map(id=>partners[id]).find(id=>candidates.includes(id));
 if(partner!=null&&Math.random()<.7)x=partner;g.pack={label,options:[x,choose(candidates.filter(c=>c!==x))],swap};
 if(!swap)g.packAt=g.r
}
function take(g,n,replace=-1){
 if(!g.pack)return;
 if(n>=0&&n<g.pack.options.length){
 if(g.hand.length>=4&&replace<0)return;
 if(replace>=0)g.hand.splice(replace,1);
 g.hand.push(g.pack.options[n])
 }
 g.pack=null;pendingPrize(g)
}
function begin(g){
 const r=g.r, menu=[8,r>1&&Math.random()<(g.surge.includes(r)?.36:.42)?12:8,Math.random()<.35&&r>1?-5:2];
 let b=menu.slice();for(let j=2;j;j--){let k=choose(idx.slice(0,j+1));[b[j],b[k]]=[b[k],b[j]]}
 let t=g.t={menu,b,peek:-1,clue:-1,oil:-1,add:-1,give:-1,core:-1,aux:-1,adjust:0,act:-1,claim:-1,links:[]};
 t.boil=g.surge.includes(r)?choose(idx):-1;t.factor=6;t.secret=-1;t.delta=0;t.chance=Math.random();
 if(r<3)return;
 if(r===3){g.hand=choose([[0,5],[1,4],[0,6]]);t.deal='开局配合';return}
 const gap=g.a/180-g.p/g.limit;
 let e=g.enemy;
 if(r===4||r%3===0||g.hot>=2||gap>=.2){
 if(e.length===2&&e.every(x=>x===2||x===3))e.shift();if(e.length<2)e.push(choose([0,1,2,3,4].filter(x=>!e.includes(x))))
 }
 if(!g.rescue&&g.a>=144){g.rescue=true;if(!e.includes(4)){if(e.length===2)e.pop();e.unshift(4)}t.urgent=true}
 t.odds=Math.max(g.hot>=2?.65:0,gap>=.2?.70:gap>=.1?.5:gap<=-.15?.20:.35);
 react(g);
 if(!g.crisis&&g.p>=g.limit*.8){g.crisis=true;g.queue.unshift(['最后一口',[12,13]])}
 draw(g);pendingPrize(g)
}
function draw(g){
 let pool=deck.slice(0,12).map((_,i)=>i).filter(i=>!g.hand.includes(i)&&(i!==3||g.hand.length)&&(i!==11||g.t.act===0));
 let pair=g.hand.flatMap(i=>pairs.filter(([a,b])=>a===i||b===i).flatMap(([a,b])=>[a,b])).filter(i=>pool.includes(i));
 let id=choose(pair.length&&Math.random()<.88?pair:pool);
 if(g.hand.length===4)g.pack={label:'摸牌 · 手牌已满',options:[id]};
 else{g.hand.push(id);g.t.deal='摸到'+deck[id][0]}
}
function pendingPrize(g){
 if(!g.pack&&!g.t.prize&&g.queue.length&&(g.queue[0][0]==='最后一口'||g.r-g.packAt>=2)){
 g.t.prize=true;offer(g,...g.queue.shift())
 }
}
const pairs=[[0,5,'精准投喂'],[1,4,'火上浇油'],[0,6,'借刀杀人'],[1,7,'冰火两重天'],[0,4,'明知故辣'],[1,5,'热情好客'],[1,6,'苦肉计'],[2,5,'排除法'],[2,8,'有备无患'],[10,5,'反客为主'],[11,9,'来而不往']];
function react(g){
 let t=g.t;
 if(t.act>=0||t.block!=null||!g.enemy.length||!t.urgent&&(g.r-g.last<2||t.chance>=Math.min(.85,t.odds)))return;
 let valid=g.enemy.filter(id=>id===0||id===4&&g.a>=12||id===1&&t.give<0||id===2&&(t.add>=0||t.oil>=0)||id===3&&t.give>=0);
 if(!valid.length)return;
 t.act=t.urgent?4:valid.includes(3)?3:valid.includes(2)?2:valid.includes(1)&&t.adjust>0?1:choose(valid);
 g.last=g.r;
 if(t.act===1)t.claim=t.b.findIndex(x=>x<8);
 if(t.act===3){t.refused=t.give;t.give=-1}
}
const reserved=t=>t.act===1?t.claim:t.give;
function can(g,id){
 let t=g.t;
 return !g.pack&&!t.done&&g.hand.includes(id)&&t[slot(id)]<0&&
 !(id===5&&[1,3].includes(t.act)||id===10&&t.act<0||id===11&&t.act!==0||id===3&&g.hand.length<2)
}
function play(g,id,i=-1){
 if(!can(g,id)||id===3&&(i<0||i>=g.hand.length-1))return;
 let t=g.t;if(deck[id][3]&&!idx.includes(i))return;
 t[slot(id)]=id;g.hand.splice(g.hand.indexOf(id),1);
 if(id===0)t.peek=i;
 if(id===1)t.add=i;
 if(id===2)t.clue=choose(idx.filter(j=>t.b[j]>=8&&j!==t.peek));
 if(id===3){g.hand.splice(i,1);offer(g,'再来一份',[0,1,2,4,5,6,7,8,9,10,11],true)}
 if(id===4)t.oil=i;
 if(id===5)t.give=i;
 if(id===7||id===13){let n=id===7?12:24;t.heal=Math.min(n,g.p);g.p-=t.heal}
 if(id>=10&&id<=11){t.block=t.act;if(t.act===3)t.give=t.refused;t.act=-1}else react(g)
}
function pushed(t){
 const marked=t.oil>=0?t.oil:t.add;
 return t.act===2&&marked!==t.give?marked:-1
}
function adjustHeat(g,n){
 if(g.pack||g.t.done||g.r<4||g.r-(g.adjusted||0)<3||Math.abs(n)!==.5||heat(g)/(g.t.core===9?2:1)+n<1)return;
 g.adjusted=g.r;let t=g.t;t.adjust=n;
 let roll=Math.random(),up=n>0;t.odds+=up?.15:0;
 if(up&&roll<.35||up&&roll>=.85&&roll<.95){
 if(t.boil<0){t.boil=choose(idx);t.factor=roll<.35?2:4}
 t.event='暗火 · 一碗 ×'+t.factor
 }else if(up&&roll<.55||!up&&roll<.35){
 t.secret=t.boil>=0?t.boil:choose(idx);t.delta=up?6:-4;t.event=up?'辣椒沉底 · 一碗 +6':'清汤稀释 · 一碗 −4'
 }else if(up&&roll<.70){t.adjust+=.5;t.event='红油沸腾 · 再升 0.5'}
 else if(!up&&roll<.55){g.p=Math.max(0,g.p-5);t.event='冰凉解辣 · 你减 5'}
 else if(!up&&roll<.75){if(t.boil>=0){t.factor=2;t.event='锅心减至 ×2'}else{t.secret=choose(idx);t.delta=-4;t.event='锅底沉静 · 一碗 −4'}}
 else if(roll<(up?.85:.9)){t.odds+=up?.15:-.20;t.event=up?'知夏警觉':'知夏放松'}
 else{draw(g);t.event='意外补给 · 额外摸牌'}
 react(g)
}
function settle(g,p){
 let t=g.t;if(t.done||g.pack||!idx.includes(p)||p===reserved(t))return;
 let forced=pushed(t);if(forced>=0 && forced!==reserved(t))p=forced;
 const rest=idx.filter(i=>i!==p);
 // 知夏只看到查验、线索、公开加料和被技能揭开的碗
 const score=i=>((t.peek===i||t.claim===i?t.b[i]:t.clue===i?10:6)+(t.add===i?4:0))*(t.oil===i?2:1);
 let a=reserved(t);
 if(a<0)a=score(rest[0])===score(rest[1])?choose(rest):rest.sort((x,y)=>score(x)-score(y))[Math.random()<(g.a>=130?.92:.84)?0:1];
 let links=t.links,L=x=>links.push(x);
 function calc(i,me){
 let base=t.b[i],extra=me&&t.act===0?9:!me&&t.aux===11?18:0,m=1;
 if(t.add===i){extra+=4;if(t.oil===i){extra+=4}}
 if(t.oil===i){m=base===12?3:2;if(m===3)L('辣上加辣')}
 if(!me&&t.give===i&&t.peek===i&&base>=8){m*=1.5;L('精准投喂')}
 if(i===t.secret)extra+=t.delta;
 if(t.peek===i&&t.oil===i){extra+=3}
 if(t.give===i&&t.add===i){extra+=3;L('热情好客')}
 if(t.give===i&&t.clue===i){extra+=4;L('排除法')}
 if(t.give===i&&t.block===1){extra+=3;L('反客为主')}
 if(!me&&t.aux===11&&t.core===9){extra+=2;L('来而不往')}
 if(t.boil===i&&base+extra>0){m*=t.factor;L("锅心 ×"+t.factor)}
 let x=base+extra,k=x>0?heat(g):1;
 return {n:Math.min(199,Math.round(x*k*m)),text:"("+base+(extra?'+'+extra:'')+' ×'+m+' ×'+k,base,extra,m,k}
 }
 if(t.oil>=0&&t.oil!==p&&t.oil!==a)t.missed=true; if(t.oil>=0&&t.oil===t.peek)L('明知故辣');if(t.oil>=0&&t.oil===t.add)L('火上浇油');
 let u=calc(p,true),v=calc(a,false),x=u.n,y=v.n;
 if(t.aux===11)L('将计就计');if(t.block===1)L('截胡');
 if(t.core===8&&t.clue>=0&&p!==t.clue&&u.base<8){x-=3;L('有备无患')}else if(t.core===8&&p===t.clue){x=0;L("有备无患")}else if(t.core===8&&x>0){if(u.base===12)L('吃辣不怕');x=u.base===12?0:Math.round(x*.3)}
 if(t.core===7){if(t.add>=0){x-=4;L('冰火两重天')}if(u.base<0){x-=8;L('冰镇解辣')}}
 if((t.core===6||t.core===12&&u.base>=8)&&x>0){
 let ratio=t.core===12?.85:t.add===p||u.base===12||t.peek===p&&u.base>=8?.75:.5;
 if(ratio>.5)L(t.core===12?'绝地反击':t.add===p?'苦肉计':u.base===12?'红油奉还':'借刀杀人');
 let n=Math.round(x*ratio);x-=n;y+=n;t.transfer=n
 }
 y=Math.min(199,y);
 let act=t.block??t.act;
 if(act>=0)g.enemy.splice(g.enemy.indexOf(act),1);
 let heal=t.act===4?Math.min(g.a,20):0;
 g.p=Math.max(0,g.p+x);g.a=Math.max(0,g.a-heal+y);
 g.hot=v.base>=8?g.hot+1:0;g.streak=u.base>=8?g.streak+1:0;
 let award=(name,pool)=>{if(g.queue.length<2&&!g.queue.some(q=>q[0]===name))g.queue.push([name,pool])};
 if(g.streak>=2){award('连续受辣',[6,7,8,0]);g.streak=0}
 if(t.block!=null)award('反制成功',[0,4,5,10]);
 if(u.base===12&&t.peek!==p&&t.core!==8)award('冒险成功',[1,4,6,9]);
 if(!t.missed&&links.some(n=>pairs.some(p=>p[2]===n))){award('连招补给',[0,1,4,5]);g.combo=true}
 if(g.a>=65||y>=60)g.stage=Math.min(g.stage+1,g.a>=115?2:1);
 
 Object.assign(t,{done:true,p,a,x,y,u,v,healA:heal});
 g.record=Math.max(g.record,x,y);
 if(g.p>=g.limit||g.a>=180)g.end=g.p>=g.limit?g.a>=180?'平局':'知夏胜':'你赢了';
 else if(g.r===24)g.end=g.p*180===g.a*g.limit?'平局':g.p*180<g.a*g.limit?'你赢了':'知夏胜';
 g.log.push({r:g.r,x,y,p:g.p,a:g.a,links:[...links],act});
 return true
}
function next(g){if(g.t.done&&!g.end){g.r++;begin(g)}}
