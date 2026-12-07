'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const N=6, perms=[];
 for(const sign of [1,-1])for(let k=0;k<N;k++)perms.push(Array.from({length:N},(_,i)=>((sign*i+k)%N+N)%N));
 const candidates=perms.flatMap(p=>perms.map(q=>[...p,...q.map(i=>i+N)]));
 const adjacent=(i,j,coupled)=> i!==j && (Math.floor(i/N)===Math.floor(j/N)? [1,N-1].includes((i-j+N)%N):coupled&&i%N===j%N);
 const sym=c=>candidates.filter(p=>p.every((pi,i)=>p.every((pj,j)=>adjacent(i,j,c)===adjacent(pi,pj,c))));
 const sym0=sym(false),sym1=sym(true);
 assert(sym0.length===144,"independent group");assert(sym1.length===12,"coupled group");
 const full=(x,c)=>x.map((v,i)=>{let sum=0n,k=0n;for(let j=0;j<12;j++)if(adjacent(i,j,c)){sum+=x[j];k++}return (4n-k)*v+sum});
 const one=(a,b,c)=>c?[3n*a+b,a+3n*b]:[4n*a,4n*b];
 const ring=(x,y)=>[x[0]+2n*x[1]+y[0],x[1]+x[0]+x[2]+y[1],x[2]+x[1]+x[3]+y[2],x[3]+2n*x[2]+y[3]];
 const lift4=x=>[x[0],x[1],x[2],x[3],x[2],x[1]];
 const cases=[
 {name:"independent",c:false,x:[...Array(6).fill(1n),...Array(6).fill(0n)],y:[1n,0n],step:y=>one(...y,false),lift:y=>[...Array(6).fill(y[0]),...Array(6).fill(y[1])],sy:144},
 {name:"coupled",c:true,x:[...Array(6).fill(1n),...Array(6).fill(0n)],y:[1n,0n],step:y=>one(...y,true),lift:y=>[...Array(6).fill(y[0]),...Array(6).fill(y[1])],sy:12},
 {name:"perturbed-coupled",c:true,x:[2n,1n,1n,0n,1n,1n,...Array(6).fill(0n)],y:[2n,1n,1n,0n,0n,0n,0n,0n],step:y=>[...ring(y.slice(0,4),y.slice(4)),...ring(y.slice(4),y.slice(0,4))],lift:y=>[...lift4(y.slice(0,4)),...lift4(y.slice(4))],sy:2}
 ];
 let count=0;const rows=[];
 for(const c of cases){let x=c.x,y=c.y,den=1n;const group=(c.c?sym1:sym0).filter(p=>x.every((v,i)=>v===x[p[i]]));assert(group.length===c.sy,c.name+" initial symmetry");for(let n=0;n<=32;n++){assert(x.every((v,i)=>v===c.lift(y)[i]),c.name+" equality "+n);assert(x.reduce((a,b)=>a+b,0n)===6n*den,"total");assert(x.every(v=>v>=0n),"positivity");assert(group.every(p=>x.every((v,i)=>v===x[p[i]])),"symmetry");if([0,1,2,8,32].includes(n))rows.push({case:c.name,n,y:y.map(v=>Number(v)/Number(den))});x=full(x,c.c);y=c.step(y);den*=4n;count++;}}
 return {count,independentSymmetries:sym0.length,coupledSymmetries:sym1.length,rows};
}
const r=qualify((condition,message)=>assert.ok(condition,message));
console.log(`COMPOSITIO: ${r.count}/99 exact states; conservation, positivity and symmetries verified.`);
