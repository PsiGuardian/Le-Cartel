'use strict';
(function(root){
const X=[1,0,0],D=[0,-1,0], neg=v=>v.map(x=>-x), add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), key=v=>(Math.round(v[0]*1e8)/1e8)+','+(Math.round(v[1]*1e8)/1e8)+','+(Math.round(v[2]*1e8)/1e8), sk=(p,d,r)=>[key(p),key(d),key(r)].join('|'), pair=(a,b)=>a<b?a+'|'+b:b+'|'+a, ek=(a,b)=>pair(key(a),key(b));
const norm=v=>Math.hypot(...v),unit=v=>{const n=norm(v);if(n<1e-12)throw Error('Repère dégénéré');return v.map(x=>x/n);},scale=(v,k)=>v.map(x=>x*k);
function angleFor(p,w){return Math.max(5,Math.min(175,(p.angle??90)+(p.coupling??0)*(3*w-1)));}
function lateral(d,angle){if(angle===90)return d.slice();const a=angle*Math.PI/180;return unit(add(scale(d,Math.sin(a)),scale(D,Math.cos(a))));}
function initial(){return {tick:0,time:0,initial:1,held:0,lost:0,dormant:0,front:new Map(),edges:new Map([[ek([-1,0,0],[1,0,0]),{a:[-1,0,0],b:[1,0,0],g:0,e:1}]]),settings:[]};}
function sum(items,fn){let s=0,c=0;for(const item of items){const y=fn(item)-c,t=s+y;c=(t-s)-y;s=t;}return s;}
function valid(p){if(!Number.isFinite(p.angle??90)||(p.angle??90)<5||(p.angle??90)>175||!Number.isFinite(p.coupling??0)||Math.abs(p.coupling??0)>90)throw Error('Angle ou couplage invalide');for(const k of ['opening','bias','down','loss'])if(!Number.isFinite(p[k])||p[k]<0||p[k]>1)throw Error('Paramètre invalide : '+k);if(!Number.isFinite(p.floor)||p.floor<0||!Number.isFinite(p.interval)||p.interval<=0||!Number.isSafeInteger(p.budget)||p.budget<10)throw Error('Seuil, intervalle ou budget invalide');}
// All derived caches are private, never serialized. State is mutated only by advance.
const caches=new WeakMap();
function newCache(){return {lo:[Infinity,Infinity,Infinity],hi:[-Infinity,-Infinity,-Infinity],length:0,rank:0,u:null,n:null,missing:[0,0],waiting:[new Map(),new Map()],maxE:0,revision:0,visualRevision:0,records:[],delta:null,observed:null,templates:new Map(),signature:null,work:null,transitions:new Map(),profile:null};}
function addGeometry(c,k,e,all){
 for(let i=0;i<3;i++){c.lo[i]=Math.min(c.lo[i],e.a[i],e.b[i]);c.hi[i]=Math.max(c.hi[i],e.a[i],e.b[i]);}
 const d=e.b.map((x,i)=>x-e.a[i]);c.length+=norm(d);
 if(c.rank===0){c.u=d;c.rank=1;}else if(c.rank===1){const q=cross(c.u,d);if(norm(q)>1e-8*norm(c.u)*norm(d)){c.n=q;c.rank=2;}}else if(c.rank===2&&Math.abs(dot(c.n,d))>1e-8*norm(c.n)*norm(d))c.rank=3;
 for(let j=0;j<2;j++){const w=c.waiting[j],n=w.get(k)||0;c.missing[j]-=n;w.delete(k);const axis=j*2,a=e.a.slice(),b=e.b.slice();a[axis]*=-1;b[axis]*=-1;const reflected=ek(a,b);if(!all.has(reflected)){c.missing[j]++;w.set(reflected,(w.get(reflected)||0)+1);}}
 c.maxE=Math.max(c.maxE,e.e);c.records.push(e);c.revision++;
}
function cache(s){let c=caches.get(s);if(!c){c=newCache();for(const [k,e] of s.edges)addGeometry(c,k,e,s.edges);caches.set(s,c);}return c;}
function geometry(s){const c=cache(s),size=c.hi.map((v,i)=>v-c.lo[i]),volume=size.reduce((a,b)=>a*b,1);return {lo:c.lo.slice(),hi:c.hi.slice(),size,length:c.length,volume,density:volume>1e-7?c.length/volume:null,maxE:c.maxE,revision:c.revision,visualRevision:c.visualRevision,rank:c.rank};}
function work(s){const w=cache(s).work;return w&&{...w};}
// Read-only views for render and observation; records retain their insertion order.
function records(s){return cache(s).records;}
function delta(s){return cache(s).delta;}
function advance(s,p){valid(p);const c=cache(s),g=s.tick+1, f=new Map(),edges=new Map();let hits=0,misses=0,transitionHits=0,transitionMisses=0;const twist=Boolean(p.twist&&g>=3),ap=angleFor(p,(1-p.down)*p.bias),am=angleFor(p,(1-p.down)*(1-p.bias)),signature=[twist,ap,am].join('|');if(c.signature!==signature){c.templates.clear();c.signature=signature;}let held=s.held,lost=s.lost,dormant=s.dormant;
function accumulate(a,b,d,r,k,z,e){if(e<=0)return;const old=f.get(k);if(old)old.e+=e;else f.set(k,{p:b,d,r,e});const oldE=edges.get(z);if(oldE)oldE.e+=e;else edges.set(z,{a,b,g,e});}
function emit(a,d,r,e,ak=key(a),frameKey=key(d)+'|'+key(r)){if(e<=0)return;const b=add(a,d),bk=key(b);accumulate(a,b,d,r,bk+'|'+frameKey,pair(ak,bk),e);}
// Axis directions have a finite set of exact endpoint geometries per lattice position.
function axisIndex(d){if(d[1]===-1&&d[0]===0&&d[2]===0)return 4;if(d[1]!==0)return -1;if(d[2]===0&&Math.abs(d[0])===1)return d[0]>0?0:1;if(d[0]===0&&Math.abs(d[2])===1)return d[2]>0?2:3;return -1;}
function latticeEmit(a,d,r,e,ak,frameKey,slots,i){if(e<=0)return;if(i<0){emit(a,d,r,e,ak,frameKey);return;}let t=slots[i];if(t)transitionHits++;else{transitionMisses++;const b=add(a,d),bk=key(b);slots[i]=t={b,bk,z:pair(ak,bk)};}accumulate(a,t.b,d,r,t.bk+'|'+frameKey,t.z,e);}
if(g===1){const available=1-p.loss;lost+=p.loss;held=available*(1-p.opening);emit([0,0,0],D,X,available*p.opening);}
else for(const [vk,v] of s.front){const E=v.e*(1-p.loss);lost+=v.e-E;const tk=twist?v.d.join(',')+'|'+v.r.join(','):'flat';let t=c.templates.get(tk);if(t){hits++;}else{misses++;const d=twist?unit(cross(v.d,v.r)):X;if(Math.abs(dot(d,D))>1e-9)throw Error('Repère non admissible');const plus=lateral(d,ap),minus=lateral(neg(d),am),dk=key(D);t=[plus,minus,d,key(plus)+'|'+dk,key(minus)+'|'+dk,dk+'|'+key(d)];if(c.templates.size<256)c.templates.set(tk,t);}const side=E*(1-p.down);const ak=vk.slice(0,vk.indexOf('|'));
// Exact positions only: integer coordinates below 1e6 have injective historical keys.
let slots=null;if(ap===90&&am===90&&Number.isSafeInteger(v.p[0])&&Number.isSafeInteger(v.p[1])&&Number.isSafeInteger(v.p[2])&&Math.max(Math.abs(v.p[0]),Math.abs(v.p[1]),Math.abs(v.p[2]))<1e6){slots=c.transitions.get(ak);if(!slots&&c.transitions.size<8192){slots=[];c.transitions.set(ak,slots);}}
if(slots){latticeEmit(v.p,t[0],D,side*p.bias,ak,t[3],slots,axisIndex(t[0]));latticeEmit(v.p,t[1],D,side*(1-p.bias),ak,t[4],slots,axisIndex(t[1]));latticeEmit(v.p,D,t[2],E*p.down,ak,t[5],slots,4);}else{emit(v.p,t[0],D,side*p.bias,ak,t[3]);emit(v.p,t[1],D,side*(1-p.bias),ak,t[4]);emit(v.p,D,t[2],E*p.down,ak,t[5]);}if(f.size+edges.size>p.budget)throw Error('Budget mémoire atteint — aucune génération partielle appliquée.');}
if(p.floor>0){const stocks=new Map();for(const [id,v] of f){const k=id.slice(0,id.indexOf('|'));stocks.set(k,(stocks.get(k)||0)+v.e);}for(const [k,v] of f)if(stocks.get(k.slice(0,k.indexOf('|')))<p.floor*(1-1e-12)){dormant+=v.e;f.delete(k);}}
let total=s.edges.size;for(const k of edges.keys())if(!s.edges.has(k))total++;
if(total+f.size>p.budget)throw Error('Budget mémoire atteint — aucune génération partielle appliquée.');
// Commit only after full generation and budget validation.
const start=c.records.length,dirty=[];let added=0,changed=0;for(const [k,v] of edges){const old=s.edges.get(k);if(old){if(v.e>old.e){old.e=v.e;c.maxE=Math.max(c.maxE,v.e);changed++;dirty.push(old);}}else{s.edges.set(k,v);addGeometry(c,k,v,s.edges);added++;}}
if(g===1){const original=s.edges.get(ek([-1,0,0],[1,0,0]));original.e=held;dirty.push(original);c.maxE=held;for(const v of edges.values())c.maxE=Math.max(c.maxE,v.e);}
if(added||dirty.length){c.visualRevision++;c.delta={start,dirty,revision:c.visualRevision};}
c.work={front:s.front.size,added,changed,templatesComputed:misses,templatesReused:hits,historicalGeometryRecomputed:0,transitionHits,transitionMisses,transitionEntries:c.transitions.size};if(g===1||s.front.size)c.observed=null;
s.tick=g;s.time+=p.interval;s.held=held;s.lost=lost;s.dormant=dormant;s.front=f;
const config=JSON.stringify(p);if(s.settings.at(-1)?.config!==config)s.settings.push({generation:g,config});return s;
}
function observe(s){const c=cache(s);if(c.observed)return {...c.observed};const active=s.tick===0?1:sum(s.front.values(),v=>v.e),total=active+s.held+s.lost+s.dormant;let m=new Map();if(active&&s.front.size){for(const [id,v] of s.front){const k=id.slice(0,id.indexOf('|'));m.set(k,(m.get(k)||0)+v.e);}}
const mirror=axis=>{if(!m.size)return null;let delta=0;for(const [k,e] of m){const q=k.split(',').map(Number);q[axis]*=-1;const r=key(q);delta+=Math.abs(e-(m.get(r)||0));if(!m.has(r))delta+=e;}return Math.min(1,delta/(2*active));};
c.observed={active,total,error:total-1,rank:c.rank,mirrorX:mirror(0),mirrorZ:mirror(2),shapeX:c.missing[0]/s.edges.size,shapeZ:c.missing[1]/s.edges.size,front:s.tick===0?1:s.front.size,edges:s.edges.size};return {...c.observed};}
function profile(s){const c=cache(s);let p=c.profile;if(!p)c.profile=p={offset:0,bins:new Map(),revision:-1,result:null};if(p.revision===c.revision)return p.result;
 const start=p.offset;for(;p.offset<c.records.length;p.offset++){const e=c.records[p.offset],y=Math.floor((e.a[1]+e.b[1])/2);let b=p.bins.get(y);if(!b)p.bins.set(y,b={y,count:0,loX:Infinity,hiX:-Infinity,loZ:Infinity,hiZ:-Infinity});b.count++;b.loX=Math.min(b.loX,e.a[0],e.b[0]);b.hiX=Math.max(b.hiX,e.a[0],e.b[0]);b.loZ=Math.min(b.loZ,e.a[2],e.b[2]);b.hiZ=Math.max(b.hiZ,e.a[2],e.b[2]);}
 const g=geometry(s),horizontal=Math.max(g.size[0],g.size[2]);p.result={revision:c.revision,processed:p.offset-start,total:p.offset,elongation:horizontal?g.size[1]/horizontal:null,planarity:g.size[0]?g.size[2]/g.size[0]:null,bands:[...p.bins.values()].sort((a,b)=>b.y-a.y).map(b=>({...b,width:b.hiX-b.loX,depth:b.hiZ-b.loZ}))};p.revision=c.revision;return p.result;}
// Snapshot symmetry audit only. An exact realized-state match does not certify future equivariance.
function orbits(s){const exact=(v)=>v.join(','),transform=(v,x,z)=>[x*v[0],v[1],z*v[2]],id=(v,x,z)=>[exact(transform(v.p,x,z)),exact(transform(v.d,x,z)),exact(transform(v.r,x,z)),v.e].join('|'),all=new Set(),groups=new Set();for(const v of s.front.values())all.add(id(v,1,1));let complete=0;for(const v of s.front.values()){const ids=[id(v,1,1),id(v,-1,1),id(v,1,-1),id(v,-1,-1)],present=ids.filter(k=>all.has(k));groups.add(present.sort()[0]);if(present.length===4)complete++;}return {states:all.size,classes:groups.size,complete,certified:false};}
function pack(s){return {...s,front:[...s.front],edges:[...s.edges]};}
function unpack(s){const front=new Map(s.front),edges=new Map(s.edges);for(const [k,v] of front)if(k!==sk(v.p,v.d,v.r))throw Error('Clé de front incohérente');for(const [k,v] of edges)if(k!==ek(v.a,v.b))throw Error('Clé d’arête incohérente');return {...s,front,edges};}
// Reversible dictionary encoding of realized triples; no additional quantization.
function packCompact(s){const vectors=[],ids=new Map(),intern=v=>{const k=v.join(',');let id=ids.get(k);if(id===undefined){id=vectors.length;vectors.push(v.slice());ids.set(k,id);}return id;};return {...s,front:[...s.front.values()].map(v=>[intern(v.p),intern(v.d),intern(v.r),v.e]),edges:[...s.edges.values()].map(e=>[intern(e.a),intern(e.b),e.g,e.e]),vectors};}
function unpackCompact(s){if(!Array.isArray(s.vectors)||!Array.isArray(s.front)||!Array.isArray(s.edges)||s.vectors.some(v=>!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)))throw Error('Dictionnaire de coordonnées invalide');const get=i=>{if(!Number.isSafeInteger(i)||i<0||i>=s.vectors.length)throw Error('Indice de vecteur invalide');return s.vectors[i].slice();};const {vectors,...meta}=s;const front=s.front.map(row=>{if(!Array.isArray(row)||row.length!==4||!Number.isFinite(row[3])||row[3]<0)throw Error('Front compact invalide');const [pi,di,ri,e]=row,p=get(pi),d=get(di),r=get(ri);return [sk(p,d,r),{p,d,r,e}];}),edges=s.edges.map(row=>{if(!Array.isArray(row)||row.length!==4||!Number.isSafeInteger(row[2])||row[2]<0||!Number.isFinite(row[3])||row[3]<0)throw Error('Arête compacte invalide');const [ai,bi,g,e]=row,a=get(ai),b=get(bi);return [ek(a,b),{a,b,g,e}];});if(new Set(front.map(v=>v[0])).size!==front.length||new Set(edges.map(v=>v[0])).size!==edges.length)throw Error('Clé compacte dupliquée');return unpack({...meta,front,edges});}
const api={initial,advance,observe,pack,unpack,angleFor,geometry,work,records,delta,profile,orbits,packCompact,unpackCompact};if(typeof module==='object'&&module.exports)module.exports=api;else root.Origo=api;
})(globalThis);
