'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),sq=a=>dot(a,a),sub=(a,b)=>a.map((v,i)=>v-b[i]),eq=(a,b)=>a.every((v,i)=>v===b[i]),meq=(A,B)=>A.every((r,i)=>eq(r,B[i]));
 const D=27720n;
 const ws=[[1,1,1,1,1,1],[1,2,1,2,1,2],[2,1,2,1,2,1],[2,2,2,1,1,1]].map(w=>w.map(BigInt));
 const Z=[[1n,0n],[0n,1n],[1n,1n],[1n,-1n],[2n,3n]];
 let configurations=0,merges=0,associativity=0,covariance=0,localBounds=0,observables=0,kinetic=0,zeroCost=0;
 for(let code=0;code<729;code++){
  const r=Array.from({length:6},(_,i)=>BigInt(Math.floor(code/3**i)%3-1));
  const X=r.map((v,i)=>[D*v,D*(r[(i+1)%6]-v)]);
  for(const w of ws){
   const summary=idx=>{
    const W=sum(idx.map(i=>w[i])),P=[0,1].map(j=>sum(idx.map(i=>w[i]*X[i][j])));
    assert(P.every(v=>v%W===0n),"mean denominator");
    const m=P.map(v=>v/W),C=[0,1].map(j=>[0,1].map(k=>sum(idx.map(i=>w[i]*(X[i][j]-m[j])*(X[i][k]-m[k])))));
    return {idx,W,P,m,C,S:C[0][0]+C[1][1]};
   };
   const merge=(a,b)=>{
    const W=a.W+b.W,P=a.P.map((v,i)=>v+b.P[i]),m=P.map(v=>v/W),d=sub(a.m,b.m);
    assert(P.every(v=>v%W===0n),"merge denominator");
    const C=a.C.map((row,i)=>row.map((v,j)=>{const n=a.W*b.W*d[i]*d[j];assert(n%W===0n,"scatter denominator");return v+b.C[i][j]+n/W;}));
    const S=C[0][0]+C[1][1],G=S-a.S-b.S;
    assert(W*G===a.W*b.W*sq(d)&&G>=0n,"Ward cost");
    assert((G===0n)===d.every(v=>v===0n),"zero cost iff equal means");
    if(G===0n)zeroCost++;
    assert(a.W*sq(a.m)+b.W*sq(b.m)-W*sq(m)===G,"kinetic transfer twice energy");kinetic++;
    const out={idx:[...a.idx,...b.idx],W,P,m,C,S},ref=summary(out.idx);
    assert(eq(P,ref.P)&&eq(m,ref.m)&&S===ref.S&&meq(C,ref.C),"merged vs direct");merges++;
    return out;
   };
   const groups=[[0,1],[2,3],[4,5]].map(summary),full=summary([0,1,2,3,4,5]);
   for(const [a,b,c] of [[0,1,2],[0,2,1],[1,2,0]]){
    const t=merge(merge(groups[a],groups[b]),groups[c]);
    assert(t.W===full.W&&eq(t.P,full.P)&&meq(t.C,full.C)&&t.S===full.S,"associativity");associativity++;
   }
   for(const q of [...groups,full]){
    for(const z of Z){
     const dir=sum(q.idx.map(i=>w[i]*dot(z,sub(X[i],q.m))**2n));
     assert(dir===dot(z,q.C.map(row=>dot(row,z)))&&dir>=0n,"directional scatter");covariance++;
     const moment=sum(q.idx.map(i=>w[i]*dot(z,X[i])**2n));
     assert(moment-q.W*dot(z,q.m)**2n===dir&&dir<=sq(z)*q.S,"quadratic observable defect");observables++;
    }
    for(const i of q.idx){
     assert(q.W*w[i]*sq(sub(X[i],q.m))<=(q.W-w[i])*q.S,"pointwise weighted bound");localBounds++;
    }
   }
   const G=sum(groups.map(g=>g.W*sq(sub(g.m,full.m))));
   assert(full.S===sum(groups.map(g=>g.S))+G,"multiway scatter");
   assert(full.W*G===sum(groups.flatMap((a,i)=>groups.slice(i+1).map(b=>a.W*b.W*sq(sub(a.m,b.m))))),"multiway pair identity");configurations++;
  }
 }
 // Identical mean and variance, different distributions and fourth moments.
 const a=[-3n,0n,0n,0n,0n,3n],b=[-2n,-2n,-1n,1n,2n,2n];
 assert(sum(a)===sum(b)&&sq(a)===sq(b)&&sum(a.map(x=>x**4n))!==sum(b.map(x=>x**4n)),"moments insufficient for reconstruction");
 // Equal scalar dispersion, different directional covariance.
 const x=[[-1n,0n],[1n,0n]],y=[[0n,-1n],[0n,1n]];
 assert(sum(x.map(sq))===sum(y.map(sq))&&sum(x.map(v=>v[0]**2n))!==sum(y.map(v=>v[0]**2n)),"trace insufficient for directional effects");
 return {configurations,merges,associativity,covariance,localBounds,observables,kinetic,zeroCost};
}
console.log('DISPERSIO:',qualify((c,m)=>assert.ok(c,m)));
