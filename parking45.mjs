// Aerial evidence z18 and DJI_0270 at 6 s. The pedestrian ribbon under the
// crossing is intentionally continuous. Cut the grey lot AFTER the walk.
const co=Math.cos(.601),si=Math.sin(.601);
const P=(s,t)=>[-41.38+co*s+si*t,112.65+si*s-co*t];
const polygon=points=>points.map(q=>P(...q));
export const parkingWalk=polygon([
 [-21,-3.96],[-11.2,-4.28],[1.04,-4.58],[15.28,-4.45],[15.28,-2.04],
 [1.06,-2.18],[-11.10,-1.89],[-21,-1.57]
]);
export const parkingLot=polygon([
 [-20.72,3.66],[-20.72,17.9],[-19.65,18.94],[-11.65,18.94],
 [-11.65,14.82],[-9.40,14.82],[-9.4,18.94],[16.57,18.94],
 [17.44,17.95],[17.44,4.63],[16.28,2.38],[3.65,2.38],
 [2.38,1.12],[2.38,-4.57],[-4.06,-4.46],[-4.06,1.16],
 [-5.24,2.38],[-19.40,2.38]
]);

// Parking is west of the only ramp. s follows the red walk, t points toward the field.
// V4 00:00–00:13.96 shows the planted beds, ribbed pavers and a low rubber crossing.
const beds=[[-20.42,-4.21],[2.53,15.16]];
const edge=x=>x< -11.1?-1.89-(x+11.1)*.32/9.9:x<1.06?-1.89-(x+11.1)*.29/12.16:-2.18+(x-1.06)*.14/14.22;
const local=(u,v)=>[(u+41.38)*co+(v-112.65)*si,(u+41.38)*si-(v-112.65)*co];
// Flared driveway shoulders and the curb are part of the same footprint.
const taper=t=>Math.max(0,(t-1.06)*.968,(-1.33-t)*.64);
const border=(i,t)=>i?beds[1][0]+taper(t):beds[0][1]-taper(t);
export function parkingBlocked45(u,v,y=0,H=1.72,R=.30){
 if(u< -65||u> -23||v<93||v>126||y>.89||y+H<=0)return false;
 const [s,t]=local(u,v);
 for(let i=0;i<2;i++){
  const [a,b]=beds[i],lo=edge(s)+.055,hi=2.32;
  if(s<a-R||s>b+R||t<lo-R||t>hi+R)continue;
  const dz=Math.max(lo-t,t-hi,0),p=Math.min(hi,Math.max(lo,t));
  const dx=i?Math.max(border(i,p)-s,s-b,0):Math.max(a-s,s-border(i,p),0);
  if(dx*dx+dz*dz<R*R)return true
 }
 return false
}
const bumpTop=t=>.004+.032*Math.max(0,1-((t+.41)/.187)**2);
export function parkingLift45(u,v){
 if(u< -46||u> -38||v<108||v>116)return 0;
 const [s,t]=local(u,v);
 const f=(t+.597)*8/.374;
 if(f<0||f>8)return 0;
 const k=Math.min(7,Math.floor(f)),w=f-k;
 const rounded=i=>Math.sqrt(Math.max(0,1-((i-4)/4)**2));
 const pad=.15*(1-(1-w)*rounded(k)-w*rounded(k+1));
 return s>=-3.91+pad&&s<=2.23-pad?bumpTop(t):0
}
export function parking45(T,open,shape){
 const root=new T.Group();
 root.name='南弧 / 地面停车场与行道边缘';root.userData.absolute22=true;
 const pos=[],col=[],c=new T.Color();
 let seed=424463;
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function point(s,t,h){
  const p=P(s,t);
  return [p[0],shape.ground(p)+h,p[1]]
 }
 function tri(a,b,d,tint){
  c.set(tint);pos.push(...a,...b,...d);
  for(let i=0;i<3;i++)col.push(c.r,c.g,c.b)
 }
 function quad(a,b,d,e,tint){tri(a,b,d,tint);tri(a,d,e,tint)}
 function tile(a,b,l,r,h,bottom,tint,side=tint){
  // Corners sample the actual terrain separately, including the two ends of each curb.
  const top=[[a,l],[b,l],[b,r],[a,r]].map(([s,t])=>point(s,t,h));
  quad(...top,tint);
  if(bottom==null)return;
  const end=top.map(([x,y,z])=>[x,y+bottom-h,z]);
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(top[j],top[i],end[i],end[j],side)}
 }
 // Golden tactile tiles stop on both sides of the vehicle crossing.
 for(const [a,b] of [[-20.95,-4.25],[2.56,15.19]]){
  const n=Math.round((b-a)/.302),w=(b-a)/n;
  for(let i=0;i<n;i++){
   const s=a+i*w,t=edge(s+w/2)-.52;
   tile(s+.004,s+w-.004,t-.15,t+.15,.010,-.005,i%5===0?0xc4a063:0xcda867,0x947648);
   for(let j=-1.5;j<=1.51;j++){
    const m=t+j*.064;
    tile(s+.027,s+w-.027,m-.014,m+.014,.018,.009,0xe1bd75,0xae8949)
   }
  }
 }
 // Individual rounded rubber panels, white triangles and paired anchor caps.
 const count=12,span=6.14/count;
 for(let i=0;i<count;i++){
  const mid=-3.91+(i+.5)*span,x=span*.5;
  for(let j=0;j<8;j++){
   const a=-.597+.374*j/8,b=a+.374/8;
   const rect=(t,dy=0)=>{
    const f=Math.sqrt(Math.max(0,1-((t+.41)/.187)**2));
    const left=mid-x+(i===0?.15*(1-f):0),right=mid+x-(i===count-1?.15*(1-f):0);
    return [point(left,t,bumpTop(t)+dy),point(right,t,bumpTop(t)+dy)]
   };
   const A=rect(a),B=rect(b),low=rect(a,-.015),high=rect(b,-.015);
   quad(A[0],A[1],B[1],B[0],i%2?0x39393a:0x322f33);
   if(i===0)quad(A[0],B[0],high[0],low[0],0x242424);
   if(i===count-1)quad(A[1],B[1],high[1],low[1],0x242424);
   if(i%2)continue;
   const lab=t=>{
    const z=Math.max(-.569,Math.min(-.269,t)),size=(z+.57)*.57;
    return [point(mid-size,z,bumpTop(z)+.003),point(mid+size,z,bumpTop(z)+.003)]
   };
   const C=lab(a),D=lab(b);quad(C[0],C[1],D[1],D[0],0xe1decf)
  }
  for(const side of [-1,1]){
   const anchor=mid+side*.179;
   tile(anchor-.014,anchor+.014,-.426,-.394,.0375,null,0x747370);
   // Narrow slant grooves in the cast rubber outside the central paint.
   for(let j=0;j<3;j++){
    const x0=mid+side*(.043+j*.043);
    const v=(t,d)=>point(x0+side*((t+.553)*.32+d),t,bumpTop(t)+.002);
    for(let k=0;k<5;k++){
     const a=-.553+k*.047,b=a+.047;
     quad(v(a,0),v(a,.009),v(b,.009),v(b,0),0x212125)
    }
   }
  }
 }
 // A thin grey curb follows the verge and turns to meet each driveway flare.
 for(const [i,[a,b]] of beds.entries()){
  const n=Math.round((b-a)/.73),w=(b-a)/n;
  for(let j=0;j<n;j++){
   const s=a+j*w,t=edge(s+w*.5);
   if((i&&j>0)||(!i&&j<n-1)){
    tile(s+.006,s+w-.006,t+.015,t+.136,.035,-.029,0xb2a995,0x868779);
    tile(s+.006,s+w-.006,2.217,2.334,.091,-.047,0xc4beb0,0x8d8d84)
   }
  }
  for(let j=0;j<8;j++){
   const start=edge(i?a:b)+.04,t=start+(2.333-start)*j/8,m=t+.006,M=t+(2.333-start)/8-.006;
   const pair=(v,h)=>[point(border(i,v),v,h),point(border(i,v)+(i?.146:-.146),v,h)];
   const A=pair(m,.124),B=pair(M,.124),C=pair(m,-.031),D=pair(M,-.031);
   quad(A[0],B[0],B[1],A[1],0xbdb8aa);
   for(let side=0;side<2;side++)quad(A[side],B[side],D[side],C[side],0x98968a);
   quad(A[0],A[1],C[1],C[0],0x89877e);quad(B[0],B[1],D[1],D[0],0x89877e)
  }
 }
 // V4 12.96 s. Circular utility cover set into the red pavers near the east end.
 const lid=(r,t,h)=>point(13.04+r*Math.cos(t),-3.253+r*Math.sin(t),h);
 for(let j=0;j<40;j++){
  const a=j*Math.PI/20,b=(j+1)*Math.PI/20;
  tri(lid(0,a,.009),lid(.285,a,.009),lid(.285,b,.009),0x847869);
  for(const [r,R,h,color] of [[.285,.311,.009,0x655e53],[.311,.37,.012,0xab9d83],[.37,.392,.011,0x635950]]){
   quad(lid(r,a,h),lid(R,a,h),lid(R,b,h),lid(r,b,h),color)
  }
  for(const r of [.10,.18,.25])quad(lid(r,a,.012),lid(r+.006,a,.012),lid(r+.006,b,.012),lid(r,b,.012),0x524f49);
  if(j%2===0)quad(lid(.058,a,.012),lid(.285,a,.012),lid(.285,a+.022,.012),lid(.058,a+.064,.012),0x4c4945)
 }
 // A line of open planting pockets faces the court. Keep the old stems and crown positions.
 const trunks=[[-16.69,.61],[-5.45,.07],[5.41,-.04]];
 const shrubs=[],sprays=[],sprig=new T.Object3D(),dark=[0x455228,0x4f5f2b,0x3f5021,0x5e6b2e,0x536327];
 function clump(list,s,t,h,w,d,r,tint){
  sprig.position.set(...point(s,t,h));
  sprig.scale.set(w,r,d);sprig.rotation.set((rand()-.5)*.37,rand()*Math.PI,(rand()-.5)*.25);
  sprig.updateMatrix();list.push([sprig.matrix.clone(),tint])
 }
 for(const [i,[lo,hi]] of beds.entries()){
  for(let s=lo+.28;s<hi-.16;s+=.34){
   for(let t=edge(s)+.43;t<2.015;t+=.323){
    const x=s+(rand()-.5)*.10,z=t+(rand()-.5)*.11;
    if((i?x-border(i,z):border(i,z)-x)<.36)continue;
    if(trunks.some(([a,b])=>(x-a)**2+(z-b)**2<.28**2))continue;
    const high=.69+Math.sin(.76*x+.41*z)*.052+.14*rand();
    clump(shrubs,x,z,.39,.308+rand()*.085,.321,high-.375,dark[Math.floor(rand()*dark.length)]);
    const side=z<edge(x)+.72||Math.abs(x-border(i,z))<.72||z>1.64;
    for(let j=0;j<(side?7:3);j++){
     const phi=rand()*Math.PI*2,r=.28*rand();
     const y=side&&j<4?.30+rand()*.37:high-.062+rand()*.119;
     const radius=j<4&&side?.31:r;
     clump(sprays,x+Math.sin(phi)*radius,z+Math.cos(phi)*radius,y,.102,.077,.067,
       [0x80972f,0x9aab42,0x728b32,0x5a702a,0x879537,0x68782b][Math.floor(rand()*6)])
    }
   }
  }
 }
 const add=obj=>{obj.userData.absolute22=true;obj.userData.artReturn=true;obj.receiveShadow=true;root.add(obj)};
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
 geo.computeVertexNormals();geo.computeBoundingSphere();
 const trim=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88}));
 trim.name='停车场 / 盲道、路缘、减速带';add(trim);
 const leafy=new T.MeshStandardMaterial({roughness:.96});
 const leafMat=new T.MeshStandardMaterial({roughness:.86,side:T.DoubleSide});
 // A folded pair of small pointed leaves, shared by every new shoot.
 const leaflet=new T.BufferGeometry();
 leaflet.setAttribute('position',new T.Float32BufferAttribute([
  -.82,-.34,0,.1,.69,-.68,.96,.18,0,
  -.82,-.34,0,.96,.18,0,.09,.98,.72
 ],3));
 leaflet.computeVertexNormals();
 for(const [list,g,label] of [[shrubs,new T.IcosahedronGeometry(1,0),'绿篱'],[sprays,leaflet,'新梢']]){
  const obj=new T.InstancedMesh(g,list===shrubs?leafy:leafMat,list.length);
  list.forEach(([m,tint],i)=>{obj.setMatrixAt(i,m);obj.setColorAt(i,c.set(tint))});
  obj.instanceMatrix.needsUpdate=true;obj.instanceColor.needsUpdate=true;obj.computeBoundingSphere();
  obj.castShadow=list===shrubs;obj.name='停车场 / '+label;add(obj)
 }
 open.add(root);return root
}
