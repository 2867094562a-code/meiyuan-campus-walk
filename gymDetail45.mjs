// The floor batches below are also the motor's support surfaces. Small line
// decals and thresholds used to sit 26–42.5 mm above the actor's feet.
const zones=new Map();
export const roomTiles45=[],galleryTiles45=[];
function add(list,x,y,z,w,h,d,col){
 list.push([x,y,z,w,h,d,col]);
 const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,q={x0,x1,z0,z1,y:y+h/2};
 for(let i=Math.floor(x0);i<=Math.floor(x1);i++)for(let j=Math.floor(z0);j<=Math.floor(z1);j++){
  const k=64*i+j;if(!zones.has(k))zones.set(k,[]);
  zones.get(k).push(q)
 }
}
export function gymFinish45(u,v){
 if(u< -42||u>22||v< -23.15||v>24)return 0;
 const bin=zones.get(64*Math.floor(u)+Math.floor(v));
 let y=0;
 if(bin)for(const p of bin)if(u>=p.x0&&u<=p.x1&&v>=p.z0&&v<=p.z1)y=Math.max(y,p.y);
 return y
}
export const racketOffset45=-30.5;
const plate=(...a)=>add(galleryTiles45,...a),court=(x,...a)=>add(roomTiles45,x+racketOffset45,...a);
const east=0xb65034,west=0x267975,trim=0x374955,ivory=0xe7e7db;
for(const z of [-7.7,7.7]){
 court(0,.016,z,21.48,.02,15.25,0x727477);
 plate(-19.643,.016,z,.377,.022,2.708,0x98a09e);
 plate(-19.729,.026,z,.035,.005,2.708,trim)
}
court(0,.031,7.7,15.63,.011,7.65,0x28916c);
for(const s of [-1,1]){
 for(const u of [1.98,5.94,6.7])court(s*u,.04,7.7,.042,.005,6.14,ivory);
 for(const a of [2.59,3.05])court(0,.04,7.7+s*a,13.42,.005,.042,ivory);
 court(s*4.34,.04,7.7,4.72,.005,.042,ivory)
}
for(const side of [-1,1]){
 const right=side>0,col=right?east:west;
 const x=right?19.35:-17.886,w=right?4.27:3.28;
 const near=-21.23,far=20.76,z=(near+far)/2;
 plate(x,.016,z,w,.006,far-near,0xbcbcb3);
 plate(x,.020,z,w-.32,.004,far-near-.008,0xd0d0c8);
 for(let i=-20;i<21;i++)plate(x,.023,i,w-.319,.002,.011,0xa7aba9);
 for(let n of [-1,1])plate(x+n*1.18,.023,z,.011,.002,far-near-.01,0xa7aba9);
 // Finish the lower stair returns and close the former gaps at both ends
 // of the gallery. The east stripe turns before the curved outer glass.
 const short=right?.91:0,lane=right?18.32:-17.97,b=right?17.215:16.246;
 plate(x-short/2,.024,-21.90,w-short,.01,1.34,0xc3c5c0);
 plate(side*(b+14.888)/2,.024,-22.521,b-14.888,.01,1.245,0xc3c5c0);
 plate(lane,.018,21.08,2.76,.016,.673,0xc8c9c0);
 plate(lane,.029,-.06,.118,.003,44.65,col);
 plate((lane+15.09*side)/2,.029,-22.38,Math.abs(lane)-15.09+.116,.003,.118,col);
 for(const v of right?[-.165]:[-7.7,7.7]){
  const a=right?17.055:-19.6;
  plate((lane+a)/2,.029,v,Math.abs(a-lane)-.09,.003,.117,col);
  plate((lane+a)/2,.032,v-.115,Math.abs(a-lane)-.09,.002,.032,trim)
 }
 plate(lane,.032,22.63,.118,.004,.815,col);
 plate(lane/2,.032,22.98,Math.abs(lane),.004,.117,col)
}
// Flush the wood floor at the basketball portal and tuck the small cut
// piece at the stair turn inside the curve of the retained outer glazing.
plate(16.975,.04,-.165,.43,.041,3.585,0xbbbbb4);
plate(17.9925,.024,-22.691,1.555,.01,.242,0xc3c5c0);
plate(.69,.023,22.65,38.63,.012,2.51,0xc8c9c0);

