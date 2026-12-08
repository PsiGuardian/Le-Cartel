'use strict';
(function(){
const I=typeof module==='object'&&module.exports?require('./interactio.js'):globalThis.Interactio;
const C=typeof module==='object'&&module.exports?require('./campus.js'):globalThis.Campus;
const check=(v,m)=>{if(!v)throw new RangeError(m);};
const LIMIT=128;
function create(size=8,periodic=false,preset='pulse',amplitude=4){
 check([4,8,12].includes(size)&&typeof periodic==='boolean'&&['pulse','gradient','flat','zero'].includes(preset)&&Number.isInteger(amplitude)&&amplitude>=0&&amplitude<=24,'Configuration invalide');
 check(preset!=='flat'||periodic,'La couture plate exige un réseau périodique');
 const nodes=[],edges=[],faces=[],points=[],edgePositions=[],facePositions=[],n=periodic?size:size+1;
 const id=(x,y)=>(x%n)+':'+(y%n),eid=(k,x,y)=>k+id(x,y);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){nodes.push({id:id(x,y),phase:0n});points.push([x,y]);}
 const edge=(k,x,y)=>{const a=k==='x'?1:0,b=1-a;edges.push({id:eid(k,x,y),from:id(x,y),to:id(x+a,y+b),angle:0n});edgePositions.push([x,y,x+a,y+b]);};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(periodic||x<size)edge('x',x,y);if(periodic||y<size)edge('y',x,y);}
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){faces.push({id:id(x,y),boundary:[[eid('x',x,y),1],[eid('y',x+1,y),1],[eid('x',x,y+1),-1],[eid('y',x,y),-1]]});facePositions.push([x,y]);}
 const graph={modulus:360n,nodes,edges},model=C.compile(graph,faces),a=BigInt(amplitude),A=edges.map(e=>preset==='pulse'&&e.id===eid('x',Math.floor(size/2),Math.floor(size/2))?a:preset==='flat'&&e.id.startsWith('x'+(size-1)+':')?a:0n);
 if(preset==='gradient'){const d=C.gradient(model,points.map(([x,y])=>a*BigInt(x+2*y)));A.splice(0,A.length,...d);}
 const initial=C.state(model,{A});return {size,periodic,preset,amplitude,graph,faces,model,points,edgePositions,facePositions,state:initial,initialTotal:C.observe(model,initial).total};
}
function advance(lab,damp=false){check(lab.state.tick<BigInt(LIMIT),'Budget expérimental atteint');return {...lab,state:C.step(lab.model,lab.state,{damp})};}
function changeGauge(lab){return {...lab,state:C.gauge(lab.model,lab.state,lab.points.map(([x,y])=>BigInt(x+2*y)))};}
function report(lab){const o=C.observe(lab.model,lab.state);return {...o,conserved:o.total.n*lab.initialTotal.d===lab.initialTotal.n*o.total.d,gaussZero:o.gauss.every(v=>v.n===0n),flat:o.B.every(v=>v===0n),periodicCirculation:lab.periodic?{n:lab.graph.edges.reduce((s,e,i)=>s+(e.id.startsWith('x')&&e.id.endsWith(':0')?lab.state.A[i]:0n),0n),d:lab.state.den}:null};}
function relation(ab,bc,ac){const graph={modulus:360n,nodes:[{id:'a',phase:0n},{id:'b',phase:BigInt(ab)},{id:'c',phase:BigInt(ab+bc)}],edges:[{id:'ab',from:'a',to:'b',angle:BigInt(ab)},{id:'bc',from:'b',to:'c',angle:BigInt(bc)},{id:'ac',from:'a',to:'c',angle:BigInt(ac)}]};return I.analyze(graph);}
const api={create,advance,changeGauge,report,relation,LIMIT};
if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.OrigoV3=api;
})();
