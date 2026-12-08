/* ROTATIO — relative proper rigid poses and transactional face graphs. */
(function(root){
'use strict';
const C=typeof module==='object'&&module.exports?require('./confluentia.js'):root.CONFLUENTIA;
const H=typeof module==='object'&&module.exports?require('./cohaerentia.js'):root.COHAERENTIA;
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const axes=[0,1,2],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>Math.hypot(...a);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const transpose=A=>axes.map(i=>axes.map(j=>A[j][i])),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>A.map(r=>transpose(B).map(c=>dot(r,c)));
const I=()=>({R:axes.map(i=>axes.map(j=>Number(i===j))),t:[0,0,0]});
function compose(a,b){return {R:mm(a.R,b.R),t:add(a.t,mv(a.R,b.t))};}
function inverse(a){const R=transpose(a.R);return {R,t:mul(mv(R,a.t),-1)};}
function residual(a,b){return {rotation:norm(a.R.flatMap((r,i)=>sub(r,b.R[i]))),translation:norm(sub(a.t,b.t))};}
function frame(v){const n=norm(v[0]),m=norm(v[1]);check(n>0&&m>0,'degenerate face');const x=mul(v[0],1/n),z0=cross(x,mul(v[1],1/m)),s=norm(z0);check(s>1e-10,'degenerate face');const z=mul(z0,1/s);return transpose([x,cross(z,x),z]);}
function relation(a,b,e,tol){
 const {A,B,map,anchor,mapped}=C.facePair(a,b,e);
 const R=mm(frame(A.vectors),transpose(frame(mapped))),t=sub(A.base,mv(R,anchor));
 const gap=Math.max(...A.vectors.map((v,i)=>norm(sub(v,mv(R,mapped[i])))));check(gap<=tol,'incompatible face metric');
 return {R,t,A,B,map:map.slice(),edge:{...e,map:map.slice()},gap};
}
const poseFrom=(poses,links,p)=>compose(poses.get(p.from),p.forward?links[p.i]:inverse(links[p.i]));
function verify(poses,links,indices,tol,angleTol){let rotation=0,translation=0;for(const i of indices){const l=links[i],r=residual(compose(poses.get(l.edge.a),l),poses.get(l.edge.b));rotation=Math.max(rotation,r.rotation);translation=Math.max(translation,r.translation);check(Number.isFinite(r.rotation)&&Number.isFinite(r.translation)&&r.rotation<=angleTol,'incompatible rotation cycle');check(r.translation<=tol,'incompatible translation cycle');}return {rotation,translation};}
function realized(d,p){return Object.freeze({...d,basis:Object.freeze(d.basis.map(b=>Object.freeze(mv(p.R,b))))});}
function view(ds,links,worldDomains,origins,tol){return {domains:worldDomains,origins,links,tolerance:tol,cycles:links.length-ds.size+1};}
// All face-map paths preserve boundary strata and signed coordinate permutations.
function auditIdentities(snapshot){const domains=new Map([...snapshot.domains].map(([id,d])=>[id,{...d,grid:{...d.grid,counts:[7,7,7]}}]));const s={...snapshot,domains};let samples=0;for(const id of domains.keys())for(const i of [0,1,7])for(const j of [0,2,7])for(const k of [0,3,7]){if(i===1&&j===2&&k===3)continue;H.identity(s,id,[i,j,k]);samples++;}return samples;}
function fullGeometry(g,local,tol,angleTol){
 const links=g.es.map(e=>relation(local.get(e.a),local.get(e.b),e,tol)),poses=new Map([[g.root,I()]]);
 for(const id of g.queue.slice(1))poses.set(id,poseFrom(poses,links,g.parent.get(id)));
 const errors=verify(poses,links,links.keys(),tol,angleTol),worldDomains=new Map([...local].map(([id,d])=>[id,realized(d,poses.get(id))])),origins=new Map([...poses].map(([id,p])=>[id,p.t])),snapshot=view(local,links,worldDomains,origins,tol);
 return {graph:g,local,poses,links,snapshot,tol,angleTol,errors};
}
function solve(domains,edges,{tol=1e-9,angleTol=1e-9}={}){
 check(Number.isFinite(tol)&&tol>=0&&Number.isFinite(angleTol)&&angleTol>=0,'invalid tolerance');const {ds,...g}=C.topology(domains,edges),state=fullGeometry(g,ds,tol,angleTol);
 return {...state,identitySamples:auditIdentities(state.snapshot)};
}
function replaceDomain(state,domain){const id=domain.id;check(state.local.has(id),'unknown domain');const old=state.local.get(id);check(old.grid.counts.every((v,i)=>v===domain.grid.counts[i]),'subdivision changed');const local=new Map(state.local);local.set(id,domain);return local;}
// Full geometric reconstruction with the same cached topology and identity audit.
function rebuild(state,domain){return {...fullGeometry(state.graph,replaceDomain(state,domain),state.tol,state.angleTol),identitySamples:state.identitySamples};}
// Fixed topology. No mutation of previous state, including on rejected edits.
function update(state,domain){
 const g=state.graph,id=domain.id,local=replaceDomain(state,domain);
 const links=state.links.slice(),poses=new Map(state.poses),worldDomains=new Map(state.snapshot.domains),origins=new Map(state.snapshot.origins),dirty=new Set([id]),checks=new Set(),seeds=new Set();
 for(const e of g.adj.get(id)){const l=g.es[e.i];links[e.i]=relation(local.get(l.a),local.get(l.b),l,state.tol);checks.add(e.i);for(const node of [l.a,l.b])if(g.parent.get(node)?.i===e.i)seeds.add(node);}
 let recomputed=0;const work=[...seeds].sort((a,b)=>g.queue.indexOf(a)-g.queue.indexOf(b)),queued=new Set(work);
 for(let i=0;i<work.length;i++){const node=work[i],p=poseFrom(poses,links,g.parent.get(node));recomputed++;const r=residual(p,state.poses.get(node));poses.set(node,p);if(r.rotation!==0||r.translation!==0){dirty.add(node);for(const e of g.adj.get(node))checks.add(e.i);for(const child of g.children.get(node))if(!queued.has(child)){queued.add(child);work.push(child);}}}
 const errors=verify(poses,links,checks,state.tol,state.angleTol);
 for(const node of dirty){worldDomains.set(node,realized(local.get(node),poses.get(node)));origins.set(node,poses.get(node).t);}
 return {...state,local,poses,links,snapshot:view(local,links,worldDomains,origins,state.tol),errors,work:{relations:g.adj.get(id).length,poses:recomputed,domains:dirty.size,checks:checks.size}};
}
const api={compose,inverse,residual,solve,update,rebuild,auditIdentities};if(typeof module==='object'&&module.exports)module.exports=api;else root.ROTATIO=api;
})(typeof globalThis==='object'?globalThis:this);
