import {cutStone25} from './tile25.mjs';
// Original periodic height fields. No photographs, billboard layers or vertex displacement.
// Three's tangent frame uses the undeformed UV gradients, including on two-sided risers.
const profile={
 granite:{period:.64,depth:.0032,mean:[.48328,.48023,.45269]},
 paver:{period:1.8,depth:.008,mean:[.46309,.45569,.41267]},
 brick:{period:1.2,depth:.0096,mean:[.31121,.10005,.07490]},
 asphalt:{period:1.28,depth:.0064,mean:[.10315,.10608,.10303]}
};
const vertexHeader=`varying vec2 reliefUv45;
`;
const fragmentHeader=vertexHeader+`
uniform float depth45, normalPower45, gain45;
uniform int inspect45;
uniform sampler2D height45;
vec2 parallax45(vec2 origin, vec3 towardsEye, vec2 dx, vec2 dy, float fade){
 float vz=towardsEye.z;
 float amount=fade*smoothstep(.105,.30,vz)*depth45;
 if(amount<.00001)return origin;
 // March down from the high points. Interpolate between the last pair of samples.
 float layers=ceil(mix(float(STEPS45),float(MIN45),clamp(vz,0.,1.)));
 vec2 advance=-towardsEye.xy*(amount/max(.22,vz))/layers;
 vec2 uv=origin;
 float before=1.-textureGrad(height45,uv,dx,dy).r;
 for(int i=1;i<=STEPS45;i++){
  uv+=advance;
  float after=1.-textureGrad(height45,uv,dx,dy).r-float(i)/layers;
  if(after<=0.)return uv-advance*clamp(-after/max(1e-6,before-after),0.,1.);
  before=after;
 }
 return uv;
}
`;
function attach(T,m,key,packs,mobile,control,settings,panels=false){
 const road=key==='asphalt',brick=key==='brick';
 const p=profile[key],maps=packs[key],prev=m.onBeforeCompile,cache=m.customProgramCacheKey();
 const tag='relief45-2/'+key+(panels?'/panel':'')+(mobile?'/touch':'/desktop');
 m.customProgramCacheKey=()=>cache+'/'+tag;
 const depth={value:p.depth/p.period};
 m.userData.relief45={key,period:p.period,depth:p.depth,profile:tag};
 settings.push({depth,scale:p.depth/p.period});
 m.onBeforeCompile=function(sh,r){
  prev.call(this,sh,r);
  Object.assign(sh.uniforms,{height45:{value:maps.height},depth45:depth,normalPower45:control.normal,
   gain45:control.gain,inspect45:control.inspect});
  const uv=road?'uv*1.25':brick?'uv*4.2':'uv';
  sh.vertexShader=vertexHeader+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nreliefUv45='+uv+';');
  if(panels===2){
   sh.vertexShader='varying float coverage45;\n'+sh.vertexShader.replace('reliefUv45=uv;',`
    vec2 edge45=vec2(normal.z,-normal.x);
    reliefUv45=(abs(normal.y)>.7?vec2(position.x,-position.z):vec2(dot(edge45,position.xz),position.y))/.64;
    vNormalMapUv=reliefUv45;
    coverage45=step(11.68,position.x)*step(position.x,26.57)*step(-.69,position.y)*step(position.y,1.72)*step(.105,position.z)*step(position.z,5.73);
   `);
   sh.fragmentShader='varying float coverage45;\n'+sh.fragmentShader;
  }else if(panels){
   sh.vertexShader='varying float coverage45;\n'+sh.vertexShader.replace('reliefUv45=uv;',`
    vec3 point45=(instanceMatrix*vec4(position,1.)).xyz;
    vec3 dir45=normalize(mat3(instanceMatrix)*normal);
    vec2 axis45=vec2(dir45.z,-dir45.x);
    reliefUv45=(abs(dir45.y)>.7?vec2(point45.x,-point45.z):vec2(dot(axis45,point45.xz),point45.y))/.64;
    vNormalMapUv=reliefUv45;
    // The visibility pass compacts instanceColor and instanceMatrix together.
    float low45=min(instanceColor.r,min(instanceColor.g,instanceColor.b));
    float high45=max(instanceColor.r,max(instanceColor.g,instanceColor.b));
    coverage45=step(.33,low45)*(1.-step(.142,high45-low45));
   `);
   sh.fragmentShader='varying float coverage45;\n'+sh.fragmentShader;
  }
  const packed=road?'uniform sampler2D tar45,stones45,tarR45;\n':brick?'uniform sampler2D border45;\n':'';
  if(road)Object.assign(sh.uniforms,{tar45:{value:maps.albedo},stones45:{value:maps.normal},tarR45:{value:maps.roughness}});
  if(brick)sh.uniforms.border45={value:control.border};
  const common=`
   vec2 dx45=dFdx(reliefUv45),dy45=dFdy(reliefUv45);
   float footprint45=max(length(dx45),length(dy45))*512.;
   float dist45=length(vViewPosition);
   float close45=(1.-smoothstep(3.5,11.,dist45))*(1.-smoothstep(3.,15.,footprint45));
   float detail45=(1.-smoothstep(10.,28.,dist45))*(1.-smoothstep(8.,29.,footprint45));
   vec3 front45=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
   mat3 frame45=getTangentFrame(-vViewPosition,front45,reliefUv45);
   #ifdef DOUBLE_SIDED
    frame45[0]*=gl_FrontFacing?1.:-1.;
    frame45[1]*=gl_FrontFacing?1.:-1.;
   #endif
   vec3 eye45=normalize(vViewPosition)*frame45;
   vec2 hit45=parallax45(reliefUv45,eye45,dx45,dy45,close45);
   float active45=gain45${panels?'*coverage45':''};
   float amount45=detail45*active45;
   vec3 normal45=vec3(0.,0.,1.);
   vec3 tone45=vec3(1.);
   float coarse45=.8;
   float shadow45=1.;
  `;
  const read=`
   normal45=textureGrad(${road?'stones45':'normalMap'},hit45,dx45,dy45).xyz*2.-1.;
   tone45=textureGrad(${road?'tar45':'map'},hit45,dx45,dy45).rgb;
   coarse45=textureGrad(${road?'tarR45':'roughnessMap'},hit45,dx45,dy45).r;
   float variance45=clamp(1.-dot(normal45,normal45),0.,.2);
   coarse45=clamp(sqrt(coarse45*coarse45+.4*variance45),.42,.985);
   shadow45=.84+.16*textureGrad(height45,hit45,dx45,dy45).r;
  `;
  const local=brick?`
    float edge45=1.-smoothstep(.041,.046,fract(vMapUv.x));
    vec3 ribbon45=textureGrad(border45,vMapUv,dx45/4.2,dy45/4.2).rgb;
    tone45=mix(tone45*vec3(1.35,1.42,1.51),ribbon45,edge45);
    amount45*=1.-edge45;
    diffuseColor.rgb*=tone45;
  `:`
    vec3 grain45=tone45/vec3(${p.mean.join(',')});
    diffuseColor.rgb*=mix(vec3(1.),grain45,${key==='paver'?'1.':'0.85'}*active45);
  `;
  const normal=`
    vec3 bump45=vec3(normal45.xy*normalPower45,max(.08,normal45.z));
    normal=normalize(mix(normal,normalize(tbn*bump45),amount45));
  `;
  const probes=`
    reflectedLight.indirectDiffuse*=mix(1.,shadow45,amount45);
    #include <aomap_fragment>
  `;
  const debug=`
    if(inspect45==1)outgoingLight=normal45*.5+.5;
    if(inspect45==2)outgoingLight=vec3(textureGrad(height45,hit45,dx45,dy45).r);
    if(inspect45==3)outgoingLight=vec3(abs(hit45-reliefUv45)*96.,amount45);
    if(inspect45==4)outgoingLight=vec3(coarse45);
    if(inspect45==5&&active45>0.)outgoingLight=vec3(1.,0.,.18);
    #include <opaque_fragment>
  `;
  let fs=packed+fragmentHeader.replaceAll('STEPS45',mobile?'12':'24').replaceAll('MIN45',mobile?'5':'9')+sh.fragmentShader;
  if(road){
   // Keep the original long-distance asphalt, including its macro tint, solar film and wet finish.
   fs=fs.replace('#include <color_fragment>',common+`
    if(amount45>.001){
     ${read}
     diffuseColor.rgb=mix(diffuseColor.rgb,tone45*diffuse*vec3(.823,.841,.886),amount45);
    }
    #include <color_fragment>`)
    .replace('/* wet25 */','roughnessFactor=mix(roughnessFactor,coarse45,amount45);\n/* wet25 */')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
  }else{
   fs=fs.replace('#include <map_fragment>',common+read+local)
    .replace('#include <normal_fragment_maps>',normal)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,coarse45,amount45);\n/* wet25 */');
  }
  sh.fragmentShader=fs.replace('#include <aomap_fragment>',probes).replace('#include <opaque_fragment>',debug);
 };
 m.needsUpdate=true;
}

