'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),R=require('../recherches/rotatio.js'),I=require('../recherches/intersectio.js');
const box=(id,a=90,l=[1,1,1])=>C.domain(id,[2,2,2],l,a);
const snapshot=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const z=[0,0,0],near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(b)),`${a} != ${b}`),exact=(v,n,d=1n)=>assert.deepEqual(v,{n,d});
const validate=(s,area,volume)=>{const e=I.exterior(s),ids=[...s.domains.keys()];assert.deepEqual(e.mesh.exactVolume,I.union(s,ids).exactVolume);assert.equal(e.mesh.topology.unbalanced,0);if(area!==undefined)near(e.mesh.area,area);if(volume!==undefined)near(e.mesh.volume,volume);return e;};
test('EXTERIORA: identical, contained, overlapping, adjacent and separated boxes',()=>{
 const a=box('a'),b=box('b');for(const [x,area,volume] of [[0,6,1],[.5,8,1.5],[1,10,2],[2,12,2]]){const s=snapshot([a,b],[z,[x,0,0]]),e=validate(s,area,volume);assert.equal(e.mesh.topology.nonManifold,0);assert.equal(e.mesh.topology.euler,x===2?4:2);near(e.mesh.area,I.pair(s,'a','b').exteriorArea);}
 const e=validate(snapshot([a,box('b',90,[.5,.5,.5])],[z,[.25,.25,.25]]),6,1);assert.equal(e.fragments.get('b').length,0);
 const e2=validate(snapshot([b,a],[z,z]),6,1);assert.equal(e2.fragments.get('b').length,0);
});
test('EXTERIORA: partial face contact, exact stitching and non-manifold edge contact',()=>{
 const a=box('a'),b=box('b',90,[1,.5,.5]);const s=snapshot([a,b],[z,[1,.25,.25]]),e=validate(s,6+2.5-.5,1.25);assert.equal(e.mesh.topology.nonManifold,0);assert.equal(e.mesh.topology.euler,2);
 const c=validate(snapshot([a,box('b')],[z,[1,1,0]]),12,2);assert.ok(c.mesh.topology.nonManifold>0);assert.equal(c.mesh.topology.unbalanced,0);
});
test('EXTERIORA: oblique, rotated, and reflected domains match exact volume and pair area',()=>{
 const a=box('a'),q=Math.SQRT1_2;for(const [basis,o] of [[[[1,0,0],[0,1,0],[1,0,1]],z],[[[q,q,0],[-q,q,0],[0,0,1]],[.5,.5-q,0]],[[[-1,0,0],[0,1,0],[1,0,1]],[1,0,0]]]){const s=snapshot([a,{...box('b'),basis}],[z,o]),p=I.pair(s,'a','b'),e=validate(s,p.exteriorArea);assert.deepEqual(e.mesh.exactVolume,p.exactUnion);}
});
test('EXTERIORA: triple/quadruple overlap and 27 axis-aligned configurations',()=>{
 const ds=['a','b','c','d'].map(x=>box(x));validate(snapshot(ds,[z,[.25,0,0],[.5,0,0],[.75,0,0]]),9,1.75);
 for(const x of [0,.5,1])for(const y of [0,.5,1])for(const k of [0,.5,1]){const s=snapshot(ds.slice(0,3),[z,[x,y,0],[0,k,.5]]);validate(s);}
});
test('EXTERIORA: thin exact overlap and large world coordinates',()=>{
 const a=box('a'),b=box('b'),s=snapshot([a,b],[z,[1-2**-52,0,0]]);exact(validate(s).mesh.exactVolume,2n**53n-1n,2n**52n);
 const t=[2**40,-(2**40),2**40];exact(validate(snapshot([a,b],[t,[t[0]+.25,t[1],t[2]]])).mesh.exactVolume,5n,4n);
});
test('EXTERIORA: local fragment update, old and new neighbors and immutable results',()=>{
 const ds=Array.from({length:5},(_,i)=>box(String(i))),es=ds.slice(1).map((d,i)=>({a:String(i),b:d.id,axisA:2,sideA:1,axisB:2,sideB:0})),s=R.solve(ds,es),cache=I.exterior(s.snapshot),t=R.update(s,box('4',-45)),u=I.updateExterior(cache,t.snapshot),full=I.exterior(t.snapshot);assert.deepEqual(u.mesh,full.mesh);assert.equal(u.recomputed,2);assert.equal(u.fragments.get('0'),cache.fragments.get('0'));near(cache.mesh.volume,5);
 const a=box('a'),b=box('b'),c=box('c'),old=snapshot([a,b,c],[z,[.5,0,0],[3,0,0]]),next=snapshot([a,b,c],[z,[3.5,0,0],[3,0,0]]),p=I.exterior(old),r=I.updateExterior(p,next);assert.equal(r.recomputed,3);assert.deepEqual(r.mesh,I.exterior(next).mesh);
});
test('EXTERIORA: folded polygon against solid or folded polygon, contact dimensions',()=>{
 const a=box('a',0),b=box('b');let p=I.foldedContact(snapshot([a,b],[z,[.5,.25,-.5]]),'a','b');assert.equal(p.dimension,2);near(p.area,.75);
 for(const [o,dim] of [[[2,0,0],1],[[2,1,0],0],[[3,0,0],-1]]){p=I.foldedContact(snapshot([a,b],[z,o]),'a','b');assert.equal(p.dimension,dim);}
 const f=box('b',0);p=I.foldedContact(snapshot([a,f],[z,[1,.5,0]]),'a','b');assert.equal(p.dimension,2);near(p.area,.5);
 const g={...f,basis:[[1,0,0],[0,0,1],[1,0,0]]};p=I.foldedContact(snapshot([a,g],[z,[.5,.5,-.5]]),'a','b');assert.equal(p.dimension,1);
 const bad={...a,basis:[[1,0,0],[0,1,0],[1,0,2**-52]]};assert.equal(I.foldedContact(snapshot([bad,b],[z,z]),'a','b').status,'uncertain-folded-basis');assert.throws(()=>I.exterior(snapshot([a,b],[z,z])),/nonfolded/);
});
test('EXTERIORA: exact BVH broad phase, sub-ULP extent and point-only non-manifold contact',()=>{
 const H=require('../recherches/cohaerentia.js'),a=box('a'),b=box('b'),s=snapshot([a,b],[z,[1,1,1]]),e=validate(s,12,2);assert.equal(e.mesh.topology.nonManifold,0);assert.equal(e.mesh.topology.nonManifoldVertices,1);
 const n=2n**100n,bs=[{id:'a',lo:[n,0n,0n],hi:[n+1n,1n,1n]},{id:'b',lo:[n+1n,0n,0n],hi:[n+2n,1n,1n]},{id:'c',lo:[n+3n,0n,0n],hi:[n+4n,1n,1n]}],ix=H.buildBoundsIndex(bs);assert.deepEqual(H.queryBounds(ix,bs[0]).ids,['a','b']);assert.throws(()=>H.queryBounds(ix,{lo:[0,0,0],hi:[1,1,1]}));
 const t=[2**60,0,0],p=I.exterior(snapshot([a,b],[t,t]));exact(p.mesh.exactVolume,1n);near(p.mesh.area,6);assert.equal(p.candidatePairs,1);
});
test('EXTERIORA: 36 oblique triple unions and enclosed cavity',()=>{
 for(let i=0;i<36;i++){const ds=['a','b','c'].map(x=>box(x));ds[1]={...ds[1],basis:[[1,0,0],[0,1,0],[(i%5-2)/4,0,1]]};ds[2]={...ds[2],basis:[[1,(i%3-1)/2,0],[0,1,0],[0,(i%4-2)/4,1]]};validate(snapshot(ds,[z,[(i%4-1)/4,.25,.25],[.5,(i%3-1)/4,-.25]]));}
 const lengths=[[3,3,1],[3,3,1],[3,1,1],[3,1,1],[1,1,1],[1,1,1]],origins=[z,[0,0,2],[0,0,1],[0,2,1],[0,1,1],[2,1,1]],ds=lengths.map((l,i)=>box(String(i),90,l));
 const e=I.exterior(snapshot(ds,origins));exact(e.mesh.exactVolume,26n);near(e.mesh.area,60);assert.equal(e.mesh.topology.euler,4);assert.equal(e.mesh.topology.nonManifold,0);assert.equal(e.mesh.topology.nonManifoldVertices,0);
});
