'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const D=require('../recherches/dimensio.js'),M=require('../recherches/metrica.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
function vertices(g,m){const out=[];for(let i=0;i<=g.counts[0];i++)for(let j=0;j<=g.counts[1];j++)for(let k=0;k<=g.counts[2];k++){const p=M.point(g,i,j,k);out[p.id]=D.realize(m,p.coefficients);}return out;}
function cartArea(a,b){const w=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)w.push(a[i]*b[j]-a[j]*b[i]);return Math.hypot(...w);}
test('METRICA: stable identities and topology through rank collapse and reopening',()=>{
 const g=M.grid([3,4,5]),p=M.point(g,1,1,0),q=M.point(g,0,1,5),before=JSON.stringify(g),fold=D.geometry(0,0),open=D.geometry(90,90);
 const a=M.point(g,3,1,0),b=M.point(g,0,1,5);assert.notEqual(a.id,b.id);near(D.distance(fold,a.coefficients,b.coefficients),0);near(D.distance(open,a.coefficients,b.coefficients),Math.SQRT2);
 const e=[...M.edges(g)],faces=[...M.boundary(g)];assert.equal(new Set(e.map(x=>x.join(','))).size,e.length);assert.equal(new Set(faces.map(x=>x.slice().sort((a,b)=>a-b).join(','))).size,faces.length);assert.equal(e.length,M.measure(g,open).edgeCounts.reduce((s,x)=>s+x,0));assert.equal(faces.length,M.measure(g,open).boundaryQuads);
 near(M.measure(g,fold).volume,0);near(M.measure(g,open).volume,1);near(M.measure(g,D.geometry(90,90)).volume,1);assert.equal(JSON.stringify(g),before);assert.notEqual(p.id,q.id);
});
test('METRICA: aggregate measures match explicit Cartesian realization in 125 states',()=>{
 const g=M.grid([2,3,4],[[1,.2,0,.1],[0,1,.2,0],[.1,0,1,.3]],[1,-2,.2,1]);
 for(const a of [0,15,45,90,180])for(const b of [0,15,45,90,180])for(const r of [-1,-.5,0,.5,1]){
  const m=D.geometry(a,b,r),v=vertices(g,m),stats=M.measure(g,m);let edges=0,area=0;
  for(const [i,j] of M.edges(g))edges+=Math.hypot(...sub(v[i],v[j]));
  for(const [i,j,k,l] of M.boundary(g))area+=.5*(cartArea(sub(v[j],v[i]),sub(v[k],v[i]))+cartArea(sub(v[k],v[i]),sub(v[l],v[i])));
  near(stats.edgeLength,edges);near(stats.boundaryArea,area);const A=v[0],B=v[M.id(g,2,0,0)],C=v[M.id(g,0,3,0)],E=v[M.id(g,0,0,4)],u=sub(B,A),w=sub(C,A),z=sub(E,A),dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0),aa=dot(u,u),bb=dot(w,w),cc=dot(z,z),ab=dot(u,w),ac=dot(u,z),bc=dot(w,z);near(stats.volume**2,aa*bb*cc+2*ab*ac*bc-aa*bc**2-bb*ac**2-cc*ab**2);
 }
});
test('METRICA: phase continuity and bound across 201 samples',()=>{
 const a=D.geometry(0,0,1),b=D.geometry(90,75,-.5),x=[1,2,-3,4],y=[0,1,2,-1];let prev=a;
 for(let i=0;i<=200;i++){const m=M.interpolate(a,b,i/200);const change=Math.abs(D.distance(m,x,y)-D.distance(prev,x,y));assert.ok(change<=M.distanceChangeBound(m,prev,x,y)+1e-12);prev=m;}
 assert.deepEqual(M.interpolate(a,b,0),a);assert.deepEqual(M.interpolate(a,b,1),b);assert.throws(()=>M.interpolate(a,b,1.1));
});
test('METRICA: invariants and subdivision independence',()=>{
 const a=M.grid([1,1,1]),b=M.grid([1000,1000,1000]);assert.equal(b.cells,1e9);assert.equal(b.vertices,1003003001);
 for(let i=0;i<=24;i++){const m=D.geometry(i*15,i*15);const p=M.measure(a,m),q=M.measure(b,m);near(p.volume,q.volume);near(p.boundaryArea,q.boundaryArea);near(p.lengths[0],1);near(p.lengths[1],1);near(p.lengths[2],1);near(p.volume,Math.abs(Math.sin(i*Math.PI/12)));}
 assert.throws(()=>M.grid([0,2,3]));assert.throws(()=>M.point(a,2,0,0));assert.throws(()=>M.grid([1,1,1],[[1,2,3,4]]));
});
