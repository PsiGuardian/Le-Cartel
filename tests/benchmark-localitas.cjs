'use strict';
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=id=>C.domain(id,[2,2,2],[1,1,1],90),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
const snapshot=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
for(const n of [8,16,32]){
 const ds=Array.from({length:n},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i,0,0]),s=snapshot(ds,os),t=snapshot(ds,os.map((v,i)=>i===n-1?[i,.25,0]:v));
 // Pre-admit finer dyadic scale in the initial cache for an exact refit.
 const pre=snapshot(ds,os.map((v,i)=>i===n-1?[i,.75,0]:v)),initial=I.updateExterior(I.exterior(pre),s);
 const local=()=>I.updateExterior(initial,t),full=()=>I.exterior(t),global=()=>I.exterior(t,undefined,{reference:true}),a=local(),b=full(),c=global();assert.deepEqual(a.mesh,b.mesh);assert.deepEqual(a.mesh,c.mesh);assert.equal(a.refitted,true);assert.equal(a.recomputed,2);
 const timed=fn=>{const start=performance.now(),r=fn();assert.deepEqual(r.mesh.exactVolume,a.mesh.exactVolume);return performance.now()-start;};for(let k=0;k<3;k++){timed(local);timed(full);timed(global);}const x=[],y=[],z=[];for(let k=0;k<9;k++){const jobs=[[local,x],[full,y],[global,z]];for(let j=0;j<3;j++){const [f,out]=jobs[(k+j)%3];out.push(timed(f));}}
 console.log(JSON.stringify({n,localMs:median(x),fullMs:median(y),globalStitchMs:median(z),fragmentOwners:a.recomputed,stitchOwners:a.stitched,fullOwners:n,auditEdges:a.audit.work.edges,auditVertices:a.audit.work.vertices,fullEdges:b.audit.work.edges,fullVertices:b.audit.work.vertices,bvhNodes:a.index.rebuilt,bvhFullNodes:2*n-1,bvhVisited:a.visited,fullVisited:b.visited,mesh:a.mesh.topology}));
}
