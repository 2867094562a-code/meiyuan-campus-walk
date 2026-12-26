// Readings from 学生社区_002, 008, 010, DJI_0278 at 21–36.62 s,
// DJI_0276, 0117, 0119 at 60 s and 0279. These concern external signs only.
// Sign positions are projected onto the existing game façades.
const groups=[
 ['兰苑','N',1,[3,2,4,1,5],[1,1,-1,1,-1]],
 ['菊苑','N',6,[4,5,3,6,2,7,1],[-1,1,-1,1,-1,1,-1]],
 ['竹苑','D',1,[4,3,2,1,5,6,7],[1,1,1,1,-1,-1,-1]],
 ['松苑','D',8,[7,3,2,1,6,5,4],[1,1,1,1,-1,-1,-1]],
 ['梅苑','D',15,[4,3,2,1],[1,1,-1,-1]]
];
export const residence45={};
for(const [group,prefix,first,numbers,ends] of groups)numbers.forEach((number,i)=>{
 if(!number)return;
 const id=prefix+String(first+i).padStart(2,'0');
 residence45[id]={group,number,sign:ends[i],title:group+number+'号楼',source:id==='D03'?'DJI_0119.MP4':prefix==='N'?'DJI_0278.MP4':'DJI_0117.MP4'};
});
export function residencePanel45(h){
 const rec=residence45[h.id];if(!rec)return null;
 const [left,right]=[h.ring[3],h.ring[2]],dx=right[0]-left[0],dz=right[1]-left[1],w=Math.hypot(dx,dz);
 const X=dx/w,Z=dz/w,sign=rec.sign,wide=h.id.startsWith('N'),a=wide?2.67:1.38;
 const [u,v]=sign>0?right:left;
 function point(d,offset=0){
  const x=d-sign*a;
  return [u+x*X-offset*Z,v+x*Z+offset*X]
 }
 const high=h.levelYs[5],floor=h.levelYs[1];
 if(!Number.isFinite(high)||X<.82||w<39)throw Error('编号墙面坐标异常 '+h.id);
 return {point,dir:[-Z,X],y:high-.53,high:h.height+.12,floor,wide,sign,width:wide?3.12:1.85,rec};
}
export function buildResidenceMarks45(T,S,scene){
 const marked=[],p=[],uv=[],units=[],temporary=new T.Object3D();
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=256;
 const ctx=canvas.getContext('2d');
 ctx.font='bold 193px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
 for(let i=1;i<=7;i++){
  const x=i*256-128;
  ctx.fillStyle='#53351c';ctx.fillText(String(i),x-4,140);
  const gold=ctx.createLinearGradient(0,36,0,214);
  gold.addColorStop(0,'#f5da9c');gold.addColorStop(.45,'#cfa659');gold.addColorStop(1,'#91602f');
  ctx.fillStyle=gold;ctx.fillText(String(i),x,135);
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 for(const h of S.layout){
  const plan=residencePanel45(h);if(!plan)continue;
  const {point,dir:[nx,nz],y,high,floor,wide,sign,width,rec}=plan,datum=S.grade22.pads[h.id]||0;
  const outer=wide?-.21:-.043,inner=wide?-1.89:-.78;
  function part(x,Y,z,w,h,d,color){
   const [X,Z]=point(x,z);
   temporary.position.set(X,Y+datum,Z);temporary.rotation.set(0,Math.atan2(nx,nz),0);temporary.scale.set(w,h,d);
   temporary.updateMatrix();units.push([temporary.matrix.clone(),new T.Color(color)])
  }
  // The number wall in 兰苑 and 菊苑 runs to the pavement. Its base
  // stays inside the existing pier, clear of door leaves and living space.
  const base=wide?-.06:floor;
  part(0,(base+high)/2,(inner+outer)/2,width,high-base,outer-inner,0xfaf8f4);
  if(wide){
   part(0,.12,outer-.048,width+.032,.35,.133,0xc1b8ae);
   part(0,floor,outer+.003,width,.021,.011,0xc1bdaf)
  }
  for(const level of h.levelYs.slice(2))part(0,level,outer+.003,width,.021,.011,0xb4b2a7);
  part(0,high-.024,outer-.184,width+.068,.112,.465,0xf7f6ee);
  if(!wide&&Number(h.id.slice(1))<=14){
   // Tall perforated brick screen visible on the north group near the number.
   const x=-sign*(width*.5+.844);
   part(x,(high+floor)/2,-.413,1.495,high-floor,.55,0x7e473a);
   for(let row=0;row<59;row++)part(x,floor+.23+row*(high-floor-.45)/58,-.117,1.45,.083,.106,0xbe7655);
   for(let j=-3;j<=3;j++)part(x+j*.211,(high+floor)/2,-.127,.071,high-floor-.14,.108,0x9d5c4c);
  }
  const labelY=datum+y,offset=outer+.025;
  const size=wide?1.415:1.239;
  for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
   const [X,Z]=point((a-.5)*size,offset);
   p.push(X,labelY+(b-.5)*size,Z);uv.push((rec.number-1+a)/8,b)
  }
  marked.push({id:h.id,number:rec.number,label:rec.title,at:point(0,offset),y:labelY})
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.computeVertexNormals();geo.computeBoundingSphere();
 const marks=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,alphaTest:.32,side:T.FrontSide}));
 marks.name='生活区 / 航拍可辨楼号';marks.userData={absolute22:true,marked};
 const panels=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.84,envMapIntensity:1.45}),units.length);
 units.forEach(([m,c],i)=>{panels.setMatrixAt(i,m);panels.setColorAt(i,c)});
 panels.name='生活区 / 端墙与砖格';panels.userData.absolute22=true;panels.receiveShadow=true;
 panels.computeBoundingSphere();scene.add(panels,marks);
 return {panels,marks,marked}
}
