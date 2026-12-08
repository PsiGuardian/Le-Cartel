'use strict';
(function(){
// Geometric hypothesis: bisect the active segment, rotate its distal half.
const LIMIT=32,UNIT=1n<<BigInt(LIMIT);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
function initial(){return {tick:0,active:0,segments:[{id:0,parent:null,a:[0n,0n],b:[UNIT,0n],energy:UNIT}],events:[]};}
function divide(s,turn=1){
 if(turn!==1&&turn!==-1)throw new RangeError('Sens invalide');
 if(s.tick>=LIMIT)throw new RangeError('Budget expérimental atteint');
 const p=s.segments.find(v=>v.id===s.active),v=sub(p.b,p.a),half=v.map(x=>x/2n),mid=add(p.a,half),rot=[-BigInt(turn)*half[1],BigInt(turn)*half[0]],e=p.energy/2n,id=2*s.tick+1;
 const kept={id,parent:p.id,a:p.a,b:mid,energy:e},child={id:id+1,parent:p.id,a:mid,b:add(mid,rot),energy:e};
 return {tick:s.tick+1,active:child.id,segments:s.segments.flatMap(x=>x.id===p.id?[kept,child]:[x]),events:[...s.events,{parent:p.id,kept:kept.id,child:child.id,turn,energyBefore:p.energy,energyAfter:[e,e]}]};
}
function observe(s){const energy=s.segments.reduce((a,p)=>a+p.energy,0n),length=s.segments.reduce((a,p)=>{const [x,y]=sub(p.b,p.a);return a+(x<0n?-x:x)+(y<0n?-y:y);},0n);return {energy,length,conserved:energy===UNIT&&length===UNIT};}
const api={initial,divide,observe,UNIT,LIMIT};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.OrigoDivision=api;
})();
