'use strict';
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=id=>C.domain(id,[1,1,1],[1,1,1],90),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
function heap(fn){if(!global.gc)return null;const m=[];for(let i=0;i<3;i++){global.gc();const before=process.memoryUsage().heapUsed;globalThis.retainedTransmissio=Array.from({length:8},fn);global.gc();const after=process.memoryUsage().heapUsed;assert.equal(globalThis.retainedTransmissio.length,8);assert.ok(globalThis.retainedTransmissio[7].mesh.indices.length>0);delete globalThis.retainedTransmissio;m.push((after-before)/8);}return median(m);}
for(const side of [3,4,5]){
 const n=side**3,ds=Array.from({length:n},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i%side,Math.floor(i/side)%side,Math.floor(i/(side*side))]),s=snap(ds,os),t=snap(ds,os.map((v,i)=>i===n-1?[v[0]+.25,v[1],v[2]]:v)),pre=snap(ds,os.map((v,i)=>i===n-1?[v[0]+.75,v[1],v[2]]:v));
 const prior=I.exterior(pre,undefined,{materialize:false}),initial=I.updateExterior(prior,s),p=I.transmissio(initial,null,{stream:'bench'}),receiver=I.receiveRegions(null,JSON.stringify(p.delta));
 const project=r=>I.projectTriangles([...r.regions.values()].flat().flatMap(v=>I.triangulateRegion(v,{simplify:true})),{maxError:1e-6});
 const run=local=>{const b=local?I.updateExterior(initial,t):{...I.exterior(t,undefined,{materialize:false}),revision:initial.revision+1},state=I.transmissio(b,p),json=JSON.stringify(state.delta),received=I.receiveRegions(receiver,json),mesh=project(received);return {state,received,mesh,bytes:Buffer.byteLength(json)};};
 const local=()=>run(true),full=()=>run(false),a=local(),b=full();assert.deepEqual(a.state.regions,b.state.regions);assert.deepEqual(a.received.regions,b.received.regions);assert.deepEqual(a.mesh,b.mesh);assert.deepEqual(a.state.state.boundary.summary.exactVolume,b.state.state.boundary.summary.exactVolume);
 const time=fn=>{const start=performance.now(),r=fn();assert.equal(r.mesh.indices.length,a.mesh.indices.length);return performance.now()-start;};for(let k=0;k<2;k++){time(local);time(full);}const x=[],y=[];for(let k=0;k<7;k++){if(k%2){y.push(time(full));x.push(time(local));}else{x.push(time(local));y.push(time(full));}}
 const oldCount=[...a.state.regions.values()].flat().reduce((s,r)=>s+I.triangulateRegion(r).length,0);
 console.log(JSON.stringify({n,localMs:median(x),fullMs:median(y),localHeapBytes:heap(local),fullHeapBytes:heap(full),localBytes:a.bytes,fullBytes:b.bytes,planes:a.state.delta.replacements.length,fullPlanes:b.state.delta.replacements.length,triangles:a.mesh.indices.length/3,previousTriangles:oldCount,owners:a.state.state.work.owners,exactVolume:String(a.state.state.boundary.summary.exactVolume.n)+'/'+String(a.state.state.boundary.summary.exactVolume.d)}));
}
