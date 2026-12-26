import {stoneDockLevel45,drawStoneDock45} from './stoneDock45.mjs';
import {finishLibraryBase45} from './libraryBase45.mjs';
// Geometric treads and sloped landings. The render mesh and walking queries share the same faces.
import {finishLibraryGround45,eastSquares45} from './libraryGround45.mjs';
import {westWalkLevel45,drawWestWalk45} from './academicWalk45.mjs';
export function stepSurface(S){
 const data=S.terrain22;if(!data||!S.grade22)return ()=>0;
 const rows=data.bands,grid=new Map(),hash=(x,z)=>Math.floor(x/6)*2048+Math.floor(z/6);
 for(const rec of rows){
  const [x,z,m,n]=rec.bb;
  for(let i=Math.floor(x/6);i<=Math.floor(m/6);i++)for(let j=Math.floor(z/6);j<=Math.floor(n/6);j++){
   const key=i*2048+j;let bin=grid.get(key);if(!bin)grid.set(key,bin=[]);bin.push(rec)
  }
 }
 return ([x,z])=>{
  const dock=stoneDockLevel45(S,x,z);if(dock)return dock;
  const dry=westWalkLevel45(S,x,z);if(dry)return dry;
  const bin=grid.get(hash(x,z));if(!bin)return 0;
  let y=-Infinity;
  for(const t of bin){
   const [u,v,a,b]=t.bb;
   if(x<u-1e-6||z<v-1e-6||x>a+1e-6||z>b+1e-6)continue;
   const [p,q,h]=t.plane;
   y=Math.max(y,p*x+q*z+h)
  }
  return y===-Infinity?0:Math.max(0,y-S.grade22.at(x,z));
 }
}
export function addTerrainSteps(T,scene,S){
 const data=S.terrain22;if(!data)return;
 const root=new T.Group();root.name='V22 / 公共庭院高差与花台';scene.add(root);
 const col=new T.Color(),v=[],c=[],temp=new T.Object3D(),metal=[],glass=[],trim=[];
 function tri(a,b,d,tint,tone=1){col.setHex(tint).multiplyScalar(tone);for(const p of [a,b,d]){v.push(...p);c.push(col.r,col.g,col.b)}}
 function face(a,b,d,e,tint,m=1){tri(a,b,d,tint,m);tri(a,d,e,tint,m)}
 function span(w,e,n,s,top,lo,surface,fascia){
  const pt=(x,z)=>[x,top(x,z),z];
  const p=[pt(w,n),pt(w,s),pt(e,s),pt(e,n)],t=p.map(([x,y,z])=>[x,lo,z]);
  face(...p,surface);face(t[3],t[2],t[1],t[0],fascia,.64);
  for(let j=0;j<4;j++){
   const l=(j+1)&3;
   face(p[l],p[j],t[j],t[l],fascia,.94);
  }
 }
 function put(bin,x,y,z,w,h,d,yaw,tint){
  temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(0,yaw,0);temp.updateMatrix();
  bin.push([temp.matrix.clone(),tint])
 }
 function beam(a,b,diam,offset,color){
  const A=new T.Vector3(a[0],a[2]+offset,a[1]),B=new T.Vector3(b[0],b[2]+offset,b[1]),len=A.distanceTo(B);
  if(len<.0001)return;
  temp.position.lerpVectors(A,B,.5);
  temp.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());
  temp.scale.set(diam*.5,len+.033,diam*.5);temp.updateMatrix();metal.push([temp.matrix.clone(),color])
 }
 for(let i=0;i<data.bands.length;i++){
  const seg=data.bands[i],[w,n,e,s]=seg.bb,[a,b,y]=seg.plane,fn=(x,z)=>x*a+z*b+y;
  if(seg.library45){finishLibraryGround45(seg,span,face);continue}
  const brick=seg.area==='3',tint=brick?[0xbcb2a2,0xcbbdad,0xc1b8aa][i%3]:[0xc1c5c5,0xc4c3bd,0xcdcec8][i%3];
  span(w,e,n,s,fn,seg.lo,tint,brick?0x955940:0x9a948f);
  if(seg.kind==='tread'){
   for(const z of [n+.054,s-.054])put(trim,(w+e)/2,y+.0015,z,e-w-.032,.003,.024,0,0x979892);
   const count=Math.max(1,Math.round((e-w)/1.02));
   for(let j=1;j<count;j++)put(trim,w+j*(e-w)/count,y+.001,(s+n)*.5,.012,.002,s-n-.008,0,0xaaa69f);
  }else if(seg.kind==='ramp'){
   for(let q=w+.68;q<e-.014;q+=.68){
    put(trim,q,fn(q,n)+.003,(n+s)/2,.021,.005,s-n-.06,0,0x999892)
   }
  }else{
   for(let q=n+1.54;q<s-.014;q+=1.54)put(trim,(w+e)/2,y+.002,q,e-w-.045,.004,.018,0,0xa4a39e);
   for(let q=w+1.54;q<e-.014;q+=1.54)put(trim,q,y+.001,(s+n)*.5,.018,.002,s-n-.03,0,0xaba89e)
  }
 }
 drawWestWalk45(S,face);
 if(data.library45){eastSquares45(S.grade22,face);finishLibraryBase45(S,face,put,trim)}
 for(const box of data.gardens){
  const [w,n,e,s]=box.bb,h=box.y+box.ht;
  span(w,e,n,s,()=>h-.07,box.y-.064,0x645542,box.area==='2'?0x915339:0xb6704d);
  for(const z of [n+.045,s-.045])put(trim,(w+e)*.5,h-.029,z,e-w,.062,.098,0,0xc5bcb0);
  for(const x of [w+.05,e-.05]){
   put(trim,x,h-.029,(n+s)*.5,.105,.062,s-n-.181,0,0xc5bcb0);
   if(box.area==='3')for(let y=box.y+.32;y<h-.12;y+=.285){
    put(trim,x+(x>w+.2?.052:-.052),y,(n+s)*.5,.012,.012,s-n-.01,0,0x904e36)
   }
  }
 }
 for(const rail of data.rails){
  const pts=rail.p,glazed=rail.mode==='glass',h=glazed?1.08:rail.mode==='stair45'?1.12:.965;
  let post=null;
  for(let j=0;j<pts.length-1;j++){
   const a=pts[j],b=pts[j+1],dx=b[0]-a[0],dz=b[1]-a[1],dist=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(dist/1.46));
   beam(a,b,.063,h,0xbabfc0);beam(a,b,glazed?.031:.033,glazed?.156:.514,0x929da0);
   const sub=t=>[a[0]+t*dx,a[1]+t*dz,a[2]+t*(b[2]-a[2])];
   for(let i=0;i<=n;i++){
    const p=sub(i/n);
    if(!post||Math.hypot(post[0]-p[0],post[1]-p[1])>.31){
     beam([p[0],p[1],p[2]-.102],[p[0],p[1],p[2]+h],.052,0,0xb2b9b9);
     put(trim,p[0],p[2]+.01,p[1],.113,.044,.119,0,0x788385);post=p
    }
    if(i<n&&glazed&&dist/n>.1){
     const q=sub((i+.5)/n);
     put(glass,q[0],q[2]+.58,q[1],.019,.812,dist/n-.068,Math.atan2(dx,dz),0xb3cece)
    }
   }
  }
 }
 drawStoneDock45(S,face);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 g.setAttribute('nominalY',new T.BufferAttribute(new Float32Array(v.length/3),1));g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.88,metalness:0}));m.userData.absolute22=true;m.name='V22 / stone terrace and ramp';root.add(m);
 function batch(name,list,geo,mat){
  const m=new T.InstancedMesh(geo,mat,list.length);
  list.forEach(([entry,tint],i)=>{m.setMatrixAt(i,entry);m.setColorAt(i,col.setHex(tint))});
  m.computeBoundingSphere();m.userData.absolute22=true;m.name='Lake18 / extension '+name;root.add(m);return m
 }
 batch('aluminium',metal,new T.CylinderGeometry(1,1,1,8),new T.MeshStandardMaterial({roughness:.38,metalness:.47}));
 batch('treads',trim,new T.BoxGeometry(),new T.MeshLambertMaterial());
 const panels=batch('low iron',glass,new T.BoxGeometry(),new T.MeshStandardMaterial({color:0xaacdd2,roughness:.18,metalness:.21,transparent:true,opacity:.49,side:T.FrontSide,depthWrite:false}));
 panels.renderOrder=3;
 return root
}

