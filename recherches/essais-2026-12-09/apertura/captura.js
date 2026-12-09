'use strict';
(function(root){
const C=typeof module==='object'&&module.exports?require('./convergentia.js'):root.Convergentia;
function lab(options={}){
 const L=C.lab(options),{m,d}=L,points=d.g.points,adj=Array.from({length:m.n},()=>[]);
 for(const e of m.edges){adj[e.i].push(e.j);adj[e.j].push(e.i);}
 const region=i=>[i,...adj[i]];
 function prepare({targets=[[0,0,0]],stock=96,...opts}={}){
  if(!Array.isArray(targets)||targets.length<1||targets.length>4||!Number.isFinite(stock)||stock<=0)throw Error('Préparation invalide');
  if(targets.length===1)return L.prepare({...opts,stock,target:targets[0]});
  if(opts.kind==='direct')throw Error('Excitation directe multiple non prise en charge');
  const ids=targets.map(p=>d.index(...p));if(new Set(ids).size!==ids.length)throw Error('Cibles dupliquées');
  const waves=targets.map(target=>L.prepare({...opts,stock:stock/targets.length,target}));
  const q=new Float64Array(m.n),p=new Float64Array(m.n),cut=opts.cut??2;
  for(const s of waves)for(let i=0;i<m.n;i++){q[i]+=s.q[i];p[i]+=s.p[i];}
  for(let i=0;i<m.n;i++)if(targets.some(t=>points[i].reduce((a,v,k)=>a+Math.abs(v-t[k]),0)<=cut))q[i]=p[i]=0;
  const base=waves[0],p2=p.reduce((a,v)=>a+v*v,0),energy=a=>m.evaluate(base.x,q.map(v=>v*a)).V+a*a*p2/2;
  if(!(energy(1)>0))throw Error('Préparation vide');let lo=0,hi=1;while(energy(hi)<stock){hi*=2;if(!Number.isFinite(hi))throw Error('Normalisation impossible');}for(let i=0;i<54;i++){const a=(lo+hi)/2;if(energy(a)<stock)lo=a;else hi=a;}const a=(lo+hi)/2;return {...base,q:q.map(v=>v*a),p:p.map(v=>v*a)};
 }
 function detector(s0,{threshold=.2,dominance=.8,minPeak=.002,maxCenters=8}={}){
  if(![threshold,dominance,minPeak].every(v=>Number.isFinite(v)&&v>0&&v<=1)||!Number.isInteger(maxCenters)||maxCenters<1||maxCenters>64)throw Error('Critère invalide');
  const e0=m.energy(s0),eligible=e0.local.map((v,i)=>points[i].every(x=>Math.abs(x)<(d.side-1)/2)&&region(i).every(j=>e0.local[j]<=1e-12*e0.total)?1:0),stats=Array.from(eligible,(v,i)=>v?{i,min:Infinity,sum:0,max:0,hits:0}:null).filter(Boolean);let count=0;
  function observe(s,e=m.energy(s)){
   if(!(e.total>0))throw Error('Énergie non positive');const a=e.local,peaks=[];
   // Local maxima, independent of target. Tie-break only for exact equal adjacent energies.
   for(const v of stats){const i=v.i;let f=0;for(const j of region(i))f+=a[j]/e.total;v.min=Math.min(v.min,f);v.max=Math.max(v.max,f);v.sum+=f;if(a[i]/e.total>=minPeak&&adj[i].every(j=>a[i]>a[j]||(a[i]===a[j]&&i<j)))peaks.push({i,position:points[i],fraction:f,peak:a[i]/e.total});}
   peaks.sort((a,b)=>b.peak-a.peak||a.i-b.i);const chosen=[],used=new Set();for(const p of peaks){const r=region(p.i);if(r.some(j=>used.has(j)))continue;chosen.push(p);for(const j of r)used.add(j);if(chosen.length>=maxCenters)break;}
   const hits=new Set(chosen.map(p=>p.i));for(const v of stats)if(hits.has(v.i))v.hits++;count++;return chosen;
  }
  function result(){return {count,candidates:count?stats.filter(v=>v.hits).map(v=>({i:v.i,position:points[v.i],mean:v.sum/count,min:v.min,max:v.max,persistence:v.hits/count,passes:v.min>=threshold&&v.hits/count>=dominance})).sort((a,b)=>b.persistence-a.persistence||b.mean-a.mean):[]};}
  return {observe,result,eligible};
 }
 function localFlux(s,ids){return flux(m,s,ids);}
 function reverseLocal(s,ids){const p=s.p.slice();for(const i of new Set(ids)){if(!Number.isInteger(i)||i<0||i>=m.n)throw Error('Indice invalide');p[i]=-p[i];}return {...s,p};}
 return {...L,prepare,region,detector,flux:localFlux,reverseLocal};
}
function spectrum(samples,dt){if(!Array.isArray(samples)||samples.length<8||!samples.every(Number.isFinite)||!Number.isFinite(dt)||dt<=0)throw Error('Signal invalide');const n=samples.length,mean=samples.reduce((a,b)=>a+b,0)/n,x=samples.map((v,i)=>(v-mean)*(.5-.5*Math.cos(2*Math.PI*i/(n-1)))),bins=[];for(let k=1;k<=Math.floor(n/2);k++){let re=0,im=0;for(let i=0;i<n;i++){const a=2*Math.PI*k*i/n;re+=x[i]*Math.cos(a);im-=x[i]*Math.sin(a);}bins.push({omega:2*Math.PI*k/(n*dt),power:(re*re+im*im)*(2*k===n?1:2)});}const total=bins.reduce((a,b)=>a+b.power,0);return {resolution:2*Math.PI/(n*dt),bins,dominant:total?bins.reduce((a,b)=>b.power>a.power?b:a).omega:null,above:cut=>total?bins.filter(b=>b.omega>cut).reduce((a,b)=>a+b.power,0)/total:0};}
function flux(m,s,ids){const set=new Set(ids);for(const i of set)if(!Number.isInteger(i)||i<0||i>=m.n)throw Error('Indice invalide');let incoming=0,outgoing=0;for(const e of m.edges){const a=set.has(e.i),b=set.has(e.j);if(a===b)continue;const j=e.k*(s.q[e.i]-s.q[e.j])*(s.p[e.i]+s.p[e.j])/2*(b?1:-1);if(j>=0)incoming+=j;else outgoing-=j;}return {incoming,outgoing,net:incoming-outgoing};}
const api={lab,spectrum,flux};if(typeof module==='object'&&module.exports)module.exports=api;else root.Captura=api;
})(globalThis);
