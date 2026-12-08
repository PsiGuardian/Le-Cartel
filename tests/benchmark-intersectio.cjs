'use strict';
const C=require('../recherches/confluentia.js'),R=require('../recherches/rotatio.js'),I=require('../recherches/intersectio.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=(id,a=90)=>C.domain(id,[2,2,2],[1,1,1],a),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
for(const n of [8,16,32]){
 const ds=Array.from({length:n},(_,i)=>box(String(i))),es=ds.slice(1).map((d,i)=>({a:String(i),b:d.id,axisA:2,sideA:1,axisB:2,sideB:0}));
 const s=R.solve(ds,es),cache=I.pairCache(s.snapshot),t=R.update(s,box(String(n-1),-45)),local=()=>I.updateCache(cache,t.snapshot),full=()=>I.pairCache(t.snapshot),a=local(),b=full();assert.deepEqual(a.pairs,b.pairs);
 const timed=fn=>{const start=performance.now();const r=fn();assert.equal(r.pairs.size,n*(n-1)/2);return performance.now()-start;};for(let k=0;k<2;k++){timed(local);timed(full);}const x=[],y=[];for(let k=0;k<5;k++){if(k%2){y.push(timed(full));x.push(timed(local));}else{x.push(timed(local));y.push(timed(full));}}
 console.log(JSON.stringify({n,localMs:median(x),fullMs:median(y),localPairs:a.recomputed,fullPairs:b.recomputed}));
}
