'use strict';
(function(){
// CAMPUS: oriented incidence and exact noncompact quadratic field dynamics.
const I=typeof module==='object'&&module.exports?require('./interactio.js'):globalThis.Interactio;
const check=(v,m)=>{if(!v)throw new RangeError(m);},abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const frac=(n,d=1n)=>{check(d>0n,'positive denominator required');const g=gcd(n,d);return {n:n/g,d:d/g};};
const add=(a,b)=>frac(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>add(a,{n:-b.n,d:b.d});
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),zeros=n=>Array(n).fill(0n);
const mod=(a,m)=>(a%m+m)%m;
function compile(graph,faces,{substeps=8n}={}){
 const report=I.analyze(graph);check(Array.isArray(faces)&&typeof substeps==='bigint'&&substeps>0n,'invalid campus');
 const nodes=graph.nodes.map(n=>n.id),nodeIndex=new Map(nodes.map((id,i)=>[id,i])),edges=graph.edges.map(e=>({id:e.id,from:nodeIndex.get(e.from),to:nodeIndex.get(e.to)})),edgeIndex=new Map(edges.map((e,i)=>[e.id,i])),ids=new Set(),degree=zeros(edges.length);
 const fs=faces.map(f=>{check(typeof f.id==='string'&&!ids.has(f.id)&&Array.isArray(f.boundary)&&f.boundary.length>=3,'invalid face');ids.add(f.id);const seen=new Set(),terms=f.boundary.map(([id,s])=>{const i=edgeIndex.get(id);check(i!==undefined&&(s===1||s===-1)&&!seen.has(i),'invalid face edge');seen.add(i);degree[i]++;return [i,BigInt(s)];});
 const ends=terms.map(([i,s])=>s===1n?[edges[i].from,edges[i].to]:[edges[i].to,edges[i].from]);check(ends.every((p,i)=>p[1]===ends[(i+1)%ends.length][0])&&new Set(ends.map(p=>p[0])).size===ends.length,'face must be a simple closed cycle');return {id:f.id,terms};});
 const row=fs.reduce((m,f)=>Math.max(m,f.terms.length),0),col=degree.reduce((m,x)=>x>m?x:m,0n),bound=BigInt(row)*col;
 check(bound<4n*substeps*substeps,'unstable step bound');
 return {nodes,edges,faces:fs,substeps,bound,cycleRank:report.cycleRank,modulus:graph.modulus};
}
const gradient=(m,x)=>m.edges.map(e=>x[e.to]-x[e.from]);
const curl=(m,a)=>m.faces.map(f=>f.terms.reduce((s,[i,k])=>s+k*a[i],0n));
function adjoint(m,b){const r=zeros(m.edges.length);m.faces.forEach((f,j)=>f.terms.forEach(([i,k])=>r[i]+=k*b[j]));return r;}
function divergence(m,e){const r=zeros(m.nodes.length);m.edges.forEach((v,i)=>{r[v.from]-=e[i];r[v.to]+=e[i];});return r;}
function holonomy(graph,faces){const m=compile(graph,faces),r=I.analyze(graph),values=curl(m,graph.edges.map(e=>e.angle)).map(x=>mod(x,graph.modulus));return {faces:m.faces.map((f,i)=>({id:f.id,angle:values[i]})),flat:values.every(x=>x===0n),globallyCompatible:r.globallyCompatible};}
function state(m,{A=zeros(m.edges.length),E=zeros(m.edges.length),den=1n,tick=0n,reserve=frac(0n)}={}){
 check([A,E].every(a=>Array.isArray(a)&&a.length===m.edges.length&&a.every(x=>typeof x==='bigint'))&&typeof den==='bigint'&&den>0n&&typeof tick==='bigint'&&tick>=0n&&typeof reserve.n==='bigint'&&typeof reserve.d==='bigint'&&reserve.n>=0n&&reserve.d>0n,'invalid field state');
 const g=[...A,...E,den].reduce(gcd,0n);return {A:A.map(x=>x/g),E:E.map(x=>x/g),den:den/g,tick,reserve:frac(reserve.n,reserve.d)};
}
function observe(m,s){const B=curl(m,s.A),K=adjoint(m,B),q=m.substeps,d=s.den;
 const energy=frac(q*(dot(s.E,s.E)+dot(B,B))-dot(s.E,K),2n*q*d*d);
 return {B,den:d,gauss:divergence(m,s.E).map(x=>frac(x,d)),energy,total:add(energy,s.reserve)};
}
// E at n-1/2, A at n; kick then drift. h=1/substeps.
function step(m,input,{damp=false}={}){const s=state(m,input),q=m.substeps,K=adjoint(m,curl(m,s.A)),v=s.E.map((e,i)=>q*e-K[i]);
 let next=state(m,{A:s.A.map((a,i)=>q*q*a+v[i]),E:v.map(e=>q*e),den:q*q*s.den,tick:s.tick+1n,reserve:s.reserve});
 if(damp){check(divergence(m,next.E).every(x=>x===0n),'damping requires zero Gauss constraint');const before=observe(m,next).energy,K1=adjoint(m,curl(m,next.A));
  // Halve E-h/2 C^T B, not E alone: exact monotone modified energy.
  const r=state(m,{A:next.A.map(a=>4n*q*a),E:next.E.map((e,i)=>2n*q*e+K1[i]),den:4n*q*next.den,tick:next.tick,reserve:next.reserve});
  const loss=sub(before,observe(m,r).energy);check(loss.n>=0n,'negative damping loss');next={...r,reserve:add(r.reserve,loss)};
 }return next;
}
function gauge(m,s,chi){check(Array.isArray(chi)&&chi.length===m.nodes.length&&chi.every(x=>typeof x==='bigint'),'invalid lifted gauge');const d=gradient(m,chi);return state(m,{...s,A:s.A.map((a,i)=>a+s.den*d[i])});}
// Units are external calibrations, not a derivation of physical constants.
function units(m,{length=1n,time=1n,energy=1n}={}){check([length,time,energy].every(x=>typeof x==='bigint'&&x>0n),'invalid units');return {length,stepDuration:frac(time,m.substeps),speedUnit:frac(length,time),energy};}
const api={compile,gradient,curl,adjoint,divergence,holonomy,state,observe,step,gauge,units};
if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.Campus=api;
})();
