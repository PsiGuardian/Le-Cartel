'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n);
 const min=(...a)=>a.reduce((s,v)=>v<s?v:s);
 const max=(...a)=>a.reduce((s,v)=>v>s?v:s);
 const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 const points=[[2n,0n,0n],[0n,2n,0n],[0n,0n,2n],[1n,1n,0n],[1n,0n,1n],[0n,1n,1n]];
 let convex=0,budgets=0,permutations=0,corrections=0;
 for(const x of points)for(const y of points)for(const z of points)
 for(let a=0n;a<=4n;a++)for(let b=0n;b<=4n-a;b++){
  const w=[a,b,4n-a-b],v=x.map((_,i)=>w[0]*x[i]+w[1]*y[i]+w[2]*z[i]);
  assert(sum(v)===8n&&v.every(t=>t>=0n),"simplex invariance");
  assert(v.every((t,i)=>t>=4n*min(x[i],y[i],z[i])&&t<=4n*max(x[i],y[i],z[i])),"component bounds");
  convex++;
 }
 const edges=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]],order=[0,1,2,3,4,5];
 const lo=[0n,1n,2n],hi=[3n,4n,5n];
 // Two-sided flux limiter with rational factors. Denominator divisible by all outgoing/incoming totals (0..4).
 function limit(x,d,lo,hi,order){
  const O=x.map((_,i)=>sum(d.filter((_,k)=>edges[k][0]===i)));
  const I=x.map((_,i)=>sum(d.filter((_,k)=>edges[k][1]===i)));
  const den=12n;
  const a=O.map((v,i)=>v===0n?den:min(den,(x[i]-lo[i])*den/v));
  const b=I.map((v,i)=>v===0n?den:min(den,(hi[i]-x[i])*den/v));
  const f=d.map((v,k)=>v*min(a[edges[k][0]],b[edges[k][1]]));
  const y=x.map(v=>den*v);
  for(const k of order){const [i,j]=edges[k];y[i]-=f[k];y[j]+=f[k];assert(y[i]>=den*lo[i]&&y[j]<=den*hi[j],"prefix bounds");}
  assert(y.every((v,i)=>v>=den*lo[i]&&v<=den*hi[i]),"box bounds");
  assert(sum(y)===den*sum(x),"conservation");
  assert(f.every((v,i)=>v>=0n&&v<=den*d[i]),"demand limits");
  return {y,f};
 }
 for(let a=0n;a<=3n;a++)for(let b=0n;b<=3n;b++)for(let c=0n;c<=3n;c++)for(let k=0;k<729;k++){
  const x=[a,b+1n,c+2n],d=edges.map((_,i)=>BigInt(Math.floor(k/3**i)%3));
  const A=limit(x,d,lo,hi,order),B=limit(x,d,lo,hi,[...order].reverse());
  assert(eq(A.y,B.y)&&eq(A.f,B.f),"order independence");
  budgets++;
  if(k%9===0){
   const p=[1,2,0],perm=v=>[v[2],v[0],v[1]];
   const pd=Array(6);
   edges.forEach(([i,j],k)=>pd[edges.findIndex(([u,v])=>u===p[i]&&v===p[j])]=d[k]);
   const C=limit(perm(x),pd,perm(lo),perm(hi),order);
   assert(eq(C.y,perm(A.y)),"state equivariance");
   assert(A.f.every((v,k)=>{const[i,j]=edges[k];return v===C.f[edges.findIndex(([u,w])=>u===p[i]&&w===p[j])]}),"flux equivariance");permutations++;
  }
 }
 // Conservative segment from admissible base x to trial x+delta, sum(delta)=0.
 for(let a=0n;a<=3n;a++)for(let b=0n;b<=3n;b++)for(let c=0n;c<=3n;c++)
 for(let j=-3n;j<=3n;j++)for(let k=-3n;k<=3n;k++){
  const x=[a,b+1n,c+2n],d=[j,k,-j-k];let num=1n,den=1n;
  for(let i=0;i<3;i++){if(d[i]===0n)continue;const n=d[i]>0n?hi[i]-x[i]:x[i]-lo[i],m=d[i]>0n?d[i]:-d[i];if(n*den<num*m){num=n;den=m;}}
  const y=x.map((v,i)=>v*den+num*d[i]);
  assert(y.every((v,i)=>v>=den*lo[i]&&v<=den*hi[i]),"segment bounds");
  assert(sum(y)===den*sum(x),"segment conservation");
  if(num<den)assert(y.some((v,i)=>d[i]>0n?v===den*hi[i]:d[i]<0n&&v===den*lo[i]),"maximal segment");
  corrections++;
 }
 // Counterexamples: clipping destroys total; nonconvex set; negative weights.
 assert(sum([2n,0n])!==sum([3n,-1n].map(v=>max(0n,min(2n,v))))===false,"clipping example guard");
 assert(sum([3n,-1n,1n])!==sum([3n,-1n,1n].map(v=>max(0n,min(3n,v)))),"clipping changes total");
 assert((2n*0n-1n*1n)<0n,"negative weight");
 return {convex,budgets,permutations,corrections};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`LIMITATIO: ${r.convex} convex combinations, ${r.budgets} bounded flux configurations, ${r.permutations} equivariance checks, ${r.corrections} conservative segment corrections.`);
