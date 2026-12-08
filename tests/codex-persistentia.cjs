'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js');
const box=(id,l=[1,1,1],a=90)=>C.domain(id,[2,2,2],l,a);
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const start=(ds,os)=>I.persistentBoundary(I.exterior(snap(ds,os),undefined,{materialize:false}));
const advance=(s,ds,os)=>I.persistentBoundary(I.updateExterior(s.boundary,snap(ds,os)),s);
const source=(p,id,face)=>[...p.records.values()].flat().filter(r=>r.record.provenance.some(([a,b])=>a===id&&b===face));
const compare=p=>{const strip=({lineageId,...r})=>r,ps=[...p.regions.values()].flat().map(r=>({...r,members:r.members.map(strip)}));assert.deepEqual(ps,I.planarPatches(p.boundary));};
test('PERSISTENTIA: source-chart continuation under translation and deformation, no-op reuse',()=>{
 const ds=[box('a'),box('b')],s=start(ds,[[0,0,0],[4,0,0]]),t=advance(s,[ds[0],box('b',[2,1,1],45)],[[0,0,0],[6,0,0]]);
 assert.equal(t.work.owners,1);assert.equal(t.events.length,6);assert.ok(t.events.every(e=>e.kind==='continue'));assert.deepEqual(t.records.get('b').map(r=>r.id),s.records.get('b').map(r=>r.id));assert.equal(t.records.get('a'),s.records.get('a'));compare(t);
 const u=advance(t,[ds[0],t.boundary.snapshot.domains.get('b')],[[0,0,0],[6,0,0]]);assert.equal(u.work.owners,0);assert.equal(u.work.planes,0);assert.equal(u.delta.replacements.length,0);assert.deepEqual(u.events,[]);assert.throws(()=>I.persistentBoundary(t.boundary,t),/revision/);
});
test('PERSISTENTIA: split and merge retire ambiguous identities and preserve parent links',()=>{
 const ds=[box('a',[3,1,1]),box('b')],s=start(ds,[[0,0,0],[7,0,0]]),old=source(s,'a',4)[0],t=advance(s,ds,[[0,0,0],[1,0,1]]),now=source(t,'a',4);
 assert.equal(now.length,2);assert.ok(t.retired.includes(old.id));for(const r of now){const e=t.events.find(e=>e.id===r.id);assert.equal(e.kind,'split');assert.deepEqual(e.parents,[old.id]);assert.notEqual(r.id,old.id);}
 const u=advance(t,ds,[[0,0,0],[7,0,0]]),merged=source(u,'a',4);assert.equal(merged.length,1);const e=u.events.find(e=>e.id===merged[0].id);assert.equal(e.kind,'merge');assert.deepEqual(e.parents,now.map(r=>r.id).sort());assert.ok(now.every(r=>u.retired.includes(r.id)));compare(t);compare(u);
});
test('PERSISTENTIA: common provenance survives ownership change, no fabricated match across disjoint sources',()=>{
 const ds=[box('a'),box('b')],s=start(ds,[[0,0,0],[0,0,0]]),old=source(s,'b',4)[0],t=advance(s,ds,[[4,0,0],[0,0,0]]),a=source(t,'a',4)[0],b=source(t,'b',4)[0];
 assert.ok(t.retired.includes(old.id));for(const r of [a,b])assert.deepEqual(t.events.find(e=>e.id===r.id).parents,[old.id]);assert.notEqual(a.id,b.id);compare(t);
});
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function volume(triangles){let n=0n,d=1n;for(const t of triangles){const [a,b,c]=t.vertexKeys.map(k=>k.split(',').map(BigInt)),x=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]),y=6n*a[3]*b[3]*c[3];n=n*y+x*d;d*=y;const g=gcd(n,d);n/=g;d/=g;}return {n,d};}
function triangleArea(t){const [a,b,c]=t.vertexKeys.map(k=>{const v=k.split(',').map(BigInt);return v.slice(0,3).map(x=>Number(x)/Number(v[3]));}),u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);return Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])/2;}
test('PERSISTENTIA: triangulation of annulus preserves hole, provenance and exact volume',()=>{
 const ds=[box('a',[3,1,1]),box('b',[3,1,1]),box('c'),box('d')],p=start(ds,[[0,0,0],[0,2,0],[0,1,0],[2,1,0]]),regions=[...p.regions.values()].flat(),triangles=regions.flatMap(I.triangulateRegion);const top=regions.find(r=>r.plane==='0,0,1,1');assert.equal(top.loops.length,2);assert.ok(Math.abs(I.triangulateRegion(top).reduce((s,t)=>s+triangleArea(t),0)-8)<1e-10);assert.ok(triangles.every(t=>triangleArea(t)>0&&t.provenance.length&&t.lineageId));assert.deepEqual(volume(triangles),{n:8n,d:1n});
 const counts=new Map();for(const t of triangles)for(let i=0;i<3;i++){const a=t.vertexKeys[i],b=t.vertexKeys[(i+1)%3],k=a<b?a+'|'+b:b+'|'+a;counts.set(k,(counts.get(k)??0)+(a<b?1:-1));}assert.ok([...counts.values()].every(x=>x===0));
});
test('PERSISTENTIA: dense 64-cube lattice, replay plane deltas and exact triangle volume',()=>{
 const ds=Array.from({length:64},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i%4,Math.floor(i/4)%4,Math.floor(i/16)]),s=start(ds,os);assert.equal(s.regions.size,6);assert.deepEqual(s.boundary.summary.exactVolume,{n:64n,d:1n});const receiver=new Map(s.delta.replacements.map(r=>[r.plane,r.regions]));const t=advance(s,ds,os.map((v,i)=>i===63?[3.25,3,3]:v));compare(t);const delta=JSON.parse(JSON.stringify(t.delta));for(const k of delta.removed)receiver.delete(k);for(const r of delta.replacements)receiver.set(r.plane,r.regions);assert.deepEqual(receiver,t.regions);assert.deepEqual(volume([...t.regions.values()].flat().flatMap(I.triangulateRegion)),t.boundary.summary.exactVolume);assert.ok(t.work.owners<64);
});
test('PERSISTENTIA: 12 oblique triple unions preserve triangle volume and source provenance',()=>{
 for(let i=0;i<12;i++){const ds=['a','b','c'].map(x=>box(x));ds[1]={...ds[1],basis:[[1,0,0],[0,1,0],[(i%5-2)/4,0,1]]};ds[2]={...ds[2],basis:[[1,(i%3-1)/2,0],[0,1,0],[0,(i%4-2)/4,1]]};const p=start(ds,[[0,0,0],[(i%4-1)/4,.25,.25],[.5,(i%3-1)/4,-.25]]),ts=[...p.regions.values()].flat().flatMap(I.triangulateRegion);assert.deepEqual(volume(ts),I.union(p.boundary.snapshot,p.boundary.ids).exactVolume);assert.ok(ts.every(t=>t.provenance.some(([a,b])=>JSON.stringify([a,b])===t.sourceId)));}
});
