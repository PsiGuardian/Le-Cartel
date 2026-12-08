'use strict';
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=id=>C.domain(id,[2,2,2],[1,1,1],90),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
for(const side of [3,4,5]){
 const n=side**3,ds=Array.from({length:n},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i%side,Math.floor(i/side)%side,Math.floor(i/(side*side))]);
 const s=I.persistentBoundary(I.exterior(snap(ds,os),undefined,{materialize:false})),t=I.updateExterior(s.boundary,snap(ds,os.map((v,i)=>i===n-1?[v[0]+.25,v[1],v[2]]:v))),local=()=>I.persistentBoundary(t,s),full=()=>I.persistentBoundary(t,s,{rebuildPlanes:true}),a=local(),b=full();assert.deepEqual(a.regions,b.regions);assert.deepEqual(a.events,b.events);assert.deepEqual(a.retired,b.retired);
 const time=fn=>{const start=performance.now(),p=fn();assert.equal(p.regions.size,a.regions.size);return performance.now()-start;};for(let k=0;k<3;k++){time(local);time(full);}const x=[],y=[];for(let k=0;k<9;k++){if(k%2){y.push(time(full));x.push(time(local));}else{x.push(time(local));y.push(time(full));}}
 console.log(JSON.stringify({n,localMs:median(x),fullMs:median(y),owners:a.work.owners,comparisons:a.work.comparisons,localPlanes:a.work.planes,fullPlanes:b.work.planes,localBytes:Buffer.byteLength(JSON.stringify(a.delta)),fullBytes:Buffer.byteLength(JSON.stringify(b.delta)),triangles:[...a.regions.values()].flat().flatMap(I.triangulateRegion).length}));
}
