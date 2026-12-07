'use strict';
const assert=require('node:assert/strict');
function scalar(assert){
 const N=7, A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?(i===0?2n:5n):i===0||j===0||Math.abs(i-j)===1||Math.abs(i-j)===5?1n:0n));
 const sum=x=>x.reduce((s,v)=>s+v,0n),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const B=[[2n,6n],[1n,7n]],P=([c,p])=>[c,...Array(6).fill(p)],mv=(A,x)=>A.map(row=>sum(row.map((v,i)=>v*x[i])));
 let symmetries=0,steps=0;
 for(const sign of [-1,1])for(let k=0;k<6;k++){
  const p=[0,...Array.from({length:6},(_,i)=>1+((sign*i+k)%6+6)%6)];
  assert(A.every((r,i)=>r.every((v,j)=>v===A[p[i]][p[j]])),"D6 invariance");symmetries++;
 }
 for(const v of [[1n,0n],[0n,1n]])assert(eq(mv(A,P(v)),P(mv(B,v))),"AP=PB");
 assert(B[0][1]===6n*B[1][0]&&A.every(r=>sum(r)===8n),"reciprocity and conservation");
 for(let c=0n;c<=4n;c++)for(let p=0n;p<=4n;p++){
  let y=[c,p],x=P(y),den=1n;
  for(let k=0;k<=16;k++){
   assert(eq(x,P(y))&&sum(x)===den*(c+6n*p)&&x.every(v=>v>=0n),"quotient exact conserved trajectory");
   assert(y[0]-y[1]===c-p,"exact decay scaled by 8^k");steps++;
   x=mv(A,x);y=mv(B,y);den*=8n;
  }
 }
 return {symmetries,steps};
}
console.log('XV-ORBITA',scalar((c,m)=>assert.ok(c,m)));
