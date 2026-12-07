'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const N=4, rot=([x,y],k)=>{for(let i=0;i<k;i++)[x,y]=[-y,x];return [x,y]};
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1], cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 const sum=a=>a.reduce((s,v)=>s+v,0n);
 const zero=()=>[0n,0n], add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]);
 const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>Array.isArray(v)?eq(v,b[i]):v===b[i]);
 let scalar=0,vector=0,orientation=0,budget=0;
 // Two rings, directed cross-ring edges A_i -> B_(i+j) with j=0,1. Two edge orbits.
 for(let a=0n;a<=15n;a++)for(let b=0n;b<=15n;b++){
   let x=Array(4).fill(a*8n).concat(Array(4).fill(b*8n));
   const q=[a-b,2n*(a-b)];
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){const v=4+(i+j)%4;x[i]-=q[j];x[v]+=q[j]}
   const reduced=[8n*a-sum(q),8n*b+sum(q)];
   assert(eq(x,Array(4).fill(reduced[0]).concat(Array(4).fill(reduced[1]))),"scalar incidence");
   assert(sum(x)===32n*(a+b),"scalar conservation");
   assert(x.every(v=>v>=0n),"scalar positivity");
   assert(sum(x.slice(4))-32n*b===4n*sum(q),"orbit multiplicity");
   scalar++;
 }
 // Four radial contacts, opposite impulse on inner and outer elements, rotate contact and velocities.
 for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++){
   const j=[a,b],v=[c,d],u=[-d,c],pA=zero(),pB=zero();
   let PA=pA,PB=pB,work=0n,torque=0n;
   for(let k=0;k<N;k++){
     const J=rot(j,k),VA=rot(v,k),VB=rot(u,k),rA=rot([1n,0n],k),rB=rot([2n,0n],k);
     PA=sub(PA,J);PB=add(PB,J);
     work+=dot(J,sub(VB,VA));
     torque+=cross(rB,J)-cross(rA,J);
   }
   assert(eq(PA,zero())&&eq(PB,zero()),"orientation cancellation");
   assert(eq(add(PA,PB),zero()),"reciprocity");
   assert(work===4n*dot(j,sub(u,v)),"invariant scalar contraction");
   assert(torque===4n*b,"moment sum");
   vector++;
 }
 // Directed double cover of four unoriented sides; chosen orientation reversed by reflection.
 const sides=[[0,1],[1,2],[2,3],[3,0]];
 const refl=[0,3,2,1];
 for(let k=0;k<4;k++){
   const [i,j]=sides[k],u=refl[i],v=refl[j];
   assert(sides.some(([s,t])=>s===v&&t===u),"reflection reverses direction");
   orientation++;
 }
 // A fixed unoriented edge with exchanged ends: scalar signed flux must vanish.
 assert([ -3n,-2n,-1n,0n,1n,2n,3n].filter(q=>q===-q).length===1,"stabilizer sign");
 // Six outward scalar transfers: simultaneous capacity, exact integer proportional cap represented with denominator 6.
 for(let E=0n;E<=24n;E++)for(let q=0n;q<=12n;q++){
   const debit6=6n*q<E?6n*q:E; // cap on total transfer
   const afterCenter6=6n*E-6n*debit6;
   const afterLeaves6=Array(6).fill(debit6);
   assert(afterCenter6>=0n,"shared budget");
   assert(afterCenter6+sum(afterLeaves6)===6n*E,"budget conservation");
   budget++;
 }
 return {scalar,vector,orientation,budget};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`MULTIPLICATIO: ${r.scalar} scalar balances, ${r.vector} vector fields, ${r.orientation} edge reversals, ${r.budget} common budgets verified exactly.`);
