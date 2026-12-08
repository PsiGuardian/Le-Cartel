'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),H=require('../recherches/cohaerentia.js'),R=require('../recherches/rotatio.js');
const box=(id,a=90,l=[1,1,1],n=[2,2,2])=>C.domain(id,n,l,a);
const link=(a,b,k)=>({a,b,axisA:k,sideA:1,axisB:k,sideB:0});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const compare=(a,b)=>{for(const [id,p] of a.poses){const d=R.residual(p,b.poses.get(id));near(d.rotation,0);near(d.translation,0);}};
test('ROTATIO: SE(3) composition and inverse, noncommutative rotations',()=>{
 const a={R:[[1,0,0],[0,0,-1],[0,1,0]],t:[1,2,3]},b={R:[[0,-1,0],[1,0,0],[0,0,1]],t:[4,5,6]};
 assert.deepEqual(R.compose(a,b).t,[5,-4,8]);assert.notDeepEqual(R.compose(a,b),R.compose(b,a));
 assert.deepEqual(R.compose(a,R.inverse(a)).t,[0,0,0]);near(R.residual(R.compose(a,R.inverse(a)),{R:[[1,0,0],[0,1,0],[0,0,1]],t:[0,0,0]}).rotation,0);
});
test('ROTATIO: arbitrary local basis inclination, face conformity, old observer integration',()=>{
 const a=box('A'),b=box('B',45),e={a:'A',b:'B',axisA:0,sideA:1,axisB:2,sideB:0};
 const s=R.solve([a,b],[e]);const l=s.links[0],p=s.poses.get('B');assert.notDeepEqual(p.R,[[1,0,0],[0,1,0],[0,0,1]]);near(l.gap,0);near(s.snapshot.domains.get('B').volume,Math.SQRT1_2);
 const checked=C.solve([...s.snapshot.domains.values()],[e]);near(Math.hypot(...checked.origins.get('B').map((x,i)=>x-p.t[i])),0);
 assert.equal(H.identity(s.snapshot,'A',[2,1,1]).aliases.length,2);assert.equal(H.query(H.buildIndex(s.snapshot),{lo:[-10,-10,-10],hi:[10,10,10]}).ids.length,2);
 // Non-axis-aligned rotation, with a square interface on the inclined side of A.
 const q=R.solve([box('A',37),box('B')],[{...e,axisA:0}]);assert.ok(q.poses.get('B').R.flat().some(v=>Math.abs(v)>1e-3&&Math.abs(v)<.999));near(q.links[0].gap,0);
});
test('ROTATIO: square closes, alternate paths agree, rotational and translational mismatch rejected',()=>{
 const ds=['A','B','C','D'].map(id=>box(id)),es=[link('A','B',0),link('A','C',1),link('B','D',1),link('C','D',0)];
 const s=R.solve(ds,es);assert.deepEqual(s.poses.get('D').t,[1,1,0]);assert.equal(s.identitySamples,104);compare(s,R.solve(ds,es.slice().reverse()));
 assert.throws(()=>R.solve(ds,[...es.slice(0,3),{...es[3],map:[-1,-2]}]),/rotation cycle/);
 assert.throws(()=>R.solve(ds,[...es.slice(0,3),{...es[3],sideB:1}]),/translation cycle/);
 const oriented=ds.map((d,i)=>C.domain(d.id,[2,2,2],[1,1,1],90,[[1,2,3],[2,3,1],[3,1,2],[-1,-2,3]][i]));
 const q=R.solve(oriented,es);compare(q,R.solve(oriented,es.slice().reverse()));assert.notDeepEqual(q.poses.get('B').R,s.poses.get('B').R);assert.deepEqual(q.poses.get('D').t,[1,1,0]);assert.deepEqual(q.errors,{rotation:0,translation:0});
});
test('ROTATIO: immutable local transaction versus full solve, rejection preserves state',()=>{
 const ds=Array.from({length:64},(_,i)=>box(String(i))),es=ds.slice(1).map((d,i)=>link(String(i),d.id,2)),s=R.solve(ds,es),b=box('63',45),u=R.update(s,b);compare(u,R.solve([...ds.slice(0,-1),b],es));assert.equal(u.work.relations,1);assert.equal(u.work.poses,1);assert.equal(u.work.domains,1);assert.equal(u.snapshot.domains.get('0'),s.snapshot.domains.get('0'));assert.equal(u.snapshot.domains.get('62'),s.snapshot.domains.get('62'));
 assert.equal(s.local.get('63'),ds[63]);assert.throws(()=>R.update(s,box('63',90,[2,1,1])),/face metric/);assert.equal(s.local.get('63'),ds[63]);
 for(const i of [0,1,17,32,63]){const d=box(String(i),30),next=R.update(s,d),full=R.solve(ds.map((v,j)=>j===i?d:v),es);compare(next,full);}
});
test('ROTATIO: cycle transaction rejected, folded face degeneracy refused, parameter audit detects holonomy',()=>{
 const ds=['A','B','C','D'].map(id=>box(id)),es=[link('A','B',0),link('A','C',1),link('B','D',1),link('C','D',0)],s=R.solve(ds,es);
 assert.throws(()=>R.update(s,box('B',45)),/face metric|cycle/);assert.equal(s.local.get('B'),ds[1]);
 const reflected=C.domain('B',[2,2,2],[1,1,1],90,[-1,2,3]);assert.throws(()=>R.update(s,reflected),/rotation cycle/);assert.equal(s.local.get('B'),ds[1]);
 const rotated=C.domain('B',[2,2,2],[1,1,1],90,[2,3,1]);compare(R.update(s,rotated),R.rebuild(s,rotated));
 assert.throws(()=>R.solve([box('A',0),box('B',0)],[link('A','B',1)]),/degenerate face/);
 // Parametric holonomy witness, independent of geometry: two paths return a different interior coordinate.
 const p=C.solve(ds,es);const links=p.links.map((l,i)=>i===3?{...l,map:[1,-2],edge:{...l.edge,map:[1,-2]}}:l);
 assert.throws(()=>R.auditIdentities({...p,links}),/holonomy/);
});
