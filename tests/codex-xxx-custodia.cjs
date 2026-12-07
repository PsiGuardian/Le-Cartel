'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const b=[4n,8n,12n], D=8n;
 const mul=(A,x)=>A.map(row=>sum(row.map((a,j)=>a*x[j])));
 const margin=(A,r,b)=>mul(A,b).map((v,i)=>D*b[i]-v-r[i]);
 const configs=[];
 // Each integer matrix is scaled by 1/8; defects similarly.
 for(let k=0;k<64;k++){
  const A=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>BigInt(i===j?2+(k>>i&1):((k>>((i+j)%3+3))&1))));
  const slack=margin(A,[0n,0n,0n],b);
  assert(slack.every(v=>v>=0n),"admissible matrix");
  const r=slack.map((v,i)=>v*BigInt((k+i)%3)/2n);
  assert(margin(A,r,b).every(v=>v>=0n),"certified box");
  configs.push({A,r});
 }
 let corners=0,steps=0,local=0;
 for(const {A,r} of configs){
  for(let m=0;m<8;m++){
   const x=b.map((v,i)=>(m>>i&1)?v:0n);
   assert(mul(A,x).every((v,i)=>v+r[i]<=D*b[i]),"box corners");corners++;
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const B=A.map(row=>row.slice());B[i][j]+=1n;
   const R=r.slice();R[i]+=1n;
   const old=margin(A,r,b),fresh=margin(B,R,b);
   assert(eq(fresh,old.map((v,k)=>k===i?v-b[j]-1n:v)),"local margin update");
   const c=b.slice();c[j]+=1n;
   assert(eq(margin(A,r,c),old.map((v,k)=>v+(k===j?D:0n)-A[k][j])),"changed envelope column");
   local++;
  }
 }
 for(let k=0;k<64;k++)for(let m=0;m<8;m++){
  let x=b.map((v,i)=>(m>>i&1)?v:0n),den=1n;
  for(let n=0;n<32;n++){
   const {A,r}=configs[(k+17*n)%64];
   const z=mul(A,x).map((v,i)=>v+r[i]*den);
   const y=z.map((v,i)=>((n+i+k)%3===0?v/2n:v)); // nonnegative subsolution, integer division downward
   den*=D;
   assert(y.every((v,i)=>v>=0n&&v<=b[i]*den),"switched box");
   x=y;steps++;
  }
 }
 // Fixed A = [[1/2,1/4],[1/4,1/2]], rho = [1/2,1/4].
 // b*=(5/3,4/3), represented in thirds; fixed point exact.
 const B=[[2n,1n],[1n,2n]],r=[2n,1n],star=[5n,4n];
 assert(eq(mul(B,star).map((v,i)=>v+3n*r[i]),star.map(v=>4n*v)),"minimal fixed point");
 let x=[0n,0n],den=1n;
 for(let n=0;n<32;n++){
  const y=mul(B,x).map((v,i)=>v+r[i]*den);
  assert(y.every((v,i)=>v>=4n*x[i]&&3n*v<=4n*den*star[i]),"monotone lower bound");
  x=y;den*=4n;
 }
 // Individual mode stable does not imply stability under arbitrary switching.
 const A1=[[0n,2n],[0n,0n]],A2=[[0n,0n],[2n,0n]];
 assert(eq(mul(A1,mul(A1,[1n,1n])),[0n,0n]),"nilpotent 1");
 assert(eq(mul(A2,mul(A2,[1n,1n])),[0n,0n]),"nilpotent 2");
 assert(eq(mul(A2,mul(A1,[0n,1n])),[0n,4n]),"switch growth");
 // Terminal-only certificate fails at intermediate step.
 assert(2n*1n>1n&&0n*2n<=1n,"intermediate violation");
 return {certificates:configs.length,corners,steps,local,minimumIterations:32};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('CUSTODIA:',r);
