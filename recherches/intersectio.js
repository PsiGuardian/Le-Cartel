/* INTERSECTIO — exact dyadic half-space intersection of realized domains. */
(function(root){
'use strict';
const C=typeof module==='object'&&module.exports?require('./confluentia.js'):root.CONFLUENTIA;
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
function prepare(snapshot,ids){
 check(Array.isArray(ids)&&ids.length>=1&&ids.length<=4&&new Set(ids).size===ids.length,'one to four distinct domains');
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
const api={intersection,pair,union,pairCache,updateCache,approximate};if(typeof module==='object'&&module.exports)module.exports=api;else root.INTERSECTIO=api;
})(typeof globalThis==='object'?globalThis:this);
