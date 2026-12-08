/* INTERSECTIO — exact dyadic half-space intersection of realized domains. */
(function(root){
'use strict';
const C=typeof module==='object'&&module.exports?require('./confluentia.js'):root.CONFLUENTIA;
const H=typeof module==='object'&&module.exports?require('./cohaerentia.js'):root.COHAERENTIA;
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const axes=[0,1,2],abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function rational(n,d=1n){check(d!==0n,'zero denominator');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
const plus=(a,b)=>rational(a.n*b.d+b.n*a.d,a.d*b.d),minus=(a,b)=>plus(a,{n:-b.n,d:b.d});
function scaled(n,d,e){return e>=0?rational(n<<BigInt(e),d):rational(n,d<<BigInt(-e));}
function approximate({n,d}){if(!n)return 0;const a=abs(n),k=Math.max(0,a.toString(2).length-53),l=Math.max(0,d.toString(2).length-53);return Math.sign(n<0n?-1:1)*Number(a>>BigInt(k))/Number(d>>BigInt(l))*2**(k-l);}
// Exact IEEE-754 decomposition, with trailing zeros removed to limit bit sizes.
const buffer=new DataView(new ArrayBuffer(8));
function dyadic(x){check(Number.isFinite(x),'finite realized coordinate required');if(x===0)return [0n,0];buffer.setFloat64(0,x);const bits=buffer.getBigUint64(0),exp=Number((bits>>52n)&2047n);let n=(bits&((1n<<52n)-1n))+(exp?1n<<52n:0n),e=(exp||1)-1075;while(n%2n===0n){n/=2n;e++;}return [bits>>63n?-n:n,e];}
function prepare(snapshot,ids,limit=4,maxExponent=0){
 check(Array.isArray(ids)&&ids.length>=1&&ids.length<=limit&&new Set(ids).size===ids.length,'invalid domain count or duplicate IDs');
 const ds=ids.map(id=>{const d=snapshot.domains.get(id),o=snapshot.origins.get(id);check(d&&o&&d.basis.length===3&&[o,...d.basis].every(v=>v.length===3&&v.every(Number.isFinite)),'invalid realized domain');return {id,d,o};});
 // Rebased exact integers, not rounded floating subtraction.
 const entries=ds.flatMap(({d,o})=>[o,...d.basis].flat().map(dyadic)),e=Math.min(...entries.filter(([n])=>n!==0n).map(([,e])=>e),maxExponent);
 const integer=x=>{const [n,k]=dyadic(x);return n===0n?0n:n<<BigInt(k-e);},origin=ds[0].o.map(integer);
 return {e,origin:ds[0].o.slice(),solids:ds.map(({id,d,o})=>({id,folded:d.alpha%180===0,o:sub(o.map(integer),origin),basis:d.basis.map(v=>v.map(integer))}))};
}
function solidPlanes(s){
 const [a,b,c]=s.basis,det=dot(a,cross(b,c));
 if(s.folded)return null;
 check(det!==0n,'nonfolded singular realized basis');
 return axes.flatMap(i=>{let n=cross(s.basis[(i+1)%3],s.basis[(i+2)%3]);if(det<0n)n=mul(n,-1n);return [{n,h:dot(n,add(s.o,s.basis[i]))},{n:mul(n,-1n),h:-dot(n,s.o)}];});
}
function uniquePlanes(planes){const map=new Map();for(const p of planes){const g=[...p.n,p.h].reduce(gcd,0n),n=p.n.map(x=>x/g),h=p.h/g,key=[...n,h].join(',');map.set(key,{n,h});}return [...map.values()];}
function vertex(a,b,c){const bc=cross(b.n,c.n),ca=cross(c.n,a.n),ab=cross(a.n,b.n);let d=dot(a.n,bc);if(!d)return null;let n=add(add(mul(bc,a.h),mul(ca,b.h)),mul(ab,c.h));if(d<0n){d=-d;n=mul(n,-1n);}const g=[...n,d].reduce(gcd,0n);return {n:n.map(x=>x/g),d:d/g};}
const cmp=(a,b,k)=>{const x=a.n[k]*b.d-b.n[k]*a.d;return x<0n?-1:x>0n?1:0;};
const diff=(a,b)=>sub(mul(a.n,b.d),mul(b.n,a.d));
function hull(vertices,indices,normal){
 const k=axes.reduce((i,j)=>abs(normal[j])>abs(normal[i])?j:i,0),x=(k+1)%3,y=(k+2)%3;
 const ids=indices.slice().sort((i,j)=>cmp(vertices[i],vertices[j],x)||cmp(vertices[i],vertices[j],y));
 const turn=(i,j,l)=>{const a=diff(vertices[j],vertices[i]),b=diff(vertices[l],vertices[i]);return a[x]*b[y]-a[y]*b[x];};
 function chain(list){const out=[];for(const i of list){while(out.length>=2&&turn(out.at(-2),out.at(-1),i)<=0n)out.pop();out.push(i);}return out;}
 const lower=chain(ids),upper=chain(ids.slice().reverse()),out=lower.slice(0,-1).concat(upper.slice(0,-1));return normal[k]<0n?out.reverse():out;
}
function area(vertices,face,e){let s=0;const a=vertices[face[0]];for(let i=1;i+1<face.length;i++){const b=vertices[face[i]],c=vertices[face[i+1]],n=cross(diff(b,a),diff(c,a)),d=b.d*c.d*a.d*a.d;const v=n.map(x=>approximate(scaled(x,d,2*e)));s+=Math.hypot(...v)/2;}return s;}
function intersectPrepared(p){
 const planes=p.solids.map(solidPlanes);if(planes.some(x=>x===null))return {dimension:null,status:'folded-input',exactVolume:rational(0n),volume:0,vertices:[],faces:[],area:null,origin:p.origin};
 const hs=uniquePlanes(planes.flat()),vs=new Map();
 for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++)for(let k=j+1;k<hs.length;k++){const v=vertex(hs[i],hs[j],hs[k]);if(v&&hs.every(h=>dot(h.n,v.n)<=h.h*v.d))vs.set([...v.n,v.d].join(','),v);}
 const vertices=[...vs.values()],faces=[];
 for(const h of hs){const ids=vertices.map((v,i)=>dot(h.n,v.n)===h.h*v.d?i:-1).filter(i=>i>=0);if(ids.length>=3){const f=hull(vertices,ids,h.n);if(f.length>=3)faces.push(f);}}
 let six=rational(0n);for(const f of faces){const a=vertices[f[0]];for(let i=1;i+1<f.length;i++){const b=vertices[f[i]],c=vertices[f[i+1]];six=plus(six,rational(dot(a.n,cross(b.n,c.n)),a.d*b.d*c.d));}}
 check(six.n>=0n,'inconsistent oriented boundary');const exactVolume=scaled(six.n,6n*six.d,3*p.e),dimension=six.n>0n?3:faces.length?2:vertices.length>1?1:vertices.length?0:-1;
 const areas=faces.map(f=>area(vertices,f,p.e)),surface=dimension===3?areas.reduce((s,x)=>s+x,0):dimension===2?Math.max(...areas):0;
 return {dimension,status:dimension===3?'overlap':dimension===-1?'disjoint':'contact',exactVolume,volume:approximate(exactVolume),vertices:vertices.map(v=>v.n.map(n=>scaled(n,v.d,p.e))),faces,area:surface,origin:p.origin};
}
function intersection(snapshot,ids){return intersectPrepared(prepare(snapshot,ids));}
function solidVolume(s,e){return s.folded?rational(0n):scaled(abs(dot(s.basis[0],cross(s.basis[1],s.basis[2]))),1n,3*e);}
function solidArea(s,e){return 2*axes.reduce((sum,i)=>sum+Math.hypot(...cross(s.basis[i],s.basis[(i+1)%3]).map(n=>approximate(scaled(n,1n,2*e)))),0);}
function pair(snapshot,a,b){const p=prepare(snapshot,[a,b]),i=intersectPrepared(p),summed=plus(...p.solids.map(s=>solidVolume(s,p.e))),exactUnion=minus(summed,i.exactVolume);const exteriorArea=i.status==='folded-input'?null:p.solids.reduce((sum,s)=>sum+solidArea(s,p.e),0)-(i.dimension===3?i.area:i.dimension===2?2*i.area:0);return {intersection:i,exactUnion,unionVolume:approximate(exactUnion),exteriorArea};}
// Inclusion-exclusion uses the same intersection kernel; exponential, explicitly bounded.
function union(snapshot,ids){const p=prepare(snapshot,ids);let total=rational(0n);for(let mask=1;mask<2**ids.length;mask++){const solids=p.solids.filter((_,i)=>mask&(1<<i)),v=solids.length===1?solidVolume(solids[0],p.e):intersectPrepared({...p,solids}).exactVolume;total=solids.length%2?plus(total,v):minus(total,v);}return {exactVolume:total,volume:approximate(total)};}
function pairCache(snapshot){check(snapshot.domains.size<=32,'pair cache limited to 32 domains');const ids=[...snapshot.domains.keys()],pairs=new Map();for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)pairs.set(JSON.stringify([ids[i],ids[j]]),pair(snapshot,ids[i],ids[j]));return {snapshot,pairs,recomputed:pairs.size};}
function updateCache(cache,next){const changed=new Set(C.changed(cache.snapshot,next)),pairs=new Map(cache.pairs);let recomputed=0;for(const k of pairs.keys()){const [a,b]=JSON.parse(k);if(changed.has(a)||changed.has(b)){pairs.set(k,pair(next,a,b));recomputed++;}}return {snapshot:next,pairs,recomputed};}
// EXTERIORA: exact oriented boundary of the union of full-dimensional solids.
const vkey=v=>[...v.n,v.d].join(',');
function homogeneous(n,d=1n){if(d<0n){n=mul(n,-1n);d=-d;}const g=[...n,d].reduce(gcd,0n);return {n:n.map(x=>x/g),d:d/g};}
const evalPlane=(h,v)=>dot(h.n,v.n)-h.h*v.d;
function corners(s){return Array.from({length:8},(_,mask)=>homogeneous(s.basis.reduce((o,v,k)=>mask&(1<<k)?add(o,v):o,s.o)));}
function tidy(poly){const out=[];for(const v of poly)if(!out.length||vkey(out.at(-1))!==vkey(v))out.push(v);if(out.length>1&&vkey(out[0])===vkey(out.at(-1)))out.pop();return out;}
function cutPolygon(poly,h){
 const signs=poly.map(v=>evalPlane(h,v));if(!signs.some(s=>s>0n)||!signs.some(s=>s<0n))return [poly];
 const neg=[],pos=[];for(let i=0;i<poly.length;i++){
  const j=(i+1)%poly.length,a=poly[i],b=poly[j],sa=signs[i],sb=signs[j];if(sa<=0n)neg.push(a);if(sa>=0n)pos.push(a);
  if(sa*sb<0n){const v=homogeneous(sub(mul(b.n,sa),mul(a.n,sb)),sa*b.d-sb*a.d);neg.push(v);pos.push(v);}
 }return [tidy(neg),tidy(pos)];
}
function sample(poly){return homogeneous(poly.reduce((n,v)=>add(n,v.n),[0n,0n,0n]),poly.reduce((d,v)=>d+v.d,0n));}
function exactBounds(s){const lo=s.o.slice(),hi=s.o.slice();for(const b of s.basis)for(const k of axes){if(b[k]<0n)lo[k]+=b[k];else hi[k]+=b[k];}return {lo,hi};}
function exteriorContext(snapshot,ids,cache,rebalance=false){
 const p=prepare(snapshot,ids,128,cache?.scale??0);check(p.solids.every(s=>!s.folded),'exterior boundary requires nonfolded solids');
 const solids=p.solids.map(s=>({...s,planes:solidPlanes(s),bounds:exactBounds(s)})),byId=new Map(solids.map(s=>[s.id,s])),boxes=new Map(solids.map(s=>[s.id,{id:s.id,...s.bounds}]));
 const sameFrame=cache&&cache.scale===p.e&&p.origin.every((v,i)=>v===cache.frameOrigin[i]);
 let index,neighbors=new Map(),visited=0,refitted=false,rebalanced={attempted:false,accepted:false};
 if(sameFrame){
  const changed=[...boxes.values()].filter(b=>{const a=cache.boxes.get(b.id);return axes.some(k=>a.lo[k]!==b.lo[k]||a.hi[k]!==b.hi[k]);}),dirty=new Set(changed.map(b=>b.id));
  index=H.refitBounds(cache.index,changed);refitted=true;
  const sets=new Map(ids.map(id=>[id,new Set(dirty.has(id)?[]:cache.neighbors.get(id).filter(n=>!dirty.has(n)))]));
  for(const b of changed){const q=H.queryBounds(index,b);visited+=q.visited;for(const id of q.ids)if(id!==b.id){sets.get(b.id).add(id);sets.get(id).add(b.id);}}
  neighbors=new Map(ids.map(id=>[id,[...sets.get(id)].sort().map(n=>byId.get(n))]));
  // Optional adaptive rebuild: compare actual query visits, not an assumed balance benefit.
  if(rebalance&&changed.length&&visited>changed.length*(2*Math.ceil(Math.log2(ids.length))+1)){
   const fresh=H.buildBoundsIndex([...boxes.values()]),freshVisits=changed.reduce((sum,b)=>sum+H.queryBounds(fresh,b).visited,0);rebalanced={attempted:true,accepted:freshVisits<visited,refitVisits:visited,rebuildVisits:freshVisits};
   if(rebalanced.accepted){index={...fresh,rebuilt:2*ids.length-1};refitted=false;}visited+=freshVisits;
  }
 }else{
  index=H.buildBoundsIndex([...boxes.values()]);for(const s of solids){const q=H.queryBounds(index,s.bounds);visited+=q.visited;neighbors.set(s.id,q.ids.filter(id=>id!==s.id).map(id=>byId.get(id)));}
 }
 const origin=p.origin.map(x=>{const [n,e]=dyadic(x);return scaled(n,1n,e);});
 return {...p,solids,neighbors,origin,visited,index,boxes,refitted,rebalanced,frameOrigin:p.origin.slice()};
}
function worldVertex(p,v){const q=v.n.map((n,k)=>plus(scaled(n,v.d,p.e),p.origin[k])),d=q.reduce((a,b)=>a*b.d,1n);return homogeneous(q.map(x=>x.n*(d/x.d)),d);}
function exposed(poly,h,owner,face,neighbors){
 const q=sample(poly),provenance=[[owner,face]];for(const b of neighbors){const signs=b.planes.map(p=>evalPlane(p,q));if(signs.some(s=>s>0n))continue;
  const active=b.planes.filter((_,i)=>signs[i]===0n);if(!active.length)return null;
  for(const p of active){check(cross(p.n,h.n).every(x=>x===0n),'unpartitioned face');if(dot(p.n,h.n)<0n||b.id<owner)return null;provenance.push([b.id,b.planes.indexOf(p)]);}
 }return provenance.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);
}
function ownerFragments(p,s){
 const neighbors=p.neighbors.get(s.id),planes=uniquePlanes(neighbors.flatMap(b=>b.planes)),vs=corners(s),result=[];
 for(let i=0;i<s.planes.length;i++){const h=s.planes[i],ids=vs.map((v,j)=>evalPlane(h,v)===0n?j:-1).filter(j=>j>=0);let fragments=[hull(vs,ids,h.n).map(j=>vs[j])];
  for(const plane of planes){fragments=fragments.flatMap(poly=>cutPolygon(poly,plane));check(fragments.length<=4096,'face fragment budget');}
  for(const poly of fragments){const provenance=exposed(poly,h,s.id,i,neighbors);if(provenance)result.push({owner:s.id,face:i,provenance,vertices:poly.map(v=>worldVertex(p,v))});}
 }return result;
}
// A point on a fragment edge belongs to both owners' closed AABBs.
function splitParts(parts,candidates){
 const points=[...new Map(candidates.flatMap(f=>f.vertices.map(v=>[vkey(v),v]))).values()];
 check(parts.reduce((s,f)=>s+f.vertices.length,0)*points.length<=5000000,'boundary stitching budget');
 return parts.map(f=>{const contour=[];for(let i=0;i<f.vertices.length;i++){
  const u=f.vertices[i],v=f.vertices[(i+1)%f.vertices.length],d=diff(v,u),k=axes.find(k=>d[k]!==0n);check(k!==undefined,'zero length edge');const order=cmp(u,v,k),mid=[];
  for(const w of points){if(cmp(u,w,k)!==order||cmp(w,v,k)!==order)continue;if(cross(d,diff(w,u)).every(x=>x===0n))mid.push(w);}
  mid.sort((a,b)=>-order*cmp(a,b,k));contour.push(u,...mid);
 }return contour;});
}
function signedSix(parts){let six=rational(0n);for(const f of parts){const [a]=f.vertices;for(let i=1;i+1<f.vertices.length;i++){const b=f.vertices[i],c=f.vertices[i+1];six=plus(six,rational(dot(a.n,cross(b.n,c.n)),a.d*b.d*c.d));}}return six;}
const edgeKey=(a,b)=>a<b?a+'|'+b:b+'|'+a;
function ownerIncidences(contours){
 const vertices=new Map(),edges=new Map();let surface=0;
 for(const c of contours){const keys=c.map(vkey);surface+=area(c,c.map((_,i)=>i),0);for(let i=0;i<keys.length;i++){
  const a=keys[i],b=keys[(i+1)%keys.length],prev=keys[(i+keys.length-1)%keys.length];if(!vertices.has(a))vertices.set(a,[]);vertices.get(a).push([prev,b]);
  const key=edgeKey(a,b),r=edges.get(key)??{count:0,balance:0};r.count++;r.balance+=a<b?1:-1;edges.set(key,r);
 }}return {vertices,edges,surface};
}
function edgeAudit(owners){let count=0,balance=0;for(const r of owners.values()){count+=r.count;balance+=r.balance;}return {bad:Number(count!==2),unbalanced:Number(balance!==0)};}
function vertexAudit(owners){const adj=new Map();for(const link of owners.values())for(const [a,b] of link){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);}const seen=new Set(),todo=[adj.keys().next().value];while(todo.length){const v=todo.pop();if(seen.has(v))continue;seen.add(v);todo.push(...adj.get(v));}return {bad:Number(seen.size!==adj.size||[...adj.values()].some(a=>a.length!==2)),unbalanced:0};}
// Copy-on-write owner contributions, then re-audit only affected incidences.
function updateIncidences(previous,contours,recut){
 const owners=new Map(previous?.owners),edges=new Map(previous?.edges),vertices=new Map(previous?.vertices),pendingEdges=new Map(),pendingVertices=new Map();
 function stage(index,pending,before,after,id){for(const key of new Set([...(before?.keys()??[]),...after.keys()])){if(!pending.has(key))pending.set(key,new Map(index.get(key)?.owners));const m=pending.get(key);if(after.has(key))m.set(id,after.get(key));else m.delete(id);}}
 for(const id of recut){const before=owners.get(id),after=ownerIncidences(contours.get(id));stage(edges,pendingEdges,before?.edges,after.edges,id);stage(vertices,pendingVertices,before?.vertices,after.vertices,id);owners.set(id,after);}
 function commit(index,pending,fn,bad,unbalanced=0){for(const [key,m] of pending){const old=index.get(key);if(old){bad-=old.bad;unbalanced-=old.unbalanced;}if(m.size){const r=fn(m);index.set(key,{...r,owners:m});bad+=r.bad;unbalanced+=r.unbalanced;}else index.delete(key);}return {bad,unbalanced};}
 const e=commit(edges,pendingEdges,edgeAudit,previous?.nonManifold??0,previous?.unbalanced??0),v=commit(vertices,pendingVertices,vertexAudit,previous?.nonManifoldVertices??0);
 check(e.unbalanced===0,'unbalanced oriented boundary');return {owners,edges,vertices,unbalanced:e.unbalanced,nonManifold:e.bad,nonManifoldVertices:v.bad,work:{edges:pendingEdges.size,vertices:pendingVertices.size}};
}
function summaryOf(contours,six,audit){
 check(six.n>=0n,'inconsistent oriented boundary');const exactVolume=rational(six.n,6n*six.d),vertices=audit.vertices.size,edges=audit.edges.size,faces=[...contours.values()].reduce((s,c)=>s+c.length,0);
 return {exactVolume,volume:approximate(exactVolume),area:[...audit.owners.values()].reduce((s,v)=>s+v.surface,0),topology:{vertices,edges,faces,euler:vertices-edges+faces,unbalanced:audit.unbalanced,nonManifold:audit.nonManifold,nonManifoldVertices:audit.nonManifoldVertices}};
}
function stitch(parts,contours,summary,audit){
 const vertices=[],ids=new Map(),faces=[];for(const f of parts)for(const v of f.vertices){const k=vkey(v);if(!ids.has(k)){ids.set(k,vertices.length);vertices.push(v);}}
 for(let i=0;i<parts.length;i++){const f=parts[i];faces.push({owner:f.owner,face:f.face,indices:contours[i].map(v=>ids.get(vkey(v)))});}
 check(vertices.length===summary.topology.vertices,'inconsistent oriented boundary');return {vertices:vertices.map(v=>v.n.map(n=>rational(n,v.d))),vertexKeys:vertices.map(vkey),edgeKeys:[...audit.edges.keys()].sort(),faces,...summary};
}
function materializeExterior(cache){return stitch([...cache.fragments.values()].flat(),cache.ids.flatMap(id=>cache.contours.get(id)),cache.summary,cache.audit);}
function cycleKey(keys){let k=0;for(let i=1;i<keys.length;i++)if(keys[i]<keys[k])k=i;return keys.slice(k).concat(keys.slice(0,k));}
function faceRecord(f,contour){const sourceId=JSON.stringify([f.owner,f.face]);return {sourceId,fragmentKey:JSON.stringify([sourceId,cycleKey(f.vertices.map(vkey))]),provenance:f.provenance,vertexKeys:contour.map(vkey)};}
function ownerRecord(cache,id){return {id,faces:cache.fragments.get(id).map((f,i)=>faceRecord(f,cache.contours.get(id)[i]))};}
// All keys are decimal strings, so a delta can be transported without losing BigInt precision.
function boundaryDelta(cache,ids,baseRevision){return {baseRevision,revision:cache.revision,owners:ids.map(id=>ownerRecord(cache,id)),exactVolume:{n:String(cache.summary.exactVolume.n),d:String(cache.summary.exactVolume.d)}};}
const neighborIds=p=>new Map([...p.neighbors].map(([id,bs])=>[id,bs.map(b=>b.id)]));
// Recut neighbors of every changed fragment owner, not just of the edited solid.
function affected(ids,oldNeighbors,newNeighbors){const result=new Set(ids);for(const id of ids)for(const n of [...(oldNeighbors.get(id)??[]),...(newNeighbors.get(id)??[])])result.add(n);return result;}
function finishExterior(snapshot,ids,p,fragments,dirty,cache,reference=false,materialize=true){
 const neighbors=neighborIds(p),recut=affected(dirty,cache?.neighbors??neighbors,neighbors),contours=new Map(cache?.contours),contributions=new Map(cache?.contributions);
 let six=cache?.six??rational(0n),stitched=0;const parts=reference?[...fragments.values()].flat():null;
 for(const id of ids){const fs=fragments.get(id);if(dirty.has(id)){if(contributions.has(id))six=minus(six,contributions.get(id));const v=signedSix(fs);contributions.set(id,v);six=plus(six,v);}
  if(reference||recut.has(id)){const candidates=reference?parts:[id,...neighbors.get(id)].flatMap(n=>fragments.get(n));contours.set(id,splitParts(fs,candidates));stitched++;}}
 const audit=updateIncidences(cache?.audit,contours,reference?new Set(ids):recut),summary=summaryOf(contours,six,audit),revision=cache?cache.revision+1:0;check(Number.isSafeInteger(revision),'boundary revision overflow');
 const result={snapshot,ids:ids.slice(),fragments,contours,contributions,six,audit,summary,revision,mesh:null,volumeDelta:cache?minus(summary.exactVolume,cache.summary.exactVolume):null,recomputed:dirty.size,stitched,neighbors,index:p.index,boxes:p.boxes,scale:p.e,frameOrigin:p.frameOrigin,refitted:p.refitted,rebalanced:p.rebalanced,visited:p.visited,candidatePairs:[...neighbors.values()].reduce((s,a)=>s+a.length,0)/2};
 if(materialize)result.mesh=materializeExterior(result);else {const continuing=cache&&cache.mesh===null;result.delta=boundaryDelta(result,continuing?ids.filter(id=>reference||recut.has(id)):ids,continuing?cache.revision:null);}
 return result;
}
function exterior(snapshot,ids=[...snapshot.domains.keys()],{reference=false,materialize=true}={}){
 const p=exteriorContext(snapshot,ids),fragments=new Map(p.solids.map(s=>[s.id,ownerFragments(p,s)]));return finishExterior(snapshot,ids,p,fragments,new Set(ids),null,reference,materialize);
}
function updateExterior(cache,next,{materialize=cache.mesh!==null,rebalance=false}={}){
 const changed=new Set(C.changed(cache.snapshot,next).filter(id=>cache.fragments.has(id))),p=exteriorContext(next,cache.ids,cache,rebalance),dirty=affected(changed,cache.neighbors,neighborIds(p));
 const fragments=new Map(cache.fragments);for(const s of p.solids)if(dirty.has(s.id))fragments.set(s.id,ownerFragments(p,s));
 return finishExterior(next,cache.ids,p,fragments,dirty,cache,false,materialize);
}
// Oriented plane key: preserve the sign of the outward normal.
function planeKey(poly){const a=poly[0];let n;for(let i=1;i+1<poly.length;i++){n=cross(diff(poly[i],a),diff(poly[i+1],a));if(n.some(x=>x!==0n))break;}check(n&&n.some(x=>x!==0n),'degenerate fragment');const v=[...mul(n,a.d),dot(n,a.n)],g=v.reduce(gcd,0n);return v.map(x=>x/g).join(',');}
// Planar patches are a derived view, not a replacement of the audited incidence mesh.
function planarPatches(cache,preparedGroups=null){
 const groups=preparedGroups??new Map(),patches=[];if(!preparedGroups)for(const id of cache.ids)for(const [i,f] of cache.fragments.get(id).entries()){
  const contour=cache.contours.get(id)[i],plane=planeKey(f.vertices),r={...faceRecord(f,contour),area:area(contour,contour.map((_,k)=>k),0)};if(!groups.has(plane))groups.set(plane,[]);groups.get(plane).push(r);
 }
 for(const [plane,fs] of groups){
  const edges=new Map(),adj=fs.map(()=>new Set());fs.forEach((f,i)=>f.vertexKeys.forEach((a,j)=>{const b=f.vertexKeys[(j+1)%f.vertexKeys.length],key=edgeKey(a,b);if(!edges.has(key))edges.set(key,[]);edges.get(key).push({i,a,b});}));
  for(const [key,es] of edges)if(es.length===2&&es[0].a===es[1].b&&es[0].b===es[1].a&&!cache.audit.edges.get(key).bad){adj[es[0].i].add(es[1].i);adj[es[1].i].add(es[0].i);}
  const seen=new Set();for(let i=0;i<fs.length;i++){if(seen.has(i))continue;const component=[i];seen.add(i);for(let j=0;j<component.length;j++)for(const k of adj[component[j]])if(!seen.has(k)){seen.add(k);component.push(k);}
   const set=new Set(component),out=new Map(),incoming=new Set();let valid=true;
   for(const [key,es] of edges){const own=es.filter(e=>set.has(e.i));if(own.length===2&&own[0].a===own[1].b&&own[0].b===own[1].a&&!cache.audit.edges.get(key).bad)continue;for(const {a,b} of own){if(out.has(a)||incoming.has(b))valid=false;out.set(a,b);incoming.add(b);}}
   const loops=[];if(valid&&out.size&&out.size===incoming.size&&[...out.keys()].every(a=>incoming.has(a))){const walked=new Set();for(const start of out.keys()){if(walked.has(start))continue;const loop=[];let a=start;do{if(walked.has(a)||!out.has(a)){valid=false;break;}walked.add(a);loop.push(a);a=out.get(a);}while(a!==start);if(loop.length<3)valid=false;loops.push(cycleKey(loop));}}else valid=false;
   const emit=(members,loops)=>patches.push({plane,loops,members,area:members.reduce((s,f)=>s+f.area,0)});
   if(valid)emit(component.map(k=>fs[k]),loops);else for(const k of component)emit([fs[k]],[cycleKey(fs[k].vertexKeys)]);
  }
 }return patches;
}
// Rank-two folded domains: intersect their closed planar polygon with a solid or another plane polygon.
function foldedPolygon(s){
 const normal=cross(s.basis[0],s.basis[1]);check(normal.some(n=>n!==0n),'folded base rank below two');
 if(dot(normal,s.basis[2])!==0n)return null;
 const vs=[...new Map(corners(s).map(v=>[vkey(v),v])).values()],poly=hull(vs,vs.map((_,i)=>i),normal).map(i=>vs[i]);
 return {poly,normal};
}
function polygonPlanes(poly,normal){
 const o=poly[0].n,h=dot(normal,o),planes=[{n:normal,h},{n:mul(normal,-1n),h:-h}];
 for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],n=cross(diff(b,a),normal);planes.push({n,h:dot(n,a.n)});}
 return planes;
}
function clipClosed(poly,h){if(!poly.length)return poly;const signs=poly.map(v=>evalPlane(h,v));if(signs.every(s=>s<=0n))return poly;if(signs.every(s=>s>=0n))return poly.filter((_,i)=>signs[i]===0n);return cutPolygon(poly,h)[0];}
function foldedContact(snapshot,a,b){
 const p=prepare(snapshot,[a,b]),[s,t]=p.solids;check(s.folded,'first domain must be folded');const f=foldedPolygon(s),g=t.folded?foldedPolygon(t):null;
 if(!f||(t.folded&&!g))return {status:'uncertain-folded-basis',dimension:null,vertices:[],area:null};
 const planes=t.folded?polygonPlanes(g.poly,g.normal):solidPlanes(t);let poly=f.poly;for(const h of planes)poly=clipClosed(poly,h);
 const vs=[...new Map(poly.map(v=>[vkey(v),v])).values()];let dimension=vs.length?0:-1;if(vs.length>1){dimension=1;const d=diff(vs[1],vs[0]);if(vs.slice(2).some(v=>cross(d,diff(v,vs[0])).some(n=>n!==0n)))dimension=2;}
 const ids=dimension===2?hull(vs,vs.map((_,i)=>i),f.normal):vs.map((_,i)=>i);return {status:dimension<0?'disjoint':'contact',dimension,vertices:ids.map(i=>vs[i].n.map(n=>scaled(n,vs[i].d,p.e))),origin:p.origin,area:dimension===2?area(vs,ids,p.e):0};
}
// Rank-two layer partition, separate from the boundary of the occupied volume.
function surfaceLayer(snapshot,id,solidIds=[]){
 const p=prepare(snapshot,[id,...solidIds],128),[s,...solids]=p.solids;check(s.folded&&solids.every(b=>!b.folded),'surface layer requires one folded domain and full solids');const f=foldedPolygon(s);if(!f)return {status:'uncertain-folded-basis',fragments:[],area:null,exposedArea:null};
 const bs=exactBounds(s),neighbors=solids.filter(b=>{const t=exactBounds(b);return axes.every(k=>bs.lo[k]<=t.hi[k]&&t.lo[k]<=bs.hi[k]);}).map(b=>({...b,planes:solidPlanes(b)}));let polys=[f.poly];
 for(const h of uniquePlanes(neighbors.flatMap(b=>b.planes))){polys=polys.flatMap(poly=>cutPolygon(poly,h));check(polys.length<=4096,'surface layer fragment budget');}
 const frame={...p,origin:p.origin.map(x=>{const [n,e]=dyadic(x);return scaled(n,1n,e);})};const fragments=polys.map(poly=>{const q=sample(poly),coveredBy=neighbors.filter(b=>b.planes.every(h=>evalPlane(h,q)<=0n)).map(b=>b.id).sort();return {owner:id,coveredBy,vertexKeys:poly.map(v=>vkey(worldVertex(frame,v))),area:area(poly,poly.map((_,i)=>i),p.e)};});
 return {status:'rank-two',fragments,area:fragments.reduce((s,f)=>s+f.area,0),exposedArea:fragments.filter(f=>!f.coveredBy.length).reduce((s,f)=>s+f.area,0)};
}
// PERSISTENTIA: history in source charts, plane deltas and provenance-safe triangles.
function parseVertex(key){const v=key.split(',').map(BigInt);check(v.length===4&&v[3]>0n,'invalid vertex key');return {n:v.slice(0,3),d:v[3]};}
function chartFrame(snapshot,id){
 const p=prepare(snapshot,[id]),s=p.solids[0],normals=axes.map(i=>cross(s.basis[(i+1)%3],s.basis[(i+2)%3])),det=dot(s.basis[0],normals[0]);
 check(det!==0n,'singular source chart');const o=p.origin.map(x=>{const [n,e]=dyadic(x);return scaled(n,1n,e);});return {e:p.e,o,normals,det};
}
function sourceChart(frame,face,vertices){
 const tangents=axes.filter(i=>i!==Math.floor(face/2));
 const vs=vertices.map(v=>{const q=v.n.map((n,k)=>minus(rational(n,v.d),frame.o[k])),d=q.reduce((a,b)=>a*b.d,1n),n=q.map(x=>x.n*(d/x.d));
  const xy=tangents.map(i=>scaled(dot(frame.normals[i],n),d*frame.det,-frame.e));return homogeneous([xy[0].n*xy[1].d,xy[1].n*xy[0].d,0n],xy[0].d*xy[1].d);});
 const unique=[...new Map(vs.map(v=>[vkey(v),v])).values()];return hull(unique,unique.map((_,i)=>i),[0n,0n,1n]).map(i=>unique[i]);
}
function positiveOverlap(a,b){
 let poly=a;for(let i=0;i<b.length&&poly.length>=3;i++){const u=b[i],v=b[(i+1)%b.length],n=cross(diff(v,u),[0n,0n,1n]);poly=clipClosed(poly,{n:mul(n,u.d),h:dot(n,u.n)});}
 if(poly.length<3)return false;const u=poly[0];return poly.slice(1).some((v,i)=>poly.slice(i+2).some(w=>cross(diff(v,u),diff(w,u))[2]!==0n));
}
function persistentRecords(cache,id,frames){return cache.fragments.get(id).map((f,i)=>{
 const contour=cache.contours.get(id)[i],record={...faceRecord(f,contour),area:area(contour,contour.map((_,k)=>k),0)},charts=new Map();
 for(const [source,face] of f.provenance){if(!frames.has(source))frames.set(source,chartFrame(cache.snapshot,source));charts.set(JSON.stringify([source,face]),sourceChart(frames.get(source),face,f.vertices));}
 return {plane:planeKey(f.vertices),record,charts};
});}
function related(a,b){for(const [key,p] of a.charts){const q=b.charts.get(key);if(q&&positiveOverlap(p,q))return true;}return false;}
// Caller supplies successive immutable boundary caches from the same lineage.
function persistentBoundary(cache,previous=null,{rebuildPlanes=false}={}){
 check(!previous||cache.revision===previous.revision+1&&JSON.stringify(cache.ids)===JSON.stringify(previous.boundary.ids),'incompatible boundary revision');
 const records=new Map(previous?.records),frames=new Map(),dirty=[],before=[],after=[];let nextId=previous?.nextId??0;
 for(const id of cache.ids){if(previous&&cache.fragments.get(id)===previous.boundary.fragments.get(id)&&cache.contours.get(id)===previous.boundary.contours.get(id))continue;
  dirty.push(id);before.push(...(records.get(id)??[]));const rs=persistentRecords(cache,id,frames);records.set(id,rs);after.push(...rs);}
 if(previous&&!dirty.length&&!rebuildPlanes)return {...previous,boundary:cache,revision:cache.revision,events:[],retired:[],work:{owners:0,comparisons:0,planes:0},delta:{baseRevision:previous.revision,revision:cache.revision,removed:[],replacements:[],events:[],retired:[]}};
 const bySource=new Map();for(const a of before)for(const source of a.charts.keys()){if(!bySource.has(source))bySource.set(source,[]);bySource.get(source).push(a);}
 const parents=new Map(),children=new Map(before.map(a=>[a,[]]));let comparisons=0;
 for(const b of after){const candidates=new Set([...b.charts.keys()].flatMap(k=>bySource.get(k)??[])),ps=[];for(const a of candidates){comparisons++;if(related(a,b)){ps.push(a);children.get(a).push(b);}}parents.set(b,ps);}
 const events=[];for(const b of after){const ps=parents.get(b);if(ps.length===1&&children.get(ps[0]).length===1)b.id=ps[0].id;else{check(Number.isSafeInteger(nextId+1),'lineage ID overflow');b.id='f'+nextId++;}b.record={...b.record,lineageId:b.id};
  events.push({id:b.id,parents:ps.map(a=>a.id).sort(),kind:ps.length===0?'birth':ps.length===1&&children.get(ps[0]).length===1?'continue':ps.length===1?'split':ps.some(a=>children.get(a).length>1)?'recombine':'merge'});}
 const retired=before.filter(a=>!children.get(a).some(b=>b.id===a.id)).map(a=>a.id).sort();
 // Reuse plane groups if member references and audited shared-edge status are unchanged.
 const groups=new Map();for(const id of cache.ids)for(const r of records.get(id)){if(!groups.has(r.plane))groups.set(r.plane,[]);groups.get(r.plane).push(r.record);}
 const regions=new Map(),removed=[],replacements=[];let rebuilt=0;
 for(const [plane,rs] of groups){const old=previous?.groups.get(plane),same=old&&old.length===rs.length&&rs.every((r,i)=>r===old[i]&&r.vertexKeys.every((a,j)=>{const k=edgeKey(a,r.vertexKeys[(j+1)%r.vertexKeys.length]);return cache.audit.edges.get(k).bad===previous.boundary.audit.edges.get(k).bad;}));
  if(same){groups.set(plane,old);if(!rebuildPlanes){regions.set(plane,previous.regions.get(plane));continue;}}
  const ps=planarPatches(cache,new Map([[plane,rs]]));regions.set(plane,ps);replacements.push({plane,regions:ps});rebuilt++;
 }
 for(const plane of previous?.groups.keys()??[])if(!groups.has(plane))removed.push(plane);
 return {boundary:cache,revision:cache.revision,records,groups,regions,nextId,events,retired,work:{owners:dirty.length,comparisons,planes:rebuilt},delta:{baseRevision:previous?.revision??null,revision:cache.revision,removed,replacements,events,retired}};
}
// Triangulate convex members, not holes: each member is already an exact partition cell.
function triangulateRegion(region){
 const triangles=[];for(const member of region.members){const vs=member.vertexKeys.map(parseVertex),center=sample(vs);check(vs.length>=3,'invalid member contour');
  const emit=keys=>triangles.push({vertexKeys:keys,sourceId:member.sourceId,fragmentKey:member.fragmentKey,lineageId:member.lineageId??null,provenance:member.provenance});
  if(vs.length===3)emit(member.vertexKeys.slice());else for(let i=0;i<vs.length;i++){const j=(i+1)%vs.length;check(cross(diff(vs[i],center),diff(vs[j],center)).some(x=>x!==0n),'degenerate triangle');emit([vkey(center),member.vertexKeys[i],member.vertexKeys[j]]);}
 }return triangles;
}
const api={intersection,pair,union,pairCache,updateCache,approximate,exterior,updateExterior,materializeExterior,planarPatches,foldedContact,surfaceLayer,persistentBoundary,triangulateRegion};if(typeof module==='object'&&module.exports)module.exports=api;else root.INTERSECTIO=api;
})(typeof globalThis==='object'?globalThis:this);
