'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 let remaps=0,rows=0,splits=0,moments=0;
 for(let m1=1n;m1<=2n;m1++)for(let m2=1n;m2<=2n;m2++)
 for(let a=-1n;a<=1n;a++)for(let b=-1n;b<=1n;b++)for(let c=-1n;c<=1n;c++)for(let d=-1n;d<=1n;d++){
 const v=[[a,b],[c,d]],m=[m1,m2];
 const X=m.map((M,i)=>[M,M*v[i][0],M*v[i][1],M*dot(v[i],v[i])+2n*BigInt(i+1)]);
 for(let s=0n;s<=4n;s++)for(let t=0n;t<=4n;t++){
  const W=[[s,t],[4n-s,4n-t]];
  const Y=W.map(w=>X[0].map((_,k)=>sum(w.map((v,i)=>v*X[i][k]))));
  for(let k=0;k<4;k++)assert(sum(Y.map(y=>y[k]))===4n*sum(X.map(x=>x[k])),"extensive conservation");
  for(let j=0;j<2;j++){
   const [M,P,Q,E]=Y[j];const A=W[j][0]*m1,B=W[j][1]*m2;
   if(M===0n){assert(Y[j].every(v=>v===0n),"empty row");continue;}
   assert(M>0n&&E*M>=P*P+Q*Q,"admissible internal energy");
   const diff=[a-c,b-d],rawK=sum(W[j].map((w,i)=>w*m[i]*dot(v[i],v[i])));
   assert(M*rawK-P*P-Q*Q===A*B*dot(diff,diff),"variance identity");
   assert(M*(E-rawK)>=0n,"carried internal energy");
   rows++;
  }
  remaps++;
 }
 }
 for(let m=1n;m<=4n;m++)for(let v=-3n;v<=3n;v++)
 for(let a=0n;a<=6n;a++)for(let b=0n;b<=6n-a;b++){
  const X=[m,m*v,m*v*v+2n],W=[a,b,6n-a-b],Y=W.map(w=>X.map(x=>w*x));
  assert(X.every((x,k)=>sum(Y.map(y=>y[k]))===6n*x),"split merge");
  for(const [M,P,E] of Y){assert(P===M*v,"intensive velocity");assert(M===0n?E===0n:M*E>=P*P,"admissible split");}
  splits++;
 }
 for(let m=1n;m<=3n;m++)for(let n=1n;n<=3n;n++)
 for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++){
  const R=[2n,3n],U=[-1n,2n],r=[[R[0]-n*a,R[1]-n*b],[R[0]+m*a,R[1]+m*b]],v=[[U[0]-n*c,U[1]-n*d],[U[0]+m*c,U[1]+m*d]],M=m+n;
  const P=U.map((_,k)=>m*v[0][k]+n*v[1][k]);
  assert(P.every((x,k)=>x===M*U[k]),"momentum");
  assert(R.every((x,k)=>m*r[0][k]+n*r[1][k]===M*x),"center of mass");
  assert(m*dot(v[0],v[0])+n*dot(v[1],v[1])===M*dot(U,U)+m*n*M*(c*c+d*d),"relative kinetic");
  assert(m*cross(r[0],v[0])+n*cross(r[1],v[1])===cross(R,P)+m*n*M*(a*d-b*c),"internal angular");
  moments++;
 }
 assert(cross([1n,0n],[0n,1n])+cross([-1n,0n],[0n,-1n])===2n,"angular positive");
 assert(cross([1n,0n],[0n,-1n])+cross([-1n,0n],[0n,1n])===-2n,"angular negative");
 return {remaps,rows,splits,moments};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`REDISTRIBUTIO: ${r.remaps} conservative remaps, ${r.rows} nonempty output rows, ${r.splits} subdivisions, ${r.moments} mechanical configurations verified.`);
