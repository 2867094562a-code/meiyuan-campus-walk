// UV2 in the local frame of each receiving surface. Horizontal axes x,z; linear AO, no light direction.
const extent={"floor": [25, -51, 32, 102], "second": [-17, -9, 34, 22], "stone": [-11, -3, 22, 6]};
export function floorAO36(T,o,k,instance=false){
 const [x,z,w,d]=extent[k],g=o.geometry,P=g.attributes.position,uv=new Float32Array(P.count*2);
 for(let i=0;i<P.count;i++){
  uv[i*2]=(P.getX(i)+o.position.x-x)/w;uv[i*2+1]=(P.getZ(i)+o.position.z-z)/d
 }
 g.setAttribute('uv1',new T.BufferAttribute(uv,2));
 const m=o.material,tex=new T.TextureLoader().load(new URL('./data/ambient36-'+k+'.png',import.meta.url).href);
 tex.flipY=false;tex.channel=1;tex.colorSpace=T.NoColorSpace;m.aoMap=tex;m.aoMapIntensity=1;
 if(instance){
  const old=m.onBeforeCompile;
  m.onBeforeCompile=function(shader,...args){
   old.call(this,shader,...args);
   shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_AOMAP\nvAoMapUv=((instanceMatrix*vec4(position,1.)).xz-vec2(-11.,-3.))/vec2(22.,6.);\n#endif')
  };
 }
 o.userData.bake36=k
}
