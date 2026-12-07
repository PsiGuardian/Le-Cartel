'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const A=[[2n,-1n,0n],[-1n,2n,-1n],[0n,-1n,2n]],B=[[3n,2n,1n],[2n,4n,2n],[1n,2n,3n]];
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),mul=(A,x)=>A.map(r=>dot(r,x)),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,k)=>a.map(v=>v*k),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const vecs=Array.from({length:27},(_,k)=>Array.from({length:3},(_,i)=>BigInt(Math.floor(k/3**i)%3-1)));
 let exact=0,approx=0,singular=0,rankOne=0,changed=0,projection=0;
 for(const p of vecs)for(const d of vecs){
  const b0=mul(A,p),b1=add(b0,d),corr=mul(B,d); // correction numerator /4
  const p1=add(scale(p,4n),corr);
  assert(eq(mul(A,p1),scale(b1,4n))&&eq(p1,mul(B,b1)),"fixed operator");exact++;
  for(const e of [[1n,0n,0n],[0n,-1n,1n]]){
   const old=add(p,e),r=sub(b1,mul(A,old));
   assert(eq(r,sub(d,mul(A,e))),"inherited residual");
   assert(eq(add(scale(old,4n),mul(B,r)),p1),"approximate warm start");approx++;
  }
  for(const h of [[1n,0n,0n],[0n,1n,-1n]])for(const k of [-1n,1n,2n,3n]){
   const Bh=mul(B,h),den=4n+k*dot(h,Bh);
   if(den<=0n)continue;
   const C=A.map((row,i)=>row.map((v,j)=>v+k*h[i]*h[j]));
   // p1 /4 solves A x=b1. Rank-one update, common denominator 4*den.
   const updated=sub(scale(p1,den),scale(Bh,k*dot(h,p1)));
   assert(eq(mul(C,updated),scale(b1,4n*den)),"rank-one changed operator");rankOne++;
   const r=sub(b1,mul(C,p));
   assert(eq(r,sub(d,scale(h,k*dot(h,p)))),"operator change residual");
   assert(eq(mul(C,sub(updated,scale(p,4n*den))),scale(r,4n*den)),"changed operator correction");changed++;
  }
 }
 const D=[[1n,0n,-1n],[-1n,1n,0n],[0n,-1n,1n]],T=D[0].map((_,i)=>D.map(row=>row[i])),L=[[2n,-1n,-1n],[-1n,2n,-1n],[-1n,-1n,2n]];
 for(const v of vecs)for(const dv of vecs){
  const b0=mul(D,v),b1=mul(D,add(v,dv)),r=sub(scale(b1,3n),mul(L,b0)); // /3
  const delta=sub(b1,b0);assert(eq(r,scale(delta,3n)),"singular compatible residual");
  const p1=add(b0,delta);assert(eq(mul(L,p1),scale(b1,3n)),"singular pressure correction");
  for(const g of [-3n,0n,3n]){assert(eq(mul(L,p1.map(x=>x+g)),scale(b1,3n))&&eq(mul(T,p1.map(x=>x+g)),mul(T,p1)),"gauge");singular++;}
  const u0=sub(scale(v,3n),mul(T,b0)),du=sub(scale(dv,3n),mul(T,delta)),u1=add(u0,du);
  assert(eq(u1,sub(scale(add(v,dv),3n),mul(T,p1)))&&eq(mul(D,u1),[0n,0n,0n]),"incremental velocity projection");projection++;
 }
 assert(eq(mul(A,[3n,2n,1n]),[4n,0n,0n]),"local residual global correction");
 assert(sum([1n,0n,0n])!==0n,"incompatible singular rhs");
 // Pure gauge residual test: every output of L sums to zero.
 assert(vecs.every(p=>sum(mul(L,p))===0n),"range compatibility");
 return {exact,approx,singular,rankOne,changed,projection};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('CORRECTIO:',r);
