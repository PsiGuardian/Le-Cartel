'use strict';
const D=require('../recherches/dimensio.js'),M=require('../recherches/metrica.js');
const assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const metrics=Array.from({length:24},(_,i)=>D.geometry(i*15,i*15,1));
function cartesian(g,m,buf){
 const [nx,ny,nz]=g.counts,L=(ny+1)*(nz+1),K=nz+1;
 const [a,b,c]=g.basis.map(v=>D.realize(m,v)),o=D.realize(m,g.origin);
 let p=0;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)for(let k=0;k<=nz;k++)for(let t=0;t<4;t++)buf[p++]=o[t]+a[t]*i/nx+b[t]*j/ny+c[t]*k/nz;
 const len=(i,j)=>Math.hypot(buf[i]-buf[j],buf[i+1]-buf[j+1],buf[i+2]-buf[j+2],buf[i+3]-buf[j+3]);
 let sum=0;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)for(let k=0;k<=nz;k++){
  const p=4*(i*L+j*K+k);if(i<nx)sum+=len(p,p+4*L);if(j<ny)sum+=len(p,p+4*K);if(k<nz)sum+=len(p,p+4);
 }return sum;
}
function timed(fn){const start=performance.now();let sum=0;for(const m of metrics)sum+=fn(m);return {ms:performance.now()-start,sum};}
for(const n of [8,24,48]){
 const g=M.grid([n,n,n],[[1,.2,0,.1],[0,1,.2,0],[.1,0,1,.3]]),buf=new Float64Array(4*g.vertices),f=m=>M.measure(g,m).edgeLength,c=m=>cartesian(g,m,buf);
 let maxRel=0;for(const m of metrics){const a=f(m),b=c(m);maxRel=Math.max(maxRel,Math.abs(a-b)/a);assert.ok(Math.abs(a-b)<=1e-8*a);}
 for(let i=0;i<3;i++){timed(f);timed(c);}const x=[],y=[];for(let i=0;i<7;i++){if(i%2){y.push(timed(c).ms);x.push(timed(f).ms);}else{x.push(timed(f).ms);y.push(timed(c).ms);}}
 const median=v=>v.sort((a,b)=>a-b)[3];console.log(JSON.stringify({n,vertices:g.vertices,cells:g.cells,states:metrics.length,relationalMs:median(x),cartesianMs:median(y),coordinateBytes:buf.byteLength,maxRel}));
}
