/* METRICA — relational affine grids, using the DIMENSIO metric. */
(function(root){
'use strict';
const D=typeof module==='object'&&module.exports?require('./dimensio.js'):root.DIMENSIO;
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const vector=v=>Array.isArray(v)&&v.length===4&&v.every(Number.isFinite);
const zero=[0,0,0,0],sub=(a,b)=>a.map((v,i)=>v-b[i]);
function grid(counts,basis=[[1,0,0,0],[0,1,0,0],[0,0,1,0]],origin=zero){
 check(Array.isArray(counts)&&counts.length===3&&counts.every(n=>Number.isSafeInteger(n)&&n>=1&&n<=1000),'grid counts 1..1000');
 check(Array.isArray(basis)&&basis.length===3&&basis.every(vector)&&vector(origin),'finite branch coefficients');
 const [nx,ny,nz]=counts;
 return Object.freeze({counts:Object.freeze(counts.slice()),basis:Object.freeze(basis.map(v=>Object.freeze(v.slice()))),origin:Object.freeze(origin.slice()),vertices:(nx+1)*(ny+1)*(nz+1),cells:nx*ny*nz});
}
function id(g,i,j,k){
 check([i,j,k].every((v,a)=>Number.isInteger(v)&&v>=0&&v<=g.counts[a]),'grid index');
 return (i*(g.counts[1]+1)+j)*(g.counts[2]+1)+k;
}
function point(g,i,j,k){
 const key=id(g,i,j,k),t=[i,j,k].map((v,a)=>v/g.counts[a]);
 const coefficients=g.origin.map((v,m)=>v+g.basis.reduce((s,b,a)=>s+b[m]*t[a],0));
 check(vector(coefficients),'nonfinite point');return {id:key,coefficients};
}
function* edges(g){
 const [nx,ny,nz]=g.counts;
 for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)for(let k=0;k<=nz;k++){
  const a=id(g,i,j,k);if(i<nx)yield [a,id(g,i+1,j,k)];if(j<ny)yield [a,id(g,i,j+1,k)];if(k<nz)yield [a,id(g,i,j,k+1)];
 }
}
function* boundary(g){
 for(let a=0;a<3;a++){
  const b=(a+1)%3,c=(a+2)%3;
  for(const side of [0,1])for(let i=0;i<g.counts[b];i++)for(let j=0;j<g.counts[c];j++){
   const v=[0,0,0];v[a]=side*g.counts[a];v[b]=i;v[c]=j;
   const p=id(g,...v);v[b]++;const q=id(g,...v);v[c]++;const r=id(g,...v);v[b]--;const s=id(g,...v);
   yield side?[p,q,r,s]:[p,s,r,q];
  }
 }
}
function measure(g,metric){
 const [x,y,z]=g.basis,[nx,ny,nz]=g.counts;
 const lengths=g.basis.map(b=>D.distance(metric,b,zero));
 const areas=[D.area(metric,y,z),D.area(metric,z,x),D.area(metric,x,y)];
 const volume=D.volume(metric,x,y,z),edgeCounts=[nx*(ny+1)*(nz+1),ny*(nx+1)*(nz+1),nz*(nx+1)*(ny+1)];
 const edgeLength=edgeCounts.reduce((s,n,i)=>s+n*lengths[i]/g.counts[i],0),boundaryArea=2*areas.reduce((s,a)=>s+a,0);
 check([...lengths,...areas,volume,edgeLength,boundaryArea].every(Number.isFinite),'nonfinite measure');
 return {lengths,areas,volume,cellVolume:volume/g.cells,edgeCounts,edgeLength,boundaryArea,boundaryQuads:2*(nx*ny+ny*nz+nz*nx)};
}
function interpolate(a,b,u){
 check(Number.isFinite(u)&&u>=0&&u<=1,'phase in [0,1]');
 const lerp=(x,y)=>u===0?x:u===1?y:(1-u)*x+u*y;
 return D.geometry(lerp(a.alpha,b.alpha),lerp(a.beta,b.beta),lerp(a.rho,b.rho));
}
function distanceChangeBound(a,b,x,y){
 check(vector(x)&&vector(y),'finite branch coefficients');
 const delta=Math.hypot(...a.factor.flatMap((r,i)=>sub(r,b.factor[i])));
 return delta*Math.hypot(...sub(x,y));
}
const api={grid,id,point,edges,boundary,measure,interpolate,distanceChangeBound};
if(typeof module==='object'&&module.exports)module.exports=api;else root.METRICA=api;
})(typeof globalThis==='object'?globalThis:this);
