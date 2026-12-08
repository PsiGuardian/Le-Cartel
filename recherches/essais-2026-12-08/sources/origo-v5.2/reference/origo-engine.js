'use strict';
(function(root){
const X=[1,0,0],D=[0,-1,0], neg=v=>v.map(x=>-x), add=(a,b)=>a.map((v,i)=>v+b[i]), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), key=v=>v.map(x=>Math.round(x*1e8)/1e8).join(','), sk=(p,d,r)=>[key(p),key(d),key(r)].join('|'), ek=(a,b)=>[key(a),key(b)].sort().join('|');
const norm=v=>Math.hypot(...v),unit=v=>{const n=norm(v);if(n<1e-12)throw Error('Repère dégénéré');return v.map(x=>x/n);},scale=(v,k)=>v.map(x=>x*k);
function angleFor(p,w){return Math.max(5,Math.min(175,(p.angle??90)+(p.coupling??0)*(3*w-1)));}
function lateral(d,angle){if(angle===90)return d.slice();const a=angle*Math.PI/180;return unit(add(scale(d,Math.sin(a)),scale(D,Math.cos(a))));}
function initial(){return {tick:0,time:0,initial:1,held:0,lost:0,dormant:0,front:new Map(),edges:new Map([[ek([-1,0,0],[1,0,0]),{a:[-1,0,0],b:[1,0,0],g:0,e:1}]]),settings:[]};}
function sum(items,fn){let s=0,c=0;for(const item of items){const y=fn(item)-c,t=s+y;c=(t-s)-y;s=t;}return s;}
function valid(p){if(!Number.isFinite(p.angle??90)||(p.angle??90)<5||(p.angle??90)>175||!Number.isFinite(p.coupling??0)||Math.abs(p.coupling??0)>90)throw Error('Angle ou couplage invalide');for(const k of ['opening','bias','down','loss'])if(!Number.isFinite(p[k])||p[k]<0||p[k]>1)throw Error('Paramètre invalide : '+k);if(!Number.isFinite(p.floor)||p.floor<0||!Number.isFinite(p.interval)||p.interval<=0||!Number.isSafeInteger(p.budget)||p.budget<10)throw Error('Seuil, intervalle ou budget invalide');}
function advance(s,p){valid(p);const g=s.tick+1, f=new Map(),edges=new Map();let held=s.held,lost=s.lost,dormant=s.dormant;
function emit(a,d,r,e){if(e<=0)return;const b=add(a,d),k=sk(b,d,r),old=f.get(k);if(old)old.e+=e;else f.set(k,{p:b,d,r,e});const z=ek(a,b),oldE=edges.get(z);if(oldE)oldE.e+=e;else edges.set(z,{a,b,g,e});}
if(g===1){const available=1-p.loss;lost+=p.loss;held=available*(1-p.opening);emit([0,0,0],D,X,available*p.opening);}
else for(const v of s.front.values()){const E=v.e*(1-p.loss);lost+=v.e-E;const d=p.twist&&g>=3?unit(cross(v.d,v.r)):X;if(Math.abs(dot(d,D))>1e-9)throw Error('Repère non admissible');const side=E*(1-p.down),wp=(1-p.down)*p.bias,wm=(1-p.down)*(1-p.bias);emit(v.p,lateral(d,angleFor(p,wp)),D,side*p.bias);emit(v.p,lateral(neg(d),angleFor(p,wm)),D,side*(1-p.bias));emit(v.p,D,d,E*p.down);if(f.size+edges.size>p.budget)throw Error('Budget mémoire atteint — aucune génération partielle appliquée.');}
if(p.floor>0){const stocks=new Map();for(const v of f.values()){const k=key(v.p);stocks.set(k,(stocks.get(k)||0)+v.e);}for(const [k,v] of f)if(stocks.get(key(v.p))<p.floor*(1-1e-12)){dormant+=v.e;f.delete(k);}}
let total=s.edges.size;for(const k of edges.keys())if(!s.edges.has(k))total++;
if(total+f.size>p.budget)throw Error('Budget mémoire atteint — aucune génération partielle appliquée.');
// Commit only after full generation and budget validation.
for(const [k,v] of edges){const old=s.edges.get(k);if(old)old.e=Math.max(old.e,v.e);else s.edges.set(k,v);}
if(g===1)s.edges.get(ek([-1,0,0],[1,0,0])).e=held;
s.tick=g;s.time+=p.interval;s.held=held;s.lost=lost;s.dormant=dormant;s.front=f;
const config=JSON.stringify(p);if(s.settings.at(-1)?.config!==config)s.settings.push({generation:g,config});return s;
}
function observe(s){const active=s.tick===0?1:sum(s.front.values(),v=>v.e),total=active+s.held+s.lost+s.dormant;let u=null,n=null,rank=0;for(const v of s.edges.values()){const d=v.b.map((x,i)=>x-v.a[i]);if(!u){u=d;rank=1;}else if(!n){const q=cross(u,d);if(norm(q)>1e-8*norm(u)*norm(d)){n=q;rank=2;}}else if(Math.abs(dot(n,d))>1e-8*norm(n)*norm(d)){rank=3;break;}}
const mirror=axis=>{if(!active||!s.front.size)return null;const m=new Map();for(const v of s.front.values()){const k=key(v.p);m.set(k,(m.get(k)||0)+v.e);}let delta=0;for(const [k,e] of m){const q=k.split(',').map(Number);q[axis]*=-1;delta+=Math.abs(e-(m.get(key(q))||0));if(!m.has(key(q)))delta+=e;}return Math.min(1,delta/(2*active));};
const shape=axis=>{let missing=0;for(const e of s.edges.values()){const a=e.a.slice(),b=e.b.slice();a[axis]*=-1;b[axis]*=-1;if(!s.edges.has(ek(a,b)))missing++;}return missing/s.edges.size;};
return {active,total,error:total-1,rank,mirrorX:mirror(0),mirrorZ:mirror(2),shapeX:shape(0),shapeZ:shape(2),front:s.tick===0?1:s.front.size,edges:s.edges.size};}
function pack(s){return {...s,front:[...s.front],edges:[...s.edges]};}
function unpack(s){return {...s,front:new Map(s.front),edges:new Map(s.edges)};}
const api={initial,advance,observe,pack,unpack,angleFor};if(typeof module==='object'&&module.exports)module.exports=api;else root.Origo=api;
})(globalThis);
