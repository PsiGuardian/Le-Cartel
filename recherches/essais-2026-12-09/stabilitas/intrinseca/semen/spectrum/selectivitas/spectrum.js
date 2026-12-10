'use strict';
(function(root){
// Analytic modal witnesses. Frequencies f are cycles/unit time; g is angular rate.
// No spatial propagation, no cosmological identification.
const Oscillatio=typeof module==='object'&&module.exports?require('./oscillatio.js'):root.Oscillatio;
const TAU=2*Math.PI;
function finite(...a){if(!a.every(Number.isFinite))throw Error('Paramètres non finis');}
function nonnegative(...a){finite(...a);if(a.some(x=>x<0))throw Error('Paramètres négatifs');}
function gap(fa,fb,ba,bb){nonnegative(fa,fb,ba,bb);return Math.abs(fb-fa)-(ba+bb)/2;}
function receiver(df,T){finite(df,T);if(T<=0)throw Error('Durée positive requise');const amplitude=Oscillatio.windowResponse(Math.abs(df),T);return {amplitude,power:amplitude**2,bound:df===0?1:Math.min(1,1/(Math.PI*Math.abs(df)*T))};}
// i z' = [[-delta/2,g],[g,delta/2]] z; common carrier removed.
function pair(df,g,t){finite(df,g,t);if(t<0)throw Error('Temps négatif');const d=TAU*df,s=Math.hypot(d,2*g);if(s===0)return {a:1,b:0,max:0,period:null,action:1};const max=(2*g/s)**2,phase=s*t/2,b=max*Math.sin(phase)**2,a=Math.cos(phase)**2+(d/s)**2*Math.sin(phase)**2;return {a,b,max,period:TAU/s,action:a+b};}
// Quartic resonant mixing: H_int=g(b² conj(a) conj(c)+conj(b)² a c).
// Rotating frame: a=c=e^(-i*pi/4)*sqrt(S/2), b=sqrt(N-S). Seed fraction in sidebands.
function triplet(g,t,seed=.01,N=1){nonnegative(g,t,seed,N);if(seed>1||N===0)throw Error('Action ou graine invalide');let fraction=seed;if(seed>0&&seed<1){const logit=Math.log(seed)-Math.log1p(-seed)+2*g*N*t;fraction=logit>=0?1/(1+Math.exp(-logit)):Math.exp(logit)/(1+Math.exp(logit));}const S=N*fraction,B=N*(1-fraction);return {a:S/2,b:B,c:S/2,fraction,action:S+B,difference:0};}
// Independent phase symmetry conserves each action but cross-phase modulation remains.
function phaseRates(wa,wb,chi,Ia,Ib){finite(wa,wb,chi);nonnegative(Ia,Ib);return [wa+chi*Ib,wb+chi*Ia];}
// Bloch spectrum of alternating inertias with identical springs and onsite pulsation w0.
function diatomic(theta,m,M,k=1,w0=1){finite(theta,m,M,k,w0);if(m<=0||M<=0||k<=0||w0<0)throw Error('Réseau invalide');const sum=k*(1/m+1/M),disc=Math.hypot(k*(1/m-1/M),2*k*Math.cos(theta/2)/Math.sqrt(m*M));const upper=sum+disc,lower=4*k*k*Math.sin(theta/2)**2/(m*M*upper);return [Math.sqrt(w0*w0+lower),Math.sqrt(w0*w0+upper)];}
function bands(m,M,k=1,w0=1){const z=diatomic(0,m,M,k,w0),p=diatomic(Math.PI,m,M,k,w0);const low=[z[0],p[0]],high=[p[1],z[1]];return {low,high,gap:Math.max(0,high[0]-low[1])};}
const api={gap,receiver,pair,triplet,phaseRates,diatomic,bands};if(typeof module==='object'&&module.exports)module.exports=api;else root.Spectrum=api;
})(globalThis);