// The campus field uses eight 60 cm cells. The finer height pack has three.
// Measure the joint centres in the two textures and transform the height
// sample, not the albedo. All five field lookups share the same displaced UV.
function streetPaving54(T,field,old,height,mobile,control,settings){
 const m=field.clone(),period=4.8,ratio=period/profile.paver.period;
 const scale=profile.paver.depth/profile.paver.period,depth={value:scale};
 const tint=old!==field&&old.vertexColors;
 m.name='campus:pave-joined';
 m.vertexColors=tint;
 m.side=old.side;
 m.userData.relief45={key:'paver',period,depth:profile.paver.depth,profile:'field54'};
 const shift=`
    // Invert Z to match texture Y, including the fractional joint offset.
    vec2 reliefUV54=(vMapUv*8.+vec2(-.042,.097))/3.;
    vec2 dx54=gx25*ratio54,dy54=gy25*ratio54;
    float near54=(1.-smoothstep(3.5,11.,length(vViewPosition)))*(1.-smoothstep(3.,15.,max(length(dx54),length(dy54))*512.));
    vec3 front54=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
    mat3 basis54=getTangentFrame(-vViewPosition,front54,reliefUV54);
    vec3 eye54=normalize(vViewPosition)*basis54;
    vec2 hit54=parallax45(reliefUV54,eye54,dx54,dy54,near54*gain45);
    offset25+=(hit54-reliefUV54)/ratio54;
 `;
 cutStone25(T,m,'pave',mobile,shift);
 const prev=m.onBeforeCompile,cache=m.customProgramCacheKey();
 const baseScale=m.normalScale.clone();
 settings.push({depth,scale,normal:(v)=>m.normalScale.copy(baseScale).multiplyScalar(v)});
 m.customProgramCacheKey=()=>cache+'/joined54'+(tint?'/inlay':'');
 m.onBeforeCompile=function(sh,r){
  prev.call(this,sh,r);
  Object.assign(sh.uniforms,{height45:{value:height},depth45:depth,gain45:control.gain,
   normalPower45:control.normal,inspect45:control.inspect,ratio54:{value:ratio}});
  if(tint)sh.vertexShader=sh.vertexShader.replace('#include <color_vertex>',`
    #include <color_vertex>
    // Neutral limestone continues through the apron. Retain the red bonds.
    vColor.rgb=vColor.r-vColor.b>.165?clamp(vColor.rgb/vec3(.624,.572,.497),0.,1.):vec3(1.);
  `);
  sh.fragmentShader='uniform float ratio54;\n'+fragmentHeader.slice(vertexHeader.length)
   .replaceAll('STEPS45',mobile?'12':'24').replaceAll('MIN45',mobile?'5':'9')+sh.fragmentShader.replace('#include <opaque_fragment>',`
    if(inspect45==1)outgoingLight=textureGrad(normalMap,vMapUv+offset25,gx25,gy25).rgb;
    if(inspect45==2)outgoingLight=vec3(textureGrad(height45,hit54,dx54,dy54).r);
    if(inspect45==3)outgoingLight=vec3(abs(hit54-reliefUV54)*96.,near54);
    if(inspect45==4)outgoingLight=vec3(roughnessFactor);
    if(inspect45==5&&gain45>0.)outgoingLight=vec3(1.,0.,.18);
    #include <opaque_fragment>
   `);
 };
 return m
}

