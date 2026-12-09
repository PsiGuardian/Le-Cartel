'use strict';
(function(root){
const N=typeof module==='object'&&module.exports?require('./nodus.js'):root.Nodus;
function lab(opts={}){
 const L=N.lab(opts), {d,m}=L, pts=d.g.points,cache=new Map();
 function prepare({stock=48,designTime=3,designOmega=1,designDt=.02,cut=2,phaseNoise=0,seed=1,target=[0,0,0],kind='focused'}={}){
  if(![stock,designTime,designOmega,designDt,cut,phaseNoise].every(Number.isFinite)||stock<=0||designTime<=0||designTime>10||designDt<=0||designDt>.02||designOmega<=0||!Number.isInteger(cut)||cut<2||phaseNoise<0||phaseNoise>Math.PI||!Number.isInteger(seed)||!Array.isArray(target)||target.length!==3||!['focused','outgoing','scrambled','direct'].includes(kind))throw Error('Paramètres de préparation invalides');
  const probe=d.index(...target);if(target.some(x=>Math.abs(x)+cut+1>(d.side-1)/2))throw Error('Cible trop proche du bord');
  if(kind==='direct')return m.initial({stock,index:probe,phase:Math.PI/2});
  const key=JSON.stringify([target,designTime,designOmega,designDt]);let wave=cache.get(key);
  if(!wave){const lm=N.lab({...opts,beta:0,omega:designOmega}).m;let s=lm.initial({stock:1,index:probe,phase:Math.PI/2});const steps=Math.ceil(designTime/designDt);for(let i=0;i<steps;i++)s=lm.step(s,designTime/steps);wave={q:s.q,p:s.p};if(cache.size>=4)cache.delete(cache.keys().next().value);cache.set(key,wave);}
  const base=m.initial({stock:1,index:probe}),q=wave.q.slice(),p=wave.p.map(x=>kind==='outgoing'?x:-x);let rng=seed>>>0;function rand(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296;}
  for(let i=0;i<m.n;i++){
   if(pts[i].reduce((a,x,j)=>a+Math.abs(x-target[j]),0)<=cut){q[i]=p[i]=0;continue;}
   const a=(2*rand()-1)*(kind==='scrambled'?Math.PI:phaseNoise),c=Math.cos(a),s=Math.sin(a),v=q[i],w=p[i]/designOmega;q[i]=v*c-w*s;p[i]=designOmega*(v*s+w*c);
  }
  let lo=0,hi=1;const p2=p.reduce((a,v)=>a+v*v,0),energy=a=>m.evaluate(base.x,q.map(v=>a*v)).V+p2*a*a/2;
  if(!(energy(1)>0))throw Error('Onde préparée vide');while(energy(hi)<stock){hi*=2;if(!Number.isFinite(hi))throw Error('Normalisation impossible');}for(let i=0;i<54;i++){const a=(lo+hi)/2;if(energy(a)<stock)lo=a;else hi=a;}const a=(lo+hi)/2;
  return {...base,q:q.map(v=>a*v),p:p.map(v=>a*v)};
 }
 function observer(s0,{threshold=.2,dominance=.8,radius=1.01}={}){
  if(!(threshold>0&&threshold<=1&&dominance>0&&dominance<=1&&Number.isFinite(radius)&&radius>0))throw Error('Critère invalide');const e0=m.energy(s0),eligible=e0.local.map((v,i)=>v<=e0.total*1e-12&&pts[i].every(x=>Math.abs(x)<(d.side-1)/2)?1:0);
  // Exact statistics over the entire observation window for all eligible sites.
  const stats=[],half=(d.side-1)/2,reach=Math.min(2*half,Math.ceil(radius));for(let i=0;i<m.n;i++)if(eligible[i]){const region=[],[x,y,z]=pts[i];for(let a=Math.max(-half,x-reach);a<=Math.min(half,x+reach);a++)for(let b=Math.max(-half,y-reach);b<=Math.min(half,y+reach);b++)for(let c=Math.max(-half,z-reach);c<=Math.min(half,z+reach);c++)if(Math.hypot(a-x,b-y,c-z)<=radius)region.push(d.index(a,b,c));stats.push({peak:i,region,min:Infinity,sum:0,hits:0,max:0});}
  let count=0,last=null;
  function observe(s){const {local,H}=L.snapshot(s);let peak=0;for(let i=1;i<m.n;i++)if(local[i]>local[peak])peak=i;count++;
   for(const a of stats){let f=0;for(const j of a.region)f+=local[j]/H;a.sum+=f;a.min=Math.min(a.min,f);a.max=Math.max(a.max,f);if(peak===a.peak)a.hits++;}last=s.t;return {peak,position:pts[peak],fraction:local[peak]/H,eligible:!!eligible[peak],H};}
  function result(){return {count,to:last,candidates:count?stats.filter(a=>a.hits>0).map(a=>({position:pts[a.peak],peak:a.peak,mean:a.sum/count,min:a.min,max:a.max,persistence:a.hits/count,passes:a.min>=threshold&&a.hits/count>=dominance})).sort((a,b)=>b.persistence-a.persistence||b.mean-a.mean):[]};}
  return {observe,result,eligible};
 }
 return {...L,prepare,observer};
}
const api={lab};if(typeof module==='object'&&module.exports)module.exports=api;else root.Convergentia=api;
})(globalThis);
