'use strict';
(function(root){
// Two unit-inertia oscillators; dimensionless pedagogical model, not gravity.
const tau=2*Math.PI;
function model({f0=1,f1=2,coupling=4,displacement=[1,0],velocity=[0,0]}={}){
 if(![f0,f1,coupling,...displacement,...velocity].every(Number.isFinite)||f0<=0||f1<=0||coupling<0||displacement.length!==2||velocity.length!==2)throw Error('Paramètres invalides');
 const k0=(tau*f0)**2,k1=(tau*f1)**2,a=k0+coupling,b=k1+coupling;
 const h=Math.atan2(-2*coupling,a-b)/2;
 const modes=[[Math.cos(h),Math.sin(h)],[-Math.sin(h),Math.cos(h)]];
 const dot=(u,v)=>u[0]*v[0]+u[1]*v[1];
 const eigen=modes.map(u=>a*u[0]**2+b*u[1]**2-2*coupling*u[0]*u[1]);
 const omega=eigen.map(Math.sqrt),q0=modes.map(u=>dot(u,displacement)),v0=modes.map(u=>dot(u,velocity));
 function sample(t){if(!Number.isFinite(t))throw Error('Temps invalide');let q=[0,0],v=[0,0];for(let j=0;j<2;j++){const w=omega[j],c=Math.cos(w*t),s=Math.sin(w*t),x=q0[j]*c+v0[j]*s/w,y=-w*q0[j]*s+v0[j]*c;for(let i=0;i<2;i++){q[i]+=modes[j][i]*x;v[i]+=modes[j][i]*y;}}
 const local=[(v[0]**2+k0*q[0]**2)/2,(v[1]**2+k1*q[1]**2)/2],link=coupling*(q[0]-q[1])**2/2;return {q,v,local,link,total:local[0]+local[1]+link};}
 return {frequencies:omega.map(w=>w/tau).sort((a,b)=>a-b),bound:[Math.min(f0,f1),Math.sqrt(Math.max(k0,k1)+2*coupling)/tau],sample};
}
function windowResponse(f,T){if(!Number.isFinite(f)||!Number.isFinite(T)||f<0||T<0)throw Error('Fenêtre invalide');const z=Math.PI*f*T;return z===0?1:Math.abs(Math.sin(z)/z);}
// Gain of a unit-mass oscillator forced by unit amplitude harmonic force.
function gain(f,f0,gamma){if(![f,f0,gamma].every(Number.isFinite)||f<0||f0<=0||gamma<=0)throw Error('Paramètres invalides');const w=tau*f,w0=tau*f0;return 1/Math.hypot(w0*w0-w*w,2*gamma*w);}
const api={model,windowResponse,gain};if(typeof module==='object'&&module.exports)module.exports=api;else root.Oscillatio=api;
})(globalThis);
