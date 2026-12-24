// Original local portrait rig. Dynamic figure, independent of all floor/collision receivers.
export function portraitRig(T,scene,headOnly=false){
 const group=new T.Group();group.name='虚拟相机 · 站姿玩家';group.userData.noCollision=true;scene.add(group);
 const map=new Map(),mat=(c)=>{if(!map.has(c))map.set(c,new T.MeshStandardMaterial({color:c,metalness:.016,roughness:.8,side:T.DoubleSide}));return map.get(c)};
 const V=(...a)=>new T.Vector3(...a),hair=0x2e2826,skin=0xe3aa87,shadow=0xb06a50,mint=0x2e7569,rib=0x215950,cream=0xe3e7d8,navy=0x343c4b,ink=0x202632;
 const put=(parent,geo,c,x,y,z)=>{const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);parent.add(m);return m};
 function ball(parent,c,x,y,z,w,h,d){const m=put(parent,new T.SphereGeometry(1,14,10),c,x,y,z);m.scale.set(w,h,d);return m}
 function limb(parent,c,p,q,r,s=r){
  const a=V(...p),b=V(...q),mid=a.clone().lerp(b,.5),o=put(parent,new T.CylinderGeometry(s,r,a.distanceTo(b),10),c,...mid.toArray());
  o.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());return o
 }
 function skinShape(parent,c,rows){
  const a=[],tri=[],n=22;
  for(let j=0;j<rows.length;j++){
   const [y,w,d,z=0,m=1]=rows[j],pow=x=>Math.sign(x)*Math.pow(Math.abs(x),m);
   for(let i=0;i<n;i++){
    const k=i*Math.PI*2/n,p=j*n+i,q=j*n+(i+1)%n;
    a.push(w*pow(Math.cos(k)),y,z+d*pow(Math.sin(k)));
    if(j)tri.push(p-n,p,q,q,q-n,p-n);
    if(i>=2){if(j===0)tri.push(0,i-1,i);if(j===rows.length-1)tri.push(j*n,p,p-1)}
   }
  }
  const geo=new T.BufferGeometry();geo.setIndex(tri);geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.computeVertexNormals();return put(parent,geo,c,0,0,0)
 }
 function makeFace(){
 const head=new T.Group();head.position.set(0,1.57,-.017);head.rotation.z=-.051;group.add(head);
 skinShape(head,skin,[[-.132,.052,.062,-.06],[-.092,.096,.094,-.028,.89],[-.017,.119,.117,-.012,.81],[.055,.121,.123,-.002],[.122,.092,.09],[.151,.028,.055]]);
 for(const s of [-1,1]){
   ball(head,skin,.116*s,-.024,.007,.021,.037,.024);
   ball(head,ink,s*.044,.004,-.124,.0103,.013,.0072);
   ball(head,cream,s*.044-.002,.009,-.131,.0029,.0031,.0014);
   limb(head,hair,[s*.023,.034,-.129],[s*.066,.036,-.118],.0057,.0046);
   ball(head,hair,.098*s,.069,.019,.032,.069,.097)
 }
 ball(head,skin,0,-.026,-.128,.0147,.017,.018);
 for(let i=-5;i<5;i++){const edge=k=>[k*.007,-.07+k*k*.00039,-.126+Math.abs(k)*.0012];limb(head,shadow,edge(i),edge(i+1),.0038)}
 ball(head,hair,0,.104,.015,.133,.087,.143);ball(head,hair,0,.046,.077,.118,.097,.093);
 for(let i=0;i<6;i++){const tuft=ball(head,hair,-.093+.035*i,.102+.007*Math.sin(i),-.082-.026*Math.sin(i*.56),.043,.047,.059);tuft.rotation.z=-.54}
  return head
 }
 if(headOnly){
   const face=makeFace();face.position.set(0,0,0);face.scale.set(.913,.94,.901);
   group.name='同一人物 · 坐卧头部';return group
 }
 const towel=new T.Group();group.add(towel);towel.rotation.y=.196;
 for(const s of [-1,1]){
   const x=s*.115,leg=new T.Group();leg.position.x=x;towel.add(leg);leg.rotation.z=s*.029;
   leg.position.z=s*.038;
   skinShape(leg,navy,[[.083,.069,.071],[.174,.071,.08],[.419,.076,.083,-.014],[.467,.089,.091,-.02],[.8,.098,.114],[.922,.105,.108]]);
   ball(leg,ink,0,.074,-.03,.084,.066,.146);ball(leg,cream,0,.031,-.034,.087,.029,.155);
   for(let j=0;j<3;j++)limb(leg,cream,[-.041,.129-j*.004,-.051-j*.019],[.041,.129-j*.004,-.051-j*.019],.0038)
 }
 ball(towel,navy,0,.885,0,.183,.13,.116);
 skinShape(towel,mint,[[.864,.19,.138,0,.78],[.97,.195,.141],[1.139,.203,.131],[1.278,.235,.127],[1.371,.225,.109],[1.41,.106,.091]]);
 skinShape(towel,rib,[[.845,.186,.128,0,.76],[.889,.194,.14,0,.82]]);
 limb(towel,skin,[0,1.369,0],[0,1.527,0],.083,.071);
 skinShape(towel,cream,[[1.392,.112,.102],[1.429,.087,.082]]);
 limb(towel,rib,[0,.878,-.138],[0,1.368,-.123],.005);
 for(let s of [-1,1]){
   limb(towel,rib,[s*.171,1.352,-.058],[s*.144,1.169,-.095],.028);
   limb(towel,rib,[s*.144,1.169,-.095],[s*.18,1.043,-.054],.024)
 }
 const badge=put(towel,new T.BoxGeometry(.074,.052,.013),cream,.085,1.217,-.121);badge.rotation.y=-.26;
 ball(towel,navy,0,1.111,.137,.193,.267,.105);
 const hand=[[-.244,1.321,0],[-.299,1.077,-.015],[-.311,.876,-.049]];
 const raised=[[.239,1.332,0],[.401,1.174,-.058],[.471,1.393,-.155]];
 for(const [a,b,h]of [hand,raised]){
  ball(towel,mint,...a,.085,.084,.095);limb(towel,mint,a,b,.089,.069);
  ball(towel,mint,...b,.069,.067,.07);limb(towel,mint,b,h,.071,.054);
  const side=a[0]>0?1:-1,p=h.map((k,i)=>k+(b[i]-k)*.11);
  limb(towel,rib,p,h,.057,.056);
  const dx=h[0]+side*.012,y=h[1]+side*.054,z=h[2]-.012;
  ball(towel,skin,dx,y,z,.044,.063,.032);
  if(side>0){
   for(const k of [-1.5,-.5,.5,1.5]){
    const start=[dx+.018*k,y+.026,z],end=[dx+.027*k+.017,y+.127-.019*Math.abs(k),z-.016];
    limb(towel,skin,start,end,.011,.009);ball(towel,skin,...end,.009,.01,.009)
   }
   limb(towel,skin,[dx-.028,y-.01,z-.009],[dx-.068,y+.045,z-.018],.016,.013)
  }
 }
 makeFace();
 group.visible=false;return {group}
}
