import {axisReflection25}from '../../pool25.mjs';
import {lamplight}from '../../lampshade.mjs';
// One budgeted reflection of the actual lake-facing mesh, neighbouring trees and mountains.
// Excludes any physics entities, small objects, sky duplicates or recursive water surfaces.
export async function prepareLakeReflection(T,scene,camera,renderer,low,sky,waters,lights,shared,level){
 const lake=waters.filter(w=>w.mesh.name==='Campus water / lake');
 if(!lake.length)return;
 const res=await fetch(new URL('../../data/reflect21.bin',import.meta.url));
 if(!res.ok)throw Error('湖面简模不可用');
 const src=new Int16Array(await res.arrayBuffer());
 if(!src.length||src.length%18)throw Error('反射图层数据不完整');
 const a=new Float32Array(src.length/2),b=new Float32Array(a.length);
 for(let i=0;i<a.length;i++){const j=Math.floor(i/3)*6+i%3;a[i]=src[j]/80;b[i]=src[j+3]/4096}
 for(let j=0;j<a.length;j+=3)a[j+1]+=scene.userData.grade22?.at(a[j],a[j+2])||0;
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('color',new T.BufferAttribute(b,3));g.computeVertexNormals();
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 mesh.material.onBeforeCompile=sh=>{
  sh.uniforms.nightMask=scene.userData.baked21?.day||{value:1};
  sh.vertexShader='varying vec3 site21;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsite21=position;');
  sh.fragmentShader='varying vec3 site21; uniform float nightMask;\n'+lamplight+'\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
  float windowTint=smoothstep(.008,.075,diffuseColor.b-diffuseColor.r)*(1.-smoothstep(.24,.43,diffuseColor.r));
  bool archive25=site21.x>85.45&&site21.x<146.4&&site21.z>51.15&&site21.z<114.1;
  if(archive25&&diffuseColor.r>1.141){
   diffuseColor.r-=1.226;
   outgoingLight=mix(vec3(1.32,.85,.362),outgoingLight*vec3(.415,1.,1.),smoothstep(.14,.82,nightMask));
  }
  if(archive25)windowTint*=(1.-smoothstep(.036,.12,diffuseColor.r))*.68;
  outgoingLight+=diffuseNight(site21,diffuseColor.rgb*1.4,windowTint,nightMask)*(archive25?.72:1.);
  #include <opaque_fragment>`)
 };
 const mir=new T.Scene(),cam=new T.PerspectiveCamera(),dome=sky.clone();mir.add(dome,mesh);
 const [hemi,key,fill]=lights;const h=hemi.clone(),k=key.clone(),f=fill.clone();mir.add(h,k,f,k.target);mir.fog=scene.fog;mir.background=scene.background;
 const tex=new T.WebGLRenderTarget(low?332:632,low?210:394,{type:T.UnsignedByteType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,depthBuffer:true,stencilBuffer:false});
 tex.texture.generateMipmaps=true;tex.texture.name='叠翠湖 / 本场景平面反射';
 const uv=new T.Matrix4(),target=new T.Vector3(),p=new T.Vector3(),u=new T.Vector3(),farBoxes=lake.map(w=>new T.Box3().setFromObject(w.mesh).expandByScalar(.1));
 const hist=scene.userData.reflectionStats={size:[tex.width,tex.height],triangles:a.length/9,draws:0,vegetation:0,passCalls:0,passTriangles:0};
 let ready=false,drawn=false,prevFov=0,prevAspect=0,rain=-9,sun=new T.Vector3(),pos=new T.Vector3(0,-90,0),quat=new T.Quaternion();
 const active={value:0};
 for(const w of lake){
  const o=w.mat.uniforms;o.reflVP={value:uv};o.reflMap={value:tex.texture};o.reflOn=active
 }
 function plant(){
  if(ready)return;ready=true;
  const matrix=new T.Matrix4(),color=new T.Color();
  scene.traverse(o=>{
   if(o.userData.reflBank25){const proxy=o.clone();mir.add(proxy);return}
   if(!o.isInstancedMesh||!o.count||!(/^(Tree trunks|Campus evergreen|Lake18 \/ (grove|trunk|shrub|stone|rail)|岸边树丛|Garden21)/.test(o.name)||o.userData.waterReflect))return;
   const ids=[];
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,matrix);p.setFromMatrixPosition(matrix);
    if(p.x< -83||p.x>268||p.z<47||p.z>237||(p.y<.21&&!o.name.startsWith('Campus evergreen')))continue;
    if(o.name.startsWith('Tree trunks')&&o.userData.distanceLimit)continue;
    if(o.name.startsWith('Tree trunks')&&o.userData.forked&&i%3)continue;
    if(o.name.startsWith('Campus evergreen')&&i%(o.userData.lobes||4)>1)continue;
    ids.push(i)
   }
   if(!ids.length)return;
   const x=new T.InstancedMesh(o.geometry,o.material,ids.length);
   for(let i=0;i<ids.length;i++){
    o.getMatrixAt(ids[i],matrix);x.setMatrixAt(i,matrix);
    if(o.instanceColor){o.getColorAt(ids[i],color);x.setColorAt(i,color)}
   }
   x.computeBoundingSphere();mir.add(x);hist.vegetation+=ids.length
  })
 }
 const axis=axisReflection25(T,scene,low,renderer,mir,cam,shared);
 let lastReflect32=-1e8,lastAxis32=-1e8;
 scene.userData.updateMirror=(c,frustum)=>{
  const bd=scene.userData.qualityBudget32,now32=performance.now(),interval=bd?bd.reflect*(1+bd.blend):0;
  h.color.copy(hemi.color);h.groundColor.copy(hemi.groundColor);h.intensity=hemi.intensity;
  f.intensity=fill.intensity;k.position.copy(key.position);k.color.copy(key.color);k.intensity=key.intensity;k.target.position.copy(key.target.position);
  plant();active.value=0;
  if(now32-lastAxis32>interval){axis.draw(c,frustum);lastAxis32=now32}
  if(c.position.y<=level||c.position.y>152||!farBoxes.some(b=>b.distanceToPoint(c.position)<(low?202:272)&&frustum.intersectsBox(b)))return;
  active.value=1;
  if(drawn&&now32-lastReflect32<interval&&pos.distanceToSquared(c.position)<2.56&&Math.abs(quat.dot(c.quaternion))>.9991)return;
  if(drawn&&pos.distanceToSquared(c.position)<(low?1.9:.36)&&Math.abs(quat.dot(c.quaternion))>(low?.9997:.99994)&&sun.distanceToSquared(shared.sun.value)<.00018&&Math.abs(rain-shared.rain.value)<.055&&Math.abs(c.fov-prevFov)<.12&&c.aspect===prevAspect)return;
  pos.copy(c.position);quat.copy(c.quaternion);prevFov=c.fov;prevAspect=c.aspect;rain=shared.rain.value;sun.copy(shared.sun.value);
  cam.position.copy(c.position);cam.position.y=2*level-c.position.y;
  c.getWorldDirection(target);target.y*=-1;target.add(cam.position);
  u.set(0,1,0).applyQuaternion(c.quaternion);u.y*=-1;cam.up.copy(u);
  lastReflect32=now32;cam.lookAt(target);cam.projectionMatrix.copy(c.projectionMatrix);
  cam.projectionMatrix.elements[0]*=.89;cam.projectionMatrix.elements[5]*=.89;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld(true);
  uv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);

  const last=renderer.getRenderTarget();
  try{renderer.setRenderTarget(tex);renderer.render(mir,cam);drawn=true;
   hist.draws++;hist.passCalls=renderer.info.render.calls;hist.passTriangles=renderer.info.render.triangles;
  }finally{renderer.setRenderTarget(last)}
 };
 return ()=>{axis.dispose();tex.dispose();g.dispose();mesh.material.dispose();delete scene.userData.updateMirror};
}
