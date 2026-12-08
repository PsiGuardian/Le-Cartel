'use strict';
(function(root){
// INTERIORA: independent experimental successor to CONSTITUTIO. Geometry is a trace,
// energy belongs exclusively to active generators/rays and explicit reserves.
const EPS=1e-9, CONTACT=1e-8;
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),unit=a=>{const n=norm(a);return n>EPS?mul(a,1/n):null;},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const defaults={bias:.5,third:1/3,emit:.65,loss:.013,floor:1e-5,coupling:true,budget:80000};
function validate(p){for(const k of ['bias','third','emit','loss'])if(!Number.isFinite(p[k])||p[k]<0||p[k]>1)throw Error('Paramètre invalide : '+k);if(!Number.isFinite(p.floor)||p.floor<0||!Number.isSafeInteger(p.budget)||p.budget<10||typeof p.coupling!=='boolean')throw Error('Seuil, couplage ou budget invalide');}
function direction(arms,bias=.5,third=1/3){const w=arms.length===3?[(1-third)*bias,(1-third)*(1-bias),third]:[bias,1-bias];return unit(arms.reduce((a,v,i)=>add(a,mul(v,w[i])),[0,0,0]));}
function validCone(a){return a.length===2?norm(cross(a[0],a[1]))>EPS:Math.abs(dot(a[0],cross(a[1],a[2])))>EPS;}
function children(arms,d){if(arms.some(a=>norm(sub(a,d))<=EPS))return [];return arms.map((_,i)=>arms.map((a,j)=>i===j?d:a)).filter(validCone);}
// Clip a ray of unit speed to the closed domain. No attraction or reflection.
function reach(p,d,side,dim){let t=1;for(let i=0;i<dim;i++){if(d[i]>EPS)t=Math.min(t,(side-p[i])/d[i]);else if(d[i]<-EPS)t=Math.min(t,-p[i]/d[i]);}return Math.max(0,Math.min(1,t));}
function position(p,d,t,side){return add(p,mul(d,t)).map(x=>Math.abs(x)<EPS?0:Math.abs(x-side)<EPS?side:x);}
function initial({shape='cube',origins='all',side=8,opening=90,energy=1,imbalance=null}={}){
 if(!['angle','square','cube'].includes(shape)||!['one','opposite','all'].includes(origins)||!Number.isFinite(side)||side<2||side>40||!Number.isFinite(opening)||opening<=0||opening>=180||!Number.isFinite(energy)||energy<=0||imbalance!==null&&(!Number.isFinite(imbalance)||imbalance<0||imbalance>1))throw Error('Origine invalide');
 const dim=shape==='cube'?3:2,corners=[],frame=[];
 if(shape==='angle'){const p=[0,side/2,0],h=opening*Math.PI/360,arms=[[Math.cos(h),Math.sin(h),0],[Math.cos(h),-Math.sin(h),0]];corners.push({p,arms});for(const d of arms){const t=Math.min(side/Math.max(EPS,d[0]),side/2/Math.max(EPS,Math.abs(d[1])));frame.push({a:p,b:position(p,d,t,side)});}}
 else{for(let i=0;i<2**dim;i++){const p=[i&1?side:0,i&2?side:0,i&4?side:0];for(let j=0;j<dim;j++)if(!(i&(1<<j))){const b=p.slice();b[j]=side;frame.push({a:p,b});}if(origins==='one'&&i!==0||origins==='opposite'&&i!==0&&i!==2**dim-1)continue;const arms=Array.from({length:dim},(_,j)=>[0,1,2].map(k=>k===j?(p[j]===0?1:-1):0));corners.push({p,arms});}}
 const n=corners.length;imbalance=imbalance??1/n;const generators=[];for(let i=0;i<n;i++){const e=n===1?energy:i===0?energy*imbalance:energy*(1-imbalance)/(n-1);if(e>0)generators.push({p:corners[i].p,arms:corners[i].arms,e,mask:1<<i,depth:0,kind:'source',id:i,parents:[]});corners[i].e=e;}
 return {shape,dim,side,corners,frame,energy,generators,rays:[],edges:[],contacts:[],tick:0,nextId:n,lost:0,held:0,dormant:0,boundary:0,active:energy,births:0,recursiveBirths:0,meetingBirths:0,maxDepth:0,firstContact:null,work:null};
}
// Simultaneous meeting of unit-speed moving points along segments, not merely
// intersection of historical traces. t=0 excluded (shared birth apex).
function meeting(a,b){const r=sub(a.p,b.p),v=sub(a.d,b.d),vv=dot(v,v);if(vv<EPS*EPS)return null;const t=-dot(r,v)/vv;if(t<=EPS||t>Math.min(a.t,b.t)+EPS)return null;if(norm(add(r,mul(v,t)))>CONTACT)return null;return Math.min(t,a.t,b.t);}
function candidates(moves,limit=Infinity){const grid=new Map(),events=[];let tests=0;for(let i=0;i<moves.length;i++){const a=moves[i],b=add(a.p,mul(a.d,a.t)),lo=a.p.map((x,k)=>Math.floor(Math.min(x,b[k])-CONTACT)),hi=a.p.map((x,k)=>Math.floor(Math.max(x,b[k])+CONTACT)),seen=new Set();for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){const key=x+','+y+','+z;let cell=grid.get(key);if(!cell)grid.set(key,cell=[]);for(const j of cell){if(seen.has(j))continue;seen.add(j);tests++;if(tests>Math.max(100000,limit*40))throw Error('Budget de présélection atteint : génération non validée.');const t=meeting(a,moves[j]);if(t!==null){if(events.length>=limit)throw Error('Budget de rencontres atteint : génération non validée.');events.push({i:j,j:i,t});}}cell.push(i);}}events.sort((a,b)=>a.t-b.t||a.i-b.i||a.j-b.j);return {events,tests};}
function step(s,over={}){
 const p={...defaults,...over};validate(p);if(!s.generators.length&&!s.rays.length)return {changed:false,terminal:true};
 let lost=0,held=0,dormant=0,boundary=0,births=0,recursiveBirths=0,meetingBirths=0,maxDepth=s.maxDepth,nextId=s.nextId;
 const generators=[],moves=[],rays=[],edges=[],contacts=[];
 function budget(){if(s.edges.length+s.contacts.length+generators.length+moves.length+rays.length+edges.length+contacts.length>p.budget)throw Error('Budget atteint : génération non validée.');}
 function enqueue(g){if(!(g.e>0))return;if(g.e<p.floor){dormant+=g.e;return;}generators.push({...g,id:nextId++});maxDepth=Math.max(maxDepth,g.depth);budget();}
 function move(v,e){if(!(e>0))return;if(e<p.floor){dormant+=e;return;}const t=reach(v.p,v.d,s.side,s.dim);if(t<=EPS){boundary+=e;return;}moves.push({...v,e,t,stop:null});budget();}
 for(const g of s.generators){const E=g.e*(1-p.loss);lost+=g.e-E;if(E<=0)continue;const d=direction(g.arms,p.bias,p.third);if(!d){held+=E;continue;}const e=E*p.emit,rest=E-e;
  if(e<=0||e<p.floor||reach(g.p,d,s.side,s.dim)<=EPS){dormant+=E;continue;}
  births++;if(g.depth>0)recursiveBirths++;move({p:g.p,d,mask:g.mask,depth:g.depth,origin:g.id,birth:true,kind:g.kind,parents:g.parents,arms:g.arms},e);
  const subcones=children(g.arms,d);if(!subcones.length)dormant+=rest;else{let used=0;subcones.forEach((arms,i)=>{const q=i===subcones.length-1?rest-used:rest/subcones.length;used+=q;enqueue({p:g.p,arms,e:q,mask:g.mask,depth:g.depth+1,kind:'refinement',parents:[g.id]});});}
 }
 for(const r of s.rays){const E=r.e*(1-p.loss);lost+=r.e-E;move({...r,birth:false},E);}
 const {events,tests}=candidates(moves,p.budget);let groups=0;
 // Same-time tier: pair allocation from pre-tier stocks, extending CONSTITUTIO's
 // proportional matching to the actual local contact graph (not all-to-all).
 for(let k=0;k<events.length;){let end=k+1;while(end<events.length&&events[end].t-events[k].t<=EPS)end++;const tier=events.slice(k,end).filter(x=>moves[x.i].e>0&&moves[x.j].e>0),den=new Map(),debits=new Map();groups++;
  for(const x of tier){const a=moves[x.i],b=moves[x.j];den.set(x.i,(den.get(x.i)||0)+b.e);den.set(x.j,(den.get(x.j)||0)+a.e);}
  for(const x of tier){const a=moves[x.i],b=moves[x.j],pos=position(a.p,a.d,x.t,s.side),arms=[mul(a.d,-1),mul(b.d,-1)],q=p.coupling?Math.min(a.e*(b.e/den.get(x.i)),b.e*(a.e/den.get(x.j))):0;
   contacts.push({p:pos,t:x.t,g:s.tick+1,mask:a.mask|b.mask,stock:2*q,parents:[a.origin,b.origin],kind:q>0?(validCone(arms)?'generator':'hold'):'contact'});budget();if(q<=0)continue;
   debits.set(x.i,(debits.get(x.i)||0)+q);debits.set(x.j,(debits.get(x.j)||0)+q);
   if(validCone(arms)){meetingBirths++;enqueue({p:pos,arms,e:2*q,mask:a.mask|b.mask,depth:Math.max(a.depth,b.depth)+1,kind:'meeting',parents:[a.origin,b.origin]});}else held+=2*q;
  }
  for(const [i,debit] of debits){const a=moves[i];a.e=Math.max(0,a.e-debit);if(a.e===0)a.stop=events[k].t;}k=end;
 }
 for(const a of moves){const t=a.stop??a.t,b=position(a.p,a.d,t,s.side);if(t>EPS)edges.push({a:a.p,b,mask:a.mask,depth:a.depth,origin:a.origin,birth:a.birth,kind:a.kind,g:s.tick+1,...(a.birth?{parents:a.parents,arms:a.arms}:{})});if(a.e<=0)continue;if(a.t<1-EPS||reach(b,a.d,s.side,s.dim)<=EPS){boundary+=a.e;continue;}if(a.e<p.floor){dormant+=a.e;continue;}rays.push({p:b,d:a.d,e:a.e,mask:a.mask,depth:a.depth,origin:a.origin,kind:a.kind});}
 // Transaction commit. Do not copy or scan historical arrays.
 budget();const active=generators.reduce((n,g)=>n+g.e,0)+rays.reduce((n,r)=>n+r.e,0);for(const e of edges)s.edges.push(e);for(const c of contacts)s.contacts.push(c);s.firstContact??=contacts[0]??null;s.generators=generators;s.rays=rays;s.nextId=nextId;s.tick++;s.active=active;s.lost+=lost;s.held+=held;s.dormant+=dormant;s.boundary+=boundary;s.births+=births;s.recursiveBirths+=recursiveBirths;s.meetingBirths+=meetingBirths;s.maxDepth=maxDepth;s.work={moves:moves.length,tests,groups,newEdges:edges.length,newContacts:contacts.length,historicalScans:0};return {changed:true,terminal:!generators.length&&!rays.length};
}
function observe(s){const total=s.active+s.lost+s.held+s.dormant+s.boundary;return {generation:s.tick,active:s.active,lost:s.lost,held:s.held,dormant:s.dormant,boundary:s.boundary,total,error:total-s.energy,edges:s.edges.length,contacts:s.contacts.length,generators:s.generators.length,rays:s.rays.length,births:s.births,recursiveBirths:s.recursiveBirths,meetingBirths:s.meetingBirths,maxDepth:s.maxDepth,firstContact:s.firstContact,work:s.work,terminal:!s.generators.length&&!s.rays.length};}
const api={initial,step,observe,direction,children,meeting,candidates,defaults};if(typeof module==='object'&&module.exports)module.exports=api;else root.Interiora=api;
})(globalThis);