// Partition original faces before 64 m visibility tiling. Keep the existing material where
// a triangle's bounding rectangle meets either protected circle. Positions stay bit-identical.
function bindFaces(T,S,o,choose,make,stats){
 if(!o)return;
 const g=o.geometry,{position:p,normal:n,color:c}=g.attributes;
 const old=Array.isArray(o.material)?o.material.slice():[o.material];
 const idx=g.index,order=idx?.array,materials=old.slice(),cache=new Map(),swatch=new T.Color();
 const streams=old.map(()=>[]),uv=g.attributes.uv?null:new Float32Array(p.count*2);
 const read=i=>order?order[i]:i;
 const groups=g.groups.length?g.groups:[{start:0,count:idx?.count??p.count,materialIndex:0}];
 const section={name:o.name,kept:0,reserved:0,minimum:null,faces:{}};
 for(const {start,count,materialIndex:t} of groups){
  for(let k=start;k<start+count;k+=3){
   const a=read(k),b=read(k+1),d=read(k+2);
   const kind=choose(old[t],c?swatch.fromBufferAttribute(c,a).getHex():0);
   let out=t;
   if(kind){
    const x=p.getX(a),z=p.getZ(a);
    const l=Math.min(x,p.getX(b),p.getX(d)),r=Math.max(x,p.getX(b),p.getX(d));
    const u=Math.min(z,p.getZ(b),p.getZ(d)),v=Math.max(z,p.getZ(b),p.getZ(d));
    let dist=Infinity;
    for(const {c:[cx,cz]} of S.gates)dist=Math.min(dist,Math.hypot(Math.max(cx-r,l-cx,0),Math.max(cz-v,u-cz,0)));
    if(dist>69){
     const id=t+'/'+kind;
     if(!cache.has(id)){cache.set(id,materials.length);materials.push(make(old[t],kind));streams.push([])}
     out=cache.get(id);section.faces[kind]=(section.faces[kind]||0)+1;
     section.minimum=Math.min(section.minimum??Infinity,dist);
     if(uv){
      let nx=n.getX(a),nz=n.getZ(a),flat=Math.abs(n.getY(a))>.68;
      const period=kind==='joined'?4.8:profile[kind].period,len=Math.hypot(nx,nz)||1;
      for(const j of [a,b,d]){
       uv[j*2]=(flat?p.getX(j):(nz*p.getX(j)-nx*p.getZ(j))/len)/period;
       uv[j*2+1]=(flat?-p.getZ(j):p.getY(j))/period;
      }
     }
    }else section.reserved++;
   }
   if(out===t)section.kept++;
   streams[out].push(a,b,d);
  }
 }
 if(!cache.size)return;
 if(uv)g.setAttribute('uv',new T.BufferAttribute(uv,2));
 const indices=new (p.count>65535?Uint32Array:Uint16Array)(idx?.count??p.count);
 let i=0;g.clearGroups();
 streams.forEach((a,j)=>{if(a.length){indices.set(a,i);g.addGroup(i,a.length,j);i+=a.length}});
 if(i!==indices.length)throw Error('铺地分区面数不一致');
 g.setIndex(new T.BufferAttribute(indices,1));o.material=materials;
 stats.push(section);
}

