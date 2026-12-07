'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const abs=x=>x<0n?-x:x, sum=a=>a.reduce((s,v)=>s+v,0n);
 let trajectories=0,checks=0,equalities=0,segments=0,horizons=0,clearances=0,jerks=0;
 // Twice position, with t integer; e0 and ev component offsets, constant acceleration vector.
 for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)
 for(let p=-1n;p<=1n;p++)for(let q=-1n;q<=1n;q++)
 for(let v=-1n;v<=1n;v++)for(let w=-1n;w<=1n;w++){
   const A=abs(a)+abs(b),E=abs(p)+abs(q),V=abs(v)+abs(w);
   for(let t=0n;t<=8n;t++){
     const delta=[2n*p+2n*v*t+a*t*t,2n*q+2n*w*t+b*t*t];
     const actual=sum(delta.map(abs)),bound=2n*E+2n*V*t+A*t*t;
     assert(actual<=bound,"position L1");if(actual===bound)equalities++;
     assert(abs(v+a*t)+abs(w+b*t)<=V+A*t,"velocity L1");checks++;
   } trajectories++;
 }
 // Piecewise acceleration on [0,1],[1,2], with bound varying per interval.
 for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++){
   let x=0n,v=0n;for(const f of [a,b]){x+=2n*v+f;v+=f;}
   assert(x===3n*a+b,"piecewise integral");
   assert(abs(x)<=3n*abs(a)+abs(b),"weighted acceleration integral");segments++;
 }
 // Exact grid horizon in quarters of one time unit. Error bound times 32:
 // 32*E+8*V*k+A*k*k, k/4. Find maximal admissible grid step, check next.
 for(let E=0n;E<=3n;E++)for(let V=0n;V<=3n;V++)for(let A=0n;A<=3n;A++)for(let eps=0n;eps<=6n;eps++){
   const admissible=k=>32n*E+8n*V*k+A*k*k<=32n*eps;
   if(E>eps){assert(!admissible(0n),"initial invalid");}
   else if(A===0n&&V===0n){assert(admissible(100000n),"constant horizon");}
   else{
     let k=0n;while(admissible(k+1n))k++;
     assert(admissible(k)&&!admissible(k+1n),"maximal grid horizon");
     for(let j=0n;j<=k;j++)assert(admissible(j),"whole interval on grid");
   }horizons++;
 }
 // Relative clearance: two points with distance d, total approach-speed bound S, total acceleration bound A.
 // On a grid t=k/4, require strictly positive lower bound d - S*t - A*t²/2.
 for(let d=1n;d<=4n;d++)for(let s=0n;s<=3n;s++)for(let a=0n;a<=3n;a++)for(let k=0n;k<=8n;k++){
   const lower=32n*d-8n*s*k-a*k*k;
   if(lower>0n){for(let j=0n;j<=k;j++)assert(32n*d-8n*s*j-a*j*j>0n,"clearance interval");clearances++;}
 }
 // Cubic prediction: 6 times position; initial a known, jerk constant.
 for(let j=-3n;j<=3n;j++)for(let a=-2n;a<=2n;a++)for(let v=-2n;v<=2n;v++)for(let t=0n;t<=8n;t++){
   const x=6n*v*t+3n*a*t*t+j*t*t*t,p=6n*v*t+3n*a*t*t;
   assert(abs(x-p)===abs(j)*t*t*t,"jerk sharp bound");jerks++;
 }
 // Velocity discontinuity invalidates the zero-acceleration extrapolation across an impulse.
 const tImpulse=1n,dv=2n,tEnd=2n;
 const xBefore=0n,vBefore=0n;
 const predicted=xBefore+vBefore*tEnd;
 const actual=xBefore+vBefore*tEnd+dv*(tEnd-tImpulse);
 assert(actual===2n&&abs(actual-predicted)===2n,"impulse invalidates smooth zero-acceleration certificate");
 assert(abs(actual-predicted)===abs(dv)*(tEnd-tImpulse),"impulse contribution");
 return {trajectories,checks,equalities,segments,horizons,clearances,jerks};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('PRAEVISIO:',r);
