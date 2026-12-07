'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
 const data={2:{c:[2,-2],s:[0,0],l:[0,4]},3:{c:[2,-1,-1],s:[0,1,-1],l:[0,3,3]},4:{c:[2,0,-2,0],s:[0,1,0,-1],l:[0,2,4,2]},6:{c:[2,1,-1,-2,-1,1],s:[0,1,1,0,-1,-1],l:[0,1,3,4,3,1]}};
 const basis=n=>Array.from({length:Math.floor(n/2)+1},(_,k)=>{
  const d=data[n],make=a=>Array.from({length:n},(_,i)=>BigInt(a[(k*i)%n])),l=BigInt(d.l[k]);
  return k===0||2*k===n?[{v:make(d.c),l}]:[{v:make(d.c),l},{v:make(d.s),l}];
 }).flat();
 const tuples=ns=>ns.reduce((a,n)=>a.flatMap(t=>Array.from({length:n},(_,i)=>[...t,i])),[[]]);
 let basisPairs=0,grids=0,modes=0,fields=0,sharp=0,floatModes=0,fftOracle=0,maxFloatError=0;
 for(const n of [2,3,4,6]){
  const B=basis(n);assert(B.length===n,"basis dimension");
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert(i===j?dot(B[i].v,B[j].v)>0n:dot(B[i].v,B[j].v)===0n,"real Fourier basis");basisPairs++;}
 }
 for(let d=1;d<=3;d++)for(const sizes of tuples(Array(d).fill(4)).map(t=>t.map(i=>[2,3,4,6][i]))){
  const coords=tuples(sizes),N=coords.length,weights=sizes.map((_,j)=>BigInt((j+1)**2));
  const idx=t=>t.reduce((s,v,j)=>s*sizes[j]+v,0);
  const links=coords.map(t=>sizes.map((n,j)=>[-1,1].map(s=>idx(t.map((v,k)=>k===j?(v+s+n)%n:v)))));
  const A=p=>p.map((v,i)=>sum(weights.map((w,j)=>w*(2n*v-p[links[i][j][0]]-p[links[i][j][1]]))));
  const B=sizes.map(basis);
  const min=weights.map((w,j)=>w*BigInt(data[sizes[j]].l[1])).reduce((a,b)=>a<b?a:b);
  const max=sum(weights.map((w,j)=>w*BigInt(Math.max(...data[sizes[j]].l))));
  let foundMin=null,foundMax=0n,kernel=0;
  for(const k of tuples(sizes)){
   const v=coords.map(t=>t.reduce((s,x,j)=>s*B[j][k[j]].v[x],1n));
   const l=sum(k.map((x,j)=>weights[j]*B[j][x].l)),r=A(v);
   assert(v.some(x=>x!==0n)&&r.every((x,i)=>x===l*v[i]),"tensor eigenmode");
   if(l===0n)kernel++;else if(foundMin===null||l<foundMin)foundMin=l;
   if(l>foundMax)foundMax=l;
   if(l===min||l===max){
    assert(dot(r,r)===l*l*dot(v,v)&&dot(v,r)*l===dot(r,r),"sharp bounds");sharp++;
   }modes++;
  }
  assert(kernel===1&&foundMin===min&&foundMax===max,"spectral extremes");
  for(let seed=0;seed<8;seed++){
   const p=coords.map((t,i)=>BigInt((i*i+seed*(i+3)+t.reduce((a,b)=>a+b,0)*7)%19-9));
   const q=p.map(v=>BigInt(N)*v-sum(p)),r=A(q),P=dot(q,q),R=dot(r,r),E=dot(q,r);
   assert(sum(r)===0n&&sum(q)===0n,"compatibility and gauge");
   assert(min*min*P<=R&&R<=max*max*P,"pressure residual bounds");
   assert(min*E<=R&&R<=max*E&&E>=0n,"velocity residual bounds");
   assert(min*P<=E&&E<=max*P,"Rayleigh bounds");
   const gradEnergy=sum(q.map((v,i)=>sum(weights.map((w,j)=>w*(q[links[i][j][1]]-v)**2n))));
   assert(gradEnergy===E,"discrete gradient energy");fields++;
  }grids++;
 }
 for(let n=2;n<=64;n++)for(let k=0;k<n;k++){
  const h=1/n,l=4/(h*h)*Math.sin(Math.PI*k/n)**2;
  for(let i=0;i<n;i++){
   const v=j=>Math.cos(2*Math.PI*k*((j+n)%n)/n);
   const actual=(2*v(i)-v(i-1)-v(i+1))/(h*h);
   const error=Math.abs(actual-l*v(i))/(4/(h*h));
   assert(error<2e-13,"general trigonometric eigenmode");maxFloatError=Math.max(maxFloatError,error);
  }floatModes++;
 }
 // Direct DFT oracle (not an FFT benchmark); solve A p=b in the zero-mean gauge.
 for(const sizes of [[5,7],[5,4,3],[8,7,5]]){
  const coords=tuples(sizes),N=coords.length,hs=sizes.map((n,j)=>(j+1)/n),idx=t=>t.reduce((s,v,j)=>s*sizes[j]+v,0);
  const p=coords.map((t,i)=>Math.sin(i*1.17)+Math.cos(i*.39)),mean=p.reduce((a,b)=>a+b,0)/N,q=p.map(v=>v-mean);
  const b=q.map((v,i)=>sizes.reduce((s,n,j)=>s+(2*v-q[idx(coords[i].map((x,k)=>k===j?(x+1)%n:x))]-q[idx(coords[i].map((x,k)=>k===j?(x+n-1)%n:x))])/(hs[j]**2),0));
  const phase=(k,t)=>2*Math.PI*k.reduce((s,v,j)=>s+v*t[j]/sizes[j],0);
  const coeff=coords.map(k=>{
   const l=k.reduce((s,v,j)=>s+4/(hs[j]**2)*Math.sin(Math.PI*v/sizes[j])**2,0);
   if(l===0)return [0,0];
   let re=0,im=0;for(let i=0;i<N;i++){const a=phase(k,coords[i]);re+=b[i]*Math.cos(a);im-=b[i]*Math.sin(a);}
   return [re/(N*l),im/(N*l)];
  });
  for(let i=0;i<N;i++){let x=0;for(let j=0;j<N;j++){const a=phase(coords[j],coords[i]);x+=coeff[j][0]*Math.cos(a)-coeff[j][1]*Math.sin(a);}
   assert(Math.abs(x-q[i])<1e-10,"direct Fourier solution");fftOracle++;
  }
 }
 return {basisPairs,grids,modes,fields,sharp,floatModes,fftOracle,maxFloatError};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log('SPECTRUM:',r);
