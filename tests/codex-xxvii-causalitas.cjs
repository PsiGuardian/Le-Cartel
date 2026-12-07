'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const N=3, edges=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
 const adj=(mask)=>Array.from({length:N},(_,i)=>[i,...edges.filter(([j,k],e)=>k===i&&((mask>>e)&1)).map(([j])=>j)]);
 const propagate=(mask,parents)=>parents.reduce((r,p,i)=>r|(p.some(j=>(mask>>j)&1)?1<<i:0),0);
 const evolve=(x,p)=>p.map(a=>a.reduce((s,j)=>s+x[j],0n));
 const diff=(a,b)=>a.reduce((s,v,i)=>s|(v!==b[i]?1<<i:0),0);
 const back=(mask,p)=>p.reduce((s,a,i)=>s|(((mask>>i)&1)?a.reduce((r,j)=>r|1<<j,0):0),0);
 let cases=0,steps=0,queries=0,skips=0;
 for(let a=0;a<64;a++)for(let b=0;b<64;b++){
 const p=adj(a),q=adj(b);
 const x=[2n,3n,5n],x1=evolve(x,p),x2=evolve(x1,q);
 for(let seed=0;seed<8;seed++){
 const y=x.map((v,i)=>v+BigInt((seed>>i)&1));
 const c1=propagate(seed,p),c2=propagate(c1,q);
 const y1=evolve(y,p),y2=evolve(y1,q);
 assert(diff(x1,y1)===c1&&diff(x2,y2)===c2,"positive linear reachability");
 const incremental=(previous,reference,parents,cone)=>reference.map((v,i)=>((cone>>i)&1)?parents[i].reduce((s,j)=>s+previous[j],0n):v);
 const z1=incremental(y,x1,p,c1),z2=incremental(z1,x2,q,c2);
 assert(diff(z1,y1)===0&&diff(z2,y2)===0,"incremental same-time reuse");
 skips+=6-[c1,c2].reduce((s,c)=>s+((c&1)>0)+((c&2)>0)+((c&4)>0),0);
 for(let i=0;i<N;i++){
 const ancestors=back(back(1<<i,q),p);
 assert(Boolean(ancestors&seed)===Boolean((c2>>i)&1),"forward backward equivalence");queries++;
 }
 cases++;steps+=2;
 }
 }
 // B->C at step 0, A->B at step 1: the static union contains A->C, temporal graph does not.
 const p=adj(1<<3),q=adj(1<<0);
 assert(propagate(propagate(1,p),q)===3,"wrong temporal order");
 // Cancellation: a reachable output is unchanged for perturbations with opposite signs.
 const f=x=>x[0]+x[1];
 assert(f([1n,-1n])===f([0n,0n]),"cancellation");
 // Dynamic selector: selected dependency changes, but selector is a causal input itself.
 const select=(s,a,b)=>s?a:b;
 assert(select(0,7n,3n)!==select(1,7n,3n),"selector dependency");
 // Ordinary evolution unaffected by the perturbation still changes with time.
 assert(evolve([2n,3n,5n],adj(1<<0))[1]===5n,"not quiescence");
 return {cases,steps,queries,skips};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`CAUSALITAS: ${r.cases} temporal cases; ${r.steps} exact steps; ${r.queries} ancestor queries; ${r.skips} reusable output evaluations.`);
