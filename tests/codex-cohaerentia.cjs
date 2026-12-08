'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../recherches/confluentia.js'),H=require('../recherches/cohaerentia.js');
const box=(id,n=[2,2,2],a=90,o=[1,2,3])=>C.domain(id,n,[1,1,1],a,o);
const link=(a,b,k)=>({a,b,axisA:k,sideA:1,axisB:k,sideB:0});
const square=()=>C.solve(['A','B','C','D'].map(id=>box(id)),[link('A','B',0),link('A','C',1),link('B','D',1),link('C','D',0)]);
test('COHAERENTIA: four-domain identity through two paths, nonconforming nodes and folded distinct points',()=>{
 const s=square(),a=H.identity(s,'A',[2,2,1]);assert.equal(a.aliases.length,4);for(const [id,p] of [['B',[0,2,1]],['C',[2,0,1]],['D',[0,0,1]]])assert.equal(H.identity(s,id,p).key,a.key);
 const t=C.solve([box('A',[2,2,2]),box('B',[3,3,3])],[link('A','B',2)]);const r=H.identity(t,'A',[1,1,2]);assert.equal(r.aliases[1].native,false);assert.equal(r.aliases.length,2);
 const f=C.solve([box('A',[2,2,2],0)],[]);assert.notEqual(H.identity(f,'A',[2,0,0]).key,H.identity(f,'A',[0,0,2]).key);
});
test('COHAERENTIA: oriented mapping round trip',()=>{
 const a=box('A',[2,3,4]),b=box('B',[3,2,4],90,[2,1,-3]),s=C.solve([a,b],[{a:'A',b:'B',axisA:0,sideA:1,axisB:1,sideB:0,map:[1,-2]}]);
 for(let j=0;j<=3;j++)for(let k=0;k<=4;k++)assert.equal(H.identity(s,'A',[2,j,k]).key,H.identity(s,'B',[j,0,4-k]).key);
});
test('COHAERENTIA: exact conservative transfer against independent pairwise overlap oracle',()=>{
 for(let m=1;m<=5;m++)for(let n=1;n<=5;n++)for(const p of [[1,2],[2,-1],[-1,-2]]){
  const a=[m,m+1],b=[n,n+1],l={A:{counts:a},B:{counts:b},map:p},stocks=Array.from({length:a[0]*a[1]},(_,i)=>BigInt(i%7-3)),r=H.transfer(l,stocks),expected=Array(b[0]*b[1]).fill(0n);
  const aligned=a.map((_,k)=>b[p.findIndex(v=>Math.abs(v)===k+1)]),den=BigInt(aligned[0]*aligned[1]);
  for(let i=0;i<a[0];i++)for(let j=0;j<a[1];j++)for(let k=0;k<b[0];k++)for(let h=0;h<b[1];h++){
   const target=[k,h],z=[];p.forEach((v,t)=>z[Math.abs(v)-1]=v>0?target[t]:b[t]-1-target[t]);
   const overlap=(x,y,m,n)=>Math.max(0,Math.min((x+1)*n,(y+1)*m)-Math.max(x*n,y*m));
   expected[k*b[1]+h]+=stocks[i*a[1]+j]*BigInt(overlap(i,z[0],a[0],aligned[0])*overlap(j,z[1],a[1],aligned[1]));
  }
  r.numerators.forEach((v,i)=>assert.equal(v*den,expected[i]*r.denominator));assert.equal(r.output,r.input*r.denominator);
  const uniform=H.transfer(l,stocks.map(()=>1n));uniform.numerators.forEach(v=>assert.equal(v*BigInt(b[0]*b[1]),BigInt(a[0]*a[1])*uniform.denominator));
 }
 assert.throws(()=>H.transfer({A:{counts:[1,1]},B:{counts:[1,1]},map:[1,2]},[1]));
});
test('COHAERENTIA: spatial index queries and persistent refit match brute force',()=>{
 const ds=Array.from({length:64},(_,i)=>box(String(i))),es=ds.slice(1).map((d,i)=>link(String(i),d.id,2)),s=C.solve(ds,es),index=H.buildIndex(s),t=C.solve([...ds.slice(0,-1),box('63',[2,2,2],45)],es),next=H.refit(index,s,t);
 assert.deepEqual(next.changed,['63']);assert.equal(next.rebuilt,7);assert.equal(next.root.left,index.root.left);assert.notEqual(next.root,index.root);
 for(let i=-1;i<66;i++){const q={lo:[-.1,-.1,i+.1],hi:[.9,.9,i+.2]},expected=C.bounds(t).filter(b=>b.lo.every((v,k)=>v<=q.hi[k]&&q.lo[k]<=b.hi[k])).map(b=>b.id).sort();assert.deepEqual(H.query(next,q).ids,expected);}
 assert.throws(()=>H.query(next,{lo:[1,0,0],hi:[0,1,1]}));
});
test('COHAERENTIA: separating axes on oblique and orthogonal domains',()=>{
 const a=box('A'),s=C.solve([a,box('B',[2,2,2],-45)],[link('A','B',2)]);assert.equal(H.intersection(s,'A','B'),'overlap');
 const touching=C.solve([a,box('B',[2,2,2],45)],[link('A','B',2)]);assert.equal(H.intersection(touching,'A','B'),'uncertain');
 const far=C.solve([a,box('B'),box('C')],[link('A','B',2),link('B','C',2)]);assert.equal(H.intersection(far,'A','C'),'disjoint');
 const fold=C.solve([a,box('B',[2,2,2],0)],[link('A','B',2)]);assert.equal(H.intersection(fold,'A','B'),'zero-volume');
});
