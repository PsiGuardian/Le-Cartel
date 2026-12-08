'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js');
const box=(id,l=[1,1,1],a=90)=>C.domain(id,[2,2,2],l,a);
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const ownerFaces=e=>I.exterior(e.snapshot,e.ids,{materialize:false}).delta.owners;
const coord=(key,k)=>{const a=key.split(',').map(BigInt);return Number(a[k])/Number(a[3]);};
function signedArea(loop,x=0,y=1){return loop.reduce((s,k,i)=>{const j=loop[(i+1)%loop.length];return s+coord(k,x)*coord(j,y)-coord(k,y)*coord(j,x);},0)/2;}
test('CONSOLIDATIO: coincident and partially coincident exterior provenance',()=>{
 const ds=['a','b','c'].map(x=>box(x)),s=snap(ds,[[0,0,0],[0,0,0],[0,0,0]]),e=I.exterior(s,undefined,{materialize:false});
 assert.equal(e.fragments.get('a').length,6);assert.equal(e.fragments.get('b').length,0);assert.equal(e.fragments.get('c').length,0);
 for(const f of e.fragments.get('a'))assert.deepEqual(f.provenance,[['a',f.face],['b',f.face],['c',f.face]]);
 const t=snap(ds,[[0,0,0],[.5,0,0],[3,0,0]]),u=I.updateExterior(e,t),a=u.fragments.get('a');assert.ok(a.some(f=>f.provenance.length===2));assert.ok(a.some(f=>f.provenance.length===1));assert.ok(u.fragments.get('b').every(f=>f.provenance.length===1));
 assert.deepEqual(I.materializeExterior(u),I.exterior(t).mesh);assert.deepEqual(ownerFaces(u),I.exterior(t,undefined,{materialize:false}).delta.owners);
});
test('CONSOLIDATIO: temporal source identities and JSON differential consumer replay',()=>{
 const ds=Array.from({length:8},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i*3,0,0]);let s=snap(ds,os),e=I.exterior(s,undefined,{materialize:false}),receiver=new Map(),revision=null;
 function apply(d){d=JSON.parse(JSON.stringify(d));assert.equal(d.baseRevision,revision);for(const r of d.owners)receiver.set(r.id,r);revision=d.revision;}
 apply(e.delta);const before=receiver.get('7');assert.equal(e.mesh,null);assert.equal(receiver.size,8);
 for(const x of [22,23,20,20]){const origins=os.map((o,i)=>i===7?[x,0,0]:o);s=snap(ds,origins);const next=I.updateExterior(e,s);apply(next.delta);assert.equal(next.mesh,null);assert.deepEqual([...receiver.values()],ownerFaces(next));assert.deepEqual(I.materializeExterior(next),I.exterior(s).mesh);assert.deepEqual(next.summary.exactVolume,I.exterior(s).mesh.exactVolume);assert.equal(next.delta.owners.length,x===20&&e.snapshot.origins.get('7')[0]===20?0:1);e=next;}
 assert.deepEqual(receiver.get('7').faces.map(f=>f.sourceId),before.faces.map(f=>f.sourceId));assert.ok(receiver.get('7').faces.every(f=>!before.faces.some(g=>g.fragmentKey===f.fragmentKey)));assert.equal(e.delta.owners.length,0);
});
test('CONSOLIDATIO: coplanar patches combine adjacent cubes, preserve provenance and orient contours',()=>{
 const ds=['a','b'].map(x=>box(x)),e=I.exterior(snap(ds,[[0,0,0],[1,0,0]])),patches=I.planarPatches(e);
 assert.equal(e.mesh.faces.length,10);assert.equal(patches.length,6);near(patches.reduce((s,p)=>s+p.area,0),10);assert.equal(patches.reduce((s,p)=>s+p.members.length,0),10);assert.equal(patches.filter(p=>p.members.length===2).length,4);assert.ok(patches.every(p=>p.loops.length===1));
 const top=patches.find(p=>p.plane==='0,0,1,1');near(signedArea(top.loops[0]),2);assert.equal(new Set(top.members.flatMap(f=>f.provenance.map(p=>p[0]))).size,2);
});
test('CONSOLIDATIO: planar ring retains inner contour and cavities remain separate',()=>{
 const ds=[box('a',[3,1,1]),box('b',[3,1,1]),box('c'),box('d')],os=[[0,0,0],[0,2,0],[0,1,0],[2,1,0]],e=I.exterior(snap(ds,os)),patches=I.planarPatches(e),top=patches.find(p=>p.plane==='0,0,1,1');
 assert.equal(top.loops.length,2);assert.deepEqual(top.loops.map(l=>signedArea(l)).sort((a,b)=>a-b),[-1,9]);near(top.area,8);near(e.mesh.volume,8);near(patches.reduce((s,p)=>s+p.area,0),e.mesh.area);
 const lengths=[[3,3,1],[3,3,1],[3,1,1],[3,1,1],[1,1,1],[1,1,1]],origins=[[0,0,0],[0,0,2],[0,0,1],[0,2,1],[0,1,1],[2,1,1]],cavity=I.exterior(snap(lengths.map((l,i)=>box(String(i),l)),origins)),p=I.planarPatches(cavity);near(p.reduce((s,v)=>s+v.area,0),60);assert.equal(p.length,12);assert.equal(cavity.mesh.topology.euler,4);
});
test('CONSOLIDATIO: separate folded surface layer, covered and exposed fragments',()=>{
 const a=box('a',[1,1,1],0),b=box('b'),c=box('c'),s=snap([a,b,c],[[0,0,0],[.5,.25,-.5],[1,.25,-.5]]),layer=I.surfaceLayer(s,'a',['b','c']);
 near(layer.area,2);near(layer.exposedArea,.875);assert.ok(layer.fragments.some(f=>f.coveredBy.length===2));assert.ok(layer.fragments.some(f=>f.coveredBy.length===0));
 const free=I.surfaceLayer(s,'a');near(free.exposedArea,2);assert.equal(free.fragments.length,1);const bad={...a,basis:[[1,0,0],[0,1,0],[1,0,2**-52]]};assert.equal(I.surfaceLayer(snap([bad,b],[[0,0,0],[0,0,0]]),'a',['b']).status,'uncertain-folded-basis');assert.throws(()=>I.surfaceLayer(s,'b',['a']));
});
test('CONSOLIDATIO: 128 connected domains, exact volume, patch count and sparse update',()=>{
 const ds=Array.from({length:128},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i,0,0]),s=snap(ds,os),e=I.exterior(s,undefined,{materialize:false});assert.deepEqual(e.summary.exactVolume,{n:128n,d:1n});near(e.summary.area,514);assert.equal(e.summary.topology.nonManifold,0);assert.equal(I.planarPatches(e).length,6);
 const t=snap(ds,os.map((v,i)=>i===127?[127,.25,0]:v)),u=I.updateExterior(e,t);assert.equal(u.recomputed,2);assert.equal(u.stitched,3);assert.equal(u.delta.owners.length,3);assert.deepEqual(I.materializeExterior(u),I.exterior(t).mesh);assert.deepEqual(u.summary.exactVolume,{n:128n,d:1n});
});
test('CONSOLIDATIO: optional adaptive BVH rebuild improves measured query visits',()=>{
 const n=32,ds=Array.from({length:n},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i*3,0,0]),s=snap(ds,os),e=I.exterior(s,undefined,{materialize:false});
 const t=snap(ds,ds.map((_,i)=>[((i*7)%n)*3,0,0])),u=I.updateExterior(e,t,{rebalance:true}),v=I.updateExterior(e,t);assert.equal(u.rebalanced.attempted,true);assert.equal(u.rebalanced.accepted,true);assert.ok(u.rebalanced.rebuildVisits<u.rebalanced.refitVisits);assert.equal(u.refitted,false);assert.deepEqual(u.neighbors,v.neighbors);assert.deepEqual(I.materializeExterior(u),I.exterior(t).mesh);assert.equal(v.rebalanced.attempted,false);assert.deepEqual(u.delta,v.delta);
 const no=I.updateExterior(u,t,{rebalance:true});assert.equal(no.rebalanced.attempted,false);assert.equal(no.index.root,u.index.root);
});
test('CONSOLIDATIO: signed volume of merged planar loops matches exact oblique unions',()=>{
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
 const frac=(n,d)=>{const g=gcd(n,d);return {n:n/g,d:d/g};},add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d);
 function volume(patches){let v={n:0n,d:1n};for(const p of patches)for(const l of p.loops){const [a,...rest]=l.map(k=>k.split(',').map(BigInt));for(let j=0;j+1<rest.length;j++){const b=rest[j],c=rest[j+1],det=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);v=add(v,frac(det,6n*a[3]*b[3]*c[3]));}}return v;}
 for(let i=0;i<12;i++){const ds=['a','b','c'].map(x=>box(x));ds[1]={...ds[1],basis:[[1,0,0],[0,1,0],[(i%5-2)/4,0,1]]};ds[2]={...ds[2],basis:[[1,(i%3-1)/2,0],[0,1,0],[0,(i%4-2)/4,1]]};const e=I.exterior(snap(ds,[[0,0,0],[(i%4-1)/4,.25,.25],[.5,(i%3-1)/4,-.25]]),undefined,{materialize:false});assert.deepEqual(volume(I.planarPatches(e)),e.summary.exactVolume);}
});
test('CONSOLIDATIO: dense-to-delta reset and explicit removal of hidden owner faces',()=>{
 const ds=['a','b'].map(x=>box(x)),s=snap(ds,[[0,0,0],[3,0,0]]),dense=I.exterior(s),sparse=I.updateExterior(dense,s,{materialize:false});assert.equal(sparse.delta.baseRevision,null);assert.equal(sparse.delta.owners.length,2);
 const t=snap(ds,[[0,0,0],[0,0,0]]),u=I.updateExterior(sparse,t);assert.equal(u.delta.baseRevision,sparse.revision);assert.deepEqual(u.delta.owners.find(r=>r.id==='b').faces,[]);assert.equal(u.delta.owners.find(r=>r.id==='a').faces.length,6);assert.deepEqual(I.materializeExterior(u),I.exterior(t).mesh);
});
