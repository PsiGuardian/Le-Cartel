'use strict';
(function(root){
const N=typeof module==='object'&&module.exports?require('./nexus.js'):root.Nexus;
// Observer only: no modifications to field equations or numerical stencil.
function lab(options={}){
 const d=N.domain(options), m=d.model, n=m.n, xyz=d.g.points, core=[],inside=new Set(),adj=Array.from({length:n},()=>[]);
 for(const e of m.edges){adj[e.i].push(e.j);adj[e.j].push(e.i);}
 for(let i=0;i<n;i++)if(Math.hypot(...xyz[i])<=1.01){core.push(i);inside.add(i);}
 const regions=d.markers.map(i=>[i,...adj[i]].filter(j=>!inside.has(j)));
 const used=new Set();for(const r of regions)for(const i of r){if(used.has(i))throw Error('Régions sources superposées');used.add(i);}
 function initial({stock=12,pattern='coherent',phase=0,seed='shell'}={}){
  if(seed==='shell')return d.initial({stock,pattern,phase});
  if(seed==='center')return m.initial({stock,index:d.probe,phase:Math.PI/2});
  if(seed==='uniform')return m.initial({stock,kind:'uniform',phase:Math.PI/2});
  throw Error('Condition initiale inconnue');
 }
 function snapshot(s){const o=d.observe(s),e=o.local,H=o.total;let sum2=0,peak=-1,interiorPeak=-1,interiorMax=-1,meanQ=0,meanP=0,meanQ2=0;for(let i=0;i<n;i++){sum2+=e[i]**2;meanQ+=s.q[i];meanP+=s.p[i];meanQ2+=s.q[i]**2;if(peak<0||e[i]>e[peak])peak=i;if(!used.has(i)&&e[i]>interiorMax){interiorMax=e[i];interiorPeak=i;}}
 const weights=regions.map(r=>r.reduce((a,i)=>a+e[i],0)/H),centroids=regions.map((r,j)=>{let v=[0,0,0],E=0;for(const i of r){E+=e[i];for(let a=0;a<3;a++)v[a]+=e[i]*xyz[i][a];}return E?v.map(x=>x/E):xyz[d.markers[j]].slice();});
 const sep=centroids.length===2?Math.hypot(...centroids[0].map((x,i)=>x-centroids[1][i])):null;
 return {t:s.t,H,center:o.center/H,inner:o.inner/H,sources:weights.reduce((a,b)=>a+b,0),weights,centroids,sep,participation:H*H/sum2,peak,peakFraction:e[peak]/H,interiorPeak,interiorFraction:interiorMax/H,centerQ:s.q[d.probe],sourceQ:s.q[d.markers[0]],globalQ:meanQ/n,globalP:meanP/n,rmsQ:Math.sqrt(meanQ2/n),current:d.current(s,core),local:e};}
 function summarize(samples){if(!samples.length)throw Error('Fenêtre vide');const mean=k=>samples.reduce((a,s)=>a+s[k],0)/samples.length,min=k=>Math.min(...samples.map(s=>s[k])),max=k=>Math.max(...samples.map(s=>s[k]));
 function frequency(key){const peak=Math.max(...samples.map(s=>Math.abs(s[key]))),ref=Math.max(...samples.map(s=>s.rmsQ));if(peak<=1e-10*Math.max(ref,1e-30))return null;const z=[];for(let i=1;i<samples.length;i++){const a=samples[i-1],b=samples[i];if(a[key]<0&&b[key]>=0)z.push(a.t+(b.t-a.t)*(-a[key])/(b[key]-a[key]));}return z.length>=3?2*Math.PI*(z.length-1)/(z.at(-1)-z[0]):null;}
 const modes=new Map();for(const s of samples)modes.set(s.peak,(modes.get(s.peak)||0)+1);const dominant=[...modes].sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0];
 const c0=samples[0],c1=samples.at(-1);let net=0;for(let i=1;i<samples.length;i++)net+=(samples[i].t-samples[i-1].t)*(samples[i].current+samples[i-1].current)/2;
 return {from:c0.t,to:c1.t,count:samples.length,center:mean('center'),inner:mean('inner'),minInner:min('inner'),maxInner:max('inner'),sources:mean('sources'),participation:mean('participation'),peak:dominant[0],peakPosition:xyz[dominant[0]],peakPersistence:dominant[1]/samples.length,omegaCenter:frequency('centerQ'),omegaSource:frequency('sourceQ'),omegaGlobal:frequency('globalQ'),maxCenterQ:Math.max(...samples.map(s=>Math.abs(s.centerQ))),meanRms:mean('rmsQ'),netCurrent:net,deltaCore:c1.H*c1.inner-c0.H*c0.inner,sepMean:c0.sep===null?null:mean('sep'),sepMin:c0.sep===null?null:min('sep'),sepMax:c0.sep===null?null:max('sep')};}
 function sample(s){const {local,...o}=snapshot(s);return o;}
 return {d,m,core,regions,initial,snapshot,sample,summarize};
}
function classify(w,{threshold=.2,dominance=.8}={}){if(!w||!Number.isFinite(w.minInner)||!Number.isFinite(w.peakPersistence)||!(threshold>0&&threshold<=1)||!(dominance>0&&dominance<=1))throw Error('Critère invalide');return w.minInner>=threshold&&w.peakPersistence>=dominance&&Math.hypot(...w.peakPosition)<=1.01;}
const api={lab,classify};if(typeof module==='object'&&module.exports)module.exports=api;else root.Nodus=api;
})(globalThis);
