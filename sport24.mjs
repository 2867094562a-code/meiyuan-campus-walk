import {addPoolFences45} from './poolFences45.mjs';
import {addPoolLadders45} from './pool-ladder45.mjs';
// Geometry below is in local meters, estimated from the public outdoor court study.
// Court color, white lines and water are all evaluated in the base material, no decals.
// 游泳池_005 shows nine white blocks, aligned with end-wall markers.
// 运动场所_004 and 018 also show two nine-block rows on the shorter pool.
// Painted lanes changed between shoots. Keep them aligned with the 018 layout.
export const swimLanes45=9;
const paint24=`
vec2 d24=court24-vec2(-176.12,51.21);
vec2 p24=mat2(.999654,.026297,-.026297,.999654)*d24;
vec2 q24=p24;
float w24=clamp(max(length(dFdx(q24)),length(dFdy(q24))),.018,.32);
float grit24=clamp(dot(diffuseColor.rgb,vec3(.63,.21,.16)),.02,.48);
vec3 clay24=vec3(.474,.118,.085)*(.68+grit24*.9);
vec3 leaf24=vec3(.036,.218,.154)*(.90+grit24*.63);
float line24=50.;vec3 out24=clay24;
if(p24.x < -48. && p24.y < -23.) {
 bool large=p24.y < -53.;
 vec2 t=p24+vec2(70.5,large?79.3:38.7);
 float halfL=large?25.:12.5;
 float spa=25./${swimLanes45}.;
 float lane=mod(t.x+12.5,spa)-.5*spa;
 float border=min(12.5-abs(t.x),halfL-abs(t.y));
 float ripple=sin(t.y*10.2+t.x*3.74+1.7*sin(t.x*6.4))+sin(t.x*7.2+1.67*cos(t.y*3.25));
 float caustic=abs(ripple)*(.65+.29*cos(t.y*13.2-t.x*5.4));
 float distT=min(max(abs(lane)-.087,abs(t.y)-halfL+1.8),max(abs(lane)-.61,abs(abs(t.y)-halfL+1.8)-.116));
 vec3 wet=mix(vec3(.018,.294,.365),vec3(.009,.076,.138),1.-smoothstep(-w24,w24,distT+ripple*.037));
 float fres=pow(1.-clamp(dot(normalize(vViewPosition),normalize(vNormal)),.0,1.),3.);
 out24=mix(wet*(.91+.13*caustic),vec3(.40,.617,.75),clamp(fres*.61+.035*caustic,.0,.83));
 out24*=.75+.25*smoothstep(0.,.5,border);
}else if(p24.x>=-31. && p24.x<=4. && p24.y< -48.){
 bool right=p24.x>-13.9;vec2 u=p24+vec2(right?4.59:22.4,right?64.63:65.75);
 vec2 a=abs(u);
 out24=mix(vec3(.063,.237,.039),vec3(.14,.352,.051),step(1.,mod(u.y*.4,2.)))*(.8+.78*grit24);
 float edge=max(a.x-7.64,a.y-14.7);
 line24=min(abs(edge),min(a.y,abs(length(u)-2.98)));
 if(edge<.07)line24=min(line24,abs(max(a.x-4.57,10.85-a.y)));
}else if(p24.x< -49. || p24.x>47. || p24.y< -47.){
 bool west=p24.x< -49.;
 vec2 mid=west?vec2(p24.x< -68.3?-77.:-59.4,-3.6):(p24.y< -47.?vec2(p24.x<18.?11.:25.,-58.):vec2(p24.x<60.5?54.:66.7,clamp(floor((p24.y+45.5)/21.),0.,2.)*21.-35.));
 vec2 a=abs(p24-mid);
 vec2 bounds=west?vec2(5.48,11.88):vec2(4.49,8.99);
 float edge=max(a.x-bounds.x,a.y-bounds.y);
 out24=mix(leaf24,clay24,smoothstep(-.05,.05,edge));
 line24=abs(edge);
 if(edge<=0.)line24=min(line24,min(a.y,west?min(abs(a.y-6.4),min(abs(a.x-4.12),a.y<6.4?a.x:25.)):abs(a.y-3.)));
}else {
 vec2 shift=vec2(0.,0.);
 shift.y=30.7*floor(p24.y/30.7+.5);
 shift.x=(abs(shift.y)<1. && abs(p24.x)<18.32)?9.16*sign(p24.x):18.32*floor(p24.x/18.32+.5);
 vec2 uv=p24-shift;vec2 a=abs(uv);
 float r=length(uv),c=max(a.x-7.5,a.y-14.);
 float boxD=max(8.2-a.y,a.x-2.45),arc=length(vec2(uv.x,8.2-a.y));
 float goal=length(vec2(uv.x,12.425-a.y));
 float shot=abs(goal-6.75);
 if(a.y>11.685)shot=abs(a.x-6.71);
 if(c<.065){
   out24=(boxD<0.||r<1.8)?clay24:leaf24;
   line24=min(abs(c),min(abs(r-1.8),min(a.y,abs(boxD))));
   if(a.y<=8.2)line24=min(line24,abs(arc-1.8));
   if(a.y<=12.425)line24=min(line24,abs(goal-1.25));
   line24=min(line24,shot);
 }
}
float aa24=(1.-smoothstep(.012,.038+w24*.74,line24))*min(1.,.19/(.08+w24));
diffuseColor.rgb=mix(out24,vec3(.87,.85,.803),aa24);
`;
export function courtFinish24(mat){
 mat.customProgramCacheKey=()=>'outdoor-sports-45';
 mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 court24;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncourt24=position.xz;');
   s.fragmentShader='varying vec2 court24;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+paint24)
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(p24.x < -48. && p24.y < -23.) roughnessFactor=.218;');
 };
}
export function outdoor24(T,scene,S){
 const p=S.sport24;if(!p)return;
 const group=new T.Group();group.name='运动区 / 泳道与球场';group.position.set(p.center[0],0,p.center[1]);group.rotation.y=p.angle;
 group.userData.fixedDatum=S.grade22.pads.W02;scene.add(group);
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,9),rim=new T.TorusGeometry(.229,.013,5,17),glass=new T.BoxGeometry(),glow=new T.BoxGeometry(),O=new T.Object3D(),batch=new Map();
 const put=(g,c,x,y,z,w,h,d,a=0,b=0)=>{O.position.set(x,y,z);O.rotation.set(a,b,0);O.scale.set(w,h,d);O.updateMatrix();if(!batch.has(g))batch.set(g,[]);batch.get(g).push([O.matrix.clone(),new T.Color(c)])};
 const C=0x247668,Y=0x113f4d,white=0xe7ebd8,blue=0x2a76a8,grey=0xabb5b1,orange=0xba5026;
 for(let [x,z]of p.hoops)for(let i of [-1,1]){
   let u=z+i*14.93,v=z+i*12.76;
   put(box,Y,x,.358,u,1.25,.694,.62);put(box,C,x,1.681,u,.234,2.24,.278);
   put(box,C,x,2.893,(u+v)/2,.158,.19,2.17,i*.184);
   put(box,C,x,2.462,u-i*.617,.109,.125,1.64,i*.698);
   put(box,C,x,3.149,v+i*.082,.12,.647,.14);
   put(glass,0x74a69b,x,3.455,v,1.8,1.05,.025);
   for(const j of [-1,1]){
    put(box,white,x+j*.887,3.455,v,.029,1.08,.052);put(box,white,x,3.455+j*.53,v,1.8,.026,.052);
    put(box,white,x+j*.293,3.281,v-i*.02,.023,.462,.012);put(box,white,x,3.281+j*.23,v-i*.02,.59,.022,.012);
   }
   put(box,orange,x,3.05,v-i*.077,.135,.052,.14);put(rim,orange,x,3.05,v-i*.344,1,1,1,Math.PI*.5);
   for(let k=0;k<9;k++){
    const a=k*2*Math.PI/9;put(cyl,white,x+.194*Math.cos(a),2.874,v-i*.344+.194*Math.sin(a),.006,.354,.006,-.16,Math.PI*.5-a)
   }
 }
 for(const [x,z,w,h]of [...p.north,...p.east,...p.west]){
  let span=w*.754,high=w>15?1.01:2.16;
  for(let i of [-1,1])put(cyl,0x38706c,x+i*span/2,high/2,z,.054,high,.054);
  put(box,white,x,high-.072,z,span,.035,.023);put(box,Y,x,high-.853,z,span,.025,.009);
  for(let j=1;j<5;j++)put(box,Y,x,high-.071-j*.15,z,span,.012,.012);
 }
 for(let [x,z,w,h] of p.small)for(let i of [-1,1]){
  let b=z+i*(h*.5-.93);put(box,white,x,2.01,b,3.12,.096,.096);
  for(let a of [-1,1])put(box,white,x+a*1.515,1,b,.088,2,.088);
 }
 addPoolLadders45(T,group,p.pools);
 const enclosure45=addPoolFences45(T,group,S);
 const blockTop=new T.BoxGeometry();
 for(let [x,z,w,h] of p.pools){
  for(const a of [-1,1]){
   put(box,0xe6ece2,x+a*(w*.5+.14),.037,z,.28,.083,h+.52);put(box,white,x,.037,z+a*(h*.5+.14),w,.083,.28);
   put(box,0x777876,x+a*(w*.5+.45),.011,z,.186,.033,h+.52);
   for(let j=0;j<swimLanes45;j++){
    const X=x+((j+.5)/swimLanes45-.5)*w,zz=z+a*(h/2+.56);
    put(box,0x738186,X,.029,zz,.39,.052,.469);
    put(box,grey,X,.269,zz,.218,.45,.295);
    put(blockTop,0xf4f4ea,X,.543,zz-a*.052,.59,.101,.642,a*.066);
    for(const side of [-1,1])put(cyl,grey,X+side*.107,.271,zz-a*.283,.016,.271,.016,Math.PI*.5);
    put(box,0x667574,X,.271,zz-a*.419,.248,.036,.036);
    for(const side of [-1,1])put(cyl,grey,X+side*.107,.316,zz-a*.419,.017,.097,.017);
    // Blue non-slip insert sits on the sloped top with a white perimeter.
    put(box,0x5f99bc,X,.596,zz-a*.0485,.56,.006,.612,a*.066);
    put(box,Y,X,.064,z+a*(h/2+.147),.54,.04,.052);
   }
  }
  for(let n=1;n<swimLanes45;n++)for(let j=0;j<32;j++){
   const u=x+(n/swimLanes45-.5)*w,t=z+h*((j+.5)/32-.5);
   const line=n<3||n>6?blue:0xe3c649;
   put(cyl,j<3||j>28?0xc44039:(j%2===0?white:line),u,.051,t,.041,h/32,.041,Math.PI*.5);
  }
 }
 for(const pole of p.poles){
  if(enclosure45.retired.has(pole))continue;
  const [x,z]=pole;
  put(cyl,grey,x,5.14,z,.094,10.32,.094);put(cyl,0x657479,x,.42,z,.154,.84,.154);
  put(box,grey,x,10.3,z,1.44,.092,.081);
  for(let i of [-1,0,1]){put(box,grey,x+i*.493,10.275,z,.41,.192,.434);put(glow,white,x+i*.493,10.186,z,.37,.033,.405)}
 }
 // Perimeter sports ball stop, open paths align with the breaks in the middle row.
 const rods=[],weave=[],uv=[],v=(X,Y,Z)=>rods.push(X,Y,Z);
 for(const [x,z,X,Z,h]of p.nets){
  const L=Math.hypot(X-x,Z-z),n=Math.ceil(L/3.85);
  for(let k=0;k<=n;k++){
   const a=x+(X-x)*k/n,b=z+(Z-z)*k/n;
   put(cyl,0x336258,a,h/2-.015,b,.047,h+.075,.047);
  }
  for(const y of [.14,h-.05]){v(x,y,z);v(X,y,Z)}
  weave.push(x,.15,z,X,.15,Z,X,h-.05,Z,x,.15,z,X,h-.05,Z,x,h-.05,z);
  uv.push(0,0,L,0,L,h-.2,0,0,L,h-.2,0,h-.2)
 }
 const meshGeometry=new T.BufferGeometry();meshGeometry.setAttribute('position',new T.Float32BufferAttribute(weave,3));
 meshGeometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));meshGeometry.computeVertexNormals();
 const net=new T.Mesh(meshGeometry,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,
 vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;void main(){
    vec2 f=vec2(p.x+p.y,p.x-p.y)*8.6;
    vec2 w=max(fwidth(f),vec2(.015));
    vec2 edge=abs(fract(f+.5)-.5);
    float thread=1.-smoothstep(.0,.068,min(edge.x,edge.y));
    float a=mix(.68*thread+.02,.125,smoothstep(.18,.94,max(w.x,w.y)));
    gl_FragColor=vec4(.022,.075,.055,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }`}));net.name='运动区 / 挡球网';net.material.forceSinglePass=true;group.add(net);
 const strips=new T.BufferGeometry();strips.setAttribute('position',new T.Float32BufferAttribute(rods,3));
 group.add(new T.LineSegments(strips,new T.LineBasicMaterial({color:0x355946})));


 for(const [g,components]of batch){
  const m=new T.MeshStandardMaterial({roughness:.53,metalness:.18});
  if(g===glow){m.emissive.set(0xfff2cf);m.emissiveIntensity=.023;m.userData.lighting='street'}
  if(g===glass){m.transparent=true;m.opacity=.51;m.depthWrite=false;m.roughness=.23}
  const a=new T.InstancedMesh(g,m,components.length);
  a.name='场地公共器材 / '+(g===blockTop?'泳池起跳台':g===rim?'篮筐':g===glass?'篮板':g===glow?'照明':g.type);
  components.forEach(([matrix,color],i)=>{a.setMatrixAt(i,matrix);a.setColorAt(i,color)});
  group.add(a)
 }
}
