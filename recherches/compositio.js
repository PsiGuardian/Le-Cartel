/* COMPOSITIO — conforming affine stacks; no physical evolution. */
(function(root){
'use strict';
const D=typeof module==='object'&&module.exports?require('./dimensio.js'):root.DIMENSIO;
const M=typeof module==='object'&&module.exports?require('./metrica.js'):root.METRICA;
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const length=x=>Number.isFinite(x)&&x>0&&x<=1e6;
const count=x=>Number.isInteger(x)&&x>=1&&x<=1000;
const freezeState=s=>Object.freeze({...s,history:Object.freeze(s.history.map(h=>Object.freeze({...h})))});
function create(width,height,nx,ny,specs){
 check(length(width)&&length(height)&&count(nx)&&count(ny),'invalid shared face');
 check(Array.isArray(specs)&&specs.length>=1&&specs.length<=128,'domain count 1..128');
 const domains=specs.map(({depth,nz})=>{check(length(depth)&&count(nz),'invalid domain');return Object.freeze({grid:M.grid([nx,ny,nz],[[width,0,0,0],[0,height,0,0],[0,0,depth,0]]),state:freezeState(D.start())});});
 return Object.freeze({width,height,nx,ny,domains:Object.freeze(domains)});
}
function advance(world,index,duration,delta){
 check(Number.isInteger(index)&&index>=0&&index<world.domains.length,'domain index');
 check(Number.isFinite(delta),'finite angular increment');
 const domains=world.domains.slice(),old=domains[index],state=freezeState(D.advance(old.state,duration,delta,0));
 domains[index]=Object.freeze({grid:old.grid,state});return Object.freeze({...world,domains:Object.freeze(domains)});
}
function observe(world){
 let x=0,z=0,layer=0;
 const domains=world.domains.map(({grid,state},index)=>{
  const metric=D.geometry(state.alpha,state.beta,state.rho),[dx,,dz]=D.realize(metric,grid.basis[2]);
  const nextX=x+dx,nextZ=z+dz;check(Number.isFinite(nextX)&&Number.isFinite(nextZ)&&(dx===0||nextX!==x)&&(dz===0||nextZ!==z),'lost origin increment');
  const d={index,grid,state,metric,origin:[x,0,z,0],end:[nextX,0,nextZ,0],layer,stats:M.measure(grid,metric),dx,dz};
  x=nextX;z=nextZ;layer+=grid.counts[2];return d;
 });
 return {world,domains,layers:layer};
}
function point(snapshot,index,i,j,k){
 const d=snapshot.domains[index];check(d,'domain index');
 const p=M.point(d.grid,i,j,k),v=D.realize(d.metric,p.coefficients),w=snapshot.world;
 // Shared face endpoints use the very same stored prefix, not recomputed sums.
 const anchor=k===d.grid.counts[2]?d.end:k===0?d.origin:null;
 const position=anchor?[anchor[0]+w.width*i/w.nx,w.height*j/w.ny,anchor[2],0]:v.map((q,a)=>q+d.origin[a]);
 const id=(i*(w.ny+1)+j)*(snapshot.layers+1)+d.layer+k;
 return {id,localId:p.id,position};
}
function summarize(snapshot,lo=0,hi=snapshot.domains.length){
 check(Number.isInteger(lo)&&Number.isInteger(hi)&&lo>=0&&hi>lo&&hi<=snapshot.domains.length,'invalid group range');
 const ds=snapshot.domains.slice(lo,hi),w=snapshot.world,interfaces=ds.length-1,faceArea=w.width*w.height;
 const sum=(f)=>ds.reduce((s,d)=>s+f(d),0),nz=sum(d=>d.grid.counts[2]);
 const forward=ds.every(d=>d.dz>=0),backward=ds.every(d=>d.dz<=0),monotone=forward||backward,strict=monotone&&ds.every(d=>d.dz!==0);
 const volume=sum(d=>d.stats.volume),boundaryArea=sum(d=>d.stats.boundaryArea)-2*interfaces*faceArea;
 return {lo,hi,cells:w.nx*w.ny*nz,vertices:(w.nx+1)*(w.ny+1)*(nz+1),interfaces,interfaceVertices:interfaces*(w.nx+1)*(w.ny+1),boundaryQuads:sum(d=>d.stats.boundaryQuads)-2*interfaces*w.nx*w.ny,volume,boundaryArea,unionVolume:monotone?volume:null,exteriorArea:strict?boundaryArea:null,monotone,strict};
}
function hierarchy(snapshot,lo=0,hi=snapshot.domains.length){
 const stats=summarize(snapshot,lo,hi);if(hi-lo===1)return {stats,children:[]};
 const mid=Math.floor((lo+hi)/2);return {stats,children:[hierarchy(snapshot,lo,mid),hierarchy(snapshot,mid,hi)]};
}
function overlap(a,b,width,tolerance=1e-10){
 check(Number.isFinite(tolerance)&&tolerance>=0&&length(width),'invalid overlap tolerance');
 if(a.dz===0||b.dz===0)return 'zero-volume';
 const lo=Math.max(Math.min(a.origin[2],a.end[2]),Math.min(b.origin[2],b.end[2])),hi=Math.min(Math.max(a.origin[2],a.end[2]),Math.max(b.origin[2],b.end[2]));
 if(hi<=lo)return 'disjoint-interiors';
 const left=(d,z)=>d.origin[0]+d.dx*(z-d.origin[2])/d.dz;
 const p=left(a,lo)-left(b,lo),q=left(a,hi)-left(b,hi);
 if(!Number.isFinite(p)||!Number.isFinite(q))return 'uncertain';
 const min=p===0||q===0||Math.sign(p)!==Math.sign(q)?0:Math.min(Math.abs(p),Math.abs(q));
 if(min>width+tolerance)return 'disjoint-interiors';
 if(hi-lo<=tolerance||Math.abs(min-width)<=tolerance)return 'uncertain';
 return min<width?'overlap':'uncertain';
}
function overlaps(snapshot,tolerance=1e-10){
 const pairs=[];for(let i=0;i<snapshot.domains.length;i++)for(let j=i+1;j<snapshot.domains.length;j++){
  const status=overlap(snapshot.domains[i],snapshot.domains[j],snapshot.world.width,tolerance);if(status==='overlap'||status==='uncertain')pairs.push({i,j,status});
 }return pairs;
}
const api={create,advance,observe,point,summarize,hierarchy,overlap,overlaps};
if(typeof module==='object'&&module.exports)module.exports=api;else root.COMPOSITIO=api;
})(typeof globalThis==='object'?globalThis:this);
