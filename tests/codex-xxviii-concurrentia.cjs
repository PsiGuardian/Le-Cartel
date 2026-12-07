'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const N=3, eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 const independent=(a,b)=>!(a.w&b.w)&&!(a.w&b.r)&&!(b.w&a.r);
 const patch=(x,t)=>{const s=x.reduce((s,v,i)=>s+((t.r>>i)&1?BigInt(i+1)*v:0n),0n);return x.map((v,i)=>((t.w>>i)&1)?s+BigInt(i+1+t.id):v);};
 const merge=(x,a,b,A,B)=>x.map((v,i)=>((a.w>>i)&1)?A[i]:((b.w>>i)&1)?B[i]:v);
 let pairs=0,cases=0;
 for(let r=0;r<8;r++)for(let w=1;w<8;w++)for(let s=0;s<8;s++)for(let z=1;z<8;z++){
  const a={r,w,id:0},b={r:s,w:z,id:1};
  if(!independent(a,b))continue;
  pairs++;
  for(let k=0;k<27;k++){
   const x=Array.from({length:N},(_,i)=>BigInt(Math.floor(k/3**i)%3-1));
   const A=patch(x,a),B=patch(x,b),p=merge(x,a,b,A,B);
   assert(eq(patch(A,b),patch(B,a)),"commutation");
   assert(eq(p,patch(A,b)),"parallel snapshot merge");
   cases++;
  }
 }
 const tasks=[{r:1,w:1,id:0},{r:2,w:2,id:1},{r:3,w:4,id:2},{r:8,w:8,id:3},{r:12,w:16,id:4}];
 const edges=[];for(let i=0;i<tasks.length;i++)for(let j=i+1;j<tasks.length;j++)if(!independent(tasks[i],tasks[j]))edges.push([i,j]);
 const perms=a=>a.length===0?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]));
 const schedules=perms([0,1,2,3,4]).filter(p=>edges.every(([a,b])=>p.indexOf(a)<p.indexOf(b)));
 let orders=0;
 for(let k=0;k<243;k++){
  const x=Array.from({length:5},(_,i)=>BigInt(Math.floor(k/3**i)%3-1));
  const reference=tasks.reduce(patch,x);
  for(const p of schedules){assert(eq(p.reduce((v,i)=>patch(v,tasks[i]),x),reference),"topological equivalence");orders++;}
 }
 // Transfers generated on a common snapshot, aggregated exactly, no overdraw.
 let budgets=0;
 for(let E=0n;E<=12n;E++)for(let a=0n;a<=6n;a++)for(let b=0n;b<=6n;b++){
  if(a+b>E)continue;
  const x=[E,0n,0n],A=[-a,a,0n],B=[-b,0n,b];
  const add=(x,y)=>x.map((v,i)=>v+y[i]);
  const y=add(add(x,A),B);
  assert(eq(y,add(add(x,B),A)),"additive commutation");
  assert(y.every(v=>v>=0n)&&y.reduce((a,b)=>a+b,0n)===E,"joint budget");budgets++;
 }
 // Failure: disjoint writes with read-after-write conflict.
 const f=([x,y])=>[x+1n,y],g=([x,y])=>[x,x];
 assert(!eq(g(f([0n,0n])),f(g([0n,0n]))),"read-write conflict");
 // Snapshot vs sequential coupled transfers: order alters computed amounts.
 const transfer=(x,i,j)=>{const y=x.slice(),q=y[i];y[i]-=q;y[j]+=q;return y};
 assert(!eq(transfer(transfer([1n,0n,0n],0,1),1,2),transfer(transfer([1n,0n,0n],1,2),0,1)),"causal dependency");
 // Overlapping writes may commute but snapshot overwrite is wrong.
 const inc=x=>x+1n;assert(inc(inc(0n))===2n&&inc(0n)===1n,"shared writes require reduction");
 assert(4n+4n>6n,"independent approval exceeds budget");
 // Arithmetic order is observable in floating point.
 assert((1e16+(-1e16))+1!==1e16+((-1e16)+1),"floating-point nonassociativity");
 return {pairs,cases,edges,schedules:schedules.length,orders,budgets};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`CONCURRENTIA: ${r.pairs} independent task pairs, ${r.cases} state comparisons, ${r.orders} topological schedule comparisons, ${r.budgets} shared budgets.`);
