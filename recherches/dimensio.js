/* DIMENSIO — ANGLE, SYMETRIE, PERTE, TEMPS. No physical law. */
(function(root){
'use strict';
const requireThat=(ok,msg)=>{if(!ok)throw new RangeError(msg);};
function trig(deg){
 requireThat(Number.isFinite(deg),'finite angle required');
 const d=deg%360;
 if(d%90===0)return [[1,0],[0,1],[-1,0],[0,-1]][((d/90)%4+4)%4];
 const a=d*Math.PI/180;return [Math.cos(a),Math.sin(a)];
}
function geometry(alpha,beta,rho=1){
 requireThat(Number.isFinite(rho)&&Math.abs(rho)<=1,'rho in [-1,1]');
 const [c,s]=trig(alpha),[d,t]=trig(beta),q=Math.sqrt((1-rho)*(1+rho));
 const rank=2+Number(s!==0||t!==0)+Number(s!==0&&t!==0&&q!==0);
 const gram=[[1,0,c,0],[0,1,0,d],[c,0,1,rho*s*t],[0,d,rho*s*t,1]];
 return {alpha,beta,rho,rank,gram,determinant:(s*t*q)**2,depth:[Math.abs(s),Math.abs(t)],factor:[[1,0,0,0],[0,1,0,0],[c,0,s,0],[0,d,rho*t,q*t]]};
}
function realize(g,x){
 requireThat(Array.isArray(x)&&x.length===4&&x.every(Number.isFinite),'four finite coefficients required');
 const y=g.factor[0].map((_,k)=>g.factor.reduce((sum,row,i)=>sum+x[i]*row[k],0));
 requireThat(y.every(Number.isFinite),'nonfinite realization');return y;
}
const distance=(g,x,y)=>{
 requireThat(Array.isArray(x)&&Array.isArray(y)&&x.length===4&&y.length===4&&x.every(Number.isFinite)&&y.every(Number.isFinite),'four finite coefficients required');
 return Math.hypot(...realize(g,x.map((v,i)=>v-y[i])));
};
function area(g,x,y){
 const a=realize(g,x),b=realize(g,y),w=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)w.push(a[i]*b[j]-a[j]*b[i]);
 return Math.hypot(...w);
}
function volume(g,x,y,z){
 const a=realize(g,x),b=realize(g,y),c=realize(g,z),w=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)w.push(a[i]*(b[j]*c[k]-b[k]*c[j])-a[j]*(b[i]*c[k]-b[k]*c[i])+a[k]*(b[i]*c[j]-b[j]*c[i]));
 return Math.hypot(...w);
}
function start(rho=1){geometry(0,0,rho);return {era:0,time:0,alpha:0,beta:0,rho,history:[]};}
function advance(state,duration,deltaAlpha=15,deltaBeta=15){
 requireThat(Number.isFinite(duration)&&duration>0,'positive finite duration required');
 const time=state.time+duration,alpha=state.alpha+deltaAlpha,beta=state.beta+deltaBeta;
 requireThat(Number.isFinite(time)&&time>state.time,'time overflow or lost increment');
 requireThat(Number.isSafeInteger(state.era+1),'era overflow');
 geometry(alpha,beta,state.rho);
 return {era:state.era+1,time,alpha,beta,rho:state.rho,history:[...state.history,{era:state.era,time:state.time,duration,alpha:state.alpha,beta:state.beta}]};
}
const api={geometry,realize,distance,area,volume,start,advance};
if(typeof module==='object'&&module.exports)module.exports=api;else root.DIMENSIO=api;
})(typeof globalThis==='object'?globalThis:this);
