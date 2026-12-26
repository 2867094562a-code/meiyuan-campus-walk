// Plan 20, 航拍 / DJI_0272 00:02, 生态文明展示馆_002…034.
// Satellite-derived pose; the building, roof, terrace and grades are fits,
// not a measured survey. The two occupied halls stay behind the shut doors
// in 012; the portico is reachable and the courtyard has an actual sky gap.
const X=-60.8,Z=-33.2,A=17*Math.PI/180,C=Math.cos(A),D=Math.sin(A);
const deck=5.08,porch=5.23,lip=18.8,stairEnd=23.3,rise=.151;
const tree=[-12.75,14.35],tables=[[-7.6,16.5],[-4.65,16.5],[4.45,15.8]];
export function taiheWorld45(u,v){return [X+C*u+D*v,Z-D*u+C*v]}
const uv=(x,z)=>[(x-X)*C-(z-Z)*D,(x-X)*D+(z-Z)*C];
const near=(x,z,r=0)=>Math.abs(x-X)<26+r&&Math.abs(z-Z)<29+r;
const pads=[[-6.3,6.3,-10.8,lip],[-16,-6.3,9.95,lip],[-9.65,-6.3,-2.2,9.95]];
const rails=[[-16,lip,-1,lip],[3,lip,6.3,lip],[6.3,lip,6.3,-6.3],
 [-16,9.95,-16,lip],[-16,9.95,-9.65,9.95],[-9.65,9.95,-9.65,-2.2],
 [-9.65,-2.2,-6.3,-2.2],[-6.3,-2.2,-6.3,-6.3]];
const inside=(u,v,r=0)=>pads.some(([a,b,c,d])=>u>=a-r&&u<=b+r&&v>=c-r&&v<=d+r);
export function taiheReserve45(x,z,r=0){
 if(!near(x,z,r))return false;
 const [u,v]=uv(x,z);
 return inside(u,v,r+.35)||(u>=-1.5-r&&u<=3.5+r&&v>lip&&v<24.8+r)||
  Math.hypot(u-tree[0],v-tree[1])<5.8+r;
}
export function taiheFloor45([x,z],S){
 if(!near(x,z))return 0;
 const [u,v]=uv(x,z);
 let h;
 if(inside(u,v))h=Math.abs(u)<=4.64&&v>=-10&&v<=10?porch:deck;
 else if(v>lip&&v<=stairEnd&&u>=-1&&u<=3)
   h=deck-rise*Math.min(9,Math.ceil((v-lip)/.50));
 else return 0;
 return Math.max(0,h-(S.grade22?.at(x,z)??0));
}
export function taiheBlocks45([x,z],y,H=1.72,r=.3){
 if(!near(x,z)||y+H<-.02||y>11)return false;
 const [u,v]=uv(x,z);
 const hit=(a,b,c,d)=>Math.hypot(Math.max(0,Math.min(a,b)-u,u-Math.max(a,b)),
                            Math.max(0,Math.min(c,d)-v,v-Math.max(c,d)))<r+.001;
 if(hit(-4.64,4.64,-10,8.12))return true;
 for(const k of [-1,1]){
  if(hit(k*4.35,k*4.64,8,10))return true;
  for(const z of [8.3,9.53])if(Math.hypot(u-1.95*k,v-z)<.21+r)return true;
 }
 if(Math.hypot(u-tree[0],v-tree[1])<r+1.45)return true;
 for(const [a,b]of tables)if(hit(a-1.04,a+1.04,b-.4,b+.4))return true;
 for(const [a,b,c,d] of rails)if(hit(Math.min(a,c)-.04,Math.max(a,c)+.04,Math.min(b,d)-.04,Math.max(b,d)+.04))return true;
 for(const u0 of [-1,3])if(hit(u0-.045,u0+.045,lip,stairEnd))return true;
 return false;
}

