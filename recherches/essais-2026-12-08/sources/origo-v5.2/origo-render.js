'use strict';
// Rendering adapter only. Float32 is used for projection, never for scientific state.
(function(root){
function create(canvas){const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});if(!gl)return null;
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec3 meta;
uniform vec3 mid;uniform vec4 rotation;uniform vec2 viewport,offset;uniform float scale,dist,maxLog;uniform int perspective,mode;
out vec2 local;flat out float len;flat out float radius;flat out vec4 color;
vec2 project(vec3 p){p-=mid;float u=rotation.x*p.x-rotation.y*p.z;float z=rotation.y*p.x+rotation.x*p.z;float v=rotation.z*p.y-rotation.w*z;float depth=rotation.w*p.y+rotation.z*z;float k=perspective==1?dist/(dist-depth):1.;return vec2(u,-v)*scale*k+offset;}
vec3 hsl(float h,float s,float l){vec3 rgb=clamp(abs(mod(h/60.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);return l+s*(rgb-.5)*(1.-abs(2.*l-1.));}
void main(){vec2 A=project(a),B=project(b),d=B-A;len=length(d);float q=clamp(1.+(meta.x-maxLog)/12.,0.,1.);float w=mode==0?max(.5,.6+2.2*q):mode==3?.5+2.*q:1.2;radius=w*.5;vec3 rgb;float alpha;
if(mode==1){rgb=meta.z<.5?vec3(230.,161.,74.)/255.:meta.z<1.5?vec3(39.,185.,176.)/255.:vec3(170.,139.,234.)/255.;alpha=.65;}else if(mode==2){rgb=hsl(meta.y,.75,.65);alpha=.65;}else if(mode==3){rgb=hsl(185.-145.*q,.8,.65);alpha=1.;}else{rgb=hsl(185.-145.*q,.75,.28+.42*q);alpha=.22+.78*q;}color=vec4(rgb,alpha);
vec2 dir=d/max(len,.00001),perp=vec2(-dir.y,dir.x);int i=gl_VertexID%6;float t=(i==1||i==2||i==4)?len+radius+1.:-radius-1.;float y=(i==2||i==4||i==5)?radius+1.:-radius-1.;local=vec2(t,y);vec2 p=A+dir*t+perp*y;gl_Position=len<.15?vec4(2.,2.,0.,1.):vec4(p.x*2./viewport.x,-p.y*2./viewport.y,0.,1.);}`;
const fragment=`#version 300 es
precision highp float;in vec2 local;flat in float len;flat in float radius;flat in vec4 color;out vec4 outColor;
void main(){float d=length(vec2(local.x-clamp(local.x,0.,len),local.y));float cover=1.-smoothstep(max(0.,radius-.5),radius+.5,d);outColor=vec4(color.rgb,color.a*cover);}`;
function compile(kind,source){const sh=gl.createShader(kind);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh;}
const program=gl.createProgram(),vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
const uniforms=Object.fromEntries(['mid','rotation','viewport','offset','scale','dist','maxLog','perspective','mode'].map(k=>[k,gl.getUniformLocation(program,k)]));
function buffer(){const vao=gl.createVertexArray(),buf=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);gl.vertexAttribDivisor(i,1);}return {vao,buf,capacity:0,count:0};}
const history=buffer(),front=buffer();let state=null,revision=-1,frontRef=null,frontMax=0,indices=new WeakMap(),uploaded=0,lastDrawUploads=0;
function record(e,out,i){const {a,b}=e,dx=Math.abs(a[0]-b[0]),dy=Math.abs(a[1]-b[1]),dz=Math.abs(a[2]-b[2]),axis=dy>dx?(dz>dy?2:1):(dz>dx?2:0);out.set(a,i);out.set(b,i+3);out[i+6]=e.e>0?Math.log10(e.e):-1000;out[i+7]=(e.g*53+32)%360;out[i+8]=axis;}
function reserve(b,n){gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);if(n<=b.capacity)return false;b.capacity=Math.max(16,2**Math.ceil(Math.log2(n)));gl.bufferData(gl.ARRAY_BUFFER,b.capacity*36,gl.DYNAMIC_DRAW);return true;}
function upload(b,rows,start,remember){if(!rows.length)return;gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);const arr=new Float32Array(rows.length*9);for(let i=0;i<rows.length;i++){record(rows[i],arr,i*9);if(remember)indices.set(rows[i],start+i);}gl.bufferSubData(gl.ARRAY_BUFFER,start*36,arr);uploaded+=arr.byteLength;}
function sync(s,geo,O){const rows=O.records(s),n=rows.length;if(state===s&&revision===geo.visualRevision)return;const d=O.delta(s),grow=reserve(history,n);if(state!==s||grow||!d||d.revision!==revision+1){indices=new WeakMap();upload(history,rows,0,true);}else{upload(history,rows.slice(d.start),d.start,true);const changed=d.dirty.map(e=>{const i=indices.get(e);if(i===undefined)throw Error('Delta de rendu incohérent');return i;}).sort((a,b)=>a-b);for(let i=0;i<changed.length;){const start=changed[i];let end=start+1;i++;while(i<changed.length&&changed[i]===end){end++;i++;}upload(history,rows.slice(start,end),start,false);}}history.count=n;state=s;revision=geo.visualRevision;}
function syncFront(s){if(frontRef===s.front)return;frontRef=s.front;const rows=[];frontMax=0;for(const v of s.front.values()){rows.push({a:v.p.map((x,i)=>x-v.d[i]),b:v.p,e:v.e,g:0});frontMax=Math.max(frontMax,v.e);}reserve(front,rows.length);upload(front,rows,0,false);front.count=rows.length;}
function draw(s,cam,w,h,dpr,mode,O){const before=uploaded,geo=O.geometry(s),W=Math.round(w*dpr),H=Math.round(h*dpr);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(program);
const r=Math.max(1,Math.hypot(...geo.size.map(x=>x/2))),mid=geo.lo.map((x,i)=>(x+geo.hi[i])/2),u=uniforms;gl.uniform3fv(u.mid,mid);gl.uniform4f(u.rotation,Math.cos(cam.yaw),Math.sin(cam.yaw),Math.cos(cam.pitch),Math.sin(cam.pitch));gl.uniform2f(u.viewport,w,h);gl.uniform2f(u.offset,cam.x,cam.y);gl.uniform1f(u.scale,Math.min(w,h)*.43/r*cam.zoom);gl.uniform1f(u.dist,3*r);gl.uniform1i(u.perspective,cam.persp?1:0);
let m=['energy','axis','generation','front'].indexOf(mode),b=history,maxE=geo.maxE;if(m===3&&s.tick>0){syncFront(s);b=front;maxE=frontMax;}else{sync(s,geo,O);if(m===3)m=0;}gl.uniform1i(u.mode,m);gl.uniform1f(u.maxLog,Math.log10(Math.max(maxE,Number.MIN_VALUE)));gl.bindVertexArray(b.vao);gl.drawArraysInstanced(gl.TRIANGLES,0,6,b.count);lastDrawUploads=uploaded-before;}
return {draw,stats:()=>({uploaded,lastDrawUploads,historyCount:history.count})};}
root.OrigoRender={create};})(globalThis);
