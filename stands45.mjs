// W02. Reference views 操场_001 and 操场_003, 体育场主看台.
// The V7b roof uses 56 intervals along the stand and 7 across it. Existing
// short rails cover even intervals only. Match those endpoints and sections.
// This is an exterior overlay, kept out of the indexed AO / shell meshes.
export function buildStands45(T,S,scene){
 const h=S.layout.find(h=>h.id==='W02');
 if(!h)return null;
 const ring=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]);
 const first=-69.8,span=78-first,count=56;
 // Match the source roof profile including the taper near both ends.
 const grid=Array.from({length:count+1},(_,i)=>{
  const u=first+span*i/count,x=(u-first)/span;
  const cross=[];
  for(let j=0;j<ring.length;j++){
   const [a,b]=ring[j],[c,d]=ring[(j+1)%ring.length];
   if((b<=u&&d>u)||(b>u&&d<=u))cross.push(a+(u-b)*(c-a)/(d-b));
  }
  if(cross.length<2)throw Error('W02 看台罩棚断面未闭合');
  const back=Math.min(...cross)+.08,front=Math.max(...cross)-.08;
  const base=12.75+6.15*Math.exp(-Math.pow((x-.505)/.184,2))+2*Math.pow(Math.abs(x-.505)*2,3);
  return Array.from({length:8},(_,j)=>{
   const t=.075+.83*j/7;
   return new T.Vector3(back+(front-back)*t,base+3.9*t+.48*Math.sin(Math.PI*t),u);
  });
 });
 const point=(i,j,d)=>{const p=grid[i][j].clone();p.y-=d;return p};
 const vertical=new T.Vector3(0,1,0),positions=[],colors=[];
 const rail=new T.Color(0xb9c0bf),rib=new T.Color(0xa7b0b5);
 function corners(p,dir,w,d){
  const side=dir.clone().cross(vertical).normalize().multiplyScalar(w/2);
  const up=dir.clone().cross(side).normalize().multiplyScalar(d/2);
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>p.clone().addScaledVector(side,a).addScaledVector(up,b));
 }
 // Back and front rings may turn a little at each intersection. An existing
 // rail ends square to its own axis. Copy that cut so all four edges meet.
 function solid(start,end,color){
  const surface=(a,b,c,d)=>{
   for(const v of [a,b,c,a,c,d]){
    positions.push(v.x,v.y,v.z);colors.push(color.r,color.g,color.b);
   }
  };
  surface(start[3],start[2],start[1],start[0]);
  surface(end[0],end[1],end[2],end[3]);
  for(let n=0;n<4;n++){
   const j=(n+1)%4;
   surface(start[n],start[j],end[j],end[n]);
  }
 }
 function fillRow(j){
  for(let i=1;i<count;i+=2){
   const a=point(i,j,.20),b=point(i+1,j,.20);
   const before=a.clone().sub(point(i-1,j,.20)),after=b.clone().sub(a);
   solid(corners(a,before,.12,.13),corners(b,after,.12,.13),rail);
  }
 }
 for(const j of [2,4,6])fillRow(j); // 3 × 28 interrupted interior purlins
 fillRow(0); // 28 gaps beneath the existing rear fascia
 // The original loop stops at i=55. Terminate all three rows on the last
 // supporting rib, tied to the existing south post. No new vertical posts.
 let joint;
 for(let j=0;j<7;j++){
  const a=point(count,j,.15),b=point(count,j+1,.15),dir=b.clone().sub(a);
  const next=corners(b,dir,.18,.26);
  solid(joint??corners(a,dir,.18,.26),next,rib);
  joint=next;
 }
 // Field and rear views in 操场_001/002/003. The seven strips of
 // glazing keep the same chord endpoints. Complete every supporting
 // line under them, including the lighter lower flanges and end cleats.
 const white=new T.Color(0xf3f4ed),steel=new T.Color(0xcdd7da);
 function beam(a,b,w,d,c){
  const dir=b.clone().sub(a);
  solid(corners(a,dir,w,d),corners(b,dir,w,d),c)
 }
 for(let i=0;i<count;i++){
  for(const j of [1,3,5,7])beam(point(i,j,.188),point(i+1,j,.188),.125,.144,white);
  for(let j=0;j<7;j++){
   const p=(i,j)=>point(i,j,.077).lerp(point(i,j+1,.077),.5);
   beam(p(i,j),p(i+1,j),.062,.081,steel)
  }
  beam(point(i,7,.03),point(i+1,7,.03),.294,.35,white);
 }
 for(let i=0;i<=count;i+=2){
  for(let j=0;j<7;j++){
   beam(point(i,j,.284),point(i,j+1,.284),.253,.075,white);
   beam(point(i,j,.028),point(i,j+1,.028),.248,.063,white);
  }
  const seat=point(i,0,.281).lerp(point(i,1,.281),(.13-.075)*7/.83);
  if(i%4===2){
   const below=seat.clone();below.y-=2.47;
   beam(below,point(i,2,.258),.151,.184,white);
   beam(below,point(i,0,.254),.127,.157,steel)
  }
  // Bracing between paired supports at the crown and the two shoulders.
  if([2,14,28,42,54].includes(i)){
   for(const di of [-2,2]){
    const b=point(i+di,0,0).lerp(point(i+di,1,0),(.13-.075)*7/.83);
    b.y=i===28?9.14:7.47;
    beam(b,seat,.064,.078,white)
   }
  }
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geometry.computeVertexNormals();geometry.computeBoundingBox();geometry.computeBoundingSphere();
 const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,metalness:.08,roughness:.71}));
 mesh.name='W02 / 雨篷横檩及南端支承';
 mesh.position.set(h.c[0],S.grade22.pads.W02,h.c[1]);
 mesh.castShadow=true;mesh.receiveShadow=true;
 mesh.userData.absolute22=true;
 mesh.userData.stands45={inside:84,rear:28,terminal:7,triangles:positions.length/9};
 scene.add(mesh);
 return mesh;
}
