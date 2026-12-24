// The hazy strip beyond the registered boundary is only a generic depth cue.
// It contains no real address, same-campus outline or enterable building.
export function outerDistance(T,scene){
 let seed=15564;const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 const items=[],p=new T.Object3D(),c=new T.Color();
 for(let row=0;row<3;row++){
  const amount=118+row*17;
  for(let j=0;j<amount;j++){
   const a=Math.PI*2*(j+.17*rand())/amount,x=Math.cos(a),z=Math.sin(a),den=Math.max(Math.abs(x)/587,Math.abs(z)/419);
   const r=1/den+52+row*79+rand()*32;
   if(z<-.51||(x<-.52&&z<.13))continue;
   const h=(6+rand()**2*18+(j%12===3?32*rand():0))*(.8+.27*row);
   items.push([23+x*r,z*r,h,11+rand()*31,14+rand()*21,rand()>.5?.067:-.14])
  }
 }
 const mat=new T.MeshLambertMaterial();
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 distantPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndistantPos=(instanceMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader='varying vec3 distantPos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  float edge=abs(fract(.28*distantPos.y)-.43);
  diffuseColor.rgb*=mix(.47,1.,smoothstep(.08,.27,edge))*(.77+.23*smoothstep(0.,14.,distantPos.y));`)
 };
 const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat,items.length);m.name='Beyond campus / hazy anonymous skyline';m.userData.noCollision=true;
 for(let i=0;i<items.length;i++){
  const [x,z,h,w,d,yaw]=items[i];p.position.set(x,h*.5-.1,z);p.scale.set(w,h,d);p.rotation.y=yaw;p.updateMatrix();m.setMatrixAt(i,p.matrix);
  c.set([0x7d7872,0xb4a99d,0x8d979e,0x9e8a85,0x776862][i%5]).multiplyScalar(.57+.36*rand());m.setColorAt(i,c)
 }
 m.computeBoundingSphere();scene.add(m)
}
