// Count and profile from pool views _003, _005 and the paired basins in sports _018.
// Offsets in the existing sport24 frame are estimates, not surveyed coordinates.
const LONG=[-22.95,-7.58,7.58,22.95],SHORT=[-10.67,10.67];
const stations=length=>length>35?LONG:SHORT;
const half=.256, radius=.0235,peak=.837;
export function poolRailHit45(offset,along,length,y,r){
 if(offset>.637+radius+r||offset<-.23-r||y>peak+radius)return false;
 // Conservative lateral envelope of the bent tubular grips, leaving the walking
 // strip between adjacent ladders unobstructed. The pool water remains closed.
 return stations(length).some(z=>Math.abs(Math.abs(along-z)-half)<r+radius)
}
export function addPoolLadders45(T,group,pools){
 const V=(x,y)=>new T.Vector3(x,y,0);
 const path=new T.CurvePath();
 let p=V(-.004,-1.096);
 const line=(x,y)=>{const q=V(x,y);path.add(new T.LineCurve3(p,q));p=q};
 const bend=(a,b,c,d,x,y)=>{const q=V(x,y);path.add(new T.CubicBezierCurve3(p,V(a,b),V(c,d),q));p=q};
 line(-.094,-1.096);bend(-.166,-1.096,-.198,-1.064,-.198,-.99);
 line(-.198,.237);bend(-.198,.303,-.183,.343,-.136,.39);
 line(.278,.781);bend(.413,.909,.637,.803,.637,.641);
 bend(.637,.575,.603,.531,.566,.492);line(.294,.24);
 bend(.264,.212,.247,.19,.247,.152);line(.247,.08);
 const tube=new T.TubeGeometry(path,72,radius,12,false);
 // Keep a continuous highlight over the bends even in the low-cost renderer.
 const steel=new T.MeshStandardMaterial({color:0xc9d3d9,metalness:.39,roughness:.19});
 steel.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 rr45 = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
    float band45=smoothstep(-.09,.18,rr45.y);
    vec3 bounce45=mix(vec3(.085,.065,.076),vec3(.115,.168,.238),band45);
    bounce45+=vec3(.245)*exp(-abs(rr45.y-.108)*22.);
    outgoingLight+=bounce45*clamp(dot(outgoingLight,vec3(.61,.97,.42)),.025,1.);
    #include <opaque_fragment>
  `)
 };
 const unpainted=new T.MeshStandardMaterial({color:0x8c9ea7,roughness:.39,metalness:.34});
 const tread=new T.MeshStandardMaterial({color:0x304551,roughness:.63});
 const sets=[],rungs=[],pads=[],plugs=[],feet=[];
 for(const [x,z,w,length] of pools)for(const side of [-1,1])for(const dz of stations(length)){
  const station=z+dz;
  const pt=(d,y,t=0)=>[x+side*(w*.5+d),y,station+t,side<0?Math.PI:0];
  for(const sign of [-1,1]){
   sets.push(pt(0,0,half*sign));
   pads.push(pt(.247,.085,half*sign));
   plugs.push(pt(-.013,-1.096,half*sign))
  }
  for(let j=0;j<3;j++){
   rungs.push(pt(-.198,-.256-.284*j));
   feet.push(pt(-.198,-.235-.284*j))
  }
 }
 function draw(name,g,m,rows,roll=0){
  const a=new T.InstancedMesh(g,m,rows.length),q=new T.Object3D();
  rows.forEach(([x,y,z,yaw],i)=>{q.position.set(x,y,z);q.rotation.set(0,yaw,roll,'YXZ');q.updateMatrix();a.setMatrixAt(i,q.matrix)});
  a.name='泳池 / '+name;a.receiveShadow=true;a.computeBoundingSphere();group.add(a)
 }
 draw('双弯管扶手',tube,steel,sets);
 draw('池岸管座',new T.CylinderGeometry(.048,.059,.016,14),steel,pads);
 draw('下端墙托',new T.CylinderGeometry(.037,.044,.027,12),tread,plugs,Math.PI/2);
 draw('三级踏板',new T.BoxGeometry(.121,.036,.481),unpainted,rungs);
 draw('踏面防滑条',new T.BoxGeometry(.082,.008,.444),tread,feet);
 group.userData.poolLadders45={pairs:sets.length/2,steps:rungs.length,estimated:true,waterAccess:false};
}
