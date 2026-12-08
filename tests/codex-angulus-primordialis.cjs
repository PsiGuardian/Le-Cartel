'use strict';
const assert = require('node:assert/strict');
// ANGLE / SYMETRIE: pairwise angular data, not Cartesian state.
function gram(a,b){
  const c=Math.cos(a), s=Math.sin(a), d=Math.cos(b), t=Math.sin(b);
  return [[1,0,c,0],[0,1,0,d],[c,0,1,s*t],[0,d,s*t,1]];
}
function rank(A,eps=1e-10){
  const B=A.map(r=>r.slice()); let r=0;
  for(let j=0;j<B[0].length&&r<B.length;j++){
    let p=r; for(let i=r+1;i<B.length;i++) if(Math.abs(B[i][j])>Math.abs(B[p][j]))p=i;
    if(Math.abs(B[p][j])<=eps)continue;
    [B[p],B[r]]=[B[r],B[p]];
    for(let i=r+1;i<B.length;i++){const f=B[i][j]/B[r][j];for(let k=j;k<B[i].length;k++)B[i][k]-=f*B[r][k];}
    r++;
  }return r;
}
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-12,`${x} != ${y}`);
// Independent coordinate realization is an oracle, not the source of state.
function check(a,b,expected){
  const G=gram(a,b),R=[[1,0,0],[0,1,0],[Math.cos(a),0,Math.sin(a)],[0,Math.cos(b),Math.sin(b)]];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)near(G[i][j],R[i].reduce((z,x,k)=>z+x*R[j][k],0));
  assert.equal(rank(G),expected);
  const det=G[0][0]*G[2][2]-G[0][2]*G[2][0];near(det,Math.sin(a)**2);
  return G;
}
for(let n=0;n<=24;n++)check(n*Math.PI/12,n*Math.PI/12,n%12===0?2:3);
for(let i=0;i<=24;i++)for(let j=0;j<=24;j++)check(i*Math.PI/12,j*Math.PI/12,i%12===0&&j%12===0?2:3);
const G=gram(Math.PI/2,Math.PI/2);near(G[2][3],1);near(G[0][2],0);near(G[1][3],0);
// TEMPS: the geometry is indexed by era, not the chosen duration of an era.
const schedules=[[1,1,1,1,1,1],[0.25,8,2,100,0.5,17]];
const observe=durations=>durations.map((_,n)=>({time:durations.slice(0,n).reduce((a,b)=>a+b,0),G:gram(n*Math.PI/12,n*Math.PI/12)}));
const [a,b]=schedules.map(observe);assert.notEqual(a[5].time,b[5].time);assert.deepEqual(a.map(s=>s.G),b.map(s=>s.G));
console.log('ANGULUS PRIMORDIALIS: 650 angular cases; era 6 orthogonality and independent duration schedules verified. Floating checks, not formal certification.');
