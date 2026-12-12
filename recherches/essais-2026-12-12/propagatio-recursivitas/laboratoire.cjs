'use strict';
function simulate(o={}) {
 const N=8, dt=o.dt??.04, steps=o.steps??250, g=o.gamma??.7, kappa=o.coupling??.03, diff=o.diffusion??.02, scale=o.scale??.025, birth=o.birth??true;
 if(!(dt>0&&Number.isInteger(steps)&&steps>0&&g>=0&&kappa>=0&&diff>=0&&diff*dt<=.5&&scale>0&&scale<=1&&(o.energy??8)>0))throw Error("Paramètres invalides");
 const nodes=[],events=[],trace=[];
 function add(parent,cell,C,E,A,initT=0){if(!(C>0&&E>0&&A>0&&Number.isFinite(C+E+A)))throw Error("Limite numérique atteinte");const n={id:nodes.length,parent,cell,C,A,omega:Math.sqrt(2*E)/A,x:Math.sqrt(E),y:0,h:Array(N).fill(C*initT),stored:0,depth:parent<0?0:nodes[parent].depth+1,counts:Array(N).fill(0)}; nodes.push(n);return n;}
 add(-1,-1,1,o.energy??8,1.2,.2);
 const total0=nodes[0].x**2+1.6;
 let err=0,maxT=.2,minStock=Infinity,peak=0,maxAmp=0,repeat=0;
 const weights=Array.from({length:N},(_,i)=>o.uniform?1/N:2/N*Math.cos(2*Math.PI*i/N)**2);
 const snap=t=>{let E=0,U=0,V=0,T=0,depth=0;for(const n of nodes){E+=n.x*n.x+n.y*n.y;V+=n.stored;for(const h of n.h){U+=h;T=Math.max(T,h/n.C);minStock=Math.min(minStock,h);}depth=Math.max(depth,n.depth);maxAmp=Math.max(maxAmp,Math.sqrt(2*(n.x*n.x+n.y*n.y))/n.omega);}err=Math.max(err,Math.abs(E+U+V-total0));maxT=Math.max(maxT,T);return {t,E,U,V,T,count:nodes.length,depth};};
 trace.push(snap(0));
 for(let step=1;step<=steps;step++){
  const size=nodes.length;
  for(let i=0;i<size;i++){const n=nodes[i],a=n.omega*dt,c=Math.cos(a),s=Math.sin(a),x=n.x,y=n.y;n.x=c*x+s*y;n.y=c*y-s*x;}
  for(let i=1;i<size;i++){const n=nodes[i],p=nodes[n.parent],a=kappa*dt*Math.sqrt(n.C/p.C),c=Math.cos(a),s=Math.sin(a),x=p.x,y=p.y,u=n.x,v=n.y;p.x=c*x-s*v;p.y=c*y+s*u;n.x=c*u-s*y;n.y=c*v+s*x;}
  for(let i=0;i<size;i++){const n=nodes[i],old=n.y;n.y*=Math.exp(-g*dt);const loss=(old-n.y)*(old+n.y); const h=n.h; n.h=h.map((v,j)=>v+loss*weights[j]); const H=n.h,d=diff*dt;n.h=H.map((v,j)=>(1-2*d)*v+d*(H[(j+N-1)%N]+H[(j+1)%N]));}
  for(let i=0;i<size;i++){const n=nodes[i];for(let j=0;j<N;j++){const T=n.h[j]/n.C;peak=Math.max(peak,T);if(!birth||T<1)continue;const A=Math.sqrt(Math.log(T/.5)),V=.5*n.C*A*A,E=n.C*(T-.5)-V;if(!(E>0))throw Error("nonpositive birth");n.h[j]=.5*n.C;n.stored+=V;if(n.counts[j]++)repeat++;const child=add(i,j,n.C*scale,E,A);events.push({t:step*dt,id:child.id,parent:i,cell:j,depth:child.depth,T,A,E,C:child.C});}}
  if(step%10===0||step===steps)trace.push(snap(step*dt));else snap(step*dt);
  if(nodes.length>100000)throw Error("resource safety stop");
 }
 return {settings:{N,dt,steps,g,kappa,diff,scale,birth,energy:o.energy??8,uniform:!!o.uniform},initial:total0,final:trace.at(-1),err,maxT,peak,minStock,maxAmp,repeat,events,trace};
}
function campaign(){
 const cases={base:{},noBirth:{birth:false},uniform:{uniform:true},noDamping:{gamma:0},sameCapacity:{scale:1},halfStep:{dt:.02,steps:500},quarterStep:{dt:.01,steps:1000},noCoupling:{coupling:0},long:{steps:2500},smallCapacity:{scale:.005,steps:500}};
 const results=Object.fromEntries(Object.entries(cases).map(([k,o])=>[k,simulate(o)]));
 let checks=0;const check=(x,m)=>{if(!x)throw Error(m);checks++;};
 for(const [name,r] of Object.entries(results)){check(r.err<1e-8,name+" conservation");check(r.minStock>=0,name+" positivity");check(r.events.length===r.final.count-1,name+" count");check(r.events.every(e=>e.parent<e.id&&e.E>0&&e.C>0&&e.T>=1),name+" birth");check(r.events.every(e=>e.depth===(e.parent===0?1:r.events[e.parent-1].depth+1)),name+" lineage");check(r.maxAmp<=2*Math.PI,name+" angle bound in run");}
 const b=results.base;
 check(b.final.depth>=2,"recursion");check(b.repeat>0,"repeat");check(b.events[0].cell===0&&b.events[1].cell===4,"two peaks");check(results.noBirth.final.count===1,"control");check(results.noDamping.final.count===1&&Math.abs(results.noDamping.final.E-8)<1e-8,"no damping");check(results.sameCapacity.final.depth===1,"capacity control");check(results.uniform.events.slice(0,8).every(e=>e.t===results.uniform.events[0].t),"homogeneous simultaneous");check(b.peak<results.noBirth.peak,"peak reduction");check(results.halfStep.final.depth>=2&&results.quarterStep.final.depth>=2,"depth refinement");check(results.long.final.E<b.final.E,"long run");check(results.noCoupling.final.depth>=2,"coupling control");
 // Rank constructions: child vectors with a new orthogonal component versus planar reuse.
 const planar=[[1,0]],innov=[[1]];
 for(const e of b.events){let p=planar[e.parent],c=Math.cos(e.A),s=Math.sin(e.A);planar.push([c*p[0]-s*p[1],s*p[0]+c*p[1]]);let v=innov[e.parent],w=Array(e.id+1).fill(0);v.forEach((x,i)=>w[i]=c*x);w[e.id]=s;innov.push(w);}
 check(Math.abs(planar[1][1])>1e-8,"planar rank 2");
 check(innov.slice(1).every((v,i)=>Math.abs(v[i+1])>1e-8),"triangular innovation full rank");
 check([...planar,...innov].every(v=>Math.abs(v.reduce((a,x)=>a+x*x,0)-1)<1e-10),"direction norms");
 const summary=Object.fromEntries(Object.entries(results).map(([name,r])=>[name,{...r.final,err:r.err,peak:r.peak,repeat:r.repeat,byDepth:Object.fromEntries(Array.from({length:r.final.depth+1},(_,d)=>[d,d===0?1:r.events.filter(e=>e.depth===d).length])),first:r.events[0]??null}]));
 return {checks,summary,base:b,ranks:{planar:2,innovation:innov.length}};
}
if(typeof module!=='undefined'){module.exports={simulate,campaign};if(require.main===module)console.log(JSON.stringify(campaign(),null,2));}
