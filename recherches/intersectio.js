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
function prepare(snapshot,ids,limit=4){
 check(Array.isArray(ids)&&ids.length>=1&&ids.length<=limit&&new Set(ids).size===ids.length,'invalid domain count or duplicate IDs');
 const ds=ids.map(id=>{const d=snapshot.domains.get(id),o=snapshot.origins.get(id);check(d&&o&&d.basis.length===3&&[o,...d.basis].every(v=>v.length===3&&v.every(Number.isFinite)),'invalid realized domain');return {id,d,o};});
 // Rebased exact integers, not rounded floating subtraction.
 const entries=ds.flatMap(({d,o})=>[o,...d.basis].flat().map(dyadic)),e=Math.min(...entries.filter(([n])=>n!==0n).map(([,e])=>e),0);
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
function exteriorContext(snapshot,ids){
 const p=prepare(snapshot,ids,32);check(p.solids.every(s=>!s.folded),'exterior boundary requires nonfolded solids');
 const solids=p.solids.map(s=>({...s,planes:solidPlanes(s),bounds:exactBounds(s)})),byId=new Map(solids.map(s=>[s.id,s]));
 const index=H.buildBoundsIndex(solids.map(s=>({id:s.id,...s.bounds}))),neighbors=new Map();let visited=0;
 for(const s of solids){const q=H.queryBounds(index,s.bounds);visited+=q.visited;neighbors.set(s.id,q.ids.filter(id=>id!==s.id).map(id=>byId.get(id)));}
 const origin=p.origin.map(x=>{const [n,e]=dyadic(x);return scaled(n,1n,e);});
 return {...p,solids,neighbors,origin,visited};
}
function worldVertex(p,v){const q=v.n.map((n,k)=>plus(scaled(n,v.d,p.e),p.origin[k])),d=q.reduce((a,b)=>a*b.d,1n);return homogeneous(q.map(x=>x.n*(d/x.d)),d);}
function exposed(poly,h,owner,neighbors){
 const q=sample(poly);for(const b of neighbors){const signs=b.planes.map(p=>evalPlane(p,q));if(signs.some(s=>s>0n))continue;
  const active=b.planes.filter((_,i)=>signs[i]===0n);if(!active.length)return false;
  for(const p of active){check(cross(p.n,h.n).every(x=>x===0n),'unpartitioned face');if(dot(p.n,h.n)<0n||b.id<owner)return false;}
 }return true;
}
function ownerFragments(p,s){
 const neighbors=p.neighbors.get(s.id),planes=uniquePlanes(neighbors.flatMap(b=>b.planes)),vs=corners(s),result=[];
 for(let i=0;i<s.planes.length;i++){const h=s.planes[i],ids=vs.map((v,j)=>evalPlane(h,v)===0n?j:-1).filter(j=>j>=0);let fragments=[hull(vs,ids,h.n).map(j=>vs[j])];
  for(const plane of planes){fragments=fragments.flatMap(poly=>cutPolygon(poly,plane));check(fragments.length<=4096,'face fragment budget');}
  for(const poly of fragments)if(exposed(poly,h,s.id,neighbors))result.push({owner:s.id,face:i,vertices:poly.map(v=>worldVertex(p,v))});
 }return result;
}
function stitch(parts){
 const vertices=[],ids=new Map(),faces=[];for(const f of parts){const indices=f.vertices.map(v=>{const k=vkey(v);if(!ids.has(k)){ids.set(k,vertices.length);vertices.push(v);}return ids.get(k);});faces.push({owner:f.owner,face:f.face,indices});}
 const edgeCount=faces.reduce((s,f)=>s+f.indices.length,0);check(edgeCount*vertices.length<=5000000,'boundary stitching budget');
 // Split every edge at all exact vertices lying on it (including T junctions).
 for(const f of faces){const out=[];for(let i=0;i<f.indices.length;i++){
  const a=f.indices[i],b=f.indices[(i+1)%f.indices.length],u=vertices[a],v=vertices[b],d=diff(v,u),k=axes.find(k=>d[k]!==0n);check(k!==undefined,'zero length edge');const order=cmp(u,v,k),mid=[];
  for(let j=0;j<vertices.length;j++){const w=vertices[j];if(cmp(u,w,k)!==order||cmp(w,v,k)!==order)continue;if(cross(d,diff(w,u)).every(x=>x===0n))mid.push(j);}
  mid.sort((i,j)=>-order*cmp(vertices[i],vertices[j],k));out.push(a,...mid);
 }f.indices=out;}
 const edges=new Map(),links=vertices.map(()=>[]);let six=rational(0n),surface=0;for(const f of faces){const ix=f.indices,a=vertices[ix[0]];surface+=area(vertices,ix,0);
  for(let i=1;i+1<ix.length;i++){const b=vertices[ix[i]],c=vertices[ix[i+1]];six=plus(six,rational(dot(a.n,cross(b.n,c.n)),a.d*b.d*c.d));}
  for(let i=0;i<ix.length;i++){const a=ix[i],b=ix[(i+1)%ix.length];links[a].push([ix[(i+ix.length-1)%ix.length],b]);const key=a<b?a+','+b:b+','+a,r=edges.get(key)??{count:0,balance:0};r.count++;r.balance+=a<b?1:-1;edges.set(key,r);}
 }
 const unbalanced=[...edges.values()].filter(e=>e.balance!==0).length,nonManifold=[...edges.values()].filter(e=>e.count!==2).length;check(unbalanced===0&&six.n>=0n,'unbalanced oriented boundary');
 let nonManifoldVertices=0;for(const link of links){const adj=new Map();for(const [a,b] of link){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);}const seen=new Set(),todo=[adj.keys().next().value];while(todo.length){const v=todo.pop();if(seen.has(v))continue;seen.add(v);todo.push(...adj.get(v));}if(seen.size!==adj.size||[...adj.values()].some(a=>a.length!==2))nonManifoldVertices++;}
 const exactVolume=rational(six.n,6n*six.d);return {vertices:vertices.map(v=>v.n.map(n=>rational(n,v.d))),faces,exactVolume,volume:approximate(exactVolume),area:surface,topology:{vertices:vertices.length,edges:edges.size,faces:faces.length,euler:vertices.length-edges.size+faces.length,unbalanced,nonManifold,nonManifoldVertices}};
}
const neighborIds=p=>new Map([...p.neighbors].map(([id,bs])=>[id,bs.map(b=>b.id)]));
function exterior(snapshot,ids=[...snapshot.domains.keys()]){
 const p=exteriorContext(snapshot,ids),fragments=new Map(p.solids.map(s=>[s.id,ownerFragments(p,s)]));return {snapshot,ids:ids.slice(),fragments,mesh:stitch([...fragments.values()].flat()),recomputed:ids.length,neighbors:neighborIds(p),visited:p.visited,candidatePairs:[...p.neighbors.values()].reduce((s,a)=>s+a.length,0)/2};
}
function updateExterior(cache,next){
 const changed=new Set(C.changed(cache.snapshot,next)),p=exteriorContext(next,cache.ids),dirty=new Set(changed);
 for(const id of changed)for(const b of [...(p.neighbors.get(id)??[]).map(b=>b.id),...(cache.neighbors.get(id)??[])])dirty.add(b);
 const fragments=new Map(cache.fragments);let recomputed=0;for(const s of p.solids)if(dirty.has(s.id)){fragments.set(s.id,ownerFragments(p,s));recomputed++;}
 return {snapshot:next,ids:cache.ids.slice(),fragments,mesh:stitch([...fragments.values()].flat()),recomputed,neighbors:neighborIds(p),visited:p.visited,candidatePairs:[...p.neighbors.values()].reduce((s,a)=>s+a.length,0)/2};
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
const api={intersection,pair,union,pairCache,updateCache,approximate,exterior,updateExterior,foldedContact};if(typeof module==='object'&&module.exports)module.exports=api;else root.INTERSECTIO=api;
})(typeof globalThis==='object'?globalThis:this);
