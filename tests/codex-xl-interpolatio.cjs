'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const abs=x=>x<0n?-x:x,sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),sub=(a,b)=>a.map((x,i)=>x-b[i]),sq=a=>dot(a,a);
 const compositions=(s,n)=>n===1?[[s]]:Array.from({length:s+1},(_,i)=>compositions(s-i,n-1).map(a=>[i,...a])).flat();
 let simplices=0,affine=0,quadratic=0,sharp=0,boxes=0,conservative=0,limited=0,remaps=0,noise=0;
 const den=6n;
 for(const d of [1,2,3]){
  for(const size of [1n,2n,3n]){
   const X=Array.from({length:d+1},(_,i)=>Array.from({length:d},(_,j)=>i===j+1?size:0n));
   const H2=X.reduce((m,x)=>X.reduce((n,y)=>sq(sub(x,y))>n?sq(sub(x,y)):n,m),0n);
   for(const l0 of compositions(Number(den),d+1)){
    const l=l0.map(BigInt),x=Array.from({length:d},(_,j)=>sum(X.map((v,i)=>l[i]*v[j])));
    assert(sum(l)===den,"partition unity");
    const spread=sum(X.map((v,i)=>l[i]*sq(sub(v.map(y=>den*y),x))));
    const pair=sum(X.flatMap((v,i)=>X.map((w,j)=>l[i]*l[j]*sq(sub(v,w)))));
    assert(2n*spread===den*pair,"weighted geometry");
    assert(pair<=H2*(den*den-sq(l)),"diameter bound");
    for(let b=-2n;b<=2n;b++)for(let slope=-2n;slope<=2n;slope++){
      const F=v=>b+slope*sum(v);
      assert(sum(X.map((v,i)=>l[i]*F(v)))===den*b+slope*sum(x),"affine exact");affine++;
    }
    for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++){
     // F(v)=a||v||²+b(sum v)² + sum v; Hessian norm <=2(|a|+d|b|)
     const F=v=>a*sq(v)+b*sum(v)**2n+sum(v);
     const exact=a*sq(x)+b*sum(x)**2n+den*sum(x);
     const interp=den*sum(X.map((v,i)=>l[i]*F(v)));
     const M=2n*(abs(a)+BigInt(d)*abs(b));
     assert(2n*den*abs(interp-exact)<=M*spread,"quadratic local Taylor bound");
     assert(4n*abs(interp-exact)<=M*H2*(den*den-sq(l)),"simplex diameter bound");
     if(M>0n&&spread>0n&&2n*den*abs(interp-exact)===M*spread)sharp++;
     const perturb=l.map((_,i)=>BigInt(i%3-1));
     const noisy=interp+den*dot(l,perturb);
     assert(abs(noisy-exact)<=abs(interp-exact)+den*sum(l.map((w,i)=>w*abs(perturb[i]))),"sample errors");noise++;quadratic++;
    }
   }simplices++;
  }
 }
 // Tensor-product interpolation exact for mixed xy; curvature bound in 2D.
 for(const h of [1n,2n,3n])for(let i=0n;i<=6n;i++)for(let j=0n;j<=6n;j++){
  const X=[[0n,0n],[h,0n],[0n,h],[h,h]],w=[(den-i)*(den-j),i*(den-j),(den-i)*j,i*j],x=i*h,y=j*h;
  for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++){
   const F=([u,v])=>a*(u*u+v*v)+b*u*v;
   const gap=dot(w,X.map(F))-(a*(x*x+y*y)+b*x*y);
   assert(gap===a*h*h*(i*(den-i)+j*(den-j)),"tensor interpolation exact mixed term");
   assert(8n*abs(gap)<= (2n*abs(a)+abs(b))*2n*h*h*den*den,"box bound");boxes++;
  }
 }
 // Interval [0,1], f(x)=a x²+b x+c. Mean= a/3+b/2+c.
 // All values scaled by 6; affine interpolant corrected by constant -a/6.
 for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++)for(let c=0n;c<=6n;c++){
  const mean6=2n*a+3n*b+6n*c,ends=[6n*c-a,6n*(a+b+c)-a];
  assert(sum(ends)===2n*mean6,"conservative affine mean");conservative++;
  for(let k=0n;k<=6n;k++){
   const err=6n*a*k*(6n-k)-a*36n; // difference scaled by 216
   assert(abs(err)<= 2n*abs(a)*36n,"corrected uniform bound");
  }
  // Integrate corrected affine density on 4 equal child intervals; denominator 192.
  const child=Array.from({length:4},(_,j)=>8n*ends[0]+BigInt(2*j+1)*(ends[1]-ends[0]));
  assert(sum(child)===32n*mean6,"conservative remap");remaps++;
  // For admissible mean in [0,6], integer theta=t/12, choose maximal grid limiter.
  if(mean6>=0n&&mean6<=36n){
   const ok=t=>ends.every(v=>12n*mean6+t*(v-mean6)>=0n&&12n*mean6+t*(v-mean6)<=432n);
   let t=12n;while(!ok(t))t--;
   assert(ok(t)&&(t===12n||!ok(t+1n)),"maximal grid limiter");
   const e=ends.map(v=>12n*mean6+t*(v-mean6));assert(sum(e)===24n*mean6,"limited mean");limited++;
  }
 }
 // Skinny triangle (0,0),(1,0),(2,1/n): f=x²; gradient (1,2n).
 for(let n=1n;n<=20n;n++){
  const X=[[0n,0n],[n,0n],[2n*n,1n]],grad=[1n,2n*n];
  // Coordinates scaled by n. Check actual interpolation and transverse gradient error.
  assert(X.every(x=>n*dot(grad,x)===x[0]*x[0]),"skinny triangle vertex reproduction");
  const trueGrad=[2n,0n]; // at (1,0)
  assert(sq(sub(grad,trueGrad))===1n+4n*n*n,"skinny gradient error");
 }
 return {simplices,affine,quadratic,sharp,boxes,conservative,limited,remaps,noise};
}
console.log('INTERPOLATIO:',qualify((c,m)=>assert.ok(c,m)));
