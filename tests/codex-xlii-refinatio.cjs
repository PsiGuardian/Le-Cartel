'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const D=27720n; // divisible by every integer 1..12
 const levels=[[[0,1,2,3,4,5]],[[0,1,2],[3,4,5]],[[0],[1,2],[3,4],[5]],[[0],[1],[2],[3],[4],[5]]];
 const weights=[[1,1,1,1,1,1],[1,2,1,2,1,2],[2,1,2,1,2,1],[2,2,2,1,1,1]].map(a=>a.map(BigInt));
 let partitions=0,steps=0,conservation=0,local=0,telescope=0,polynomial=0,approximate=0,zeroGain=0;
 for(let code=0;code<729;code++){
  const raw=Array.from({length:6},(_,i)=>BigInt(Math.floor(code/3**i)%3-1));
  const X=raw.flatMap((v,i)=>[D*v,D*(raw[(i+1)%6]-v)]);
  for(const w of weights){
   const W=w.flatMap(v=>[v,v]),ip=(a,b)=>dot(W.map((v,i)=>v*a[i]),b),norm=a=>ip(a,a);
   const proj=(x,P)=>{let p=Array(12).fill(0n);for(const g of P){const m=sum(g.map(i=>w[i]));for(let j=0;j<2;j++){const tot=sum(g.map(i=>w[i]*x[2*i+j]));assert(tot%m===0n,"exact denominator");for(const i of g)p[2*i+j]=tot/m;}}return p};
   const ps=levels.map(P=>proj(X,P)),errors=ps.map(p=>norm(sub(X,p)));
   let gains=0n;
   for(let k=0;k<levels.length;k++){
    const p=ps[k];
    for(const g of levels[k])for(let j=0;j<2;j++){assert(sum(g.map(i=>w[i]*(X[2*i+j]-p[2*i+j])))===0n,"local conservation");conservation++;}
    if(k===0)continue;
    const prev=ps[k-1],delta=sub(p,prev),g=norm(delta);
    assert(eq(proj(p,levels[k-1]),prev)&&eq(proj(prev,levels[k]),prev),"nested projections");
    assert(ip(sub(X,p),delta)===0n&&errors[k-1]===errors[k]+g,"Pythagoras gain");
    assert(ip(prev,delta)===0n,"orthogonal increment");gains+=g;steps++;if(g===0n)zeroGain++;
    let gl=0n;for(const child of levels[k]){gl+=sum(child.map(i=>w[i]*(delta[2*i]**2n+delta[2*i+1]**2n)));local++;}
    assert(gl===g,"local gains");
    // approximate solution in refined space: exact improvement minus suboptimality
    const z=add(p,Array.from({length:12},(_,i)=>i%2===0?D:0n));
    assert(eq(proj(z,levels[k]),z)&&norm(sub(X,z))===errors[k]+norm(sub(z,p)),"approximate error");approximate++;
   }
   assert(errors[0]===gains&&errors[3]===0n,"telescoping");telescope++;partitions++;
  }
 }
 const basis=[[1n,1n,1n,1n],[-3n,-1n,1n,3n],[1n,-1n,-1n,1n],[-1n,3n,-3n,1n]];
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)assert(dot(basis[i],basis[j])===0n,"polynomial basis");
 const norm=a=>dot(a,a);
 for(let code=0;code<625;code++){
  const x=Array.from({length:4},(_,i)=>60n*BigInt(Math.floor(code/5**i)%5-2));let p=[0n,0n,0n,0n];
  for(const b of basis){const num=dot(x,b),den=dot(b,b);assert(num%den===0n,"coefficient");const inc=b.map(v=>v*num/den),q=add(p,inc);assert(norm(sub(x,p))===norm(sub(x,q))+norm(inc)&&dot(sub(x,q),inc)===0n,"polynomial enrichment");p=q;polynomial++;}
  assert(eq(p,x),"complete basis");
 }
 // Constant interpolation at center vs affine interpolation at endpoints on five samples.
 const f=[1n,0n,0n,0n,1n],oldInterp=Array(5).fill(f[2]),newInterp=Array(5).fill(f[0]);
 assert(f[0]===f[4]&&norm(sub(f,oldInterp))===2n&&norm(sub(f,newInterp))===3n,"nested interpolation is not optimal projection");
 // A zero gain at one split does not prove that descendants are uniform.
 const x=[0n,4n,0n,4n],p=[2n,2n,2n,2n],q=[2n,2n,2n,2n];
 assert(eq(p,q)&&norm(sub(x,p))===16n,"zero immediate gain but nonzero unresolved variance");
 // Non-nested spaces span(e1) and span(e2,e3), target e1.
 const target=[1n,0n,0n],coarse=[target[0],0n,0n],fine=[0n,target[1],target[2]];
 assert(norm(sub(target,coarse))===0n&&norm(sub(target,fine))===1n,"larger nonnested space");
 // Prolonging a coarse mean adds no information about the reference.
 assert(eq([2n,2n,2n,2n],p)&&norm(sub(x,p))===16n,"prolongation alone");
 return {partitions,steps,conservation,local,telescope,polynomial,approximate,zeroGain};
}
console.log('REFINATIO:',qualify((c,m)=>assert.ok(c,m)));
