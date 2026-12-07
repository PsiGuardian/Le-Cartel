'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),mv=(A,x)=>A.map(r=>dot(r,x)),tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mm=(A,B)=>A.map(r=>tr(B).map(c=>dot(r,c))),sc=(a,k)=>a.map(v=>v*k),sub=(a,b)=>a.map((v,i)=>v-b[i]),eq=(a,b)=>a.every((v,i)=>v===b[i]),meq=(A,B)=>A.every((r,i)=>eq(r,B[i])),sq=a=>dot(a,a),fro=A=>sum(A.map(sq)),det=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],rotations=[];
 for(const p of perms)for(let mask=0;mask<8;mask++)rotations.push({N:I.map((_,i)=>I[p[i]].map(v=>v*((mask>>i)&1?-1n:1n))),s:1n});
 // Include rational non-axis-aligned rotations and reflections, Q=N/5.
 for(const {N} of rotations.slice())rotations.push({N:mm(N,[[3n,-4n,0n],[4n,3n,0n],[0n,0n,5n]]),s:5n});
 const V=Array.from({length:27},(_,k)=>I.map((_,j)=>BigInt(Math.floor(k/3**j)%3-1)));
 const tensors=[[[2n,1n,0n],[1n,3n,-1n],[0n,-1n,4n]],[[0n,2n,-3n],[1n,0n,4n],[5n,-2n,1n]],[[1n,0n,0n],[0n,4n,0n],[0n,0n,9n]]];
 let orthogonal=0,vectors=0,pairs=0,tensor=0,solves=0,interpolation=0,weighted=0,axial=0,mechanical=0;
 for(const {N,s} of rotations){
  const sign=det(N)/(s**3n),Nt=tr(N),S=s*s;
  assert(meq(mm(Nt,N),I.map(r=>sc(r,S)))&&absSign(sign),"orthogonal");orthogonal++;
  for(const v of V){
   const q=mv(N,v);assert(sq(q)===S*sq(v),"vector norm");vectors++;
   for(const w of V){
    const t=mv(N,w);assert(dot(q,t)===S*dot(v,w)&&sq(sub(q,t))===S*sq(sub(v,w)),"distance and angle");pairs++;
    assert(eq(cross(q,t),sc(mv(N,cross(v,w)),sign*s)),"axial transform");axial++;
   }
   for(const A of tensors){
    const B=mm(mm(N,A),Nt); // B/s² = Q A Q^T
    assert(fro(B)===S*S*fro(A),"Frobenius");
    assert(sum(B.map((r,i)=>r[i]))===S*sum(A.map((r,i)=>r[i]))&&det(B)===S**3n*det(A),"trace determinant");tensor++;
    const b=mv(A,v);assert(eq(mv(B,q),sc(mv(N,b),S)),"transported linear equation");solves++;
    assert(dot(q,mv(B,q))===S*S*dot(v,b),"transported quadratic form");weighted++;
   }
   const A=tensors[0],B=mm(mm(N,A),Nt),r=[2n,-1n,3n],force=mv(A,v),R=mv(N,r),F=mv(N,force);
   assert(dot(F,q)===S*dot(force,v)&&eq(cross(R,F),sc(mv(N,cross(r,force)),sign*s)),"work torque");mechanical++;
  }
  const X=[[0n,0n,0n],[2n,0n,0n],[0n,3n,0n],[0n,0n,4n]],vals=[[1n,2n,0n],[0n,3n,2n],[2n,0n,-1n],[-1n,2n,3n]],t=[4n,-3n,2n];
  for(let a=0n;a<=4n;a++)for(let b=0n;b<=4n-a;b++)for(let c=0n;c<=4n-a-b;c++){
   const l=[a,b,c,4n-a-b-c],comb=Y=>I.map((_,j)=>sum(Y.map((v,i)=>l[i]*v[j]))),Xr=X.map(v=>mv(N,v).map((w,j)=>w+s*t[j])),xr=comb(Xr),x=comb(X);
   assert(eq(xr,mv(N,x).map((v,j)=>v+4n*s*t[j])),"barycentric position");
   assert(eq(comb(vals.map(v=>mv(N,v))),mv(N,comb(vals))),"barycentric field");
   assert(sum(Xr.map((v,i)=>l[i]*sq(sub(sc(v,4n),xr))))===S*sum(X.map((v,i)=>l[i]*sq(sub(sc(v,4n),x)))),"curvature certificate");interpolation++;
  }
 }
 function absSign(x){return x===1n||x===-1n}
 // Same norm but different relative direction to fixed anisotropy or external force.
 const A=tensors[2],x=[1n,0n,0n],y=[0n,1n,0n];
 assert(sq(x)===sq(y)&&dot(x,mv(A,x))!==dot(y,mv(A,y)),"fixed anisotropy counterexample");
 assert(dot(x,x)!==dot(x,y),"fixed force counterexample");
 // Non-orthogonal stretch does not preserve Euclidean norm.
 assert(sq([2n,0n,0n])!==sq(x),"scale is not rotation");
 // Orthogonal conjugacy of projections: Q diag(1,0,1) Q^T.
 let projection=0;
 const P=[[1n,0n,0n],[0n,0n,0n],[0n,0n,1n]];
 for(const {N,s} of rotations){const B=mm(mm(N,P),tr(N)),S=s*s;assert(meq(mm(B,B),B.map(r=>sc(r,S)))&&meq(B,tr(B)),"projection transport");for(const v of V){assert(eq(mv(B,mv(N,v)),sc(mv(N,mv(P,v)),S)),"projection equivariance");projection++;}}
 return {orthogonal,vectors,pairs,tensor,solves,interpolation,weighted,axial,mechanical,projection};
}
console.log('COVARIANTIA:',qualify((c,m)=>assert.ok(c,m)));
