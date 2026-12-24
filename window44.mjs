// Interior mapping on registered exterior panes only. No world-space cards, no new depth buffer writes.
// Window frame and glazing keep their original AO, draw range, LOD and visibility.
const paneCode = `
uniform vec4 roomMask44;
uniform vec4 roomEntry44;
uniform float roomHeights44[9];
float shelf44(vec2 p,vec2 a,vec2 b,float aa){
 vec2 f=smoothstep(a-vec2(aa),a+vec2(aa),p)*(1.-smoothstep(b-vec2(aa),b+vec2(aa),p));
 return f.x*f.y;
}
`;
const paneMix=`
{
 vec3 wn44=inverseTransformDirection(normal,viewMatrix);
 float elev44=sitePos.y-roomEntry44.z;
 vec3 ray44=sitePos-cameraPosition;
 float d44=length(ray44);
 float aa44=clamp(.0013*d44,.012,.22);
 float cut44=roomMask44.x*(1.-smoothstep(.10,.30,abs(wn44.y)))*smoothstep(2.,6.2,d44);
 if(cut44>.001 && elev44>.11 && elev44<roomHeights44[8]-.10){
  int lv=0;
  for(int k=1;k<8;k++)if(elev44>=roomHeights44[k])lv=k;
  float bot=roomHeights44[lv],pitch=max(1.,roomHeights44[lv+1]-bot);
  float height=clamp((elev44-bot)/pitch,0.,1.);
  vec2 n=normalize(wn44.xz);
  vec2 axis=vec2(n.y,-n.x);
  float distToDoor=distance(sitePos.xz,roomEntry44.xy);
  // Keep the entrance and existing lobby visible. The room masking follows only its loaded level.
  if(lv==0)cut44*=smoothstep(2.65,5.6,distToDoor);
  if(abs(roomMask44.y-float(lv))<.1){
   cut44*=mix(1.,smoothstep(8.,16.,distToDoor)*smoothstep(4.,10.,d44),roomMask44.z);
  }
  cut44*=smoothstep(.055,.145,height)*(1.-smoothstep(.90,.99,height));
  float facing=max(.12,abs(dot(ray44.xz,n)));
  float lane=dot(sitePos.xz,axis)/4.28+roomEntry44.w;
  float id=fract(floor(lane)*.618034+float(lv)*.3478+roomEntry44.w);
  vec2 origin=vec2(fract(lane),height);
  vec2 rate=clamp(vec2(dot(ray44.xz,axis)/4.28,ray44.y/pitch)/facing,vec2(-2.),vec2(2.));
  vec2 limit=(mix(vec2(0.),vec2(1.),step(vec2(0.),rate))-origin)/(rate+vec2(.00001));
  float depth=max(.0,min(2.85+.39*id,min(limit.x,limit.y)));
  vec2 at=origin+rate*depth;
  float side=1.-smoothstep(2.67,2.9,depth);
  vec3 wall=mix(vec3(.125,.152,.144),vec3(.272,.235,.184),id);
  wall*=.88-.26*side;
  vec2 furniture=origin+rate*1.52;
  float shelf=shelf44(furniture,vec2(.09,.075),vec2(.27,.68),aa44);
  float table=shelf44(furniture,vec2(.24,.245),vec2(.87,.29),aa44);
  float lamp=shelf44(at,vec2(.22,.821),vec2(.82,.848),aa44);
  float interior=smoothstep(1.42,1.67,depth);
  wall=mix(wall,vec3(.092,.077,.064),max(shelf*step(.2,id),table)*interior);
  wall=mix(wall,vec3(.61,.505,.323),lamp*step(.53,id)*(1.-side));
  wall*=mix(.13,.93,campusDay);
  float weight=cut44*(.20+.1*id)*smoothstep(.08,.53,facing/d44);
  outgoingLight=mix(outgoingLight,wall,weight);
  diffuseColor.a=mix(diffuseColor.a,.90,weight);
 }
}
`;
export function attachWindows44(T,S,scene,cells){
 const rows=[],seen=new Set();
 for(const obj of scene.children){
  const h=cells.get(obj.userData?.v7Sample)?.h;
  if(!h||!obj.userData.publicExterior||h.v9OutdoorOpenSky||h.levels<2||h.height<5)continue;
  const ys=new Float32Array(9).fill(h.height);
  for(let i=0;i<h.levels&&i<8;i++)ys[i]=h.levelYs?.[i]??h.height*i/h.levels;
  const door=h.door?.p||h.c,id=h.id;
  const u=new T.Vector4(0,-1,0,h.levels);
  const e=new T.Vector4(door[0],door[1],S.grade22.pads[id]||0,(id.charCodeAt(0)*.41+Number(id.slice(1))*.37)%1);
  const row={id,h,u,surfaces:0,counts:new Array(h.levels).fill(0),detail:-1,compiled:0};
  obj.traverseVisible(m=>{
   if(!m.isMesh||!m.userData?.v9Glazing||m.userData.v9Glazing.kind!=='external')return;
   const mat=m.material;
   if(!mat?.userData.v9ClearGlass||!mat.userData._vis21||!m.geometry.attributes.campusAO)return;
   if(seen.has(mat))return;seen.add(mat);
   row.surfaces++;
   const prev=mat.onBeforeCompile,tag=mat.customProgramCacheKey();
   mat.customProgramCacheKey=()=>tag+'/window44';
   mat.onBeforeCompile=(sh,r)=>{
    prev.call(mat,sh,r);
    const end='#include <opaque_fragment>';
    if(!sh.fragmentShader.includes('varying vec3 sitePos')||!sh.fragmentShader.includes(end))throw Error('Window target '+id);
    sh.uniforms.roomMask44={value:u};sh.uniforms.roomEntry44={value:e};sh.uniforms.roomHeights44={value:ys};
    sh.fragmentShader=paneCode+sh.fragmentShader.replace(end,paneMix+'\n'+end);
    row.compiled++
   };
   mat.needsUpdate=true;
  });
  if(row.surfaces)rows.push(row)
 }
 function update(cam,rec,loaded,delta,playing){
  for(const row of rows){
   const {u,h,id}=row,here=rec?.id===id,ready=loaded?.id===id&&loaded.group?.visible;
   const lim=scene.userData.qualityBudget32?.tier===0?96:174;
   const d=Math.hypot(cam.position.x-h.c[0],cam.position.z-h.c[1]);
   const wanted=here||cam.position.y>=h.height+2?0:1-T.MathUtils.smoothstep(d,lim-25,lim);
   u.x=here?0:u.x+(wanted-u.x)*Math.min(1,8*delta);
   if(u.x<.001)u.x=0;
   if(ready){u.y=loaded.index;u.z=Math.min(1,u.z+delta*6)}else{u.z=Math.max(0,u.z-delta*5);if(!u.z)u.y=-1}
   row.detail=ready?loaded.index:-1;
  }
 }
 const stats=()=>rows.map(({id,u,surfaces,compiled,detail})=>({id,fade:u.x,detail,surfaces,compiled}));
 return {rows,stats,update}
}
