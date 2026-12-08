'use strict';
(function(root){
// DETECTIO: diagnostic only. Normalized Maxwell units c=epsilon=mu=1.
const zero=()=>[0,0,0], dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>Math.hypot(...a), add=(a,b)=>a.map((v,i)=>v+b[i]), scale=(a,k)=>a.map(x=>x*k);
function field(E,B){return {E,B,u:(dot(E,E)+dot(B,B))/2,I:dot(B,B)-dot(E,E),J:dot(E,B)};}
function scene(kind,x,t,{amplitude=1,ratio=1,width=2,frequency=1}={}){
 if(![x,t,amplitude,ratio,width,frequency].every(Number.isFinite)||amplitude<0||ratio<0||width<=0||frequency<=0)throw Error('Paramètres invalides');
 if(kind==='vacuum')return field(zero(),zero());
 if(kind==='capacitor')return field([Math.abs(x)<width/2?amplitude:0,0,0],zero());
 if(kind==='wave'||kind==='standing'){
  const a=amplitude*Math.cos(2*Math.PI*frequency*(x-t)),b=kind==='standing'?ratio*amplitude*Math.cos(2*Math.PI*frequency*(x+t)):0;
  return field([0,a+b,0],[0,0,a-b]);
 }
 throw Error('Scène inconnue');
}
function measure(kind,{x=0,t=0,aperture=0,duration=0,n=64,threshold=.01,axis=1,...p}={}){
 if(![x,t,aperture,duration,threshold].every(Number.isFinite)||aperture<0||duration<0||threshold<0||!Number.isInteger(n)||n<1||n>256||![0,1,2].includes(axis))throw Error('Détecteur invalide');
 const nx=aperture? n:1,nt=duration?n:1,N=nx*nt;let E=zero(),B=zero(),u=0,e2=0,b2=0,ae=0,ab=0;
 for(let i=0;i<nx;i++)for(let j=0;j<nt;j++){const f=scene(kind,x+aperture*((i+.5)/nx-.5),t+duration*((j+.5)/nt-.5),p);E=add(E,f.E);B=add(B,f.B);u+=f.u;e2+=dot(f.E,f.E);b2+=dot(f.B,f.B);ae+=f.E[axis]**2;ab+=f.B[axis]**2;}
 E=scale(E,1/N);B=scale(B,1/N);const meanU=field(E,B).u,avgU=u/N;
 return {E,B,meanU,avgU,varianceU:Math.max(0,avgU-meanU),rmsE:Math.sqrt(e2/N),rmsB:Math.sqrt(b2/N),axisMeanE:E[axis],axisMeanB:B[axis],axisRmsE:Math.sqrt(ae/N),axisRmsB:Math.sqrt(ab/N),meanDetectedE:Math.abs(E[axis])>=threshold&&Math.abs(E[axis])>0,meanDetectedB:Math.abs(B[axis])>=threshold&&Math.abs(B[axis])>0,rmsDetectedE:Math.sqrt(ae/N)>=threshold&&ae>0,rmsDetectedB:Math.sqrt(ab/N)>=threshold&&ab>0,samples:N};
}
// ORIGO: directed stock moment, explicitly not E, B, momentum or physical energy.
function origo(s,{center=[s.side/2,s.side/2,s.dim===3?s.side/2:0],size=s.side}={}){
 if(!Number.isFinite(size)||size<=0||center.length!==3||!center.every(Number.isFinite))throw Error('Volume invalide');
 const inside=p=>p.slice(0,s.dim).every((x,i)=>Math.abs(x-center[i])<=size/2);
 let directed=0,undirected=0,vector=zero(),outside=0,count=0;
 for(const r of s.rays){if(!inside(r.p)){outside+=r.e;continue;}const l=norm(r.d);if(l>0){directed+=r.e;vector=add(vector,scale(r.d,r.e/l));count++;}else undirected+=r.e;}
 for(const g of s.generators){if(inside(g.p))undirected+=g.e;else outside+=g.e;}
 for(const i of s.network.positive){const a=s.network.nodes[i];if(inside(a.p))undirected+=a.e;else outside+=a.e;}
 const residual=norm(vector),unlocated=s.lost+s.dormant+s.boundary;
 return {generation:s.tick,center,size,directed,undirected,vector,residual,cancellation:directed?Math.max(0,Math.min(1,1-residual/directed)):null,located:directed+undirected,outside,unlocated,count,error:directed+undirected+outside+unlocated-s.energy};
}
// Phenomenological Newtonian-only candidate chi/m=alpha(1+delta), calibrated to reference.
function differential(deltaA,deltaB){if(![deltaA,deltaB].every(Number.isFinite)||deltaA<=-1||deltaB<=-1)throw Error('Rapports positifs requis');return 2*(deltaA-deltaB)/(2+deltaA+deltaB);}
const api={field,scene,measure,origo,differential};if(typeof module==='object'&&module.exports)module.exports=api;else root.Detectio=api;
})(globalThis);
