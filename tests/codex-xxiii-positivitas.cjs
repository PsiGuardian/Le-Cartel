'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 const edges=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]],order=[0,1,2,3,4,5];
 function allocate(E,D,order){
  const S=E.map((_,i)=>sum(D.filter((_,k)=>edges[k][0]===i)));
  const den=S.reduce((p,s)=>p*(s===0n?1n:s),1n);
  const q=D.map((d,k)=>{const i=edges[k][0];return S[i]===0n?0n:d*(E[i]<S[i]?E[i]:S[i])*(den/S[i])});
  const x=E.map(e=>e*den);
  for(const k of order){const [i,j]=edges[k];x[i]-=q[k];x[j]+=q[k];assert(x[i]>=0n,"prefix availability");}
  return {x,q,den,S};
 }
 let cases=0;
 for(let a=0n;a<=2n;a++)for(let b=0n;b<=2n;b++)for(let c=0n;c<=2n;c++)for(let mask=0;mask<64;mask++){
  const E=[a,b,c],D=edges.map((_,i)=>BigInt((mask>>i)&1)),A=allocate(E,D,order),B=allocate(E,D,[...order].reverse());
  assert(eq(A.x,B.x)&&eq(A.q,B.q),"order independence");
  assert(sum(A.x)===sum(E)*A.den,"total");
  assert(A.x.every(v=>v>=0n),"positivity");
  assert(A.q.every((v,i)=>v>=0n&&v<=D[i]*A.den),"demand cap");
  for(let i=0;i<3;i++){const out=sum(A.q.filter((_,k)=>edges[k][0]===i));assert(out===(E[i]<A.S[i]?E[i]:A.S[i])*A.den,"maximal throughput");}
  const p=[1,2,0],Ep=Array(3),Dp=Array(6);
  E.forEach((v,i)=>Ep[p[i]]=v);
  edges.forEach(([i,j],k)=>Dp[edges.findIndex(([u,v])=>u===p[i]&&v===p[j])]=D[k]);
  const C=allocate(Ep,Dp,order);
  assert(A.den===C.den&&A.x.every((v,i)=>v===C.x[p[i]]),"equivariant states");
  assert(A.q.every((v,k)=>{const[i,j]=edges[k];return v===C.q[edges.findIndex(([u,w])=>u===p[i]&&w===p[j])]}),"equivariant transfers");
  cases++;
 }
 const q=[1n,1n,1n],initial=[0n,0n,0n],after=initial.map((v,i)=>v-q[i]+q[(i+2)%3]);
 assert(eq(initial,after),"atomic cycle net");
 assert(q.every((v,i)=>v>initial[i]),"cycle cannot start");
 // Sequential steps in fixed rational units: 1/60. Requests capped by whole-unit budget, leaving exact rational residuals.
 let E=[720n,360n,0n],external=0n;
 for(let t=0;t<32;t++){
  const credit=E.map((_,i)=>BigInt((t+i)%3)*60n);
  const sink=E.map((v,i)=>{const r=BigInt((2*t+i)%4)*60n;return r<v+credit[i]?r:v+credit[i]});
  const avail=E.map((v,i)=>v+credit[i]-sink[i]);
  external+=sum(credit)-sum(sink);
  const D=edges.map((_,k)=>BigInt((t+k*3)%7)*60n);
  const A=allocate(avail,D,order);
  // Round each debit downward to the fixed ledger unit, using the same quantity for credit.
  E=avail.slice();for(let k=0;k<6;k++){const[i,j]=edges[k],v=A.q[k]/A.den;E[i]-=v;E[j]+=v;}
  assert(E.every(v=>v>=0n),"successive positivity");
  assert(sum(E)===1080n+external,"multi-step external ledger");
 }
 return {cases,permutations:cases,steps:32,cycle:true};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`POSITIVITAS: ${r.cases} exact configurations, ${r.permutations} equivariance checks, ${r.steps} successive fixed-unit steps, atomic cycle counterexample.`);
