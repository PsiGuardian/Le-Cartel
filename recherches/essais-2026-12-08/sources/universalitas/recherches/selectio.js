'use strict';
(function(root){
// SELECTIO: dimension of the active Gram span, not ambient spacetime.
// Integer energy units; exact safe-integer objective under the admitted range.
const check=(x,min,max,name)=>{if(!Number.isSafeInteger(x)||x<min||x>max)throw new RangeError(name);return x;};
function initial(E=120,lambda=1800,topology='chain'){
 check(E,1,10000,'stock');check(lambda,0,100000000,'coût');if(!['chain','complete'].includes(topology))throw Error('topologie');
 return {E,lambda,topology,active:[0],nodes:[{kind:'origin',e:E}],phi:E*E+lambda,tick:0,events:[],rankHistory:1,reserve:0};
}
function changeCost(s,lambda){check(lambda,0,100000000,'coût');s.phi+=(lambda-s.lambda)*s.active.length;s.lambda=lambda;}
function score(s){return s.active.reduce((v,id)=>v+s.nodes[id].e**2+s.lambda,0);}
// All candidate deltas derive from the same potential. No threshold on E except integer positivity.
function splitDelta(e,lambda){const a=Math.floor(e/2),b=e-a;return e<2?Infinity:lambda-2*a*b;}
function mergeDelta(a,b,lambda){return 2*a*b-lambda;}
function exchangeDelta(a,b){const x=Math.floor((a+b)/2),y=a+b-x;return x*x+y*y-a*a-b*b;}
function candidates(s){const out=[];let evaluated=0;const emit=(kind,i,j,delta)=>{evaluated++;if(delta<0)out.push({kind,i,j,delta});};
 for(let i=0;i<s.active.length;i++){const a=s.nodes[s.active[i]].e;emit('split',i,i,splitDelta(a,s.lambda));const end=s.topology==='chain'?Math.min(i+2,s.active.length):s.active.length;for(let j=i+1;j<end;j++){const b=s.nodes[s.active[j]].e;emit('merge',i,j,mergeDelta(a,b,s.lambda));emit('exchange',i,j,exchangeDelta(a,b));}}
 out.sort((a,b)=>a.delta-b.delta||a.i-b.i||a.j-b.j||a.kind.localeCompare(b.kind));return {moves:out,evaluated};}
function append(s,node){s.nodes.push(node);return s.nodes.length-1;}
function combine(s,i,j){return append(s,{kind:'sum',parents:[i,j],e:s.nodes[i].e+s.nodes[j].e});}
function split(s,parent){const E=s.nodes[parent].e,a=Math.floor(E/2),b=E-a,axis=s.rankHistory++;
 // fresh orthogonal axis u with squared norm a*b/E, stored once.
 const x=append(s,{kind:'child',parent,axis,sign:1,e:a});const y=append(s,{kind:'child',parent,axis,sign:-1,e:b});return [x,y];}
function step(s){const {moves,evaluated}=candidates(s);if(!moves.length)return {changed:false,evaluated,ties:0};const m=moves[0],i=m.i,j=m.j,parents=[s.active[i]],before=s.phi;let children;
 if(m.kind==='split')children=split(s,parents[0]);else {parents.push(s.active[j]);const c=combine(s,...parents);children=m.kind==='merge'?[c]:split(s,c);s.active.splice(j,1);}
 s.active.splice(i,1,...children);s.phi+=m.delta;s.tick++;const event={tick:s.tick,kind:m.kind,parents,children,delta:m.delta,phi:s.phi};s.events.push(event);
 return {changed:true,evaluated,ties:moves.filter(x=>x.delta===m.delta).length,event,before};}
// Integer global optimum over all orthogonal partitions, not constrained by adjacency or event reachability.
function optimum(E,lambda){check(E,1,10000,'stock');check(lambda,0,100000000,'coût');let phi=Infinity,ranks=[];for(let n=1;n<=E;n++){const q=Math.floor(E/n),r=E%n,f=(n-r)*q*q+r*(q+1)**2+lambda*n;if(f<phi){phi=f;ranks=[n];}else if(f===phi)ranks.push(n);}return {phi,ranks};}
const api={initial,changeCost,score,splitDelta,mergeDelta,exchangeDelta,candidates,step,optimum};if(typeof module==='object'&&module.exports)module.exports=api;else root.Selectio=api;
})(globalThis);
