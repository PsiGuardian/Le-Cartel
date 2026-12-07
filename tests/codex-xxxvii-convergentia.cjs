'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n};
 const Q=(a,b=1n)=>{if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>le(a,b)&&le(b,a),zero=a=>a[0]===0n;
 const dot=(a,b)=>a.reduce((s,v,i)=>add(s,mul(v,b[i])),Q(0n)),mv=(A,x)=>A.map(r=>dot(r,x)),plus=(a,b)=>a.map((v,i)=>add(v,b[i])),minus=(a,b)=>a.map((v,i)=>sub(v,b[i])),scale=(a,c)=>a.map(v=>mul(v,c));
 const veq=(a,b)=>a.every((v,i)=>eq(v,b[i]));
 const diag=a=>a.map((v,i)=>a.map((_,j)=>i===j?v:0n));
 const matrices=[
 {A:diag([1n,4n,9n]),lo:1n,hi:9n,M:[1n,4n,9n],pl:Q(1n),ph:Q(1n)},
 {A:diag([1n,9n,25n]),lo:1n,hi:25n,M:[1n,3n,5n],pl:Q(1n),ph:Q(5n)},
 {A:[[4n,-1n,0n],[-1n,4n,-1n],[0n,-1n,4n]],lo:2n,hi:6n,M:[4n,4n,4n],pl:Q(1n,2n),ph:Q(3n,2n)},
 {A:[[4n,-1n,0n],[-1n,6n,-1n],[0n,-1n,8n]],lo:2n,hi:10n,M:[4n,6n,8n],pl:Q(1n,2n),ph:Q(3n,2n)}
 ];
 let systems=0,steps=0,orthogonal=0,cheb=0,preconditioned=0,identity=0,singular=0,cluster=0;
 function solve(A,truth,start,M,lo,hi,limit){
  const b=mv(A,truth),norm=e=>dot(e,mv(A,e));let x=start,r=minus(b,mv(A,x)),z=r.map((v,i)=>div(v,Q(M[i]))),d=z,rz=dot(r,z),E0=norm(minus(truth,x)),prev=E0,dirs=[],rs=[r],count=0;
  let Tprev=Q(1n),Tcur=eq(lo,hi)?Q(1n):div(add(hi,lo),sub(hi,lo));
  while(!zero(rz)){
   const Ad=mv(A,d);assert(dot(d,Ad)[0]>0n,"positive curvature");
   for(const old of dirs){assert(zero(dot(old,Ad)),"A conjugacy");orthogonal++}
   dirs.push(d);const alpha=div(rz,dot(d,Ad));
   x=plus(x,scale(d,alpha));r=minus(r,scale(Ad,alpha));count++;steps++;
   assert(veq(r,minus(b,mv(A,x))),"true residual");
   for(const old of dirs)assert(zero(dot(old,r)),"Galerkin orthogonality");
   for(const old of rs)assert(zero(dot(old,r.map((v,i)=>div(v,Q(M[i]))))),"preconditioned residual orthogonality");
   rs.push(r);
   const E=norm(minus(truth,x));assert(le(E,prev),"energy monotone");
   if(eq(lo,hi))assert(zero(E),"single eigenvalue");
   else {assert(le(mul(E,mul(Tcur,Tcur)),E0),"Chebyshev squared bound");cheb++;
    [Tprev,Tcur]=[Tcur,sub(mul(mul(Q(2n),div(add(hi,lo),sub(hi,lo))),Tcur),Tprev)];}
   prev=E;assert(count<=limit,"finite termination");
   z=r.map((v,i)=>div(v,Q(M[i])));const next=dot(r,z);d=plus(z,scale(d,div(next,rz)));rz=next;
  }
  assert(zero(norm(minus(truth,x))),"exact solution modulo kernel");
  return count;
 }
 const vs=Array.from({length:27},(_,k)=>Array.from({length:3},(_,i)=>Q(BigInt(Math.floor(k/3**i)%3-1))));
 for(const {A:raw,lo,hi,M,pl,ph} of matrices){
  const A=raw.map(r=>r.map(v=>Q(v)));
  for(const truth of vs)for(const start of [vs[0],vs[13],vs[26]]){
   solve(A,truth,start,[1n,1n,1n],Q(lo),Q(hi),3);systems++;
   const count=solve(A,truth,start,M,pl,ph,3);systems++;preconditioned++;
   if(eq(pl,ph)){assert(count<=1,"ideal preconditioner");identity++;}
  }
 }
 const L=[[2n,-1n,-1n],[-1n,2n,-1n],[-1n,-1n,2n]].map(r=>r.map(v=>Q(v)));
 for(const truth of vs)for(const start of [vs[0],vs[13],vs[26]]){assert(solve(L,truth,start,[1n,1n,1n],Q(3n),Q(3n),1)<=1,"compatible singular system");singular++;}
 const A=diag([1n,1n,100n]).map(r=>r.map(v=>Q(v)));
 for(const truth of vs){assert(solve(A,truth,vs[13],[1n,1n,1n],Q(1n),Q(100n),2)<=2,"two active eigenvalues");cluster++;}
 return {systems,preconditioned,identity,singular,cluster,steps,orthogonal,cheb};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('CONVERGENTIA:',r);
