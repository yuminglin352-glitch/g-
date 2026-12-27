const assert=require('node:assert');
let seed=563;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function fixture(){let g=start();g.surge=[];g.r=13;g.t.b=[12,8,2];g.hand=[1,4,10];return g}
let z=fixture();play(z,1,0);play(z,4,0);z.t.act=2;z.enemy=[2];settle(z,1);assert.equal(z.t.x,120);
z=fixture();z.hand=[0,5];play(z,0,0);play(z,5,0);settle(z,2);assert.equal(z.t.y,36);
z=fixture();z.hand=[10,4];z.t.act=2;z.enemy=[2];play(z,10);play(z,4,0);settle(z,1);assert.equal(z.t.p,1);assert.equal(z.enemy.length,0);
for(let style of ['均衡','冒险','随机','联动优先']){
let wins=0,burst=0,rounds=0,flip=0,lead=0,combo=0,dual=0,hit=0;
for(let game=0;game<10000;game++){
let g=start(),ahead;
while(!g.end){
 let t=g.t,random=style==='随机';
 while(g.pack){let rank=i=>[6,5,3,1,9,7,8,6,6,8,4,3,10,10][i]+Math.random()*6;
 take(g,g.pack.options.length===1?0:random?choose([0,1]):+(rank(g.pack.options[1])>rank(g.pack.options[0])),g.hand.length>=4?0:-1)}
 if(g.r>=4&&g.r-(g.adjusted||0)>=3&&(style==='冒险'||Math.random()<.55)){adjustHeat(g,style==='冒险'||g.p<100?.5:-.5)}
 while(g.pack)take(g,0,g.hand.length>=4?0:-1);let target=choose(idx);
 let duo=style==='联动优先'&&pairs.find(([x,y])=>can(g,x)&&can(g,y));
 if(duo){
 if(duo[0]===10&&t.act===1)target=choose(idx.filter(i=>i!==t.claim));
 play(g,duo[0],target);if(duo[0]===2)target=t.clue;
 play(g,duo[1],target)
 }
 for(let id of (random?[...g.hand]:[10,11,0,1,2,12,13,6,4,5,9,8,7,3])){
 if(can(g,id)&&(random||g.hand.length>=2||Math.random()<.67)){
 play(g,id,id===3?0:target);while(g.pack)take(g,0,g.hand.length===4?0:-1)
 }}
 let options=idx.filter(i=>reserved(t)!==i);
 let safe=options.filter(i=>i!==t.oil&&i!==t.add&&i!==t.clue&&!(t.peek===i&&t.b[i]>=8));
 let pick=duo&&[6,8].includes(t.core)&&options.includes(target)?target:random?choose(options):choose(safe.length?safe:options);
 assert(settle(g,pick));assert(t.p!==t.a&&g.hand.length<=4&&g.enemy.length<=2&&Number.isFinite(g.p+g.a));
 if(g.r===5)ahead=g.p*180<g.a*g.limit;
 hit+=+(t.links.some(n=>pairs.some(p=>p[2]===n))&&(t.oil<0||[t.p,t.a].includes(t.oil)));dual+=+t.links.some(n=>pairs.some(p=>p[2]===n));combo+=t.links.filter(n=>!n.includes("锅心")).length;next(g)
}
wins+=+(g.end==='你赢了');burst+=+(g.record>=99);rounds+=g.r;if(ahead){lead++;flip+=+(g.end==='知夏胜')}
}
console.log(style,{wins,burst,rounds:rounds/10000,flip,lead,combo:combo/10000,dual:dual/10000,hit:hit/10000})}
z=fixture();z.hand=[1,5];z.t.act=2;z.enemy=[2];play(z,1,0);play(z,5,0);assert.equal(pushed(z.t),-1);settle(z,2);assert.equal(z.t.a,0)
z=fixture();z.t.boil=0;z.hand=[6];play(z,6);settle(z,0);assert.equal(z.t.transfer,108);assert.equal(z.t.x,36)
z=fixture();z.t.boil=0;z.hand=[8];play(z,8);settle(z,0);assert.equal(z.t.x,0)
z=fixture();adjustHeat(z,-.5);assert.equal(heat(z),1.5);adjustHeat(z,.5);assert.equal(heat(z),1.5)
z=fixture();z.p=121;z.a=145;begin(z);assert(z.pack.options.includes(12)&&z.t.act===4);take(z,0,1);assert.equal(z.hand.length,4)
z=fixture();z.r=24;z.p=149;z.a=179;settle(z,0);assert.equal(z.end,'平局')
console.log('规则断言通过')
for(let i=0;i<3;i++){
 z=fixture();z.t.boil=i;z.t.b=[8,8,2];seed=13;settle(z,0);assert.equal(z.t.a,1)
}
z=fixture();z.t.act=1;z.t.claim=2;z.enemy=[1];z.hand=[10,5];play(z,10);play(z,5,0);settle(z,2);assert(z.t.links.includes('反客为主'))
