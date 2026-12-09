'use strict';
(function(root){
const I=typeof module==='object'&&module.exports?require('./identitas.js'):root.Identitas;
const norm2=a=>a.reduce((s,v)=>s+v*v,0);
function domain({side=13,radius=3,kind='octa',material=false,omega=.25,kappa=1,beta=0}={}){
 const g=I.grid(side),h=(side-1)/2;
 if(!Number.isInteger(radius)||radius<2||radius>=h)throw Error('Rayon entier entre 2 et demi-côté exclu');
 const index=(x,y,z)=>{if(![x,y,z].every(v=>Number.isInteger(v)&&Math.abs(v)<=h))throw Error('Point hors grille');return x+h+side*(y+h+side*(z+h));};
 const a=radius;
 const positions=kind==='pair'?[[-a,0,0],[a,0,0]]:kind==='octa'?[[-a,0,0],[a,0,0],[0,-a,0],[0,a,0],[0,0,-a],[0,0,a]]:kind==='cube'?[-a,a].flatMap(x=>[-a,a].flatMap(y=>[-a,a].map(z=>[x,y,z]))):kind==='single'?[[-a,0,0]]:null;
 if(!positions)throw Error('Configuration inconnue');
 const markers=positions.map(p=>index(...p)),segments=[];
 function annotate(enabled){segments.length=0;if(enabled)for(let i=0;i<markers.length;i++)for(let j=i+1;j<markers.length;j++){const d=positions[i].reduce((s,v,k)=>s+(v-positions[j][k])**2,0);if(d===(kind==='cube'?4:kind==='octa'?2:4)*a*a)segments.push([markers[i],markers[j]]);}return segments;}
 annotate(material);
 const model=I.model(g,{omega,kappa,beta,mobile:false});
 const probe=index(0,0,0),incident=Array.from({length:model.n},()=>[]);
 for(const e of model.edges){incident[e.i].push(e);incident[e.j].push(e);}
 function initial({stock=12,phase=0,pattern='coherent'}={}){
  if(!Number.isFinite(stock)||stock<=0||!Number.isFinite(phase)||!['coherent','alternating','phase'].includes(pattern))throw Error('Excitation invalide');
  const s=model.initial({stock:1,index:markers[0]}),q=new Float64Array(model.n),p=new Float64Array(model.n);
  markers.forEach((v,j)=>{const a=pattern==='alternating'?j%2*Math.PI:pattern==='phase'?j*phase:0;q[v]=Math.sin(a);p[v]=Math.cos(a);if(Math.abs(q[v])<1e-14)q[v]=0;if(Math.abs(p[v])<1e-14)p[v]=0;});
  const en=a=>model.evaluate(s.x,q.map(v=>v*a)).V+norm2(p)*a*a/2;
  let lo=0,hi=1;while(en(hi)<stock)hi*=2;for(let i=0;i<60;i++){let a=(lo+hi)/2;if(en(a)<stock)lo=a;else hi=a;}
  const amp=(lo+hi)/2;return {...s,q:q.map(v=>v*amp),p:p.map(v=>v*amp)};
 }
 function current(s,subset){const inside=new Set(subset);for(const i of inside)if(!Number.isInteger(i)||i<0||i>=model.n)throw Error("Sonde hors grille");let inward=0;for(const i of inside)for(const e of incident[i]){const j=e.i===i?e.j:e.i;if(!inside.has(j))inward+=e.k*(s.q[j]-s.q[i])*(s.p[i]+s.p[j])/2;}return inward;}
 function observe(s){const e=model.energy(s);let inner=0,source=0,peak=-1,peakEnergy=-1;for(let i=0;i<model.n;i++){const pos=g.points[i];if(Math.hypot(...pos)<=1.01)inner+=e.local[i];if(e.local[i]>peakEnergy){peakEnergy=e.local[i];peak=i;}}for(const i of markers)source+=e.local[i];return {total:e.total,local:e.local,center:e.local[probe],centerQ:s.q[probe],centerP:s.p[probe],inner,source,peak,peakEnergy};}
 return {g,model,index,markers,segments,positions,probe,initial,observe,current,annotate,side,radius,kind};
}
// Finite stencil: q support expands by at most one graph edge per step
// for initial q nonzero and p=0; for p-only impulse first q appears at step 1.
function arrivals(d,{source,targets,dt=.02,steps=600,threshold=1e-3,stock=1}={}){
 if(!Number.isInteger(source)||source<0||source>=d.model.n||!Array.isArray(targets)||targets.some(i=>!Number.isInteger(i)||i<0||i>=d.model.n)||!Number.isFinite(threshold)||threshold<=0||!Number.isInteger(steps)||steps<1)throw Error('Mesure invalide');
 let s=d.model.initial({stock,index:source,phase:0});const out=targets.map(i=>({i,first:s.q[i]!==0?0:null,threshold:Math.abs(s.q[i])>=threshold?0:null,peak:Math.abs(s.q[i]),peakTime:0}));
 for(let k=1;k<=steps;k++){s=d.model.step(s,dt);for(const v of out){const a=Math.abs(s.q[v.i]);if(v.first===null&&a>0)v.first=k;if(v.threshold===null&&a>=threshold)v.threshold=k*dt;if(a>v.peak){v.peak=a;v.peakTime=k*dt;}}}return out;
}
function reconstruct(distances){if(!Array.isArray(distances)||distances.length!==6||!distances.every(v=>Number.isFinite(v)&&v>=0))throw Error('Six distances requises');return [0,1,2].map(j=>(distances[2*j]-distances[2*j+1])/2);}
const api={domain,arrivals,reconstruct};if(typeof module==='object'&&module.exports)module.exports=api;else root.Nexus=api;
})(globalThis);
