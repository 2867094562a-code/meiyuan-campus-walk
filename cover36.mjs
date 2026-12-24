import {floorAO36} from './ambient36.mjs';
// Two separate levels. Dimensions are for the virtual walk, not survey data.
// Five covered lanes align with the wall and apron in V3. The upper stadium remains unchanged.
const depth=4.68,top=17.25,end=-11.27,width=1.184,first=29.45;
const rampV=v=>Math.min(0,Math.max(-depth,(v-top)*depth/(top-end)));
const stairV=v=>-depth+depth*Math.min(28,Math.max(0,Math.ceil((Math.abs(v)-43.0)*28/9.80-1e-6)))/28;
function dimensions(S){
 const F=S.field23,C=Math.cos(F.rotation),D=Math.sin(F.rotation),[X,Z]=F.center;
 const uv=(x,z)=>[(x-X)*C-(z-Z)*D,(x-X)*D+(z-Z)*C],world=(u,v)=>[X+u*C+v*D,Z+v*C-u*D];
 const base=S.grade22?.pads?.W02??0;
 const rel=(x,z)=>base-(S.grade22?.at(x,z)??0);
 return {C,D,uv,world,base,rel}
}
export function trackZone36(S){
 if(!S.field23||!S.cover36)return null;
 const {world,uv,base,rel}=dimensions(S);
 const bounds=[],pillars=[];
 const barrier=(x0,z0,x1,z1,lo,hi)=>bounds.push({x0,z0,x1,z1,lo,hi});
 const upper=(x,z,X,Z)=>barrier(x,z,X,Z,-.38,1.074);
 const low=(x,z,X,Z)=>barrier(x,z,X,Z,-depth-.09,-.25);
 // Perimeter and support shafts. No collision geometry is fitted to a photograph.
 low(26.33,-50.5,26.66,50.5);
 for(const s of [-1,1]){
  const edge=(u,v,x,z)=>low(u,Math.min(s*v,s*z),x,Math.max(s*v,s*z));
  edge(26.51,28.34,28.457,33.68);
  edge(26.45,50.23,48.12,50.54);
  edge(48.02,43,48.8,50.33);
  edge(48.02,37.51,48.8,40.64);
  edge(48.01,40.32,51.93,40.64);
  const side=(u,v,x,z)=>barrier(u,Math.min(s*v,s*z),x,Math.max(s*v,s*z),-depth,1.04);
  side(48.62,43,48.8,52.81);side(51.84,40.6,52.02,52.81);
  upper(48.72,s>0?40.48:-40.77,51.99,s>0?40.77:-40.48);
  upper(48.66,s>0?40.55:-43.09,48.82,s>0?43.09:-40.55);
 }
 low(48.0,-11.27,48.22,40.34);
 low(48,-11.27,49.32,-11.04);
 // daylight slots open at a high sill, inaccessible edges stay solid
 barrier(49.10,-11.27,49.30,17.26,-depth,1.11);upper(49.09,-17.3,49.30,-11.27);
 barrier(55.3,-17.31,55.52,17.26,-depth,1.11);
 upper(49.18,-17.48,55.53,-17.25);
 // V4 00:21.087, 00:27.085, 00:31.082 and 00:34.078.
 // The slope opens into a deeper bay flanked by white posts, not a wall.
 low(55.3,-40.45,55.52,-17.31);
 low(51.93,-40.64,55.46,-40.32);
 for(const x of [49.63,54.96])for(const v of [-13.35,-21.79,-30.23,-38.67]){
   pillars.push([x,v]);low(x-.366,v-.366,x+.366,v+.366)
 }
 for(const x of [37.06,45.49])for(let j=-5;j<=5;j++){
  const z=j*8.73+.32;pillars.push([x,z]);low(x-.365,z-.365,x+.365,z+.365)
 }
 const inBox=(x,z)=>Math.abs(x-S.field23.center[0]-40)<20&&Math.abs(z-S.field23.center[1])<58;
 function env(p,y){
  const [x,z]=p;if(!inBox(x,z))return null;
  const [u,v]=uv(x,z),abs=Math.abs(v),add=rel(x,z);
  if(u<25.5||u>56.15||abs>54)return null;
  const slope=u>=49.3&&u<=55.3&&v>=-17.25&&v<top;
  const stairs=u>=48.8&&u<=51.84&&abs>=40.64&&abs<52.8;
  const room=u>26.33&&u<48.23&&abs<50.5||u>=48&&u<55.31&&v>=-40.32&&v<=end||u>=48&&u<48.81&&abs>=40.64&&abs<=43;
  let floor=slope?rampV(v):stairs?stairV(v):room&&y< -1.82?-depth:0;
  if(slope||stairs||floor<-.1)floor+=add;
  return {u,v,floor,add,room,slope,stairs}
 }
 function blocked(p,y,H,R){
  const e=env(p,y);if(!e)return null;
  const {u,v,slope,stairs,room,floor,add}=e;
  for(const b of bounds)if(y<b.hi+add-.024&&y+H>b.lo+add+.02&&u>b.x0-R&&u<b.x1+R&&v>b.z0-R&&v<b.z1+R)return true;
  if(slope||stairs||y< -1.82){
   if(!(slope||stairs||room))return true;
   if(!slope&&!stairs&&y+H>-.28+add)return true;
   return false
  }
  return null
 }
 return {world,uv,base,bounds,pillars,env,blocked,level:(p,y)=>{const e=env(p,y);return e&&(e.slope||e.stairs||e.floor< -1.85)?e.floor:null}}
}

