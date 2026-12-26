// DJI_0117 0 / 20 s, DJI_0124 21 / 23 s. Position along rear edge from
// west to east, as a fraction of the game roof. Only the tall row is counted.
const large={15:[.600,.748],16:[.657,.787],17:[.190,.296,.405],18:[.182,.294,.403]};
export function plumCrown45(T,root,E,H,id){
 const s=large[id];if(!s)return;
 const cyl=[],boxes=[],obj=new T.Object3D(),rear=E[0];
 function put(rows,e,x,d,y,w,h,t,col,fold=0){
  obj.position.set(e.a[0]+x*e.x+d*e.nx,y,e.a[1]+x*e.z+d*e.nz);
  obj.scale.set(w,h,t);obj.rotation.set(0,-Math.atan2(e.z,e.x),fold,'YXZ');obj.updateMatrix();
  rows.push([obj.matrix.clone(),new T.Color(col)])
 }
 const silver=0xc6c7c4,cap=0xe6e6e1,rib=0xd8d9d6,metal=0x787b7a;
 const xs=s.map(f=>f*rear.L),first=xs[0],last=xs.at(-1);
 for(const x of xs){
  const tank=(y,h,r,col)=>put(cyl,rear,x,2.42,H+y,r,h,r,col);
  tank(.184,.188,1.134,metal);tank(1.39,2.232,1.047,silver);
  for(let j=0;j<=8;j++)tank(.306+j*.272,.041,1.083,j%4?rib:cap);
  tank(2.508,.052,1.055,cap);tank(2.558,.068,.257,metal);tank(2.608,.057,.284,cap);
  for(const k of [-1,1]){
   put(cyl,rear,x+k*.754,3.167,H+1.39,.041,2.255,.041,cap);
   put(cyl,rear,x+k*.732,3.472,H+.518,.065,.746,.065,metal);
   put(boxes,rear,x+k*.732,3.22,H+.852,.106,.109,.587,cap)
  }
 }
 for(const i of [-1,1]){
  put(boxes,rear,(first+last)/2,3.589+i*.118,H+.297,last-first+1.539,.087,.099,cap);
  const x=s.length===2?(first+last)/2+i*.21:xs[1]+i*.731;
  put(boxes,rear,x,3.916,H+.297,.094,.089,.730,cap);
  put(cyl,rear,x,4.248,H+.184,.077,.188,.077,metal)
 }
 // Mei 2 only. Aerial 018, west face adjacent to the number. The lower
 // buildings and the entrance are separate from the screen.
 if(id===17){
  const west=E[3],red=0xa9523e,dark=0x5c322e,pale=0xf2efe7;
  const wall=(x,d,y,w,h,t,c,r=0)=>put(boxes,west,x,d,y,w,h,t,c,r);
  wall(8.475,.222,11.47,5.314,16.063,.285,red);
  wall(10.332,.129,11.47,2.055,16.066,.215,pale);
  for(let k=0;k<4;k++){
   const y=6.15+k*3.24;
   wall(7.712,.072,y+.766,1.774,1.54,.047,0x363c3c);
   wall(7.712,.042,y+.766,1.634,1.41,.036,0x54646c);
   wall(7.712,.022,y+.766,.063,1.508,.022,0x313336);
   wall(7.712,.021,y+1.145,1.712,.058,.023,0x313336)
  }
  wall(4.092,.267,11.561,3.713,16.062,.173,dark);
  for(const x of [2.271,5.913])wall(x,.142,11.543,.201,16.114,.245,red);
  for(let i=0;i<6;i++){
   const y=3.567+i*3.187;
   wall(4.092,.118,y,3.545,.153,.202,red);
   if(i===5)break;
   for(let j=0;j<9;j++)for(let k=0;k<8;k++)for(const f of [-1,1]){
    wall(2.558+j*.3835,.127,y+.268+k*.3785,.078,.54,.119,red,f*Math.PI*.25)
   }
  }
 }
 for(const [rows,geometry,steel]of [[cyl,new T.CylinderGeometry(1,1,1,20),true],[boxes,new T.BoxGeometry(),false]]){
  const m=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:steel?.43:.81,metalness:steel?.41:.046}),rows.length);
  rows.forEach(([a,c],j)=>{m.setMatrixAt(j,a);m.setColorAt(j,c)});
  m.userData={artReturn:true,closedVolume25:true,plumCrown45:true,tanks:steel?s.length:0};
  m.name='D'+id+(steel?' / 罐体及加强箍':id===17?' / 西端花格与屋顶管线':' / 屋顶管线');
  m.receiveShadow=m.castShadow=true;m.computeBoundingSphere();root.add(m)
 }
}
