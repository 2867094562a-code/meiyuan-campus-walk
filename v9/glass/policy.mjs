// Shared V9 display policy. Frozen source meshes, frames, occupancy and collision records are not modified on disk.
let cache=null,ready=null;export const GLASS_REVISION='V20-smoke-glass/2';
export async function prepareGameGlass(){
 if(cache)return cache;if(ready)return ready;ready=(async()=>{const url=new URL('./facade-windows.gz',import.meta.url);
 if(url.protocol==='file:'&&typeof process!=='undefined'&&process.versions?.node){const [{readFile},{gunzipSync}]=await Promise.all([import('node:fs/promises'),import('node:zlib')]);cache=JSON.parse(gunzipSync(await readFile(url)).toString('utf8'));return cache}
 let res=await fetch(url);if(!res.ok)throw Error('找不到 V9 窗面索引');const raw=new Uint8Array(await res.arrayBuffer());if(raw[0]===123)cache=JSON.parse(new TextDecoder().decode(raw));
 else if(typeof DecompressionStream==='function')cache=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 else{res=await fetch(new URL('./facade-windows.json',import.meta.url));if(!res.ok)throw Error('此浏览器不能读取 V9 窗面索引');cache=await res.json()}return cache})().catch(e=>{ready=null;throw e});return ready
}
function tint(T,mat,alpha,planes=true){const m=mat.clone();m.name='V20 / cool grey glazing';m.transparent=true;m.opacity=alpha;m.depthWrite=false;m.depthTest=true;m.alphaTest=0;m.side=planes?T.DoubleSide:T.FrontSide;m.forceSinglePass=true;m.polygonOffset=false;if('roughness'in m)m.roughness=.21;if('metalness'in m)m.metalness=.115;if('envMapIntensity'in m)m.envMapIntensity=.62;
 if(m.color)m.color.multiply(new T.Color(0xbed6df));m.userData={...m.userData,v9ClearGlass:true,policy:GLASS_REVISION};return m}
const SKIN=new WeakSet(),ROOMS=new WeakSet();function meshFlag(o,kind){o.userData.v9Glazing={role:'pane',kind,policy:GLASS_REVISION};o.castShadow=false;o.receiveShadow=false}
function facingPrivacy(o,root){let p=o;for(;p;p=p.parent){if(p.userData?.glassPrivacy==='frosted')return true;if(p===root)break}return false}
const explicitClear=new Set([0xbad0ca,0xa9c4be,0xb9d0c7,0xbed6ce,0xb2d6d5,0xb4cfce]);
export function applyInteriorGlass(T,group){if(!group||ROOMS.has(group))return;ROOMS.add(group);let changed=0;
 group.traverse(o=>{if(!o.isMesh||o.userData.v9Glazing||!o.material||Array.isArray(o.material)||facingPrivacy(o,group))return;
 const n=o.name||'',mat=o.material,tag=o.userData.component??o.userData.visualCategory;
 if(n.startsWith('V8 inward glazing')){o.visible=false;o.userData.v9Glazing={role:'duplicate-return',policy:GLASS_REVISION};return}
 const known=tag==='glass'||n==='合批构件 · glass'||n.includes('嵌入式玻璃')||n.includes('嵌入玻璃')||(mat.transparent&&!mat.map&&explicitClear.has(mat.color?.getHex()));
 if(!known)return;if(n==='合批构件 · glass'&&mat.vertexColors&&group.userData?.glassPrivacy==='frosted')return;
 o.material=tint(T,mat,.39,n==='合批构件 · glass'?false:mat.side===T.DoubleSide);meshFlag(o,'interior');changed++});
 if(changed)group.userData.v9InteriorGlazing=changed;return changed}
