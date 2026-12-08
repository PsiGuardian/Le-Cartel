'use strict';
(function(root){
// Exact integer orthogonal witness, derived from ORIGO V.4/V.5.2's local frame.
// This is an experimental topology/stock model, not an actual mechanical solver.
const X=[1,0,0],D=[0,-1,0], neg=v=>v.map(x=>-x), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const key=p=>p.join(','), edgeKey=(a,b)=>a<b?a+'|'+b:b+'|'+a, sum=vs=>{let s=0,c=0;for(const x of vs){const y=x-c,t=s+y;c=(t-s)-y;s=t;}return s;};
const frame=new Map();
function directions(d,r,twist){const k=key(d)+'|'+key(r)+'|'+twist;let t=frame.get(k);if(!t){const h=twist?cross(d,r):X;t=[[h,D],[neg(h),D],[D,h]];frame.set(k,t);}return t;}
function ds(){return {p:new Map(),size:new Map(),count:0};}
function add(d,k){if(!d.p.has(k)){d.p.set(k,k);d.size.set(k,1);d.count++;}}
function find(d,k){let r=k;while(d.p.get(r)!==r)r=d.p.get(r);while(k!==r){const p=d.p.get(k);d.p.set(k,r);k=p;}return r;}
function join(d,a,b){add(d,a);add(d,b);a=find(d,a);b=find(d,b);if(a===b)return false;if(d.size.get(a)<d.size.get(b))[a,b]=[b,a];d.p.set(b,a);d.size.set(a,d.size.get(a)+d.size.get(b));d.count--;return true;}
const defaultParams={bias:.5,down:1/3,loss:.013,floor:1e-6,coupling:'opposed',walls:'hold',budget:150000};
function validate(p){for(const k of ['bias','down','loss'])if(!Number.isFinite(p[k])||p[k]<0||p[k]>1)throw Error('Paramètre '+k+' invalide');if(!Number.isFinite(p.floor)||p.floor<0||!['none','opposed','junction'].includes(p.coupling)||!['hold','redistribute'].includes(p.walls)||!Number.isSafeInteger(p.budget)||p.budget<10)throw Error('Seuil, couplage ou budget invalide');}
function initial({side=8,dimension=3,origins='all',energy=1,imbalance=null}={}){
 if(!Number.isSafeInteger(side)||side<2||side>40||![2,3].includes(dimension)||!['one','opposite','all'].includes(origins)||!Number.isFinite(energy)||energy<=0||(imbalance!==null&&(!Number.isFinite(imbalance)||imbalance<0||imbalance>1)))throw Error('Conditions initiales invalides');
 const corners=[];for(let i=0;i<2**dimension;i++){if(origins==='one'&&i!==0||origins==='opposite'&&i!==0&&i!==2**dimension-1)continue;const p=[(i&1)?side:0,(i&2)?side:0,(dimension===3&&(i&4))?side:0],sign=[p[0]===0?1:-1,p[1]===0?-1:1,p[2]===0?1:-1];corners.push({id:corners.length,p,sign});}
 const n=corners.length;imbalance=imbalance??1/n;const front=new Map(),vertices=new Map(),graph=ds(),sourceGraph=ds();for(const o of corners){const e=n===1?energy:o.id===0?energy*imbalance:energy*(1-imbalance)/(n-1);o.e=e;if(e>0){const k=key(o.p);front.set(o.id+'|'+k+'|seed',{o:o.id,p:o.p,d:D,r:X,e,seed:true});vertices.set(k,1<<o.id);add(graph,k);add(sourceGraph,o.id);}}
 return {side,dimension,corners,energy,front,vertices,edges:new Map(),junctions:new Map(),contacts:new Map(),graph,sourceGraph,tick:0,active:sum([...front.values()].map(v=>v.e)),lost:0,boundary:0,dormant:0,held:0,firstContact:null,firstCoupling:null,work:null};
}
function globalDir(o,d){return d.map((x,i)=>x*o.sign[i]);}
function popcount(x){let c=0;while(x){x&=x-1;c++;}return c;}
function eligible(a,b,mode){if(a.o===b.o||mode==='none')return false;const dot=a.gd[0]*b.gd[0]+a.gd[1]*b.gd[1]+a.gd[2]*b.gd[2];return mode==='opposed'?dot===-1:dot<1;}
// All pair flows are computed from the same pre-coupling stock; no ordering priority.
// q_ij <= e_i*e_j / sum(eligible neighbours of i), so total debit <= e_i.
function match(groups,mode){const n=groups.length,den=Array(n).fill(0),deb=Array(n).fill(0),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(eligible(groups[i],groups[j],mode)){den[i]+=groups[j].e;den[j]+=groups[i].e;}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(eligible(groups[i],groups[j],mode)){const a=groups[i],b=groups[j],q=Math.min(a.e*(b.e/den[i]),b.e*(a.e/den[j]));if(q>0){deb[i]+=q;deb[j]+=q;pairs.push({a:a.o,b:b.o,q});}}return {deb,pairs};}
function step(s,over={}){
 const p={...defaultParams,...over};validate(p);if(!s.front.size)return {changed:false,terminal:true};
 const next=new Map(),positions=new Map(),proposed=new Map();let lost=0,boundary=0,dormant=0,held=0,attempted=0,parents=s.front.size,newEdges=0,candidates=0,matchedPairs=0;
 function admits(v,d){const o=s.corners[v.o];return v.p.every((x,i)=>{const a=x+d[i]*o.sign[i];return a>=0&&a<=s.side&&(s.dimension!==2||i!==2||a===0);});}
 function emit(v,d,r,e){if(e<=0)return;attempted++;const o=s.corners[v.o],gd=globalDir(o,d),b=v.p.map((x,i)=>x+gd[i]);if(b.some((x,i)=>x<0||x>s.side||(s.dimension===2&&i===2&&x!==0))){boundary+=e;return;}
  const aKey=key(v.p),bKey=key(b),k=v.o+'|'+bKey+'|'+key(d)+'|'+key(r),z=edgeKey(aKey,bKey);let row=next.get(k),fresh=!row;if(row)row.e+=e;else{row={o:v.o,p:b,d,r,gd,e};next.set(k,row);let group=positions.get(bKey);if(!group)positions.set(bKey,group=[]);group.push(row);}
  let ed=proposed.get(z);if(ed){ed.mask|=1<<v.o;ed.e+=e;}else{ed={a:v.p,b,ak:aKey,bk:bKey,mask:1<<v.o,e,g:s.tick+1,rows:[]};proposed.set(z,ed);if(!s.edges.has(z))newEdges++;}if(fresh)ed.rows.push(row);
  if(s.edges.size+newEdges+next.size>p.budget)throw Error('Budget atteint : génération non validée.');
 }
 for(const v of s.front.values()){const E=v.e*(1-p.loss);lost+=v.e-E;if(v.seed){emit(v,D,X,E);continue;}const t=directions(v.d,v.r,s.dimension===3&&s.tick>=2),side=1-p.down,w=[side*p.bias,side*(1-p.bias),p.down];if(p.walls==='redistribute'){const admitted=t.map(([d],i)=>admits(v,d)?w[i]:0),z=sum(admitted);if(z===0){boundary+=E;continue;}for(let i=0;i<3;i++)emit(v,...t[i],E*admitted[i]/z);}else for(let i=0;i<3;i++)emit(v,...t[i],E*w[i]);}
 const updates=[],newContacts=[];let edgeMeetings=0;
 function capture(k,pos,rows,mode,kind){
  if(mode==='none')return;
  const by=new Map();for(const v of rows){if(v.e<=0)continue;const gk=v.o+'|'+key(v.gd);let a=by.get(gk);if(!a)by.set(gk,a={o:v.o,gd:v.gd,e:0,rows:[]});a.e+=v.e;a.rows.push(v);}
  const groups=[...by.values()].sort((a,b)=>a.o-b.o||key(a.gd).localeCompare(key(b.gd))),m=match(groups,mode);let stock=0;
  for(let i=0;i<groups.length;i++){const a=groups[i],debit=Math.min(a.e,m.deb[i]);if(debit<=0)continue;const f=(a.e-debit)/a.e;for(const v of a.rows)v.e*=f;stock+=debit;}
  if(stock>0){held+=stock;matchedPairs+=m.pairs.length;updates.push({k,p:pos,mask:m.pairs.reduce((v,m)=>v|(1<<m.a)|(1<<m.b),0),stock,pairs:m.pairs,g:s.tick+1,kind});}
 }
 // An opposed traversal of a shared unit edge occurs within the interval, before arrivals.
 // The complete admitted segment is a trace; midpoint capture is a discrete, not mechanical, event.
 for(const [z,e] of proposed){if(popcount(e.mask)<2)continue;const rows=e.rows;let opposed=false;for(let i=0;i<rows.length&&!opposed;i++)for(let j=i+1;j<rows.length;j++)if(eligible(rows[i],rows[j],'opposed')){opposed=true;break;}if(!opposed)continue;edgeMeetings++;const k='mid:'+z,pos=e.a.map((x,i)=>(x+e.b[i])/2);if(!s.contacts.has(k))newContacts.push({k,p:pos,mask:e.mask,simultaneous:true,g:s.tick+1,kind:'edge'});if(p.coupling!=='none')capture(k,pos,rows,'opposed','edge');}
 for(const [k,rows] of positions){let mask=0;for(const v of rows)mask|=1<<v.o;const oldMask=s.vertices.get(k)||0,allMask=mask|oldMask;
  if(popcount(allMask)>1&&!s.contacts.has(k))newContacts.push({k,p:rows[0].p,mask:allMask,simultaneous:popcount(mask)>1,g:s.tick+1,kind:'vertex'});
  let activeMask=0;for(const v of rows)if(v.e>0)activeMask|=1<<v.o;
  if(popcount(activeMask)>1){candidates++;capture(k,rows[0].p,rows,p.coupling,'vertex');}
  const E=sum(rows.map(v=>v.e));if(E<p.floor){for(const v of rows){dormant+=v.e;v.e=0;}}
 }
 for(const [k,v] of next)if(v.e<=0)next.delete(k);
 const active=sum([...next.values()].map(v=>v.e));
 // Commit only after all computations and budget validation. Historical geometry is never re-audited.
 for(const [k,e] of proposed){const {rows,...trace}=e;const old=s.edges.get(k);if(old){old.mask|=e.mask;old.e=Math.max(old.e,e.e);}else{s.edges.set(k,trace);join(s.graph,e.ak,e.bk);}s.vertices.set(e.ak,(s.vertices.get(e.ak)||0)|e.mask);s.vertices.set(e.bk,(s.vertices.get(e.bk)||0)|e.mask);}
 for(const c of newContacts){s.contacts.set(c.k,c);if(!s.firstContact)s.firstContact=c;}
 for(const u of updates){let j=s.junctions.get(u.k);if(!j){j={p:u.p,mask:0,e:0,g:u.g,count:0,kind:u.kind};s.junctions.set(u.k,j);}j.mask|=u.mask;j.e+=u.stock;j.count++;for(const m of u.pairs)join(s.sourceGraph,m.a,m.b);if(!s.firstCoupling)s.firstCoupling={p:u.p,g:u.g,e:u.stock,kind:u.kind};}
 s.front=next;s.tick++;s.active=active;s.lost+=lost;s.boundary+=boundary;s.dormant+=dormant;s.held+=held;s.work={parents,attempted,newEdges,simultaneousPositions:candidates,edgeMeetings,matchedPairs,historicalGeometryRecomputed:0};return {changed:true,terminal:next.size===0};
}
function observe(s){const total=s.active+s.lost+s.boundary+s.dormant+s.held;return {generation:s.tick,active:s.active,lost:s.lost,boundary:s.boundary,dormant:s.dormant,held:s.held,total,error:total-s.energy,edges:s.edges.size,front:s.front.size,vertices:s.vertices.size,contacts:s.contacts.size,junctions:s.junctions.size,components:s.graph.count,cycles:s.edges.size-s.vertices.size+s.graph.count,sourceComponents:s.sourceGraph.count,firstContact:s.firstContact,firstCoupling:s.firstCoupling,terminal:s.front.size===0,work:s.work};}
const api={initial,step,observe,match,defaultParams};if(typeof module==='object'&&module.exports)module.exports=api;else root.Constitutio=api;
})(globalThis);
