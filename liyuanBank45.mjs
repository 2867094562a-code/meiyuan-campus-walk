// The access path runs along the south of the N13 pond. Both the low
// stainless guard and the trees are independent of the campus-wide inventory.
export const willow45=[[238.35,-11.2,.98,.25],[254.65,-33.12,1.12,1.82],[270.8,-28.66,.91,3.11],[276.16,-7.61,.97,2.37]];
export const rail45=[[240.32,-2.93],[242.98,-1.08],[250,-.08],[261,.42],[266.04,-.94],[271.09,-4.46]];

export function liyuanBankBlocks45(x,z,y,H,r){
 if(y+H<-.07||x<236||x>279||z< -35||z>2)return false;
 for(const [u,v,s] of willow45){
  if(y<2.78*s&&Math.hypot(u-x,v-z)<r+.211*s)return true;
 }
 if(y>1.08)return false;
 for(let k=1;k<rail45.length;k++){
  const [u,v]=rail45[k-1],dx=rail45[k][0]-u,dz=rail45[k][1]-v;
  const t=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)));
  if(Math.hypot(x-u-t*dx,z-v-t*dz)<r+.061)return true;
 }
 return false;
}

export function buildLiyuanBank45(T,root,H,Y,outline){
 let seed=548183;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const C=new T.Color(),tmp=new T.Object3D(),yAxis=new T.Vector3(0,1,0),D=new T.Vector3();
 const add=(name,mesh)=>{
  mesh.userData.absolute22=true;mesh.name='N13 / '+name;
  mesh.computeBoundingSphere?.();root.add(mesh);return mesh
 };
 function batch(name,geo,mat,items){
  const m=new T.InstancedMesh(geo,mat,items.length);
  items.forEach(([matrix,col],i)=>{m.setMatrixAt(i,matrix);if(col)m.setColorAt(i,C.setHex(col))});
  return add(name,m)
 }
 function branch(items,a,b,r,c){
  D.fromArray(b).sub(new T.Vector3(...a));
  tmp.position.fromArray(a).addScaledVector(D,.5);
  tmp.scale.set(r,D.length()+.007,r);tmp.quaternion.setFromUnitVectors(yAxis,D.normalize());
  tmp.updateMatrix();items.push([tmp.matrix.clone(),c]);
 }
 // Paired stainless verticals and three lower rails, as visible in
 // 荔园食堂及附近 (2). Ground heights come from the same grade as the walk.
 const steel=[];
 let bays=0;
 for(let i=1;i<rail45.length;i++){
  const [x,z]=rail45[i-1],[X,Z]=rail45[i],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),n=Math.ceil(L/2.16);
  function P(t,h){
   const a=x+dx*t,b=z+dz*t;
   return [a,H.at(a,b)+h,b]
  }
  for(let j=0;j<n;j++){
   const t=j/n,u=(j+1)/n;
   for(const h of [.214,.475,.74,1.022])
    branch(steel,P(t,h),P(u,h),h>1?.048:.016,h>1?0xe8ebe9:0xc0c9ca);
   for(const side of [-.041,.041]){
    const k=t+side/L;
    branch(steel,P(k,-.064),P(k,1.046),.019,0xbac3c5);
    branch(steel,P(k-.014/L,1.022),P(k+.014/L,1.022),.055,0x9da8a7);
   }
   branch(steel,P(t,-.021),P(t,.109),.085,0x949d9c);bays++;
  }
  if(i===rail45.length-1)branch(steel,P(1,-.05),P(1,1.04),.04,0xd4dada);
 }
 batch('南岸不锈钢横栏',new T.CylinderGeometry(1,1,1,10),new T.MeshStandardMaterial({roughness:.35,metalness:.28}),steel);
 // A forked stem carries arching willow branches. Drooping shoots follow
 // bending splines, with thin paired leaves growing along each stem.
 const col=[],pts=[],bark=[];
 const tri=(a,b,c,tink)=>{
  C.setHex(tink);
  for(const v of [a,b,c]){pts.push(...v);col.push(C.r,C.g,C.b)}
 };
 const leafTones=[0x5a7334,0x7b9147,0x87994d,0x637d39,0x7d954d,0x5f7d45,0x6d853f];
 const point=(a,d,h)=>[Math.cos(a)*d,h,Math.sin(a)*d];
 const blend=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
 branch(bark,[0,-.13,0],[.025,1.41,.024],.177,0x605041);
 branch(bark,[.025,1.41,.024],[0,2.48,0],.147,0x66513d);
 for(let j=0;j<12;j++){
  const a=j*2.4+.25*rand(),r=1.74+rand()*.96,height=4.6+rand()*1.8+j*.06;
  const p=point(a,.66,3.76),q=point(a+.17,r*.68,height),top=point(a+.23,r,height+.38);
  branch(bark,[0,2.36,0],p,.077,0x664f36);branch(bark,p,q,.056,0x5b482e);
  branch(bark,q,top,.034,0x695839);
  for(let k=0;k<9;k++){
   const f=(k+.25)/9;
   let start=blend(q,top,f),angle=a+(rand()-.5)*.8;
   const head=point(angle,r*(.62+.55*f),height+Math.sin(f*3.14)*.65+.29*rand());
   branch(bark,start,head,.012,0x726834);
   for(let l=0;l<3;l++){
    const reach=.37+.42*rand(),drop=Math.min(head[1]-.44,1.6+f*2.41+1.31*rand()),phi=angle+rand()-.5;
    const shoot=t=>{
     const off=reach*(1-Math.exp(-t*5))+.068*Math.sin(t*4.5+phi);
     return [head[0]+Math.cos(phi)*off,head[1]-t*drop,head[2]+Math.sin(phi)*off+.12*t*t]
    };
    const dx=.028*Math.cos(phi+1.55),dz=.028*Math.sin(phi+1.55);
    let v=shoot(0);
    for(let m=1;m<=7;m++){
     const w=shoot(m/7),a=[v[0]+dx,v[1],v[2]+dz],b=[w[0]+dx,w[1],w[2]+dz];
     const tint=leafTones[Math.floor(rand()*leafTones.length)];
     tri(v,w,a,tint);tri(w,b,a,tint);
     for(let side of [-1,1]){
      const e=blend(v,w,rand()*.54),length=.22+.25*rand();
      tri(e,[e[0]+dx*side*3,e[1]-.055,e[2]+dz*side*3],[e[0]+dx*side*4.4,e[1]-length,e[2]+dz*side*4.4],tint);
     }
     v=w;
    }
   }
  }
 }
 function foliage(name,seeds){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  g.computeVertexNormals();
  const m=batch(name,g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),seeds);
  pts.length=0;col.length=0;return m
 }
 const willowPos=[],stems=[];
 for(const [x,z,s,a]of willow45){
  tmp.position.set(x,H.at(x,z),z);tmp.scale.setScalar(s);tmp.rotation.set(0,a,0);tmp.updateMatrix();
  willowPos.push([tmp.matrix.clone()]);
  for(const [m,c]of bark)stems.push([tmp.matrix.clone().multiply(m),c]);
 }
 const leaves=foliage('垂柳叶簇',willowPos);
 batch('垂柳树干',new T.CylinderGeometry(.74,1,1,7),new T.MeshLambertMaterial(),stems);
 const reeds=[];
 for(let i=0;i<28;i++){
  const f=i*2.4,d=.36*rand(),len=.49+.61*rand(),lean=.15+rand()*.45;
  const a=point(f,d,0),b=point(f,d+lean*.41,len*.67),c=point(f,d+lean,len),w=.024+.043*rand();
  const shade=[0x88955b,0x6e7a3a,0x928045,0x536937][i%4],tip=[b[0]-Math.sin(f)*w,b[1],b[2]+Math.cos(f)*w];
  tri(a,b,tip,shade);tri(b,c,tip,shade);
 }
 for(const [j,[x,z]]of outline.entries()){
  if(![0,1,2,3,4,5,11,13].includes(j))continue;
  const [u,v]=outline[(j+1)%outline.length],L=Math.hypot(u-x,v-z);
  for(let k=0;k<L;k+=.36+.21*rand()){
   if(j===13?(k<3.9||k>12.8):Math.sin(k*.84+j)<-.32)continue;
   const d=j===13?.82+rand()*.29:.86+rand()*.44,t=k/L,px=x+(u-x)*t+(z-v)*d/L,pz=z+(v-z)*t+(u-x)*d/L;
   tmp.position.set(px,Y+.025,pz);tmp.scale.setScalar(.78+.68*rand());tmp.rotation.set(0,rand()*6.28,0);tmp.updateMatrix();
   reeds.push([tmp.matrix.clone()]);
  }
 }
 foliage('菖蒲岸带',reeds);
 return {bays,willows:willowPos.length,reedClumps:reeds.length,willowTriangles:leaves.geometry.attributes.position.count/3};
}
