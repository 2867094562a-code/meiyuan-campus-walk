// The measured net spans and total length come from the college's 2026-06-15
// 湄园保留古建——渡槽. Axis from the z18 satellite trace + masterplan #19.
// Unsurveyed details (abutment and pier widths, order, elevation, basin and
// stair proportions) are fitted to 问渠 004/006/009/013/015/027/028.
const ox=437.7608559347046, oz=-36.4425726901399;
const dx=.333615323854485, dz=-.9427092954296501;
export const aqueductWorld45=(s,r=0)=>[ox+dx*s-dz*r,oz+dz*s+dx*r];
export const aqueductLocal45=(x,z)=>[(x-ox)*dx+(z-oz)*dz,(z-oz)*dx-(x-ox)*dz];
export function aqueductReserve45(x,z,pad=0){
 const [s,r]=aqueductLocal45(x,z);
 return (s>=-pad&&s<=210+pad&&Math.abs(r)<=1.2+pad) ||
        (s>=basin.a-pad&&s<=basin.b+pad&&r>=basin.west-pad&&r<=basin.east+pad);
}
const abutment=3.8,crest=14.6,spring=10.05,depth=1.6,half=depth/2;
export const spans45=[];
for(let i=0,a=abutment;i<27;i++){
 const width=i<2?7:i<13?10:3,b=a+width,end=b+(i<13?1.8:1.2);
 spans45.push({a,b,end,width,arch:i<13});a=end;
}
const basin={a:5,b:60,west:-5.5,east:10};
const lowerSpring=7.22,lowerRise=2.04,beamBottom=crest-1.32;
function circle(span,rise){
 const half=span.width/2,radius=(half*half+rise*rise)/(2*rise);
 return {radius,x:span.a+half,offset:rise-radius,theta:Math.asin(half/radius)};
}
function archY(span,rise,x){
 const c=circle(span,rise);
 return c.offset+Math.sqrt(Math.max(0,c.radius*c.radius-(x-c.x)**2));
}
function profile(S){
 const at=(s,r)=>S.grade22?.at(...aqueductWorld45(s,r))??0;
 let high=-Infinity,low=Infinity;
 for(let x=basin.a;x<=basin.b;x+=.5)for(let r=basin.west;r<=basin.east;r+=.5){
  const y=at(x,r);
  high=Math.max(y,high);low=Math.min(y,low);
 }
 return {at,water:high+.13,floor:low-.15};
}
function oldBlock(p){
 if(p.x!==278&&p.x!==278.65)return false;
 const n=(p.z+164)/6.4;
 return (p.role==='masonry'&&p.x===278&&n>=0&&n<=12.00001&&Math.abs(n-Math.round(n))<1e-6)||
        (p.role==='poolArtwork'&&p.x===278.65&&p.z===-112.8);
}
export function aqueductCollision45(S){
 const source=S.propBlocks??[];
 if(!source.some(oldBlock))return {omit:()=>false,blocked:()=>false};
 const {water}=profile(S);
 // Keep the scene and the gate basins immutable. The pier, water and stair
 // volumes are oriented along the same line as the rendered cross sections.
 return {omit:oldBlock,blocked(p,y,H,R){
  if(p[0]<429||p[0]>511||p[1]>-30||p[1]<-237)return false;
  const [s,r]=aqueductLocal45(...p);
  if(s< -R||s>210+R)return false;
  const bottom=y+(S.grade22?.at(...p)??0),top=bottom+H;
  if(s>basin.a-R&&s<basin.b+R&&r>basin.west-R&&r<basin.east+R){
   if(bottom<water+.30)return true;
   if(s>16.9-R&&s<29.4+R&&r> -4.4-R&&r< -1.6+R&&bottom<water+6.52)return true;
   if(s>27.2-R&&s<29.4+R&&r> -2-R&&r<9+R&&bottom<water+6.52&&top>water+5.0)return true;
  }
  if(Math.abs(r)>half+R+.055||bottom>=crest+2.1)return false;
  if(Math.abs(s-11.7)<R+.35&&bottom<crest+1.95&&top>crest-.25)return true;
  if(s<abutment+R)return bottom<9.1+.42*s;
  const span=spans45.find(b=>s<b.end+R)??spans45[26];
  if(s>=span.b-R||s<=span.a+R)return bottom<crest;
  if(!span.arch)return top>beamBottom&&bottom<crest;
  const nearEdge=Math.max(span.a,Math.min(span.b,s+(s<(span.a+span.b)/2?-R:R)));
  if(span.width===7){
   const lo=lowerSpring+archY(span,lowerRise,nearEdge);
   if(top>lo&&(span===spans45[0]||bottom<lo+.43))return true;
  }
  return top>spring+archY(span,span.width===7?2.88:3.15,nearEdge)&&bottom<crest;
 }};
}

