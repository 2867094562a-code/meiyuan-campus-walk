// N13 only. Register to the cast shell and its upper cantilever, not the ground footprint.
// DJI_0276 at 4.3, 13, 17.5 s, DJI_0278 at 20 / 24.85 s and asset 323 at 48 / 59 s.
// Roof only. The glazed recess stops above the last ceiling. No room or shaft inferred.
export function liyuanRoof45(T,h,root,uv){
 if(h.id!=='N13')throw Error('屋顶仅供荔园餐厅');
 // Keep V21 per-corner AO buffers in their exact order. Only the named terminal
 // solids are superseded. Reject new schedules instead of truncating a new face.
 function replaceTail(trim,k,first,count,tag=first){
  const data=trim?root.userData.liyuan45.details:root.userData.solidSchedule25;
  const rows=data.filter(r=>r.k===k).slice(-count),mesh=root.getObjectByName((trim?'N13 / V45 ':'')+'N13-corner25-'+k);
  if(rows.length!==count||!mesh||mesh.geometry.index||
     rows.some((r,i)=>r.tag!==(i?tag:first)||r.start!==rows[0].start+12*i||r.count!==12)||
     mesh.geometry.attributes.position.count!==3*(rows.at(-1).start+12))throw Error('荔园屋顶截面发生变化 '+first);
  mesh.geometry.setDrawRange(0,rows[0].start*3)
 }
 replaceTail(false,'body','innerRoof',6,'roofBlock');
 replaceTail(false,'metal','roofLid',5);
 replaceTail(true,'body','wellCoping45',4);
 replaceTail(true,'glass','lightwell45',1);

 const [nx,nz]=h.door.n,[x,z]=h.door.p,[cx,cz]=h.c;
 const pt=(u,v)=>{
  const [X,Z]=uv(u,v),d=.302*((X-x)*nx+(Z-z)*nz-37.2);
  return [X+d*nx-cx,Z+d*nz-cz]
 };
 const rect=(a,b,c,d)=>[pt(a,c),pt(b,c),pt(b,d),pt(a,d)];
 const line=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const basis=(u,v)=>{
  const A=pt(u,v),B=pt(u+1,v),theta=Math.atan2(B[1]-A[1],B[0]-A[0]),c=Math.cos(theta),s=Math.sin(theta);
  return (i,j)=>[A[0]+i*c-j*s,A[1]+i*s+j*c]
 };
 const color=new T.Color(),tmp=new T.Object3D(),boxes=[],pipes=[],V=T.Vector3;
 const white=0xe7e6de,lead=0x464947,al=0xa9b1b1,steel=0x78868a,metal=0x96a1a5,ivory=0xd7d8cf;
 const roof=15.37,voidBottom=15.069,cap=16.46;
 function add(mesh,name){
  mesh.name='N13 / '+name;mesh.userData={artReturn:true,closedVolume25:true,liyuanRoof45:true};
  mesh.receiveShadow=mesh.castShadow=true;root.add(mesh)
 }
 function bar(a,b,w,y,dy,col){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  tmp.position.set((a[0]+b[0])/2,y+dy/2,(a[1]+b[1])/2);tmp.scale.set(len,dy,w);
  tmp.rotation.set(0,-Math.atan2(dz,dx),0);tmp.updateMatrix();boxes.push([tmp.matrix.clone(),col])
 }
 function box(loc,i,j,w,d,y,dy,col){bar(loc(i-w/2,j),loc(i+w/2,j),d,y,dy,col)}
 function pipe(a,b,r,y,Y,col){
  const p=new V(a[0],y,a[1]),q=new V(b[0],Y,b[1]),axis=q.clone().sub(p);
  tmp.position.lerpVectors(p,q,.5);tmp.scale.set(r,axis.length(),r);
  tmp.quaternion.setFromUnitVectors(new V(0,1,0),axis.normalize());tmp.updateMatrix();pipes.push([tmp.matrix.clone(),col])
 }
 // Positive XZ loops. A single roof plate with an actual rounded rectangular hole.
 const surf={p:[],c:[]},glaze={p:[],c:[]};
 function tri(a,b,c,col,buf=surf){
  if(col===0x79736c){
   // Low contrast mineral variation in the slab albedo. No lighting baked in.
   const pairs=[[a,b,c],[b,c,a],[c,a,b]],length=([u,v])=>(v[0]-u[0])**2+(v[2]-u[2])**2;
   const [p,q,r]=pairs.reduce((a,b)=>length(a)>length(b)?a:b);
   if(length([p,q])>22){
    const mid=[(p[0]+q[0])/2,p[1],(p[2]+q[2])/2];
    tri(p,mid,r,col,buf);tri(mid,q,r,col,buf);return
   }
   for(const p of [a,b,c]){
    const [X,,Z]=p,s=.973+.061*Math.sin(X*.93-Z*.72)+.048*Math.cos(X*.531+Z*.323);
    color.setHex(col).multiplyScalar(s);
    buf.p.push(...p);buf.c.push(color.r,color.g,color.b)
   }
   return
  }
  color.setHex(col);buf.p.push(...a,...b,...c);
  for(let i=0;i<3;i++)buf.c.push(color.r,color.g,color.b)
 }
 const xyz=([x,z],y)=>[x,y,z];
 function face(A,B,y,col,up=true,buf=surf){
  const vs=arr=>arr.map(p=>new T.Vector2(...p)),p=A.concat(B).map(q=>xyz(q,y));
  for(const [i,j,k]of T.ShapeUtils.triangulateShape(vs(A),B.length?[vs(B)]:[]))
   tri(p[i],p[up?k:j],p[up?j:k],col,buf)
 }
 function skin(A,B,y,Y,col,buf=surf){
  for(let i=0;i<A.length;i++){
   const j=(i+1)%A.length,a=xyz(A[i],y),b=xyz(B[i],Y),c=xyz(B[j],Y),d=xyz(A[j],y);
   tri(a,b,c,col,buf);tri(a,c,d,col,buf)
  }
 }
 const well=basis(.742,.591);
 function rounded(t){
  const ring=[];
  for(let i=0;i<4;i++)for(let j=0;j<=7;j++){
   const angle=(i+j/7)*Math.PI/2,r=1.68-t;
   ring.push(well((i===0||i===3?4.06:-4.06)+r*Math.cos(angle),(i<2?3.68:-3.68)+r*Math.sin(angle)))
  }
  return ring
 }
 const outside=rect(.046,.954,.104,.865),hole=rounded(.63);
 face(outside,hole,roof,0x79736c);face(outside,hole,15.051,0x999992,false);
 skin(outside,outside,15.051,roof,0x95948e);skin(hole,hole,roof,15.051,lead);
 // Keep the dark channel between the smooth cast lip and the mottled paver band.
 const outer=rect(.055,.945,.126,.850),inner=rect(.116,.884,.222,.775);
 const tile=rect(.065,.935,.143,.837),edge=rect(.113,.887,.218,.780);
 face(outer,inner,15.705,0x454744);skin(outer,outer,roof,15.705,0x696963);skin(inner,inner,15.705,roof,0x97968a);
 face(outer,inner,roof+.003,0x66645d,false);
 const palette=[0xc1bdb4,0xc9c5ba,0xcccac0,0xd1cec4,0xb4b0a6,0xd4d1c8,0xa6a59e];
 for(let s=0;s<4;s++){
  const next=(s+1)%4,n=s%2?27:51;
  const curve=(t,q)=>line(line(tile[s],tile[next],t),line(edge[s],edge[next],t),q);
  for(let i=0;i<n;i++){
   bar(line(outer[s],outer[next],(i+.5)/n),curve((i+.5)/n,.08),.074,15.705,.056,ivory);
   for(let j=0;j<3;j++){
    const l=(i+.008)/n,r=(i+.992)/n,b=(j+.009)/3,d=(j+.991)/3;
    const a=[curve(l,b),curve(r,b),curve(r,d),curve(l,d)];
    const tone=Math.floor(Math.abs(Math.sin((s*17+i)*147.91+j*51.2)*941.24)%1*palette.length);
    face(a,[],15.745,palette[tone]);skin(a,a,15.705,15.745,0x86857d)
   }
  }
 }
 // White cast coping, bevelled on both arrises. Blue glass on its inner face
 // and at the sealed bottom, with two darker transoms and recessed joints.
 const outerR=rounded(0),innerR=rounded(.706),lip=rounded(.757);
 skin(outerR,outerR,roof,cap-.074,0xdadbd4);
 skin(outerR,rounded(.075),cap-.074,cap,white);
 face(rounded(.075),innerR,cap,0xf3f0e9);
 skin(innerR,lip,cap,cap-.062,white);skin(lip,lip,cap-.062,cap-.28,0xc3c5c2);
 skin(lip,lip,cap-.28,voidBottom,0x304754,glaze);
 face(lip,[],voidBottom,0x1f3641,true,glaze);face(hole,[],15.051,0x979791,false);
 for(const y of [15.118,15.609,16.095]){
  const rim=rounded(.816);
  face(lip,rim,y+.064,0x40505a);skin(rim,rim,y+.064,y,0x16262e);face(lip,rim,y,0x21323c,false)
 }
 for(let k=0;k<4;k++){
  const a=lip[8*k+7],b=lip[(k*8+8)%32],n=k%2?5:6;
  for(let j=0;j<=n;j++){
   const p=line(a,b,j/n);
   bar(p,line(p,j===n?a:b,.008),.079,15.07,1.097,0x1b2d36)
  }
 }
 for(const s of [-1,1])bar(well(-4.96,s*1.58),well(4.96,s*1.58),.082,voidBottom,.064,0x16252b);
 for(let j=-2;j<=2;j++)bar(well(j*1.6,-4.59),well(j*1.6,4.59),.076,voidBottom,.059,0x1b3038);
 // Western rack. Three files of low silver boxes with dark top grilles,
 // warmer centre panels, supports on a common white curb and a service aisle.
 const rack=basis(.286,.480),slab=roof+.39;
 box(rack,0,0,8.84,19.22,roof,.39,ivory);
 box(rack,0,0,8.67,19.05,slab,.028,lead);
 for(let i=-1;i<=1;i++)for(let j=-3;j<=3;j++){
  const u=2.88*i,v=2.68*j,y=slab+.145;
  const worn=(i===0&&j===-1||i===1&&(j===-1||j===0)||i===-1&&j===-2);
  for(const s of [-1,1])box(rack,u+s*.836,v,.16,2.22,slab,.145,steel);
  box(rack,u,v,2.38,2.22,y,.878,worn?0x938780:metal);
  box(rack,u,v,2.49,2.32,y+.878,.089,worn?0x907367:steel);
  box(rack,u,v,2.24,2.09,y+.967,.017,worn?0x684c41:0x48545a);
  for(let b=-4;b<=4;b++)box(rack,u,v+b*.223,2.245,.108,y+.984,.034,worn?0x9b7664:metal);
  for(const s of [-1,1])box(rack,u,v+1.12*s,2.20,.026,y+.097,.167,steel)
 }
 const plinth=(g,i,j,w,d,h,c)=>{
  box(g,i,j,w+.154,d+.153,roof,.16,0xb2b3ae);box(g,i,j,w,d,roof+.16,h,c);
  box(g,i,j,w+.12,d+.093,roof+.16+h,.098,steel)
 };
 function exhaust(g,i,j){
  plinth(g,i,j,2.03,3.55,1.63,ivory);
  const a=g(i,j+1.66),b=g(i,j+3.29),y=roof+.87;
  pipe(a,b,.801,y,y,0x83938f);
  for(const t of [1.92,2.58,3.22])pipe(g(i,j+t),g(i,j+t+.092),.855,y,y,al);
  pipe(b,g(i,j+3.337),.715,y,y,0x623831);
  pipe(g(i,j+3.337),g(i,j+3.356),.591,y,y,0x23272a);
  box(g,i,j+2.21,1.77,.364,roof,.322,lead)
 }
 exhaust(rack,-9.12,-.95);
 plinth(rack,-7.77,-5.2,4.77,2.37,1.76,ivory);
 plinth(rack,-6.469,-11.77,2.69,1.98,2.14,white);
 for(let i=0;i<3;i++){
  for(let j=0;j<2;j++)plinth(rack,-4.29+i*1.48,-12.57+j*1.29,1.17,.962,.97,metal);
  plinth(rack,-7.17+.918*i,-1.11,.723,2.41,1.08,steel);
  const x=-7.12+i*.693;
  pipe(rack(x,.054),rack(x,6.74),.154,roof+.417,roof+.417,al);
  pipe(rack(x,.054),rack(x,.054),.154,roof+.36,roof+1.13,al);
  for(const z of [.72,3.41,6.4])box(rack,x,z,.457,.158,roof,.334,steel)
 }
 for(const [x,z,r,ht,col]of [[-5.23,6.74,.48,1.63,0x6b96a9],[-5.23,8.14,.315,1.038,al],[-5.19,8.96,.271,.867,ivory]]){
  const p=rack(x,z);pipe(p,p,r,roof,roof+ht,col);pipe(p,p,r+.038,roof+ht,roof+ht+.089,al)
 }
 // Eastern tank and parapet duct. Photo proportions only, no assumed use.
 const east=basis(.676,.339);
 exhaust(basis(.865,.624),0,0);
 const at=east(-1.91,3.36);
 pipe(at,at,1.128,roof,roof+.223,lead);pipe(at,at,1.027,roof+.223,roof+2.64,al);
 for(const dy of [.34,1.16,1.94,2.57])pipe(at,at,1.058,roof+dy,roof+dy+.084,0xd9d9d1);
 pipe(at,at,.327,roof+2.64,roof+2.733,steel);
 plinth(east,-2.21,-.718,2.33,3.71,1.42,ivory);
 plinth(east,-10.5,-1.53,2.87,2.64,2.27,white);
 for(let i=0;i<3;i++){
  const a=east(-.269+i*.57,-1.591),b=east(-.269+i*.57,4.12);
  plinth(east,-.269+i*.57,-2.175,.392,1.27,1.09,steel);
  pipe(a,b,.149,roof+.273,roof+.273,metal);
  for(const p of [a,b])pipe(p,p,.149,roof,roof+.359,steel)
 }
 // Narrow, dark service channel. Silver pipe along the N and E walls.
 function run(points,w,h,col){
  for(let i=1;i<points.length;i++){
   const a=pt(...points[i-1]),b=pt(...points[i]);
   bar(a,b,w,roof,h,col)
  }
 }
 run([[.341,.653],[.543,.653],[.543,.328]],.484,.144,0x3b3938);
 run([[.341,.653],[.543,.653],[.543,.328]],.296,.178,0x575456);
 run([[.128,.57],[.128,.258],[.177,.258]],.157,.231,al);
 run([[.393,.236],[.845,.236],[.845,.721]],.167,.246,ivory);
 for(let i=0;i<7;i++)run([[.581+i*.042,.239],[.581+i*.042,.284]],.122,.192,al);
 for(let j=0;j<5;j++)run([[.117,.387+.065*j],[.151,.387+.065*j]],.117,.166,steel);
 box(basis(.474,.653),0,0,.773,1.081,roof,.368,white);
 plinth(basis(.412,.229),0,0,12.12,1.05,.963,ivory);
 plinth(basis(.692,.233),0,0,17.43,.972,.873,ivory);

 for(const [bucket,name,r] of [[surf,'灰顶检修带、圆角压顶',.824],[glaze,'内凹深蓝玻璃',.158]]){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(bucket.p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(bucket.c,3));g.computeVertexNormals();
  add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:r,metalness:r<.2?.218:.021})),name)
 }
 for(const [batch,geo,label] of [[boxes,new T.BoxGeometry(),'设备列、检修管槽和窗梃'],[pipes,new T.CylinderGeometry(1,1,1,18),'银罐与风管']]){
  const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.535,metalness:.214}),batch.length);
  batch.forEach(([matrix,c],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.setHex(c))});
  add(mesh,label)
 }
 const world=(u,v)=>{const [a,b]=pt(u,v);return [a+cx,b+cz]};
 root.userData.roof45={field:roof,lip:cap,base:voidBottom,well:world(.742,.591),rack:world(.286,.480),units:[3,7]}
}
