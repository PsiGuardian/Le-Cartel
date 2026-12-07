'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const range=n=>Array.from({length:n},(_,i)=>BigInt(i));
 let fixed=0,threshold=0,variable=0,interval=0,cache=0,amortization=0,pareto=0;
 for(const B of range(7))for(const R of range(7))for(const H of range(4))for(const F of range(9))for(const X of range(4)){
  const d=B-R-H,K=F+X;
  const n0=d>0n?(K+d-1n)/d:null,n1=d>0n?K/d+1n:null;
  if(d>0n){assert(n0*d>=K&&(n0===0n||(n0-1n)*d<K),"weak threshold");assert(n1*d>K&&(n1-1n)*d<=K,"strict threshold");threshold++;}
  for(const n of range(13)){
   const ref=n*B,opt=F+X+n*(R+H),g=n*d-K;
   assert(ref-opt===g,"fixed ledger");
   assert((g>0n)===(n1!==null&&n>=n1),"strict threshold iff");
   assert((g>=0n)===(d>0n?n>=n0:d===0n?K===0n:K===0n&&n===0n),"weak threshold iff");fixed++;
  }
 }
 // Costs vary independently across four events; retire at any prefix.
 for(let code=0;code<625;code++)for(const F of range(5))for(const X of range(3)){
  const delta=Array.from({length:4},(_,i)=>BigInt(Math.floor(code/5**i)%5-2));
  let base=0n,opt=F,g=-F;
  for(let n=0;n<=4;n++){
   assert(base-(opt+X)===g-X,"retirement ledger");variable++;
   if(n<4){base+=3n;opt+=3n-delta[n];g+=delta[n];}
  }
 }
 // Per-event cost bounds; independent bounded uncertainties enumerated.
 for(const F of range(4))for(const X of range(3))for(const b of range(4))for(const o of range(4))for(const n of range(5)){
  const low=n*(b-o-1n)-(F+1n)-(X+1n),high=n*(b+1n-o)-F-X;
  for(const db of range(2))for(const do_ of range(2))for(const df of range(2))for(const dx of range(2)){
   const actual=n*(b+db-o-do_)-(F+df)-(X+dx);
   assert(low<=actual&&actual<=high,"interval enclosure");
   assert(low<=0n||actual>0n,"certified profitable");
   assert(high>=0n||actual<0n,"certified deficit");interval++;
  }
 }
 // Cache hits/misses; setup+exit+maintenance held fixed during each batch.
 for(const B of range(6))for(const R of range(6))for(const L of range(3))for(const I of range(3))for(const K of range(5))for(const n of range(9))for(let h=0n;h<=n;h++){
  const g=n*B-(K+n*L+h*R+(n-h)*(B+I));
  const benefit=B-R+I,cost=K+n*(L+I);
  assert(g===h*benefit-cost,"cache ledger");
  if(benefit>0n)assert((g>0n)===(h>=cost/benefit+1n),"cache threshold");
  else assert(g<=0n,"no positive cache return");cache++;
 }
 // Recurring invalidation costs: compare per epoch vs global bookkeeping.
 for(const F of range(5))for(const X of range(3))for(const d of range(6))for(const a of range(5))for(const b of range(5)){
  const costs=[a,b].map(n=>n*d-F-X);
  assert(costs[0]+costs[1]===(a+b)*d-2n*(F+X),"two activation episodes");
  assert(costs[0]+costs[1]<=(a+b)*d-F-X,"restart penalty");amortization++;
 }
 // Pareto dominance in two additive resources; all positive linear weights.
 for(const a of range(5))for(const b of range(5))for(const c of range(5))for(const d of range(5)){
  if(a<=c&&b<=d&&(a<c||b<d)){for(const p of [1n,2n,3n])for(const q of [1n,2n,3n]){assert(p*a+q*b<p*c+q*d,"positive weights preserve dominance");pareto++;}}
 }
 // More operations removed, more total cost; early break-even not permanent.
 assert(10n-(2n+11n)<0n,"overhead exceeds saving");
 assert(5n-3n>0n&&5n-3n-4n<0n,"later invalidation reverses gain");
 // Time improves while memory worsens: no Pareto dominance.
 assert(5n<10n&&20n>10n,"resource tradeoff");
 // A hard accuracy constraint is independent of cost.
 const candidates=[{cost:1n,error:3n},{cost:4n,error:1n},{cost:6n,error:0n}];
 assert(candidates.filter(v=>v.error<=1n).reduce((a,b)=>a.cost<b.cost?a:b).cost===4n,"admissibility before cost");
 return {fixed,threshold,variable,interval,cache,amortization,pareto};
}
console.log('ECONOMIA:',qualify((c,m)=>assert.ok(c,m)));