function stoneMap(T){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');let state=20260615;
 const rnd=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
 g.fillStyle='#514d46';g.fillRect(0,0,512,512);
 for(let j=0;j<16;j++)for(let i=-1;i<6;i++){
  const x=(i+(j%2)*.5)*512/6,y=j*32,u=118+Math.floor(rnd()*42);
  g.fillStyle='rgb('+(u+4)+','+u+','+(u-9)+')';g.fillRect(x+.7,y+.9,84,30.4);
  g.fillStyle='#fff6db54';g.fillRect(x+.75,y+.8,82,1.45);
  g.fillStyle='#211e1940';g.fillRect(x+1,y+29,82,2);
 }
 for(let i=0;i<33000;i++){
  const x=512*rnd(),y=512*rnd(),r=i<200?22*rnd():1.2*rnd();
  g.fillStyle=i<200?'#1e231d1e':(rnd()<.43?'#fff8ed35':'#100f0d36');
  g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill();
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
export function buildAqueduct45(T,root,S){
 const group=new T.Group();group.name='问渠广场 / 保留渡槽';
 group.position.set(ox,0,oz);group.rotation.y=Math.atan2(-dz,dx);root.add(group);
 const {at,water,floor}=profile(S),cube=new T.BoxGeometry(),tmp=new T.Object3D();
 const add=(mesh,label)=>{
  mesh.name='问渠 · '+label;mesh.userData.absolute22=true;
  mesh.receiveShadow=true;group.add(mesh);return mesh;
 };
 const solids=[],glass=[],stone={vertices:[],uv:[]};
 const box=(color,s,y,r,w,h,d,angle=0,batch=solids)=>{
  tmp.position.set(s,y,r);tmp.rotation.set(0,0,angle);tmp.scale.set(w,h,d);tmp.updateMatrix();
  batch.push([tmp.matrix.clone(),new T.Color(color)]);
 };
 const tube=(color,x,y,X,Y,r,h,d,batch)=>box(color,(x+X)/2,(y+Y)/2,r,Math.hypot(X-x,Y-y),h,d,Math.atan2(Y-y,X-x),batch);
 function masonry(path){
  const g=new T.ExtrudeGeometry(path,{depth,bevelEnabled:false});
  const {position:p,normal:n}=g.attributes;
  for(let k=0;k<p.count;k++){
   const x=p.getX(k),y=p.getY(k),z=p.getZ(k)-half;
   stone.vertices.push(x,y,z);
   if(Math.abs(n.getZ(k))>.9)stone.uv.push(x/4.5,y/4.5);
   else if(Math.abs(n.getY(k))>.5)stone.uv.push(x/4.5,z/4.5);
   else stone.uv.push(z/4.5,y/4.5);
  }
  g.dispose();
 }
 function pier(a,b,height){
  const bottom=Math.min(...[a,b].flatMap(x=>[-half,half].map(z=>at(x,z))))-.14;
  const p=new T.Shape();p.moveTo(a,bottom);p.lineTo(b,bottom);p.lineTo(b,height);p.lineTo(a,height);p.closePath();
  masonry(p);
  if(b>basin.b)box(0x686356,(a+b)/2,bottom+.18,0,b-a+.11,.36,depth+.12);
 }
 pier(0,abutment,lowerSpring);
 const crown=new T.Shape();
 crown.moveTo(0,lowerSpring);crown.lineTo(abutment,lowerSpring);
 function arch(path,span,Y,rise){
  const {radius,x,offset,theta}=circle(span,rise);
  for(let n=0;n<=32;n++){
   const a=-theta+2*theta*n/32;
   path.lineTo(x+radius*Math.sin(a),Y+offset+radius*Math.cos(a));
  }
  const pieces=span.width===10?29:21;
  for(let i=0;i<pieces;i++){
   const a=-theta+2*theta*(i+.5)/pieces,rr=radius+.175;
   box([0x877e70,0x767266,0x898273,0x6b655b,0x736e61][i%5],
       x+rr*Math.sin(a),Y+offset+rr*Math.cos(a),0,rr*2*theta/pieces-.012,.35,depth+.065,-a);
  }
 }
 arch(crown,spans45[0],lowerSpring,lowerRise);
 crown.lineTo(spans45[0].b,spring);
 for(let i=0;i<spans45.length;i++){
  const span=spans45[i],{b,end,arch:isArch}=span;
  pier(b,end,isArch?spring:beamBottom);
  const mid=(b+end)*.5;
  if(i>0&&isArch){
   crown.lineTo(span.a,spring);
   arch(crown,span,spring,i===1?2.88:3.15);
  }
  if(i===1){
   const rib=new T.Shape();rib.moveTo(span.a,lowerSpring);arch(rib,span,lowerSpring,lowerRise);
   for(let k=32;k>=0;k--){const x=span.a+span.width*k/32;rib.lineTo(x,lowerSpring+archY(span,lowerRise,x)+.57)}
   rib.closePath();masonry(rib);
  }
  if(i>=1&&i<12){
   for(let j=-2;j<=2;j++){
    const cx=mid+j*1.04,left=cx-.423,right=cx+.423,top=crest-1.02;
    const foot=x=>11.38+Math.max(0,Math.abs(x-mid)-.62)*.78;
    const hole=new T.Path();hole.moveTo(left,top);hole.lineTo(right,top);
    hole.lineTo(right,foot(right));hole.lineTo(left,foot(left));hole.closePath();
    crown.holes.push(hole);
   }
  }
  if(b<basin.b){
   box(0x48463e,mid,water+.035,0,2.68,.32,2.9);
   box(0x637442,mid,water+.22,0,2.45,.08,2.67);
  }
 }
 const joint=spans45[12].end,top=crest-.61;
 crown.lineTo(joint,spring);crown.lineTo(joint,beamBottom);
 crown.lineTo(210,beamBottom);crown.lineTo(210,top);
 crown.lineTo(11.7,top);crown.lineTo(0,9.18);crown.closePath();masonry(crown);
 const body=new T.BufferGeometry();
 body.setAttribute('position',new T.Float32BufferAttribute(stone.vertices,3));
 body.setAttribute('uv',new T.Float32BufferAttribute(stone.uv,2));body.computeVertexNormals();
 add(new T.Mesh(body,new T.MeshStandardMaterial({map:stoneMap(T),roughness:.98})),'条石砌体 / 13 拱 14 梁 27 墩');
 box(0x60594d,110.85,top+.055,0,198.3,.12,1.68);
 for(let i=0;i<160;i++)for(const r of [-.68,.68])
  box([0x655f56,0x726a5f,0x7c7366][i%3],11.7+(i+.5)*198.3/160,crest-.245,r,198.3/160-.014,.49,.29);
 for(const r of [-.64,.64])tube(0x635e50,0,9.34,11.7,top+.16,r,.32,.34);
 // The inscription is readable on 问渠_015, viewed from the downhill end.
 box(0x71695c,11.7,crest-.025,0,.56,.26,1.96);
 box(0x958b7e,11.7,crest+.93,0,.38,1.7,1.66);
 box(0x62594b,11.7,crest+1.86,0,.7,.17,1.95);
 const sign=document.createElement('canvas');sign.width=256;sign.height=320;
 const ink=sign.getContext('2d');ink.fillStyle='#a79a82';ink.fillRect(0,0,256,320);
 ink.strokeStyle='#776b58';ink.lineWidth=6;ink.strokeRect(5,5,246,310);
 ink.font='bold 54px SimSun,serif';ink.textAlign='center';ink.fillStyle='#514737';
 [...'水利是农业的命脉'].forEach((v,i)=>ink.fillText(v,i<4?176:80,67+63*(i%4)));
 const letters=new T.CanvasTexture(sign);letters.colorSpace=T.SRGBColorSpace;
 const plaque=add(new T.Mesh(new T.PlaneGeometry(1.28,1.54),new T.MeshStandardMaterial({map:letters})),'碑刻');
 plaque.position.set(11.505,crest+.93,0);plaque.rotation.y=-Math.PI/2;
 // Compact ivy on the terminal slope and stele, visible in 问渠_006.
 const leaves=[],rnd=n=>Math.sin(n*130.72+7.14)*.5+.5;
 for(let j=0;j<94;j++){
  const pos=rnd(j+24),x=j<62?2.7+pos*2.2:18.95+pos*2.55;
  const y=j<62?9.36+x*.411:14.38;
  box([0x475634,0x576132,0x485b2a,0x68753e][j%4],x,y-rnd(j+19)*rnd(j+33)*1.14,
   -.84+rnd(j+45)*.21,.19+rnd(j+66)*.25,.23+rnd(j+52)*.30,.22+rnd(j+39)*.23,j*.8,leaves);
 }
 // Raised basin on a level datum. Both curb and bed reach below the lowest
 // terrain sample. The slab keeps the uphill corner under water as well.
 const B=basin,w=B.b-B.a,d=B.east-B.west,cx=(B.a+B.b)/2,cz=(B.west+B.east)/2;
 box(0x403d37,cx,(water-.055+floor)/2,cz,w,water-.055-floor,d);
 for(const r of [B.west+.12,B.east-.12])box(0x504f4b,cx,(water+.07+floor)/2,r,w,water+.07-floor,.24);
 for(const x of [B.a+.12,B.b-.12])box(0x504f4b,x,(water+.07+floor)/2,cz,.24,water+.07-floor,d-.48);
 const waterMat=new T.MeshStandardMaterial({color:0x48382a,roughness:.2,metalness:.1});
 const mirror=add(new T.Mesh(new T.PlaneGeometry(w-.48,d-.48),waterMat),'静水池');
 mirror.rotation.x=-Math.PI/2;mirror.position.set(cx,water,cz);
 // Intersect the view ray reflected at the water plane with the stonework.
 // Only the basin-side arches need projection, with no extra render pass.
 waterMat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vBasin45;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvBasin45=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=`
   varying vec3 vBasin45;
   bool box45(vec3 p, vec3 ray, vec3 a, vec3 b) {
    vec3 u=(a-p)/(ray+vec3(.000001)),v=(b-p)/(ray+vec3(.000001));
    vec3 near45=min(u,v),far45=max(u,v);
    return max(max(near45.x,near45.y),max(0.,near45.z))<min(min(far45.x,far45.y),far45.z);
   }
   bool flight45(vec3 p,vec3 ray,float start,float run,float y) {
    float slope=2.56/run;
    p.y-=slope*(p.x-start);ray.y-=slope*ray.x;
    return box45(p,ray,vec3(start,y-.115,-3.99),vec3(start+run,y+.12,-2.05));
   }
   `+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 ray45=vBasin45-cameraPosition;
   vec2 along45=vec2(${dx},${dz}),across45=vec2(${-dz},${dx});
   vec2 local45=vBasin45.xz-vec2(${ox},${oz});
   float offset45=dot(local45,across45);
   float k45=(sign(offset45)*.8-offset45)/(dot(ray45.xz,across45)+.00001);
   float ripple45=sin(vBasin45.x*94.+sin(vBasin45.z*58.));
   float s45=dot(local45+k45*ray45.xz,along45)+.046*ripple45;
   float h45=vBasin45.y-k45*ray45.y+.03*ripple45;
   float a45=s45<21.4?abs(mod(s45-3.8,8.8)-3.5):abs(mod(s45-21.4,11.8)-5.);
   float low45=5.238+sqrt(max(0.,16.176-a45*a45));
   float void45=s45<21.4?6.483+sqrt(max(0.,12.72-a45*a45)):7.657+sqrt(max(0.,30.75-a45*a45));
   bool twin45=s45<21.4&&h45>low45&&(s45<12.6||h45<low45+.57);

   bool shadow45=k45>0.&&s45>=0.&&s45<=210.&&h45<14.6&&(s45<3.8||a45>(s45<21.4?3.5:5.)||twin45||h45>void45);
   vec3 rp45=vec3(dot(local45,along45),0.,offset45);
   vec3 rd45=vec3(dot(ray45.xz,along45),-ray45.y,dot(ray45.xz,across45));
   rd45.x+=.033*ripple45;rd45.z+=.025*ripple45;
   bool stair45=box45(rp45,rd45,vec3(27.2,5.,-4.12),vec3(29.4,5.35,9.))
     ||box45(rp45,rd45,vec3(22.25,2.49,-4.04),vec3(23.95,2.79,-2.))
     ||box45(rp45,rd45,vec3(27.975,0.,-3.405),vec3(28.625,5.,-2.635))
     ||box45(rp45,rd45,vec3(27.975,0.,7.365),vec3(28.625,5.,8.135))
     ||box45(rp45,rd45,vec3(22.775,0.,-3.405),vec3(23.425,2.49,-2.635))
     ||flight45(rp45,rd45,18.85,3.4,.23)||flight45(rp45,rd45,23.95,3.25,2.79);
   float fresnel45=pow(1.-abs(normalize(ray45).y),3.);
   outgoingLight=mix(outgoingLight,vec3(.16,.18,.20)*min(1.,irradiance.g),.79*fresnel45)
     *((stair45?.29:(shadow45?.45:1.))+.045*ripple45);
   #include <opaque_fragment>`);
 };
 // The steel stair and glass landing are within the protected water footprint.
 // No dry public connection to A02 has been documented in the current layout.
 const rail=0xadb1ab,frame=0x43484b,steel=0x727779;
 const glassEdge=(a,h,b,H,r)=>{
  tube(rail,a,h+1.04,b,H+1.04,r,.052,.052);
  tube(0xc8e3e4,a,h+.53,b,H+.53,r,.94,.028,glass);
  const n=Math.ceil((b-a)/1.3);
  for(let j=0;j<=n;j++)box(rail,a+(b-a)*j/n,h+(H-h)*j/n+.52,r,.052,1.04,.052);
 };
 const r=-3.02,base=water+.23,mid=base+2.56,landing=mid+2.56;
 box(0x43413b,18,water-.035,r,2.05,.47,2.55);
 box(0x85837c,18,base-.045,r,2.2,.09,2.62);
 for(const [x,z,h] of [[23.1,r,mid],[28.3,r,landing],[28.3,7.75,landing]]){
  box(0x44433c,x,water+.015,z,1.9,.32,1.63);
  box(0xa3a19b,x,(h+water)/2,z,.65,h-water,.77);
 }
 box(frame,23.1,mid-.15,r,1.7,.30,2.04);
 box(frame,28.3,landing-.17,2.44,2.2,.34,13.12);
 box(steel,28.3,landing-.04,2.44,2.28,.08,13.23);
 for(const [x,X,y] of [[18.85,22.25,base],[23.95,27.2,mid]]){
  const run=(X-x)/15;
  for(let j=0;j<15;j++)box(steel,x+run*(j+.5),y+.16*(j+1)-.045,r,run+.018,.09,1.84);
  for(const side of [-.93,.93]){
   tube(frame,x,y-.08,X,y+2.48,r+side,.19,.115);
   glassEdge(x,y,X,y+2.56,r+side);
  }
 }
 for(const side of [-.93,.93])glassEdge(22.25,mid,23.95,mid,r+side);
 for(const [x,z0] of [[27.23,-1.99],[29.37,-4.08]]){
  const length=9-z0;
  box(rail,x,landing+1.04,z0+length/2,.052,.052,length);
  box(0xc8e3e4,x,landing+.54,z0+length/2,.028,.95,length,0,glass);
  for(let j=0;j<=10;j++)box(rail,x,landing+.52,z0+length*j/10,.052,1.04,.052);
 }
 for(const z of [-4.08,9])glassEdge(27.2,landing,29.4,landing,z);
 for(const [label,parts,mat] of [
  ['压顶、拱券、池壁及梯塔',solids,new T.MeshStandardMaterial({roughness:.88})],
  ['石拱藤叶',leaves,new T.MeshStandardMaterial({roughness:.98})],
  ['玻璃护栏',glass,new T.MeshStandardMaterial({roughness:.17,transparent:true,opacity:.42,depthWrite:false})]
 ]){
  const m=add(new T.InstancedMesh(parts===leaves?new T.IcosahedronGeometry(.62,0):cube,mat,parts.length),label);
  // campusVisibility evaluates instance centres in world coordinates.
  group.updateMatrix();root.add(m);
  parts.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix.premultiply(group.matrix));m.setColorAt(i,color)});
 }
}