// Wall-side track as seen on V3 near 00:15. Exposed services and two public stairheads
// are reconstructed as independent art. All stair grades and routes are estimates.
export function addCoveredTrack36(T,scene,S){
 if(!S.cover36)return;
 const shape=trackZone36(S),{base,pillars}=shape,field=S.field23;
 const g=new T.Group(),inside=new T.Group(),open=new T.Group();
 g.name='V36 / 五道风雨跑道';g.userData.datum=base;
 g.position.set(field.center[0],base,field.center[1]);g.rotation.y=field.rotation;scene.add(g);
 inside.name='V36 / 场下侧坪';open.name='V36 / 坡道与两端踏步';g.add(inside,open);
 scene.userData.track36={g,inside,open,shape};
 const W=0xf1f0e7,pipe=0xad3028,gray=0x8c9291,pale=0xd1d3cc,steel=0x505d60,y=-depth;
 const box=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,9);
 const collar=new T.CylinderGeometry(1.27,.512,.691,4);collar.rotateY(Math.PI/4);
 const mat=(c,r=.8,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const neutral=mat(0xffffff,.88),brushed=mat(0xffffff,.51,.29),warm=mat(0xffffff,.62);
 warm.emissive.set(0xffedcf);warm.emissiveIntensity=.45;warm.userData.lighting='interior';
 const batches=new Map(),o=new T.Object3D();
 function put(parent,geo,material,col,x,Y,z,w,h,d,rx=0,ry=0,rz=0){
  const key=parent.id+'/'+geo.id+'/'+material.id;
  if(!batches.has(key))batches.set(key,{parent,geo,material,list:[]});
  o.position.set(x,Y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix();
  batches.get(key).list.push([o.matrix.clone(),new T.Color(col)])
 }
 const rect=(...a)=>put(inside,box,neutral,...a),beam=(...a)=>put(open,box,neutral,...a),iron=(...a)=>put(open,box,brushed,...a);
 const rail=(x,z,Z,top,bottom)=>{
  const len=Math.abs(Z-z),N=Math.ceil(len/1.42);
  for(let j=0;j<=N;j++){
   const t=j/N,base=bottom(t),h=top(t)-base;
   iron(steel,x,base+.5*h,z+(Z-z)*t,.043,h,.048)
  }
  for(const h of [0,.472]){
   const dz=Z-z,dy=top(1)-top(0);
   iron(h?0x878b89:0x8f9698,x,(top(0)+top(1))*.5-h,(z+Z)*.5,.066,h?.039:.066,Math.hypot(dz,dy)+.012,-Math.atan2(dy,dz))
  }
 };
 function mesh(parent,geo,m,name,x,Y,z){
  const obj=new T.Mesh(geo,m);obj.name=name;obj.position.set(x,Y,z);obj.receiveShadow=true;parent.add(obj);return obj
 }
 function word(text,fg,bg){
  const c=document.createElement('canvas');c.width=1536;c.height=128;
  const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height);
  ctx.font='700 84px Microsoft YaHei, sans-serif';ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,768,65,1470);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return new T.MeshStandardMaterial({map,roughness:.87,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.235})
 }
 const L=5*width,trackCenter=first+L/2;
 // One surface for the paint and the track. Number glyphs are part of the generated
 // marking map, not coplanar decal geometry. Gray apron on the right when facing -Z.
 const paint=document.createElement('canvas');paint.width=1024;paint.height=320;
 const pen=paint.getContext('2d');pen.fillStyle='black';pen.fillRect(0,0,1024,320);
 pen.fillStyle='white';pen.textAlign='center';pen.textBaseline='middle';pen.font='bold 205px Arial';
 for(let i=0;i<5;i++)pen.fillText(String(5-i),(i+.5)*1024/5,165,148);
 const tex=new T.CanvasTexture(paint);tex.anisotropy=4;
 const floor=mat(0xffffff,.75),F=mesh(inside,new T.BoxGeometry(21.34,.19,100.52),floor,'V36 / 五道、侧坪与运动标线',37.33,y-.095,0);
 F.userData.trackFloor36=true;floorAO36(T,F,'floor');
 floor.onBeforeCompile=sh=>{
  sh.uniforms.numbers36={value:tex};
  sh.vertexShader='varying vec2 fieldPos36;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfieldPos36=vec2(position.x+37.33,position.z);');
  sh.fragmentShader='uniform sampler2D numbers36; varying vec2 fieldPos36;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float u=fieldPos36.x;float v=fieldPos36.y;
   float aa=clamp(fwidth(u)*.9,.004,.08);
   float k=(u-29.45)/1.184;
   float inside36=smoothstep(-.024-aa,-.024+aa,k)*(1.-smoothstep(5.024-aa,5.024+aa,k));
   float edge36=abs(k-floor(k+.5))*1.184;
   float crossing=min(abs(v-30.),abs(v+39.));
   vec3 out36=vec3(.283,.278,.231);
   float border36=abs(u-35.97);
   float detail36=min(abs(u-40.65),min(abs(u-44.48),abs(u-46.45)));
   float fine36=min(detail36,abs(mod(v+.82,4.365)-2.1825)+(u<40.65?.9:0.));
   float marking=max(1.-smoothstep(.029,.029+aa,fine36),1.-smoothstep(.086,.086+aa,border36));
   out36=mix(out36,vec3(.601,.473,.196),marking*.75);
   vec3 lane36=vec3(.333,.093,.066);
   float ln36=1.-smoothstep(.019,.019+aa,min(edge36,crossing));
   vec2 label36=vec2(k*.2,.5-(v-30.99)/1.60);
   float digit36=texture2D(numbers36,clamp(label36,0.,1.)).r;
   lane36=mix(lane36,vec3(.871,.849,.739),max(ln36,digit36));
   vec3 al36=mix(out36,lane36,inside36);
   float speck36=fract(sin(dot(floor(fieldPos36*161.),vec2(15.651,39.61)))*28962.);
   al36*=1.+.19*(speck36-.5)*(1.-smoothstep(.012,.08,fwidth(u)))+.019*sin(u*4.52+cos(1.182*v));
   diffuseColor.rgb*=al36;
  `);
  sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(.685,.88,inside36);
  `)
 };
 // Floor contact, caps, white walls, recessed openings, neutral service runs.
 const ceiling36=mat(0xeceee9,.926);ceiling36.emissive.setRGB(.092,.109,.133);
 const deck=mesh(inside,new T.BoxGeometry(21.60,.306,100.62),ceiling36,'V36 / 暗部反光的露明板底',37.213,-.184,0);
 rect(W,26.487,y/2,0,.327,4.57,100.88);
 rect(0xb3b7b2,26.687,y+.125,0,.076,.25,100.53);
 for(const side of [-1,1]){
  rect(W,37.31,y/2,side*50.401,21.65,4.64,.284);
  for(const n of [0,1,2,3,4,5]){
   const z=side*(4.05+n*8.34);
   rect(0x969f9b,26.752,y+1.56,z,.152,1.42,2.344);
   rect(0x628785,26.851,y+1.58,z,.076,1.262,2.189);
   for(const k of [-1,1])rect(0xf4f1e4,26.86,y+1.569,z+k*1.157,.143,1.422,.086);
   rect(pale,26.861,y+.861,z,.184,.1,2.42);
   rect(W,26.889,y+1.578,z,.052,1.34,.054);
  }
  {
   const line=mesh(inside,new T.BoxGeometry(31,1.046,.018),word('享受乐趣　增强体质　健全人格　锤炼意志','#214875','#f1f0e7'),'V36 / 运动主题墙',26.683,y+3.15,side*24);
   line.rotation.y=Math.PI/2;
  }
  // Small raised wall-side landing modelled separately from the two exterior flights.
  const z=side*30;
  rect(W,27.585,y+.486,z,1.78,.972,3.28);
  for(let k=0;k<6;k++)rect(0xb3b5b1,27.585,y+.081*(6-k),z+side*(1.795+.323*k),1.771,.162*(6-k),.322);
  for(let j=-1;j<=1;j++)rect(steel,28.397,y+1.401,z+j*1.48,.046,.88,.052);
  rect(steel,28.395,y+1.851,z,.056,.056,3.07);
  rect(steel,28.395,y+1.342,z+side*2.545,.055,.055,2.34,side*.47)
 }
 for(const [x,z]of pillars){
  rect(0xf6f4e9,x,y/2-.185,z,.726,4.321,.726);
  rect(0x979e9b,x,y+.108,z,.744,.215,.744);
  put(inside,collar,neutral,0xebe9e0,x,-.756,z,1,1,1,0,Math.PI/4);
  rect(W,x,-.383,z,1.92,.131,1.92);
  if(x<48)rect(0xe9e7df,x,-.422,z,.89,.205,8.72)
 }
 for(const [n,x]of [27.478,35.934,39.2,43.49,44.125,47.29].entries()){
  const h=n===2?-.956:-.722,w=n===2?.071:.045;
  put(inside,tube,brushed,n===4?0x858686:pipe,x,h,0,w,100.20,w,Math.PI/2);
  for(let j=-11;j<=11;j++){
   rect(0x828c8b,x,(h-.304)*.5,j*4.36,.022,-h-.25,.024);
   put(inside,tube,brushed,0x693834,x,h,j*4.36,w+.012,.069,w+.012,Math.PI/2)
  }
 }
 for(let i=-5;i<6;i++){
  put(inside,tube,brushed,0xb44333,37.24,-.676,i*8.73+2.8,.035,20.43,.035,0,0,Math.PI/2);
  for(const x of [30.86,41.4,46.52]){rect(gray,x,-.402,i*8.73+1.98,.29,.123,1.81);put(inside,box,warm,0xf4f5e9,x,-.48,i*8.73+1.98,.209,.052,1.74)}
 }
 // Exterior wall with tall, narrow diffuse lights on the arcade line.
 for(const [a,b] of [[-50.34,-43],[-11.27,40.64],[43,50.34]]){
   rect(W,48.108,-2.42,(a+b)/2,.207,4.56,b-a);
   const n=Math.floor((b-a)/4.04);
   for(let i=0;i<n;i++){
    const z=a+(i+.5)*(b-a)/n;
    rect(0xa7aeac,47.89,y+2.08,z,.19,3.64,3.544);
    put(inside,box,warm,0xb3c9ba,47.76,y+2.07,z,.078,3.394,3.34);
    rect(W,47.694,y+2.07,z,.093,3.47,.089)
   }
 }
 // Inset ramp with a slotted grate and a shallow curved white parabolic fascia.
 const span=top-end;
 const asphalt=mat(0x666366,.93);
 const ramp=mesh(open,new T.BoxGeometry(5.998,.14,Math.hypot(span,depth)),asphalt,'V36 / 室外下坡',52.3,y/2-.07095,(end+top)/2);
 ramp.rotation.x=-Math.atan2(depth,span);
 const bayFloor=mat(0xada598,.661);
 const landing=mesh(inside,new T.BoxGeometry(7.30,.18,40.32+end),bayFloor,'V38 / 坡底拓宽侧坪',51.65,y-.09,(end-40.32)/2);
 floorAO36(T,landing,'floor');
 rect(0xe9e5da,53.72,-2.458,-40.463,3.60,4.56,.279);
 rect(0xe9e5da,55.402,-2.447,-28.79,.204,4.58,23.071);
 rect(0xc9bba0,55.231,y+.148,-28.79,.142,.291,23.02);
 rect(0xe9e5da,51.71,-.194,-28.86,7.386,.315,23.20);
 // Thin edge returns and service lines remain clear of the walking capsule.
 for(const x of [49.63,54.96]){
   rect(0xdcdcd3,x,-.407,-26.0,.797,.182,28.42);
   for(const q of [-1,1])rect(0xf0eee5,x+q*.376,-2.35,-13.35,.039,3.886,.702);
 }
 for(const x of [50.52,53.61]){
    put(inside,tube,brushed,x<52?0x9f483a:0x737b79,x,-.711,-26.21,.053,27.91,.053,Math.PI/2);
    for(let i=0;i<7;i++)rect(steel,x,-.464,-13.68-i*4.283,.026,.47,.032)
 }
 for(const v of [-14.96,-23.41,-31.85,-39.77]){
   rect(gray,52.25,-.44,v,1.74,.164,.235);
   put(inside,box,warm,0xfff3db,52.25,-.527,v,1.626,.035,.195);
   put(inside,tube,brushed,0xb14d38,51.22,-.84,v-1.018,.042,8.1,.042,0,0,Math.PI/2)
 }
 // Low wall panels at the far end make the depth of the span readable.
 for(let c=0;c<5;c++){
   rect(0x657877,52.33+.61*c,-2.282,-40.301,.489,.767,.056);
   rect(0xb4b9b0,52.33+.61*c,-2.69,-40.265,.532,.05,.113)
 }
 beam(0x464542,52.3,y+.006,end-.24,5.98,.021,.346);
 for(let n=0;n<80;n++)iron(0x797877,49.35+n*.07455,y+.016,end-.24,.031,.014,.351);
 beam(W,49.208,y/2+.38,(end+top)/2,.184,5.441,span);
 beam(W,55.402,y/2+.38,0,.20,5.441,34.50);
 beam(W,52.303,.365,-17.351,6.43,1.11,.19);
 beam(0xd8d5c9,49.21,.208,(end-17.25)/2,.189,1.12,17.25+end);
 beam(W,52.38,-.195,-14.26,6.29,.316,5.98);
 beam(W,48.557,-.189,-14.26,1.32,.31,5.98);
 for(let j=-9;j<=9;j++){
  const x=52.305+j*.596,z=-11.24+.019*j*j;
  beam(0xeee9de,x,.026,z,.608*Math.hypot(1,j*.064),1.22,.255,0,-Math.atan(j*.064))
 }
 const sign=mesh(open,new T.BoxGeometry(3.81,.56,.051),word('享 受 乐 趣   增 强 体 质','#a73830','#efebe2'),'V38 / 运动题字',52.3,.039,-10.864);
 for(const x of [49.206,55.397])rail(x,-17.24,17.25,()=>1.115,()=>.767);
 // Two upper stairheads. Treads, supports and handrails use the same count as walking.
 for(const s of [-1,1]){
  beam(0xc6c7bf,49.926,y-.111,41.82*s,3.854,.222,2.36);
  beam(W,48.404,-.165,41.82*s,.785,.261,2.36);
  beam(W,49.174,y/2,40.52*s,5.67,4.733,.236);
  for(let i=0;i<28;i++){
   const high=y+(i+1)*depth/28,z=s*(43+(i+.5)*.35);
   beam(i%2?0xb3b4af:0xbabbb6,50.32,high-.117,z,3.034,.234,.35);
   beam(0xe2dfd0,50.32,high+.0025,z-s*.136,3.041,.005,.029)
  }
  for(const u of [48.716,51.927]){
   const begin=u<50?43:40.64;
   beam(W,u,y/2,(begin+52.8)*s*.5,.168,-y+.029,52.8-begin);
   rail(u,40.64*s,52.8*s,()=>1.046,()=>0);
   rail(u<50?48.938:51.702,43.07*s,52.737*s,t=>y+.982+t*4.619,t=>y+.043+t*4.619);
  }
  for(const u of [48.716,50.336,51.927])iron(steel,u,.546,40.685*s,.054,1.069,.054);
  for(const h of [1.041,.554])iron(steel,50.321,h,40.685*s,3.282,.067,.065)
 }
 for(const {parent,geo,material,list} of batches.values()){
   const m=new T.InstancedMesh(geo,material,list.length);
   list.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});
   m.receiveShadow=true;m.name='V36 / 场地分件';m.computeBoundingSphere();parent.add(m)
 }
 g.traverse(o=>{if(o.isMesh)o.userData.absolute22=true});
 return g
}
