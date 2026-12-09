'use strict';
(function(root){
const R=typeof module==='object'&&module.exports?require('./resonantia.js'):root.Resonantia;
const sum=a=>a.reduce((s,v)=>s+v,0), dot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
function model(graph,{omega=6,coupling=4,scale=1,mass=20}={}){
 const g=R.graph(graph.points,graph.links.map(e=>[e.i,e.j]),graph.meta),n=g.points.length,links=g.links;
 const degree=Array(n).fill(0);for(const {i,j} of links){degree[i]++;degree[j]++;}
 if(![omega,coupling,scale,mass].every(Number.isFinite)||omega<=0||coupling<0||scale<=0||mass<=0||omega**2<=coupling*Math.max(...degree))throw Error('Paramètres hors du domaine positif garanti');
 const w2=omega**2,l2=scale**2;
 function evaluate(x,q){const fx=Array(3*n).fill(0),fq=q.map(v=>-w2*v);let V=w2*dot(q,q)/2;
  for(const {i,j} of links){const d=[0,1,2].map(a=>x[3*j+a]-x[3*i+a]),k=coupling*Math.exp(-dot(d,d)/(2*l2)),z=k*q[i]*q[j];V-=z;fq[i]+=k*q[j];fq[j]+=k*q[i];for(let a=0;a<3;a++){const f=z*d[a]/l2;fx[3*i+a]+=f;fx[3*j+a]-=f;}}
  return {fx,fq,V};}
 function spectrum(x){const K=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?w2:0));for(const {i,j} of links){const d=[0,1,2].map(a=>x[3*j+a]-x[3*i+a]);K[i][j]=K[j][i]=-coupling*Math.exp(-dot(d,d)/(2*l2));}const r=R.diagonalize(K);return {...r,omega:r.modes.map(m=>Math.sqrt(m.lambda))};}
 function energy(s){const V=evaluate(s.x,s.q).V,geometry=dot(s.P,s.P)/(2*mass),oscillation=dot(s.p,s.p)/2+V;return {geometry,oscillation,total:geometry+oscillation};}
 function initial({kind='mode',index=0,stock=1,positions=null}={}){const x=positions?Array.from(positions):g.points.flat();if(x.length!==3*n||!x.every(Number.isFinite)||!Number.isInteger(index)||index<0||index>=n||!Number.isFinite(stock)||stock<=0)throw Error('Initialisation invalide');const q=kind==='mode'?spectrum(x).modes[index].u.slice():kind==='pulse'?Array.from({length:n},(_,i)=>+(i===index)):null;if(!q)throw Error('Excitation inconnue');const a=Math.sqrt(stock/evaluate(x,q).V);return {x,q:q.map(v=>v*a),P:Array(3*n).fill(0),p:Array(n).fill(0),t:0};}
 // Symplectic kick-drift-kick; no independent force or geometric potential.
 function step(s,dt){if(!Number.isFinite(dt)||dt<=0||dt>0.1/Math.sqrt(w2+coupling*Math.max(...degree)))throw Error('Pas hors limite de prudence');const a=evaluate(s.x,s.q),P=s.P.map((v,i)=>v+dt*a.fx[i]/2),p=s.p.map((v,i)=>v+dt*a.fq[i]/2),x=s.x.map((v,i)=>v+dt*P[i]/mass),q=s.q.map((v,i)=>v+dt*p[i]),b=evaluate(x,q);return {x,q,P:P.map((v,i)=>v+dt*b.fx[i]/2),p:p.map((v,i)=>v+dt*b.fq[i]/2),t:s.t+dt};}
 function meanForce(x,actions){const sp=spectrum(x);if(actions.length!==n||actions.some(a=>!Number.isFinite(a)||a<0))throw Error('Actions invalides');const fx=Array(3*n).fill(0);let U=0;for(let m=0;m<n;m++){const J=actions[m],w=sp.omega[m],u=sp.modes[m].u;U+=J*w;if(J===0)continue;const q=u.map(v=>v*Math.sqrt(J/w)),f=evaluate(x,q).fx;for(let i=0;i<fx.length;i++)fx[i]+=f[i];}return {fx,U,omega:sp.omega};}
 return {graph:g,n,omega,coupling,scale,mass,evaluate,spectrum,energy,initial,step,meanForce,maxStep:0.1/Math.sqrt(w2+coupling*Math.max(...degree))};
}
function pair(r,options={},actions=[1,0]){if(!Number.isFinite(r)||r<0||actions.length!==2||actions.some(a=>!Number.isFinite(a)||a<0))throw Error('Distance ou actions invalides');const m=model(R.preset('pair'),options),k=m.coupling*Math.exp(-r*r/(2*m.scale**2)),w=[Math.sqrt(m.omega**2-k),Math.sqrt(m.omega**2+k)];return {r,U:dot(actions,w),F:-k*r/(2*m.scale**2)*(actions[0]/w[0]-actions[1]/w[1]),omega:w};}
function triangle(theta,options={},actions=[1,0,0]){if(!(theta>0&&theta<Math.PI))throw Error('Angle invalide');const g=R.graph([[0,0,0],[1,0,0],[Math.cos(theta),Math.sin(theta),0]],[[0,1],[0,2],[1,2]]),m=model(g,options),a=m.meanForce(g.points.flat(),actions);return {theta,U:a.U,torque:-Math.sin(theta)*a.fx[6]+Math.cos(theta)*a.fx[7],omega:a.omega};}
const api={model,pair,triangle};if(typeof module==='object'&&module.exports)module.exports=api;else root.Unitas=api;
})(globalThis);
