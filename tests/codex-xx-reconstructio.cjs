'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const rot=([x,y],k)=>{for(let i=0;i<k;i++)[x,y]=[-y,x];return [x,y]};
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1], sub=(a,b)=>a.map((v,i)=>v-b[i]), norm=a=>dot(a,a);
 const sum=(a)=>a.reduce((x,y)=>x+y,0n);
 const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 const lift=(u,v)=>[u,v].flatMap(a=>Array.from({length:4},(_,k)=>rot(a,k)));
 const mass=i=>i<4?2n:3n;
 const pos=i=>rot([i<4?1n:2n,0n],i%4);
 let count=0;
 for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++){
 const u=[a,b],v=[c,d],x=lift(u,v);
 assert(sum(x.map((p,i)=>mass(i)*norm(p)))===8n*norm(u)+12n*norm(v),"weighted norm");
 for(let j=0;j<2;j++)assert(sum(x.map((p,i)=>mass(i)*p[j]))===0n,"momentum");
 assert(sum(x.map((p,i)=>mass(i)*cross(pos(i),p)))===8n*b+24n*d,"angular momentum");
 let pair=0n;for(let i=0;i<4;i++){pair+=norm(sub(x[i],x[(i+1)%4]));pair+=norm(sub(x[4+i],x[4+(i+1)%4]));pair+=norm(sub(x[i],x[4+i]));}
 assert(pair===8n*(norm(u)+norm(v))+4n*norm(sub(u,v)),"edge energy");
 count++;
 }
 // Exact group projection / adjoint on arbitrary full fields, using numerator 4.
 let basis=0;for(let j=0;j<16;j++){
 const x=Array.from({length:8},(_,i)=>[2*i===j?1n:0n,2*i+1===j?1n:0n]);
 const reps=[0,4].map(o=>[0,1].map(k=>sum(Array.from({length:4},(_,i)=>rot(x[o+i],(4-i)%4)[k]))));
 const s=lift(...reps),d=x.map((p,i)=>sub(p.map(z=>4n*z),s[i]));
 assert(sum(s.map((p,i)=>mass(i)*dot(p,d[i])))===0n,"orthogonality");
 assert(16n*sum(x.map((p,i)=>mass(i)*norm(p)))===sum(s.map((p,i)=>mass(i)*(norm(p)+norm(d[i])))),"pythagoras");
 basis++;
 }
 return {count,basis,example:{twiceKinetic:8*5+12*10,angular:8*2+24*1,edge:8*(5+10)+4*5}};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`RECONSTRUCTIO: ${r.count} exact fields and ${r.basis} basis cases verified.`);
