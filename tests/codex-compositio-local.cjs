'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/compositio.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const make=()=>C.create(2,3,4,5,[{depth:1,nz:2},{depth:2,nz:3},{depth:3,nz:4}]);
const configure=angles=>angles.reduce((w,a,i)=>C.advance(w,i,i+1,a),make());
test('COMPOSITIO: conforming shared faces, stable IDs and local clocks',()=>{
 const w=make(),before=JSON.stringify(w),a=C.advance(w,1,7,90),b=C.advance(a,0,2,45),s=C.observe(b);
 assert.equal(JSON.stringify(w),before);assert.equal(b.domains[2],w.domains[2]);assert.equal(b.domains[0].state.time,2);assert.equal(b.domains[1].state.time,7);assert.equal(b.domains[2].state.time,0);
 for(let d=0;d<2;d++)for(let i=0;i<=4;i++)for(let j=0;j<=5;j++){
  const p=C.point(s,d,i,j,s.domains[d].grid.counts[2]),q=C.point(s,d+1,i,j,0);assert.equal(p.id,q.id);assert.deepEqual(p.position,q.position);
  assert.equal(p.id,C.point(C.observe(w),d,i,j,s.domains[d].grid.counts[2]).id);
 }
 assert.deepEqual(s.domains[2].origin,s.domains[1].end);assert.notDeepEqual(s.domains[2].origin,C.observe(w).domains[2].origin);
});
test('COMPOSITIO: exact box aggregate and hierarchy, no interface double count',()=>{
 const s=C.observe(configure([90,90,90])),m=C.summarize(s);assert.equal(m.cells,180);assert.equal(m.vertices,300);assert.equal(m.interfaces,2);assert.equal(m.interfaceVertices,60);assert.equal(m.boundaryQuads,202);near(m.volume,36);near(m.unionVolume,36);near(m.exteriorArea,72);assert.deepEqual(C.overlaps(s),[]);
 const h=C.hierarchy(s),[a,b]=h.children.map(n=>n.stats);assert.equal(a.vertices+b.vertices-30,m.vertices);near(a.boundaryArea+b.boundaryArea-12,m.boundaryArea);near(a.volume+b.volume,m.volume);
});
test('COMPOSITIO: folded layers retain distinct identities and reopen',()=>{
 const w=configure([0,90,0]),s=C.observe(w),a=C.point(s,0,2,0,0),b=C.point(s,0,0,0,2);assert.notEqual(a.id,b.id);assert.deepEqual(a.position,b.position);near(C.summarize(s).unionVolume,12);assert.equal(C.summarize(s).exteriorArea,null);const w2=C.advance(w,0,1,90);near(C.summarize(C.observe(w2)).volume,18);assert.equal(C.point(C.observe(w2),0,2,0,0).id,a.id);
});
test('COMPOSITIO: positive volume overlap, separated strips and uncertainty',()=>{
 const s=C.observe(configure([90,-90,90]));assert.equal(C.summarize(s).unionVolume,null);assert.equal(C.summarize(s).exteriorArea,null);assert.equal(C.overlap(s.domains[0],s.domains[1],2),'overlap');assert.ok(C.overlaps(s).length>=1);
 const a={origin:[0,0,0],end:[0,0,1],dx:0,dz:1};const b={origin:[3,0,0],end:[3,0,1],dx:0,dz:1};assert.equal(C.overlap(a,b,2),'disjoint-interiors');assert.equal(C.overlap(a,{...b,origin:[2,0,0],end:[2,0,1]},2),'uncertain');assert.equal(C.overlap(a,{...b,origin:[3,0,0],end:[-1,0,1],dx:-4},2),'overlap');
});
test('COMPOSITIO: 125 configurations compared to explicit vertices and analytic measures',()=>{
 for(const a of [-90,0,30,90,180])for(const b of [-90,0,30,90,180])for(const c of [-90,0,30,90,180]){
  const s=C.observe(configure([a,b,c])),stats=C.summarize(s),ids=new Set();let volume=0,area=0;
  for(const d of s.domains){const [nx,ny,nz]=d.grid.counts;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)for(let k=0;k<=nz;k++)ids.add(C.point(s,d.index,i,j,k).id);const A=C.point(s,d.index,0,0,0).position,B=C.point(s,d.index,0,0,nz).position;volume+=6*Math.abs(B[2]-A[2]);area+=12+4*Math.abs(B[2]-A[2])+6*Math.hypot(B[0]-A[0],B[2]-A[2]);}
  assert.equal(ids.size,stats.vertices);near(stats.volume,volume);near(stats.boundaryArea,area-24);if(stats.monotone)near(stats.unionVolume,volume);else assert.equal(stats.unionVolume,null);
 }
});
test('COMPOSITIO: bounds and large implicit group',()=>{
 const w=C.create(1,1,1000,1000,[{depth:1,nz:1000},{depth:1,nz:1000}]),s=C.observe(w);assert.equal(C.summarize(s).cells,2e9);assert.equal(C.summarize(s).vertices,1001**2*2001);assert.throws(()=>C.create(0,1,1,1,[{depth:1,nz:1}]));assert.throws(()=>C.advance(w,2,1,90));assert.throws(()=>C.advance(w,0,0,90));assert.throws(()=>C.point(s,0,1001,0,0));
});
