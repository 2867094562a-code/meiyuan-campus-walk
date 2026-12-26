import {dormLanes45,arm45,hinge45,half45} from './dormLanes45.mjs';

// One set of instanced parts for the residence courts. The displays contain
// drawn indicators only. No video, image feed, ID data or camera is used.
export function buildDormReaders45(T,S,scene,base){
 const unit=dormLanes45(S);
 if(!unit)return null;
 unit.fit(base.support);
 const root=new T.Group(),obj=new T.Object3D(),box=new T.BoxGeometry();
 root.name='学生社区 / 双向通行闸';scene.add(root);
 const steel=new T.MeshStandardMaterial({roughness:.32,metalness:.33}),
  lit=new T.MeshBasicMaterial({toneMapped:false}),
  glass=new T.MeshStandardMaterial({color:0x8ec6d0,roughness:.13,metalness:.2,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide});
 const shell=new T.Shape(),d=.615,w=half45-.006,r=.079;
 shell.moveTo(-w,-d+r);shell.quadraticCurveTo(-w,-d,-w+r,-d);shell.lineTo(w-r,-d);
 shell.quadraticCurveTo(w,-d,w,-d+r);shell.lineTo(w,d-r);shell.quadraticCurveTo(w,d,w-r,d);
 shell.lineTo(-w+r,d);shell.quadraticCurveTo(-w,d,-w,d-r);shell.closePath();
 const barrel=new T.ExtrudeGeometry(shell,{depth:.87,bevelThickness:.01,bevelSize:.006,bevelSegments:3,curveSegments:6});
 barrel.rotateX(-Math.PI/2);
 const wing=new T.Shape();
 wing.moveTo(0,.158);wing.lineTo(arm45-.101,.216);
 wing.quadraticCurveTo(arm45-.078,.221,arm45-.072,.266);
 wing.lineTo(arm45-.004,.76);wing.quadraticCurveTo(arm45,.802,arm45-.021,.807);
 wing.lineTo(0,.879);wing.closePath();
 const pane=new T.ExtrudeGeometry(wing,{depth:.008,bevelEnabled:false,curveSegments:5});
 pane.translate(0,0,-.004);
 const parts=[],tubes=[],lamps=[],flaps=[],edges=[];
 function piece(list,mat,color){
  const i=list.length;list.push({mat,color});return i
 }
 function matrix(x,y,z,a=1,h=1,b=1,tilt=0,bank=0){
  obj.position.set(x,y,z);obj.rotation.set(tilt,0,bank);
  obj.scale.set(a,h,b);obj.updateMatrix();return obj.matrix.clone()
 }
 const ink=0x1a242b,edge=0x495663,silver=0xc5ccce;
 const moved=new Map();
 for(const b of unit.banks){
  for(const k of b.bodies){
   const [x,z]=k.xz;
   const m=new T.Matrix4().makeRotationY(-b.angle).setPosition(x,k.y,z);
   const add=(col,px,py,pz,W,H,D,rx=0,rz=0,out=parts)=>piece(out,matrix(px,py,pz,W,H,D,rx,rz).premultiply(m),col);
   piece(tubes,matrix(0,.063,0).premultiply(m),silver);
   add(0x45515a,0,.002,0,.186,.116,1.159);
   add(0x25333a,0,.951,0,.10,.048,1.24);
   add(0xa7b3bb,0,.975,0,.099,.009,1.127);
   for(const i of [-1,1]){
    for(const t of [-1,1]){
     add(edge,t*.106,.827,.39*i,.006,.018,.018);
     add(ink,t*.106,.633,.483*i,.006,.03,.028);
     add(0x535b5f,t*.099,.495,.522*i,.004,.817,.005);
     add(0x687177,t*.1,.53,0,.006,.743,.034)
    }
    add(ink,0,.934,.588*i,.106,.083,.076);
    add(0x26ff99,0,.933,.628*i,.081,.008,.004,0,0,lamps);
    add(0x929fa9,0,.992,.34*i,.086,.029,.143);
    add(edge,0,1.065,.33*i,.081,.165,.067,-.26*i);
    // Slightly tilted, double-sided reader on a short angular stand.
    const face=(a,h,t,W,H,D,col,list=parts)=>{
     const cos=Math.cos(.114),sin=Math.sin(.114);
     add(col,a,1.302+h*cos+t*sin,i*(.309+t*cos-h*sin),W,H,D,-.114*i,0,list)
    };
    face(0,0,0,.154,.327,.042,edge);
    face(0,.006,.024,.147,.309,.012,0x0a1119);
    face(0,.157,.028,.157,.012,.068,ink);
    face(0,.134,.032,.123,.007,.004,0xe1f4f9,lamps);
    face(0,.106,.033,.021,.02,.006,0x374859);
    face(0,.107,.037,.009,.009,.002,0x111e22);
    face(0,-.018,.031,.112,.193,.004,0x1c4062,lamps);
    face(0,-.084,.034,.11,.041,.003,0x2d6490,lamps);
    for(const t of [-1,1]){
     face(.032*t,.012,.035,.004,.061,.002,0xa5d3df,lamps);
     face(0,.012+t*.031,.035,.065,.004,.002,0xa5d3df,lamps)
    }
    face(0,.02,.036,.022,.023,.003,0xdaeff2,lamps);
    face(0,-.003,.036,.038,.013,.003,0xdaeff2,lamps);
    face(0,-.083,.037,.067,.005,.002,0xd8edf9,lamps);
    face(0,-.132,.033,.042,.007,.003,0x5aaea5,lamps);
   }
  }
  for(const l of b.lanes){
   const items=[];moved.set(l,items);
   for(const i of [-1,1]){
    const [X,Z]=b.point(l.u+i*hinge45,0);
    const hinge=new T.Matrix4().makeRotationY(-b.angle+(i===1?Math.PI:0)).setPosition(X,l.y,Z);
    const add=(list,local,col)=>items.push({i,list,idx:piece(list,hinge.clone().multiply(local),col),hinge,local});
    add(flaps,new T.Matrix4(),0xffffff);
    const line=(a,y,A,Y,w,col)=>{
     add(edges,matrix((a+A)/2,(y+Y)/2,0,Math.hypot(a-A,y-Y),w,.013,0,Math.atan2(Y-y,A-a)),col)
    };
    line(0,.141,0,.889,.031,ink);
    line(0,.879,.409,.808,.005,0x86a3ac);
    line(.416,.799,.358,.243,.005,0x92b8c1);
    line(.343,.219,0,.158,.005,0x86a3ac);
    for(const s of [-1,1])line(.233,.552,.178,.552+s*.05,.019,0xe0ebeb)
   }
  }
 }
 for(const [list,geom,material,name]of [[parts,box,steel,'深灰面板与支架'],[tubes,barrel,steel,'圆角钢箱'],[lamps,box,lit,'通行提示灯和屏面'],[flaps,pane,glass,'透明摆翼'],[edges,box,steel,'摆翼边线和方向标']]){
  const m=list.mesh=new T.InstancedMesh(geom,material,list.length);
  m.name='社区闸机 / '+name;m.userData.absolute22=true;m.receiveShadow=material===steel;
  for(const [j,k] of list.entries()){
   m.setMatrixAt(j,k.mat);
   if(material!==glass)m.setColorAt(j,new T.Color(k.color))
  }
  m.computeBoundingSphere();m.boundingSphere.radius+=1;
  if(list===edges||list===flaps)m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  root.add(m)
 }
 const a=new T.Matrix4(),mat=new T.Matrix4();
 function update(k){
  for(const t of moved.get(k)){
   mat.multiplyMatrices(t.hinge,a.makeRotationY(t.i*k.a)).multiply(t.local);
   t.list.mesh.setMatrixAt(t.idx,mat)
  }
  edges.mesh.instanceMatrix.needsUpdate=flaps.mesh.instanceMatrix.needsUpdate=true
 }
 return {root,lanes:unit.lanes,step:(actor,dt,others)=>unit.advance(actor,dt,others,update),
  dispose(){for(const m of root.children)m.dispose();root.removeFromParent();
   for(const resource of [box,barrel,pane,glass,lit,steel])resource.dispose()}}
}
