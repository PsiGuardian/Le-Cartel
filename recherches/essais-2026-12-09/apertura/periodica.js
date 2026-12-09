'use strict';
(function(root){
const A=typeof module==='object'&&module.exports?require('./apertura.js'):root.Apertura;
// Harmonic balance of the existing fixed-domain field, restricted to cubic symmetry.
// This is an initializer/orbit search, not a second time integrator.
function solveLinear(a,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(a[j][i])>Math.abs(a[p][i]))p=j;if(Math.abs(a[p][i])<1e-13)throw Error('Jacobienne singulière');[a[i],a[p]]=[a[p],a[i]];[b[i],b[p]]=[b[p],b[i]];for(let j=i+1;j<n;j++){const c=a[j][i]/a[i][i];if(!c)continue;for(let k=i+1;k<n;k++)a[j][k]-=c*a[i][k];b[j]-=c*b[i];a[j][i]=0;}}const x=new Float64Array(n);for(let i=n-1;i>=0;i--){let v=b[i];for(let j=i+1;j<n;j++)v-=a[i][j]*x[j];x[i]=v/a[i][i];}return x;}
function search({side=7,omega=1,beta=8,kappa=1,frequency=6,harmonics=7,tolerance=1e-11}={}){
 if(!Number.isInteger(side)||side<3||side>9||side%2!==1||!Number.isInteger(harmonics)||harmonics<1||harmonics>9||!Number.isFinite(beta)||beta<=0||!Number.isFinite(omega)||omega<=0||!Number.isFinite(kappa)||kappa<0||!Number.isFinite(frequency)||frequency<=Math.sqrt(omega*omega+12*kappa)||!Number.isFinite(tolerance)||tolerance<=0)throw Error('Paramètres de recherche périodique invalides');
 const d=A.domain(side,{omega,beta,kappa}),pts=d.g.points,groups=[],map=new Map(),key=p=>p.map(Math.abs).sort((a,b)=>a-b).join(','),ids=pts.map((p,i)=>{const k=key(p);if(!map.has(k)){map.set(k,groups.length);groups.push({representative:i,neighbors:new Map(),degree:0});}return map.get(k);}),center=ids[d.index(0,0,0)],g=groups.length,L=harmonics,n=g*L,ns=4*(2*L-1)+4;
 for(const e of d.m.edges)for(const [i,j] of [[e.i,e.j],[e.j,e.i]]){const c=groups[ids[i]];if(i!==c.representative)continue;c.degree++;c.neighbors.set(ids[j],(c.neighbors.get(ids[j])??0)+1);}
 const basis=Array.from({length:ns},(_,j)=>Array.from({length:L},(_,h)=>Math.cos((2*h+1)*2*Math.PI*j/ns))),freq2=Array.from({length:L},(_,h)=>((2*h+1)*frequency)**2),maxabs=a=>a.reduce((m,v)=>Math.max(m,Math.abs(v)),0);
 function residual(a,k,withJac=false){const f=new Float64Array(n),J=withJac?Array.from({length:n},()=>new Float64Array(n)):null;for(let i=0;i<g;i++){const c=groups[i],off=i*L;for(let h=0;h<L;h++){const r=off+h;f[r]=(freq2[h]-omega*omega-k*c.degree)*a[r];if(J)J[r][r]=freq2[h]-omega*omega-k*c.degree;for(const [j,w] of c.neighbors){f[r]+=k*w*a[j*L+h];if(J)J[r][j*L+h]+=k*w;}}for(const b of basis){let q=0;for(let h=0;h<L;h++)q+=a[off+h]*b[h];const v=-2*beta*q*q*q/ns,df=-6*beta*q*q/ns;for(let h=0;h<L;h++){f[off+h]+=v*b[h];if(J)for(let l=0;l<L;l++)J[off+h][off+l]+=df*b[h]*b[l];}}}return {f,J,error:maxabs(f)};}
 let a=new Float64Array(n);a[center*L]=Math.sqrt(4*(frequency*frequency-omega*omega)/(3*beta));const stages=[];
 for(let t=0;t<=8;t++){const k=kappa*t/8;let it=0;for(;it<25;it++){const r=residual(a,k,true);if(r.error<tolerance)break;const delta=solveLinear(r.J,r.f.map(x=>-x));let f=1,accepted=false;while(f>=1/1024){const next=a.map((v,i)=>v+f*delta[i]);if(residual(next,k).error<r.error){a=next;accepted=true;break;}f/=2;}if(!accepted)throw Error('Recherche périodique non convergée');}const err=residual(a,k).error;if(err>=tolerance)throw Error('Résidu Fourier trop élevé');stages.push({k,iterations:it,residual:err});}
 const q=Float64Array.from(ids,i=>{let v=0;for(let h=0;h<L;h++)v+=a[i*L+h];return v;}),p=new Float64Array(q.length),s={q,p,x:Float64Array.from(pts.flat()),P:new Float64Array(3*q.length),t:0};
 // Independent residual including omitted harmonics, evaluated through actual force API.
 let maxDefect=0;for(let t=0;t<ns;t++){const b=basis[t],qt=Float64Array.from(ids,i=>{let v=0;for(let h=0;h<L;h++)v+=a[i*L+h]*b[h];return v;}),f=d.m.evaluate(s.x,qt).fq;for(let i=0;i<qt.length;i++){let dd=0;for(let h=0;h<L;h++)dd-=freq2[h]*a[ids[i]*L+h]*b[h];maxDefect=Math.max(maxDefect,Math.abs(dd-f[i]));}}
 return {d,s,period:2*Math.PI/frequency,frequency,groups:g,harmonics,stages,maxDefect,coefficients:a};
}
const api={search};if(typeof module==='object'&&module.exports)module.exports=api;else root.Periodica=api;
})(globalThis);
