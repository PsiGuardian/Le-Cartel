/* COHAERENTIA — explicit interface identities, conservative transfer and spatial refit. */
(function(root){
'use strict';
const C=typeof module==='object'&&module.exports?require('./confluentia.js'):root.CONFLUENTIA;
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const axes=[0,1,2],gcd=(a,b)=>b?gcd(b,a%b):a;
const fraction=(a,b)=>{const g=gcd(a,b);return [a/g,b/g];};
const flip=([a,b])=>[b-a,b];
const key=(id,p)=>JSON.stringify([id,...p.map(x=>x.join('/'))]);
// Quotient only by declared face maps, never by a geometric coincidence.
function identity(snapshot,id,indices){
 const d=snapshot.domains.get(id);check(d&&Array.isArray(indices)&&indices.length===3&&indices.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=d.grid.counts[i]),'invalid native node');
 const p=indices.map((n,i)=>fraction(n,d.grid.counts[i])),queue=[{id,p}],seen=new Map([[id,key(id,p)]]);
 for(let i=0;i<queue.length;i++){
  const x=queue[i];for(const l of snapshot.links){const e=l.edge,forward=x.id===e.a;if(!forward&&x.id!==e.b)continue;
   const src=forward?e.axisA:e.axisB,dst=forward?e.axisB:e.axisA,side=forward?e.sideA:e.sideB;
   if(x.p[src][0]!==side*x.p[src][1])continue;
   const a=axes.filter(k=>k!==e.axisA),b=axes.filter(k=>k!==e.axisB),q=[];
   q[dst]=[forward?e.sideB:e.sideA,1];
   l.map.forEach((v,j)=>{const k=Math.abs(v)-1,from=forward?a[k]:b[j],to=forward?b[j]:a[k];q[to]=v<0?flip(x.p[from]):x.p[from].slice();});
   const other=forward?e.b:e.a,k=key(other,q);
   if(seen.has(other)){check(seen.get(other)===k,'nontrivial point holonomy');continue;}
   seen.set(other,k);queue.push({id:other,p:q});
  }
 }
 const aliases=queue.map(({id,p})=>({id,parameters:p,native:p.every(([a,b],i)=>a*snapshot.domains.get(id).grid.counts[i]%b===0)}));
 return {key:[...seen.values()].sort()[0],aliases};
}
function strips(m,n){
 const p=C.partition(m,n),lcm=m*n/gcd(m,n),width=lcm/m;
 return {width,parts:p.slice(0,-1).map(([a,b],i)=>{const [c,d]=p[i+1];return {source:Math.floor(a*m/b),target:Math.floor(a*n/b),ticks:c*(lcm/d)-a*(lcm/b)};})};
}
// Signed integer extensive stocks; rational outputs with one common denominator.
function transfer(link,stocks){
 const a=link.A.counts,b=link.B.counts,p=link.map;
 check(Array.isArray(stocks)&&stocks.length===a[0]*a[1]&&stocks.every(x=>typeof x==='bigint'),'integer stocks required');
 const aligned=a.map((_,k)=>b[p.findIndex(v=>Math.abs(v)===k+1)]),x=strips(a[0],aligned[0]),y=strips(a[1],aligned[1]);
 check(x.parts.length*y.parts.length<=1000000,'interface patch budget');
 const denominator=BigInt(x.width*y.width),numerators=Array(b[0]*b[1]).fill(0n);
 for(const u of x.parts)for(const v of y.parts){const j=[u.target,v.target],k=p.map((t,i)=>t>0?j[Math.abs(t)-1]:b[i]-1-j[Math.abs(t)-1]);numerators[k[0]*b[1]+k[1]]+=stocks[u.source*a[1]+v.source]*BigInt(u.ticks*v.ticks);}
 const input=stocks.reduce((s,v)=>s+v,0n),output=numerators.reduce((s,v)=>s+v,0n);check(input*denominator===output,'conservation failure');
 return {numerators,denominator,input,output,patches:x.parts.length*y.parts.length};
}
const scalarCompare=(a,b)=>a<b?-1:a>b?1:0;
const join=(a,b)=>({lo:a.lo.map((v,i)=>v<b.lo[i]?v:b.lo[i]),hi:a.hi.map((v,i)=>v>b.hi[i]?v:b.hi[i])});
const hits=(a,b)=>axes.every(i=>a.lo[i]<=b.hi[i]&&b.lo[i]<=a.hi[i]);
const branch=(left,right)=>({...join(left,right),left,right});
function validBox(b,type){return b&&Array.isArray(b.lo)&&Array.isArray(b.hi)&&b.lo.length===3&&b.hi.length===3&&axes.every(i=>typeof b.lo[i]===type&&typeof b.hi[i]===type&&(type==='bigint'||Number.isFinite(b.lo[i])&&Number.isFinite(b.hi[i]))&&b.lo[i]<=b.hi[i]);}
// Common BVH topology for Float64 and exact integer AABBs (one scalar type per tree).
function buildBoundsIndex(bounds){
 check(Array.isArray(bounds)&&bounds.length>0,'empty bounds');const type=typeof bounds[0].lo[0];check((type==='number'||type==='bigint')&&bounds.every(b=>typeof b.id==='string'&&validBox(b,type))&&new Set(bounds.map(b=>b.id)).size===bounds.length,'invalid bounds');
 const paths=new Map();
 function build(bs,path){if(bs.length===1){paths.set(bs[0].id,path);return bs[0];}const b=bs.reduce(join),k=axes.reduce((i,j)=>b.hi[j]-b.lo[j]>b.hi[i]-b.lo[i]?j:i,0);bs.sort((a,b)=>scalarCompare(a.lo[k]+a.hi[k],b.lo[k]+b.hi[k])||a.id.localeCompare(b.id));const m=Math.floor(bs.length/2);return branch(build(bs.slice(0,m),path+'0'),build(bs.slice(m),path+'1'));}
 return {root:build(bounds.slice(),''),paths};
}
function buildIndex(snapshot){return buildBoundsIndex(C.bounds(snapshot));}
function refitBounds(index,bounds){
 check(index&&index.root&&Array.isArray(bounds),'invalid refit');let root=index.root,rebuilt=0;const type=typeof root.lo[0];
 function put(node,path,i,leaf){rebuilt++;if(i===path.length){check(node.id===leaf.id,'index topology changed');return leaf;}return path[i]==='0'?branch(put(node.left,path,i+1,leaf),node.right):branch(node.left,put(node.right,path,i+1,leaf));}
 for(const b of bounds){check(validBox(b,type)&&index.paths.has(b.id),'invalid refit bounds');root=put(root,index.paths.get(b.id),0,b);}
 return {root,paths:index.paths,rebuilt};
}
function refit(index,previous,next){
 const ids=C.changed(previous,next),subset={domains:new Map(ids.map(id=>[id,next.domains.get(id)])),origins:next.origins};return {...refitBounds(index,C.bounds(subset)),changed:ids};
}
function queryBounds(index,box){
 check(index&&index.root&&validBox(box,typeof index.root.lo[0]),'invalid query box');
 const ids=[],stack=[index.root];let visited=0;while(stack.length){const n=stack.pop();visited++;if(!hits(n,box))continue;if(n.id!==undefined)ids.push(n.id);else stack.push(n.left,n.right);}return {ids:ids.sort(),visited};
}
function query(index,box){check(validBox(box,'number'),'invalid query box');return queryBounds(index,box);}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// SAT for two full-dimensional parallelepipeds; contact/near degeneracy is uncertain.
function intersection(snapshot,a,b,tol=1e-9){
 check(a!==b&&snapshot.domains.has(a)&&snapshot.domains.has(b)&&Number.isFinite(tol)&&tol>=0,'invalid intersection request');
 const A=snapshot.domains.get(a),B=snapshot.domains.get(b);
 const unit=v=>{const n=Math.hypot(...v);return v.map(x=>x/n);},u=A.basis.map(unit),v=B.basis.map(unit);
 if(A.alpha%180===0||B.alpha%180===0)return 'zero-volume';
 if(Math.abs(dot(u[0],cross(u[1],u[2])))<=1e-12||Math.abs(dot(v[0],cross(v[1],v[2])))<=1e-12)return 'uncertain';
 const normals=w=>axes.map(i=>cross(w[(i+1)%3],w[(i+2)%3]));
 const directions=[...normals(u),...normals(v),...u.flatMap(x=>v.map(y=>cross(x,y)))];
 const offset=snapshot.origins.get(b).map((x,i)=>x-snapshot.origins.get(a)[i]);let uncertain=false;
 for(const d of directions){const length=Math.hypot(...d);if(length===0)continue;if(length<=1e-12){uncertain=true;continue;}const n=unit(d),range=basis=>basis.reduce(([lo,hi],x)=>{const q=dot(n,x);return [lo+Math.min(0,q),hi+Math.max(0,q)];},[0,0]);const [al,ah]=range(A.basis),[bl,bh]=range(B.basis),shift=dot(n,offset),overlap=Math.min(ah,bh+shift)-Math.max(al,bl+shift);if(!Number.isFinite(overlap))return 'uncertain';if(overlap< -tol)return 'disjoint';if(overlap<=tol)uncertain=true;}
 return uncertain?'uncertain':'overlap';
}
const api={identity,transfer,buildIndex,buildBoundsIndex,refit,refitBounds,query,queryBounds,intersection};if(typeof module==='object'&&module.exports)module.exports=api;else root.COHAERENTIA=api;
})(typeof globalThis==='object'?globalThis:this);
