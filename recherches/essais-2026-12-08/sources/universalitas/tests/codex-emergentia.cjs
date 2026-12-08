'use strict';
// Oracle expérimental exact, sans coordonnées cartésiennes ni dépendance externe.
const {test}=require('node:test');
const assert=require('node:assert/strict');
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('denominator');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>q(-a[0],a[1]);const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const zero=q(0),one=q(1),sum=xs=>xs.reduce(add,zero);const lt=(a,b)=>sub(a,b)[0]<0n;
function rank(M){M=M.map(r=>r.slice());let k=0;for(let j=0;j<M[0].length&&k<M.length;j++){let i=k;while(i<M.length&&!M[i][j][0])i++;if(i===M.length)continue;[M[k],M[i]]=[M[i],M[k]];for(let r=k+1;r<M.length;r++){if(!M[r][j][0])continue;const c=div(M[r][j],M[k][j]);for(let l=j;l<M[r].length;l++)M[r][l]=sub(M[r][l],mul(c,M[k][l]));}k++;}return k;}
function initial(){return {G:[[one]],active:[0],R:zero,tick:0};}
// Hypothèse expérimentale: innovation orthogonale à TOUT l'espace ancien.
function split(s,i,p,r=one){assert(s.active.includes(i));assert(lt(zero,p)&&lt(p,one));assert(lt(zero,r)&&!lt(one,r));const G=s.G,n=G.length,b=sub(one,p),e=G[i][i],r2=mul(r,r),c=mul(r,p),d=mul(r,b);const a=G.map(row=>mul(c,row[i])),z=G.map(row=>mul(d,row[i]));const ea=mul(mul(r2,p),e),eb=mul(mul(r2,b),e);return {G:[...G.map((row,j)=>[...row,a[j],z[j]]),[...a,ea,zero],[...z,zero,eb]],active:[...s.active.filter(j=>j!==i),n,n+1],R:add(s.R,mul(sub(one,r2),e)),tick:s.tick+1};}
const total=s=>add(s.R,sum(s.active.map(i=>s.G[i][i])));
function squareNorm(G,coeff){return sum(G.flatMap((row,i)=>row.map((v,j)=>mul(mul(coeff[i],v),coeff[j]))));}
function verifySplit(s,t,i,p,r){const n=s.G.length,e=s.G[i][i];assert.deepEqual(t.G.slice(0,n).map(row=>row.slice(0,n)),s.G);assert.deepEqual(t.G[n][n+1],zero);assert.deepEqual(t.G[n][n],mul(mul(mul(r,r),p),e));const c=Array(n+2).fill(zero);c[i]=neg(r);c[n]=one;c[n+1]=one;assert.deepEqual(squareNorm(t.G,c),zero);assert.deepEqual(total(s),total(t));assert.equal(rank(t.G),rank(s.G)+1);}
test('1 → 2 → 3 et arrêt par seuil (sans perte)',()=>{let s=initial();const t=split(s,0,q(3,4));verifySplit(s,t,0,q(3,4),one);const u=split(t,1,q(1,2));verifySplit(t,u,1,q(1,2),one);assert.equal(rank(u.G),3);assert.deepEqual(u.active.map(i=>u.G[i][i]),[q(1,4),q(3,8),q(3,8)]);assert(u.active.every(i=>lt(u.G[i][i],q(1,2))));assert.deepEqual(total(u),one);});
test('bilan avec dissipation et état terminal',()=>{let s=initial();const r=q(4,5);const t=split(s,0,q(3,4),r);verifySplit(s,t,0,q(3,4),r);const u=split(t,1,q(1,2),r);verifySplit(t,u,1,q(1,2),r);assert.deepEqual(u.active.map(i=>u.G[i][i]),[q(4,25),q(96,625),q(96,625)]);assert.deepEqual(u.R,q(333,625));assert(u.active.every(i=>lt(u.G[i][i],q(2,5))));});
test('équivariance du partage : permutation des enfants',()=>{for(const r of [one,q(4,5)])for(let a=1;a<10;a++){const p=q(a,10),s=initial(),t=split(s,0,p,r),u=split(s,0,sub(one,p),r),perm=[0,2,1];assert.deepEqual(t.G,u.G.map((_,i)=>perm.map(j=>u.G[perm[i]][j])));}});
test('même bilan, autre rang : innovation dans le plan ancien',()=>{const G=[[one,zero,q(1,2),q(1,2)],[zero,one,q(1,2),q(-1,2)],[q(1,2),q(1,2),q(1,2),zero],[q(1,2),q(-1,2),zero,q(1,2)]];assert.equal(rank(G),2);assert.deepEqual(squareNorm(G,[q(-1),zero,one,one]),zero);assert.deepEqual(add(G[2][2],G[3][3]),one);const t=split({G:[[one,zero],[zero,one]],active:[0,1],R:zero,tick:0},0,q(1,2));assert.equal(rank(t.G),3);});
test('pas de rang 3 privilégié : croissance de rang et bilan exact',()=>{let s=initial();for(let j=0;j<12;j++){const i=s.active.at(-1),p=q(2,3),r=q(4,5),t=split(s,i,p,r);verifySplit(s,t,i,p,r);s=t;}assert.equal(rank(s.G),13);assert.deepEqual(total(s),one);});
test('borne de profondeur : stock <= E0 (3/4)^d',()=>{let s=initial();let depth=0,cap=one;while(!lt(cap,q(1,8))){cap=mul(cap,q(3,4));depth++;}assert.equal(depth,8);for(let n=0;n<depth;n++){const eligible=s.active.filter(i=>!lt(s.G[i][i],q(1,8)));for(const i of eligible)s=split(s,i,q(3,4));}assert(s.active.every(i=>lt(s.G[i][i],q(1,8))));assert.deepEqual(total(s),one);});
