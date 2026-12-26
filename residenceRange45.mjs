// Stable screen-door fade for fine opaque rails, hangers, shades and equipment.
// Mobile and desktop use the same 35 m transition. Hidden details stop drawing at the far end.
export function residenceRange45(T,mesh,center,limit=165){
 const m=mesh.material,total=mesh.count,base=mesh.userData.far;
 const level={value:1},split={value:base};
 const previous=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>key+'/residence-lod-45';
 m.onBeforeCompile=function(sh,renderer){
  previous.call(this,sh,renderer);
  sh.uniforms.residenceFade45=level;
  sh.uniforms.residenceBase45=split;
  sh.vertexShader='uniform float residenceBase45;flat varying float smallPart45;\n'+sh.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nsmallPart45=step(residenceBase45,float(gl_InstanceID));');
  sh.fragmentShader='uniform float residenceFade45;flat varying float smallPart45;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   if(smallPart45>.5&&residenceFade45<1.){
    float phase=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
    if(phase>=residenceFade45)discard;
   }
  `);
 };
 mesh.userData.fade45=level;
 mesh.onBeforeRender=function(_r,_s,camera){
  const cam=camera.position,distance=Math.hypot(center[0]-cam.x,center[1]-cam.z,Math.max(0,cam.y-28));
  level.value=1-T.MathUtils.smoothstep(distance,limit-35,limit);
  this.count=level.value>0?total:base;
 };
}
