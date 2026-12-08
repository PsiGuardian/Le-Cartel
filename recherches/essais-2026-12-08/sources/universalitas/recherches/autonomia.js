'use strict';
(function(root){
// GENERATIO: extension of INTERIORA with an evolving generator and local network. Geometry is a trace,
// energy belongs exclusively to active generators/rays and explicit reserves.
const EPS=1e-9, CONTACT=1e-8;
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),unit=a=>{const n=norm(a);return n>EPS?mul(a,1/n):null;},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const defaults={bias:.5,third:1/3,emit:.65,loss:.013,floor:1e-5,coupling:true,budget:80000,armShare:.20,armBranch:.25,flow:.18,cycleEmit:.15,stride:1,confined:true};
function validate(p){if(typeof p.confined!=='boolean')throw Error('Domaine invalide');for(const k of ['bias','third','emit','loss','armShare','armBranch','flow','cycleEmit'])if(!Number.isFinite(p[k])||p[k]<0||p[k]>1)throw Error('Paramètre invalide : '+k);if(!Number.isFinite(p.stride)||p.stride<.125||p.stride>2)throw Error('Pas géométrique invalide');if(!Number.isFinite(p.floor)||p.floor<0||!Number.isSafeInteger(p.budget)||p.budget<10||typeof p.coupling!=='boolean')throw Error('Seuil, couplage ou budget invalide');}
function weights(arms,bias,third){return arms.length===3?[(1-third)*bias,(1-third)*(1-bias),third]:[bias,1-bias];}
function direction(arms,bias=.5,third=1/3){return weighted(arms,weights(arms,bias,third));}
function weighted(arms,w){return unit(arms.reduce((a,v,i)=>add(a,mul(v,w[i])),[0,0,0]));}
function validCone(a){return a.length===2?norm(cross(a[0],a[1]))>EPS:Math.abs(dot(a[0],cross(a[1],a[2])))>EPS;}
function children(arms,d){if(arms.some(a=>norm(sub(a,d))<=EPS))return [];return arms.map((_,i)=>arms.map((a,j)=>i===j?d:a)).filter(validCone);}
// Clip a ray of unit speed to the closed domain. No attraction or reflection.
function reach(p,d,side,dim,limit=1){if(side===Infinity)return limit;let t=limit;for(let i=0;i<dim;i++){if(d[i]>EPS)t=Math.min(t,(side-p[i])/d[i]);else if(d[i]<-EPS)t=Math.min(t,-p[i]/d[i]);}return Math.max(0,Math.min(limit,t));}
function position(p,d,t,side){return add(p,mul(d,t)).map(x=>Math.abs(x)<EPS?0:Math.abs(x-side)<EPS?side:x);}
function initial({shape='cube',origins='all',side=8,opening=90,energy=1,imbalance=null}={}){
 if(!['angle','square','cube'].includes(shape)||!['one','opposite','all'].includes(origins)||!Number.isFinite(side)||side<2||side>40||!Number.isFinite(opening)||opening<=0||opening>=180||!Number.isFinite(energy)||energy<=0||imbalance!==null&&(!Number.isFinite(imbalance)||imbalance<0||imbalance>1))throw Error('Origine invalide');
 const dim=shape==='cube'?3:2,corners=[],frame=[];
 if(shape==='angle'){const p=[0,side/2,0],h=opening*Math.PI/360,arms=[[Math.cos(h),Math.sin(h),0],[Math.cos(h),-Math.sin(h),0]];corners.push({p,arms});for(const d of arms){const t=Math.min(side/Math.max(EPS,d[0]),side/2/Math.max(EPS,Math.abs(d[1])));frame.push({a:p,b:position(p,d,t,side)});}}
 else{for(let i=0;i<2**dim;i++){const p=[i&1?side:0,i&2?side:0,i&4?side:0];for(let j=0;j<dim;j++)if(!(i&(1<<j))){const b=p.slice();b[j]=side;frame.push({a:p,b});}if(origins==='one'&&i!==0||origins==='opposite'&&i!==0&&i!==2**dim-1)continue;const arms=Array.from({length:dim},(_,j)=>[0,1,2].map(k=>k===j?(p[j]===0?1:-1):0));corners.push({p,arms});}}
 const n=corners.length;imbalance=imbalance??1/n;const generators=[];for(let i=0;i<n;i++){const e=n===1?energy:i===0?energy*imbalance:energy*(1-imbalance)/(n-1);if(e>0)generators.push({p:corners[i].p,arms:corners[i].arms,e,mask:1<<i,depth:0,kind:'source',id:i,parents:[]});corners[i].e=e;}
 return {shape,dim,side,corners,frame,energy,generators,rays:[],edges:[],contacts:[],tick:0,nextId:n,lost:0,held:0,dormant:0,boundary:0,active:energy,births:0,recursiveBirths:0,meetingBirths:0,maxDepth:0,firstContact:null,work:null,network:network(),armBirths:0,tipBirths:0,cycleBirths:0,flowTotal:0,flowSteps:0,settingsKey:null};
}
// Simultaneous meeting of unit-speed moving points along segments, not merely
// intersection of historical traces. t=0 excluded (shared birth apex).
function meeting(a,b){const r=sub(a.p,b.p),v=sub(a.d,b.d),vv=dot(v,v);if(vv<EPS*EPS)return null;const t=-dot(r,v)/vv;if(t<=EPS||t>Math.min(a.t,b.t)+EPS)return null;if(norm(add(r,mul(v,t)))>CONTACT)return null;return Math.min(t,a.t,b.t);}
// Exact trajectory equivalence; expand the original pair events before sorting.
// A common apex has t=0 (excluded by meeting), so its entire bucket is skipped.
function candidates(moves,limit=Infinity){const grid=new Map(),groups=[],byPath=new Map(),events=[];let tests=0,expanded=0,apexSkipped=0;
 for(let i=0;i<moves.length;i++){const a=moves[i],apex=a.p.join(','),key=apex+'|'+a.d.join(',')+'|'+a.t;let g=byPath.get(key);if(!g){g={a,apex,ids:[]};byPath.set(key,g);groups.push(g);}g.ids.push(i);}
 for(let i=0;i<groups.length;i++){const g=groups[i],a=g.a,b=add(a.p,mul(a.d,a.t)),lo=a.p.map((x,k)=>Math.floor(Math.min(x,b[k])-CONTACT)),hi=a.p.map((x,k)=>Math.floor(Math.max(x,b[k])+CONTACT)),seen=new Set();for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){const key=x+','+y+','+z;let cell=grid.get(key);if(!cell)grid.set(key,cell=new Map());for(const [apex,ids] of cell){if(apex===g.apex){apexSkipped+=ids.length;continue;}for(const j of ids){if(seen.has(j))continue;seen.add(j);tests++;if(tests>Math.max(100000,limit*40))throw Error('Budget de présélection atteint : génération non validée.');const h=groups[j],t=meeting(a,h.a);if(t===null)continue;for(const u of h.ids)for(const v of g.ids){if(events.length>=limit)throw Error('Budget de rencontres atteint : génération non validée.');events.push({i:Math.min(u,v),j:Math.max(u,v),t});expanded++;}}}let ids=cell.get(g.apex);if(!ids)cell.set(g.apex,ids=[]);ids.push(i);}}
 events.sort((a,b)=>a.t-b.t||a.i-b.i||a.j-b.j);return {events,tests,paths:groups.length,expanded,apexSkipped};}
