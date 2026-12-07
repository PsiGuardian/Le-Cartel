'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const states=[];
 for(let x=0n;x<4n;x++)for(let y=0n;y<4n;y++)for(let s=0;s<2;s++)for(let v=1n;v<=2n;v++)for(let t=0n;t<4n;t++)for(let noise=0;noise<2;noise++)states.push({x,y,s,v,t,noise});
 const phase=z=>z.t%2n;
 const F=z=>z.v*(z.s?z.x:z.y)+phase(z);
 const key=z=>[z.v,z.s,z.s?z.x:z.y,phase(z)].join(":");
 // Complete read trace includes the branch selector, rule version, phase and selected input.
 const trace=z=>[["v",z.v],["s",z.s],["phase",phase(z)],[z.s?"x":"y",z.s?z.x:z.y]];
 const valid=(tr,z)=>tr.every(([k,v])=>(k==="phase"?phase(z):z[k])===v);
 const cache=new Map();let hits=0,misses=0,checks=0,accepted=0;
 for(const z of states){
  const k=key(z);
  if(cache.has(k))hits++;else{cache.set(k,F(z));misses++;}
  assert(cache.get(k)===F(z),"cache exactness");
  const tr=trace(z);
  for(const w of states){const ok=valid(tr,w);assert(ok===(key(z)===key(w)),"trace-key equivalence");if(ok){assert(F(z)===F(w),"trace validity");accepted++;}checks++;}
 }
 const z={x:2n,y:1n,s:1,v:1n,t:0n,noise:0};
 assert(F(z)!==F({...z,v:2n}),"rule version");
 assert(F(z)!==F({...z,s:0}),"selector");
 assert(F(z)!==F({...z,t:1n}),"time phase");
 assert(valid(trace(z),{...z,y:99n,noise:1,t:2n}),"irrelevant change");
 // A deliberately colliding index is not evidence of key equality.
 const bucket=new Map();const weak=()=>0;
 for(const w of [z,{...z,v:2n}]){
  const k=key(w),h=weak(k),entries=bucket.get(h)||[];
  let e=entries.find(e=>e.k===k);if(!e){e={k,value:F(w)};entries.push(e);bucket.set(h,entries);}
  assert(e.value===F(w),"collision-safe lookup");
 }
 assert(bucket.get(0).length===2,"distinct complete keys in one bucket");
 // C4 canonicalization: choose representative with lexicographically smallest components.
 const rot=([x,y],k)=>{for(let i=0;i<k;i++)[x,y]=[-y,x];return [x,y]};
 const eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const V=([x,y])=>{const n=x*x+y*y;return [n*x-y,n*y+x];};
 const vc=new Map();let vectors=0,vectorHits=0;
 for(let x=-4n;x<=4n;x++)for(let y=-4n;y<=4n;y++){
  const p=[x,y],candidates=Array.from({length:4},(_,k)=>({r:rot(p,k),k}));
  candidates.sort((a,b)=>a.r[0]<b.r[0]?-1:a.r[0]>b.r[0]?1:a.r[1]<b.r[1]?-1:a.r[1]>b.r[1]?1:a.k-b.k);
  const {r,k}=candidates[0],id=r.join(":");
  if(vc.has(id))vectorHits++;else vc.set(id,V(r));
  assert(eq(rot(vc.get(id),(4-k)%4),V(p)),"oriented reconstruction");
  for(let j=0;j<4;j++)assert(eq(V(rot(p,j)),rot(V(p),j)),"equivariance");
  vectors++;
 }
 // Cached proposal cannot authorize two commits of the same transaction, or ignore current budget.
 let stock=6n,credit=0n;const committed=new Set(),proposal=4n;
 function commit(id){if(committed.has(id)||proposal>stock)return false;stock-=proposal;credit+=proposal;committed.add(id);return true;}
 assert(commit("a"),"first commit");assert(!commit("a"),"duplicate");assert(!commit("b"),"stale budget");assert(stock+credit===6n,"ledger");
 // A cached child value cannot hide a change to its dependencies.
 const child=(x,v)=>v*x,parent=y=>y+1n;
 assert(parent(child(2n,1n))!==parent(child(2n,2n)),"transitive dependency");
 return {states:states.length,hits,misses,checks,accepted,vectors,vectorHits,vectorMisses:vc.size};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('MEMORIA:',r);
