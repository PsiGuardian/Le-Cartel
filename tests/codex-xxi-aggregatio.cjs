'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n);
 const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[0,4],[2,6],[1,5],[3,7]];
 const p=[0,0,1,1,2,2,3,3],q=[0,0,1,1],r=[0,0],pq=p.map(i=>q[i]);
 const aggregate=(x,m,k)=>Array.from({length:k},(_,i)=>sum(x.filter((_,j)=>m[j]===i)));
 const flux=(edges,f,m,k)=>{let a=Array.from({length:k},()=>Array(k).fill(0n));edges.forEach(([i,j],t)=>{let u=m[i],v=m[j];if(u!==v){a[u][v]+=f[t];a[v][u]-=f[t]}});return a};
 const mergeFlux=(a,m,k)=>{let b=Array.from({length:k},()=>Array(k).fill(0n));for(let i=0;i<a.length;i++)for(let j=0;j<a.length;j++)if(m[i]!==m[j])b[m[i]][m[j]]+=a[i][j];return b};
 const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>Array.isArray(v)?eq(v,b[i]):v===b[i]);
 let n=0;
 for(let t=0;t<256;t++){
   const x=Array.from({length:8},(_,i)=>BigInt(100+i*3+t%7));
   const f=edges.map((_,j)=>BigInt((t*(j+3)+j*j)%19-9));
   const s=x.map((_,i)=>BigInt((t+i*5)%9-4));
   const y=x.map((v,i)=>v+s[i]);edges.forEach(([i,j],e)=>{y[i]-=f[e];y[j]+=f[e]});
   const F=flux(edges,f,p,4),G=mergeFlux(F,q,2),H=flux(edges,f,pq,2);
   assert(eq(G,H),"flux associativity");
   assert(eq(aggregate(aggregate(x,p,4),q,2),aggregate(x,pq,2)),"stock associativity");
   for(const [m,k,a] of [[p,4,F],[pq,2,H]]){
     const xg=aggregate(x,m,k),sg=aggregate(s,m,k),yg=aggregate(y,m,k);
     assert(eq(yg,xg.map((v,i)=>v+sg[i]-sum(a[i]))),"group balance");
     assert(sum(yg)===sum(y),"total");
   }
   assert(eq(mergeFlux(G,r,1),[[0n]]),"internal cancellation");
   assert(sum(y)-sum(x)===sum(s),"source balance");
   // Reassignment of index 3 from regional group 0 to 1 after the step.
   const next=pq.map((v,i)=>i===3?1:v);
   const reallocation=aggregate(y,next,2).map((v,i)=>v-aggregate(y,pq,2)[i]);
   assert(eq(reallocation,[-y[3],y[3]]),"moving partition");
   assert(eq(aggregate(y,next,2),aggregate(x,pq,2).map((v,i)=>v+aggregate(s,pq,2)[i]-sum(H[i])+reallocation[i])),"moving balance");
   n++;
 }
 // Equal coarse totals, unequal next totals; chain 0--1--2, diffusion lambda=1/2.
 const evolve2=x=>[x[0]+x[1],x[0]+x[2],x[1]+x[2]];
 const a=[2n,0n,0n],b=[0n,2n,0n],m=[0,0,1];
 assert(eq(aggregate(a,m,2),aggregate(b,m,2)),"same initial coarse");
 assert(!eq(aggregate(evolve2(a),m,2),aggregate(evolve2(b),m,2)),"not closed");
 // Exact closure on pair groups: average each group, then exchange uniformly.
 const K=[[2n,2n,1n,1n],[2n,2n,1n,1n],[1n,1n,2n,2n],[1n,1n,2n,2n]]; // /6
 let closure=0;
 for(let t=0;t<64;t++){
 const x=Array.from({length:4},(_,i)=>BigInt((t*(i+1)+i*i)%13));
 const y=K.map(row=>sum(row.map((v,i)=>v*x[i])));
 const [a,b]=aggregate(x,[0,0,1,1],2);
 assert(eq(aggregate(y,[0,0,1,1],2),[4n*a+2n*b,2n*a+4n*b]),"closed coarse map");closure++;
 }
 return {cases:n,closure,counterexample:{first:[2,0],second:[1,1]}};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`AGGREGATIO: ${r.cases} exact hierarchical balances, ${r.closure} closure checks and nonclosure counterexample.`);
