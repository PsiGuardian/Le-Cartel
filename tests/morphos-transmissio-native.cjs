'use strict';
// Optional native qualification against a pinned upstream MORPHOS checkout.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),{createHash}=require('node:crypto');
const C=require('../recherches/confluentia.js'),I=require('../recherches/intersectio.js');
const root=process.env.MORPHOS_ROOT;
const hashes={'src/core/math.js':'57d8680f8317efff7ec7b2f42a5763f58b86b848','src/core/validation.js':'150c2a31c1d085a3b5e1909fa0186cc9412ce348','src/geometry/primitives.js':'04d4c94524bd2810a018090ee730aeb4c6743d8f','src/geometry/compiler.js':'93debca72496bf9562e3d5c28a1a33c05a6c6d1d','src/materials/registry.js':'4e9b723d262e2466c5c548f4cda391318c014740'};
const importAt=p=>import(pathToFileURL(path.resolve(root,p)).href);
test('TRANSMISSIO native MORPHOS: pinned compiler boxes, occupied volume and projection',{skip:!root},async()=>{
 for(const [p,sha] of Object.entries(hashes)){const b=fs.readFileSync(path.resolve(root,p));assert.equal(createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex'),sha,p);}
 const {compileShape}=await importAt('src/geometry/compiler.js'),{MaterialRegistry}=await importAt('src/materials/registry.js'),{transform,point}=await importAt('src/core/math.js');
 const registry=new MaterialRegistry(),stone={id:'stone',revision:1},fiber={id:'fiber',revision:1};for(const m of [stone,fiber])registry.register({schemaVersion:1,...m,physicalRef:null,provenance:{kind:'fixture',source:'TRANSMISSIO'}});
 const node=(id,kind,params,position,materialRef,rotation=[0,0,0,1])=>({id,kind,...params,parentId:'root',transform:transform(position,rotation),materialRef});
 const design=(x,kind='box')=>({schemaVersion:1,designId:'transmissio',revision:1,status:'candidate',rootNodeId:'root',nodes:[{id:'root',kind:'group',transform:transform()},node('a','box',{sizeM:[2,2,2]},[0,0,0],stone),node('b',kind,{sizeM:[2,2,2]},[x,0,0],fiber,[0,0,1,0])],joints:[],sockets:[]});
 function admit(d,scene){const domains=new Map(),origins=new Map(),materials=new Map();for(const p of scene.parts){const n=d.nodes.find(n=>n.id===p.nodeId);assert.equal(n.kind,'box','only declared native box');assert.equal(p.indices.length,36);const half=n.sizeM.map(x=>x/2),o=point(p.matrix,half.map(x=>-x)),basis=n.sizeM.map((x,k)=>[0,1,2].map(j=>p.matrix[4*j+k]*x));
  const actual=new Set();for(let i=0;i<p.positions.length;i+=3)actual.add(point(p.matrix,p.positions.slice(i,i+3)).join(','));const expected=new Set(Array.from({length:8},(_,i)=>o.map((v,k)=>basis.reduce((a,b,j)=>a+((i>>j)&1)*b[k],v)).join(',')));assert.deepEqual(actual,expected,'realized corner mismatch');
  const base=C.domain(n.id,[1,1,1],n.sizeM);domains.set(n.id,{...base,basis});origins.set(n.id,o);materials.set(n.id,p.materialRef);}
  return {snapshot:{domains,origins},materials};}
 const d=design(1),scene=compileShape(d,registry),a=admit(d,scene);assert.equal(scene.volume.occupiedM3,null);assert.equal(scene.parts.reduce((s,p)=>s+p.volumeM3,0),16);
 const p=I.transmissio(I.exterior(a.snapshot,undefined,{materialize:false}),null,{stream:'morphos-fixture'});assert.deepEqual(p.state.boundary.summary.exactVolume,{n:12n,d:1n});const ts=[...p.regions.values()].flat().flatMap(r=>I.triangulateRegion(r,{simplify:true})),mesh=I.projectTriangles(ts,{maxError:0});assert.equal(mesh.maxCoordinateError.n,0n);assert.ok(ts.some(t=>t.provenance.length===2));assert.deepEqual([...a.materials.values()],[stone,fiber]);
 const d2=design(2),b=admit(d2,compileShape(d2,registry)),q=I.transmissio(I.updateExterior(p.state.boundary,b.snapshot),p);assert.deepEqual(q.state.boundary.summary.exactVolume,{n:16n,d:1n});const r=I.receiveRegions(null,JSON.stringify(p.delta)),u=I.receiveRegions(r,JSON.stringify(q.delta));assert.deepEqual(u.regions,q.regions);
 const unsupported=design(1,'ellipsoid');assert.throws(()=>admit(unsupported,compileShape(unsupported,registry)),/declared native box/);console.log(JSON.stringify({upstream:'00afd7843044e88c183777bbc80056aa48d7e789',nativeTriangles:scene.triangles,occupiedM3:p.state.boundary.summary.volume,separatedContactM3:q.state.boundary.summary.volume,projectedTriangles:ts.length,materialRefs:[...a.materials.values()],projectionError:'0'}));
});
