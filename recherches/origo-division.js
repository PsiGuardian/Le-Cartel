'use strict';
(function(){
// EXPLICATIO: symmetric lateral branches and downward continuation in inherited angular frames.
const LIMIT=8,UNIT=2n*3n**BigInt(LIMIT-1),HALF=UNIT/2n;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const X=[1n,0n,0n],DOWN=[0n,-1n,0n];
function initial(){return {tick:0,nextId:1,segments:[{id:0,parent:null,generation:0,a:[0n,0n,0n],b:[UNIT,0n,0n],direction:X.slice(),reference:null,energy:UNIT,status:'active'}],events:[]};}
function divide(s,twist=false){
 if(typeof twist!=='boolean')throw new RangeError('Plan invalide');if(s.tick>=LIMIT)throw new RangeError('Budget expérimental atteint');
 const tick=s.tick+1;let nextId=s.nextId,events=[],segments=[];
 const make=(p,a,d,ref,energy,status,length=HALF)=>({id:nextId++,parent:p.id,generation:tick,a:a.slice(),b:add(a,mul(d,length)),direction:d.slice(),reference:ref.slice(),energy,status});
 for(const p of s.segments){if(p.status!=='active'){segments.push(p);continue;}
  if(tick===1){const a=make(p,p.a,X,DOWN,p.energy/2n,'maintained',UNIT),b=make(p,add(p.a,mul(X,HALF)),DOWN,X,p.energy/2n,'active');segments.push(a,b);events.push({parent:p.id,children:[a.id,b.id],kind:'opening',energyBefore:p.energy});continue;}
  const d=twist&&tick>=3?cross(p.direction,p.reference):X;
  if(dot(d,d)!==1n||dot(d,DOWN)!==0n||(twist&&tick>=3&&dot(d,p.direction)!==0n))throw new RangeError('Repère local invalide');
  const e=p.energy/3n;if(e*3n!==p.energy)throw new RangeError('Stock indivisible');
  const a=make(p,p.b,d,DOWN,e,'active'),b=make(p,p.b,mul(d,-1n),DOWN,e,'active'),c=make(p,p.b,DOWN,d,e,'active');
  segments.push({...p,energy:0n,status:'trace'},a,b,c);events.push({parent:p.id,children:[a.id,b.id,c.id],kind:'unfolding',twist:twist&&tick>=3,energyBefore:p.energy});
 }
 return {tick,nextId,segments,events:[...s.events,...events]};
}
function observe(s){const energy=s.segments.reduce((a,p)=>a+p.energy,0n),active=s.segments.filter(p=>p.status==='active'),directions=s.segments.map(p=>sub(p.b,p.a));let rank=0,u=null,n=null;
 for(const v of directions){if(dot(v,v)===0n)continue;if(!u){u=v;rank=1;continue;}if(!n){const w=cross(u,v);if(dot(w,w)!==0n){n=w;rank=2;}continue;}if(dot(n,v)!==0n){rank=3;break;}}
 return {energy,active:active.length,activeEnergy:active.reduce((a,p)=>a+p.energy,0n),rank,conserved:energy===UNIT};
}
const api={initial,divide,observe,UNIT,LIMIT};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.OrigoDivision=api;
})();
