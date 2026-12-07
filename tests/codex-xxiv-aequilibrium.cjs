'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n);
 const configs=[
 {name:"chain",c:[1n,1n,1n,1n],edges:[[0,1,1n],[1,2,1n],[2,3,1n]],components:[[0,1,2,3]]},
 {name:"cycle",c:[1n,1n,1n,1n],edges:[[0,1,1n],[1,2,1n],[2,3,1n],[3,0,1n]],components:[[0,1,2,3]]},
 {name:"weighted",c:[1n,2n,3n,2n],edges:[[0,1,1n],[1,2,2n],[2,3,1n],[3,0,1n]],components:[[0,1,2,3]]},
 {name:"disconnected",c:[1n,2n,3n,2n],edges:[[0,1,1n],[2,3,2n]],components:[[0,1],[2,3]]}
 ];
 let count=0,trajectories=0;
 for(const {c,edges,components} of configs){
  const C=sum(c),degree=c.map((_,i)=>sum(edges.filter(([u,v])=>i===u||i===v).map(e=>e[2])));
  assert(degree.every((d,i)=>d<8n*c[i]),"strict CFL");
  const stock=x=>sum(x.map((v,i)=>c[i]*v));
  const variance=x=>sum(components.map(ids=>{const m=sum(ids.map(i=>c[i])),s=sum(ids.map(i=>c[i]*x[i]));return m*sum(ids.map(i=>c[i]*x[i]*x[i]))-s*s;}));
  for(let mask=0;mask<256;mask++){
   let x=Array.from({length:4},(_,i)=>BigInt((mask>>(2*i))&3)),den=1n;
   const totals=components.map(ids=>sum(ids.map(i=>c[i]*x[i])));
   for(let n=0;n<16;n++){
    const L=Array(4).fill(0n),out=Array(4).fill(0n);
    for(const [i,j,w] of edges){const f=w*(x[i]-x[j]);L[i]+=f;L[j]-=f;if(f>0n)out[i]+=f;else out[j]-=f;}
    assert(out.every((v,i)=>v<=8n*c[i]*x[i]),"causal budget");
    const y=x.map((v,i)=>48n*v-(6n/c[i])*L[i]);
    assert(y.every(v=>v>=0n),"positivity");
    assert(stock(y)===48n*stock(x),"total");
    assert(components.every((ids,k)=>sum(ids.map(i=>c[i]*y[i]))===totals[k]*den*48n),"component total");
    assert(variance(y)<=48n**2n*variance(x),"dispersion");
    if(edges.some(([i,j])=>x[i]!==x[j]))assert(variance(y)<48n**2n*variance(x),"strict decrease");
    else assert(y.every((v,i)=>v===48n*x[i]),"stationary");
    const D=sum(edges.map(([i,j,w])=>w*(x[i]-x[j])**2n));
    // weighted norm change, exact denominator 48^2: -2h D + h²||C^-1 Lx||_C²
    const rhs=-576n*D+sum(L.map((v,i)=>36n/c[i]*v*v));
    assert(sum(y.map((v,i)=>c[i]*v*v))-2304n*sum(x.map((v,i)=>c[i]*v*v))===rhs,"dissipation identity");
    x=y;den*=48n;count++;
   } trajectories++;
  }
 }
 // Two-node eigenmode: h=k/4 and multiplier (4-2k)/4.
 const regimes=[];
 for(let k=1n;k<=5n;k++){let x=[8n,0n],den=1n;for(let n=0;n<8;n++){const y=[(4n-k)*x[0]+k*x[1],k*x[0]+(4n-k)*x[1]];assert(y[0]+y[1]===32n*den,"pair total");assert(y[0]-y[1]===(4n-2n*k)*(x[0]-x[1]),"pair multiplier");if(k<=4n)assert(y.every(v=>v>=0n),"pair positivity");x=y;den*=4n;}regimes.push({h:Number(k)/4,final:x.map(v=>Number(v)/Number(den))});}
 return {trajectories,steps:count,regimeChecks:40,regimes};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`AEQUILIBRIUM: ${r.trajectories} trajectories, ${r.steps} exact steps, ${r.regimeChecks} two-node regime checks.`);
