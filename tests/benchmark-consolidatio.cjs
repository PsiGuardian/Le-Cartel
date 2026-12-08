'use strict';
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=id=>C.domain(id,[2,2,2],[1,1,1],90),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const bytes=v=>Buffer.byteLength(JSON.stringify(v));
function heap(fn){if(!global.gc)return null;const measures=[];for(let j=0;j<3;j++){global.gc();const before=process.memoryUsage().heapUsed;globalThis.retainedBoundaryCaches=Array.from({length:16},fn);global.gc();const after=process.memoryUsage().heapUsed;assert.equal(globalThis.retainedBoundaryCaches.length,16);assert.ok(globalThis.retainedBoundaryCaches[15].summary.topology.faces>0);delete globalThis.retainedBoundaryCaches;measures.push((after-before)/16);}return median(measures);}
for(const n of [32,64,128]){
 const ds=Array.from({length:n},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i,0,0]),s=snap(ds,os),pre=snap(ds,os.map((v,i)=>i===n-1?[i,.75,0]:v)),t=snap(ds,os.map((v,i)=>i===n-1?[i,.25,0]:v));
 const a=I.updateExterior(I.exterior(pre),s),b=I.updateExterior(I.exterior(pre,undefined,{materialize:false}),s),dense=()=>I.updateExterior(a,t),sparse=()=>I.updateExterior(b,t),full=()=>I.exterior(t),x=dense(),y=sparse(),z=full();assert.equal(y.refitted,true);assert.equal(y.mesh,null);assert.deepEqual(x.mesh,z.mesh);assert.deepEqual(I.materializeExterior(y),z.mesh);
 const fresh=I.exterior(t,undefined,{materialize:false}),patches=I.planarPatches(y);assert.equal(y.delta.owners.length,3);const timed=fn=>{const start=performance.now(),r=fn();assert.deepEqual(r.summary.exactVolume,z.summary.exactVolume);return performance.now()-start;};for(let k=0;k<3;k++){timed(dense);timed(sparse);timed(full);}const d=[],l=[],f=[];for(let k=0;k<9;k++){const jobs=[[dense,d],[sparse,l],[full,f]];for(let j=0;j<3;j++){const [fn,out]=jobs[(k+j)%3];out.push(timed(fn));}}
 console.log(JSON.stringify({n,denseMs:median(d),sparseMs:median(l),fullMs:median(f),denseHeapBytes:heap(dense),sparseHeapBytes:heap(sparse),deltaBytes:bytes(y.delta),fullMessageBytes:bytes(fresh.delta),faces:y.summary.topology.faces,patches:patches.length,owners:y.delta.owners.length}));
}