export function buildTaihe45(T,S,scene){
 const root=new T.Group();root.name='太和生态文明展示馆';root.rotation.y=A;
 root.position.set(X,0,Z);scene.add(root);
 const add=(mesh,label)=>{mesh.name='太和 / '+label;mesh.userData.absolute22=true;mesh.receiveShadow=true;root.add(mesh);return mesh};
 const at=(u,v)=>S.grade22.at(...taiheWorld45(u,v));
 const object=new T.Object3D(),cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,12);
 const leaf=new T.PlaneGeometry(1,1),bins=new Map();
 const up=new T.Vector3(0,1,0),dir=new T.Vector3();
 const batch=(geo,color)=>{
  object.updateMatrix();
  if(!bins.has(geo))bins.set(geo,[]);
  bins.get(geo).push([object.matrix.clone(),new T.Color(color)]);
 };
 function box(color,x,y,z,w,h,d,angle=0){
  object.position.set(x,y,z);object.scale.set(w,h,d);object.rotation.set(0,angle,0);
  batch(cube,color);
 }
 function rod(color,a,b,r,geo=round){
  object.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);
  dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
  object.scale.set(r,dir.length(),r);object.quaternion.setFromUnitVectors(up,dir.normalize());
  batch(geo,color);
 }
 const post=(color,x,z,y,Y,r)=>rod(color,[x,y,z],[x,Y,z],r);
 const wood=0x773f34,door=0x744238,red=0x9f453c,stone=0xb8aa92,grey=0x868379;
 const rand=i=>{let n=Math.sin(i*124.511+18.715)*918.703;return n-Math.floor(n)};
 function canvas(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  paint(c.getContext('2d'),w,h);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  map.wrapS=map.wrapT=T.RepeatWrapping;return map;
 }
 function blockMap(kind){
  const [cols,rows,w,h,base]=kind===0?[10,25,3.2,2.8,[151,64,44]]:
   kind===1?[4,8,3.2,2.8,[151,145,129]]:[15,15,3,3,[172,165,154]];
  const map=canvas(512,512,(g,W,H)=>{
   g.fillStyle=['#e4c9ab','#635f54','#7b7873'][kind];g.fillRect(0,0,W,H);
   for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
    const v=Math.floor(rand(i+j*97)*37-17),x=W/cols*(i+(kind===2?0:j%2/2)),y=H/rows*j;
    g.fillStyle='rgb('+base.map(q=>q+v).join(',')+')';g.fillRect(x+1,y+1,W/cols-1.6,H/rows-1.7);
    g.fillStyle='#ffffff23';g.fillRect(x+1,y+1,W/cols-1.6,1.4);
   }
   for(let i=0;i<20000;i++){
    g.fillStyle=i%2?'#35251a20':'#fff6ca28';
    g.fillRect(rand(i)*W,rand(i+393)*H,1+rand(i+639)*1.9,1.4);
   }
  });
  return [map,w,h];
 }
 const surfaces=[blockMap(0),blockMap(1),blockMap(2)],faces=surfaces.map(()=>({p:[],t:[]}));
 function panel(kind,a,b,c,d){
  const {p,t}=faces[kind],[,w,h]=surfaces[kind];
  for(const [x,y,z] of [a,b,c,a,c,d]){
   p.push(x,y,z);
   t.push((kind===2?x:x+z)/w,(kind===2?z:y)/h);
  }
 }
 function flush(kind,name){
  const {p,t}=faces[kind],g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(t,2));g.computeVertexNormals();
  add(new T.Mesh(g,new T.MeshStandardMaterial({map:surfaces[kind][0],side:T.DoubleSide,roughness:.93})),name);
 }
 function painted(label,x,y,z,w,h,paint,aspect=4){
  const width=aspect<1?144:768;
  const map=canvas(width,Math.round(width/aspect),paint);
  const m=add(new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.83})),label);
  m.position.set(x,y,z);return m;
 }
 // At the raised perimeter, take the lowest sampled grade including both ends.
 function pad(a,b,c,d,y){
  let bottom=Infinity;
  for(let u=a;u<=b+.99;u++)for(let v=c;v<=d+.99;v++)bottom=Math.min(bottom,at(Math.min(u,b),Math.min(v,d))-.11);
  box(0x938a7d,(a+b)/2,(bottom+y)/2-.008,(c+d)/2,b-a,y-bottom-.016,d-c);
  panel(2,[a,y,c],[a,y,d],[b,y,d],[b,y,c]);
 }
 for(const row of pads)pad(...row,deck);
 for(let i=0;i<9;i++){
  const v=lip+.5*i,y=deck-rise*(i+1);
  box(0xafaa9c,1,(y+3.42)*.5,v+.25,4,y-3.42,.5);
  box(0x938f86,1,y-.037,v+.471,4,.074,.061);
 }
 for(const x of [-1.02,3.02]){
  for(const i of [0,3,6,9])post(wood,x,lip+i*.5,deck-i*rise-.13,deck-i*rise+.91,.043);
  rod(wood,[x,deck+.91,lip],[x,deck-9*rise+.91,stairEnd],.049);
 }
 for(const [a,b,c,d] of rails){
  const count=Math.ceil(Math.hypot(c-a,d-b)/.21);
  for(const y of [.12,.83,.99])rod(0x453126,[a,deck+y,b],[c,deck+y,d],.037,cube);
  for(let i=0;i<=count;i++)post(0x453126,a+(c-a)*i/count,b+(d-b)*i/count,deck,deck+1.03,i%8?.017:.045);
 }
 painted('木兰溪主题展墙',-8.52,deck-.608,lip+.015,14.9,1.19,(g,w,h)=>{
  g.fillStyle='#e4e1d4';g.fillRect(0,0,w,h);
  g.fillStyle='#4e4938';g.font='bold 24px SimSun,serif';g.fillText('木兰溪',14,34);
  g.strokeStyle='#2877b5';g.lineWidth=8;g.beginPath();g.moveTo(99,12);
  for(let x=100;x<770;x+=2)g.lineTo(x,h*.54+Math.sin(.032*x)*12+Math.cos(.069*x)*6);
  g.stroke();
  for(let i=1;i<13;i++){
   g.fillStyle=['#697e62','#94a4aa','#854e37'][i%3];g.beginPath();g.arc(72+54*i,i%2?12:h-11,8,0,6.29);g.fill();
  }
 },12);
 box(0x948574,0,deck+.063,0,9.28,.126,20);
 box(stone,0,porch-.082,9.979,9.15,.14,.042);
 box(0x965e47,0,porch-.012,0,9.24,.024,20);
 const eave=porch+3.8;
 const roofHeight=(x,t)=>eave+.06+1.28*(1-t)**1.52+(.11+.48*(1-t)**2)*(Math.abs(x)/5.06)**4;
 // Full-height gables. Narrow central doors flank the actual opening in the roof.
 for(const k of [-1,1]){
  for(const [a,b] of [[-10,-.76],[.76,10]]){
   const x=4.64*k;
   box(0xdfd0b6,x-k*.13,porch+1.84,(a+b)/2,.251,3.68,b-a);
   for(let i=0;i<28;i++){
    const v=a+(b-a)*i/28,V=a+(b-a)*(i+1)/28;
    const high=z=>roofHeight(x,Math.min(1,Math.abs(Math.abs(z)-6.06)/4.22))-.07;
    const y=porch+1.02;
    panel(1,[x,porch,v],[x,porch,V],[x,y,V],[x,y,v]);
    panel(0,[x,y,v],[x,y,V],[x,high(V),V],[x,high(v),v]);
   }
  }
  box(door,4.5*k,porch+1.17,0,.21,2.34,1.52);
  box(0xc4baa1,4.5*k,porch+2.44,0,.34,.20,1.72);
  box(0xa0553b,4.5*k,porch+3.12,0,.27,1.2,1.52);
  for(const z of [8.3,9.53]){
   post(0xcbbea6,k*1.95,z,porch,porch+2.8,.148);
   post(stone,k*1.95,z,porch,porch+.17,.24);
   post(0x978f82,k*1.95,z,porch+.17,porch+.24,.194);
   post(wood,k*1.95,z,porch+2.79,eave,.164);
   for(const [w,y]of [[.95,3.11],[1.2,3.28],[1.52,3.45]])box(wood,k*1.95,porch+y,z,w,.17,.24);
  }
  for(const z of [-8.9,-4.3,-1.86,1.86,5.95]){
   post(wood,k*1.86,z,porch,eave,.142);
   post(stone,k*1.86,z,porch,porch+.24,.22);
  }
  // Covered side aisles flank a clear 3.5 x 3.6 m sky opening.
  const x1=1.75*k,x2=4.86*k;
  for(let j=0;j<25;j++){
   const z=-2.25+j*.18;
   rod(j%2?0x965444:0x794437,[x1,eave-.05,z],[x2,eave+.05,z],.109);
  }
  box(wood,3.3*k,eave-.21,0,3.19,.16,4.5);
  box(wood,k*1.86,eave-.31,0,.2,.21,6.5);
 }
 // Dark timber, two leaves visible on the closed front in 012.
 box(wood,0,porch+1.875,8,8.86,3.75,.2);
 // Sun-bleached red lacquer with a darker open joint between the two leaves.
 const lacquer=canvas(768,1024,(g,w,h)=>{
  const colors=['#b07872','#ad746e','#aa716a','#a87773','#a27071'];
  g.fillStyle='#633138';g.fillRect(0,0,w,h);
  for(let j=0;j<8;j++){
   g.fillStyle=colors[j%5];g.fillRect(j*96+2,0,94,h);
   for(let i=0;i<138;i++){
    const a=rand(j*331+i),b=rand(i*911+j+933),x=j*96+2+93*a;
    g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x-7*b,321,x+4*b,825,x+3*b,h);
    g.strokeStyle=i%3?'rgba(65,31,39,.062)':'rgba(255,211,190,.088)';
    g.lineWidth=.6+b*1.7;g.stroke()
   }
  }
  for(let i=0;i<2800;i++){
   const x=rand(i*217)*w,y=rand(i*697)*h;
   g.fillStyle=i%2?'#e9b39738':'#54262e29';g.fillRect(x,y,1,1+rand(i)*6)
  }
 });
 const planks=add(new T.Mesh(new T.PlaneGeometry(8.61,2.88),
  new T.MeshStandardMaterial({map:lacquer,roughness:.74,metalness:.012})),'正立面木扇');
 planks.position.set(0,porch+1.44,8.124);
 box(0x5b3028,0,porch+1.42,8.136,.022,2.84,.024);
 box(0x9f6254,0,porch+2.92,8.154,8.73,.129,.116);
 for(const k of [-1,1]){
  box(0x8f6558,k*2.685,porch+1.415,8.151,3.33,.093,.087);
  box(0x8e8a78,k*2.688,porch+.124,8.19,3.31,.248,.158);
  for(const x of [.075,.862,1.093,2.222,2.475,3.299,3.552,4.139])
    box(0xb17b68,k*x,porch+1.456,8.135,.028,2.751,.024);
  for(const y of [.156,2.771])box(0x986255,k*.467,porch+y,8.148,.854,.068,.047);
  box(0x74513a,k*1.03,porch+2.07,8.227,.149,1.33,.058);
  for(const y of [1.459,2.688])box(0xb79354,k*1.03,porch+y,8.26,.117,.024,.02);
  rod(0xb48b4e,[k*.55,porch+3.035,8.07],[k*.55,porch+3.035,8.29],.077);
  box(0x786c5a,k*4.23,porch+.57,8.978,.24,1.147,1.76)
 }
 for(const k of [-1,1]){
  for(const x of [.96,2.34,3.42])box(wood,x*k,porch+1.44,8.15,.11,2.88,.12);
  box(stone,k*.92,porch+.22,8.29,.28,.44,.32);
  box(0xb38953,k*1.50,porch+1.88,8.186,.62,.41,.038);
  painted('馆牌',k*1.50,porch+1.88,8.207,.59,.39,(g,w,h)=>{
   g.fillStyle=k<0?'#f2d588':'#d6b599';g.fillRect(0,0,w,h);
   g.fillStyle='#43311e';g.textAlign='center';g.font='bold 63px SimSun,serif';
   if(k<0)g.fillText('湄洲湾职业技术学院',w/2,h*.31);
   g.font='bold 93px KaiTi,serif';g.fillText(k<0?'博 物 馆':'霞楼太和庙',w/2,h*.65);
  },1.5);
  const side=k*4.64,inner=k*4.255;
  for(const [kind,y,Y] of [[1,porch,porch+1.02],[0,porch+1.02,porch+2.68]]){
   panel(kind,[side,y,10.007],[inner,y,10.007],[inner,Y,10.007],[side,Y,10.007]);
  }
  for(let j=0;j<8;j++){
   const c=t=>[k*4.446,porch+2.64+t*1.1,9.98-.126*Math.sin(t*4.02)];
   rod(j===0||j===7?0x526476:stone,c(j/8),c((j+1)/8),.376,cube);
  }
  box(stone,k*4.455,porch+.108,9.97,.515,.24,.42);
  box(0x8d564b,3.16*k,porch+1.34,8.15,2.17,.108,.11);
  painted('石柱楹联',1.95*k,porch+1.89,9.68,.218,1.48,(g,w,h)=>{
   g.fillStyle='#c4baa3';g.fillRect(0,0,w,h);
   g.fillStyle='#38342a';g.textAlign='center';g.font='bold 108px KaiTi,serif';
   [...(k<0?'西望梧崗起鳳毛':'東來宮闕環龍目')].forEach((s,j)=>g.fillText(s,w/2,h*(j+.8)/7));
  },.153);
 }
 box(wood,0,porch+3.42,9.54,9.41,.29,.38);
 box(0x63301f,0,porch+3.08,9.75,2.48,.64,.11);
 painted('太和生态文明展示馆匾额',0,porch+3.08,9.81,2.39,.568,(g,w,h)=>{
  g.fillStyle='#211922';g.fillRect(0,0,w,h);
  g.strokeStyle='#a67f37';g.lineWidth=10;g.strokeRect(6,6,w-12,h-12);
  g.strokeStyle='#c7a356';g.lineWidth=2;g.strokeRect(16,16,w-32,h-32);
  g.fillStyle='#e1b15f';g.font='bold 76px KaiTi,STKaiti,serif';g.textAlign='center';
  g.fillText('太和生态文明展示馆',w/2,h*.65,w-78);
 },4.21);
 box(0x9e5139,0,porch+1.87,-9.87,9.2,3.74,.25);
 panel(0,[-4.64,porch,-10],[4.64,porch,-10],[4.64,eave,-10],[-4.64,eave,-10]);
 for(let i=-9;i<=9;i++)box(wood,i*.139,porch+1.63,-2.4,.045,3.26,.10);
 const disc=add(new T.Mesh(new T.CircleGeometry(.54,32),new T.MeshStandardMaterial({color:0xb4bfca,side:T.DoubleSide})),'圆窗屏风');
 disc.position.set(0,porch+1.74,-2.335);
 box(0x574638,0,porch+.07,0,1.82,.14,2.7);
 for(const k of [-1,1]){
  box(grey,.98*k,porch+.1,0,.16,.2,3.01);
  box(grey,0,porch+.1,1.43*k,1.82,.2,.16);
 }
 // Each tile course runs from the rising ridge down to the curled eave.
 // Hollow space remains between the front and rear halls, without a cover.
 const p=[],rgb=[];
 for(const z0 of [-6.06,6.06]){
  for(const sign of [-1,1]){
   const point=(i,j)=>{
    const x=10.12*(i/336-.5),t=j/16,y=roofHeight(x,t);
    return [x,y+.054*Math.cos(i*Math.PI/3)+.011*(j%2),z0+sign*4.22*t];
   };
   for(let i=0;i<336;i++)for(let j=0;j<16;j++){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
    const color=new T.Color([0x8c4e3a,0x9a5540,0x864730,0x713c30,0x985a43][Math.floor(rand(Math.floor(i/6)*48+j)*5)]);
    color.multiplyScalar(.85+.13*Math.cos((i+.5)*Math.PI/3));
    for(const q of [a,b,c,a,c,d]){p.push(...q);rgb.push(color.r,color.g,color.b)}
   }
   for(let i=0;i<56;i++){
    const x=(i+.5)*10.12/56-5.06;
    rod(i%3?0x675046:0x715947,[x,roofHeight(x,1)-.032,z0+sign*4.12],[x,roofHeight(x,1)-.032,z0+sign*4.27],.076);
   }
   for(const j of [0,3,6,9,12,15]){
    const t=j/16;
    box(wood,0,roofHeight(0,t)-.165,z0+sign*t*4.22,9.96,.172,.16);
   }
   for(const k of [-1,1]){
    for(let i=0;i<16;i++){
     const x=k*4.68,a=i/16,b=(i+1)/16;
     const pos=(t,f)=>[x,roofHeight(x,t)+f,z0+sign*4.22*t];
     rod(0x86796a,pos(a,.06),pos(b,.06),.102);
     rod(wood,pos(a,-.13),pos(b,-.13),.145,cube);
    }
    const x=k*4.74;
    const curve=(t,r)=>[x,roofHeight(x,.47+.49*t)+.13+.41*(2*t-1)**4+r,z0+sign*(2.0+2.12*t)];
    for(let i=0;i<18;i++){
     const a=i/18,b=(i+1)/18;
     for(const [col,r,w]of [[0x918474,0,.089],[0x834532,.114,.065],[0x625d51,.208,.061]])
      rod(col,curve(a,r),curve(b,r),w);
    }
   }
  }
  // Plastered ridge bed, cobalt trim and pierced red ceramic band.
  const ridge=(u,h)=>[u*5.18,roofHeight(u*5.06,0)+h+.59*Math.abs(u)**17,z0];
  for(let i=0;i<64;i++){
   const a=i/32-1,b=a+1/32;
   for(const [col,h,r] of [[0x918777,.094,.235],[0x40567a,.32,.15],[0x9c9381,.475,.2],[0x5d574d,.614,.088]])
    rod(col,ridge(a,h),ridge(b,h),r,cube);
   for(const k of [-1,1]){
    const face=(t,h)=>{const q=ridge(t,h);q[2]+=k*.084;return q};
    if(i>4&&i<59&&i%18>1){
     rod(0xb66c4b,face(a,.24),face((a+b)/2,.421),.029);
     rod(0xad5c3e,face((a+b)/2,.421),face(b,.24),.029);
    }
   }
  }
  for(const k of [-1,1])for(let j=0;j<8;j++){
   const tip=t=>[k*(5.12+t*.44),roofHeight(5.06,0)+.82+.68*t,z0];
   rod(0x696454,tip(j/8),tip((j+1)/8),.104-.010*j);
  }
 }
 const roof=new T.BufferGeometry();
 roof.setAttribute('position',new T.Float32BufferAttribute(p,3));
 roof.setAttribute('color',new T.Float32BufferAttribute(rgb,3));roof.computeVertexNormals();
 add(new T.Mesh(roof,new T.MeshStandardMaterial({roughness:.85,side:T.DoubleSide,vertexColors:true})),'前后殿弧面瓦垄');
 flush(0,'红砖山墙');flush(1,'青石勒脚');flush(2,'院坪方砖');
 // Broad mature tree and shaded café seating on the raised south terrace.
 const [tx,tz]=tree,bark=0x574537;
 const crown=(x,y,z,w,h,d,i)=>{
  for(let j=0;j<5;j++){
   const a=i+j*2.39,r=.6+.25*rand(i+j);
   object.position.set(x+Math.cos(a)*r*w,y+h*(rand(i*j+27)-.4),z+Math.sin(a)*r*d);
   object.scale.set(w*1.49,h*2.12,d);
   object.rotation.set(.5+Math.sin(a)*.7,a*2.1,.4*Math.cos(i+j));
   batch(leaf,[0x7c9a55,0x637f47,0xa0b961,0x869c55,0x69883a,0x95ad65][(i+j)%6]);
  }
 };
 box(0x5e6443,tx,deck+.052,tz,3,.104,3);
 for(let i=0;i<9;i++){
  const a=i*2.39,s=Math.sin(a),c=Math.cos(a),x=tx+.46*c,z=tz+.46*s;
  const fork=[x+.65*c,deck+2.2+rand(i)*1.92,z+.65*s];
  rod(bark,[x,deck,z],fork,.207+rand(i+22)*.13);
  rod(0x483927,[x,deck+1.5,z],[tx+1.35*c,deck+.03,tz+1.35*s],.152);
  for(let j=0;j<3;j++){
   const h=4.92+rand(i+57*j)*3.62,r=2.1+rand(i+j*39)*2.8,t=a+.43*(j-1);
   const tip=[tx+r*Math.cos(t),deck+h,tz+r*Math.sin(t)];
   rod(bark,fork,tip,.101);
   for(let n=0;n<6;n++){
    const idx=i*100+j*8+n,b=idx*2.83;
    const q=[tip[0]+Math.cos(b)*1.66,tip[1]+rand(idx)*1.88-.58,tip[2]+Math.sin(b)*1.66];
    rod(0x50422d,tip,q,.041);
    crown(...q,1.2+rand(idx)*.74,.85+rand(idx+12)*.5,1.3+rand(idx+24)*.73,idx);
   }
  }
 }
 for(let i=0;i<19;i++)crown(rand(42+i)*1.36-.68,porch+.30+rand(15+i)*.34,rand(31+i)*2.04-1.02,.19,.39,.19,i);
 for(const [x,z]of tables){
  const metal=0x292727;
  post(metal,x,z,deck,deck+.71,.056);post(metal,x,z,deck+.70,deck+.753,.405);
  for(const side of [-1,1]){
   const u=x+side*.734;
   for(const k of [-1,1]){
    post(metal,u+side*.2,z+.21*k,deck,deck+.873,.022);
    post(metal,u-side*.2,z+.21*k,deck,deck+.45,.022);
   }
   box(0xb68341,u,deck+.46,z,.46,.043,.465);
   for(let i=0;i<3;i++)box(0xac7938,u+side*.2,deck+.61+i*.105,z,.032,.084,.42);
  }
 }
 const canopyMap=canvas(256,256,(g,w,h)=>{
  for(let i=0;i<33;i++){
   const x=128+(rand(i+215)-.5)*211,y=128+(rand(i*181)-.5)*178;
   g.beginPath();g.strokeStyle='#45462b';g.lineWidth=1;g.moveTo(128,158);g.lineTo(x,y);g.stroke();
   for(let j=0;j<31;j++){
    const k=33*i+j,t=rand(k)*6.28,d=rand(k+25)*24;
    g.fillStyle=['#abc285','#cddd95','#ced994','#799855','#dbeaac'][k%5];
    g.beginPath();g.ellipse(x+Math.cos(t)*d,y+Math.sin(t)*d,2+rand(k+59)*3.15,5+rand(k+73)*5.23,t,0,6.29);g.fill();
   }
  }
 });
 const shadeMap=canvas(128,128,(g,w,h)=>{
  const fill=g.createRadialGradient(64,64,0,64,64,64);fill.addColorStop(0,'#202419a8');
  fill.addColorStop(.66,'#23301f59');fill.addColorStop(1,'#26311c00');g.fillStyle=fill;g.fillRect(0,0,w,h);
 });
 const shade=add(new T.Mesh(new T.PlaneGeometry(11.85,8.71),new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false})),'古树下阴影');
 shade.rotation.x=-Math.PI/2;shade.position.set(-10.04,deck+.009,14.36);
 const mats=new T.MeshLambertMaterial({side:T.DoubleSide,map:canopyMap,alphaTest:.43});
 for(const [geo,rows]of bins){
  const m=add(new T.InstancedMesh(geo,geo===leaf?mats:new T.MeshStandardMaterial({roughness:.91}),rows.length),
   geo===leaf?'前场树冠和天井植物':geo===cube?'砌体和木作':'廊柱、瓦当与树干');
  rows.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)});
 }
 return root;
}
