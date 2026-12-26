// 梅苑. Coordinates are plumPoint45(u,v); y is absolute. The gate by number 3
// and the low covered link by number 2 are distinct in aerial 018 and DJI_0117.
const stone=0xb9b6a9,white=0xf5f2e9,warm=0xe8e4da,red=0xab513f,cap=0xb65748,
 dark=0x23323a,iron=0x394347,trim=0xaeb6b5,glass=0x415664,cream=0xe5dbcb;
const objects=[],solids=[];
const main=[0,0,1,0],end=[-4.931,-33.756,.992631,.121179];
const add=(axes,l,r,a,b,y,Y,c,solid=false,spin=0,clear=false,bank=0)=>{
 const o={axes,l,r,a,b,y,Y,c,spin,clear,bank};
 objects.push(o);if(solid)solids.push(o)
};
function factory(axes){
 const box=(...p)=>add(axes,...p);
 function roof(l,r,a,b,h){
  box(l,r,a,b,h-.457,h-.211,0xbd7965,true);
  for(const [x,X,z,Z] of [[l,l+.103,a,b],[r-.103,r,a,b],[l+.103,r-.103,a,a+.108],[l+.103,r-.103,b-.108,b]]){
   box(x,X,z,Z,h-.211,h-.073,white);
   box(x-.011,X+.011,z-.012,Z+.012,h-.073,h,cap)
  }
 }
 function wing(l,r,a,b,h){
  box(l+.012,r-.012,a+.016,b-.016,h-4.118,h-3.143,stone,true);
  box(l,r,a,b,h-3.143,h-.457,white,true);
  roof(l-.012,r+.012,a-.015,b+.015,h)
 }
 return {box,wing,roof}
}
function buildEnd(){
 // The eastward setback preserves the original D17 wall. The identifier is
 // echoed above the west alcove in aerial 018, below the tall red lattice.
 const {box,wing,roof}=factory(end),base=8.088;
 wing(-2.646,.042,-14.752,-9.96,base+3.48);
 wing(-.817,.051,-4.18,1.34,base+3.48);
 for(const [a,b]of [[-9.96,-9.15],[-4.987,-4.18]])box(-1.555,.036,a,b,7.702,11.35,white,true);
 box(-1.555,.032,-9.96,-4.18,11.35,12.947,white,true);
 roof(-1.577,.055,-9.977,-4.162,13.404);
 box(-.423,.011,-9.151,-4.986,7.865,11.351,0x2c363a,true);
 for(let j=0;j<4;j++){
  const t=-9.078+j*1.011;
  box(-.453,-.422,t,t+.95,8.168,10.627,glass);
  box(-.451,-.422,t,t+.95,10.701,11.268,0x36494f);
  box(-.48,-.449,t-.034,t+.012,8.123,11.314,iron)
 }
 box(-.492,-.449,-9.091,-5.092,10.619,10.704,iron);
 for(const t of [-7.172,-6.977])box(-.515,-.474,t-.015,t+.015,8.864,9.59,trim);
 box(-1.555,-.412,-9.149,-4.988,11.338,11.354,0xa3a6a2);
 const digit=[[-.24,.29],[-.20,.39],[-.1,.46],[.09,.46],[.21,.384],[.24,.223],[.17,.04],[-.24,-.4],[.255,-.4]];
 for(let i=1;i<digit.length;i++){
  const [u,y]=digit[i-1],[v,z]=digit[i],w=-7.071+(u+v)/2,h=12.182+(y+z)/2,d=.5*Math.hypot(v-u,z-y);
  box(-1.603,-1.554,w-.034,w+.034,h-d,h+d,0xad5844,false,Math.atan2(v-u,z-y))
 }
 for(let j=0;j<3;j++){
  const t=-3.444+j*.857;
  box(-.851,-.812,t,t+.428,8.588,10.715,iron);
  box(-.876,-.848,t+.057,t+.371,8.633,10.665,glass);
  box(-.899,-.847,t-.029,t+.458,8.553,8.606,stone)
 }
}
function link(){
 const {box,wing,roof}=factory(main);
 // Solid side wings hide the old side fences but leave the path between
 // their two existing end posts clear. Recessed glazing to the south.
 wing(-5.42,-.495,-33.73,-28.728,11.575);
 wing(-2.483,1.295,-21.369,-15.362,11.387);
 roof(-2.476,1.288,-28.74,-21.354,11.549);
 box(-2.45,1.265,-28.75,-21.35,10.948,11.104,warm,true);
 for(const v of [-28.705,-21.393])box(-2.324,1.184,v-.147,v+.147,7.354,10.986,white,true);
 box(-2.512,-2.481,-20.697,-16.027,7.679,10.369,dark);
 for(let j=0;j<6;j++){
  const v=-20.632+j*.759;
  box(-2.541,-2.509,v,v+.702,7.755,10.283,j%2?0x3c4953:0x35434c);
  box(-2.568,-2.534,v-.04,v+.01,7.71,10.337,iron)
 }
 box(-3.602,-2.47,-20.916,-15.891,10.36,10.422,0xe1edef,false,0,true);
 for(const v of [-20.85,-19.648,-18.446,-17.244,-16.043])box(-3.58,-2.475,v-.029,v+.029,10.281,10.363,trim);
 box(-3.652,-3.563,-20.951,-15.881,10.284,10.44,0xc8ccca);
 for(const u of [-2.15,.757])box(u-.044,u+.044,-28.58,-21.487,10.885,10.945,0xcbc4b8);
 // Short folded temporary rails stay at the two cheeks, never across the walk.
 for(const [v,y]of [[-28.19,8.062],[-22.00,7.881]]){
  for(let j=0;j<=4;j++){
   const a=v-.252+j*.126;
   box(-2.405,-2.372,a-.018,a+.018,y-.058,y+.728,trim);
   if(j%2===0)box(-2.55,-2.218,a-.052,a+.052,y-.034,y+.071,iron);
   if(j<4)for(const k of [-1,1])box(-2.39+.042*k,-2.357+.042*k,a+.041,a+.083,y+.112,y+.709,j%2?trim:cap,false,k*.213)
  }
  solids.push({axes:main,l:-2.55,r:-2.218,a:v-.283,b:v+.283,y:y-.053,Y:y+.718})
 }
}
function entrance(){
 const {box,wing}=factory(main);
 // The smaller of the two low wings sits at the corner of number 3.
 wing(.474,2.432,-73.65,-70.245,12.79);
 wing(13.696,15.553,-71.665,-69.35,12.386);
 for(const [l,r,b,y]of [[.474,2.432,-70.245,9.355],[13.696,15.553,-69.35,9.027]]){
  box(l+.208,r-.208,b-.012,b+.051,y+.821,y+2.234,dark);
  for(let j=0;j<3;j++){
   const w=(r-l-.496)/3,x=l+.248+w*j;
   box(x+.028,x+w-.028,b+.047,b+.078,y+.889,y+2.157,glass)
  }
  box(l+.135,r-.135,b+.048,b+.186,y+.795,y+.874,white);
  const left=l<3,U=left?r:l;
  const frame=(x,X,z,Z,h,H,c)=>box(U+(left?x:-X),U+(left?X:-x),z,Z,h,H,c);
  frame(-.014,.043,b-2.121,b-.198,y+.817,y+2.231,dark);
  for(let j=0;j<3;j++)frame(.041,.062,b-2.056+.618*j,b-1.503+.618*j,y+.887,y+2.164,glass);
  frame(.038,.112,b-2.184,b-.164,y+.787,y+.844,white)
 }
 const t=-71.4;
 // Clear bays centred at 3.355 and 12.745 are for the two access units,
 // which are owned by the separate controller. Never place a unit at D17.
 for(const [u,y,sign]of [[4.57,9.336,1],[11.53,9.137,-1]]){
  box(u-.338,u+.338,t-.447,t+.447,y-.29,12.203,red,true);
  box(u-.366,u+.366,t-.477,t+.477,y-.103,y+.164,0x8a493d,true);
  for(let j=0;j<23;j++){
   const h=y+.201+j*.121;if(h>12.195)break;
   for(const d of [-.447,.447])box(u-.335,u+.335,t+d-.004,t+d+.004,h,h+.009,0x88473a);
   for(const x of [-.338,.338])box(u+x-.004,u+x+.004,t-.44,t+.44,h,h+.009,0x88473a)
  }
  box(u-.191,u+.191,t+.442,t+.49,y+.247,y+1.85,cream);
  box(u-.165,u+.165,t-.197,t+.197,12.202,13.482,white,true);
  for(const z of [t-1.379,t+1.379])box(u-.141,u+.141,z-.072,z+.072,13.485,13.75,white);
  // Compact the vehicle gate against the columns. The walking route
  // through the middle stays open even with both pedestrian units occupied.
  const anchor=u+sign*.365;
  for(let j=0;j<6;j++){
   const a=anchor+sign*.118*j;
   box(a-.02,a+.02,t-.079,t+.079,y-.026,y+1.471,iron);
   box(a-.041,a+.041,t-.1,t+.099,y+1.44,y+1.512,trim);
   box(a-.048,a+.048,t-.106,t+.106,y-.049,y+.112,dark)
  }
  const x=u+sign*.667;
  box(x-.348,x+.348,t-.117,t+.117,y+.544,y+.732,iron);
  box(x-.349,x+.349,t-.109,t+.109,y+.091,y+.189,iron);
  box(x-.349,x+.349,t-.133,t+.133,y+1.229,y+1.336,iron);
  solids.push({axes:main,l:x-.351,r:x+.351,a:t-.117,b:t+.117,y:y-.063,Y:y+1.512});
  for(const k of [-1,1])for(let j=0;j<5;j++){
   const X=anchor+sign*(j+.5)*.118;
   box(X-.022,X+.022,t+k*.093-.019,t+k*.093+.019,y+.199,y+1.287,0x596366,false,0,false,k*.109)
  }
 }
 box(.923,15.181,t-.159,t+.159,13.317,13.743,white,true);
 for(const u of [4.57,11.53])box(u-.131,u+.131,t-1.493,t+1.496,13.425,13.739,white,true);
 for(let j=0;j<=14;j++){
  const u=.896+j*1.024;
  box(u-.037,u+.037,t-1.737,t+1.737,13.724,13.83,red)
 }
 for(let j=0;j<=4;j++){
  const z=t-1.724+j*.862;
  box(.859,15.269,z-.041,z+.041,13.785,13.884,cap)
 }
 box(.83,15.302,t-1.792,t+1.792,13.884,13.959,0xc8d8db,false,0,true);
 for(const z of [t-1.79,t+1.79])box(.821,15.311,z-.041,z+.041,13.764,13.92,0xbabfc0)
}
buildEnd();link();entrance();
export function meiLinkBlocked45(local,grade,X,Z,y,H,R){
 if(X<396||X>446||Z< -256||Z> -190)return false;
 const [u,v]=local(X,Z);
 if(v< -75||v> -14||u< -9||u>17||v< -53&&v> -68)return false;
 const foot=y+grade(X,Z);
 for(const o of solids){
  if(foot>=o.Y-.002||foot+H<=o.y+.002)continue;
  const [x,z,c,s]=o.axes,k=(u-x)*c+(v-z)*s,w=(v-z)*c-(u-x)*s;
  const a=Math.max(o.l-k,k-o.r,0),b=Math.max(o.a-w,w-o.b,0);
  if(a*a+b*b<R*R)return true
 }
 return false
}
export function drawMeiLink45(T,scene,world,G){
 const rows=[[],[]],q=new T.Object3D(),[x,z]=world(0,0),[X,Z]=world(1,0),rot=Math.atan2(Z-z,X-x);
 for(const o of objects){
  const [u,v,c,s]=o.axes,a=(o.l+o.r)/2,b=(o.a+o.b)/2,[x,z]=world(u+c*a-s*b,v+s*a+c*b);
  q.position.set(x,(o.y+o.Y)/2,z);q.rotation.set(o.spin,-rot-Math.atan2(s,c),o.bank||0,'YXZ');
  q.scale.set(o.r-o.l,o.Y-o.y,o.b-o.a);q.updateMatrix();
  rows[+o.clear].push([q.matrix.clone(),new T.Color(o.c)])
 }
 const meshes=rows.map((items,i)=>{
  const mat=new T.MeshStandardMaterial(i?{transparent:true,depthWrite:false,opacity:.54,roughness:.25,metalness:.13}:{roughness:.75});
  if(i)mat.userData.v9ClearGlass=true;
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,items.length);
  items.forEach(([m,c],j)=>{mesh.setMatrixAt(j,m);mesh.setColorAt(j,c)});
  mesh.name='梅苑 / 2号西端、1至2号短廊及2至3号院口'+(i?'玻璃棚':'');
  mesh.userData={absolute22:true,meiLink45:true};mesh.receiveShadow=mesh.castShadow=!i;
  mesh.computeBoundingSphere();scene.add(mesh);return mesh
 });
 if(G?.sheet)meshes.push(westernWalk(T,scene,world,G));
 return meshes
}

