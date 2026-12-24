// Geometry produced once by exportLiner36.mjs from the same game mesh.
// Keep up to three recent compressed-source decodes, never create duplicate walls.
const cache=new Map();
async function unpack(id){
 const res=await fetch(new URL('./data/liner36/'+id+'.gz',import.meta.url));
 if(!res.ok)throw Error('wall geometry '+res.status);
 let data=await res.arrayBuffer();
 if(new DataView(data).getUint16(0)===0x1f8b){
  const unpacked=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
  data=await new Response(unpacked).arrayBuffer();
 }
 let p=new DataView(data).getUint32(0,true);
 if(p>40000||p+4>data.byteLength)throw Error('wall header');
 const hdr=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,p)));
 p=(p+7)&~3;
 if(id!==hdr.id||hdr.parts.length>30||p+36*hdr.stats.addedTriangles!==data.byteLength)throw Error('wall length');
 const batches=hdr.parts.map(([kind,n])=>{
  if(n%9||!['glass','wall'].includes(kind))throw Error('wall batch');
  const pos=new Float32Array(data,p,n);p+=4*n;return [kind,pos]
 });
 if(p!==data.byteLength)throw Error('wall mesh');
 return {batches,stats:hdr.stats}
}
function get(id){
 if(cache.has(id)){const t=cache.get(id);cache.delete(id);cache.set(id,t);return t}
 const packed=unpack(id).catch(e=>{cache.delete(id);throw e});
 cache.set(id,packed);while(cache.size>3)cache.delete(cache.keys().next().value);return packed
}
export function warm36(T,h,resource){
 if(resource.stats.built||resource.profile.open||resource.loading36)return;
 const t=performance.now();
 resource.loading36=get(h.id).then(({batches,stats})=>{
  if(resource.closed36||resource.stats.built)return;
  const root=resource.group;
  for(const [kind,pos]of batches){
   const glass=kind==='glass',g=new T.BufferGeometry();
   g.setAttribute('position',new T.BufferAttribute(pos,3));g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
   const mat=new T.MeshStandardMaterial(glass?{color:0xb4cfce,roughness:.27,metalness:.055,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide}:{color:0xd0cec2,roughness:.89,metalness:0,side:T.DoubleSide});
   const mesh=new T.Mesh(g,mat);mesh.name='V8 inward '+(glass?'glazing':'solid wall')+' / '+h.id;mesh.userData.visualCategory=kind;root.add(mesh)
  }
  root.userData._paneQA=[];Object.assign(resource.stats,stats,{packed36:true,built:true,loadMs36:performance.now()-t})
 }).catch(e=>{if(!resource.closed36){resource.stats.reason36=String(e);resource.prewarm()}});
}
