// Match the tree-lined sidewalk clear of both east stairs. Preserve the authored ID, tint and species.
const relocated={"643":[391.5275,56.9056],"850":[385.7648,55.0496],"862":[381.0393,65.9276],"891":[386.6538,67.723],"631":[391.1144,69.3265],"836":[395.8881,71.064]};
export function diskTree45(row,id){
 const p=relocated[id];return p?[...p,...row.slice(2)]:row
}

// Photos 匠心圆及旁边楼梯 (1) and 匠心圆及旁边阶梯 (1–2).
// Counts are visible minima. The surveyed road is slightly oblique in the court frame.
const stones=[
 [-6.36,1,.48],[-4.41,1,1.06],[-3.32,1,.43],[-2.6,1,.45],[2.74,1,.61],
 [-2.68,-1,.4],[2.71,-1,.54],[5.93,-1,.86]
];
export function installDiskRoad45(S){
 if(S.diskRoad45)return;
 const {center:[cx,cz],angle}=S.court22,a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 const seats=stones.map(([u,side,inset])=>{
  const v=-.421-.0128*u+side*(4.51+inset);
  return {role:'courtStone45',x:cx+c*u-s*v,z:cz+s*u+c*v,y:0,H:.386,radius:.17}
 });
 S.propBlocks.push(...seats);
 Object.defineProperty(S,'diskRoad45',{value:seats,configurable:true});
}
export function drawDiskRoad45(T,scene,S){
 const seats=S.diskRoad45;if(!seats?.length)return;
 const stone=new T.MeshStandardMaterial({color:0xbfc0b9,roughness:.87});
 const skirt=new T.MeshStandardMaterial({color:0xa39f97,roughness:.94});
 const spheres=new T.InstancedMesh(new T.SphereGeometry(.168,20,14),stone,seats.length);
 const plinths=new T.InstancedMesh(new T.CylinderGeometry(.127,.173,.067,20),skirt,seats.length);
 const matrix=new T.Matrix4(),tint=new T.Color();
 seats.forEach(({x,z},i)=>{
  const h=S.grade22.at(x,z);
  spheres.setMatrixAt(i,matrix.makeTranslation(x,h+.216,z));
  spheres.setColorAt(i,tint.setScalar(.94+.045*Math.sin(7*i)));
  plinths.setMatrixAt(i,matrix.makeTranslation(x,h+.019,z))
 });
 for(const [mesh,n] of [[spheres,'granite spheres'],[plinths,'tapered plinths']]){
  mesh.name='Court / '+n;mesh.castShadow=true;mesh.receiveShadow=true;
  mesh.userData.absolute22=true;mesh.computeBoundingSphere();scene.add(mesh)
 }
}
