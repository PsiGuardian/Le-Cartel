'use strict';
(function(root){
const C=typeof module==='object'&&module.exports?require('./campus-resonans.js'):root.CampusResonans;
// One internal oscillator per edge; angle is relative to that edge's local axis.
function model({omega=8,scale=.025,stock=.0125,angle=0}={}){
 if(![omega,scale,stock,angle].every(Number.isFinite)||omega<=0||scale<=0||stock<0||angle<0||angle>180)throw Error('Paramètres invalides');
 const c=angle===90?0:Math.cos(angle*Math.PI/180),g=(omega*c/scale)**2,J=stock/omega;
 const freq=d=>Math.hypot(omega,Math.sqrt(g)*d);
 const h=d=>.5*d*d+J*g*d*d/(freq(d)+omega); // stable subtraction
 const e=d=>d+J*g*d/freq(d);
 const slope=d=>1+J*g*omega*omega/freq(d)**3;
 const L=slope(0);
 function inv(v){if(g===0||J===0||v===0)return v;let a=Math.abs(v),lo=a/L,hi=a,x=lo;for(let i=0;i<30;i++){const r=e(x)-a;if(Math.abs(r)<=1e-14*Math.max(1,a))break;if(r>0)hi=x;else lo=x;const y=x-r/slope(x);x=y>lo&&y<hi?y:(lo+hi)/2;}return Math.sign(v)*x;}
 return {omega,scale,stock,angle,g,J,L,freq,h,e,slope,inv};
}
function initialize(g,L,D,{phase=0,alternating=false,B}={}){if(D.length!==g.edges.length||!Number.isFinite(phase))throw Error('Etat invalide');const q=new Float64Array(D.length),p=q.slice();for(let i=0;i<D.length;i++){const w=L.freq(D[i]),a=phase+(alternating&&i%2?Math.PI:0);q[i]=Math.sqrt(2*L.J/w)*Math.cos(a);p[i]=-Math.sqrt(2*L.J*w)*Math.sin(a);}return {D:Float64Array.from(D),B:B?Float64Array.from(B):new Float64Array(g.faces.length),q,p,t:0};}
function energy(L,s){let H=0;for(let i=0;i<s.D.length;i++){const d=s.D[i],w=L.freq(d);H+=.5*(d*d+s.p[i]**2+w*w*s.q[i]**2);}for(const b of s.B)H+=.5*b*b;return H;}
function actions(L,s){return Float64Array.from(s.D,(d,i)=>{const w=L.freq(d);return .5*(s.p[i]**2/w+w*s.q[i]**2);});}
function step(g,L,s,dt){if(!Number.isFinite(dt)||dt<=0)throw Error('pas invalide');const D=s.D.slice(),B=s.B.slice(),q=s.q.slice(),p=s.p.slice();
 function guard(){let maxq=C.maxAbs(q),maxd=C.maxAbs(D);const bound=4*Math.sqrt(1+L.g*maxq*maxq)+L.freq(maxd)+2*Math.sqrt(L.g)*Math.sqrt(maxq*maxd);if(dt*bound>.35)throw Error('pas trop grand pour état local');}
 function kick(h){const E=D.map((d,i)=>d*(1+L.g*q[i]*q[i])),v=C.curl(g,E);for(let i=0;i<B.length;i++)B[i]+=h*v[i];for(let i=0;i<p.length;i++)p[i]-=h*L.freq(D[i])**2*q[i];}
 guard();kick(dt/2);const u=C.adjoint(g,B);for(let i=0;i<D.length;i++){D[i]-=dt*u[i];q[i]+=dt*p[i];}guard();kick(dt/2);return {D,B,q,p,t:s.t+dt};}
// Two neutral, transverse unit dipoles; orientation of second reversed by sign.
function dipoles(g,d,sign=1){if(!Number.isInteger(d)||d<2||d%2||d>g.n-3||![1,-1].includes(sign))throw Error('dipôles invalides');const a=new Float64Array(g.N),b=a.slice(),c=g.center;for(const [v,x,k] of [[a,c-d/2,1],[b,c+d/2,sign]]){v[g.ix(x,c,c)]=k;v[g.ix(x,c+1,c)]=-k;}return {a,b,rho:a.map((x,i)=>x+b[i])};}
function neutralExperiment(g,L,d,sign,opts={tol:1e-8}){const {a,b,rho}=dipoles(g,d,sign),A=C.solve(g,a,L,opts),B=C.solve(g,b,L,opts),AB=C.solve(g,rho,L,opts);return {interaction:AB.energy-A.energy-B.energy,energy:AB.energy,residual:Math.max(A.residual,B.residual,AB.residual),converged:A.converged&&B.converged&&AB.converged};}
const api={model,initialize,energy,actions,step,dipoles,neutralExperiment};if(typeof module==='object'&&module.exports)module.exports=api;else root.Polaritas=api;
})(globalThis);
