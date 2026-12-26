// Each row is read from the number wall to the opposite end.
// DJI_0117 at 0/20 s, DJI_0119 at 59/60.8 s, DJI_0278 at 36.62 s,
// 学生社区_002. Tank centres are measured along the rear edge from the west.
// Within each roof the bright and brick piers alternate. Even counts start red.
export const pineRows45={
 1:{p:[.170,.310,.449,.587,.725,.858],tank:[.689,.821]},
 2:{p:[.171,.341,.512,.680,.848],tank:[.638,.812]},
 3:{p:[.169,.308,.446,.584,.723,.859],tank:[.671,.803]},
 5:{p:[.162,.339,.514,.684,.853],tank:[.204,.354],short:11},
 6:{p:[.177,.315,.456,.594,.731,.865],tank:[.184,.336]},
 8:{p:[.163,.337,.513,.686,.853],tank:[.677,.834],short:11},
 9:{p:[.167,.301,.444,.584,.730,.866],tank:[.681,.817]},
 10:{p:[.154,.322,.500,.677,.852],tank:[.671,.807]},
 12:{p:[.145,.237,.330,.423,.516,.607,.696,.782,.876],tank:[.135,.235,.336]},
 13:{p:[.157,.273,.397,.520,.641,.761,.878],tank:[.153,.267,.382]},
 14:{p:[.155,.278,.397,.519,.637,.757,.873],tank:[.169,.288,.404]}
};
const chalk=0xf6f2e9,dark=0x43474b,brown=0xa0493a,trim=0x894639,alloy=0xb9bcb9;
export function pineBands45(part,plan,L,H,step,centers){
 const bands=[];
 if(plan.short){
  const n=plan.short,s=.735*L/n;
  for(let j=0;j<n;j++)bands.push([L*.135+(j+.5)*s,s-.244])
 }else{
  if(!centers[0].red)bands.push([5.684,1.839]);
  for(const p of centers)if(p.red){
   const pitch=centers[1].x-centers[0].x;
   const a=Math.max(4.71,p.x-pitch*.787),b=Math.min(L-4,p.x+pitch*.787);
   bands.push([(a+b)/2,b-a])
  }
 }
 for(const [x,w]of bands){
  part(x,.039,H-.531,w,.148,.032,0x743d34);
  part(x,.027,H-.615,w+.017,.018,.027,0xe1d7ce,true)
 }
 part(2.328,.105,step/2,3.862,step,.081,chalk);
 for(const x of [2.226,3.307]){
  part(x,.051,1.337,.542,2.023,.038,dark);
  part(x,.023,1.372,.461,1.931,.027,0x485361,true)
 }
 part(L-1.90,.094,step/2,3.28,step,.082,chalk);
 for(const x of [L-1.146,L-1.974,L-2.80]){
  part(x,.042,1.384,.412,1.917,.038,dark);
  part(x,.023,1.382,.03,1.924,.018,0x949892,true)
 }
}
// Short, single-bay gallery with a separate steel guard over a pale apron.
// The perforated lower panels belong to the base of the building only.
export function pineBase45(part,a,b,terminal){
 const w=b-a,x=(a+b)*.5;
 part(x,.153,.322,w,.629,.176,chalk);
 part(x,.048,.334,w-.145,.453,.044,0x966c59);
 const slots=Math.max(1,Math.round((w-.175)/.188));
 for(const s of [-1,1])for(let j=0;j<slots;j++)
  part(a+.087+(w-.174)*(j+.5)/slots,.021,.332,.022,.465,.024,0xc8a48c,true,0,s*.37);
 part(x,.175,.685,w,.097,.275,0xd3cdc0);
 part(x,.141,1.602,w,.067,.148,dark);
 part(x,.180,1.024,w-.077,.541,.094,0xb4b7b6);
 for(const k of [-1,1])part(x+k*(w-.13)/2,.167,1.775,.129,2.84,.253,chalk);
 const n=Math.ceil((w-.15)/.167);
 for(let j=0;j<=n;j++)part(a+.074+(w-.148)*j/n,.111,1.161,.021,.872,.035,dark,true);
 if(!terminal)part(x,.215,1.976,.064,2.11,.294,0x76655a,true);
 part(x,.168,3.053,w,.354,.209,chalk)
}
export function pineGuard45(part,a,b,y){
 const w=b-a,x=(a+b)*.5;
 part(x,.127,y+.636,w-.146,.662,.053,0xbfc1bd);
 part(x,.081,y+.943,w-.088,.047,.059,0x626b6b,true);
 for(const u of [a+.051,b-.051]){
  part(u,.103,y+.724,.079,.914,.107,0x505658);
  part(u,.206,y+1.843,.091,2.46,.294,brown,true)
 }
}
export function pineRoof45(T,root,E,H,id){
 const plan=pineRows45[id],rear=E[0],east=id===5||id===6||id>=12;
 const cylinders=[],boxes=[],q=new T.Object3D();
 function put(rows,e,x,d,y,w,h,t,c,fold=0){
  q.position.set(e.a[0]+x*e.x+d*e.nx,y,e.a[1]+x*e.z+d*e.nz);
  q.scale.set(w,h,t);q.rotation.set(0,-Math.atan2(e.z,e.x),fold,'YXZ');q.updateMatrix();
  rows.push([q.matrix.clone(),new T.Color(c)])
 }
 const roof=(x,d,y,w,h,t,c)=>put(boxes,rear,x,d,H+y,w,h,t,c);
 const xs=plan.tank.map(v=>v*rear.L),A=xs[0],B=xs.at(-1),C=(A+B)/2;
 for(const x of xs){
  const disk=(y,r,h,c)=>put(cylinders,rear,x,2.366,H+y,r,h,r,c);
  disk(.208,1.034,.235,0x736f68);
  disk(1.306,.957,1.977,alloy);
  for(let j=0;j<8;j++)disk(.353+j*.269,.982,.032,j%3?0xd2d4d1:0xe1e1dd);
  disk(2.293,.956,.057,0xdddcd4);disk(2.374,.216,.113,0xc7c9c4);
  roof(x+.688,3.035,1.341,.089,2.008,.092,0xe7e5dc);
  roof(x,3.474,.681,.084,.098,.517,alloy);
  roof(x,3.641,.462,.095,.411,.095,alloy)
 }
 for(const k of [-1,1]){
  roof(C,3.543+k*.104,.315,B-A+.194,.102,.096,0xdddcd6);
  roof(C+.224*k,3.716,.315,.102,.103,.444,0xdddcd6);
  roof(C+.224*k,3.907,.199,.134,.222,.085,0x99968f)
 }
 // Short, white-sided red roof box next to the tank row.
 const x=east?2.85:rear.L-2.85;
 roof(x,4.029,.816,3.209,1.452,4.485,chalk);
 roof(x,4.029,1.562,3.375,.128,4.638,trim);
 roof(x,4.029,1.639,3.109,.031,4.343,0xc07364);
 for(const i of [-1,1])roof(x+i*.426,6.297,.886,.714,.868,.124,0x555652);
 // Small return at the opposite end, and the red rim of the long back wall.
 const X=east?rear.L-2.188:2.188;
 roof(X,2.377,.584,2.485,.988,2.318,chalk);
 roof(X,2.377,1.136,2.54,.139,2.394,trim);
 roof(rear.L/2,.486,.807,rear.L-1.15,.244,.216,0xab5b4c);
 roof(rear.L/2,.484,.530,rear.L-1.17,.319,.192,0xebe5d8);
 // West of the eastern rows. Preserve the real door at D14 below the cheek.
 if(east||id===8){
  const e=east?E[3]:E[1],side=(u,d,y,w,h,t,c)=>put(boxes,e,east?u:e.L-u,d,y,w,h,t,c);
  const base=3.286,mid=(base+H)/2;
  side(3.55,.153,mid,6.311,H-base,.176,chalk);
  side(4.19,.077,mid,3.413,H-base-.353,.069,brown);
  side(4.19,.041,mid,2.682,H-base-.704,.034,0x713f36);
  for(let k=0;k<5;k++){
   const y=base+k*3.137;
   side(4.19,.024,y+.265,2.76,.352,.028,trim);
   for(let j=1;j<8;j++)side(2.833+j*.339,.019,y+1.736,.083,2.624,.022,brown);
   for(let j=1;j<6;j++)side(4.188,.021,y+.404+j*.432,2.708,.064,.028,0xb55741);
  }
  side(8.274,.134,mid,3.099,H-base,.176,chalk);
  for(let k=1;k<6;k++)side(8.209,.036,k*3.24+1.421,.788,1.342,.039,0x4b5356)
 }
 for(const [list,g,silver]of [[cylinders,new T.CylinderGeometry(1,1,1,18),true],[boxes,new T.BoxGeometry(),false]]){
  const mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:silver?.45:.819,metalness:silver?.38:.022}),list.length);
  list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
  mesh.name='D'+String(id).padStart(2,'0')+(silver?' / 屋面银罐':' / 屋面压顶与端墙');
  mesh.castShadow=mesh.receiveShadow=true;
  mesh.userData={artReturn:true,closedVolume25:true,pineRoof45:true,tanks:silver?xs.length:0};
  mesh.computeBoundingSphere();root.add(mesh)
 }
}