// W01. The white stone steps, silver entrance, two louver panels, planting
// and glazed canopy follow 体育馆_005 and 九月_001 110 s. Dimensions are a
// game fit. All added instances stay outside the baked shell and AO streams.
export function gymPorchDetail45(T,shape,treads){
 const o=new T.Object3D(),trim=[],panes=[],leaves=[];
 function put(list,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix();
  list.push([o.matrix.clone(),new T.Color(c)])
 }
 const B=(...args)=>put(trim,...args);
 const alu=0xa9b7bd,rib=0x667c88,dark=0x445965,edge=0xdadad6;
 const z0=-29.854,z1=-26.06,dz=(z1-z0)/4;
 const spans=[-13.36,...Array.from({length:25},(_,j)=>(j-12)*1.055),13.36];
 // The original thirteen deep primary beams and five tie rods are retained.
 for(const [i,x] of spans.entries()){
  B(x,7.495,(z0+z1)/2,.051,.037,z1-z0,dark);
  if(i===0||i===26||i%2===0)B(x,7.443,(z0+z1)/2,.055,.09,z1-z0,rib);
  if(i===26)continue;
  const dx=spans[i+1]-x;
  for(let k=0;k<4;k++){
   put(panes,x+dx/2,7.514,z0+dz*(k+.5),dx-.018,dz-.015,1,0xffffff,-Math.PI/2);
   if(k===0)B(x+dx/2,7.604,z0-.041,dx-.016,.029,.06,alu)
  }
 }
 for(let k=0;k<=4;k++){
  B(0,7.456,z0+dz*k,26.72,.101,.049,rib);
  B(0,7.524,z0+dz*k,26.72,.02,.038,alu)
 }
 for(let j=-2;j<=2;j++){
  const x=j*6.33;
  B(x,7.623,-29.826,.182,.136,.201,alu);
  B(x,9.07,-26.534,.173,.26,.167,rib);
  for(const v of [-.057,.057])B(x+v,7.625,-29.939,.031,.031,.025,dark)
 }
 // Two warm slatted fields with a silver centre post. Keep the letters in front.
 for(const s of [-1,1]){
  const x=s*2.285;
  B(x,12.85,-26.487,4.42,1.78,.10,0x502e26);
  for(const i of [-1,1])B(x+i*2.17,12.85,-26.656,.065,1.79,.268,0xba7652)
 }
 B(0,12.927,-26.655,.188,2.01,.362,edge);
 // The front grille has a central mullion in each bay, with thin horizontal cappings.
 for(const s of [-1,1])for(let j=0;j<5;j++){
  const x=s*(2.45+j*4.08),y=j>2?.13:7.48;
  B(x,(y+11.72)/2,-26.512,.039,11.72-y,.066,edge);
  B(x,11.735,-26.49,3.757,.128,.138,0xe4e7e3);
  for(let k=0;k<9;k++)B(x,y+(11.72-y)*(k+.5)/9,-26.508,3.65,.025,.044,0xbfcacc)
 }
 // Thin recessed grooves and staggered joints. No rail is placed on the treads.
 for(const s of [-1,1])for(const [i,{lo,hi,y}] of treads.entries()){
  B(s*8.735,y+.0015,lo+.046,8.533,.003,.022,0x959e9d);
  if(hi-lo>.6)for(let j=1;j<=2;j++)B(s*8.735,y+.001,lo+j*.326,8.52,.0025,.011,0xadb0ac);
  for(const k of [0,1,2]){
   const x=s*(5.87+k*2.865+(i%2?.37:0));
   B(x,y-.078,lo-.002,.011,.044,.006,0x94a19f)
  }
 }
 const a=treads[21].lo,b=treads[31].hi;
 // The third hedge has a level top above the brick planter.
 for(let j=0;j<10;j++)for(let i=0;i<32;i++){
  const k=32*j+i,dx=Math.sin(k*191.73),dv=Math.sin(k*2.65);
  put(leaves,(i-15.5)*.259+.035*dx,4.115+.024*dx,a+(b-a)*(.107+.785*(j+.5)/10)+.045*dv,
      .215,.124+.024*dv,.204,[0x4a6a2a,0x455c2b,0x537535,0x496d30,0x648338][(i*7+j*j)%5],0,2*dv,.26*dx)
 }
 function batch(name,geo,mat,data,opaque=true){
  const m=new T.InstancedMesh(geo,mat,data.length);
  m.name='W01 / '+name;m.userData.artReturn=true;m.castShadow=opaque;m.receiveShadow=opaque;
  data.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});
  shape.add(m)
 }
 batch('雨棚格架与前庭石材',new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.61,metalness:.13}),trim);
 batch('花池绿篱',new T.IcosahedronGeometry(),new T.MeshStandardMaterial({roughness:.98}),leaves);
 const glass=new T.MeshStandardMaterial({color:0x86a8b6,roughness:.22,metalness:.12,opacity:.32,
  depthWrite:false,transparent:true,side:T.DoubleSide});
 glass.userData.v9ClearGlass=true;glass.forceSinglePass=true;
 batch('入口透光雨棚',new T.PlaneGeometry(),glass,panes,false)
}