// Cladding panels and stair noses are instanced unit boxes. Project in metres after
// each instance transform. Metal frames and dark trims retain their original finish.
function coatPanels(T,S,scene,make,stats){
 const matrix=new T.Matrix4(),box=new T.Box3(),point=new T.Vector3(),color=new T.Color();
 scene.updateMatrixWorld(true);
 for(const name of ['Lake18 / extension treads','N13 / 梯厅外阶、窗楣与幕墙龙骨']){
  const o=scene.getObjectByName(name);
  if(!o?.isInstancedMesh||!o.instanceColor)continue;
  const entry={name,minimum:Infinity,panels:0,retained:0};
  o.geometry.computeBoundingBox();
  for(let j=0;j<o.count;j++){
   o.getMatrixAt(j,matrix);
   box.copy(o.geometry.boundingBox).applyMatrix4(matrix.premultiply(o.matrixWorld));
   for(const {c} of S.gates)entry.minimum=Math.min(entry.minimum,box.distanceToPoint(point.set(c[0],box.min.y,c[1])));
   o.getColorAt(j,color);
   const {r,g,b}=color;
   if(Math.min(r,g,b)>.33&&Math.max(r,g,b)-Math.min(r,g,b)<.142){
    entry.panels++;
   }else entry.retained++;
  }
  if(entry.minimum<=69||entry.panels===0)continue;
  o.material=make(o.material,'granite',true);
  stats.push(entry);
 }
}