function propagate(s,over={}){
 const p={...defaults,...over};validate(p);const side=p.confined?s.side:Infinity;if(!s.generators.length&&!s.rays.length)return {changed:false,terminal:true};
 let lost=0,held=0,dormant=0,boundary=0,births=0,recursiveBirths=0,meetingBirths=0,armBirths=0,tipBirths=0,maxDepth=s.maxDepth,nextId=s.nextId;
 const generators=[],moves=[],rays=[],edges=[],contacts=[],holds=[];
 function budget(){if(s.edges.length+s.contacts.length+generators.length+moves.length+rays.length+edges.length+contacts.length>p.budget)throw Error('Budget atteint : génération non validée.');}
 function enqueue(g){if(!(g.e>0))return;if(g.e<p.floor){dormant+=g.e;return;}generators.push({...g,id:nextId++});maxDepth=Math.max(maxDepth,g.depth);budget();}
 function move(v,e){if(!(e>0))return;if(e<p.floor){dormant+=e;return;}const t=reach(v.p,v.d,side,s.dim,p.stride);if(t<=EPS){boundary+=e;return;}moves.push({...v,e,t,stop:null,cuts:[]});budget();}
 const dynamic=p.armShare>0||p.flow>0||p.cycleEmit>0;
 function hold(pos,e){held+=e;holds.push({p:pos,e});}
 for(const g of s.generators){const E=g.e*(1-p.loss);lost+=g.e-E;if(E<=0)continue;const w=g.weights??weights(g.arms,p.bias,p.third),d=weighted(g.arms,w);if(!d){hold(g.p,E);continue;}
  const armBudget=E*p.armShare,available=E-armBudget,e=available*p.emit,rest=available-e;
  if(armBudget>0){let used=0;g.arms.forEach((v,i)=>{const a=i===g.arms.length-1?armBudget-used:armBudget*w[i];used+=a;if(a>0){const count=moves.length;move({p:g.p,d:v,mask:g.mask,depth:g.depth,origin:g.id,birth:false,kind:'arm',guide:d},a);armBirths+=moves.length-count;}});}
  if(e<=0||e<p.floor||reach(g.p,d,side,s.dim,p.stride)<=EPS){dormant+=available;continue;}
  births++;if(g.depth>0)recursiveBirths++;move({p:g.p,d,mask:g.mask,depth:g.depth,origin:g.id,birth:true,kind:g.kind,parents:g.parents,arms:g.arms,...(g.cycleAnchor!==undefined?{cycleAnchor:g.cycleAnchor}:{})},e);
  const subcones=children(g.arms,d);if(!subcones.length)dormant+=rest;else{let used=0;subcones.forEach((arms,i)=>{const q=i===subcones.length-1?rest-used:rest/subcones.length;used+=q;let nw;if(p.armShare>0){nw=arms.map(v=>v===d?e:armBudget*w[g.arms.indexOf(v)]);const sum=nw.reduce((a,b)=>a+b,0);nw=sum>0?nw.map(x=>x/sum):undefined;}enqueue({p:g.p,arms,e:q,mask:g.mask,depth:g.depth+1,kind:'refinement',parents:[g.id],...(nw?{weights:nw}:{})});});}
 }
 for(const r of s.rays){const E=r.e*(1-p.loss);lost+=r.e-E;move({...r,birth:false},E);}
 const {events,tests,paths,expanded,apexSkipped}=candidates(moves,p.budget);let groups=0;
 // Same-time tier: pair allocation from pre-tier stocks, extending CONSTITUTIO's
 // proportional matching to the actual local contact graph (not all-to-all).
 for(let k=0;k<events.length;){let end=k+1;while(end<events.length&&events[end].t-events[k].t<=EPS)end++;const tier=events.slice(k,end).filter(x=>moves[x.i].e>0&&moves[x.j].e>0),den=new Map(),debits=new Map();groups++;
  for(const x of tier){const a=moves[x.i],b=moves[x.j];den.set(x.i,(den.get(x.i)||0)+b.e);den.set(x.j,(den.get(x.j)||0)+a.e);}
  for(const x of tier){const a=moves[x.i],b=moves[x.j],pos=position(a.p,a.d,x.t,side),arms=[mul(a.d,-1),mul(b.d,-1)],q=p.coupling?Math.min(a.e*(b.e/den.get(x.i)),b.e*(a.e/den.get(x.j))):0;
   if(dynamic&&q>0){a.cuts.push({t:x.t,p:pos});b.cuts.push({t:x.t,p:pos});}
   contacts.push({p:pos,t:x.t,g:s.tick+1,mask:a.mask|b.mask,stock:2*q,parents:[a.origin,b.origin],kind:q>0?(validCone(arms)?'generator':'hold'):'contact'});budget();if(q<=0)continue;
   debits.set(x.i,(debits.get(x.i)||0)+q);debits.set(x.j,(debits.get(x.j)||0)+q);
   if(validCone(arms)){meetingBirths++;enqueue({p:pos,arms,e:2*q,mask:a.mask|b.mask,depth:Math.max(a.depth,b.depth)+1,kind:'meeting',parents:[a.origin,b.origin]});}else hold(pos,2*q);
  }
  for(const [i,debit] of debits){const a=moves[i];a.e=Math.max(0,a.e-debit);if(a.e===0)a.stop=events[k].t;}k=end;
 }
 for(const a of moves){const t=a.stop??a.t,b=position(a.p,a.d,t,side);if(t>EPS){let prev=a.p,prevT=0;const cuts=dynamic?a.cuts.filter(c=>c.t>EPS&&c.t<t-EPS).sort((a,b)=>a.t-b.t):[];for(const c of [...cuts,{t,p:b}]){if(c.t-prevT<=EPS)continue;edges.push({a:prev,b:c.p,mask:a.mask,depth:a.depth,origin:a.origin,birth:a.birth&&prevT===0,kind:a.kind,g:s.tick+1,...(a.birth&&prevT===0?{parents:a.parents,arms:a.arms,...(a.cycleAnchor!==undefined?{cycleAnchor:a.cycleAnchor}:{})}:{})});prev=c.p;prevT=c.t;}}
  if(a.e<=0)continue;if(a.kind==='arm'&&a.guide&&p.armBranch>0){const arms=[a.d,a.guide],q=a.e*p.armBranch,nd=weighted(arms,[.5,.5]);if(validCone(arms)&&q>=p.floor&&q>0&&nd&&reach(b,nd,side,s.dim,p.stride)>EPS){enqueue({p:b,arms,e:q,mask:a.mask,depth:a.depth+1,kind:'arm-tip',parents:[a.origin]});a.e-=q;tipBirths++;}}
  if(a.e<=0)continue;if(a.t<p.stride-EPS||reach(b,a.d,side,s.dim,p.stride)<=EPS){boundary+=a.e;continue;}if(a.e<p.floor){dormant+=a.e;continue;}rays.push({p:b,d:a.d,e:a.e,mask:a.mask,depth:a.depth,origin:a.origin,kind:a.kind,...(a.guide?{guide:a.guide}:{})});}
 // Transaction commit. Do not copy or scan historical arrays.
 budget();const active=generators.reduce((n,g)=>n+g.e,0)+rays.reduce((n,r)=>n+r.e,0);for(const e of edges)s.edges.push(e);for(const c of contacts)s.contacts.push(c);s.firstContact??=contacts[0]??null;s.generators=generators;s.rays=rays;s.nextId=nextId;s.tick++;s.active=active;s.lost+=lost;s.held+=held;s.dormant+=dormant;s.boundary+=boundary;s.births+=births;s.recursiveBirths+=recursiveBirths;s.meetingBirths+=meetingBirths;s.maxDepth=maxDepth;s.armBirths+=armBirths;s.tipBirths+=tipBirths;s.work={moves:moves.length,tests,paths,expanded,apexSkipped,groups,newEdges:edges.length,newContacts:contacts.length,historicalScans:0};return {changed:true,terminal:!generators.length&&!rays.length,deltaEdges:edges,holds};
}
// Persistent junction graph. Geometry is represented by endpoint identity, not
// by a mechanical collider. Only committed segments enter the graph.
function network(){return {nodes:[],cells:new Map(),links:new Set(),dirty:new Set(),positive:new Set(),cycles:0,components:0,flowWork:0,cycleSearch:0};}
const GRID=CONTACT*2;
function node(n,p){const c=p.map(x=>Math.floor(x/GRID));let best=-1;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){for(const id of n.cells.get([c[0]+i,c[1]+j,c[2]+k].join(','))??[]){if(norm(sub(n.nodes[id].p,p))<=CONTACT&&(best<0||id<best))best=id;}}if(best>=0)return best;const id=n.nodes.length,key=c.join(',');if(!n.cells.has(key))n.cells.set(key,[]);n.cells.get(key).push(id);n.nodes.push({p:p.slice(),e:0,parent:id,size:1,adj:new Set(),tree:new Set(),closing:new Set(),cycleArms:undefined,mask:0,depth:0});n.components++;return id;}
function find(n,i){while(n.nodes[i].parent!==i){n.nodes[i].parent=n.nodes[n.nodes[i].parent].parent;i=n.nodes[i].parent;}return i;}
function connect(n,e){const a=node(n,e.a),b=node(n,e.b);if(a===b)return;const key=a<b?a+':'+b:b+':'+a;const x=n.nodes[a],y=n.nodes[b];x.mask|=e.mask;y.mask|=e.mask;x.depth=Math.max(x.depth,e.depth);y.depth=Math.max(y.depth,e.depth);if(n.links.has(key))return;n.links.add(key);x.adj.add(b);y.adj.add(a);n.dirty.add(a);n.dirty.add(b);let ra=find(n,a),rb=find(n,b);if(ra===rb){n.cycles++;x.closing.add(b);y.closing.add(a);x.cycleArms=undefined;y.cycleArms=undefined;x.search=null;y.search=null;}else{if(n.nodes[ra].size<n.nodes[rb].size)[ra,rb]=[rb,ra];n.nodes[rb].parent=ra;n.nodes[ra].size+=n.nodes[rb].size;n.components--;x.tree.add(b);y.tree.add(a);}}
function creditNode(n,i,e){const x=n.nodes[i];x.e+=e;if(x.e>0)n.positive.add(i);else n.positive.delete(i);n.dirty.add(i);}
// Lazy fundamental-cycle path, only queried when a closure anchor has stock.
function cycleArms(n,i){const x=n.nodes[i];if(x.cycleArms!==undefined)return x.cycleArms;
 // A search resumes rather than repeatedly starting over. Tree paths already
 // present cannot change when new components are attached to the forest.
 if(!x.search)x.search={targets:[...x.closing],k:0,queue:null,prev:null,head:0};const r=x.search;
 while(r.k<r.targets.length){const target=r.targets[r.k];if(!r.queue){r.prev=new Map([[i,-1]]);r.queue=[i];r.head=0;}
  while(r.head<r.queue.length&&!r.prev.has(target)){if(n.cycleSearch>=20000)return undefined;n.cycleSearch++;for(const k of n.nodes[r.queue[r.head++]].tree)if(!r.prev.has(k)){r.prev.set(k,r.queue[r.head-1]);r.queue.push(k);}}
  if(r.prev.has(target)){let next=target;while(r.prev.get(next)!==i)next=r.prev.get(next);const a=unit(sub(n.nodes[target].p,x.p)),b=unit(sub(n.nodes[next].p,x.p));if(a&&b&&validCone([a,b])){x.search=null;return x.cycleArms=[a,b];}}
  r.k++;r.queue=null;r.prev=null;
 }x.search=null;return x.cycleArms=null;}
