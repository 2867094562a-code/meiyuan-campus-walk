// Common local frame for the coloured surface, technical lines, and physical geometry.
// The visual widths use ordinary game athletic dimensions, not a surveyed/certified facility.
const local23=`
 vec2 localXZ=vField23-vec2(-346.38717,-8.92216);
 vec2 A23=mat2(.9995216,.03092854,-.03092854,.9995216)*localXZ;
 vec2 b23=abs(A23);
 float px23=clamp(max(fwidth(A23.x),fwidth(A23.y)),.008,.42);
`;
const track23=`
 float edge23=length(vec2(A23.x,max(0.,b23.y-42.195)))-36.50;
 float stroke23=abs(edge23-1.22*clamp(floor(edge23/1.22+.5),0.,8.));
 float mark23=1.-smoothstep(.018,.041+px23*.79,stroke23);
 mark23*=min(1.,.106/(px23+.027));
 float end23=abs(A23.y+36.0);
 if(A23.x>36.47 && A23.x<46.28){
  mark23=max(mark23,(1.-smoothstep(.017,.074+px23,end23))*min(1.,.14/(px23+.021)));
 }
 float grain23=dot(diffuseColor.rgb,vec3(.32,.5,.18));
 vec3 burnt=vec3(.378,.069,.041)*(.67+min(.65,grain23*1.74));
 if(edge23>10.1)burnt*=.88;
 if(edge23<-.07)burnt*=1.055;
 diffuseColor.rgb=mix(burnt,vec3(.91,.89,.82),mark23*.97);
`;
const turf23=`
 if(b23.x<34.06&&b23.y<52.56){
  float row23=mod(floor((A23.y+52.5)/4.03846),2.);
  float grain23=dot(diffuseColor.rgb,vec3(.28,.54,.18));
  float d23=min(abs(b23.x-33.68),min(abs(b23.y-52.18),b23.y));
  float ring23=abs(length(A23)-9.15);
  d23=min(d23,ring23);
  d23=min(d23,abs(length(vec2(b23.x,b23.y-41.18))-.105));
  if(b23.y<35.68)d23=min(d23,abs(length(vec2(b23.x,b23.y-41.18))-9.15));
  if(b23.y>=35.68)d23=min(d23,abs(b23.x-20.16));
  if(b23.x<20.16)d23=min(d23,abs(b23.y-35.68));
  if(b23.y>=46.68)d23=min(d23,abs(b23.x-9.16));
  if(b23.x<9.16)d23=min(d23,abs(b23.y-46.68));
  d23=min(d23,abs(length(vec2(33.68,52.18)-b23)-1.));
  float paint23=(1.-smoothstep(.039,.079+px23*.72,d23))*min(1.,.19/(px23+.03));
  vec3 field23=mix(vec3(.037,.195,.045),vec3(.074,.302,.056),row23)*(.78+min(.62,grain23*1.52));
  diffuseColor.rgb=mix(field23,vec3(.914,.93,.812),paint23*.94);
 }
`;
export function fieldFinish23(m,kind){
 m.customProgramCacheKey=()=>kind==='sward'?'pitch23':'oval23';
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 vField23;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvField23=position.xz;');
  sh.fragmentShader='varying vec2 vField23;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+local23+(kind==='sward'?turf23:track23))
 }
}
export function fieldFurniture(T,scene,S){
 const f=S.field23;if(!f)return;
 const G=new T.Group(),C=Math.cos(f.rotation),D=Math.sin(f.rotation);
 G.name='田径场 / 平台运动构件';G.userData.fixedDatum=S.grade22.pads.W02;G.position.set(f.center[0],0,f.center[1]);G.rotation.y=f.rotation;scene.add(G);
 const m=new T.Object3D(),store=new Map(),cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,10,1,false);
 const put=(geo,col,x,y,z,w,h,d,rx=0,ry=0)=>{
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(rx,ry,0);m.updateMatrix();
  if(!store.has(geo))store.set(geo,[]);store.get(geo).push([m.matrix.clone(),new T.Color(col)])
 };
 const white=0xe7ece3,al=0x65777a,metal=0x858c8b;
 const net=new T.BufferGeometry(),verts=[];
 for(const u of [-1,1]){
  put(cube,white,0,2.44,u*52.5,7.43,.121,.121);
  for(const side of [-1,1]){
   put(rod,white,side*3.66,1.22,u*52.5,.06,2.44,.06);
   put(cube,al,side*3.66,.031,u*53.255,.063,.06,1.51);
   put(cube,metal,side*3.66,1.215,u*53.648,.047,2.528,.047,-u*.293);
   put(cube,white,side*3.66,2.418,u*52.89,.05,.052,.78)
  }
  put(cube,white,0,.035,u*54.015,7.32,.049,.068);
  put(cube,white,0,2.397,u*53.28,7.32,.047,.047);
  for(let j=0;j<=45;j++){
   const x=(j/45-.5)*7.32;
   verts.push(x,.073,u*54.01,x,2.388,u*53.27,x,2.388,u*53.27,x,2.412,u*52.56)
  }
  for(let j=0;j<=15;j++){
   const y=.07+j*2.31/15,z=u*(54.01-j*.74/15);
   verts.push(-3.65,y,z,3.65,y,z);
   for(const e of [-1,1])verts.push(e*3.65,y,z,e*3.65,y,u*52.53)
  }
 }
 net.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 const mesh=new T.LineSegments(net,new T.LineBasicMaterial({color:0xe2ece8,transparent:true,opacity:.45,depthWrite:false}));G.add(mesh);
 const heads=new T.BoxGeometry();
 for(const q of S.propBlocks.filter(f=>f.role==='gameFieldLight')){
  const X=q.x-f.center[0],Z=q.z-f.center[1],x=C*X-D*Z,z=D*X+C*Z,t=Math.atan2(-x,-z);
  put(rod,al,x,7.29,z,.133,14.68,.133);put(cube,0x354579,x,.74,z,.50,1.47,.50);
  for(const i of [-1,0,1])for(const j of [0,1]){
   const X1=x+i*.571*Math.cos(t),Z1=z-i*.571*Math.sin(t);
   put(cube,al,X1,14.33+j*.48,Z1,.532,.409,.22,.05,t);
   put(heads,white,X1+Math.sin(t)*.129,14.29+j*.48,Z1+Math.cos(t)*.129,.468,.318,.058,.08,t)
  }
 }
 for(const [unit,cells] of store){
  const mat=new T.MeshStandardMaterial({roughness:.59,metalness:.18});
  if(unit===heads){mat.emissive.set(0xffedd7);mat.emissiveIntensity=.03;mat.userData.lighting='street'}
  const instance=new T.InstancedMesh(unit,mat,cells.length);instance.name='Athletic equipment / '+unit.type;
  cells.forEach(([t,c],j)=>{instance.setMatrixAt(j,t);instance.setColorAt(j,c)});G.add(instance)
 }
}

