// Local-space visibility baked against this project's static exhibits. No scene photographs.
const sizes={C01:[18.6,14.1],N13:[18.6,14.1],L01:[16.1,11.7],L02:[25.3,25.3],W01:[42.3,33.3],six:[4.08,9.2],staff:[5.4,6.4]};
const texturePool=new Map();
function loadField(T,key){
 if(texturePool.has(key))return texturePool.get(key);
 const r={ready:{value:0}};texturePool.set(key,r);
 r.done=new Promise(resolve=>{
  const texture=new T.TextureLoader().load(new URL('./contact24-'+key+'.png',import.meta.url).href,t=>{
   r.ready.value=1;resolve({key,width:t.image.width,height:t.image.height})
  },undefined,()=>resolve(null));
  texture.flipY=false;texture.colorSpace=T.NoColorSpace;texture.anisotropy=2;
  texture.name='静态地面半球遮蔽 '+key;
  r.texture=texture
 });
 return r
}
export function floorContact24(T,g,key){
 if(typeof document==='undefined'||!sizes[key]||g.floorReady24)return;
 const floor=g.children.find(m=>m.isMesh&&m.name==='合批构件 · matte');
 if(!floor)return;
 const mat=floor.material,prev=mat.onBeforeCompile,tag=mat.customProgramCacheKey(),f=loadField(T,key);
 g.floorReady24=f.done;mat.userData.contact24=key;
 mat.onBeforeCompile=(s,r)=>{
  prev?.call(mat,s,r);
  s.uniforms.field24={value:f.texture};s.uniforms.reach24={value:new T.Vector2(...sizes[key])};s.uniforms.loaded24=f.ready;
  s.vertexShader='varying vec3 roomPoint24;\nvarying float roomY24;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomPoint24=position;roomY24=abs(normal.y);');
  s.fragmentShader='uniform sampler2D field24;\nuniform float loaded24;\nuniform vec2 reach24;\nvarying vec3 roomPoint24;\nvarying float roomY24;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 pt24=roomPoint24;
    vec2 uv24=.5+pt24.xz/reach24;
    float in24=step(.0,min(uv24.x,uv24.y))*step(max(uv24.x,uv24.y),1.);
    float a24=1.-texture2D(field24,uv24).r;
    float floor24=(1.-smoothstep(.039,.067,abs(pt24.y)))*smoothstep(.71,.97,roomY24)*in24;
    float toe24=(1.-smoothstep(-.01,.5,pt24.y))*step(-.01,pt24.y)*(1.-roomY24);
    vec2 outside24=abs(pt24.xz)-reach24*.5+vec2(.40);
    float edge24=smoothstep(.0,.31,max(outside24.x,outside24.y));
    float wall24=edge24*(1.-roomY24)*step(.0,pt24.y);
    float ao24=floor24*min(.79,1.34*a24)+toe24*(.12+.4*a24);
    outgoingLight*=1.-loaded24*ao24;
    outgoingLight*=1.-.13*floor24-.11*wall24-.19*wall24*(1.-smoothstep(.0,.62,pt24.y));
    #include <opaque_fragment>`);
 };
 mat.customProgramCacheKey=()=>tag+' / static floor occlusion 24';mat.needsUpdate=true
}