// The red walk runs east of C01's retained planter. Clip the original
// triangulation, including every crease, rather than sampling four corners.
function westernWalk(T,scene,world,G){
 const [x,z]=world(0,0),[X,Z]=world(1,0),c=X-x,s=Z-z;
 const left=v=>-7.058+.021225*v;
 const rows=[
  [-55.21,-48.84,1.8,1.8,0],[-48.84,-42.66,-3.69,-3.69,.59],
  [-42.66,-40.08,-3.72,-3.86,.65],[-40.08,-38.78,-3.86,-3.88,.65],[-38.78,-33.718,-4.51,-4.896,.66],
  [-33.718,-28.614,-5.20,-5.20,.67],[-28.614,-21.377,3.78,3.78,4.65],
  [-21.377,-14.97,-2.147,-2.147,2.302],[-14.97,-4.252,-.26,-.26,3.612],
  [-4.252,1.44,-.226,-.226,2.933],[1.44,2.30,1.36,1.36,3.411]
 ];
 const pos=[],col=[];
 function clip(poly,f){
  if(!poly.length)return [];
  const out=[];let a=poly.at(-1),u=f(...a);
  for(const b of poly){
   const v=f(...b);
   if((u<0)!==(v<0)){
    const w=u/(u-v);out.push(a.map((q,i)=>q+w*(b[i]-q)))
   }
   if(v>=0)out.push(b);
   a=b;u=v
  }
  return out
 }
 function tri(a,b,d,c){
  const area=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
  if(Math.abs(area)<.00001)return;
  for(const [u,v]of area>0?[a,d,b]:[a,b,d]){
   const [x,z]=world(u,v);pos.push(x,G.at(x,z),z);col.push(c.r,c.g,c.b)
  }
 }
 const terra=new T.Color(0xb46855),rim=new T.Color(0xe0d9c8),grey=new T.Color(0xbab4ac);
 // Only replace the recessed grass, never a kerb or an existing paved facet.
 const n=new Uint32Array(G.sheet,0,4)[1],p=new Float32Array(G.sheet,16,13*n);
 for(let j=0;j<p.length;j+=13){
  if(p[j]!==0xc9d4bf||Math.max(p[j+1],p[j+5],p[j+9])<392||Math.min(p[j+1],p[j+5],p[j+9])>425||
     Math.max(p[j+2],p[j+6],p[j+10])< -236||Math.min(p[j+2],p[j+6],p[j+10])> -177)continue;
  const q=[1,5,9].map(i=>{
   const a=p[j+i]-x,b=p[j+i+1]-z;
   return [a*c+b*s,b*c-a*s]
  });
  for(const [a,b,l,r,w]of rows){
   let ring=clip(clip(q,(_,v)=>v-a),(_,v)=>b-v);
   if(ring.length<3)continue;
   const L=v=>left(v)-(b<=-40.08?.791:0);
   const R=v=>l+(r-l)*(v-a)/(b-a);
   const side=(u,v)=>u-L(v);
   ring=clip(clip(ring,side),(u,v)=>R(v)-u);
   if(ring.length<3)continue;
   // Keep the divider straight within each row.
   const from=(u,v)=>u-(Math.min(l-w,L(a)+2.643)+(Math.min(r-w,L(b)+2.643)-Math.min(l-w,L(a)+2.643))*(v-a)/(b-a));
   for(const [poly,c]of [[clip(ring,(u,v)=>-from(u,v)),terra],[clip(clip(ring,from),(u,v)=>.073-from(u,v)),rim],
    [clip(ring,(u,v)=>from(u,v)-.073),grey]])
    for(let i=2;i<poly.length;i++)tri(poly[0],poly[i-1],poly[i],c)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 g.setAttribute('nominalY',new T.BufferAttribute(new Float32Array(pos.length/3),1));
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide}));
 m.name='梅苑 / west paving';m.material.name='campus:pave-mei';
 m.userData={absolute22:true,meiWalk45:true};m.receiveShadow=true;scene.add(m);return m
}
