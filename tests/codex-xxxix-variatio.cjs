'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const abs=x=>x<0n?-x:x,sum=a=>a.reduce((s,v)=>s+v,0n),sq=a=>sum(a.map(v=>v*v)),sub=(a,b)=>a.map((v,i)=>v-b[i]),dist=(a,b)=>sum(sub(a,b).map(abs));
 let scalar=0,meanChecks=0,sharp=0,vector=0,variance=0,coverage=0,partition=0;
 // Every L=1 piecewise-linear path with 5 integer samples, increments -1,0,1.
 for(let code=0;code<81;code++){
  const f=[0n];for(let j=0;j<4;j++)f.push(f[j]+BigInt(Math.floor(code/3**j)%3-1));
  for(let l=0;l<5;l++)for(let r=l;r<5;r++){
   const v=f.slice(l,r+1),D=BigInt(r-l),min=v.reduce((a,b)=>a<b?a:b),max=v.reduce((a,b)=>a>b?a:b);
   assert(max-min<=D,"diameter oscillation");
   for(const x of v)assert(abs(2n*x-min-max)<=D,"midrange");
   assert(v.reduce((a,b)=>abs(2n*b-min-max)>a?abs(2n*b-min-max):a,0n)===max-min,"midrange exact");
   if(max-min===D)sharp++;
   for(let c=-4n;c<=4n;c++)assert(2n*v.reduce((a,b)=>abs(b-c)>a?abs(b-c):a,0n)>=max-min,"scalar minimax");
   scalar++;
   for(let mask=0;mask<2**v.length;mask++){
    const w=v.map((_,i)=>1n+BigInt((mask>>i)&1)),W=sum(w),F=sum(v.map((x,i)=>x*w[i]));
    assert(sum(v.map((x,i)=>w[i]*(W*x-F)))===0n,"conservative mean");
    for(let i=0;i<v.length;i++){
     assert(abs(W*v[i]-F)<=sum(w.map((x,j)=>x*BigInt(Math.abs(i-j)))),"local mean bound");meanChecks++;
    }
   }
  }
  // Sample x=0,2,4, exact cover radius 1 for [0,4], approximate sample errors <=1.
  for(let c=-2n;c<=2n;c++)for(let noise=-1n;noise<=1n;noise++){
   const samples=[f[0]+noise,f[2]-noise,f[4]+noise],R=samples.reduce((a,b)=>abs(b-c)>a?abs(b-c):a,0n),actual=f.reduce((a,b)=>abs(b-c)>a?abs(b-c):a,0n);
   assert(actual<=R+2n&&actual>=R-1n,"sample coverage and lower bound");coverage++;
  }
 }
 // Linear maps on integer grid points with squared Frobenius Lipschitz bound.
 const points=[[0n,0n],[2n,0n],[0n,2n],[2n,2n]];
 for(let mask=1;mask<16;mask++){
  const X=points.filter((_,i)=>mask>>i&1);
  for(let a=-1n;a<=1n;a++)for(let b=-1n;b<=1n;b++)for(let c=-1n;c<=1n;c++)for(let d=-1n;d<=1n;d++){
   // Frobenius bound L²=a²+b²+c²+d², works even for zero matrix.
   const L2=a*a+b*b+c*c+d*d,F=X.map(([x,y])=>[a*x+b*y,c*x+d*y]);
   for(let i=0;i<X.length;i++)for(let j=0;j<X.length;j++){assert(sq(sub(F[i],F[j]))<=L2*sq(sub(X[i],X[j])),"vector Lipschitz");vector++;}
   for(let wm=0;wm<2**X.length;wm++){
    const w=X.map((_,i)=>1n+BigInt(wm>>i&1)),W=sum(w);
    const total=Y=>[0,1].map(k=>sum(Y.map((v,i)=>v[k]*w[i])));
    const centered=Y=>sum(Y.map((v,i)=>w[i]*sq(sub(v.map(x=>W*x),total(Y)))));
    const pair=Y=>sum(Y.flatMap((v,i)=>Y.map((u,j)=>w[i]*w[j]*sq(sub(v,u)))));
    const E=centered(F),G=centered(X),D2=X.reduce((m,x)=>X.reduce((n,y)=>sq(sub(x,y))>n?sq(sub(x,y)):n,m),0n);
    assert(2n*E===W*pair(F)&&2n*G===W*pair(X),"variance identity");
    assert(E<=L2*G&&2n*G<=W**3n*D2,"variance bound");
    // All common vector representatives tested with exact weighted Pythagoras.
    const C=[1n,-1n],T=sum(F.map((v,i)=>w[i]*sq(sub(v,C))));
    assert(W*W*T===E+W*sq(sub(total(F),C.map(x=>W*x))),"mean optimality");
    variance++;
   }
  }
 }
 // Exact adaptive subdivision of a piecewise linear field on grid [0,8].
 for(let k=0;k<256;k++){
  const f=[0n];for(let i=0;i<8;i++)f.push(f[i]+BigInt((k>>i)&1));
  const split=(l,r)=>{const vals=f.slice(l,r+1),osc=vals[vals.length-1]-vals[0];if(osc<=2n||l===r)return [[l,r]];const mid=Math.floor((l+r)/2);return [...split(l,mid),...split(mid+1,r)]};
  const cells=split(0,8);assert(cells.flatMap(([l,r])=>Array.from({length:r-l+1},(_,i)=>l+i)).join(",")==="0,1,2,3,4,5,6,7,8","partition");
  for(const [l,r] of cells)for(let i=l;i<=r;i++)assert(abs(2n*f[i]-f[l]-f[r])<=2n,"cell tolerance");
  partition++;
 }
 return {scalar,meanChecks,sharp,vector,variance,coverage,partition};
}
console.log('VARIATIO:',qualify((c,m)=>assert.ok(c,m)));
