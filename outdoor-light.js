// The terrain pass raises each instance at its own origin. A luminaire
// is rigid, so compensate the arm, bulb and point source back to the pole.
export function armElevation54(S,x,z,u,v){
 const G=S.grade22;
 if(!G||S.gates?.some(g=>Math.hypot(x-g.c[0],z-g.c[1])<88))return 0;
 return G.at(x,z)-G.at(u,v)
}
// Generic game positions. Shape reference: 新区夜景 010 / 湄园夜景 008.
export function addOutdoorLights(T,scene,S){
 const root=new T.Group();scene.add(root);root.name='Public lighting';
 const m=new T.Object3D(),bins=[[],[],[],[],[]];
 function put(i,x,y,z,w,h,d,angle=0,pitch=0){
  m.position.set(x,y,z);m.rotation.set(0,angle,pitch,'YXZ');m.scale.set(w,h,d);m.updateMatrix();bins[i].push(m.matrix.clone());
 }
 for(const [i,[x,z,a]] of S.gameLampLayout.entries()){
  put(0,x,3.33,z,.094,6.66,.094);put(1,x,.24,z,.168,.48,.168);put(1,x,.56,z,.127,.19,.127);
  for(const [b,y,k] of (i%3===0?[[a,6.6,1],[a+Math.PI,4.72,.62]]:[[a,6.6,1]])){
   const arm=(i,u,v,w,h,d)=>{
    const X=x+u*k*Math.cos(b),Z=z-u*k*Math.sin(b);
    put(i,X,y+v*k+armElevation54(S,x,z,X,Z),Z,w*k,h*k,d*k,b,.18)
   };
   arm(2,.61,.105,1.31,.091,.095);arm(2,1.45,.26,.78,.116,.287);arm(3,1.48,.194,.66,.032,.245);
  }
 }
 for(const {x,z} of S.plazaWells)put(4,x+.93,.465,z+.93,.092,.034,.092);
 bins.forEach((items,i)=>{
  const mat=new T.MeshStandardMaterial({color:[0x7c8484,0x535d60,0x97a1a4,0xe1e2da,0xd6bd93][i],roughness:.53,metalness:i>2?.02:.29});
  if(i>2){mat.userData.lighting=i===3?'street':'border';mat.emissive.set(i===3?0xffedcb:0xffaf57);mat.emissiveIntensity=.06}
  const geo=i===0?new T.CylinderGeometry(.54,1,1,10):i===1||i===4?new T.CylinderGeometry(1,1,1,12):new T.BoxGeometry();
  const batch=new T.InstancedMesh(geo,mat,items.length);items.forEach((v,j)=>batch.setMatrixAt(j,v));batch.name='Street / '+i;root.add(batch);
 });
}
