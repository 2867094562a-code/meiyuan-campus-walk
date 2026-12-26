import {orchidBay45,orchidEnd45,orchidStart45} from './orchidEnd45.mjs';
import {doorReveal45,condenser45,washer45,trough45,masonry45} from './balconyDetails45.mjs';
import {residenceRange45} from './residenceRange45.mjs';
// 兰苑 / 菊苑. South balcony returns, contrasting north gallery, roof and
// brick gable. DJI_0278 at 22, 26.5, 30, 33 s; DJI_0119 at 7 and 15 s.
// The bay pitch and item counts are fitted to the existing virtual shell.
const bays=[0,7,6,6,5.5,5.5,7,5,5,5,5,5,5];
const white=0xf7f4eb,bone=0xece9df,sand=0xc7b8ab,clay=0xb76149,brick=0x994939,
 edge=0x844031,coal=0x414448,iron=0x52585d,steel=0xa0a9ab,ash=0xb4afb0;
const cloth=[0x657885,0x2b3f5b,0x728ca3,0xb39a99,0xe9e0d7,0x43464b,0x535469,0x859492,0xb48380];
export function lanJu45(T,h,g,profile,P){
 const [,end,l,r,,roof]=profile,id=Number(h.id.slice(1)),cells=bays[id];
 if(!cells||!h.id.startsWith('N'))return;
 const E=end==='E',H=19.5,rise=3.25,core=[],near=[],tanks=[],colors=new Map(),o=new T.Object3D();
 const R=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]);
 // u increases from the brick tower toward the number wall on both sides.
 function frame(a,b,dir,flip){
  const [x,z]=R[a],dx=R[b][0]-x,dz=R[b][1]-z,L=Math.hypot(dx,dz);
  const c=dx/L,s=dz/L,yaw=-Math.atan2(dz,dx);
  function part(u,d,y,w,b,t,color,detail=false,tilt=0,roll=0){
   if(!colors.has(color))colors.set(color,new T.Color(color));
   const v=flip?L-u:u;
   o.position.set(x+v*c-dir*s*d,y,z+v*s+dir*c*d);
   o.rotation.set(tilt,yaw,roll,'YXZ');o.scale.set(w,b,t);o.updateMatrix();
   const list=detail==='tank'?tanks:detail?near:core;
   list.push([o.matrix.clone(),colors.get(color)])
  }
  function local([X,,Z]){
   const u=(X-x)*c+(Z-z)*s;
   return [flip?L-u:u,dir*((Z-z)*c-(X-x)*s)]
  }
  return {part,local,L}
 }
 const front=frame(3,2,-1,E),back=frame(0,1,1,E),side=E?frame(1,2,1,false):frame(0,3,-1,false);
 const orchid=orchidBay45(h.id);
 const part=front.part,L=front.L,a=orchid?orchidStart45:L*(E?1-r:l),b=Math.min(L-4.27,L*(E?1-l:r)),pitch=(b-a)/cells;
 // Clip the underside returns to either side of the original glazed stair bay.
 function soffit(face,u,d,y,w,t){
  if(id!==6)return face.part(u,d,y,w,.132,t,bone,true);
  const xs=[.84,.854].flatMap(a=>[.068,.933].map(v=>face.local(P(a,0,v))[0]));
  const l=u-w/2,r=u+w/2;
  for(const [a,b] of [[l,Math.min(r,Math.min(...xs)-.016)],[Math.max(l,Math.max(...xs)+.016),r]]){
   if(b-a>.01)face.part((a+b)*.5,d,y,b-a,.132,t,bone,true)
  }
 }
 let seed=37*id+211;
 function random(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 // 学生社区_008, 010, 012: white rectangular returns shift by one
 // balcony opening every other storey. The slim exposed line is brick.
 for(let k=1;k<=5;k++){
  const y=k*rise,outline=[a];
  for(let j=k%2?2:1;j<cells-.1;j+=2)outline.push(a+j*pitch);
  outline.push(b);
  part((a+b)*.5,.153,y+.012,b-a,.16,.159,brick);
  for(let j=0;j<outline.length-1;j++){
   const u=outline[j],v=outline[j+1],mid=(u+v)*.5,w=v-u;
   part(mid,.162,y+.188,w-.042,.229,.215,white);
   part(mid,.162,y+rise-.153,w-.042,.197,.215,white);
   // A narrow soffit return connects to the original projecting slab.
   soffit(front,mid,.706,y+rise-.068,w-.052,1.04);
   for(const x of [u+.119,v-.119])part(x,.175,y+1.65,.182,2.709,.231,white);
   if(j)part(u,.172,y+1.64,.057,rise-.136,.121,brick)
  }
  // A single open apron serves the two room fronts in a full module.
  // 学生社区 004/012 and 湄园景色 81.4s: the wet bays are at the sides.
  for(let j=0;j<cells;j++){
   const u=a+j*pitch,v=Math.min(b,u+pitch),w=v-u,m=(u+v)/2;
   const shared=w>.74*pitch,post=shared?.866:.619,inner=w-2*post;
   const lo=u+.246,hi=v-.246,span=hi-lo;
   part(m,.154,y+1.259,span,.062,.053,coal);
   part(m,.161,y+1.099,span,.035,.038,iron,true);
   part(m,.172,y+.388,span,.046,.044,iron,true);
   const screen=Math.min(span-.61,shared?span*.372:span*.487);
   part(m,.13,y+.692,screen,.591,.054,ash);
   part(m,.104,y+.999,screen+.04,.039,.039,iron,true);
   for(const s of [-1,1]){
    part(m+s*(screen/2+.039),.142,y+.808,.041,.841,.067,iron,true);
    const outer=m+s*(span/2-.044);
    part(outer,.153,y+.815,.063,.889,.058,iron,true)
   }
   const nrod=Math.ceil((span-screen)/.367);
   for(let i=0;i<nrod;i++)for(const s of [-1,1]){
    const offset=screen*.5+.049+(span*.5-screen*.5-.104)*(i+.5)/nrod;
    part(m+s*offset,.16,y+.807,.024,.808,.029,iron,true)
   }
   for(const s of [-1,1]){
    const x=m+s*(w-post)*.5,narrow=x-s*.069;
    // Brick service piers recur at the boundary of the whole balcony.
    // Frosted slots, jamb returns and a short rainwater downpipe.
    part(x,.31,y+1.673,post-.014,2.738,.142,j%3===1?0xb15a45:clay);
    part(narrow,.216,y+1.756,.354,1.768,.052,edge,true);
    part(narrow,.175,y+1.756,.263,1.668,.034,0x77919b,true);
    part(narrow,.174,y+1.003,.317,.046,.042,iron,true);
    if(s>0)part(v-.215,.18,y+1.649,.042,2.71,.049,sand,true);
    const returnX=x-s*(post/2-.028);
    part(returnX,.291,y+1.605,.065,2.477,.264,brick,true);
    part(returnX-s*.043,.29,y+1.524,.028,2.181,.196,0x777672,true);
   }
   const slots=shared?2:1,dw=Math.min(2.24,(inner-.342)/slots-.104);
   for(let i=0;i<slots;i++)doorReveal45(part,m+(i-(slots-1)/2)*(dw+.176),dw,y,.378,brick,true);
   const selector=id*47+17*k+j*5;
   if(shared){
    const cx=inner*.5-.39;
    for(const s of [-1,1])if((selector+s+9)%7)condenser45(part,m+s*cx,y+.303,s);
    if(selector%4===0)trough45(part,m,y+.303,Math.min(2.44,screen-.08));
    if(selector%6===1)washer45(part,m+(cx-1.063)*(j%2?-1:1),y+.303)
   }
   // Two overhead fixing points. Empty rails remain visible in unoccupied bays.
   const length=inner-.204,rod=y+2.746;
   part(m,.267,rod,length,.033,.037,steel,true);
   for(const s of [-1,1])part(m+s*(length/2-.063),.267,rod+.176,.024,.352,.026,bone,true);
   if(w<3||random()<(id===5||id===3?.58:id===11||id===12?.09:.27))continue;
   const occupied=Math.min(length-.14,1.35+2.4*random());
   const start=m-occupied/2+(random()-.5)*(length-occupied-.07);
   const n=Math.floor(occupied/.474);
   for(let t=0;t<n;t++){
    const x=start+occupied*(t+.5)/n,h=.548+random()*.486,width=.303+random()*.104,color=cloth[Math.floor(random()*cloth.length)],tilt=(random()-.5)*.153;
    part(x,.267,rod-.062,.031,.129,.026,coal,true);
    part(x,.265,rod-.114-h/2,width,h,.047,color,true,0,tilt);
    if((t+j)%3)part(x,.256,rod-.273,width+.093,.183,.057,color,true,0,tilt)
   }
  }
 }

 if(orchid)orchidEnd45(part,h.id);
 else{
 // The taller, narrower opening between the red terminal and the first
 // balcony reads as a stair bay. Keep its view and the existing indoor stairs.
 const channel=Math.min(3.35,a*.411),c=a-channel/2;
 for(const u of [a-channel+.137,a-.116])part(u,.241,(H+3.12)/2,.243,H-3.12,.311,clay);
 for(let k=1;k<6;k++){
  const y=rise*k;
  part(c,.232,y+.273,channel-.22,.436,.292,bone);
  part(c,.176,y+1.434,channel-.38,.068,.067,iron,true);
  for(let j=1;j<11;j++)part(c+(j-5.5)*(channel-.38)/10,.195,y+.969,.029,.888,.032,iron,true)
 }
 part(c,.258,H-.01,channel,.331,.314,bone);
 part(c,.66,H+1.534,channel,.154,1.22,brick);
 for(const u of [a-channel+.137,a-.116])part(u,.379,H+.776,.242,1.43,.423,clay);
 }
 // Upper loggia. Keep the opening under the projecting white cap.
 part((a+b)/2,.227,H+.378,b-a,.755,.287,clay);
 part((a+b)/2,.225,H+.789,b-a,.088,.303,brick);
 part((a+b)/2,.65,H+1.996,b-a+.069,.153,1.165,bone);
 part((a+b)/2,.139,H+2.077,b-a+.067,.045,.135,white);
 for(let j=0;j<=Math.floor(cells);j++){
  const u=a+.125+j*(b-a-.251)/Math.floor(cells);
  part(u,.57,H+1.269,.211,1.301,.327,bone)
 }
 // The reverse in DJI_0119 at 7/15 s has brick rails and long white
 // returns with an offset brick upstand. It has no south-side laundry.
 const na=orchid?orchidStart45*back.L/front.L:back.L*(E?1-r:l),nb=back.L*(E?1-l:r),len=nb-na,nc=Math.round(cells*2);
 for(let k=1;k<=5;k++){
  const y=k*rise,m=(na+nb)/2;
  back.part(m,.175,y+.196,len,.286,.212,bone);
  back.part(m,.224,y+.758,len,.849,.167,brick);
  back.part(m,.139,y+1.213,len,.084,.214,white);
  back.part(m,.109,y+rise-.123,len,.162,.121,white);
  for(let j=k%2?0:2;j<nc;j+=4){
   const u=na+(j+.05)*len/nc;
   back.part(u,.097,y+1.68,.304,2.876,.106,clay)
  }
 }
 back.part((na+nb)/2,.174,H+.132,len,.572,.262,clay);
 // Make contact with the original projecting slabs at soffit height.
 for(let k=1;k<=5;k++){
  soffit(back,(na+nb)/2,.66,k*rise+rise-.068,len,1.096)
 }
 // Proud ivory surrounds on the red end windows, without covering glazing.
 const D=side.L,mean=(front.L+back.L)/2;
 // The end is recessed at 2.2% of the original bilinear footprint, not at
 // the perimeter. Sample the old window plane at each jamb and glazing bar.
 const terminal=(offset,t)=>side.local(P(E?.978+offset/mean:.022-offset/mean,0,t));
 const trimsStart=core.length,detailsStart=near.length;
 for(let k=1;k<=5;k++){
  const y=k*rise,[mid,d]=terminal(.06,.495);
  for(const offset of [.204,.786]){
   const [u,v]=terminal(.06,offset);
   side.part(u,v-.042,y+1.69,.161,1.924,.102,white)
  }
  for(const h0 of [.766,2.615])side.part(mid,d-.036,y+h0,D*.589,.146,.106,white);
  for(let n=0;n<7;n++){
   const [u,v]=terminal(.12,.30+n*.065+.03/D);
   side.part(u,v-.041,y+1.682,.044,1.579,.101,iron,true)
  }
  const [bar,plane]=terminal(.12,.508);
  side.part(bar,plane-.042,y+2.19,D*.497,.052,.101,iron,true)
 }
 const trimsEnd=core.length,detailsEnd=near.length;
 // Low grey tilted banks sit on the existing roof bases. The long banks
 // and upright vessels are visible from above. Function and pitch are estimates.
 const blocks=roof.map(([x,X,z,Z])=>({x,X,z,Z,w:(X-x)*L}));
 const pad=blocks.reduce((a,b)=>a.w>b.w?a:b);
 for(const block of blocks){
  if(block!==pad&&block.w<10.5)continue;
  const {x,X,z,Z,w}=block,center=front.local(P((x+X)/2,0,(z+Z)/2));
  const depth=(Z-z)*D*.84,n=Math.max(2,Math.floor(w/1.46)),pitch=(w-.295)/n;
  const base=H+.22+.48+.14,rise=Math.sin(.228)*depth;
  for(let j=0;j<n;j++){
   const u=center[0]+(j-(n-1)/2)*pitch;
   part(u,center[1],base+.11+rise/2,pitch-.042,.073,depth,j%3?0x697888:0x5d6d7e,false,.228);
   part(u,center[1]-.43*depth,base+.074,pitch-.08,.188,.132,steel);
   part(u,center[1]+.43*depth,base+.5*rise,.068,rise+.178,.086,steel)
  }
 }
 if(id<=5){
  const u=id===3?11.60:b-2.82,d=D*((id===2||id===3)?.707:.537);
  // Locate the silver upright on the clear roof strip near the pale end.
  part(u,d,H+.283,1.69,.205,1.69,0x97958f);
  part(u,d,H+1.462,1.36,2.216,1.36,0xbabbb9,'tank');
  for(const y of [.423,.932,1.48,2.029,2.548])part(u,d,H+y,1.421,.064,1.421,y>2.4?0xe1e1d9:0x979da0,'tank')
 }
 function batch(geo,items,far,tag){
  const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.749,metalness:.044,envMapIntensity:1.05}),items.length);
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
  mesh.name=h.id+' / '+tag;mesh.userData={artReturn:true,closedVolume25:true,lanJu45:true,full:items.length,far};
  mesh.computeBoundingSphere();mesh.receiveShadow=true;
  if(items!==tanks)mesh.userData.endFrames=[[trimsStart,trimsEnd],[far+detailsStart,far+detailsEnd]];
  if(far!==items.length){masonry45(mesh,true);residenceRange45(T,mesh,h.c,160)}
  g.add(mesh)
 }
 batch(new T.BoxGeometry(),core.concat(near),core.length,'错缝晒廊与屋檐');
 if(tanks.length)batch(new T.CylinderGeometry(.5,.5,1,12),tanks,tanks.length,'银色顶罐')
}
