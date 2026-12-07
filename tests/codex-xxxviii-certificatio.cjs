'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),mv=(A,x)=>A.map(row=>dot(row,x)),tr=A=>A[0].map((_,j)=>A.map(row=>row[j])),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,k)=>a.map(v=>v*k),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const vecs=Array.from({length:27},(_,k)=>Array.from({length:3},(_,i)=>BigInt(Math.floor(k/3**i)%3-1)));
 let cases=0,brackets=0,dual=0,weighted=0,gauges=0,modal=0,refinements=0,sharp=0;
 const D=[[1n,-1n,0n,0n],[0n,1n,-1n,0n],[0n,0n,1n,-1n]],T=tr(D),A=x=>mv(D,mv(T,x));
 for(const e of vecs){
  const r=A(e),q=mv(T,e),E=dot(q,q);
  assert(E===dot(e,r),"residual energy");cases++;
  assert(E<=2n*dot(r,r)&&4n*E>=dot(r,r),"spectral enclosure");
  for(const z of vecs){
   const Az=A(z),s=sub(r,Az),L=2n*dot(r,z)-dot(z,Az),gap=dot(sub(e,z),s);
   assert(E===L+gap&&gap>=0n,"variational identity");
   assert(dot(s,s)<=4n*gap&&gap<=2n*dot(s,s),"remainder spectrum");
   assert(L<=E&&E<=L+2n*dot(s,s),"certified interval");brackets++;
   for(const c of [-1n,0n,1n]){
    const g=q.map(v=>v+c),G=dot(g,g),diff=sub(g,mv(T,z));
    assert(eq(mv(D,g),r),"feasible flux");
    assert(G>=E&&G-L===dot(diff,diff)&&G-E===4n*c*c,"primal dual gap");dual++;
   }
  }
  // z=t e/4, scale all quadratic quantities by 16.
  let previous=-1n,upper=null;
  for(let t=0n;t<=4n;t++){
   const Z=scale(e,t),S=sub(scale(r,4n),A(Z));
   const L=8n*dot(r,Z)-dot(Z,A(Z)),U=L+2n*dot(S,S);
   assert(L>=previous&&L<=16n*E&&U>=16n*E,"refinement interval");
   upper=upper===null||U<upper?U:upper;
   assert(upper>=L,"nested retained interval");previous=L;refinements++;
  }
  assert(previous===16n*E&&upper===16n*E,"exact refinement");
 }
 // Weighted singular cycle. M diag(1,2,3), W diag(6,12,18); D* integral.
 const C=[[1n,0n,-1n],[-1n,1n,0n],[0n,-1n,1n]],Ct=tr(C),m=[1n,2n,3n],w=[6n,12n,18n];
 const ip=(a,b,metric)=>dot(a,b.map((v,i)=>v*metric[i]));
 const star=p=>mv(Ct,p.map((v,i)=>v*w[i])).map((v,i)=>v/m[i]);
 const B=p=>mv(C,star(p)),kernel=[6n,3n,2n];
 assert(star(kernel).every(v=>v===0n),"weighted kernel");
 for(const e of vecs)for(const z of vecs){
  const r=B(e),q=star(e),E=ip(q,q,m),s=sub(r,B(z)),L=2n*ip(r,z,w)-ip(z,B(z),w);
  assert(E===ip(e,r,w)&&E===L+ip(sub(e,z),s,w),"weighted residual identity");
  assert(ip(kernel,r,w)===0n,"weighted compatibility");
  const g=add(q,[1n,1n,1n]);
  assert(eq(mv(C,g),r)&&ip(g,g,m)-L===ip(sub(g,star(z)),sub(g,star(z)),m),"weighted dual gap");
  assert(ip(g,g,m)-E===6n,"weighted minimal correction");weighted++;
  const eg=add(e,kernel),zg=sub(z,kernel);
  assert(eq(B(eg),r)&&eq(star(eg),q)&&L===2n*ip(r,zg,w)-ip(zg,B(zg),w),"weighted gauge");gauges++;
 }
 // Diagonal operator diag(1,16): scale E by 16, exact Fourier-like split.
 for(let x=-8n;x<=8n;x++)for(let y=-8n;y<=8n;y++){
  const R=x*x+y*y,q4=[4n*x,y],E=dot(q4,q4);
  assert(eq(mv([[1n,0n],[0n,4n]],q4),[4n*x,4n*y]),"scaled correction realizes residual");
  assert(R<=E&&E<=16n*R,"equal norm different spectral amplification");
  assert(E===16n*x*x+y*y,"modal sum");modal++;
  if(x===0n||y===0n){assert(x===0n?E===R:E===16n*R,"sharp spectral limit");sharp++;}
 }
 // Incompatible residual: constant on unweighted cycle, A+ annihilates it but no correction exists.
 assert(mv(Ct,[1n,1n,1n]).every(v=>v===0n)&&sum([1n,1n,1n])!==0n,"incompatible residual not certified by pseudoinverse");
 return {cases,brackets,dual,weighted,gauges,modal,refinements,sharp};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('CERTIFICATIO:',r);
