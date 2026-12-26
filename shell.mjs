// Profile extrusion is selected by the offline topology pass. A source mesh is never reordered.
// Packed record: low 3 bits = boundary edges, next 4 bits = material profile, top bit = facing.
let table=null,tag=null,ends=null,pending=null;
export function prepareReturns(){
 return pending??=(async()=>{
  const url=new URL('./data/return-index.json',import.meta.url),raw=new URL('./data/return-index.bin',import.meta.url);
  let buf;
  if(url.protocol==='file:'&&typeof process!=='undefined'){
   const f=await import('node:fs/promises');table=JSON.parse(await f.readFile(url,'utf8'));buf=(await f.readFile(raw)).buffer
  }else{
   const [u,b]=await Promise.all([fetch(url),fetch(raw)]);if(!u.ok||!b.ok)throw Error('建筑截面数据缺失');
   table=await u.json();buf=await b.arrayBuffer()
  }
  if(buf.byteLength!==table.bytes)throw Error('建筑截面版本不一致');
  tag=new Uint8Array(buf,0,table.capOffset);ends=new Uint32Array(buf,table.capOffset);
  return {buildings:Object.keys(table.rows).length,bytes:buf.byteLength}
 })()
}
const registry=new WeakMap();
export function trackShell(T,root,id){
 if(root.userData.preclosed25){
  if(registry.has(root))return registry.get(root);
  const meshes=[];let total=0;
  root.traverse(m=>{if(!m.isMesh)return;
   if(!m.userData.closedVolume25)throw Error('unmarked wing geometry '+id);
   const g=m.geometry;total+=(g.index?.count??g.attributes.position.count)/3;meshes.push({m,g})});
  const stats={id,source:total,back:0,cap:0,edges:0,draws:meshes.length,triangles:total,profiles:{nativeSolid:total},active:true,nativeSolid:true};
  const rec={root,id,stats,meshes,bundle:null,nativeSolid:true};registry.set(root,rec);root.userData.gameSection=stats;return rec
 }

 if(!table||!table.rows[id])return null;
 if(registry.has(root))return registry.get(root);
 const [a27,c27,r27]=table.rows[id],meshes=[];
 const retained=root.userData.retainedEnds27===true;
 if(retained&&id!=='N13')throw Error('餐厅外框错误');
 const [base,counts,ranges]=retained?[a27+c27[0],c27.slice(1,3),r27.slice(1,3)]:[a27,c27,r27];
 let ptr=base;
 root.updateWorldMatrix(true,true);
 root.traverse(m=>{
  if(!m.isMesh||m.userData.artReturn||m.userData.localSign||m.userData.closedVolume25)return;
  const i=meshes.length,g=m.geometry,n=(g.index?.count??g.attributes.position.count)/3;
  if(n!==counts[i])throw Error('截面顺序已变 '+id+' / '+i);
  const [start,take]=ranges[i];
  meshes.push({m,g,ptr,n,start,take,offlineIndex24:g.index?.array??null});ptr+=n
 });
 if(meshes.length!==counts.length)throw Error('截面数量异常 '+id);
 const stats={id,source:ptr-base,back:0,cap:0,edges:0,draws:0,triangles:0,profiles:{},active:false};
 const rec={meshes,root,id,stats,bundle:null};registry.set(root,rec);root.userData.gameSection=stats;return rec
}
export function buildShell(T,rec){
 if(!rec)return null;if(rec.nativeSolid)return rec.root;if(rec.bundle)return rec.bundle;
 const {root,meshes,stats}=rec;
 const group=new T.Group();group.name='Architectural returns / '+rec.id;group.userData.artReturn=true;
 Object.assign(stats,{back:0,cap:0,edges:0,draws:0,triangles:0,profiles:{},active:true});
 const capAllowed24=(used,i)=>!used||(used[Math.floor(ends[4*i]/3)]&&used[Math.floor(ends[4*i+1]/3)]&&used[Math.floor(ends[4*i+2]/3)]&&used[Math.floor(ends[4*i+3]/3)]);
 const batches=[{count:0},{count:0}];
 // W02 replaces seat pan triangles with solid movable game assets after registration.
 // Never walk the shorter in-game index with the original topology offsets.
 stats.replacedFaces=0;
 for(const src of meshes){
  const {m,g,n,ptr,take,start,offlineIndex24}=src;
  src.exclude24=null;src.capCount=take;
  const live=g.index?.array;
  // W01 now supplies closed treads. The old clipped seams would bridge the
  // two flights across the planter. V9 glass indices retain source vertex IDs.
  if(rec.id==='W01'&&m.userData.stairVertexStart45!=null){
   const from=m.userData.stairVertexStart45,used=src.exclude24=new Uint8Array(n);
   for(let j=0;j<n;j++)used[j]=Number((offlineIndex24?.[j*3]??j*3)<from);
   const skipped=n-used.reduce((a,b)=>a+b,0);
   if(skipped!==860)throw Error('W01 stair topology mismatch');
   stats.replacedFaces+=skipped;
   for(let j=start;j<start+take;j++)if(!capAllowed24(used,j))src.capCount--;
  }
  // N13 already has a continuous moulded soffit and rounded perimeter.
  // Per-triangle backs on this curve protruded through the shared fillet.
  if(rec.id==='N13'&&m.name==='N13:cast-radius:continuous-envelope'){
   const used=src.exclude24=new Uint8Array(n).fill(1);
   const P=g.attributes.position,N=g.attributes.normal;
   const at=j=>offlineIndex24?.[j]??j;
   for(let j=0;j<n;j++){
    const a=at(j*3),b=at(j*3+1),c=at(j*3+2);
    if(Math.max(P.getY(a),P.getY(b),P.getY(c))<6.115&&
       Math.min(N.getY(a),N.getY(b),N.getY(c))<-.001){
     used[j]=0;stats.replacedFaces++
    }
   }
   for(let j=start;j<start+take;j++)if(!capAllowed24(used,j))src.capCount--;
  }
  if(rec.id==='W02'&&live!==offlineIndex24&&live&&live.length<n*3){
   if(offlineIndex24)throw Error('Expected non-indexed stand source');
   const used=new Uint8Array(n);src.exclude24=used;
   for(let j=0;j<live.length;j+=3){
    if(live[j]%3!==0||live[j+1]!==live[j]+1||live[j+2]!==live[j]+2)throw Error('stand remap mismatch');
    used[live[j]/3]=1;
   }
   stats.replacedFaces+=n-live.length/3;
   for(let j=start;j<start+take;j++)if(!capAllowed24(used,j))src.capCount--;
  }
  let count=src.capCount*2;stats.cap+=src.capCount;
  for(let i=0;i<n;i++){if(src.exclude24&&!src.exclude24[i])continue;const v=tag[ptr+i];if(!v)continue;const k=(v>>3)&15;
   const q=(v&1)+((v>>1)&1)+((v>>2)&1);
   stats.edges+=q;stats.back++;count+=1+2*q;stats.profiles[k]=(stats.profiles[k]||0)+1}
  batches[m.userData.v9Glazing?1:0].count+=count;
 }
 for(const b of batches){b.position=new Float32Array(b.count*9);b.rgb=new Uint8Array(b.count*9);b.i=0}
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),D=new T.Vector3(),normal=new T.Vector3(),temp=new T.Vector3();
 const matrix=new T.Matrix4(),rootInv=new T.Matrix4();root.updateWorldMatrix(true,true);rootInv.copy(root.matrixWorld).invert();
 const hue=new T.Color(),planes=[a,b,c],backs=[A,B,C];let batch;
 function tri(a,b,c,light){
  const {position,rgb}=batch;let i=batch.i;
  const cr=Math.min(255,hue.r*light*255+.5),cg=Math.min(255,hue.g*light*255+.5),cb=Math.min(255,hue.b*light*255+.5);
  a.toArray(position,i);b.toArray(position,i+3);c.toArray(position,i+6);
  for(let j=0;j<3;j++){rgb[i++]=cr;rgb[i++]=cg;rgb[i++]=cb}batch.i=i
 }
 for(const {m,g,n,ptr,start,take,offlineIndex24,exclude24}of meshes){
  if(m.isInstancedMesh||!m.visible)continue;
  const glass=!!m.userData.v9Glazing;batch=batches[glass?1:0];
  const P=g.attributes.position,I=offlineIndex24,K=g.attributes.color,ix=j=>I?I[j]:j;
  matrix.multiplyMatrices(rootInv,m.matrixWorld);
  const pt=(p,k)=>p.fromBufferAttribute(P,ix(k)).applyMatrix4(matrix);
  const paint=k=>K?hue.fromBufferAttribute(K,ix(k)):hue.copy(m.material.color||{r:.58,g:.58,b:.58});
  for(let i=0;i<n;i++){
   if(exclude24&&!exclude24[i])continue;
   const val=tag[ptr+i];if(!val)continue;
   const profile=(val>>3)&15,depth=table.depth[profile],forward=!!(val&128);
   pt(a,i*3);pt(b,i*3+1);pt(c,i*3+2);
   normal.subVectors(b,a).cross(temp.subVectors(c,a)).normalize().multiplyScalar(forward?-depth:depth);
   if(normal.lengthSq()<1e-9)throw Error('unexpected degenerate surface '+rec.id);
   A.copy(a).add(normal);B.copy(b).add(normal);C.copy(c).add(normal);paint(i*3);
   if(forward)tri(C,B,A,.72);else tri(A,B,C,.72);
   for(let j=0;j<3;j++)if(val&(1<<j)){
    const x=forward?j:(j+1)%3,y=forward?(j+1)%3:j;
    tri(planes[x],backs[x],backs[y],.84);tri(planes[x],backs[y],planes[y],.84)
   }
  }
  for(let i=start;i<start+take;i++){
   if(!capAllowed24(exclude24,i))continue;
   const j=i*4;pt(a,ends[j]);pt(b,ends[j+1]);pt(c,ends[j+2]);pt(D,ends[j+3]);paint(ends[j]);
   tri(a,b,c,.82);tri(a,c,D,.82)
  }
 }
 for(let i=0;i<2;i++){
  const q=batches[i];if(!q.i)continue;if(q.position.some(x=>!Number.isFinite(x)))throw Error("非有限截面顶点 "+rec.id);
  if(q.i!==q.count*9)throw Error('不完整截面 '+rec.id);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(q.position,3));g.setAttribute('color',new T.BufferAttribute(q.rgb,3,true));g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  const material=new T.MeshStandardMaterial(i?{color:0x91adb5,vertexColors:true,transparent:true,opacity:.115,side:T.DoubleSide,depthWrite:false,roughness:.23,metalness:.1}:{vertexColors:true,roughness:.86,side:T.DoubleSide});
  material.forceSinglePass=true;
  const m=new T.Mesh(g,material);m.userData.artReturn=true;m.name=group.name+(i?' / glass':' / opaque');if(i)m.renderOrder=2;
  group.add(m);stats.draws++;stats.triangles+=q.count
 }
 root.add(group);rec.bundle=group;return group
}
export function updateShell(T,root,distance){
 const rec=registry.get(root);if(!rec||rec.nativeSolid)return;
 const near=distance<(rec.bundle?.visible?24:19);
 if(near&&!rec.bundle)buildShell(T,rec);
 if(rec.bundle){rec.bundle.visible=near;rec.stats.active=near;
  if(distance>65)disposeShell(rec)}
}
export function disposeShell(rec){
 if(!rec?.bundle)return;
 rec.bundle.removeFromParent();rec.bundle.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});
 rec.bundle=null;rec.stats.active=false
}