export async function addRelief45(T,S,scene,renderer,mobile){
 const loader=new T.TextureLoader(),packs={},settings=[],stats=[];
 const control={normal:{value:1},gain:{value:1},inspect:{value:0},border:null};
 const anisotropy=Math.min(mobile?2:6,renderer.capabilities.getMaxAnisotropy()||1);
 const todo=[];
 for(const key of Object.keys(profile)){
  const pack=packs[key]={};
  for(const channel of ['albedo','height','normal','roughness']){
   todo.push(async()=>{
    const name=key+'/'+channel+(channel==='albedo'?'.webp':'.png');
    const t=await loader.loadAsync(new URL('./textures/relief45/'+name,import.meta.url).href);
    t.name='relief45/'+name;t.wrapS=t.wrapT=T.RepeatWrapping;
    t.anisotropy=channel==='height'?1:anisotropy;
    t.colorSpace=channel==='albedo'?T.SRGBColorSpace:T.NoColorSpace;
    pack[channel]=t;
   });
  }
 }
 async function worker(){while(todo.length)await todo.shift()()}
 const tasks=await Promise.allSettled(Array.from({length:4},worker));
 const fail=tasks.find(r=>r.status==='rejected');
 if(fail){
  for(const pack of Object.values(packs))for(const x of Object.values(pack))x.dispose();
  scene.userData.relief45={fallback:true};console.warn('铺装细节不可用，保留已有路面');return;
 }
 const field=scene.getObjectByName('V7/base-terrain-shell')?.material;
 const paving=Array.isArray(field)&&field.find(m=>m.name==='campus:pave'&&m.normalMap);
 const apron=paving?'joined':'paver';
 let ribbon;
 function make(old,key,panels=false){
  if(key==='joined')return streetPaving54(T,paving,old,packs.paver.height,mobile,control,settings);
  if(key==='brick'&&ribbon)return ribbon;
  const p=packs[key],clay=key==='brick';
  let m;
  if(key==='asphalt'){
   m=old.clone();m.onBeforeCompile=old.onBeforeCompile;m.customProgramCacheKey=old.customProgramCacheKey;
  }else{
   if(clay)control.border=old.map;
   m=new T.MeshStandardMaterial({map:p.albedo,normalMap:p.normal,roughnessMap:p.roughness,
    side:old.side,vertexColors:old.vertexColors,roughness:.80,metalness:0,polygonOffset:old.polygonOffset,
    polygonOffsetFactor:old.polygonOffsetFactor,polygonOffsetUnits:old.polygonOffsetUnits});
   m.name='campus:'+(clay?'rose-C01':key==='paver'?'pave-N13':'stone-granite');
   m.userData.masonry25={meters:profile[key].period};
  }
  attach(T,m,key,packs,mobile,control,settings,panels);
  if(key==='brick')ribbon=m;
  return m;
 }
 const add=(name,f)=>bindFaces(T,S,scene.getObjectByName(name),f,make,stats);
 add('V7/base-terrain-shell',m=>m.name==='campus:road'?'asphalt':m===paving?apron:null);
 const isStone=(_,h)=>Math.max(h>>16,h>>8&255,h&255)-Math.min(h>>16,h>>8&255,h&255)<=26?'granite':null;
 add('V22 / stone terrace and ramp',isStone);
 add('松苑 / slope paving',(_,h)=>
  h===0xcac5bb||h===0xae7b78?'paver':
  [0xbdb9af,0xc9c6bf,0x999790].includes(h)?'granite':null);
 add('兰苑、菊苑 / terrace 铺地',()=>'paver');
 add('楷苑 / terrace paving',()=>'paver');
 add('宿舍院口 / 兰菊梅步道接缝',()=>'paver');
 add('菊苑 / 正对步行广场的红砖坡道',()=>'paver');
 add('梅苑 / west paving',()=>'paver');
 add('梅苑1 / 分层前场与三跑外阶',(_,h)=>
  [0xafa39a,0xb3a59c,0xd1c8bb,0xe3d8c5,0xc4c1b9,0xad6651,0xb6b4ab].includes(h)?'paver':
  [0xccc7bf,0xc6c2b9,0xb9b6af,0xa8a29b].includes(h)?'granite':null);
 add('N13 / 入口折角石阶、草阶和亲水木台',isStone);
 // Absolute-height paving needs the same nominal ground datum as the shell.
 // Gate geometry shares the foundation buffer. Only newly coated faces receive this pass.
 function ground(name,select){
  const o=scene.getObjectByName(name);
  if(!o)return;
  add(name,select);
  const g=o.geometry;
  if(!g.attributes.nominalY)g.setAttribute('nominalY',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(.014),1));
  o.userData.coatedGround54=true
 }
 ground('V7/raised-foundations',(_,h)=>h===0xdddbce?apron:null);
 ground('N13 / 西广场条石铺地与七级宽阶',(_,h)=>[0xcfc7bb,0xc3bcb2,0xc1b8ac,0xc4bfb8,0xa7766b,0x9c716a,0xab8071].includes(h)?apron:isStone(_,h));
 const court=scene.getObjectByName('Atrium22 / court, ribbons and external stairs');
 if(court){
  // These are local axes. Check the actual world envelope before classifying the stair faces.
  const bb=new T.Box3().setFromObject(court),point=new T.Vector3();
  const d=Math.min(...S.gates.map(({c})=>bb.distanceToPoint(point.set(c[0],bb.min.y,c[1]))));
  if(d>69){
   bindFaces(T,S,court,(_,h)=>[0xcac7bd,0xbcb9b0,0xa5a6a0,0xc6c4b9].includes(h)?'granite':null,make,stats);
   if(stats.at(-1)?.name===court.name)stats.at(-1).minimum=d
  }
 }
 const brick=scene.getObjectByName('C01 / brick ribbon paving');
 if(brick){
  const mat=brick.material;
  scene.traverse(o=>{
   if(!o.isMesh)return;
   if(o.material===mat&&o.geometry.attributes.uv){
    if(!o.geometry.attributes.nominalY)o.geometry.setAttribute('nominalY',new T.BufferAttribute(new Float32Array(o.geometry.attributes.position.count).fill(.014),1));
    bindFaces(T,S,o,()=>'brick',make,stats);
   }else if(o.name==='C01 / 桂园东侧续阶、红砖种植带和侧向步道'&&!o.geometry.attributes.uv){
    bindFaces(T,S,o,isStone,make,stats);
   }
  });
 }
 // Keep C01's existing per-corner occlusion, entry cutouts and material ranges.
 const flight=scene.getObjectByName('C01 / fitted stone');
 if(flight){
  flight.updateWorldMatrix(true,false);
  const b=new T.Box3().setFromObject(flight),point=new T.Vector3();
  const minimum=Math.min(...S.gates.map(({c})=>b.distanceToPoint(point.set(c[0],b.min.y,c[1]))));
  if(minimum>69){
   const mat=Array.isArray(flight.material)?flight.material[0]:flight.material;
   const {albedo,normal,roughness}=packs.granite;
   Object.assign(mat,{map:albedo,normalMap:normal,roughnessMap:roughness});
   attach(T,mat,'granite',packs,mobile,control,settings,2);
   stats.push({name:flight.name,minimum,uv:'local',ranges:flight.geometry.groups.length});
  }
 }
 coatPanels(T,S,scene,make,stats);
 scene.userData.relief45={stats,mobile,anisotropy,fallback:false,controls({detail=1,parallax=1,normal=1,inspect=0}={}){
  control.normal.value=normal;control.gain.value=detail;control.inspect.value=inspect;
  for(const row of settings){row.depth.value=row.scale*parallax;row.normal?.(normal)}
 }};
}
