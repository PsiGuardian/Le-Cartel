'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),R=require('../recherches/rotatio.js'),I=require('../recherches/intersectio.js');
const box=(id,a=90,l=[1,1,1])=>C.domain(id,[2,2,2],l,a);
const snapshot=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const exact=(v,n,d=1n)=>assert.deepEqual(v,{n,d});
const z=[0,0,0],link=(a,b)=>({a,b,axisA:2,sideA:1,axisB:2,sideB:0});
test('INTERSECTIO: overlap, containment, coincident solids, and exact dyadic thin gap',()=>{
 const a=box('a'),b=box('b');for(const x of [0,.25,.5,.75,1-2**-52]){const p=I.pair(snapshot([a,b],[z,[x,0,0]]),'a','b');near(p.intersection.volume,1-x);near(p.unionVolume,1+x);near(p.exteriorArea,6+4*x);assert.equal(p.intersection.dimension,3);assert.equal(p.intersection.faces.length,6);}
 const t=I.pair(snapshot([a,b],[z,[1-2**-52,0,0]]),'a','b');exact(t.intersection.exactVolume,1n,2n**52n);
 const s=I.pair(snapshot([a,box('b',90,[.5,.5,.5])],[z,[.25,.25,.25]]),'a','b');exact(s.intersection.exactVolume,1n,8n);exact(s.exactUnion,1n);near(s.exteriorArea,6);
});
test('INTERSECTIO: contact dimensions, separated and folded inputs',()=>{
 const a=box('a'),b=box('b');for(const [o,dim,area] of [[[1,0,0],2,10],[[1,1,0],1,12],[[1,1,1],0,12],[[1+2**-52,0,0],-1,12]]){const p=I.pair(snapshot([a,b],[z,o]),'a','b');assert.equal(p.intersection.dimension,dim);exact(p.intersection.exactVolume,0n);near(p.exteriorArea,area);exact(p.exactUnion,2n);}
 const f=I.pair(snapshot([a,box('b',0)],[z,z]),'a','b');assert.equal(f.intersection.status,'folded-input');exact(f.exactUnion,1n);assert.equal(f.exteriorArea,null);
});
test('INTERSECTIO: sheared rational prisms, analytical intersection, symmetry and reflection',()=>{
 const a=box('a'),b=Object.freeze({...box('b'),basis:[[1,0,0],[0,1,0],[1,0,1]]});const s=snapshot([a,b],[z,z]);const p=I.pair(s,'a','b');exact(p.intersection.exactVolume,1n,2n);exact(p.exactUnion,3n,2n);near(p.intersection.area,3+Math.SQRT2);near(p.exteriorArea,7+Math.SQRT2);exact(I.pair(s,'b','a').intersection.exactVolume,1n,2n);
 const reflected={...b,basis:[[-1,0,0],[0,1,0],[1,0,1]]};exact(I.intersection(snapshot([a,reflected],[z,[1,0,0]]),['a','b']).exactVolume,1n,2n);
});
test('INTERSECTIO: 125 axis-aligned configurations compared with independent interval oracle',()=>{
 const ds=[box('a'),box('b',90,[.5,1.5,.75])];for(const x of [-1,-.25,0,.5,1])for(const y of [-1,-.25,0,.5,1])for(const z1 of [-1,-.25,0,.5,1]){const o=[x,y,z1],p=I.pair(snapshot(ds,[z,o]),'a','b');const v=o.reduce((s,t,k)=>s*Math.max(0,Math.min(1,t+[.5,1.5,.75][k])-Math.max(0,t)),1);near(p.intersection.volume,v);near(p.unionVolume,1+.5625-v);}
});
test('INTERSECTIO: triple and quadruple overlap counted once, matches existing box union',()=>{
 const ds=['a','b','c','d'].map(x=>box(x)),s=snapshot(ds,[z,[.25,0,0],[.5,0,0],[.75,0,0]]);exact(I.union(s,['a','b','c']).exactVolume,3n,2n);exact(I.union(s,['a','b','c','d']).exactVolume,7n,4n);near(I.union(s,['a','b','c','d']).volume,C.boxUnion(s).volume);assert.throws(()=>I.union(s,['a','a']));
});
test('INTERSECTIO: ROTATIO integration and incremental pair cache against full rebuild',()=>{
 const ds=['a','b','c','d'].map(x=>box(x)),es=ds.slice(1).map((d,i)=>link(ds[i].id,d.id)),s=R.solve(ds,es),cache=I.pairCache(s.snapshot),t=R.update(s,box('d',-45)),u=I.updateCache(cache,t.snapshot),full=I.pairCache(t.snapshot);assert.equal(u.recomputed,3);assert.equal(u.pairs.get('["a","b"]'),cache.pairs.get('["a","b"]'));assert.deepEqual(u.pairs,full.pairs);assert.equal(cache.pairs.get('["c","d"]').intersection.dimension,2);assert.equal(u.pairs.get('["c","d"]').intersection.dimension,3);
});
test('INTERSECTIO: centered rotated cubes, rigid invariance and large translated origin',()=>{
 const a=box('a'),q=Math.SQRT1_2,b={...box('b'),basis:[[q,q,0],[-q,q,0],[0,0,1]]};
 const p=I.pair(snapshot([a,b],[z,[.5,.5-q,0]]),'a','b');near(p.intersection.volume,2*Math.SQRT2-2);near(p.unionVolume,4-2*Math.SQRT2);
 const t=[2**40,-(2**40),2**40],c=box('c');exact(I.intersection(snapshot([a,c],[t,[t[0]+.25,t[1],t[2]]]),['a','c']).exactVolume,3n,4n);
 const shear={...box('b'),basis:[[1,0,0],[0,1,0],[1,0,1]]},s=snapshot([a,shear],[z,z]);const rotate=([x,y,z])=>[-y,z,-x];const rotated=snapshot([a,shear].map(d=>({...d,basis:d.basis.map(rotate)})),[z,z]);exact(I.intersection(s,['a','b']).exactVolume,1n,2n);exact(I.intersection(rotated,['a','b']).exactVolume,1n,2n);
});
