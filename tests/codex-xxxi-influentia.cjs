'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const N=3,H=4,D=4n,pow=n=>D**BigInt(n);
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
 const mul=(A,x)=>A.map(row=>dot(row,x));
 const tr=(A,w)=>Array.from({length:N},(_,j)=>sum(A.map((row,i)=>row[j]*w[i])));
 const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 let cases=0,steps=0,columns=0,observations=0,zeros=0,slacks=0;
 for(let a=0;a<64;a++)for(let m=0;m<8;m++){
  const A=Array.from({length:H},(_,n)=>Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>BigInt(i===j?1+((a>>(i+n)%6)&1):((a>>((i*3+j+n)%6))&1)))));
  const R=Array.from({length:H},(_,n)=>Array.from({length:N},(_,i)=>BigInt((a+3*m+2*n+i)%5)));
  const E=Array.from({length:N},(_,i)=>BigInt((m>>i)&1));
  const c=Array.from({length:N},(_,i)=>BigInt((m>>i)&1));
  // Error recurrence uses A/D, R/D. e_n=X_n/D^n.
  const X=[E];for(let n=0;n<H;n++)X.push(mul(A[n],X[n]).map((v,i)=>v+R[n][i]*pow(n)));
  const P=Array(H+1);P[H]=c;
  for(let n=H-1;n>=0;n--)P[n]=tr(A[n],P[n+1]);
  const expected=dot(c,X[H]);
  const backward=dot(P[0],E)+sum(R.map((r,n)=>dot(P[n+1],r)*pow(n)));
  assert(expected===backward,"dual identity");cases++;
  // Individual impulse response: an increase of one in R_n.
  for(let n=0;n<H;n++)for(let i=0;i<N;i++){
   let x=Array.from({length:N},(_,j)=>j===i?pow(n):0n);
   for(let k=n+1;k<H;k++)x=mul(A[k],x);
   assert(dot(c,x)===P[n+1][i]*pow(n),"defect influence");
   if(P[n+1][i]===0n){assert(dot(c,x)===0n,"zero weight");zeros++;}
   columns++;
  }
  // Construct nonnegative subsolution, track exact slack at each step.
  let y=E,loss=0n;
  for(let n=0;n<H;n++){
   const upper=mul(A[n],y).map((v,i)=>v+R[n][i]*pow(n));
   const next=upper.map((v,i)=>(n+i+a)%2?v:v/2n);
   loss+=dot(P[n+1],upper.map((v,i)=>v-next[i]));
   assert(next.every((v,i)=>v>=0n&&v<=X[n+1][i]),"subsolution");
   y=next;steps++;
  }
  assert(dot(c,y)+loss===expected,"slack identity");slacks++;
  // Sum of observations at all times, incl. terminal. p_n scaled by D^(H-n).
  const C=Array.from({length:H+1},(_,n)=>c.map((v,i)=>BigInt((n+i+m)%3)*v));
  const Q=Array(H+1);Q[H]=C[H];
  for(let n=H-1;n>=0;n--)Q[n]=tr(A[n],Q[n+1]).map((v,i)=>v+C[n][i]*pow(H-n));
  const direct=sum(X.map((v,n)=>dot(C[n],v)*pow(H-n)));
  const dual=dot(Q[0],E)+sum(R.map((v,n)=>dot(Q[n+1],v)*pow(n)));
  assert(direct===dual,"multi-time objective");observations++;
 }
 // Signed adjoint exactly resolves cancellations for a linear error model.
 const B=[[1n,-1n,0n],[0n,1n,0n],[0n,0n,1n]],z=[1n,1n,0n],w=[1n,0n,0n];
 assert(dot(w,mul(B,z))===0n&&dot(tr(B,w),z)===0n,"signed cancellation");
 assert(dot(w,mul(B.map(row=>row.map(v=>v<0n?-v:v)),z))===2n,"absolute majorant overestimate");
 // Four-site example (integer numerator of matrix /4).
 const A=[[2n,1n,0n,0n],[1n,2n,1n,0n],[0n,1n,2n,1n],[0n,0n,1n,2n]];
 let p=[1n,0n,0n,0n];const weights=[p];
 for(let n=0;n<3;n++){p=A.map(row=>dot(row,p));weights.push(p);}
 assert(eq(weights[3],[14n,14n,6n,1n]),"example weight");
 return {cases,steps,columns,observations,zeros,slacks,example:weights.map(v=>v.map(String))};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('INFLUENTIA:',r);
