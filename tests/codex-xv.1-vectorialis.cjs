'use strict';
const assert=require('node:assert/strict');
function vector(assert){
 // Coordinates in a 60-degree basis; physical squared norm a²+ab+b².
 const R=([a,b])=>[-b,a+b],S=([a,b])=>[a+b,-b],rot=(v,k)=>{for(let i=0;i<k;i++)v=R(v);return v};
 const norm=([a,b])=>a*a+a*b+b*b,eq=(a,b)=>a.every((v,i)=>v===b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),zero=[0n,0n];
 const reconstruct=v=>[zero,...Array.from({length:6},(_,i)=>rot(v,i))];
 const next=x=>x.map((v,i)=>i===0?x.slice(1).reduce(add,mul(v,2n)):add(add(add(mul(v,5n),x[0]),x[1+(i+4)%6]),x[1+i%6]));
 let fields=0,rotations=0,reflections=0,steps=0;
 for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++){
  let v=[a,b],x=reconstruct(v);
  assert(eq(rot(v,6),v)&&eq(S(S(v)),v)&&eq(S(R(v)),rot(S(v),5)),"D6 representation");
  assert(eq(x.reduce(add,zero),zero)&&x.reduce((s,p)=>s+norm(p),0n)===6n*norm(v),"momentum and energy");
  assert(eq(R(v),v)===(a===0n&&b===0n),"center stabilizer");
  for(let k=0;k<6;k++){
   assert(x.slice(1).every((p,i)=>eq(rot(p,k),x[1+(i+k)%6])),"C6 field invariance");rotations++;
   const reflected=x.slice(1).every((p,i)=>eq(rot(S(p),k),x[1+((k-i)%6+6)%6]));
   assert(reflected===(b===0n),"D6 stabilizer radial restriction");reflections++;
  }
  for(let k=0;k<=8;k++){assert(x.every((p,i)=>eq(p,reconstruct(v)[i])),"vector quotient trajectory");steps++;x=next(x);v=mul(v,6n)}
  fields++;
 }
 return {fields,rotations,reflections,steps};
}
console.log('XV.1-VECTORIALIS',vector((c,m)=>assert.ok(c,m)));
