'use strict';
(function(root){
const S=typeof module==='object'&&module.exports?require('./spectrum.js'):root.Spectrum;
const TAU=2*Math.PI,mod=(a,n)=>((a%n)+n)%n;
function int(x){if(!Number.isSafeInteger(x))throw Error('Entier sûr requis');return x;}
function size(n){int(n);if(n<2||n>128)throw Error('Taille 2–128');return n;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a;}
function labels(n,L){size(n);if(!Array.isArray(L)||!L.length)throw Error('Modes requis');return L.map(x=>mod(int(x),n));}
function allowed(n,plus,minus){size(n);let s=0;for(const x of plus)s=mod(s+mod(int(x),n),n);for(const x of minus)s=mod(s-mod(int(x),n),n);return s===0;}
function order(n,a,b){[a,b]=labels(n,[a,b]);return n/gcd(n,Math.abs(a-b));}
function closure(n,L){L=labels(n,L);let d=n;for(const l of L)d=gcd(d,Math.abs(l-L[0]));return Array.from({length:n},(_,i)=>i).filter(i=>mod(i-L[0],d)===0);}
// Fourier coefficient of a perturbed angular orbit. Uniform weights, exact zero decision separate.
function angular(n,s,offsets){size(n);int(s);if(!Array.isArray(offsets)||offsets.length!==n||!offsets.every(Number.isFinite))throw Error('Angles invalides');let re=0,im=0,mean=0;for(let j=0;j<n;j++){let t=s*(TAU*j/n+offsets[j]);re+=Math.cos(t)/n;im+=Math.sin(t)/n;mean+=Math.abs(offsets[j])/n;}const symmetric=mod(s,n)===0;return {re,im,magnitude:Math.hypot(re,im),symmetric,bound:symmetric?1:Math.min(1,Math.abs(s)*mean)};}
// Local Hamiltonian H= sum_k omega_k |a_k|² + lambda/2 sum_j |psi_j|^4 + sum_j V_j |psi_j|².
// psi = unitary inverse DFT(a). Split into exact onsite and circulant flows, Strang order 2.
function ring(n,{carrier=1,kappa=1,lambda=8,defect=0,harmonic=1}={}){size(n);int(harmonic);if(![carrier,kappa,lambda,defect].every(Number.isFinite)||kappa<0||lambda<0)throw Error('Paramètres invalides');
 const c=new Float64Array(n*n),s=new Float64Array(n*n),w=new Float64Array(n),V=new Float64Array(n);for(let k=0;k<n;k++){w[k]=carrier+4*kappa*Math.sin(Math.PI*k/n)**2;V[k]=defect*Math.cos(TAU*mod(harmonic,n)*k/n);for(let j=0;j<n;j++){let t=TAU*k*j/n;c[k*n+j]=Math.cos(t)/Math.sqrt(n);s[k*n+j]=Math.sin(t)/Math.sqrt(n);}}
 function transform(z,inverse,out=new Float64Array(2*n)){for(let k=0;k<n;k++){let x=0,y=0;for(let j=0;j<n;j++){let a=c[k*n+j],b=s[k*n+j]*(inverse?1:-1);x+=a*z[2*j]-b*z[2*j+1];y+=b*z[2*j]+a*z[2*j+1];}out[2*k]=x;out[2*k+1]=y;}return out;}
 function initial(modes){const a=new Float64Array(2*n);for(const {k,action,phase=0} of modes){int(k);if(k<0||k>=n||!Number.isFinite(action)||action<0||!Number.isFinite(phase))throw Error('Mode invalide');if(a[2*k]||a[2*k+1])throw Error('Mode dupliqué');a[2*k]=Math.sqrt(action)*Math.cos(phase);a[2*k+1]=Math.sqrt(action)*Math.sin(phase);}return {a,t:0};}
 const sq=(a,j)=>a[2*j]**2+a[2*j+1]**2;
 function observe(st){const a=st.a,psi=transform(a,true),actions=Array.from(w,(_,j)=>sq(a,j));let H=0,N=0;for(let j=0;j<n;j++){let I=sq(psi,j);N+=actions[j];H+=w[j]*actions[j]+lambda/2*I*I+V[j]*I;}return {actions,N,H,site:Array.from(w,(_,j)=>sq(psi,j))};}
 function rotate(a,j,theta){let x=a[2*j],y=a[2*j+1],c=Math.cos(theta),s=Math.sin(theta);a[2*j]=c*x+s*y;a[2*j+1]=c*y-s*x;}
 function step(st,dt){if(!Number.isFinite(dt)||dt===0)throw Error('Pas non nul requis');const a=st.a.slice();for(let j=0;j<n;j++)rotate(a,j,w[j]*dt/2);const p=transform(a,true);for(let j=0;j<n;j++)rotate(p,j,(V[j]+lambda*sq(p,j))*dt);transform(p,false,a);for(let j=0;j<n;j++)rotate(a,j,w[j]*dt/2);return {a,t:st.t+dt};}
 return {n,w,V,initial,observe,step,transform};
}
// Weyl lower bound on squared-frequency gap, for mass-normalized Hermitian stiffness perturbation.
function protection(m,M,eta,k=1,w0=1){if(!Number.isFinite(eta)||eta<0)throw Error('Norme invalide');const B=S.bands(m,M,k,w0),u=B.high[0]**2,l=B.low[1]**2;return {gap:B.gap,squaredGap:u-l,squaredBound:Math.max(0,u-l-2*eta),frequencyBound:Math.max(0,Math.sqrt(Math.max(0,u-eta))-Math.sqrt(l+eta)),certified:u-l>2*eta};}
// Two-mode quartic mixed coefficient for unitary inverse DFT, distinct modes.
function quartic(n,a,b,lambda){[a,b]=labels(n,[a,b]);if(a===b||!Number.isFinite(lambda))throw Error('Modes distincts requis');return {cross:2*lambda/n,exchange:allowed(n,[a,a],[b,b])?lambda/(2*n):0,degree:2*order(n,a,b)};}
const api={allowed,order,closure,angular,ring,protection,quartic};if(typeof module==='object'&&module.exports)module.exports=api;else root.Selectivitas=api;
})(globalThis);
