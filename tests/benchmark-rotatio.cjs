'use strict';
const C=require('../recherches/confluentia.js'),R=require('../recherches/rotatio.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=(id,a=90)=>C.domain(id,[2,2,2],[1,1,1],a),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
for(const n of [16,64,128]){
 const ds=Array.from({length:n},(_,i)=>box(String(i))),es=ds.slice(1).map((d,i)=>({a:String(i),b:d.id,axisA:2,sideA:1,axisB:2,sideB:0})),s=R.solve(ds,es);
 for(const k of [n-1,0]){
  const d=box(String(k),45),a=R.update(s,d),b=R.rebuild(s,d);for(const [id,p] of a.poses){const r=R.residual(p,b.poses.get(id));assert.ok(r.rotation<1e-9&&r.translation<1e-9);}
  const reps=200,timed=fn=>{let sum=0;const t=performance.now();for(let i=0;i<reps;i++)sum+=fn().snapshot.domains.size;assert.equal(sum,reps*n);return performance.now()-t;},local=()=>R.update(s,d),full=()=>R.rebuild(s,d);
  for(let i=0;i<3;i++){timed(local);timed(full);}const x=[],y=[];for(let i=0;i<7;i++){if(i%2){y.push(timed(full));x.push(timed(local));}else{x.push(timed(local));y.push(timed(full));}}
  console.log(JSON.stringify({n,k,reps,localMs:median(x),fullMs:median(y),work:a.work,fullRelations:n-1,fullPoses:n-1,fullDomains:n}));
 }
}
