import {floorAO36} from './ambient36.mjs';
// P23–P29, public exterior only. All offsets and sizes are a game composition.
// Rendering and player collision share the same footprint. No equipment simulation.
const turn=-.64,cs=Math.cos(turn),sn=Math.sin(turn);
export const gateAngle36=turn;
// Decorative, always-open game props. No readers, state machine or real access controls.
// 2026-12-24, user correction. Both outer bays have two kinds of props.
// No overhead game placards.
function models36(sign){
 const cores=[7.49,8.73,10.37].map(x=>sign*x);
 return {cores}
}
export function facadeBodies36(S){
 const G=S.gates.find(h=>h.id==='GATE-SECOND'),[x,z]=G.c;
 const a=[],body=(u,v,w,d,H)=>a.push({u,v,w,d,H});
 body(0,0,4.18,4.25,4.70);
 for(const sign of [-1,1]){
  body(sign*12.819,-.76,3.889,.65,1.48);
  for(const x of models36(sign).cores)body(x,-.614,.422,1.478,1.10);
  for(const off of [6.66,15.12])body(sign*off,-.51,.82,1.24,3.24);
  body(sign*2.32,1.04,.46,.40,1.15);
  body(sign*5.60,-.53,.29,1.14,1.04);
 }
 function test(p,y,h,r){
  const dx=p[0]-x,dz=p[1]-z;if(Math.abs(dx)>17||Math.abs(dz)>17)return false;
  const X=dx*cs-dz*sn,Z=dx*sn+dz*cs;
  return y+h>0&&a.some(b=>y<b.H&&Math.abs(X-b.u)<b.w/2+r&&Math.abs(Z-b.v)<b.d/2+r)
 }
 return {test,a}
}
export function buildSecondGate(T,S){
 const g=new T.Group(),source=S.gates.find(h=>h.id==='GATE-SECOND'),[ox,oz]=source.c;
 const ground=S.grade22?.at||(()=>0),datum=ground(ox,oz);
 const level=(x,z)=>ground(ox+x*cs+z*sn,oz-x*sn+z*cs)-datum;
 g.name='V36 / 红石门廊 · 公共外观';g.userData.fixedDatum=datum;
 const standard=(roughness,metalness=.01,opt={})=>new T.MeshStandardMaterial({roughness,metalness,...opt});
 const stone=standard(.85),frame=standard(.5,.31),mirror=standard(.245,.18,{envMapIntensity:.86}),shade=standard(.96),metal=standard(.45,.44);
 const texture=(roughness,amp,seed)=>{
  let a=new Uint8Array(128*128*4);
  for(let i=0;i<a.length;i+=4){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let v=255-amp*(seed>>>8)/16777216;if((seed&63)<3)v-=18;a.set([v,v,v,255],i)}
  let t=new T.DataTexture(a,128,128,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2.2,1.7);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;
  roughness.map=t;
 };
 texture(stone,21,366);texture(shade,17,264);
 mirror.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 dir36=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float f36=1.-abs(dot(normal,normalize(vViewPosition)));
  vec3 env36=mix(vec3(.018,.039,.038),vec3(.29,.34,.395),smoothstep(-.12,.29,dir36.y));
  outgoingLight+=clamp(irradiance.g,0.,1.)*env36*(.235+.57*f36);
  #include <opaque_fragment>`)};
 const batches=new Map(),o=new T.Object3D(),unit=new T.BoxGeometry();
 function box(m,c,x,y,z,w,h,d,ax=0,ay=0,az=0){
  o.rotation.set(ax,ay,az,'YXZ');o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();
  if(!batches.has(m))batches.set(m,[]);
  if(Math.abs(x)<2.22&&Math.abs(z)<2.41){o.scale.y*=.946;o.position.y*=.946;o.updateMatrix()}
  batches.get(m).push([o.matrix.clone(),new T.Color(c)]);
 }
 const palette=[0xb3796f,0xb57c73,0xb37c70,0xb0786b,0xb17b72,0xb97e74,0xac756c],clay=(q)=>palette[Math.abs(Math.floor(q))%palette.length];
 const seam=0x715049,brass=0x5c6266,charcoal=0x333737;
 // Three narrow upper lights with dark recesses. Front and reverse deliberately differ.
 box(shade,0x424645,0,.435,0,4.10,1.07,4.16);
 box(shade,seam,0,2.879,0,4.019,3.831,3.74);
 for(const s of [-1,1]){
  if(s===1){
  box(frame,0x444849,0,1.003,s*2.057,4.19,.092,.18);
  for(let j=0;j<5;j++)box(metal,j%2?0x818483:0x686e6d,0,.19+j*.167,s*2.102,4.15,.086,.118,-.24*s);
  for(const x of [-1.83,-.61,.61,1.83])box(frame,brass,x,.526,s*2.116,.043,.938,.076);
  // Lower field, dark sill and top course. Panel joints are inset, not drawn stripes.
  const bays=[-1.193,0,1.193];
  for(const top of [0,1]){
   const rows=top?2:1,start=top?3.636:1.053,end=top?4.895:1.474;
   box(shade,seam,0,(start+end)*.5,s*1.97,4.14,end-start,.212);
   for(let i=0;i<7;i++)for(let j=0;j<rows;j++){
    const w=4.15/7,H=(end-start)/rows;
    box(stone,clay(4*i+top+2*j+s),w*(i-3),start+H*(j+.5),s*2.081,w-.009,H-.011,.044)
   }
  }
  const edges=[-2.075,-1.507,-.879,-.316,.316,.879,1.507,2.075];
  for(let i=0;i<7;i+=2){
   let x=(edges[i]+edges[i+1])*.5,w=edges[i+1]-edges[i];
   box(shade,seam,x,2.555,s*1.971,w,2.172,.213);
   for(let n=0;n<3;n++)box(stone,clay(11+i*5+n*3+s),x,1.475+(n+.5)*.72,s*2.08,w-.01,.709,.048);
  }
  for(const [j,x]of bays.entries()){
   const z=1.958*s;box(shade,0x232931,x,2.55,s*1.931,.637,2.169,.129);
   box(mirror,0x304045,x,3.29,s*2.003,.563,.60,.038);
   for(const t of [-1,1])box(frame,charcoal,x+t*.285,2.555,s*2.034,.03,2.156,.083);
   for(const y of [1.506,2.98,3.608])box(frame,charcoal,x,y,s*2.03,.624,.039,.086);
   // Slightly projecting casements, original game details.
   const tilt=s>0 ? .126+.054*(j%2):.023;
   const pane=(m,c,u,v,w,h)=>box(m,c,x+u,2.957-v*Math.cos(tilt),s*(2.053+v*Math.sin(tilt)),w,h,.037,-s*tilt);
   pane(mirror,0x8a9ca5,0,.724,.501,1.372);
   for(const sign of [-1,1])pane(frame,brass,.263*sign,.723,.035,1.445);
   for(const v of [.03,1.425])pane(frame,0x697378,0,v,.552,.041);
   box(stone,0x8f6b60,x,1.473,s*2.058,.66,.039,.127)
  }
  }else{
   // P26 shows the opposite elevation. Avoid mirroring the three narrow openings.
   box(shade,seam,0,4.273,-1.97,4.155,1.242,.218);
   box(shade,seam,0,.737,-1.987,4.155,1.6,.213);
   for(let i=-3;i<4;i++){
    const w=4.153/7;
    for(let j=0;j<2;j++)box(stone,clay(6*i+j),i*w,3.969+j*.619,-2.083,w-.009,.606,.05);
    for(let j=0;j<3;j++)box(stone,clay(3*i+4*j),i*w,.211+.523*j,-2.113,w-.009,.51,.043)
   }
   for(const k of [-1,1]){
    box(shade,seam,1.812*k,2.583,-1.992,.533,2.164,.174);
    for(let n=0;n<3;n++)box(stone,clay(n*3+k),1.811*k,1.87+.72*n,-2.087,.527,.708,.051);
   }
   box(shade,0x202529,0,2.594,-1.88,3.075,2.11,.042);
   for(let n=-2;n<=2;n++){
    box(mirror,0x293c43,n*.601,2.584,-1.918,.592,2.049,.062);
    box(frame,0x1d242a,n*.601+.298,2.577,-1.973,.046,2.079,.114)
   }
   box(frame,0x263337,-1.505,2.577,-1.973,.047,2.091,.11);
   for(const y of [1.528,3.608])box(frame,0x343936,0,y,-2.009,3.098,.077,.215);
  }
  box(shade,seam,s*2.029,2.42,0,.079,4.904,4.15);
  for(let j=0;j<8;j++)for(let i=0;i<7;i++){
   const w=4.154/7,h=.618;const glaze=i===3&&j>0&&j<6;
   box(glaze?mirror:stone,glaze?0x34464b:clay(3*i+4*j+s),s*2.084,j*h+h*.5-.049,(i-3)*w,.041,h-.009,w-.01)
  }
 }
 box(stone,0x946d67,0,4.92,0,4.239,.053,4.239);
 // Cantilevered stone portal silhouettes. Thin edges, dark lintel and inset planting curb.
 for(const s of [-1,1]){
  const bottom=level(s*11,-.7);
  box(shade,seam,s*10.89,3.041+bottom,-.591,9.29,.59,.84);
  for(const k of [-1,1])for(let j=0;j<14;j++)box(stone,clay(j*j+5*j+s),s*(6.242+(j+.5)*.664),3.041+bottom,-.591+k*.429,.654,.578,.039);
  box(shade,0x533b36,s*10.89,2.762+bottom,-.59,9.239,.072,.91);
  for(let i=0;i<2;i++){
   const X=s*(i?15.12:6.66),y=level(X,-.57),H=2.86+bottom-y;
   box(shade,seam,X,H*.5+y-.08,-.565,.76,H,1.14);
   for(let j=0;j<5;j++)for(let l=0;l<3;l++){
    box(stone,clay(i+6*j+2*l),X,y-.08+(j+.5)*H/5,-.565+(l-1)*.455,.818,H/5-.01,.343)
   }
  }
  const xx=12.819*s,wBase=3.889;
  box(stone,0x775652,xx,bottom+.59,-.82,wBase,1.51,.628);
  box(stone,0x84574b,xx,bottom+1.366,-.82,wBase+.026,.084,.676);
  for(let j=0;j<5;j++)box(shade,0x634038,s*(10.875+.7778*(j+.5)),bottom+.63,-.49,.767,1.37,.064);
  box(stone,0xaba8a0,xx,bottom+.049,.34,wBase+.021,.176,.29);
  const {cores}=models36(s);
  for(const xx of cores){
   const walk=xx===cores[0];
   const Y=level(xx,-.614);
   box(shade,0x464b4d,xx,Y+.056,-.614,.37,.306,1.478);
   box(metal,0xbec8c9,xx,Y+.584,-.614,.309,.811,1.365);
   box(frame,0x475961,xx,Y+.975,-.614,.313,.142,1.372);
   box(metal,0xabb3b5,xx,Y+1.068,-.614,.335,.062,1.402);
   box(metal,0xd0d6d6,xx,Y+.6,.083,.227,.783,.038);
   box(frame,walk?0x4c717c:0x386955,xx,Y+.916,.12,.222,.114,.035);
   for(const k of [-1,1]){
    box(metal,0x899395,xx+k*.156,Y+.487,-.626,.026,.646,1.125);
    box(mirror,0x6e9399,xx+k*.188,Y+.722,-.808,.046,.643,.821);
    box(metal,0xc2c6c4,xx+k*.187,Y+1.047,-.808,.052,.034,.845)
   }
  }
  // Parked ornamental arm and open panel. No operational behaviour or real-world controls.
  const bx=2.326*s,bz=1.055,dy=level(bx,bz);
  box(metal,0x666863,bx,.565+dy,bz,.397,1.066,.368);
  box(frame,0x40484b,bx,1.093+dy,bz,.45,.082,.401);
  const angle=1.315;
  for(let j=0;j<10;j++){const t=(j+.5)*.251;box(metal,j%2?0xb54d44:0xe4e2d7,bx+s*Math.cos(angle)*t,.927+dy+Math.sin(angle)*t,bz,.253,.094,.065,0,0,s*angle)}
  const h=level(s*5.60,-.53);
  box(metal,0xa3a6a2,s*5.6,h+.50,-.53,.231,.969,1.15);
  box(frame,0x52595c,s*5.6,h+1.02,-.53,.237,.087,1.17);
  box(mirror,0x81959b,s*5.606,h+.741,-1.183,.044,.638,.248)
 }
 // Terrain-following ash grey vehicle apron and offset brick insets.
 const xyz=[],rgb=[],uv=[];
 const point=(x,z,h,c)=>{xyz.push(x,level(x,z)+h,z);rgb.push(c.r,c.g,c.b);uv.push(x*.31,z*.31)};
 function tile(x,z,w,d,y,col){
  const c=new T.Color(col).multiplyScalar(.986+.017*Math.sin(Math.round(x*19+z*47)*5.62));
  for(const [u,v]of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])point(x+u*w,z+v*d,y,c)
 }
 for(let j=0;j<20;j++)for(let i=0;i<26;i++)tile(-13+i,-8+j,1,1,.039,0x7a7774);
 for(const s of [-1,1])for(let j=0;j<46;j++){
  const z=-5.91+.248*j,u=6.117+.034*Math.max(0,z-.43)**2;
  tile(s*u-(s<0?.25:0),z,.25,.2479,.101,0xc8c3b8);
  for(let i=0;i<10;i++){
   const w=i===0&&j%2 ? .155 : .31;
   const edge=u+.251+(i ? .31*i-(j%2)*.155:0);
   tile(s*edge-(s<0?w:0),z,w-.006,.242,.086,[0xb47665,0x9d695c,0xb7806d,0xaa7566][(i+j*j)%4])
  }
 }
 function edge36(a,b,y){
  const rgb=new T.Color(0x85807c);
  for(const [v,h] of [[a,-.058],[a,y],[b,y],[a,-.058],[b,y],[b,-.058]])point(v[0],v[1],h,rgb);
 }
 for(const k of [-1,1]){for(let i=-8;i<12;i++)edge36([13*k,i],[13*k,i+1],.039);
 for(let i=-13;i<13;i++)edge36([i,k>0?12:-8],[i+1,k>0?12:-8],.039);
 for(let j=0;j<46;j++){let v=-5.91+j*.248,u=6.117+.034*Math.max(0,v-.43)**2;edge36([k*u,v],[k*u,v+.248],.101)}
 }
 const floor=new T.BufferGeometry();
 for(const [key,arr,num]of [['position',xyz,3],['color',rgb,3],['uv',uv,2]])floor.setAttribute(key,new T.Float32BufferAttribute(arr,num));
 floor.computeVertexNormals();const paving=standard(.94,0,{vertexColors:true,side:T.DoubleSide});texture(paving,56,408);
 paving.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 road36;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroad36=position;');
   s.fragmentShader='varying vec3 road36;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p36=road36.xz;
   float a36=sin(dot(p36,vec2(1.713,2.154))+1.7*sin(p36.y*.83))*.019+cos(length(p36-vec2(4.,1.))*2.49)*.014;
   float grain36=fract(sin(dot(floor(p36*89.),vec2(17.91,22.31)))*10897.);
   float contrast36=1.-smoothstep(.024,.116,length(fwidth(p36)));
   float detail36=(grain36-.5)*contrast36*.29;
   diffuseColor.rgb*=1.075+a36+detail36;
   `)
 };
 
 const flat=new T.Mesh(floor,paving);flat.name='V36 / 门前沥青及红砖';flat.receiveShadow=true;floorAO36(T,flat,'second');g.add(flat);
 for(const [material,rows]of batches){
  const m=new T.InstancedMesh(unit,material,rows.length);
  rows.forEach(([q,col],i)=>{m.setMatrixAt(i,q);m.setColorAt(i,col)});
  m.name='V36 / 外观分件';m.castShadow=true;m.receiveShadow=true;m.computeBoundingSphere();g.add(m)
 }
 g.userData.style36={source:'P23–P29',type:'architectural-study',instances:[...batches.values()].reduce((n,r)=>n+r.length,0)};
 return g
}
