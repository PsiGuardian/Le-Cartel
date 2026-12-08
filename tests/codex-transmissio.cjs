'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js');
const box=(id,l=[1,1,1])=>C.domain(id,[2,2,2],l,90);
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const start=(ds,os,options={})=>I.transmissio(I.exterior(snap(ds,os),undefined,{materialize:false}),null,{stream:'scene',...options});
const step=(p,ds,os,options={})=>I.transmissio(I.updateExterior(p.state.boundary,snap(ds,os)),p,options);
const source=(p,id,face)=>[...p.state.records.values()].flat().filter(r=>r.record.provenance.some(([a,b])=>a===id&&b===face));
const regions=p=>[...p.regions.values()].flat(),triangles=(p,simplify)=>regions(p).flatMap(r=>I.triangulateRegion(r,{simplify}));
const wire=p=>JSON.stringify(p.delta),clone=x=>JSON.parse(JSON.stringify(x));
test('TRANSMISSIO: regions preserve identity through movement and record split/merge',()=>{
 const ds=[box('a'),box('b')],s=start(ds,[[0,0,0],[4,0,0]]),t=step(s,ds,[[0,0,0],[6,0,0]]);assert.equal(regions(s).length,12);assert.deepEqual(regions(t).map(r=>r.regionId).sort(),regions(s).map(r=>r.regionId).sort());assert.equal(t.delta.regionEvents.length,6);assert.ok(t.delta.regionEvents.every(e=>e.kind==='continue'));
 const joined=step(t,ds,[[0,0,0],[1,0,0]]);assert.equal(regions(joined).length,6);assert.ok(joined.delta.regionEvents.some(e=>e.kind==='merge'));const separated=step(joined,ds,[[0,0,0],[4,0,0]]);assert.equal(regions(separated).length,12);assert.ok(separated.delta.regionEvents.some(e=>e.kind==='split'));assert.equal(new Set(regions(separated).map(r=>r.regionId)).size,12);
 const no=step(separated,ds,[[0,0,0],[4,0,0]]);assert.equal(no.delta.replacements.length,0);assert.equal(no.delta.regionEvents.length,0);
});
test('TRANSMISSIO: dormant identity resumes only within bounded window and without ambiguous descendants',()=>{
 const ds=[box('a'),box('b',[3,3,3])],free=[[0,0,0],[4,0,0]],hidden=[[0,0,0],[-1,-1,-1]],s=start(ds,free),old=source(s,'a',4)[0].id,h=step(s,ds,hidden);assert.equal(source(h,'a',4).length,0);assert.ok(h.state.dormant.has(old));const u=step(h,ds,free);assert.equal(source(u,'a',4)[0].id,old);assert.equal(u.state.events.find(e=>e.id===old).kind,'resume');assert.ok(!u.state.dormant.has(old));
 let late=step(s,ds,hidden,{memoryRevisions:1});for(let i=0;i<2;i++)late=step(late,ds,hidden,{memoryRevisions:1});late=step(late,ds,free,{memoryRevisions:1});assert.notEqual(source(late,'a',4)[0].id,old);
 const splitDs=[box('a',[3,1,1]),box('b',[3,3,3])],q=start(splitDs,[[0,0,0],[7,0,0]]),qid=source(q,'a',4)[0].id,r=step(q,splitDs,[[0,0,0],[0,-1,-1]]),v=step(r,[splitDs[0],box('b')],[[0,0,0],[1,0,1]]);assert.equal(source(v,'a',4).length,2);assert.ok(source(v,'a',4).every(f=>f.id!==qid));assert.ok(!v.state.dormant.has(qid));
});
test('TRANSMISSIO: transactional receiver validates continuity, geometry and reset',()=>{
 const ds=[box('a'),box('b')],s=start(ds,[[0,0,0],[1,0,0]]),r=I.receiveRegions(null,wire(s));assert.deepEqual(r.regions,s.regions);const t=step(s,ds,[[0,0,0],[1,.25,0]]),u=I.receiveRegions(r,wire(t));assert.deepEqual(u.regions,t.regions);assert.throws(()=>I.receiveRegions(u,wire(t)),/revision/);assert.throws(()=>I.receiveRegions(r,wire(s)),/reset/);assert.deepEqual(I.receiveRegions(r,wire(s),{reset:true}).regions,s.regions);
 for(const tamper of [d=>d.stream='other',d=>d.revision+=1,d=>d.replacements.push(d.replacements[0]),d=>d.replacements[0].regions[0].loops[0][0]='1,2,3,0',d=>d.replacements[0].regions[0].loops[0].reverse(),d=>d.replacements[0].regions[0].members[0].provenance=[],d=>d.regionEvents[0].id='r999999']){const d=clone(t.delta);tamper(d);assert.throws(()=>I.receiveRegions(r,JSON.stringify(d)));assert.deepEqual(r.regions,s.regions);}
});
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function volume(ts){let n=0n,d=1n;for(const t of ts){const [a,b,c]=t.vertexKeys.map(k=>k.split(',').map(BigInt)),x=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]),y=6n*a[3]*b[3]*c[3];n=n*y+x*d;d*=y;const g=gcd(n,d);n/=g;d/=g;}return {n,d};}
function edgeBalance(ts){const m=new Map();for(const t of ts)for(let i=0;i<3;i++){const a=t.vertexKeys[i],b=t.vertexKeys[(i+1)%3],k=a<b?a+'|'+b:b+'|'+a;m.set(k,(m.get(k)??0)+(a<b?1:-1));}return [...m.values()].every(x=>x===0);}
test('TRANSMISSIO: controlled fan simplification preserves holes, exact volume and boundary incidence',()=>{
 const ds=[box('a',[3,1,1]),box('b',[3,1,1]),box('c'),box('d')],p=start(ds,[[0,0,0],[0,2,0],[0,1,0],[2,1,0]]),a=triangles(p,false),b=triangles(p,true);assert.ok(b.length<a.length);assert.deepEqual(volume(b),{n:8n,d:1n});assert.ok(edgeBalance(b));assert.ok(b.every(t=>t.provenance.length&&t.lineageId));
 const mesh=I.projectTriangles(b,{maxError:1e-6});assert.equal(mesh.indices.length,b.length*3);assert.equal(mesh.triangleProvenance.length,b.length);assert.ok(mesh.positions instanceof Float32Array);
});
test('TRANSMISSIO: Float32 exact rounding, ties, budget, overflow, collapsed and inverted geometry',()=>{
 const tri=keys=>[{vertexKeys:keys}],k=(x,y,z,d=1n)=>[x,y,z,d].join(','),d=2n**24n;
 const a=I.projectTriangles(tri([k(d+1n,0n,0n,d),k(2n,0n,0n),k(1n,1n,0n)]),{maxError:2**-24});assert.equal(a.positions[0],1);assert.deepEqual(a.maxCoordinateError,{n:1n,d});
 const b=I.projectTriangles(tri([k(d+3n,0n,0n,d),k(2n,0n,0n),k(1n,1n,0n)]),{maxError:2**-24});assert.equal(b.positions[0],1+2**-22);
 assert.throws(()=>I.projectTriangles(tri([k(d+1n,0n,0n,d),k(2n,0n,0n),k(1n,1n,0n)]),{maxError:0}),/error budget/);
 const huge=2n**60n,large=tri([k(huge,0n,0n),k(huge+1n,0n,0n),k(huge,1n,0n)]);assert.throws(()=>I.projectTriangles(large,{maxError:1}),/collision/);assert.deepEqual([...I.projectTriangles(large,{origin:[2**60,0,0],maxError:0}).positions],[0,0,0,1,0,0,0,1,0]);
 assert.throws(()=>I.projectTriangles(tri([k(2n**128n,0n,0n),k(0n,1n,0n),k(0n,0n,1n)]),{maxError:1}),/overflow/);
 assert.throws(()=>I.projectTriangles(tri([k(0n,0n,0n),k(1n,1n,0n),k(2n*d,2n*d+1n,0n,d)]),{maxError:2**-24}),/degenerate/);
 const sd=2n**149n,c=I.projectTriangles(tri([k(1n,0n,0n,sd),k(1n,0n,0n),k(0n,1n,0n)]),{maxError:0});assert.equal(c.positions[0],2**-149);
});
test('TRANSMISSIO: compact 64-domain updates replay receiver and indexed plane groups',()=>{
 const ds=Array.from({length:64},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i%4,Math.floor(i/4)%4,Math.floor(i/16)]),s=start(ds,os),r=I.receiveRegions(null,wire(s));const t=step(s,ds,os.map((v,i)=>i===63?[3.25,3,3]:v)),u=I.receiveRegions(r,wire(t));assert.deepEqual(u.regions,t.regions);assert.deepEqual(volume(triangles(t,true)),t.state.boundary.summary.exactVolume);assert.ok(t.state.work.owners<64);assert.ok(t.delta.replacements.length<t.regions.size);
});
