'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),mv=(A,x)=>A.map(r=>dot(r,x)),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const B=[[1n,-1n,0n],[-1n,2n,-1n],[0n,-1n,1n]],a=[1n,2n,4n];
 const c=[1n,0n,-1n,0n],s=[0n,1n,0n,-1n],basis=[[1n,1n,1n,1n],c,s,[1n,-1n,1n,-1n]],lambda=[0n,2n,2n,4n];
 const block=(l)=>B.map((row,i)=>row.map((v,j)=>v+(i===j?l*a[i]:0n)));
 const A=p=>p.map((row,i)=>mv(B,row).map((v,j)=>v+a[j]*(2n*row[j]-p[(i+1)%4][j]-p[(i+3)%4][j])));
 const synth=q=>basis[0].map((_,i)=>a.map((_,j)=>sum(q.map((v,k)=>basis[k][i]*v[j]))));
 const analyze=p=>basis.map(v=>a.map((_,j)=>dot(v,p.map(row=>row[j]))));
 const same=(x,y)=>x.every((r,i)=>eq(r,y[i]));
 const vectors=Array.from({length:27},(_,k)=>a.map((_,j)=>BigInt(Math.floor(k/3**j)%3-1)));
 let isolated=0,combined=0,solves=0,omissions=0,energy=0,complex=0;
 // Cramer's rule with exact integer numerator; also gauge-fix zero mode by adding all-ones matrix.
 const det=M=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
 for(let k=0;k<4;k++)for(const raw of vectors){
  const v=k===0?raw.map(x=>3n*x-sum(raw)):raw;
  const q=basis.map((_,j)=>j===k?v:[0n,0n,0n]),p=synth(q),b=A(p),rhs=mv(block(lambda[k]),v);
  assert(same(b,synth(q.map((w,j)=>j===k?rhs:w))),"isolated mode");
  const C=block(lambda[k]).map(row=>row.map(x=>x+(k===0?1n:0n))),d=det(C);
  assert(d>0n,"gauge-fixed invertibility");
  const num=a.map((_,j)=>det(C.map((row,i)=>row.map((x,l)=>l===j?rhs[i]:x))));
  assert(eq(num,v.map(x=>d*x)),"exact block solve");solves++;isolated++;
 }
 for(const v of vectors)for(const w of vectors){
  const q=[v.map(x=>3n*x-sum(v)),w,[0n,0n,0n],v.map((x,j)=>x-w[j])],p=synth(q),b=A(p),qb=q.map((v,k)=>mv(block(lambda[k]),v));
  assert(same(b,synth(qb)),"superposition");
  const freq=analyze(b);
  for(let k=0;k<4;k++)assert(eq(freq[k],qb[k].map(x=>x*dot(basis[k],basis[k]))),"Fourier blocks");
  assert(freq[2].every(x=>x===0n),"absent sine mode");omissions++;
  const full=sum(p.map((r,i)=>dot(r,b[i])));
  const spectral=sum(q.map((r,k)=>dot(basis[k],basis[k])*dot(r,qb[k])));
  assert(full===spectral,"Parseval energy");energy++;combined++;
 }
 // General real block-circulant operator with directional cross-blocks.
 // On C4, Fourier mode i^x has multiplier C0+i C1-i C3-C2.
 const C0=[[2n,1n],[0n,3n]],C1=[[1n,2n],[-1n,0n]],C2=[[0n,1n],[1n,0n]],C3=[[2n,0n],[1n,-1n]];
 const Cs=[C0,C1,C2,C3],re=C0.map((r,i)=>r.map((v,j)=>v-C2[i][j])),im=C1.map((r,i)=>r.map((v,j)=>v-C3[i][j]));
 for(let u=-2n;u<=2n;u++)for(let v=-2n;v<=2n;v++)for(let w=-2n;w<=2n;w++)for(let z=-2n;z<=2n;z++){
  const R=[u,v],I=[w,z],real=mv(re,R).map((v,j)=>v-mv(im,I)[j]),imag=mv(re,I).map((v,j)=>v+mv(im,R)[j]);
  const p=c.map((v,i)=>R.map((x,j)=>v*x-s[i]*I[j]));
  const out=p.map((_,i)=>R.map((_,j)=>sum(Cs.map((C,l)=>dot(C[j],p[(i+l)%4])))));
  assert(same(out,c.map((v,i)=>real.map((x,j)=>v*x-s[i]*imag[j]))),"complex Fourier block");complex++;
 }
 // Broken translation invariance and nonlinear mode generation.
 const f=[1n,1n,1n,1n],g=f.map((v,i)=>v*(i===0?2n:1n));
 assert(dot(g,c)!==0n,"variable axial coefficient mixes modes");
 assert(dot(c.map(x=>x*x),basis[0])===2n&&dot(c.map(x=>x*x),basis[3])===2n,"nonlinear harmonic generation");
 // Dropping a nonzero mode has an exact squared norm cost (orthogonal reconstruction).
 assert(dot(c,c)===2n&&dot(c,basis[0])===0n,"truncation error");
 return {isolated,solves,combined,omissions,energy,complex};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('SEPARATIO:',r);
