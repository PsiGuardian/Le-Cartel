'use strict';
const assert=require('node:assert/strict');
function qualify(assert){
 const abs=x=>x<0n?-x:x;
 const cases=[["attenuation",2n,0n,8n],["production",3n,1n,0n],["amplification",5n,1n,1n],["compensation",3n,-1n,8n],["exact symmetry",5n,0n,0n]];
 const rows=[];
 let count=0;
 for(const [name,a,b,d0] of cases){
 // Coordinates s=(x+y)/2, d=(x-y)/2. map s'=s, d'=(a*d+b*s)/4.
 let x=8n+d0,y=8n-d0,den=1n,d=d0,bound=abs(d0);
 for(let n=0;n<=32;n++){
 assert(x+y===16n*den,"sum "+name);
 assert(x-y===2n*d,"reconstruction "+name);
 assert(abs(d)<=bound,"bound "+name);
 if(name!=="compensation")assert(abs(d)===bound,"sharp "+name);
 if(name==="exact symmetry")assert(d===0n,"invariance");
 if([0,1,2,4,8,16,32].includes(n))rows.push({name,n,deltaScaled:Number(abs(d))/Number(den),boundScaled:Number(bound)/Number(den)});
 const s=8n*den;
 const X=4n*s+a*d+b*s,Y=4n*s-a*d-b*s;
 // independent full expression obtained from coordinate update, exact parity
 assert(2n*X===(4n+a+b)*x+(4n-a+b)*y,"full map x");
 assert(2n*Y===(4n-a-b)*x+(4n+a-b)*y,"full map y");
 x=X;y=Y;d=a*d+b*s;bound=abs(a)*bound+abs(b)*s;den*=4n;count++;
 }
 }
 // F(x,y)=(x²,y²) : mean correction exactly d², antisymmetric correction 2sd.
 let quadratic=0;
 for(let s=-8n;s<=8n;s++)for(let d=-8n;d<=8n;d++){
 const u=(s+d)**2n,v=(s-d)**2n;
 assert(u+v===2n*(s*s+d*d),"quadratic mean");
 assert(u-v===4n*s*d,"quadratic difference");quadratic++;
 }
 return {count,quadratic,rows};
}
const r=qualify((c,m)=>assert.ok(c,m));
console.log(`DISSYMMETRIA: ${r.count} exact trajectory states, ${r.quadratic} quadratic identities verified.`);
