'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const D=require('../recherches/dimensio.js');
const H=[1,0,0,0],V=[0,1,0,0],U=[0,0,1,0],W=[0,0,0,1],O=[0,0,0,0];
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} != ${y}`);
test('rank and determinant across 3125 angle/correlation cases',()=>{
 for(let a=0;a<=360;a+=15)for(let b=0;b<=360;b+=15)for(const r of [-1,-.5,0,.5,1]){
  const g=D.geometry(a,b,r),openA=a%180!==0,openB=b%180!==0;
  assert.equal(g.rank,2+Number(openA||openB)+Number(openA&&openB&&Math.abs(r)<1));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)near(g.gram[i][j],g.factor[i].reduce((s,v,k)=>s+v*g.factor[j][k],0));
  near(g.determinant,(Math.sin(a*Math.PI/180)*Math.sin(b*Math.PI/180))**2*(1-r*r));
 }
});
test('era 6, distances, surfaces and volumes',()=>{
 const g=D.geometry(90,90);near(D.distance(g,U,W),0);near(D.distance(g,H,V),Math.SQRT2);near(D.area(g,H,U),1);near(D.volume(g,H,V,U),1);
 const folded=D.geometry(0,0);near(D.distance(folded,H,U),0);near(D.area(folded,H,U),0);near(D.volume(folded,H,V,U),0);
 const anti=D.geometry(90,90,-1);near(D.distance(anti,U,W),2);assert.equal(D.geometry(90,90,0).rank,4);
});
test('distance and wedge measure across 625 configurations',()=>{
 for(let a=0;a<=360;a+=15)for(let b=0;b<=360;b+=15){const g=D.geometry(a,b);near(D.distance(g,O,U),1);near(D.area(g,H,U),Math.abs(Math.sin(a*Math.PI/180)));near(D.volume(g,H,V,W),Math.abs(Math.sin(b*Math.PI/180)));}
});
test('independent durations, reversal, and immutable input',()=>{
 let a=D.start(),b=D.start();const initial=JSON.stringify(a);
 const next=D.advance(a,1);assert.equal(JSON.stringify(a),initial);assert.equal(next.era,1);
 for(let i=0;i<6;i++){a=D.advance(a,1);b=D.advance(b,i+2);}
 assert.notEqual(a.time,b.time);assert.deepEqual(D.geometry(a.alpha,a.beta),D.geometry(b.alpha,b.beta));
 const folded=D.advance(a,1,-90,-90);assert.equal(D.geometry(folded.alpha,folded.beta).rank,2);assert.equal(folded.history[6].alpha,90);assert.equal(folded.era,7);
});
test('bounded inputs and near-degeneracy',()=>{
 assert.throws(()=>D.geometry(0,0,1.1));assert.throws(()=>D.geometry(Infinity,0));assert.throws(()=>D.advance(D.start(),0));assert.throws(()=>D.advance({...D.start(),time:1e20},1));assert.throws(()=>D.realize(D.geometry(0,0),[1,2,3]));
 assert.equal(D.geometry(1e-12,0).rank,3);assert.equal(D.geometry(-1e-16,0).rank,3);assert.equal(D.geometry(0,180).rank,2);
});