function networkStep(s,p){const n=s.network,eps=Math.max(Number.MIN_VALUE,1e-14*s.energy),key=[p.flow,p.cycleEmit,p.floor,p.budget,p.confined,p.stride].join(':');if(s.settingsKey!==key){for(const i of n.positive)n.dirty.add(i);s.settingsKey=key;}const dirty=n.dirty;n.dirty=new Set();n.flowWork=0;n.cycleSearch=0;let acted=false;n.budgetDeferred=0;
 // A junction can become a generator only by debiting its own stock.
 if(p.cycleEmit>0)for(const i of dirty){const x=n.nodes[i],q=x.e*p.cycleEmit;if(!x.closing.size||q<Math.max(p.floor,eps))continue;if(s.edges.length+s.contacts.length+s.rays.length+s.generators.length>=p.budget){n.dirty.add(i);n.budgetDeferred++;continue;}const arms=cycleArms(n,i);if(arms===undefined){n.dirty.add(i);continue;}if(!arms)continue;const d=weighted(arms,[.5,.5]);if(!d||reach(x.p,d,p.confined?s.side:Infinity,s.dim,p.stride)<=EPS)continue;creditNode(n,i,-q);s.held-=q;s.active+=q;s.generators.push({id:s.nextId++,p:x.p,arms,e:q,mask:x.mask,depth:x.depth+1,kind:'cycle',parents:[],cycleAnchor:i});s.maxDepth=Math.max(s.maxDepth,x.depth+1);s.cycleBirths++;acted=true;}
 // Synchronous conservative diffusion, only across dirty incident edges.
 if(p.flow>0){const delta=new Map(),seen=new Set();let moved=0;for(const i of dirty){const x=n.nodes[i];for(const j of x.adj){const key=i<j?i+':'+j:j+':'+i;if(seen.has(key))continue;seen.add(key);n.flowWork++;const y=n.nodes[j],q=Math.min(p.flow,1-8*Number.EPSILON)*(x.e-y.e)/Math.max(x.adj.size,y.adj.size);if(Math.abs(q)<=eps)continue;delta.set(i,(delta.get(i)||0)-q);delta.set(j,(delta.get(j)||0)+q);moved+=Math.abs(q);}}for(const [i,d] of delta)creditNode(n,i,d);if(moved>0){s.flowTotal+=moved;s.flowSteps++;acted=true;}}
 return acted;
}
function step(s,over={}){const p={...defaults,...over};validate(p);const n=s.network;const key=[p.flow,p.cycleEmit,p.floor,p.budget,p.confined,p.stride].join(':');if(!s.generators.length&&!s.rays.length&&!n.dirty.size&&s.settingsKey===key)return {changed:false,terminal:true};
 const r=propagate(s,p);if(r.changed){for(const e of r.deltaEdges)connect(n,e);for(const h of r.holds)creditNode(n,node(n,h.p),h.e);}
 const changed=networkStep(s,p);if(!r.changed&&changed)s.tick++;const pending=!!(s.generators.length||s.rays.length||n.dirty.size&&(p.flow>0||p.cycleEmit>0));return {changed:r.changed||changed,terminal:!pending,paused:n.budgetDeferred>0};}
function observe(s){const total=s.active+s.lost+s.held+s.dormant+s.boundary;return {generation:s.tick,active:s.active,lost:s.lost,held:s.held,dormant:s.dormant,boundary:s.boundary,total,error:total-s.energy,edges:s.edges.length,contacts:s.contacts.length,generators:s.generators.length,rays:s.rays.length,births:s.births,recursiveBirths:s.recursiveBirths,meetingBirths:s.meetingBirths,maxDepth:s.maxDepth,firstContact:s.firstContact,work:s.work,armBirths:s.armBirths,tipBirths:s.tipBirths,cycleBirths:s.cycleBirths,networkNodes:s.network.nodes.length,networkEdges:s.network.links.size,cycles:s.network.cycles,components:s.network.components,flowTotal:s.flowTotal,flowSteps:s.flowSteps,flowWork:s.network.flowWork,cycleSearch:s.network.cycleSearch,budgetDeferred:s.network.budgetDeferred??0,terminal:!s.generators.length&&!s.rays.length&&!s.network.dirty.size};}
const api={initial,step,observe,direction,children,meeting,candidates,defaults};if(typeof module==='object'&&module.exports)module.exports=api;else root.Autonomia=api;
})(globalThis);
