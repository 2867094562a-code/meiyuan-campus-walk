// D18, aerial 018 west and east details, DJI_0124 at 21 s. The west entry
// has a closed, recessed glazed screen. The live southern portal stays untouched.
const pad=7.56;
const wing=[
 [-2.84,.41,-14.91,-10.21,3.505],
 [-2.84,.38,-10.21,-9.41,5.30],
 [-2.84,.27,-5.16,-4.34,5.30],
 [-2.84,.23,-4.34,1.44,3.505],
 [-.557,.26,-9.41,-5.16,3.22],
 [54.77,66.20,-.04,2.715,3.505]
];
const lintel=[-2.84,.31,-9.41,-5.16,5.30];
export function plumEndsBlocked45(local,grade,X,Z,y,H,R){
 if(X<396.5||X>467||Z< -199||Z> -154)return false;
 const [u,v]=local(X,Z);
 if(!((u>-4&&u<2&&v> -16&&v<3)||(u>53&&u<68&&v> -2&&v<4)))return false;
 const foot=grade(X,Z)+y;
 function touches([a,b,t,d,Y],base){
  const x=Math.max(a-u,u-b,0),z=Math.max(t-v,v-d,0);
  return x*x+z*z<R*R&&foot<pad+Y-.002&&foot+H>pad+base+.002
 }
 return wing.some(q=>touches(q,-.46))||touches(lintel,3.18)
}
export function drawPlumEnds45(T,scene,world){
 const rows=[],matrix=new T.Matrix4(),[x,z]=world(0,0),[X,Z]=world(1,0),c=X-x,s=Z-z;
 const white=0xf7f5ee,board=0xeeeae2,edge=0xbc6550,plinth=0xd7d4c8,red=0xa95142,
 steel=0xa9afb3,metal=0x484e52,deep=0x222e34,blue=0x415766,shade=0x85868a;
 const notes={southThin:0,westThin:0,southSmall:0};
 function box(a,b,t,d,y,Y,color,tilt=0){
  if(!(a<b&&t<d&&y<Y))throw Error('plum return with reversed extent');
  const [x,z]=world((a+b)/2,(t+d)/2),w=b-a,h=Y-y,l=d-t,C=Math.cos(tilt),S=Math.sin(tilt);
  matrix.set(c*w,-s*S*h,-s*C*l,x,0,C*h,-S*l,pad+(y+Y)/2,s*w,c*S*h,c*C*l,z,0,0,0,1);
  rows.push([matrix.clone(),new T.Color(color)])
 }
 function flat(a,b,t,d,y){
  box(a,b,t,d,y-.245,y,0xcc9a85);
  for(const side of [[a,a+.114,t,d],[b-.114,b,t,d],[a+.114,b-.114,t,t+.114],[a+.114,b-.114,d-.114,d]]){
   const [l,r,q,h]=side;
   box(l,r,q,h,y,y+.28,board);
   box(l-.016,r+.016,q-.016,h+.016,y+.28,y+.387,edge)
  }
 }
 // The short faces return toward the building. Each end has its own window spacing.
 for(const i of [0,3,5]){
  const [a,b,t,d,Y]=wing[i],cap=Y-.387;
  box(a+.025,b-.025,t+.025,d-.025,-.42,.215,plinth);
  box(a,b,t,d,.214,cap-.244,white);
  flat(a-.012,b+.012,t-.012,d+.012,cap);
 }
 for(const i of [1,2]){
  const [a,b,t,d]=wing[i];box(a,b,t,d,-.405,3.181,white);
 }
 box(-2.84,.4,-10.21,-4.34,3.18,4.689,white);
 flat(-2.861,.442,-10.232,-4.318,4.913);
 // Recess and glazing, behind the architrave. Stop the avatar at the screen.
 box(-.469,.29,-9.43,-5.145,-.378,3.184,deep);
 for(let j=0;j<4;j++){
  const t=-9.36+j*1.04;
  box(-.501,-.468,t,t+.986,.09,2.46,j===1||j===2?0x334751:blue);
  box(-.502,-.465,t,t+.986,2.52,3.08,blue);
  box(-.535,-.497,t-.041,t+.015,.06,3.16,metal)
 }
 box(-.536,-.494,-9.37,-5.194,2.43,2.515,metal);
 for(const v of [-7.396,-7.138])box(-.555,-.519,v-.011,v+.011,.72,1.45,steel);
 box(-2.911,-2.838,-7.35,-7.274,3.45,4.37,red);
 box(-2.914,-2.837,-7.45,-7.315,4.20,4.34,red,.55);
 box(-2.866,-2.84,-9.34,-5.21,3.17,3.223,shade);
 // The four casements follow the solid cheek visible on aerial 018.
 box(-.176,.40,-11.45,-9.21,3.105,19.58,white);
 box(-.097,.42,-9.21,-5.87,5.265,19.52,red);
 for(let k=0;k<4;k++){
  const y=6.11+k*3.24;
  box(-.115,-.09,-8.73,-6.84,y,y+1.57,deep);
  box(-.137,-.11,-8.65,-6.92,y+.08,y+1.49,blue);
  box(-.145,-.115,-7.819,-7.761,y+.01,y+1.56,metal);
  box(-.146,-.114,-8.72,-6.85,y+1.13,y+1.19,metal)
 }
 // Open red lattice and the narrow return above the west brow.
 box(-.095,.13,-5.79,-2.31,5.25,19.56,0x673d35);
 for(const v of [-5.87,-2.37])box(-.247,.139,v,v+.14,5.25,19.66,red);
 for(let k=0;k<5;k++){
  const y=5.313+k*2.824;
  box(-.25,.09,-5.76,-2.324,y,y+.132,red);
  for(let j=0;j<9;j++)for(let i=0;i<7;i++){
   const v=-5.577+j*.38,base=y+.32+i*.38;
   for(const turn of [-1,1])box(-.198,-.09,v-.035,v+.035,base-.265,base+.265,red,turn*Math.PI/4)
  }
 }
 box(-.251,.113,-5.889,-2.222,19.43,19.648,red);
 function slit(west,base,gap,l,r){
  const add=(a,b,t,d,Y,H,c)=>west?box(-d,-t,a,b,Y,H,c):box(a,b,t,d,Y,H,c);
  const i=west?2.84:2.715;
  add(base,base+gap,i-.011,i+.027,l,r,plinth);
  add(base+.042,base+gap-.042,i+.025,i+.049,l+.055,r-.055,metal);
  add(base+.089,base+gap-.089,i+.047,i+.06,l+.098,r-.098,0x47515b);
  add(base-.011,base+gap+.011,i+.018,i+.097,l-.034,l+.016,white)
 }
 for(let j=0;j<3;j++){
  slit(true,-3.735+j*.831,.446,.41,2.52);notes.westThin++;
  slit(false,56.237+j*.886,.464,.35,2.56);notes.southThin++
 }
 for(const u of [-2.38,-1.51]){
  box(u,u+.475,1.424,1.477,1.09,2.16,plinth);
  box(u+.039,u+.436,1.473,1.502,1.139,2.11,metal);
  box(u+.086,u+.391,1.50,1.513,1.206,2.052,blue);
  notes.southSmall++
 }
 box(-.813,-.21,1.438,1.685,.256,1.06,0xc3bdb1);
 for(let j=0;j<9;j++)box(-.741,-.269,1.676,1.705,.352+.066*j,.381+.066*j,shade);
 box(64.55,65.91,2.703,2.751,.17,2.43,shade);
 for(let j=0;j<25;j++)box(64.58,65.88,2.75,2.781,.22+.087*j,.279+.087*j,0xc0bcb5);
 const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.76}),rows.length);
 rows.forEach(([M,c],i)=>{m.setMatrixAt(i,M);m.setColorAt(i,c)});
 m.name='梅苑1 / 西端凹门楣、格墙与两端低房';
 m.userData={absolute22:true,plumEnds45:notes};
 m.receiveShadow=m.castShadow=true;m.computeBoundingSphere();scene.add(m);
 return m
}
