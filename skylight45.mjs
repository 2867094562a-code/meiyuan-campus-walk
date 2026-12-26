// Library roof light. Spacing from 008 and 308 (22 s), mullion widths estimated.
// The existing exterior roof retains its outline. The diffuser is seen from below.
export function addRooflight45(T,root,q,box){
 const h=q.half,w=2*h,bay=w/7;
 const day={value:1},weather={value:0},sun={value:new T.Vector3(.16,.95,-.13)};
 const mat=new T.ShaderMaterial({
  uniforms:{day,weather},side:T.FrontSide,
  vertexShader:`varying vec2 panel;
  void main(){panel=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float day,weather;varying vec2 panel;
  void main(){
    vec2 a=abs(fract(panel*vec2(21.,12.))-.5);
    float side=1.-.14*smoothstep(.31,.51,max(a.x,a.y));
    float edge=1.-.20*dot(panel-.5,panel-.5);
    gl_FragColor=vec4(mix(vec3(.032,.062,.104),mix(vec3(1.04,1.01,.947),vec3(.586,.682,.782),weather),day)*side*edge,1.);
    #include <colorspace_fragment>
  }`
 });
 const roof=new T.Mesh(new T.PlaneGeometry(w,w),mat);
 roof.position.y=28.603;roof.rotation.x=Math.PI/2;
 roof.name='L01 / translucent rooflight';root.add(roof);
 roof.onBeforeRender=(renderer,scene)=>{
  const state=scene.userData.atriumSun45;
  if(state){day.value=state.day.value;weather.value=state.rain.value;sun.value.copy(state.sun.value).applyAxisAngle(up,-root.rotation.y)}
  else day.value=scene.userData.baked21?.day.value??1
 };
 const up=new T.Vector3(0,1,0),gray=0x8c9194,edge=0x53545b;
 for(let i=0;i<=21;i++){
  const x=i*bay/3-h;
  if(i%3===0){
   box(x,28.073,0,.115,.596,w,gray);
   for(const y of [27.772,28.376])box(x,y,0,.236,.046,w,edge)
  }
  box(x,28.503,0,.058,.181,w,edge);
 }
 for(let i=0;i<=12;i++)box(0,28.464,w*i/12-h,w,.125,.065,0x777d82);
 for(const a of [-1,1]){
  box(0,27.695,a*h,w,.668,.208,0xc98851);
  box(a*h,27.695,0,.208,.668,w,0xc98851);
  box(0,27.338,a*h,w,.058,.251,0x70513f);
  box(a*h,27.338,0,.251,.058,w,0x70513f)
 }
 return function project(mat){
  mat.userData.syncRoof45=roof.onBeforeRender;
  const prior=mat.onBeforeCompile,tag=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>tag+'/roof45';
  mat.onBeforeCompile=(sh,r)=>{
   prior.call(mat,sh,r);
   Object.assign(sh.uniforms,{day45:day,rain45:weather,sun45:sun});
   const pre='varying vec3 roofP45;\n';
   sh.vertexShader=pre+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroofP45=(instanceMatrix*vec4(position,1.)).xyz;');
   sh.fragmentShader=pre+'uniform float day45,rain45; uniform vec3 sun45;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`{
     float dy=28.46-roofP45.y;
     vec2 p=roofP45.xz+dy*sun45.xz/max(.12,sun45.y);
     vec2 u=(p+10.6)/21.2;
     float edge=1.-smoothstep(.49,.505,max(abs(u.x-.5),abs(u.y-.5)));
     float spread=.021+.004*max(0.,dy);
     vec3 t=abs(fract(vec3(u.x*7.,u.x*21.,u.y*12.)+.5)-.5)*vec3(3.029,1.0095,1.767);
     vec3 shadow=1.-smoothstep(vec3(.08,.027,.035),vec3(.08,.027,.035)+spread+fwidth(t),t);
     float occluded45=clamp(shadow.x+.54*(shadow.y+shadow.z),0.,1.);
     float direct=edge*smoothstep(.15,.69,sun45.y)*(1.-.59*occluded45)*(1.-.92*rain45);
     outgoingLight+=diffuseColor.rgb*(.076+day45*(.127+.40*direct*vec3(1.,.936,.79)));
   }
   #include <opaque_fragment>`)
  }
 }
}
