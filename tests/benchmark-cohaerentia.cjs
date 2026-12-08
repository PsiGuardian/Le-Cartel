'use strict';
const C=require('../recherches/confluentia.js'),H=require('../recherches/cohaerentia.js'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const box=(id,a=90)=>C.domain(id,[2,2,2],[1,1,1],a),median=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
for(const n of [16,64,128]){
 const ds=Array.from({length:n},(_,i)=>box(String(i))),es=ds.slice(1).map((d,i)=>({a:String(i),b:d.id,axisA:2,sideA:1,axisB:2,sideB:0}));
 const s=C.solve(ds,es),t=C.solve([...ds.slice(0,-1),box(String(n-1),45)],es),index=H.buildIndex(s),updated=H.refit(index,s,t),fresh=H.buildIndex(t);
 const q={lo:[-.1,-.1,n-1+.1],hi:[.9,.9,n-1+.2]};assert.deepEqual(H.query(updated,q).ids,H.query(fresh,q).ids);
 const repetitions=500,measure=fn=>{const start=performance.now();let count=0;for(let i=0;i<repetitions;i++)count+=fn().root.hi.length;assert.equal(count,3*repetitions);return performance.now()-start;};
 const refit=()=>H.refit(index,s,t),rebuild=()=>H.buildIndex(t);for(let i=0;i<3;i++){measure(refit);measure(rebuild);}const a=[],b=[];for(let i=0;i<9;i++){if(i%2){b.push(measure(rebuild));a.push(measure(refit));}else{a.push(measure(refit));b.push(measure(rebuild));}}
 console.log(JSON.stringify({n,repetitions,refitMs:median(a),rebuildMs:median(b),refitNodes:updated.rebuilt,fullNodes:2*n-1,visited:H.query(updated,q).visited}));
}
