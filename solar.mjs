import {sunWater25} from './pool25.mjs';
// Four directional bakes from the game mesh. These are independent channels, not a premultiplied colour texture.
// Isotropic fine cover generated once. Hardware mipmaps remove the distant grid.
function field45(T){
 const buf=new Uint8Array(128*128);let n=312045;
 for(let i=0;i<buf.length;i++){n^=n<<13;n^=n>>>17;n^=n<<5;buf[i]=n&255}
 const tex=new T.DataTexture(buf,128,128,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex
}
const floorShader45=`uniform sampler2D field45;
float patch45(vec2 p){
 vec2 t=mat2(.8,.6,-.6,.8)*p;
 return .45*texture2D(field45,p/1260.).r+.32*texture2D(field45,t/219.).r+
  .16*texture2D(field45,p/35.).r+.07*texture2D(field45,t/6.4).r;
}
`;
// Only the soil and segmented stone coping share the ground film. The box
// batch also includes the display and seats, so classify before projecting.
const bedVertex54=`
 vec3 span54=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
 float earth54=1.-step(.001,abs(span54.y-.028));
 float cap54=1.-step(.001,abs(span54.y-.082));
 vec2 local54=position.xz*span54.xz;
 bed54=vec4(local54,earth54,min((.5-abs(position.x))*span54.x,(.5-abs(position.z))*span54.z));
 sundialP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 sundialP.y=earth54+cap54>.5?.08:3.;
`;
const bedFragment54=`
 vec2 coord54=sundialP.xz;
 float grit54=texture2D(field45,coord54/1.42).r-.5;
 float soil54=texture2D(field45,coord54/6.24).r-.5;
 float drift54=texture2D(field45,coord54/32.1).r-.5;
 float d54=length(bed54.xy)+.2*soil54+.086*grit54+.25*drift54;
 float root54=1.-smoothstep(.08,.68,d54);
 float margin54=smoothstep(.042,.155,bed54.w);
 vec3 dirt54=mix(vec3(.84,.71,.58),vec3(.34,.27,.222),root54);
 dirt54*=(.65+.35*margin54)*(1.+.78*grit54+.50*soil54+.36*drift54);
 vec3 lintel54=vec3(.94+.183*grit54+.088*soil54+.073*drift54);
 outgoingLight*=mix(lintel54,dirt54,bed54.z);
`;
function lampMap(T,S){
 const el=document.createElement('canvas');el.width=1824;el.height=1296;
 const p=el.getContext('2d');
 p.fillStyle='#000';p.fillRect(0,0,el.width,el.height);p.globalCompositeOperation='lighter';
 function halo(x,z,d,rgb){
  const cx=(x+576)*1.5,cy=(z+421)*1.5,R=d*1.5,g=p.createRadialGradient(cx,cy,.01,cx,cy,R);
  for(const [at,alpha]of [[0,.94],[.24,.67],[.58,.24],[.85,.047],[1,0]])g.addColorStop(at,'rgba('+rgb+','+alpha+')');
  p.fillStyle=g;p.fillRect(cx-R,cy-R,2*R,2*R)
 }
 if(S.sport24){
  const {center,angle,poles}=S.sport24;
  const ca=Math.cos(angle),si=Math.sin(angle);
  for(const [x,z]of poles)halo(center[0]+ca*x+si*z,center[1]-si*x+ca*z,21,'60,64,68')
 }
 for(const pt of S.gameLampLayout)halo(pt[0]+1.62*Math.cos(pt[2]),pt[1]-1.62*Math.sin(pt[2]),11,'93,55,19');
 for(const w of S.plazaWells)halo(w.x+.93,w.z+.93,3.9,'94,59,27');
 for(const h of S.layout){
  if(/^[DX]/.test(h.id))continue;
  const radius=h.id.startsWith('L')?13:9.5;
  for(let j=0;j<h.ring.length;j++){
   const [x,z]=h.ring[j],[X,Z]=h.ring[(j+1)%h.ring.length],n=Math.max(1,Math.floor(Math.hypot(X-x,Z-z)/9));
   for(let i=0;i<n;i++){
    const t=(i+.5)/n;halo(x+(X-x)*t,z+(Z-z)*t,radius,'64,39,16')
   }
  }
 }
 const tex=new T.CanvasTexture(el);tex.flipY=false;tex.colorSpace=T.NoColorSpace;return tex
}
export async function solarFilm(T,scene,S){
 const response=await fetch(new URL('./data/sun21.gz',import.meta.url));
 if(!response.ok)throw Error('未读取楼体投影层');
 let ab=await response.arrayBuffer();
 const w=2432,h=1728;
 if(ab.byteLength!==w*h*4)ab=await new Response(new Blob([ab]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 if(ab.byteLength!==w*h*4)throw Error('地影尺寸不一致');
 const shadow=new T.DataTexture(new Uint8Array(ab),w,h,T.RGBAFormat);
 shadow.magFilter=T.LinearFilter;shadow.minFilter=T.LinearMipmapLinearFilter;shadow.generateMipmaps=true;shadow.needsUpdate=true;shadow.name='Solar bake / 4 times';
 const r34=await fetch(new URL('./data/contact34.gz',import.meta.url));
 if(!r34.ok)throw Error('地表接触遮蔽读取失败');
 const bits=new Uint8Array(await new Response(r34.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 if(bits.length!==3648*2592)throw Error('地表遮蔽尺寸不符');
 const contact=new T.DataTexture(bits,3648,2592,T.RedFormat,T.UnsignedByteType);
 contact.magFilter=T.LinearFilter;contact.minFilter=T.LinearMipmapLinearFilter;contact.generateMipmaps=true;contact.needsUpdate=true;
 const U={field45:{value:field45(T)},nearContact34:{value:contact},contactPower34:{value:.41},accretion:{value:lampMap(T,S)},nightAmount:{value:0},solarWeights:{value:new T.Vector4(0,0,1,0)},sunField:{value:shadow},wetPatch:{value:0}};
 sunWater25(scene,U);
 const stamp=scene.userData.sunBakes={map:[w,h],surfaceCount:0,weights:[0,0,1,0],bound:[]};
 stamp.contact34=[3648,2592];scene.userData.contactPower34=U.contactPower34;
 const done=new Set();
 scene.userData.sampleSun=(hour,rain,day)=>{
  const a=U.solarWeights.value,amount=Math.max(0,Math.min(1,day*(1-rain*.85)))*T.MathUtils.smoothstep(hour,5.9,7.5)*(1-T.MathUtils.smoothstep(hour,16.62,18.13));
  const x=T.MathUtils.smoothstep(hour,9.55,11.95),y=T.MathUtils.smoothstep(hour,12.06,13.98),z=T.MathUtils.smoothstep(hour,14.22,16.41);
  a.set(1-x,x-y,y-z,z).multiplyScalar(amount);U.wetPatch.value=rain;
  U.nightAmount.value=1-T.MathUtils.smoothstep(day,.20,1);stamp.night=U.nightAmount.value;
  a.toArray(stamp.weights)
 };
 scene.traverse(o=>{
  const bed=o.isInstancedMesh&&o.userData.treeBeds54;
  if(!o.isMesh||(!bed&&o.isInstancedMesh)||!(bed||o.userData.coatedGround54||o.userData.plumGround45||o.name==='V7/base-terrain-shell'||/stone inlays|road paint|terrace|paving|plateaux|brick.*ribbon|footbridge|pavement|flagstone/i.test(o.name)))return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m||o.userData.coatedGround54&&!m.userData.relief45||done.has(m)||m.transparent||m.isShaderMaterial)continue;done.add(m);
   const lawn=/grass|bankBase/.test(m.name),rock=/road|pave|rose|stone|plank|square/.test(m.name),blacktop=m.name==='campus:road';
   const gradeCode=!!o.geometry.attributes.nominalY;const tag=m.customProgramCacheKey(),old=m.onBeforeCompile;
   stamp.surfaceCount++;stamp.bound.push(m.name||o.name);
   m.customProgramCacheKey=()=>tag+'/solarBake51'+(bed?'planter54':lawn?'turf':rock?'stone':'extra');
   m.onBeforeCompile=function(sh,r){
    old.call(this,sh,r);Object.assign(sh.uniforms,U);
    sh.vertexShader=(gradeCode&&!sh.vertexShader.includes('attribute float nominalY;')?'attribute float nominalY;\n':'')+'varying vec3 sundialP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsundialP=(modelMatrix*vec4(position,1.)).xyz;'+(gradeCode?'sundialP.y=nominalY;':''));
    sh.fragmentShader=floorShader45+'uniform sampler2D nearContact34;uniform float contactPower34;uniform float nightAmount; uniform sampler2D accretion;uniform vec4 solarWeights;uniform sampler2D sunField;uniform float wetPatch;varying vec3 sundialP;\n'+sh.fragmentShader;
    if(bed){
     sh.vertexShader='varying vec4 bed54;\n'+sh.vertexShader.replace('#include <project_vertex>',bedVertex54+'\n#include <project_vertex>');
     sh.fragmentShader='varying vec4 bed54;\n'+sh.fragmentShader;
    }
    const tone=bed?bedFragment54:blacktop?`
     vec2 asphalt24=sundialP.xz;
     float patch24=.48*sin(asphalt24.x*.177+sin(asphalt24.y*.358))+.38*cos(asphalt24.y*.331+asphalt24.x*.32)+.15*sin(dot(asphalt24,vec2(1.43,-1.181)));
     float lum24=dot(outgoingLight,vec3(.2126,.7152,.0722));
     outgoingLight=mix(outgoingLight,vec3(lum24),.58)*vec3(1.15,1.136,1.15)*(1.08+.13*patch24)*(1.-.38*wetPatch);
    `:lawn?`
     float patchiness=cos(sundialP.x*.13+sin(sundialP.z*.135))*sin(sundialP.z*.16)+.42*sin(.11*sundialP.x-.374*sundialP.z);
     float outside45=smoothstep(76.,113.,min(distance(sundialP.xz,vec2(119.9,379.7)),distance(sundialP.xz,vec2(-294.138329,195.2308352))));
     float lawn45a=mix(.5+patchiness*.31,clamp(1.6*patch45(sundialP.xz)-.31,.0,1.),outside45);
     outgoingLight*=mix(vec3(.65,.72,.69),vec3(1.13,1.09,.94),lawn45a);
    `:rock?`vec2 pavWorld=sundialP.xz;
      float pcl=.44*sin(.137*pavWorld.x+.24*pavWorld.y)+.29*sin(.31*pavWorld.x-.32*pavWorld.y)+.16*cos(.73*pavWorld.y+sin(.5*pavWorld.x));
      float mono=dot(outgoingLight,vec3(.2126,.7152,.0722));
      outgoingLight=mix(outgoingLight,vec3(mono),.23)*vec3(.83,.87,.92)*(.96+.093*pcl)*(1.-.23*wetPatch);`:`outgoingLight*=vec3(.94,.955,.97);`;
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
     if(sundialP.y<-.066&&sundialP.y>-.085){
      float xz=cos(sundialP.x*.14+sundialP.z*.08)*sin(sundialP.x*.24-sundialP.z*.028);
      vec2 deltas45=vec2(distance(sundialP.xz,vec2(119.9,379.7)),distance(sundialP.xz,vec2(-294.138329,195.2308352)));
      float land45=smoothstep(98.,135.,min(deltas45.x,deltas45.y));
      float warmth45=smoothstep(.14,.91,patch45(sundialP.xz));
      outgoingLight*=mix(vec3(.16,.22,.22)*(.8+.21*xz),mix(vec3(.087,.168,.067),vec3(.288,.382,.149),warmth45),land45);
     }else if(sundialP.y<.95&&sundialP.y>-.65) {
      vec2 sunUV=(sundialP.xz+vec2(576.,421.)+.25)/vec2(1216.,864.);
      float exposureMask=clamp(dot(texture2D(sunField,sunUV),solarWeights),0.,1.);
      vec2 supportUV34=(sundialP.xz+vec2(576.,421.)+vec2(.16666667))/vec2(1216.,864.);
      float occlusion34=texture2D(nearContact34,supportUV34).r;
      float brush34=clamp(1.-smoothstep(.22,.95,abs(sundialP.y)),0.,1.);
      outgoingLight*=1.-contactPower34*brush34*occlusion34*(1.-.51*exposureMask);
      outgoingLight*=mix(vec3(1.),vec3(.32,.43,.56),exposureMask);
      `+tone+`
      if(nightAmount>.002)outgoingLight+=texture2D(accretion,sunUV).rgb*nightAmount*(.74+wetPatch*.26)*(.31+diffuseColor.rgb);
     }
     #include <opaque_fragment>`);
    if(rock)sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.37,wetPatch*.65);');
    if(rock&&m.userData.masonry25)sh.fragmentShader=sh.fragmentShader.replace('/* wet25 */','roughnessFactor=mix(roughnessFactor,.37,wetPatch*.65);');
   };m.needsUpdate=true
  }
 });
 if(!stamp.surfaceCount)throw Error('没有可接收投影的地表');
 return stamp
}
