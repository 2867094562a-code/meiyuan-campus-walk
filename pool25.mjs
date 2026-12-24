// Three short level pools, each on a different terrace. Only the nearest visible pool
// requests an extra mirror pass. Its camera and the sloped game scene are in world space.
export function pool25(T,scene,root,S,x,z,w,L){
 const y=S.grade22.at(x,z)+.148;
 const U={pCenter25:{value:new T.Vector2(x,z)},pExtent25:{value:new T.Vector2(w*.5,L*.5)},pMirror25:{value:null},
  pUse25:{value:0},pVP25:{value:new T.Matrix4()},pShade25:{value:null},pWeights25:{value:new T.Vector4()},pLights25:{value:null},
  t:{value:0},day:{value:1},rain:{value:0},sun:{value:new T.Vector3(0,1,0)},noiseMap:{value:null},horizonCol:{value:new T.Color(0xa2b3bd)}};
 const mat=new T.ShaderMaterial({uniforms:U,vertexShader:`
  varying vec3 worldPool25;
  void main(){
   vec4 vertex=modelMatrix*vec4(position,1.);worldPool25=vertex.xyz;
   gl_Position=projectionMatrix*viewMatrix*vertex;
  }`,
 fragmentShader:`
  varying vec3 worldPool25;
  uniform sampler2D pMirror25,noiseMap,pShade25,pLights25;
  uniform mat4 pVP25;uniform vec2 pCenter25,pExtent25;
  uniform vec4 pWeights25;
  uniform vec3 sun,horizonCol;
  uniform float pUse25,t,rain,day;
  void main(){
   vec2 q=worldPool25.xz;
   vec3 V=normalize(cameraPosition-worldPool25);
   float reach=length(cameraPosition-worldPool25);
   vec2 edge=pExtent25-abs(q-pCenter25);
   float inset=max(0.,min(edge.x,edge.y));
   vec2 rad=q*mat2(.931,.364,-.364,.931);
   vec2 mov=vec2(.031,-.018)*t;
   float n=texture2D(noiseMap,rad*.052+mov*.24).r;
   float e=texture2D(noiseMap,q*.027-vec2(.011,.003)*t).r;
   vec2 surf=vec2(texture2D(noiseMap,rad*vec2(.26,.57)+mov).r,texture2D(noiseMap,rad.yx*vec2(.31,.16)-mov.yx*.9).r)-.5;
   surf+=.17*vec2(sin(dot(rad,vec2(4.2,-8.69))+t*1.56+7.*n),sin(dot(rad,vec2(3.13,6.37))-t*1.84+5.*e));
   surf*=mix(.88,1.82,rain)*mix(1.,.38,smoothstep(16.,94.,reach))*smoothstep(0.,.27,inset);
   vec3 N=normalize(vec3(surf.x*.067,1.,surf.y*.054));
   float f=pow(1.-clamp(dot(N,V),0.,1.),3.4);
   vec2 su=(q+vec2(576.,421.)+.25)/vec2(1216.,864.);
   float shade=clamp(dot(texture2D(pShade25,su),pWeights25),0.,1.);
   float edgeLit=smoothstep(0.,.11,inset)*.58+.42*smoothstep(0.,.58+.27*n,inset);
   float shallow=1.-smoothstep(.0,.91,inset);
   vec3 bed=mix(vec3(.046,.068,.036),vec3(.075,.085,.048),shallow*.64+e*.26);
   bed*=mix(.078,1.,day)*(.87+n*.31)*(1.-shade*.65)*(.34+.66*edgeLit);
   vec3 reflected=mix(vec3(.015,.024,.028),horizonCol*vec3(.38,.39,.27),day)*(.86+.14*n);
   if(pUse25>.01){
    vec4 refl=pVP25*vec4(worldPool25,1.);
    vec2 uv=.5+.5*refl.xy/max(.01,refl.w);
    vec2 safeUV=clamp(uv+surf*vec2(.008,.015),.003,.997);
    float on=step(.0,refl.w)*smoothstep(.0,.054,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    vec3 realRefl=texture2D(pMirror25,safeUV,.42+.34*rain).rgb;
    realRefl=mix(realRefl,vec3(dot(realRefl,vec3(.213,.715,.072))),.19);
    reflected=mix(reflected,realRefl*mix(vec3(1.),vec3(.60,.64,.45),day),on*pUse25);
   }
   // An approximate penumbra for the row of game trees reflected by the other terraces.
   float foliage=smoothstep(.23,.81,texture2D(noiseMap,vec2(q.x*.093,q.y*.047)+e*.023).r);
   float mottled=(.03+.16*(1.-pUse25))*foliage*day;
   bed*=1.-mottled;
   float gain=(.127+.495*f)*(.63+.37*edgeLit)*(1.-.285*shade);
   vec3 col=mix(bed,reflected,gain);
   vec3 R=reflect(-V,N);float gleam=pow(max(0.,dot(R,sun)),1150.);
   col+=vec3(.71,.65,.49)*gleam*day*(1.-rain)*(.74-.58*shade);
   col+=texture2D(pLights25,su).rgb*(1.-day)*(.26+.15*surf.x);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const mesh=new T.Mesh(new T.PlaneGeometry(w,L),mat);
 mesh.name='Shallow water / plaza '+z;mesh.userData.absolute22=true;
 mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);root.add(mesh);
 const group=scene.userData.axis25??={parts:[],stats:{draws:0,level:null,trees:0}};
 group.parts.push({mesh,U,y,box:new T.Box3(new T.Vector3(x-w*.5,y-.02,z-L*.5),new T.Vector3(x+w*.5,y+.02,z+L*.5))});
}
export function initialWater25(scene,shared){
 for(const {U} of scene.userData.axis25?.parts||[])for(const k of ['t','day','sun','rain','noiseMap','horizonCol'])U[k]=shared[k];
}
export function sunWater25(scene,fields){
 for(const {mat}of scene.userData.lakeShader25||[]){
  mat.uniforms.fieldWeights25=fields.solarWeights;mat.uniforms.shadow25=fields.sunField;
 }
 for(const {U}of scene.userData.axis25?.parts||[]){
  U.pShade25=fields.sunField;U.pWeights25=fields.solarWeights;U.pLights25=fields.accretion
 }
}

// Retain the lake's proxy buildings, real tree cards and three scene lights.
// The tile above the water is never included in the reflected scene.
export function axisReflection25(T,scene,low,renderer,mir,cam,shared){
 const group=scene.userData.axis25;
 if(!group)return {draw(){},dispose(){}};
 const {parts,stats}=group;
 let last,view=null,planted=false,oldAspect=0,oldFov=0,oldWet=-1;
 const from=new T.Vector3(),to=new T.Vector3(),up=new T.Vector3(),fwd=new T.Quaternion(),s=new T.Vector3(),P=new T.Vector3(),W=new T.Vector3();
 const M=new T.Matrix4(),Q=new T.Quaternion(),C=new T.Color(),aux=new T.Group(),owned=[];
 const affix=()=>{
  if(planted)return;planted=true;mir.add(aux);
  const trunks=[],temp=new T.Object3D();
  scene.traverse(o=>{
   if(!o.isInstancedMesh||!o.name.startsWith('Campus evergreen'))return;
   const list=[];
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,M);M.decompose(P,Q,W);
    if(P.z<238||P.z>363||Math.abs(P.x-119.9)>33)continue;
    list.push(i);stats.trees++;
    temp.position.set(P.x,P.y+W.y*.27,P.z);temp.scale.set(.091,W.y*.54,.091);temp.updateMatrix();
    trunks.push(temp.matrix.clone())
   }
   if(!list.length)return;
   const m=new T.InstancedMesh(o.geometry,o.material,list.length);m.frustumCulled=false;
   list.forEach((k,i)=>{o.getMatrixAt(k,M);m.setMatrixAt(i,M);if(o.instanceColor){o.getColorAt(k,C);m.setColorAt(i,C)}});
   aux.add(m)
  });
  if(trunks.length){
   const form=new T.CylinderGeometry(.64,1,1,5,1,true),material=new T.MeshLambertMaterial({color:0x59483b});
   const m=new T.InstancedMesh(form,material,trunks.length);
   trunks.forEach((q,i)=>m.setMatrixAt(i,q));m.frustumCulled=false;aux.add(m);owned.push(form,material)
  }
 };
 function draw(c,frustum){
  let win=null,best=low?35:76;
  for(const part of parts){
   part.U.pUse25.value=0;const d=part.box.distanceToPoint(c.position);
   if(d<best&&c.position.y>part.y+.01&&frustum.intersectsBox(part.box)){best=d;win=part}
  }
  if(!win){stats.level=null;return}
  affix();
  if(!view){
   view=new T.WebGLRenderTarget(low?272:480,low?154:278,{type:T.UnsignedByteType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false,generateMipmaps:true});
   view.texture.name='中轴倒影 / 活动池面';view.texture.generateMipmaps=true;stats.size=[view.width,view.height]
  }
  const {U,y}=win;
  U.pMirror25.value=view.texture;U.pUse25.value=1;stats.level=y;
  if(last===win&&from.distanceToSquared(c.position)<(low?.18:.045)&&Math.abs(fwd.dot(c.quaternion))>.99993&&s.distanceToSquared(shared.sun.value)<.000042&&oldAspect===c.aspect&&oldFov===c.fov&&Math.abs(oldWet-shared.rain.value)<.035)return;
  last=win;from.copy(c.position);fwd.copy(c.quaternion);s.copy(shared.sun.value);oldFov=c.fov;oldAspect=c.aspect;oldWet=shared.rain.value;
  cam.position.copy(c.position);cam.position.y=2*y-c.position.y;
  c.getWorldDirection(to);to.y*=-1;to.add(cam.position);
  up.set(0,1,0).applyQuaternion(c.quaternion);up.y*=-1;cam.up.copy(up);cam.lookAt(to);
  cam.projectionMatrix.copy(c.projectionMatrix);cam.projectionMatrix.elements[0]*=.9;cam.projectionMatrix.elements[5]*=.9;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld(true);
  U.pVP25.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  const target=renderer.getRenderTarget();
  try{
   aux.visible=true;renderer.setRenderTarget(view);renderer.render(mir,cam);stats.draws++;
   stats.calls=renderer.info.render.calls;stats.triangles=renderer.info.render.triangles
  }finally{aux.visible=false;renderer.setRenderTarget(target)}
 }
 return {draw,dispose(){view?.dispose();for(const a of owned)a.dispose();mir.remove(aux);for(const m of aux.children)m.dispose?.()}}
}
