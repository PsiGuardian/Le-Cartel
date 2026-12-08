/* CONFLUENTIA — affine face graphs, geometry only. */
(function(root){
'use strict';
const D=typeof module==='object'&&module.exports?require('./dimensio.js'):root.DIMENSIO;
const M=typeof module==='object'&&module.exports?require('./metrica.js'):root.METRICA;
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),norm=a=>Math.hypot(...a);
const zero=[0,0,0],axes=[0,1,2],gcd=(a,b)=>b?gcd(b,a%b):a;
function domain(id,counts,lengths,alpha=90,orientation=[1,2,3]){
 check(typeof id==='string'&&id.length>0&&id.length<=64,'domain id');
 check(Array.isArray(lengths)&&lengths.length===3&&lengths.every(v=>Number.isFinite(v)&&v>0&&v<=1e6),'domain lengths');
 check(Array.isArray(orientation)&&orientation.length===3&&orientation.every(v=>Number.isInteger(v)&&Math.abs(v)>=1&&Math.abs(v)<=3)&&new Set(orientation.map(Math.abs)).size===3,'signed permutation');
 const grid=M.grid(counts,lengths.map((v,i)=>[0,1,2,3].map(j=>i===j?v:0)));
 const metric=D.geometry(alpha,0,1);
 const basis=grid.basis.map(b=>{const local=D.realize(metric,b),out=[0,0,0];orientation.forEach((v,i)=>{out[Math.abs(v)-1]=Math.sign(v)*local[i];});return Object.freeze(out);});
 return Object.freeze({id,grid,alpha,orientation:Object.freeze(orientation.slice()),basis:Object.freeze(basis),volume:M.measure(grid,metric).volume});
}
function face(d,axis,side){
 check(axes.includes(axis)&&(side===0||side===1),'face');
 const tangent=axes.filter(x=>x!==axis);
 return {base:mul(d.basis[axis],side),vectors:tangent.map(i=>d.basis[i]),counts:tangent.map(i=>d.grid.counts[i])};
}
// Mapping: B's face parameters are signed permutations of A's parameters.
function faceMap(value){const p=value??[1,2];check(Array.isArray(p)&&p.length===2&&p.every(x=>Number.isInteger(x)&&Math.abs(x)>=1&&Math.abs(x)<=2)&&Math.abs(p[0])!==Math.abs(p[1]),'face mapping');return p.slice();}
function facePair(a,b,e){
 const A=face(a,e.axisA,e.sideA),B=face(b,e.axisB,e.sideB),map=faceMap(e.map);
 let anchor=B.base.slice();const mapped=[];
 for(let j=0;j<2;j++){const k=Math.abs(map[j])-1,s=Math.sign(map[j]);mapped[k]=mul(B.vectors[j],s);if(s<0)anchor=add(anchor,B.vectors[j]);}
 return {A,B,map,anchor,mapped};
}
function relation(a,b,e,tol){
 const {A,B,map,anchor,mapped}=facePair(a,b,e);
 const residual=Math.max(...A.vectors.map((v,i)=>norm(sub(v,mapped[i]))));
 check(residual<=tol,'incompatible face tangents');
 return {delta:sub(A.base,anchor),residual,A,B,map};
}
function topology(domains,edges){
 check(Array.isArray(domains)&&domains.length>0&&domains.length<=128&&Array.isArray(edges)&&edges.length<=512,'graph bounds');
 const ds=new Map(domains.map(d=>[d.id,d]));check(ds.size===domains.length,'duplicate domain');
 const root=domains[0].id,adj=new Map(domains.map(d=>[d.id,[]])),used=new Set();
 const es=edges.map(e=>{check(ds.has(e.a)&&ds.has(e.b)&&e.a!==e.b,'edge endpoints');for(const k of ['A','B']){const axis=e['axis'+k],side=e['side'+k],id=e[k.toLowerCase()];check(axes.includes(axis)&&(side===0||side===1),'face');const key=JSON.stringify([id,axis,side]);check(!used.has(key),'face already connected');used.add(key);}return {...e,map:faceMap(e.map)};});
 es.forEach((e,i)=>{adj.get(e.a).push({i,to:e.b,forward:true});adj.get(e.b).push({i,to:e.a,forward:false});});
 const queue=[root],parent=new Map([[root,null]]),children=new Map(domains.map(d=>[d.id,[]]));
 for(let k=0;k<queue.length;k++){const id=queue[k];for(const e of adj.get(id))if(!parent.has(e.to)){parent.set(e.to,{...e,from:id});children.get(id).push(e.to);queue.push(e.to);}}
 check(queue.length===ds.size,'disconnected graph');return {ds,es,adj,root,parent,children,queue};
}
function solve(domains,edges,tol=1e-9){
 check(Number.isFinite(tol)&&tol>=0,'graph bounds');const g=topology(domains,edges);
 const links=g.es.map(e=>({...relation(g.ds.get(e.a),g.ds.get(e.b),e,tol),edge:e}));
 const origins=new Map([[g.root,zero.slice()]]);let maxCycleResidual=0;
 for(const id of g.queue.slice(1)){const p=g.parent.get(id);origins.set(id,add(origins.get(p.from),mul(links[p.i].delta,p.forward?1:-1)));}
 for(const l of links){const r=norm(sub(add(origins.get(l.edge.a),l.delta),origins.get(l.edge.b)));maxCycleResidual=Math.max(maxCycleResidual,r);check(r<=tol,'incompatible cycle');}
 return {domains:g.ds,origins,links,maxCycleResidual,cycles:edges.length-domains.length+1,tolerance:tol};
}
// Exact rational breakpoints, no least-common-multiple refinement.
function partition(m,n){
 check([m,n].every(x=>Number.isInteger(x)&&x>=1&&x<=1000),'subdivision');
 const values=new Map();for(const k of [m,n])for(let i=0;i<=k;i++){const g=gcd(i,k),a=i/g,b=k/g;values.set(a+'/'+b,[a,b]);}
 return [...values.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
}
function interfaceMesh(link){
 const b=link.map.map((_,k)=>link.B.counts[link.map.findIndex(v=>Math.abs(v)===k+1)]),a=link.A.counts;
 const partitions=a.map((m,i)=>partition(m,b[i]));const shared=a.map((m,i)=>gcd(m,b[i])+1);
 return {partitions,sharedNodes:shared[0]*shared[1],patches:(partitions[0].length-1)*(partitions[1].length-1)};
}
function changed(previous,next){
 check(previous.domains.size===next.domains.size,'topology changed');const result=[];
 for(const [id,d] of next.domains){check(previous.domains.has(id),'topology changed');if(previous.domains.get(id)!==d||norm(sub(previous.origins.get(id),next.origins.get(id)))!==0)result.push(id);}return result;
}
function bounds(snapshot){return [...snapshot.domains].map(([id,d])=>{const o=snapshot.origins.get(id),lo=o.slice(),hi=o.slice();for(const v of d.basis)for(let k=0;k<3;k++){lo[k]+=Math.min(0,v[k]);hi[k]+=Math.max(0,v[k]);}return {id,lo,hi};});}
function candidates(snapshot){const bs=bounds(snapshot).sort((a,b)=>a.lo[0]-b.lo[0]),out=[];for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length&&bs[j].lo[0]<=bs[i].hi[0];j++){if([1,2].every(k=>bs[i].lo[k]<=bs[j].hi[k]&&bs[j].lo[k]<=bs[i].hi[k]))out.push([bs[i].id,bs[j].id]);}return out;}
// Exact combinatorial slab decomposition for axis-aligned nondegenerate boxes.
function boxUnion(snapshot){
 check(snapshot.domains.size<=32,'union limited to 32 domains');
 const bs=bounds(snapshot).filter(b=>snapshot.domains.get(b.id).alpha%180!==0);
 for(const b of bs){const d=snapshot.domains.get(b.id);check(d.volume>0&&d.basis.every(v=>v.filter(x=>x!==0).length===1)&&new Set(d.basis.map(v=>v.findIndex(x=>x!==0))).size===3,'union requires axis-aligned boxes');check(b.lo.every((x,k)=>Number.isFinite(x)&&Number.isFinite(b.hi[k])&&b.hi[k]>x),'invalid box bounds');}
 const cuts=k=>[...new Set(bs.flatMap(b=>[b.lo[k],b.hi[k]]))].sort((a,b)=>a-b);
 const xs=cuts(0),ys=cuts(1);let volume=0;
 for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){
  const zs=bs.filter(b=>b.lo[0]<=xs[i-1]&&b.hi[0]>=xs[i]&&b.lo[1]<=ys[j-1]&&b.hi[1]>=ys[j]).map(b=>[b.lo[2],b.hi[2]]).sort((a,b)=>a[0]-b[0]);
  let length=0,end=-Infinity;for(const [a,b] of zs){length+=Math.max(0,b-Math.max(a,end));end=Math.max(end,b);}
  volume+=(xs[i]-xs[i-1])*(ys[j]-ys[j-1])*length;
 }
 const summed=bs.reduce((s,b)=>s+snapshot.domains.get(b.id).volume,0);check(Number.isFinite(volume)&&Number.isFinite(summed),'nonfinite volume');return {volume,summed,excess:summed-volume};
}
const api={domain,facePair,topology,solve,partition,interfaceMesh,changed,bounds,candidates,boxUnion};if(typeof module==='object'&&module.exports)module.exports=api;else root.CONFLUENTIA=api;
})(typeof globalThis==='object'?globalThis:this);