function subset(T,geom,ids){const g=new T.BufferGeometry();for(const [k,a]of Object.entries(geom.attributes))g.setAttribute(k,a);g.setIndex(ids);g.computeBoundingSphere();return g}
function addChild(src,g,name,mat){const s=src.clone(false);s.geometry=g;s.material=mat;s.name=name;s.userData={};s.parent=null;src.parent.add(s);return s}
export function applyFacadeGlass(T,root,id){
 if(root?.userData.nativeEntry25){
  const data={id,source:'solid glazing',mismatch:[],paneTriangles:0,panes:0,opaqueSourceTrianglesCut:0,remainingWallPatchTriangles:0};
  root.traverse(o=>{if(o.isMesh&&o.material?.userData?.v9ClearGlass){data.panes++;data.paneTriangles+=o.geometry.attributes.position.count/3}});
  root.userData.v9FacadeGlass=data;return data
 }
 if(!root||!cache||!cache[id]||SKIN.has(root))return root?.userData?.v9FacadeGlass||null;SKIN.add(root);const p=cache[id],pool=new Map();root.traverse(o=>{if(o.isMesh)pool.set(o.name,o)});const count={policy:GLASS_REVISION,id,paneTriangles:0,opaqueSourceTrianglesCut:0,remainingWallPatchTriangles:0,addedDrawCalls:0,panes:0,mismatch:[]};
 for(const m of p.meshes){const o=pool.get(m.name);if(!o||o.isInstancedMesh||!o.parent||o.geometry.attributes.position.count!==m.vertices||Array.isArray(o.material)){count.mismatch.push(m.name);continue}
 const old=o.geometry,oldIdx=old.index,idx=j=>oldIdx?oldIdx.getX(j):j,indices=(ids)=>{const a=[];for(const i of ids)a.push(idx(i*3),idx(i*3+1),idx(i*3+2));return a},mask=new Uint8Array(m.nt);for(const i of m.glass)mask[i]=1;for(const i of m.cut)mask[i]=2;
 // Exterior light attenuation only. Keep indoor glass and the window index unchanged.
 const transmittance=id==='L02'?.80:id==='L01'?.69:id==='W01'?.72:id[0]==='G'?.63:.53;
 const whole=m.glass.length===m.nt&&!m.cut.length;if(whole){o.material=tint(T,o.material,transmittance,true);meshFlag(o,'external');count.panes++}
 else{const opaque=[];for(let i=0;i<m.nt;i++)if(!mask[i])opaque.push(idx(3*i),idx(3*i+1),idx(3*i+2));
 if(m.glass.length){const n=addChild(o,subset(T,old,indices(m.glass)),m.name+' / V9 glass',tint(T,o.material,transmittance,true));n.userData.v9SourceMesh=m.name;meshFlag(n,'external');count.panes++;count.addedDrawCalls++}
 if(m.patch.length){const pos=[],col=[],nor=[],C=old.attributes.color,N=old.attributes.normal;for(let j=0;j<m.patch.length;j+=10){const n=idx(3*m.patch[j]);for(let k=0;k<3;k++){pos.push(m.patch[j+1+k*3],m.patch[j+2+k*3],m.patch[j+3+k*3]);if(C)col.push(C.getX(n),C.getY(n),C.getZ(n));if(N)nor.push(N.getX(n),N.getY(n),N.getZ(n))}}
  // Clipped surround coordinates were cached separately from the indexed mesh.
  if(root.userData.windowPatch45)root.userData.windowPatch45(pos,m.patch);
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(C)ge.setAttribute('color',new T.Float32BufferAttribute(col,3));if(N)ge.setAttribute('normal',new T.Float32BufferAttribute(nor,3));else ge.computeVertexNormals();ge.computeBoundingSphere();const cover=addChild(o,ge,m.name+' / V9 window surrounds',o.material);cover.userData.v9WallPatch=true;cover.userData.v9SourceMesh=m.name;count.addedDrawCalls++}
 o.geometry=subset(T,old,opaque);if(!opaque.length)o.visible=false;
 }
 count.paneTriangles+=m.glass.length;count.opaqueSourceTrianglesCut+=m.cut.length;count.remainingWallPatchTriangles+=m.patch.length/10;
 }root.userData.v9FacadeGlass=count;return count;
}
export function applyObjectGlass(T,group,{id=null,hint=null}={}){if(!group)return null;const facade=id??(hint?.type==='exterior'?hint.id:null),q=facade?applyFacadeGlass(T,group,facade):null;applyInteriorGlass(T,group);return q??group.userData.v9InteriorGlazing??0}
export async function wrapCatalogGlass(T,base){await prepareGameGlass();return {...base,async build(h){const out=await base.build(h);if(out?.group)applyObjectGlass(T,out.group,{hint:h});return out}}}
// Only the old L01 liner recognises the original packed mesh by exact name.
// Provide it an on-demand geometry-sharing view (not an additional rendered object).
export function sourceForWindowLiner(root,id){if(id!=='L01'||!root?.userData.v9FacadeGlass)return root;const g=root.clone(true);
 g.traverse(o=>{if(o.userData?.v9SourceMesh)o.name=o.userData.v9SourceMesh});return g}
