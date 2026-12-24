// Transient, weather-only diffuse layer. No scene framebuffer, downloaded texture or extra draw.
export function deposit25(scene){
 const seen=new WeakSet(),level={value:0},stats={ground:0,roof:0,twig:0,eave:0};
 let next=0;scene.userData.snowCover25=stats;
 function bind(o){
  if(!o.isMesh||!o.material||!o.geometry?.attributes?.normal)return;
  const n=o.name||'';
  let type=/terrain-shell|stone inlays|bevelled paving|stone terrace|pavement|footbridge/i.test(n)?'ground':/twig texture|leaf card|crown|foliage|canopy(?! contact)|evergreen|leaf cluster/i.test(n)?'twig':/External study/.test(n)?'eave':'';
  if(!type){for(let p=o;p;p=p.parent)if(p.userData.publicExterior){type='roof';break}}
  if(!type||/water|lakebed|pond|mirror|light shaft|leaf canopy contact/i.test(n)||(/window|glass/i.test(n)&&!/roof|soffit/i.test(n)))return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m||seen.has(m)||m.isShaderMaterial||!(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)||(/water|lakebed|glass|liquid/i.test(m.name))||(m.transparent&&type!=='twig'))continue;
   seen.add(m);const before=m.onBeforeCompile,key=m.customProgramCacheKey(),grass=/grass|bankBase|sward/i.test(m.name),road=/campus:road/.test(m.name);
   const strength=type==='ground'?(grass?'.74':road?'.265':'.50'):type==='twig'?'.38':'.84';
   m.customProgramCacheKey=()=>key+'/patchy-25-'+type+strength;
   m.onBeforeCompile=function(sh,r){
    before.call(this,sh,r);
    if(!sh.vertexShader.includes('#include <project_vertex>')||!sh.fragmentShader.includes('#include <color_fragment>'))return;
    sh.uniforms.snowDeposit25=level;
    sh.vertexShader='varying vec4 snowSite25;\n'+sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      vec3 s25=transpose(mat3(viewMatrix))*mvPosition.xyz+cameraPosition;
      float up25=(transpose(mat3(viewMatrix))*normalize(transformedNormal)).y;
      snowSite25=vec4(s25,${type==='twig'?'position.y':'up25'});`);
    sh.fragmentShader=`varying vec4 snowSite25; uniform float snowDeposit25;
    float salt25(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
      q+=dot(q,q.yzx+19.19);
      return fract((q.x+q.y)*q.z);
    }
    float patchNoise25(vec2 p){
      vec2 id=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(salt25(id),salt25(id+vec2(1,0)),f.x),
                 mix(salt25(id+vec2(0,1)),salt25(id+vec2(1,1)),f.x),f.y);
    }
    `+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      if(snowDeposit25>.001){
        vec3 s25=snowSite25.xyz;
        mat2 rot25=mat2(.8135,.5816,-.5816,.8135);
        vec2 wp25=s25.xz${type==='twig'?'+vec2(.37,-.69)*s25.y':''};
        float scale25=length(fwidth(wp25));
        float coarse25=patchNoise25(rot25*wp25*.257);
        float medium25=patchNoise25(wp25*1.052+vec2(3.7*coarse25,1.1*coarse25));
        float fine25=mix(patchNoise25(rot25*wp25*6.7),.5,smoothstep(.04,.31,scale25));
        float ridge25=.52*coarse25+.315*medium25+.165*fine25-.5;
        ${type==='twig'?`
        float crown25=smoothstep(.39,1.20,snowSite25.w+.34*ridge25);
        float leaf25=smoothstep(.022,.22,dot(diffuseColor.rgb,vec3(.18,.72,.10)));
        float cover25=snowDeposit25*crown25*leaf25*clamp(.27+.69*ridge25,.025,.57);
        `:`
        // dFdx/dFdy return the visible face direction even on double-sided legacy roof triangles.
        vec3 grad25=cross(dFdx(s25),dFdy(s25));
        float y25=grad25.y*inversesqrt(max(dot(grad25,grad25),1.e-18));
        float facing25=smoothstep(.41,.92,y25);
        float cover25=snowDeposit25*facing25*clamp(${strength}+ridge25*${type==='ground'?'1.27':'.62'},.03,.94);
        `}
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.835,.926),min(.96,cover25));
      }`);
   };stats[type]++;m.needsUpdate=true;
  }
 }
 return a=>{level.value=a;stats.strength=a;if(a>.001&&performance.now()>next){scene.traverse(bind);next=performance.now()+2000}}
}
