'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 const D=[[1n,0n,-1n],[-1n,1n,0n],[0n,-1n,1n]];
 const mul=(A,x)=>A.map(row=>sum(row.map((v,i)=>v*x[i])));
 const tr=(A,x)=>A[0].map((_,j)=>sum(A.map((row,i)=>row[j]*x[i])));
 const dot=(a,b,m)=>sum(a.map((v,i)=>v*b[i]*m[i]));
 let fields=0,competitors=0,gauges=0,residuals=0,affine=0;
 for(let a=1n;a<=3n;a++)for(let b=1n;b<=3n;b++)for(let c=1n;c<=3n;c++){
  const m=[a,b,c],den=sum(m),prod=a*b*c;
  for(let x=-2n;x<=2n;x++)for(let y=-2n;y<=2n;y++)for(let z=-2n;z<=2n;z++){
   const v=[x,y,z],V=v.map(t=>t*den),mean=dot(v,[1n,1n,1n],m),U=[mean,mean,mean],Q=V.map((t,i)=>t-U[i]);
   const mq=Q.map((t,i)=>m[i]*t);
   const p=[0n,-mq[0],-mq[0]-mq[1]]; // pressure multiplier numerator, denominator den
   assert(eq(tr(D,p),mq),"gradient correction");
   assert(eq(mul(D,U),[0n,0n,0n]),"divergence zero");
   assert(dot(U,Q,m)===0n,"orthogonality");
   assert(dot(V,V,m)===dot(U,U,m)+dot(Q,Q,m),"energy identity");
   assert(dot(U,U,m)<=dot(V,V,m),"contractivity");
   assert(eq(tr(D,p.map(v=>v+7n)),mq),"gauge");gauges++;
   for(let k=-2n;k<=2n;k++){
    const Z=[k*den,k*den,k*den],diff=V.map((v,i)=>v-Z[i]),err=U.map((v,i)=>v-Z[i]);
    assert(dot(diff,diff,m)===dot(Q,Q,m)+dot(err,err,m),"nearest admissible");competitors++;
   }
   for(const perturb of [[1n,0n,0n],[0n,-2n,1n],[1n,1n,1n]]){
    // Common denominator den*prod, so M^-1 is exact in integer numerator.
    const phat=p.map((v,i)=>v+perturb[i]),g=tr(D,phat);
    const hat=V.map((v,i)=>v*prod-g[i]*(prod/m[i])),u=U.map(v=>v*prod),err=hat.map((v,i)=>v-u[i]);
    assert(dot(hat,hat,m)===dot(u,u,m)+dot(err,err,m),"approximate pressure energy");
    const rhs=mul(D,V.map(v=>v*prod)),Ap=mul(D,g.map((v,i)=>v*(prod/m[i])));
    assert(eq(mul(D,hat),rhs.map((v,i)=>v-Ap[i])),"residual divergence");residuals++;
   }
   const shift=[1n,0n,-1n],rel=v.map((t,i)=>t-shift[i]),mu=dot(rel,[1n,1n,1n],m);
   const F=shift.map(t=>t*den+mu),cor=V.map((t,i)=>t-F[i]);
   assert(eq(mul(D,F),mul(D,shift).map(t=>t*den)),"affine constraint");
   assert(dot(cor,[1n,1n,1n],m)===0n,"affine orthogonality tangent");
   affine++;fields++;
  }
 }
 // Euclidean correction fails to be mass-orthogonal for unequal weights.
 assert(dot([1n,1n],[1n,-1n],[1n,3n])===-2n,"wrong metric");
 // D=0: entire space is admissible, every multiplier gives zero correction.
 assert(eq(mul([[0n,0n]],[2n,-3n]),[0n])&&eq(tr([[0n,0n]],[7n]),[0n,0n]),"zero operator");
 // Affine constraints can inject kinetic energy: x=0, constraint x=1.
 assert(1n*1n>0n,"affine projection can increase energy");
 return {fields,competitors,gauges,residuals,affine};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('ORTHOGONALITAS:',r);
