// Each authored paving slab picks a different compatible source cell. A whole cell translation
// keeps the original metric boundaries, normal and joint position, also in staggered courses.
// Preserve the input derivatives at parcel boundaries for WebGL mip / anisotropic filtering.
const layouts={pave:[8,8,1,4.8],inlay:[8,8,1,2.4],square:[9,9,1,3.6],rose:[12,24,2,2.4],road:[0,0,1,1.6]};
const hashFunctions=`
vec3 grain25(vec2 index) {
 vec3 g0=fract(vec3(index.xyx)*vec3(.11369,.13787,.09987));
 g0+=dot(g0,g0.yzx+31.731);
 return fract((g0.xxy+g0.yzz)*g0.zyx);
}
float quarry25(vec2 x) {
 vec2 i=floor(x),t=fract(x);t=t*t*(3.-2.*t);
 vec2 r=vec2(grain25(i).z,grain25(i+vec2(0.,1.)).z);
 vec2 s=vec2(grain25(i+vec2(1.,0.)).z,grain25(i+1.).z);
 return mix(mix(r,s,t.x).x,mix(r,s,t.x).y,t.y);
}
`;
export function cutStone25(T,mat,key,mobile,uvShift=''){
 const p=layouts[key];if(!p)return;
 const [X,Y,step,meter]=p;
 const ink=key==='road',clay=key==='rose';
 const previous=mat.onBeforeCompile,code=mat.customProgramCacheKey();
 const tag='quarry25v2:'+key+(mobile?'-m':'-h');
 mat.userData.masonry25={cells:p.slice(0,2),bone:step,meters:meter,profile:tag};
 mat.customProgramCacheKey=()=>code+'/'+tag;
 mat.onBeforeCompile=function(sh,r){
  previous.call(this,sh,r);
  sh.fragmentShader=hashFunctions+sh.fragmentShader;
  function block(chunk){
   return T.ShaderChunk[chunk].replace(/texture2D\s*\(\s*(map|normalMap|aoMap|roughnessMap|metalnessMap)\s*,\s*(v\w+)\s*\)/g,'textureGrad( $1, $2 + offset25, gx25, gy25 )');
  }
  const begin=`
    vec2 gx25=dFdx(vMapUv),gy25=dFdy(vMapUv);
    vec2 stoneM=vMapUv*`+meter.toFixed(3)+`;
    float dist25=length(gx25)+length(gy25);
    float largeVein25=quarry25(stoneM*vec2(.107,.091)+vec2(97.,226.))-.5;
    float finer25=quarry25(mat2(.783,.627,-.627,.783)*stoneM*.61)-.5;
    vec2 offset25=vec2(0.);
  `;
  const delta=ink?`
    float textureNear25=1.-smoothstep(.032,.14,dist25);
    float panelTint25=largeVein25;
    float seamDamp25=0.;
  `:`
    vec2 counts25=vec2(`+X.toFixed(1)+','+Y.toFixed(1)+`);
    vec2 cid25=vMapUv*vec2(1.,-1.)*counts25+vec2(.1929,.2612);
    cid25.x+=`+(step===2?'mod(floor(cid25.y),2.)*.5':'0.')+`;
    vec3 rnd25=grain25(floor(cid25)+vec2(75.,1991.));
    vec2 cell25=fract(cid25);
    vec2 distJoint25=min(cell25,1.-cell25)*`+meter.toFixed(2)+`/counts25;
    float textureNear25=1.-smoothstep(.29,1.1,dist25*counts25.y);
    float panelTint25=(rnd25.z-.5)*textureNear25;
    float seamDamp25=(1.-smoothstep(.008,.08,min(distJoint25.x,distJoint25.y)))*(.42+.63*finer25+largeVein25*.31)*textureNear25;
    offset25=(floor(rnd25.xy*counts25/vec2(1.,`+step.toFixed(1)+`))*vec2(1.,`+step.toFixed(1)+`))/counts25;
  `;
  const finish=ink?`
    vec3 quarryTar25=textureGrad(map, vMapUv*.813+vec2(.741,.381),gx25*.813,gy25*.813).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,quarryTar25*diffuse,clamp(.465+largeVein25*.61+finer25*.17,.18,.73));
    diffuseColor.rgb*=1.+.194*largeVein25+.107*finer25;
  `:`
    float grainNear25=(grain25(floor(stoneM*314.)).y-.5)*(1.-smoothstep(.002,.009,dist25));
    float blockLuma25=1.+`+(clay?'.238':'.148')+`*panelTint25+.164*largeVein25+.092*finer25-.159*seamDamp25+.13*grainNear25;
    diffuseColor.rgb*=vec3(1.+.046*panelTint25,1.,1.-.072*panelTint25)*blockLuma25;
  `;
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',begin+delta+uvShift+block('map_fragment')+finish);
  if(!ink){
   for(const k of ['aomap_fragment','metalnessmap_fragment','normal_fragment_maps']){
    sh.fragmentShader=sh.fragmentShader.replace('#include <'+k+'>',block(k))
   }
  }
  const roughness=block('roughnessmap_fragment')+' \nroughnessFactor=clamp(roughnessFactor+.11*largeVein25+.062*finer25-.057*panelTint25-.05*seamDamp25,.38,.991);';
  sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',roughness+'\n/* wet25 */');
 };
}

