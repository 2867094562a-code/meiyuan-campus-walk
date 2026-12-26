// Shape sources: 学术礼堂_002.jpeg (south veranda), DJI_0116 at 7.3 s
// (east window rhythm and roof), 航拍湄园_028 (four pitches), z18 image.
// Existing footprint and north access are game constraints, not surveyed
// openings. Only two rows of side windows are visible in the reference.
// An upper loft is fitted within the roof. No extra playable floors here.
export function buildHeritage45(T,h){
 const group=new T.Group();
 group.position.set(h.c[0],0,h.c[1]);group.name='V7-X01';
 group.userData={source:'礼园 / 总图21对应游戏位置候选，尺寸与北门按原X01适配',noCollision:true,preclosed25:true,nativeEntry25:true,heritage45:true,solidSchedule25:[]};
 const W=14.51,D=10.035,door=h.door.p[0]-h.c[0],half=h.door.w/2;
 const wood=0x63352a,walnut=0x42251e,wood2=0x804734,stone=0xb6ae97,cap=0xada38a;
 const dark=0x282626,red=0x974731;
 let seed=5181;
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 // Repeating brick, granite and rope-tile textures in metre-based UVs.
 // Generated as raw data for the offline geometry loader as well as WebGL.
 function masonry(kind){
  const size=384,raw=new Uint8Array(size*size*4),tiles=kind===2;
  const cols=[12,4,16][kind],rows=[32,10,9][kind],step=size/cols;
  const tint=Array.from({length:rows*cols},()=>rnd()*32-16);
  const rgb=[[157,78,52],[139,137,123],[191,103,63]][kind];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const row=y*rows/size,j=Math.floor(row),v=row-j;
   const col=x/step+(tiles?0:.5*(j%2)),i=Math.floor(col),u=col-i;
   let light=tint[j*cols+i%cols]+rnd()*26-13+4*Math.sin(x*.13+y*.19);
   if(tiles)light+=Math.cos(u*6.283)*19+7*Math.sin(u*6.283)-28*Math.exp(-v*14);
   const joint=!tiles&&(u<.03||v<(kind===0?.1:.04));
   const off=(y*size+x)*4;
   for(let k=0;k<3;k++)raw[off+k]=Math.max(0,Math.min(255,Math.round(
     joint?(kind?80:191)+light*.35:rgb[k]+light)));
   raw[off+3]=255;
  }
  const map=new T.DataTexture(raw,size,size,T.RGBAFormat);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
  map.anisotropy=4;map.needsUpdate=true;return map;
 }
 const raw=Array.from({length:4},()=>({p:[],uv:[],rgb:[]}));
 function tri(kind,a,b,c){
  const q=raw[kind];
  for(const [x,y,z,u,v]of [a,b,c]){q.p.push(x,y,z);q.uv.push(u,v)}
 }
 function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
 const cube=new T.BoxGeometry(),pole=new T.CylinderGeometry(1,1,1,10),orb=new T.SphereGeometry(1,14,8);
 const obj=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3(),tmp=new T.Vector3();
 const swatch=new T.Color();
 function stamp(geo,color){
  obj.updateMatrix();swatch.set(color);
  const attr=geo.getAttribute('position'),idx=geo.index.array,q=raw[3];
  for(const n of idx){
   tmp.fromBufferAttribute(attr,n).applyMatrix4(obj.matrix);
   q.p.push(tmp.x,tmp.y,tmp.z);q.rgb.push(swatch.r,swatch.g,swatch.b);
  }
 }
 function box(color,x,y,z,w,h,d,rot=0,tilt=0){
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(tilt,rot,0,'YXZ');stamp(cube,color);
 }
 function rib(color,a,b,width,geo=cube){
  obj.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);
  dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
  obj.scale.set(width,dir.length(),width);
  obj.quaternion.setFromUnitVectors(up,dir.normalize());stamp(geo,color);
 }
 const post=(color,x,z,lo,hi,r)=>rib(color,[x,lo,z],[x,hi,z],r,pole);
 const S=0,E=1,N=2,A=3;
 const depth=[D,W,D,W];
 const at=(face,u,y,s=0)=>{
  const z=depth[face]+s;
  return [[u,y,z],[z,y,-u],[-u,y,-z],[-z,y,u]][face];
 };
 const frame=(face,color,u,y,z,w,h,d,tilt=0)=>box(color,...at(face,u,y,z),w,h,d,face*Math.PI/2,tilt);
 function panel(face,a,b,lo,hi,kind,offset=0){
  if(a>=b||lo>=hi)return;
  const p=(x,y,d=0)=>[...at(face,x,y,offset-d),x/(kind?3.36:3.72),y/(kind?3.6:3.52)];
  const A=p(a,lo),B=p(b,lo),C=p(b,hi),F=p(a,hi);
  const d=.145,aa=p(a,lo,d),bb=p(b,lo,d),cc=p(b,hi,d),ff=p(a,hi,d);
  quad(kind,A,B,C,F);quad(kind,aa,ff,cc,bb);
  quad(kind,A,F,ff,aa);quad(kind,B,bb,cc,C);
  quad(kind,A,aa,bb,B);quad(kind,F,C,cc,ff);
 }
 // Ground-level trim stays within the 0.095 m contact plane except for sills.
 function wall(face,a,b,top){
  panel(face,a,b,0,1.18,1);panel(face,a,b,1.18,top,0);
  frame(face,cap,(a+b)/2,1.195,.022,b-a,.075,.045);
  frame(face,0x79776d,(a+b)/2,.102,.034,b-a,.204,.068);
 }
 function shutter(face,u,y,w,h,shade=0,off=0){
  const add=(color,x,Y,z,ww,hh,dd,tilt=0)=>frame(face,color,x,Y,z+off,ww,hh,dd,tilt);
  const jamb=[0xb2ab94,0xc4b49b,0xb8a996][shade%3];
  add(dark,u,y,.026,w,h,.04);
  for(const k of [-1,1]){
   add(jamb,u+k*(w/2+.056),y,.056,.11,h+.21,.11);
   add(jamb,u,y+k*(h/2+.058),.058,w+.22,.116,.116);
  }
  add(cap,u,y-h/2-.115,.089,w+.37,.094,.18);
  add(walnut,u,y,.072,.068,h,.087);
  const blades=Math.round(h/.127);
  for(let i=0;i<blades;i++){
   const z=y+(i+.53)*h/blades-h/2;
   add([0x495348,0x474c40,0x66533e][shade%3],u,z,.054,w-.032,.065,.067,-.36);
  }
 }
 const eave=8.42,porchHalf=8.73;
 wall(S,-W,W,3.68);
 for(const [a,b]of [[-W,-porchHalf],[porchHalf,W]])panel(S,a,b,3.68,eave,0);
 for(const side of [E,A])wall(side,-D,D,eave);
 // The local +u axis of the north facade points west.
 const low=-door-half,high=-door+half;
 wall(N,-W,low,eave);wall(N,high,W,eave);panel(N,low,high,2.64,eave,0);
 for(const u of [low-.095,high+.095])frame(N,stone,u,1.38,0,.19,2.76,.22);
 frame(N,stone,-door,2.772,0,h.door.w+.5,.264,.28);
 frame(N,0x7d6b52,-door,2.976,.062,h.door.w+.7,.136,.38);
 // Continuous upper shell. The existing first-floor slab and entry remain clear.
 box(0x77644e,0,3.662,0,2*W,.104,2*D);
 box(0x563930,0,7.91,0,2*W,.125,2*D);
 for(const f of [S,E,N,A]){
  const w=f%2?D:W;
  frame(f,0x9f7760,0,3.64,.024,2*w,.137,.07);
  frame(f,0x703825,0,7.89,.025,2*w,.126,.056);
  frame(f,wood,0,8.29,.02,2*w,.23,.18);
 }
 // Lake-facing east wall from DJI_0116: two clear rows, a short red
 // overhang at the side recess, a pale hood above its upper window.
 for(const [i,u]of [-7.22,-2.46,6.69].entries()){
  shutter(E,u,5.68,1.26,1.65,i);
  shutter(E,u,1.96,1.17,1.37,1+i);
 }
 shutter(E,2.03,5.74,1.12,1.49,2);
 frame(E,stone,2.03,6.75,.25,1.62,.17,.59,.1);
 frame(E,walnut,2.03,1.29,.025,1.67,2.58,.045);
 for(let i=0;i<10;i++)frame(E,wood,1.29+i*.164,1.32,.058,.147,2.56,.061);
 for(const k of [-1,1])frame(E,stone,2.03+k*.93,1.38,.025,.19,2.76,.136);
 frame(E,cap,2.03,2.73,.064,2.13,.17,.162);
 frame(E,red,2.03,3.23,.54,3.12,.19,1.23,.21);
 frame(E,0xbda98b,2.03,3.13,1.11,3.17,.123,.095);
 for(const u of [.73,3.33])frame(E,wood,u,2.96,.34,.116,.165,.78);
 // Side and rear bays are inferred. Avoid windows across north access.
 for(const [u,y,w,ht]of [[-6.15,5.72,1.3,1.69],[0,5.73,1.57,1.69],[6.15,5.72,1.3,1.69],[-6.15,1.96,1.15,1.34],[6.15,1.96,1.15,1.34]])shutter(A,u,y,w,ht,1);
 for(const [i,u] of [-11.4,-5.8,0,5.8,11.4].entries())shutter(N,u,5.71,1.18,1.53,i);
 for(const u of [-11.4,-1.18,11.4])shutter(N,u,2,1.16,1.24,1);
 // The five bays read from the south: brick wings and a sheltered three-bay gallery.
 for(const k of [-1,1]){
  shutter(S,k*11.56,5.87,1.56,1.77,2);
  shutter(S,k*11.56,1.98,1.28,1.46,0);
  shutter(S,k*5.82,1.98,1.58,1.46,1);
  box(0xa79379,k*8.77,5.90,D-.97,.135,4.30,1.97);
 }
 box(wood,0,5.87,D-2.06,17.49,4.47,.16);
 box(0x683721,0,1.64,D+.027,3.41,3.18,.045);
 for(let i=-2;i<=2;i++)frame(S,walnut,i*.812,1.678,.067,.105,3.164,.079);
 for(let i=0;i<3;i++)frame(S,wood,0,.34+i*1.39,.066,3.47,.094,.072);
 for(const u of [-1.217,-.406,.406,1.217]){
  frame(S,wood2,u,1.024,.047,.572,1.071,.022);
  frame(S,wood2,u,2.412,.047,.572,1.074,.022);
 }
 for(const k of [-1,1]){
  frame(S,0x87683e,k*.176,1.534,.086,.103,.164,.029);
  frame(S,walnut,k*.176,1.52,.109,.067,.096,.024);
 }
 for(const k of [-1,1])frame(S,stone,k*1.81,1.78,.035,.232,3.56,.13);
 for(const u of [-5.82,0,5.82]){
  for(const k of [-1,1]){
   shutter(S,u+k*1.13,5.83,1.63,2.56,1,-1.966);
   box(wood2,u+k*2.32,5.82,D-1.86,.15,3.84,.16);
  }
  for(let i=0;i<16;i++){
   const x=u-2.65+i*5.30/15;
   box(wood2,x,4.37,D-.22,.081,.89,.096);
  }
 }
 for(const y of [3.88,4.83,7.11,7.84])box(y>7?wood:walnut,0,y,D-.235,17.49,y>7?.266:.147,.27);
 for(const x of [-8.61,-2.91,2.91,8.61]){
  post(0xdedcd0,x,D-.194,3.72,6.98,.145);
  post(0x938774,x,D-.194,3.698,3.985,.226);
  post(wood,x,D-.194,6.865,8.26,.19);
  for(let i=0;i<3;i++){
   box(i===1?0x445661:0x8d9fa5,x,6.785+i*.162,D-.22,.67+i*.42,.14,.74+i*.13);
   for(const k of [-1,1])box(0xc9ccca,x+k*(.23+i*.209),6.765+i*.165,D+.196,.138,.205,.172);
  }
 }
 for(let i=-19;i<=19;i++)box(0x8d5031,i*.431,7.523,D-.285,.077,.563,.13);
 // South porch in 学术礼堂_002. Centre pair hangs a little higher.
 // Five visible lanterns. The west end is hidden, and is completed symmetrically.
 for(const x of [-7.14,-4.37,-1.61,1.61,4.37,7.14]){
  const dh=Math.abs(x)<2?.192:-.083;
  const z=D-.728;
  post(0x3f2f26,x,z,6.59+dh,7.914,.026);
  obj.position.set(x,6.355+dh,z);obj.rotation.set(0,0,0);obj.scale.set(.321,.39,.321);stamp(orb,0xe9491d);
  for(const y of [5.994,6.719])post(0xb88333,x,z,y+dh-.037,y+dh+.037,.156);
  post(0xb92513,x,z,5.687+dh,5.965+dh,.046);
 }
 // Warped four-pitch geometry. Every hip samples the common boundary
 // function of both adjoining roof panels so there are no open seams.
 const roofW=W+.97,roofD=D+1.03,R=8.38;
 const H=(s,t)=>8.47+3.14*(1-t)**1.61+
     (.43+.41*(1-t)**2)*Math.abs(s)**4+.52*Math.abs(s)**14*(1-t)**4;
 const point=(side,s,t)=>{
  const w=R+(roofW-R)*t;
  return [s*w,H(s,t),side*t*roofD];
 };
 const hip=(side,s,t)=>{
  const w=R+(roofW-R)*t;
  return [side*w,H(1,t)-.435*(1-s*s)*t,s*t*roofD];
 };
 for(const k of [-1,1]){
  const under=([x,y,z,u,v])=>[x,y-.126,z,u,v];
  const main=(s,t)=>{
   const [x,y,z]=point(k,s,t);
   return [x,y,z,x/3.69,t*roofD/2.93];
  };
  const end=(s,t)=>{
   const [x,y,z]=hip(k,s,t);
   return [x,y,z,z/3.69,t*(roofW-R)/2.93];
  };
  for(const patch of [main,end]){
   const n=patch===main?40:24;
   for(let i=0;i<n;i++)for(let j=0;j<16;j++){
    const a=i*2/n-1,b=(i+1)*2/n-1,t=j/16,v=(j+1)/16;
    const p=patch(a,t),q=patch(b,t),r=patch(b,v),s=patch(a,v);
    if(j>0||patch===main){
     tri(2,p,q,r);tri(2,under(p),under(r),under(q));
    }
    tri(2,p,r,s);tri(2,under(p),under(s),under(r));
    if(j===15)quad(2,s,r,under(r),under(s));
   }
   for(let i=0;i<n;i++){
    const a=i*2/n-1,b=(i+1)*2/n-1;
    const p=patch(a,1),q=patch(b,1);
    const edge=(t,y)=>{const [x,h,z]=patch(t,1);return [x,h+y,z]};
    rib(0x77432b,edge(a,-.052),edge(b,-.052),.145);
    rib(0x59352b,edge(a,-.192),edge(b,-.192),.204);
    const strip=(t,y)=>{const [x,h,z]=patch(t,1);return [x,y,z]};
    rib(0x613924,strip(a,8.115),strip(b,8.115),.179);
    const soffit=(v,h)=>[v[0],h,v[2],(v[0]+v[2])/3.72,h/3.52];
    const A=soffit(p,p[1]-.045),B=soffit(q,q[1]-.045),C=soffit(q,8.144),F=soffit(p,8.144);
    const inset=([x,y,z,u,v])=>[x*(1-.08/roofW),y,z*(1-.08/roofD),u,v];
    const [aa,bb,cc,ff]=[A,B,C,F].map(inset);
    quad(0,A,B,C,F);quad(0,aa,ff,cc,bb);quad(0,A,aa,bb,B);quad(0,F,C,cc,ff);
   }
  }
  for(const side of [-1,1]){
   const seam=(j,r)=>{
    const t=j/22,[x,y,z]=point(side,k,t);
    return [x+k*.125*t**12,y+r+.33*t**12,z+.17*side*t**12];
   };
   for(let j=0;j<22;j++){
    rib(0xa24f35,seam(j,.062),seam(j+1,.062),.173,pole);
    rib(0x713b2c,seam(j,.197),seam(j+1,.197),.066,pole);
   }
  }
  for(let j=0;j<44;j++){
   const x=(j+.5)*2*roofW/44-roofW;
   const y=H(x/roofW,1);
   box(wood,x,8.04,k*(D+.432),.134,.137,.948);
   box(0x9a5740,x,y-.02,k*(roofD+.043),.192,.111,.193);
  }
  for(let j=0;j<28;j++){
   const z=(j+.5)*2*roofD/28-roofD;
   box(wood,k*(W+.42),8.04,z,.94,.133,.139);
  }
 }
 box(0x50342a,0,8.09,0,roofW*2,.11,roofD*2);
 for(let i=0;i<60;i++){
  const ridge=(j,dy)=>[R*(j/30-1),H(j/30-1,0)+dy,0];
  rib(0xb26a47,ridge(i,.133),ridge(i+1,.133),.325);
  rib(0x79442f,ridge(i,.346),ridge(i+1,.346),.123,pole);
 }
 for(const sign of [-1,1]){
  for(let i=0;i<9;i++){
   const tip=t=>[sign*(R-.073+.25*t),H(1,0)+.12+.56*t,0];
   rib(0x79442f,tip(i/9),tip((i+1)/9),.189-.017*i,pole);
  }
 }
 // One accessible room only. Interior joinery and lights are a game study,
 // kept off the original door path and the playable floor.
 for(const sign of [-1,1]){
  for(let i=-4;i<=4;i++)if(sign>0||Math.abs(i*3.12-door)>half+.17)box(wood,i*3.12,1.79,sign*(D-.192),.127,3.58,.12);
  for(let i=-2;i<=2;i++)box(wood,sign*(W-.192),1.79,i*3.12,.12,3.58,.127);
 }
 for(let i=-4;i<=4;i++)box(walnut,i*3.12,3.443,0,.198,.314,D*2-.29);
 for(let i=-2;i<=2;i++)box(wood,0,3.234,i*3.12,W*2-.29,.117,.133);
 for(const [k,s]of raw.entries()){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(s.p,3));
  if(k===3)geo.setAttribute('color',new T.Float32BufferAttribute(s.rgb,3));
  else geo.setAttribute('uv',new T.Float32BufferAttribute(s.uv,2));
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({roughness:k===2?.79:.91,side:T.DoubleSide,
   ...(k===3?{vertexColors:true}:{map:masonry(k)})});
  const mesh=new T.Mesh(geo,mat);
  mesh.name='X01-'+['red-brick','stone','tile','timber'][k];
  mesh.userData.closedVolume25=true;
  group.userData.solidSchedule25.push({k:k<2?'body':k===2?'roof':'timber',count:s.p.length/9});
  mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);
 }
 cube.dispose();pole.dispose();orb.dispose();
 return group;
}
