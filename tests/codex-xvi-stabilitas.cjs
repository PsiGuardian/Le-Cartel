'use strict';
const assert = require('node:assert/strict');
const perms = [];
for (const sign of [1,-1]) for (let k=0;k<6;k++)
  perms.push([0,...Array.from({length:6},(_,i)=>1+((sign*i+k)%6+6)%6)]);
const initial = [5n,1n,0n,0n,0n,0n,0n];
const invariant = (x,p)=>x.every((v,i)=>v===x[p[i]]);
const full = x=>x.map((v,i)=>i===0?2n*v+x.slice(1).reduce((a,b)=>a+b,0n):5n*v+x[0]+x[1+(i-1+5)%6]+x[1+(i-1+1)%6]);
const reduced = ([c,a,b,d,e])=>[2n*c+a+2n*b+2n*d+e,5n*a+c+2n*b,5n*b+c+a+d,5n*d+c+b+e,5n*e+c+2n*d];
assert.equal(perms.filter(p=>invariant([6n,0n,0n,0n,0n,0n,0n],p)).length,12);
const residual=perms.filter(p=>invariant(initial,p));
assert.equal(residual.length,2);
let x=initial,y=[5n,1n,0n,0n,0n],den=1n;
for(let n=0;n<=32;n++){
  const [c,a,b,d,e]=y;
  assert.deepEqual(x,[c,a,b,d,e,d,b]);
  assert.equal(x.reduce((a,b)=>a+b,0n),6n*den);
  assert.ok(x.every(v=>v>=0n));
  assert.ok(residual.every(p=>invariant(x,p)));
  assert.equal(perms.filter(p=>invariant(x,p)).length,2);
  x=full(x);y=reduced(y);den*=8n;
}
console.log('STABILITAS: 33/33 exact states; positivity, energy, residual symmetry verified.');
