'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),C=require('../recherches/constitutio.js');
const ref=process.env.ORIGO_REFERENCE;
test('orthogonal single-origin front agrees with actual V.5.2 in unconstrained interior', {skip:!ref},()=>{
 const O=require(path.resolve(ref)),offset=[20,20,20],p={opening:1,bias:.559,down:1/3,loss:.045,floor:0,interval:1,budget:150000,angle:90,coupling:0,twist:true},s=C.initial({side:40,origins:'one'}),o=O.initial();
 // Test fixture places the sole source in a sufficiently large interior, so no wall acts.
 s.corners[0].p=offset;s.corners[0].sign=[1,1,1];const seed=[...s.front.values()][0];seed.p=offset;s.front=new Map([['0|'+offset.join(',')+'|seed',seed]]);s.vertices=new Map([[offset.join(','),1]]);s.graph={p:new Map([[offset.join(','),offset.join(',')]]),size:new Map([[offset.join(','),1]]),count:1};
 const local=v=>v.map((x,i)=>x-offset[i]),key=(p,d,r)=>[p.join(','),d.join(','),r.join(',')].join('|'),ek=(a,b)=>[a.join(','),b.join(',')].sort().join('|');
 for(let g=1;g<=10;g++){C.step(s,{bias:p.bias,down:p.down,loss:p.loss,floor:0,coupling:'none'});O.advance(o,p);const cf=new Map([...s.front.values()].map(v=>[key(local(v.p),v.d,v.r),v.e]));assert.equal(cf.size,o.front.size);for(const [k,v] of o.front){assert.ok(cf.has(k),k);assert.ok(Math.abs(cf.get(k)-v.e)<1e-12);}const ce=new Set([...s.edges.values()].map(e=>ek(local(e.a),local(e.b))));assert.equal(ce.size,o.edges.size-1);for(const [k,e] of o.edges)if(e.g!==0)assert.ok(ce.has(k));assert.equal(s.boundary,0);}
});
