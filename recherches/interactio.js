'use strict';
(function(){
// INTERACTIO I: discrete relational model; no physical force law.
const check=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
const integer=x=>typeof x==='bigint';
const mod=(x,m)=>(x%m+m)%m;
function analyze({modulus,nodes,edges}){
 check(integer(modulus)&&modulus>1n&&Array.isArray(nodes)&&nodes.length>0&&Array.isArray(edges),'invalid graph');
 const phases=new Map(),adj=new Map(),ids=new Set();
 for(const n of nodes){check(typeof n.id==='string'&&n.id.length>0&&!phases.has(n.id)&&integer(n.phase),'invalid node');phases.set(n.id,mod(n.phase,modulus));adj.set(n.id,[]);}
 const es=edges.map(e=>{check(typeof e.id==='string'&&e.id.length>0&&!ids.has(e.id)&&adj.has(e.from)&&adj.has(e.to)&&e.from!==e.to&&integer(e.angle),'invalid edge');ids.add(e.id);const a=mod(e.angle,modulus);adj.get(e.from).push([e.to,a]);adj.get(e.to).push([e.from,-a]);return {...e,angle:a};});
 const potential=new Map();let components=0;
 for(const id of phases.keys()){if(potential.has(id))continue;components++;potential.set(id,0n);const queue=[id];for(let i=0;i<queue.length;i++){const u=queue[i];for(const [v,a] of adj.get(u)){if(potential.has(v))continue;potential.set(v,mod(potential.get(u)+a,modulus));queue.push(v);}}}
 const relations=es.map(e=>({id:e.id,residual:mod(phases.get(e.to)-phases.get(e.from)-e.angle,modulus),closure:mod(e.angle+potential.get(e.from)-potential.get(e.to),modulus)}));
 return {components,cycleRank:es.length-nodes.length+components,relations,local:relations.every(e=>e.residual===0n),globallyCompatible:relations.every(e=>e.closure===0n),potential};
}
function gauge(graph,offsets){analyze(graph);const m=graph.modulus,chi=id=>{const x=offsets.get(id)??0n;check(integer(x),'invalid gauge');return x;};return {...graph,nodes:graph.nodes.map(n=>({...n,phase:mod(n.phase+chi(n.id),m)})),edges:graph.edges.map(e=>({...e,angle:mod(e.angle+chi(e.to)-chi(e.from),m)}))};}
// Gross withdrawals are simultaneous; loss is credited to a separate stock.
function transfer(state,moves,duration){
 check(integer(state.time)&&state.time>=0n&&integer(state.reserve)&&state.reserve>=0n&&state.stocks instanceof Map&&integer(duration)&&duration>0n&&Array.isArray(moves),'invalid ledger');
 for(const v of state.stocks.values())check(integer(v)&&v>=0n,'invalid stock');
 const debit=new Map(),credit=new Map();let transmitted=0n;
 const add=(m,k,v)=>m.set(k,(m.get(k)??0n)+v);
 for(const {from,to,amount,loss} of moves){check(from!==to&&state.stocks.has(from)&&state.stocks.has(to)&&integer(amount)&&integer(loss)&&amount>=0n&&loss>=0n&&loss<=amount,'invalid transfer');add(debit,from,amount);add(credit,to,amount-loss);transmitted+=loss;}
 for(const [id,d] of debit)check(d<=state.stocks.get(id),'insufficient initial stock');
 const stocks=new Map([...state.stocks].map(([id,v])=>[id,v-(debit.get(id)??0n)+(credit.get(id)??0n)]));
 return {time:state.time+duration,reserve:state.reserve+transmitted,stocks};
}
function scaleLedger(state,energy,time){check(integer(energy)&&energy>0n&&integer(time)&&time>0n,'invalid scale');transfer(state,[],1n);return {time:state.time*time,reserve:state.reserve*energy,stocks:new Map([...state.stocks].map(([k,v])=>[k,v*energy]))};}
const total=s=>[...s.stocks.values()].reduce((a,b)=>a+b,s.reserve);
const api={analyze,gauge,transfer,scaleLedger,total};
if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.Interactio=api;
})();
