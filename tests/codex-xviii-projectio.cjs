'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const N=6, g=[];
 for(const sign of [1,-1])for(let k=0;k<N;k++)g.push(Array.from({length:N},(_,i)=>((sign*i+k)%N+N)%N));
 const G=BigInt(g.length);
 const sum=v=>v.reduce((a,b)=>a+b,0n);
 const dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
 const eq=(a,b)=>a.every((x,i)=>x===b[i]);
 const Q=v=>v.map((_,i)=>sum(g.map(p=>v[p[i]])));
 const M=v=>v.map((x,i)=>2n*x+v[(i+5)%6]+v[(i+1)%6]);
 let x=[4n,1n,0n,1n,0n,0n],s=Q(x),d=x.map((v,i)=>G*v-s[i]),den=1n;
 const initialD=dot(d,d);
 const rows=[];
 for(let n=0;n<=32;n++){
   assert(eq(Q(s),s.map(v=>G*v)),"idempotence numerator");
   assert(Q(d).every(v=>v===0n),"residual in kernel");
   assert(dot(s,d)===0n,"orthogonality");
   assert(eq(x.map(v=>G*v),s.map((v,i)=>v+d[i])),"reconstruction");
   assert(G*G*dot(x,x)===dot(s,s)+dot(d,d),"pythagoras");
   assert(sum(x)===6n*den,"total");
   assert(x.every(v=>v>=0n),"positivity");
   assert(dot(d,d)<=initialD*den*den,"norm bound");
   assert(eq(Q(M(x)),M(Q(x))),"commutation");
   if([0,1,2,4,8,32].includes(n))rows.push({n,x:x.map(v=>Number(v)/Number(den)),defectSquared:Number(dot(d,d))/Number(G*G*den*den)});
   x=M(x);s=M(s);d=M(d);den*=4n;
 }
 // Square with center, D4 action on planar polar vectors. Use exact signed permutation matrices.
 const points=[[0,0],[1,0],[0,1],[-1,0],[0,-1]];
 const acts=[];
 for(let k=0;k<4;k++)for(let f=0;f<2;f++){
   const R=([a,b])=>{if(f)b=-b;for(let j=0;j<k;j++)[a,b]=[-b,a];return [a,b]};
   acts.push({R,p:points.map(p=>points.findIndex(q=>eq(q,R(p))))});
 }
 const Qv=v=>{
   const out=Array(10).fill(0n);
   for(const {R,p} of acts)for(let i=0;i<5;i++){const [a,b]=R([v[2*i],v[2*i+1]]);out[2*p[i]]+=a;out[2*p[i]+1]+=b;}
   return out;
 };
 const radial=[0n,0n,1n,0n,0n,1n,-1n,0n,0n,-1n];
 const basis=Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>i===j?1n:0n));
 for(const b of basis){
   const q=Qv(b);assert(eq(Qv(q),q.map(v=>8n*v)),"vector idempotence");
   assert(eq(q,radial.map(v=>v*dot(b,radial)*2n)),"radial rank 1");
   for(const c of basis)assert(dot(b,Qv(c))===dot(Qv(b),c),"self-adjoint");
 }
 return {scalarStates:33,vectorBasis:10,vectorRank:1,rows};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`PROJECTIO: ${r.scalarStates} exact scalar states; ${r.vectorBasis} vector basis cases; rank ${r.vectorRank}.`);
