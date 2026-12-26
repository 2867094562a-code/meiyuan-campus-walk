// 菊苑东院口. #046, 九月 142.48/145.80, DJI_0119 42.01. The existing
// courtyard and street already meet at a sloping apron. Keep the old grade.
// Four central lines must stay free across both banks of dormLanes45.
const front=98.11,mid=-79.785,red=0xb3604b,shade=0x944837,
 cream=0xf1eee3,edge=0xd8d1c6,brick=0xb95941,stone=0xa9988c,steel=0x625d59;
const piers=[-83.602,-81.55,-78.02,-75.968];
const solid=[];
// Slim inner piers share the lines of the central cabinets. Place them
// behind the reader faces, clear of the opening fans and the approaching view.
for(const [i,z]of piers.entries()){
 const inner=i===1||i===2;
 solid.push([97.014,z,.436,inner?.201:.446,4.526,'pier'])
}
for(const z of [piers[0],piers[3]])solid.push([98.043,z,1.635,.446,4.526,'pier']);
for(const [z,w]of [[-83.103,.552],[mid,.989],[-76.467,.552]])solid.push([front,z,.104,w,1.046,'rail']);
export function juPorchBlocked45(S,[x,z],y,H=1.72,r=.30){
 if(x<96.76-r||x>98.97+r||z< -83.95-r||z> -75.61+r)return false;
 const grade=S.grade22.at;
 for(const [a,b,w,d,h]of solid){
  const dx=Math.max(0,Math.abs(a-x)-w*.5),dz=Math.max(0,Math.abs(b-z)-d*.5);
  if(dx*dx+dz*dz>=r*r)continue;
  const relative=y+grade(x,z)-grade(a,b);
  if(relative<h&&relative+H>-.11)return true
 }
 return false
}
export function drawJuPorch45(T,S,scene){
 if(!S?.grade22||!S.layout?.some(h=>h.id==='N10'))return;
 const grade=S.grade22.at,head=grade(front,mid)+4.264;
 const boxes=[],pos=[],clr=[],colors=new Map();
 function block(x,z,w,d,y,Y,c){
  if(!colors.has(c))colors.set(c,new T.Color(c));
  boxes.push([new T.Matrix4().makeScale(w,Y-y,d).setPosition(x,(Y+y)/2,z),colors.get(c)])
 }
 for(const [x,z,w,d,h,kind]of solid){
  const g=grade(x,z);
  if(kind==='pier'){
   block(x,z,w,d,g-.118,head+.018,brick);
   block(x,z,w+.004,d+.005,g-.022,g+.216,stone);
   for(let j=0;g+.238+.143*j<head;j++){
    const k=g+.238+.143*j;
    block(x,z,w+.002,d+.002,k,k+.008,shade)
   }
  }else{
   const n=Math.ceil(d/.16);
   for(let j=0;j<=n;j++)block(x,z-d*.5+.018+j*(d-.036)/n,.033,.029,g+.067,g+1.028,steel);
   block(x,z,w,d,g+.049,g+.134,steel);
   block(x,z,w,d,g+.997,g+h,steel)
  }
 }
 // A row of white ribs occupies the roof. Readable from both street
 // and court. Shadow channels and projecting jambs are real geometry.
 const north=-83.843,south=-75.727,W=south-north;
 block(96.99,mid,.487,W,head-.239,head+.539,red);
 block(98.65,mid,.465,W,head-.239,head+.539,red);
 block(97.82,mid,1.28,W,head+.443,head+.531,cream);
 for(const z of [north+.162,south-.162])block(97.83,z,2.008,.347,head-.27,head+.574,red);
 for(const x of [96.982,98.666]){
  block(x,mid,.533,W+.121,head+.539,head+.643,cream);
  block(x,mid,.515,W+.036,head-.257,head-.208,shade)
 }
 for(let i=0;i<3;i++){
  const z=(piers[i]+piers[i+1])/2,w=piers[i+1]-piers[i]-(i===1?.202:.324);
  block(98.584,z,.295,w,head-.642,head-.239,steel);
  block(96.933,z,.257,w,head-.642,head-.239,steel);
  for(let j=0;j<4;j++)for(const x of [96.798,98.74]){
   const y=head-.586+j*.086;block(x,z,.047,w,y,y+.027,stone)
  }
 }
 for(let i=0;i<12;i++){
  const z=mid+(i-5.5)*.61;
  block(97.826,z,1.236,.164,head+.531,head+.642,edge)
 }
 for(let i=1;i<3;i++){
  const z=piers[i];
  // The deep lintel carries the split to the street fascia while the last
  // metre and a half below stays open for the paired readers.
  block(97.948,z,1.868,.203,head-1.231,head+.013,brick);
  block(98.723,z,.349,.203,head-1.518,head-1.23,red)
 }
 // Clip pavers to the same triangles as the motor. Keep the grey kerb at
 // 99.14..99.49 untouched. The west edge meets the new apron at grade.
 const strip=(x,X,z,Z,c,street=false)=>{
  const color=new T.Color(c),dy=x=>street===2?-.0025:street?.0053:0;
  for(const f of S.grade22.facets25(x,z,X,Z)){
   for(let i=1;i+1<f.length;i++){
    const q=[f[0],f[i],f[i+1]],a=q[1][0]-q[0][0],b=q[1][2]-q[0][2],u=q[2][0]-q[0][0],v=q[2][2]-q[0][2];
    if(Math.abs(a*v-b*u)<1e-8)continue;
    if(a*v>b*u)q.reverse();
    for(const [xx,y,zz]of q){pos.push(xx,y+dy(xx),zz);clr.push(color.r,color.g,color.b)}
   }
  }
 };
 for(const [x,X] of [[94.28,95.38],[95.38,99.126],[99.512,105.236]]){
  const band=(a,b,c)=>strip(x,X,mid+a,mid+b,c,x>99.3);
  band(-3.978,-3.818,edge);band(3.818,3.978,edge);
  band(-3.818,-.216,0xb87363);band(.216,3.818,0xb87363);
  band(-.216,-.089,0xe3c8ac);band(-.089,.089,0xd5a388);band(.089,.216,0xe3c8ac)
 }
 // A shallow underlap fills the oblique verge. The existing curb and walk
 // are one millimetre above and keep their own surface and material.
 strip(99.126,99.511,mid-3.978,mid+3.978,edge,2);
 const patch=new T.BufferGeometry();
 patch.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 patch.setAttribute('color',new T.Float32BufferAttribute(clr,3));patch.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.96});
 const paving=new T.Mesh(patch,m);
 const shell=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.867}),boxes.length);
 boxes.forEach(([v,c],i)=>{shell.setMatrixAt(i,v);shell.setColorAt(i,c)});
 shell.computeBoundingSphere();
 shell.name='菊苑 / 东院三开间门廊';paving.name='菊苑 / 正对步行广场的红砖坡道';
 for(const o of [shell,paving]){
  o.castShadow=o===shell;o.receiveShadow=true;o.userData.absolute22=true;scene.add(o)
 }
 return {shell,paving}
}
