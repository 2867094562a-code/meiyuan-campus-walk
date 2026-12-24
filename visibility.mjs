import {lamplight}from './lampshade.mjs';
// Blender Cycles visibility per triangle corner. Colour and the wall-liner source are immutable.
let table=null,pending=null,bytes=null;
export async function prepareAO(){
 if(table)return table;
 if(!pending)pending=(async()=>{
  const [a,b]=await Promise.all(['json','bin'].map(x=>fetch(new URL('./data/exposure21.'+x,import.meta.url))));
  if(!a.ok||!b.ok)throw Error('无法读取楼体遮蔽图层');
  const meta=await a.json(),raw=await b.arrayBuffer();
  if(raw.byteLength!==meta.size)throw Error('遮蔽图层长度有误');
  if(globalThis.crypto?.subtle){const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),v=>v.toString(16).padStart(2,'0')).join('');
   if(sum!==meta.sha256)throw Error('遮蔽图层校验失败')}
  bytes=new Uint8Array(raw);table=meta;return meta
 })();
 return pending
}
function install(m,uniforms,role,lut=null){
 if(!m||m.userData._vis21)return;
 m.userData._vis21=true;
 if(m.isMeshStandardMaterial){
  if(role==='glass'){m.roughness=.145;m.metalness=.09;m.envMapIntensity=1.15}
  else if(role==='metal'||role==='libraryMetal'){m.roughness=.52;m.metalness=.25;m.envMapIntensity=.43}
  else{m.roughness=.885;m.metalness=.013;m.envMapIntensity=.24}
 }
 const prev=m.onBeforeCompile,tag=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>tag+'/surfaceROI21/'+role+(lut?'/instancedAO34':'');
 m.onBeforeCompile=(s,r)=>{
  prev.call(m,s,r);s.uniforms.screenAO=uniforms.ao;s.uniforms.campusDay=uniforms.day;
  s.vertexShader='attribute float campusAO;varying float vVisibility;varying vec3 sitePos;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vVisibility=campusAO;
  #ifdef USE_INSTANCING
   sitePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  #else
   sitePos=(modelMatrix*vec4(position,1.)).xyz;
  #endif`);
  if(lut){
   s.uniforms.visibilityByInstance34={value:lut};
   s.vertexShader='uniform sampler2D visibilityByInstance34;\n'+s.vertexShader.replace('vVisibility=campusAO;','vVisibility=texelFetch(visibilityByInstance34,ivec2(gl_VertexID,gl_InstanceID),0).r;')
  }
  s.fragmentShader='uniform float screenAO,campusDay;varying float vVisibility;varying vec3 sitePos;\n'+lamplight+'\n'+s.fragmentShader;
  const shade=role==='glass'?`
   float fresnel=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),3.);
   float lift=clamp(.25+.017*sitePos.y,.24,.88);
   outgoingLight=mix(outgoingLight*vec3(.72,.86,.94),vec3(.255,.405,.53)*campusDay,(.15+.53*fresnel)*lift);
   outgoingLight*=mix(.34,1.,campusDay)*(.81+.19*vis);
  `:`
   float contact=mix(.76,1.,smoothstep(.0,1.25,sitePos.y));
   vec3 shade=mix(vec3(.48,.555,.61),vec3(1.06,1.045,1.),vis);
   outgoingLight*=mix(vec3(1.),shade*contact,screenAO);
  `;
  const warm=role==='filament'?`
   outgoingLight=mix(vec3(1.81,1.07,.417)*(.93+.07*cos(sitePos.y*.49)),outgoingLight,smoothstep(.16,.87,campusDay));
  `:role==='libraryMetal'?`
   vec2 ax26=sitePos.xz-vec2(85.77,55.91);
   float u26=dot(ax26,vec2(.99682,-.07968))/55.96;
   float v26=dot(ax26,vec2(.07968,.99682))/(58.15-2.22*u26);
   float fd26=min(min(u26,v26),min(1.-u26,1.-v26))*56.;
   float night26=1.-smoothstep(.17,.84,campusDay);
   float along26=(v26<.018||v26>.982)?u26:v26;
   float strip26=(1.-smoothstep(.39,.68,fd26))*smoothstep(.62,.73,diffuseColor.b+diffuseColor.r*.115)
             *smoothstep(5.23,6.35,sitePos.y)*(1.-smoothstep(42.95,44.72,sitePos.y));
   float spread26=.33+.06*cos(along26*86.+sitePos.y*.018)+.065*sin(along26*59.);
   outgoingLight*=mix(vec3(1.),vec3(.71,.63,.55),night26);
   outgoingLight+=night26*strip26*spread26*vec3(1.,.632,.262);
   if(v26>1.001&&u26>.116&&u26<.253&&sitePos.y>26.72&&sitePos.y<35.61){
    outgoingLight*=mix(1.,.57,night26);
   }
  `:'';
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float vis=mix(1.,pow(saturate(vVisibility),.76),screenAO);
   `+shade+warm+'\noutgoingLight+=diffuseNight(sitePos,diffuseColor.rgb,'+(role==='glass'?'1.':'0.')+',campusDay);\n#include <opaque_fragment>');
 };m.needsUpdate=true
}
const glass=m=>m?.userData.v9ClearGlass===true;
export function applyAO(T,scene,root,id){
 if(!table||!table.counts[id])return;
 const [first,rows]=table.counts[id];let index=0,off=first,k=0,v=0,dark=0;const group=scene.userData.baked21??={sha256:table.sha256,ao:{value:1},day:{value:1},records:{}};
 root.traverse(o=>{
  if(!o.isMesh||o.userData.localSign||o.userData.artReturn)return;
  const row=rows[index++],ge=o.geometry,ix=ge.index?.array,n=ix?.length||ge.attributes.position.count,ct=ge.attributes.position.count;
  if(!row||row[0]!==n*row[1])throw Error('楼体遮蔽与网格不一致 '+id+' '+index+' '+o.name+' '+n+' '+row?.[0]);
  const unit=row[1],raw=bytes.subarray(off,off+unit*n);off+=n*unit;
  let ar=raw;
  if(ix||unit>1){
   const values=new Uint32Array(ct),freq=new Uint32Array(ct);ar=new Uint8Array(ct);
   for(let j=0;j<raw.length;j++){const loc=ix?ix[j%n]:j%n;values[loc]+=raw[j];freq[loc]++}
   for(let j=0;j<ct;j++)ar[j]=freq[j]?Math.round(values[j]/freq[j]):255
  }
  let lut=null;
  if(id==='W01'&&unit>1){
   if(!o.isInstancedMesh||o.count!==unit)throw Error('组装实例数量与遮蔽数据不匹配');
   const values=new Uint32Array(ct*unit),freq=new Uint32Array(ct*unit);
   for(let j=0;j<raw.length;j++){
     const loc=(ix?ix[j%n]:j%n)+ct*Math.floor(j/n);
     values[loc]+=raw[j];freq[loc]++
   }
   const layer=Uint8Array.from(values,(x,i)=>freq[i]?Math.round(x/freq[i]):255);
   lut=new T.DataTexture(layer,ct,unit,T.RedFormat,T.UnsignedByteType);lut.needsUpdate=true;
   group.rail34={count:unit,columns:ct,distinct:new Set(layer).size,mean:layer.reduce((a,b)=>a+b,0)/layer.length};
   o.material.addEventListener('dispose',()=>lut.dispose())
  }
  let g=ge;if(g.hasAttribute('campusAO')){
   g=new T.BufferGeometry();for(const [key,attr] of Object.entries(ge.attributes))g.setAttribute(key,attr);if(ge.index)g.setIndex(ge.index);
   g.groups=ge.groups.slice();g.setDrawRange(ge.drawRange.start,ge.drawRange.count);g.boundingBox=ge.boundingBox;g.boundingSphere=ge.boundingSphere;o.geometry=g
  }
  g.setAttribute('campusAO',new T.BufferAttribute(ar,1,true));
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m||(!m.isMeshStandardMaterial&&!m.isMeshLambertMaterial&&!m.isMeshPhongMaterial))continue;
   install(m,group,(m.userData.lightLine26||o.name.endsWith('-filament'))?'filament':o.name==='L01-corner25-metal'?'libraryMetal':glass(m)?'glass':/metal|frame|fin_|studies/i.test(o.name)?'metal':'masonry',lut);k++
  }
  for(let j=0;j<ar.length;j++)if(ar[j]<225)dark++;
  v+=ct
 });
 if(index!==rows.length)throw Error('遮蔽层未完整绑定 '+id);
 group.records[id]={mesh:index,materials:k,corners:off-first,vertices:v,below225:dark};
 return group.records[id]
}
