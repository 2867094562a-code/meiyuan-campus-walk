// L02 forecourt. Fit to 学术礼堂 001–003, 航拍湄园 028 and DJI_0116 at 7 s.
// Wall endpoints, plaque lettering and planter are approximations. Keep the
// existing tree and all walkable grades. All mesh vertices are in world Y.
const A=[-81.50,138.90], B=[-77.35,150.00], R=[-89.827,138.107];
const L=Math.hypot(B[0]-A[0],B[1]-A[1]), U=(B[0]-A[0])/L,V=(B[1]-A[1])/L;
const W=.46, radius=2.45;
const P=(u,d)=>[A[0]+u*U-d*V,A[1]+u*V+d*U];
const wallDist=(x,z)=>{
 const u=(x-A[0])*U+(z-A[1])*V, d=(z-A[1])*U-(x-A[0])*V;
 return Math.hypot(Math.max(-u,u-L,0),Math.max(Math.abs(d)-W*.5,0));
};
// Convex paved patch follows the plaza, leaving the east end outside the hall.
const outline=[[-96.5,134.3],[-74,134.3],[-67.8,141.1],[-83.6,173.7],
 [-96.2,173.7],[-101.5,154.5]];
const edge=(i,x,z)=>{
 const [a,b]=outline[i],[c,d]=outline[(i+1)%outline.length];
 return (c-a)*(z-b)-(d-b)*(x-a);
};
export function hallCourtReserve45(x,z,r=0){
 if(x<-103-r||x>-67+r||z<133-r||z>175+r||Math.hypot(x-R[0],z-R[1])<.15)return false;
 return outline.every((_,i)=>edge(i,x,z)>=0)||wallDist(x,z)<r+.4;
}
export function hallCourtHeights45(S){
 const H=S.grade22.at;
 return {wallTop:H(...P(L*.5,0))+2.52,treeLip:H(...R)+.40};
}
export function hallCourtBlocks45([x,z],y,H=1.72,r=.30,S){
 if(x< -93-r||x> -76+r||z<135-r||z>151+r||y+H<-.06)return false;
 const pool=Math.hypot(x-R[0],z-R[1]);
 if(pool<radius+r){
  if(pool<.21+r)return y<3.7;
  return y<(S?S.grade22.at(...R)+.40-S.grade22.at(x,z):.41);
 }
 return wallDist(x,z)<r+.012 && y<(S?S.grade22.at(...P(L*.5,0))+2.52-S.grade22.at(x,z):2.52);
}
function cut(face,i){
 const result=[];
 let a=face.at(-1),d=edge(i,a[0],a[2]);
 for(const b of face){
  const e=edge(i,b[0],b[2]);
  if((e<0)!==(d<0)){
   const t=d/(d-e);
   result.push(a.map((v,k)=>v+t*(b[k]-v)));
  }
  if(e>=0)result.push(b);
  a=b;d=e;
 }
 return result;
}
export function buildHallCourt45(T,S,scene){
 const root=new T.Group(), H=S.grade22.at;
 root.name='立言大礼堂 / 前场';scene.add(root);
 const {wallTop,treeLip}=hallCourtHeights45(S);
 const add=(mesh,name)=>{
  mesh.name='L02 / '+name;mesh.receiveShadow=true;mesh.userData.absolute22=true;
  root.add(mesh);return mesh;
 };
 function canvas(w,h,draw,repeat){
  if(typeof document==='undefined')return null;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  draw(c.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  if(repeat)tex.wrapT=tex.wrapS=T.RepeatWrapping;
  return tex;
 }
 const noise=k=>.5+.5*Math.sin(k*128.342+Math.sin(k*17)*378);
 function joints(w,h,cols,rows,brick){
  return canvas(w,h,(g,w,h)=>{
   const u=w/cols,v=h/rows;
   g.fillStyle=brick?'#b7826a':'#93938f';g.fillRect(0,0,w,h);
   for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
    const f=noise(17*j+(i+cols)%cols),shift=brick&&j%2?.5:0;
    g.fillStyle=brick?'rgb('+(182+23*f)+','+(81+16*f)+','+(50+12*f)+')':
     'rgb('+(190+7*f)+','+(188+7*f)+','+(179+8*f)+')';
    g.fillRect((i+shift)*u+1,j*v+1,u-2,v-2);
   }
   for(let i=0;i<4200;i++){
    g.fillStyle=i%2?'#402b2310':'#fff4e416';
    g.fillRect(noise(i)*w,noise(i+5017)*h,1.45,1.2);
   }
  },true);
 }
 const brick=joints(1024,512,8,16,true);
 // A single TIN-clipped paving mesh, continuous on all triangle boundaries.
 const ground=joints(1024,512,4,4,false),pts=[],uv=[];
 for(let f of S.grade22.facets25(-102,134,-67,174)){
  for(let i=0;i<outline.length&&f.length;i++)f=cut(f,i);
  for(let j=2;j<f.length;j++)for(const [x,y,z] of [f[0],f[j],f[j-1]]){
   pts.push(x,y+.028,z);uv.push((x*U+z*V)/4.8,(z*U-x*V)/2.4);
  }
 }
 function geometry(pos,tex){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2));geo.computeVertexNormals();
  return geo;
 }
 const surface=(map,color)=>new T.MeshLambertMaterial({map,color:map?0xffffff:color,side:T.DoubleSide});
 add(new T.Mesh(geometry(pts,uv),surface(ground,0xc0beb5)),'坡面石铺').renderOrder=3;
 const wallBase=Math.min(H(...A),H(...B))-.12, height=wallTop-wallBase;
 const wallBox=new T.BoxGeometry(L,height,W),attr=wallBox.getAttribute('uv');
 for(let i=0;i<attr.count;i++){
  const face=(i>>2);
  attr.setXY(i,attr.getX(i)*(face<2?W:L)/1.92,attr.getY(i)*(face===2||face===3?W:height)/1.15);
 }
 const angle=-Math.atan2(V,U);
 const place=(mesh,u,y,d)=>{
  const [x,z]=P(u,d);mesh.position.set(x,y,z);mesh.rotation.y=angle;return mesh;
 };
 place(add(new T.Mesh(wallBox,surface(brick,0xbf583b)),'红砖题名墙'),L*.5,wallTop-height*.5,0);
 const letters=canvas(1536,320,(g,w,h)=>{
  g.textAlign='center';g.textBaseline='middle';
  g.font='238px "STXingkai","KaiTi","STKaiti","FangSong",serif';
  const text='立言大礼堂';
  for(let i=0;i<text.length;i++){
   const x=153+i*302,y=h*.51;
   g.fillStyle='#583123';g.fillText(text[i],x+4,y+10);
   g.fillStyle='#985a35';g.fillText(text[i],x+1,y+5);
   g.fillStyle='#f5c98b';g.fillText(text[i],x,y);
  }
 });
 if(letters){
  const face=new T.MeshLambertMaterial({map:letters,alphaTest:.35,emissive:0x25170a});
  place(add(new T.Mesh(new T.PlaneGeometry(4.86,1.02),face),'立言大礼堂'),L-3.27,wallTop-.95,W/2+.018);
 }
 const [tx,tz]=R,green=treeLip-.044, ring=(r,i,y)=>{
  const a=i*Math.PI/32;return [tx+r*Math.cos(a),y,tz+r*Math.sin(a)];
 };
 const stone=new T.MeshLambertMaterial({color:0xd0cdc3,side:T.DoubleSide});
 const cap=new T.Mesh(new T.RingGeometry(radius-.33,radius,64),stone);
 cap.rotation.x=-Math.PI/2;cap.position.set(tx,treeLip,tz);add(cap,'石压顶');
 const surround=(r,high,low,m,name)=>{
  const pos=[],uv=[];
  for(let j=0;j<64;j++){
   const a=ring(r,j,high),b=ring(r,j+1,high);
   const Y=(p)=>low??H(p[0],p[2])-.055;
   const d=ring(r,j,Y(a)),c=ring(r,j+1,Y(b));
   const u=j/8,v=(j+1)/8;
   pos.push(...a,...b,...c,...a,...c,...d);
   uv.push(u,0,v,0,v,(high-Y(b))/1.15,u,0,v,(high-Y(b))/1.15,u,(high-Y(a))/1.15);
  }
  add(new T.Mesh(geometry(pos,uv),m),name);
 };
 surround(radius,treeLip,treeLip-.103,stone,'树池石沿');
 surround(radius-.33,treeLip,green-.025,stone,'石沿内侧');
 const brown=surface(brick,0x894936);brown.color.setHex(0xb99b8d);
 surround(radius-.077,treeLip-.10,null,brown,'树池砖座');
 const disk=add(new T.Mesh(new T.CircleGeometry(radius-.32,64),new T.MeshLambertMaterial({color:0x657736})),'树池地被');
 disk.rotation.x=-Math.PI*.5;disk.position.set(tx,green,tz);
 // The existing tree at R stays in the shared tree inventory. Keep the support
 // stakes and planting inside the solid ring to leave the stair route clear.
 const poles=add(new T.InstancedMesh(new T.CylinderGeometry(.032,.043,1,7),
   new T.MeshLambertMaterial({color:0xd2cfc2}),3),'幼树斜撑');
 const temp=new T.Object3D(),up=new T.Vector3(0,1,0);
 for(let i=0;i<3;i++){
  const a=new T.Vector3(...ring(1.32,1+i*64/3,green-.01));
  const b=new T.Vector3(...ring(.075,1+i*64/3,green+2.06));
  temp.position.lerpVectors(a,b,.5);temp.scale.set(1,a.distanceTo(b),1);
  temp.quaternion.setFromUnitVectors(up,b.sub(a).normalize());temp.updateMatrix();poles.setMatrixAt(i,temp.matrix);
 }
 const shrubs=add(new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
   new T.MeshLambertMaterial(),190),'低矮花带');
 for(let i=0;i<190;i++){
  const flower=i>=130, r=flower?1.53+noise(i)*.41:.55+Math.sqrt(noise(i+608))*1.39;
  const s=flower?.055+.045*noise(i):.23+.15*noise(i);
  temp.position.set(...ring(r,i*24.453,green+(flower?.18+.072*noise(292+i):.04)));
  temp.scale.set(s,s*.73,s*.94);temp.rotation.set(i*.34,i*.72,.1);temp.updateMatrix();
  shrubs.setMatrixAt(i,temp.matrix);
  shrubs.setColorAt(i,new T.Color(flower?[0xb53e53,0xdea34c,0xd85457][i%3]:[0x667f38,0x527336,0x859649,0x597d3a][i%4]));
 }
 return root;
}
