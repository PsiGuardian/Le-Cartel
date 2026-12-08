'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),H=require('../recherches/cohaerentia.js'),I=require('../recherches/intersectio.js');
const box=(id,l=[1,1,1],a=90)=>C.domain(id,[2,2,2],l,a);
const snap=(ds,os)=>({domains:new Map(ds.map(d=>[d.id,d])),origins:new Map(ds.map((d,i)=>[d.id,os[i]]))});
const exact=(v,n,d=1n)=>assert.deepEqual(v,{n,d});
function compare(s,cache){const fresh=I.exterior(s,cache.ids),oracle=I.exterior(s,cache.ids,{reference:true});assert.deepEqual(cache.mesh,fresh.mesh);assert.deepEqual(cache.mesh,oracle.mesh);assert.deepEqual(cache.neighbors,fresh.neighbors);if(cache.ids.length<=4)assert.deepEqual(cache.mesh.exactVolume,I.union(s,cache.ids).exactVolume);}
test('LOCALITAS: two-hop stitching dependencies, local raw fragments and exact differential volume',()=>{
 const ds=[box('a',[.75,.5,1]),box('b'),box('c'),box('d')],s=snap(ds,[[.5,.25,0],[1,0,0],[2,0,0],[5,0,0]]),a=I.exterior(s),t=snap(ds,[[.5,.5,0],[1,0,0],[2,0,0],[5,0,0]]),b=I.updateExterior(a,t);
 assert.equal(b.recomputed,2);assert.equal(b.stitched,3);assert.equal(b.fragments.get('c'),a.fragments.get('c'));assert.notEqual(b.contours.get('c'),a.contours.get('c'));assert.equal(b.contours.get('d'),a.contours.get('d'));assert.equal(b.contributions.get('d'),a.contributions.get('d'));exact(b.volumeDelta,0n);compare(t,b);
 const u=snap(ds,[[8,.5,0],[1,0,0],[2,0,0],[5,0,0]]),c=I.updateExterior(b,u);exact(c.volumeDelta,1n,8n);compare(u,c);
});
test('LOCALITAS: exact refit shares unchanged branches and maintains neighbors',()=>{
 const ds=Array.from({length:16},(_,i)=>box(String(i))),os=ds.map((_,i)=>[i*2,0,0]),a=I.exterior(snap(ds,os)),t=snap(ds,os.map((v,i)=>i===15?[29,0,0]:v)),b=I.updateExterior(a,t);
 assert.equal(b.refitted,true);assert.equal(b.index.rebuilt,5);assert.equal(b.index.root.left,a.index.root.left);assert.equal(b.visited< a.visited,true);compare(t,b);assert.deepEqual(b.neighbors.get('15'),['14']);
 const finer=snap(ds,os.map((v,i)=>i===15?[29.5,0,0]:v)),c=I.updateExterior(b,finer);assert.equal(c.refitted,false);assert.equal(c.scale,-1);compare(finer,c);
 const d=I.updateExterior(c,t);assert.equal(d.refitted,true);assert.equal(d.scale,-1);compare(t,d);
 const shifted=snap(ds,os.map(v=>[v[0]+1,0,0]));assert.equal(I.updateExterior(d,shifted).refitted,false);
});
test('LOCALITAS: stable geometric keys, no-op update and transaction rejection',()=>{
 const ds=[box('a'),box('b')],s=snap(ds,[[0,0,0],[3,0,0]]),a=I.exterior(s),b=I.updateExterior(a,s);assert.equal(b.stitched,0);assert.equal(b.recomputed,0);assert.equal(b.index.root,a.index.root);assert.equal(b.visited,0);exact(b.volumeDelta,0n);assert.deepEqual(a.mesh,b.mesh);
 const t=snap(ds,[[0,0,0],[5,0,0]]),c=I.updateExterior(a,t);assert.equal(a.mesh.vertexKeys.filter(k=>c.mesh.vertexKeys.includes(k)).length,8);assert.equal(a.mesh.edgeKeys.filter(k=>c.mesh.edgeKeys.includes(k)).length,12);compare(t,c);
 const f=snap([ds[0],box('b',[1,1,1],0)],[[0,0,0],[3,0,0]]);assert.throws(()=>I.updateExterior(a,f),/nonfolded/);assert.deepEqual(a.mesh,I.exterior(s).mesh);
});
test('LOCALITAS: 24 oblique sequential edits versus global stitching and inclusion-exclusion',()=>{
 const a=box('a'),c=box('c'),ds=[a,box('b'),c];let s=snap(ds,[[0,0,0],[1,0,0],[2,0,0]]),cache=I.exterior(s);
 for(let i=0;i<24;i++){const b={...ds[1],basis:[[1,0,0],[0,1,0],[(i%5-2)/4,0,1]]};s=snap([a,b,c],[[0,0,0],[(i%7)/4,(i%3-1)/4,0],[2,0,0]]);const next=I.updateExterior(cache,s),x=next.mesh.exactVolume,y=cache.mesh.exactVolume;assert.equal(next.volumeDelta.n*x.d*y.d,(x.n*y.d-y.n*x.d)*next.volumeDelta.d);compare(s,next);cache=next;}
});
test('LOCALITAS: BigInt refit admission and selected subgraph ignores unrelated edits',()=>{
 const n=2n**100n,bs=[{id:'a',lo:[n,0n,0n],hi:[n+1n,1n,1n]},{id:'b',lo:[n+2n,0n,0n],hi:[n+3n,1n,1n]}],ix=H.buildBoundsIndex(bs),b={...bs[1],lo:[n+1n,0n,0n]},r=H.refitBounds(ix,[b]);assert.equal(r.rebuilt,2);assert.deepEqual(H.queryBounds(r,bs[0]).ids,['a','b']);assert.deepEqual(H.queryBounds(ix,bs[0]).ids,['a']);assert.throws(()=>H.refitBounds(ix,[{id:'a',lo:[0,0,0],hi:[1,1,1]}]));
 const ds=[box('a'),box('b'),box('c')],s=snap(ds,[[0,0,0],[1,0,0],[2,0,0]]),a=I.exterior(s,['a','b']),t=snap(ds,[[0,0,0],[1,0,0],[3,0,0]]),u=I.updateExterior(a,t);assert.equal(u.recomputed,0);assert.equal(u.stitched,0);compare(t,u);
});
test('LOCALITAS: local incidence audit detects and removes non-manifold contacts',()=>{
 const ds=['a','b','c','d'].map(id=>box(id)),os=[[0,0,0],[1,1,1],[5,0,0],[9,0,0]],s=snap(ds,os),a=I.exterior(s);assert.equal(a.mesh.topology.nonManifoldVertices,1);assert.equal(a.mesh.topology.nonManifold,0);
 const t=snap(ds,[[0,0,0],[1,1,0],[5,0,0],[9,0,0]]),b=I.updateExterior(a,t);assert.ok(b.mesh.topology.nonManifold>0);compare(t,b);
 const u=snap(ds,[[0,0,0],[1,0,0],[5,0,0],[9,0,0]]),c=I.updateExterior(b,u);assert.equal(c.mesh.topology.nonManifold,0);assert.equal(c.mesh.topology.nonManifoldVertices,0);compare(u,c);
 const untouched=a.audit.owners.get('d');assert.equal(b.audit.owners.get('d'),untouched);assert.equal(c.audit.owners.get('d'),untouched);assert.equal(a.mesh.topology.nonManifoldVertices,1);
 const no=I.updateExterior(c,u);assert.deepEqual(no.audit.work,{edges:0,vertices:0});assert.deepEqual(no.mesh,c.mesh);assert.equal(no.audit.edges.values().next().value,c.audit.edges.values().next().value);
});
