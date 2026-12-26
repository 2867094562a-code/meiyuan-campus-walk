// A short-range, time-independent visibility bake from the game geometry.
// Only the indirect diffuse term receives it. A changed receiver mesh invalidates the whole layer.
const name='V22 / stone terrace and ramp';
function bytesOf(a){return new Uint8Array(a.buffer,a.byteOffset,a.byteLength)}
function fnv(a){
 let v=0x811c9dc5;
 for(const n of a)v=Math.imul(v^n,0x01000193);
 return v>>>0;
}
async function verify(bytes,expected){
 if(!globalThis.crypto?.subtle)return;
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
 if(Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')!==expected)throw Error('地面遮蔽数据与清单不匹配');
}
export async function applyTerraceAO45(T,scene){
 const mesh=scene.getObjectByName(name);
 if(!mesh)return;
 const geometry=mesh.geometry,p=geometry.attributes.position;
 const stamp=scene.userData.terraceAO45={ready:false};
 try{
  const [meta,res]=await Promise.all(['json','gz'].map(async ext=>{
   const r=await fetch(new URL('./data/terraceAO45.'+ext,import.meta.url));
   if(!r.ok)throw Error('缺少局部环境遮蔽');
   return ext==='json'?r.json():r.arrayBuffer();
  }));
  const raw=bytesOf(p.array);
  if(meta.mesh!==mesh.name||meta.positionCount!==p.count||fnv(raw)!==meta.positionFNV1a)throw Error('阶面位置已改变');
  let values=new Uint8Array(res);
  if(values.byteLength!==p.count){
   const stream=new Blob([values]).stream().pipeThrough(new DecompressionStream('gzip'));
   values=new Uint8Array(await new Response(stream).arrayBuffer());
  }
  if(values.length!==p.count)throw Error('阶面遮蔽数与顶点数不一致');
  await Promise.all([verify(values,meta.aoSHA256),verify(raw,meta.positionSHA256)]);
  const materials=[...new Set(Array.isArray(mesh.material)?mesh.material:[mesh.material])];
  const strength={value:.40},probe={value:0};
  geometry.setAttribute('terraceShade45',new T.BufferAttribute(values,1,true));
  for(const m of materials){
   const old=m.onBeforeCompile,tag=m.customProgramCacheKey();
   m.customProgramCacheKey=()=>tag+'/terrace-ao-45';
   m.onBeforeCompile=function(sh,r){
    old.call(this,sh,r);
    sh.uniforms.occlusion45=strength;sh.uniforms.previewAO45=probe;
    sh.vertexShader='attribute float terraceShade45;varying float vShade45;\n'+sh.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvShade45=terraceShade45;');
    sh.fragmentShader='uniform float occlusion45,previewAO45;varying float vShade45;\n'+sh.fragmentShader
     .replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=1.-occlusion45*vShade45;')
     .replace('#include <opaque_fragment>','if(previewAO45>0.)outgoingLight=vec3(1.-vShade45);\n#include <opaque_fragment>');
   };
   m.needsUpdate=true;
  }
  Object.assign(stamp,{ready:true,bytes:values.length,materials:materials.length,count:values.reduce((a,b)=>a+(b!==0),0),strength,probe});
 }catch(e){stamp.reason=String(e);console.warn('跳过局部环境遮蔽',stamp.reason)}
}
