// Visible envelope only. The red fascia, glazing and planted forecourt follow public photographs.
// The door leaves and raised arms below are neutral walk-through scenery, without control logic.
export function addPavilions(T,scene,pads,S){
 const size=S.front23,root=new T.Group();root.name='门前公共景观 / 游戏外观';root.userData.fixedDatum=S.grade22.pads.X04;
 scene.add(root);
 const M=new T.Object3D(),boxGeo=new T.BoxGeometry(),post=new T.CylinderGeometry(1,1,1,9),rows=new Map();
 const finish={glass:new T.MeshStandardMaterial({metalness:.23,roughness:.164,envMapIntensity:1.08}),
  alloy:new T.MeshStandardMaterial({metalness:.38,roughness:.44}),
  stone:new T.MeshStandardMaterial({roughness:.89}),red:new T.MeshStandardMaterial({roughness:.52,metalness:.14}),
  soft:new T.MeshStandardMaterial({emissive:0xffdb9e,emissiveIntensity:.024,roughness:.43})};
 finish.soft.userData.lighting='street';
 finish.glass.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
   float glancing=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
   vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   vec3 tint=mix(vec3(.027,.053,.05),vec3(.19,.24,.31),smoothstep(-.14,.14,refl.y));
   outgoingLight=outgoingLight*.93+tint*(.41+.46*glancing)*clamp(irradiance.g*1.65,.025,1.);
   #include <opaque_fragment>`)};
 function place(group,geo,k,c,x,y,z,w,h,d,az=0,rz=0,rx=0){
  const key=k+geo.type+group.id;if(!rows.has(key))rows.set(key,[group,geo,finish[k],[]]);
  M.position.set(x,y,z);M.scale.set(w,h,d);M.rotation.set(rx,az,rz,'YZX');M.updateMatrix();
  rows.get(key)[3].push([M.matrix.clone(),new T.Color(c)])
 }
 const block=(...a)=>place(root,boxGeo,...a),bar=(...a)=>place(root,post,...a);
 const silver=0x848a86,frame=0x27343b,red=0xb44229;
 for(let i=0;i<pads.length;i++){
  const sg=i?1:-1;
  // Both exterior shells are built once in the registered architectural layer.
  // One generic, clearly open leaf and an inclined striped arm per game vignette.
  const A=S.front23.art[i];
  const bx=A.x,bz=A.z;
  block('red',0xb83c2b,bx,.524,bz,.397,1.09,.393);
  block('alloy',silver,bx,1.086,bz,.43,.068,.434);
  const angle=sg*1.327;
  for(let k=0;k<9;k++){
   const L=.385,xx=bx-sg*(k+.5)*L*Math.cos(angle),yy=.884+Math.abs(Math.sin(angle))*(k+.5)*L;
   block('alloy',k%2?0xd13d32:0xe8e6d5,xx,yy,bz,.386,.112,.084,0,-angle)
  }
  const gx=A.lx;
  for(const k of [-1,1])block('alloy',0x717d80,gx,.742,bz+k*.873,.107,1.495,.103);
  for(let j=0;j<9;j++)block('alloy',0x758183,gx,.699,bz+(j-4)*.183,.043,1.13,.037);
  for(const h of [.137,1.286])block('alloy',silver,gx,h,bz,.072,.073,1.773);
 }
 // A low decorative railing at either end of the planting strip may not obstruct the guide.
 for(const sign of [-1,1]){
  const center=size.x+sign*14.066,z=size.z+.01;
  block('stone',0x94816f,center,.236,z,7.47,.563,.378);
  for(let j=0;j<38;j++)block('alloy',frame,center+(j-18.5)*.193,1.073,z,.045,1.33,.097);
  for(const y of [.538,1.73])block('alloy',0x536065,center,y,z,7.43,.074,.115)
 }
 for(const [group,geo,mat,batch]of rows.values()){
  const mesh=new T.InstancedMesh(geo,mat,batch.length);mesh.name='External study / '+geo.type;
  batch.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});mesh.receiveShadow=true;group.add(mesh)
 }
 const stats={instances:[...rows.values()].reduce((s,u)=>s+u[3].length,0),groups:rows.size,registeredWings:2};
 root.userData.study=stats;
}
