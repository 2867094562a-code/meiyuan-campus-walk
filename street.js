import {wellBases40} from './wells40.mjs';
import {gateGrove25} from './fore25.mjs';
import {pool25} from './pool25.mjs';
import {axisPaving} from './axis25.mjs';
import {blooms23} from './blooms23.mjs';
// V11 • Exterior study. The photo-derived appearance and game measurements are distinct.
export function addStreet(T,scene,S){
 const root=new T.Group();root.name='V11 / outdoor studies';scene.add(root);
 const bins=new Map(),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,24),tmp=new T.Object3D();
 const put=(geo,c,x,y,z,w,h,d,ang=0,rx=0)=>{tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ang,0,'YXZ');tmp.updateMatrix();if(!bins.has(geo))bins.set(geo,[]);bins.get(geo).push([tmp.matrix.clone(),new T.Color(c)])};
 const box=(...a)=>put(cube,...a),plant=(...a)=>(S.parkLeaves22??=[]).push(a),disc=(...a)=>put(cyl,...a);
 const rnd=i=>Math.sin(i*37.77)*.5+.5;
 const center=119.9; // Game-scale architectural axis
 for(const [z,len] of [[333,31],[288,20.5],[253.6,7.07]]){
  const x=center,w=8.3;
  box(0x878074,x,.057,z,w+.72,.115,len+.78);
  box(0x425859,x,.122,z,w,.035,len);
  for(const s of [-1,1]){
   box(0xb5b0a4,x+s*(w*.5+.14),.166,z,.32,.12,len+.68);
   box(0xb5b0a4,x,.166,z+s*(len*.5+.16),w,.12,.32);
  }
  pool25(T,scene,root,S,x,z,w,len);
 }
 // An abstract study of the curved red and white sculpture in 航拍湄园_010.
 const sweep=new T.CatmullRomCurve3([[-2.7,.3,.09],[-1.6,1.49,.2],[0,2.02,0],[1.65,1.62,-.14],[2.58,.84,-.21]].map(v=>new T.Vector3(...v)));
 const ribbon=new T.Mesh(new T.TubeGeometry(sweep,40,.23,12,false),new T.MeshStandardMaterial({color:0xa83525,roughness:.42,metalness:.14}));
 ribbon.position.set(center,.16,308);root.add(ribbon);box(0xc9c6ba,center,.235,308,6.4,.47,1.28);
 for(let i=0;i<14;i++)box(0xe6decf,center-2.4+i*.34,.53+Math.sin(i*.18)*.175,308,.345,.23+Math.sin(i*.18)*.35,.58);
 // Parallel tree wells seen on the central plaza. Keep the walkable lanes open.
 wellBases40(T,root,S);
 for(const t of S.plazaWells){
  for(let i=0;i<12;i++){const a=i*Math.PI/6;plant(i%3?0x597638:0x718548,t.x+Math.cos(a)*.96,.42,t.z+Math.sin(a)*.96,.38,.23,.37,a)}
 }
 const xg=119.85;
 const az=S.front23.z,ax23=S.front23.x;
 gateGrove25(T,root,S);
 box(0xb7ac9e,ax23,-.159,az+1.644,36.36,.474,4.13);
 box(0x5d4b35,ax23,.100,az+1.644,36.08,.049,3.87);
 for(let j=0;j<7;j++)for(let i=-56;i<=56;i++){
  const X=ax23+i*.314+j%2*.141,Z=az+.332+j*.452,mid=Math.abs(i)<34;
  if(mid&&j<=2)continue;
  plant((i+j)%4===0?0x93a74b:0x869941,X,.268+.103*rnd(i*18+j*13),Z,.244,j===6?.202:.195+rnd(i+j)*.061,.247,i*.9+j,[0xd5bc68,0xe1c36f,0xe8cf78,0xdfb966,0xc89963][Math.abs(i*5+j*6+(i%7))%5])
 }
 blooms23(T,root,ax23,az);
 for(let j=0;j<3;j++)for(let i=-56;i<=56;i++)plant(j===0?0x9f2637:0x78813c,ax23+i*.304+j*.03,.438-.043*j+.047*rnd(3*j+i),az+1.30+j*.245,.248,.176+.033*rnd(i+j*4),.24,i*.3261,j===0?0xdf858e:0xe3eea8);
 // Thin low leaves are scattered over the original six planted arcs, never across the public way.
 for(const [x,z,s,a,j] of S.foregarden25?.perennials||[]){
  plant([0x5e6a32,0x7d733f,0x6e813b,0x667738,0x715d34,0x797541][j],x,.061,z,s*.416,s*.109,s*.391,a,[0xd9c479,0xe2deaa,0xc8ce99][j%3])
 }
 // V15 · 问渠 002 / 006. Repeated unit and pool length are game estimates.
 const ax=278,pitch=6.4,origin=-164,bays=12,R=2.57;
 const cv=document.createElement('canvas');cv.width=cv.height=512;
 const ctx=cv.getContext('2d');ctx.fillStyle='#443f3a';ctx.fillRect(0,0,512,512);
 let sd=2709;const random=()=>((sd=Math.imul(sd,1664525)+1013904223>>>0)/4294967296);
 for(let j=0;j<16;j++)for(let i=-1;i<7;i++){
  let x=85.33*i+(j%2)*42.66,y=32*j,t=Math.floor(random()*49+87);
  ctx.fillStyle='rgb('+(t+5)+','+(t+2)+','+(t-4)+')';ctx.fillRect(x+1,y+1,83.7,30);
  ctx.fillStyle='#ede8d54f';ctx.fillRect(x+1,y+1,83,1.8)
 }
 for(let j=0;j<33000;j++){
  const size=j<150?31:random()*1.84;ctx.fillStyle=j<150?'#171b1424':random()>.36?'#22241a42':'#ebe9df50';
  ctx.beginPath();ctx.arc(random()*512,random()*512,size,0,6.29);ctx.fill()
 }
 const tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;
 const stone=new T.MeshStandardMaterial({map:tex,roughness:.99,side:T.DoubleSide});
 function section(base,top,holes,positions){
  const sh=new T.Shape();sh.moveTo(-3.2,0);sh.lineTo(-R,0);sh.absarc(0,0,R,Math.PI,0,true);sh.lineTo(3.2,0);sh.lineTo(3.2,top-base);sh.lineTo(-3.2,top-base);sh.closePath();
  if(holes)for(let sign of [-1,1])for(let i=0;i<3;i++){
   let a=sign*(1.72+i*.55),y=top-base-.32,h=new T.Path();
   h.moveTo(a-.17,y-.91);h.lineTo(a+.17,y-.91);h.lineTo(a+.17,y);h.lineTo(a-.17,y);h.closePath();sh.holes.push(h)
  }
  const g=new T.ExtrudeGeometry(sh,{depth:1.36,bevelEnabled:false,curveSegments:18}),{position:v,uv}=g.attributes;
  for(let i=0;i<v.count;i++)uv.setXY(i,(v.getX(i)+v.getZ(i))/4.8,v.getY(i)/4.8);
  const mesh=new T.InstancedMesh(g,stone,positions.length);mesh.name='问渠 • 石砌拱腹与透孔';
  positions.forEach((j,i)=>{
   const z=origin+(j+.5)*pitch;
   tmp.position.set(ax-.68,base,z);tmp.rotation.set(0,Math.PI/2,0);tmp.scale.setScalar(1);tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix);
   for(let k=0;k<23;k++){
    const a=(k+.5)*Math.PI/23,r=R+.145;
    put(cube,[0x696558,0x777367,0x58574e,0x888479,0x767265][(k+j*3)%5],ax,base+r*Math.sin(a),z+r*Math.cos(a),1.43,.368,.29,0,-a)
   }
  });root.add(mesh)
 }
 section(4.85,8.42,true,[0,1,2,3,4,5,6,7,8,9]);section(2.18,5.12,false,[9,10,11]);
 const piers=new T.InstancedMesh(new T.BoxGeometry(1,1,1),stone,bays+1);piers.name='风化石砌立墩';root.add(piers);
 for(let j=0;j<=bays;j++){
  const z=origin+j*pitch,H=j>=9?2.18:4.85,N=Math.round(H/.275);
  tmp.position.set(ax,H/2,z);tmp.scale.set(1.4,H,1.28);tmp.rotation.set(0,j%2?Math.PI:0,0);tmp.updateMatrix();piers.setMatrixAt(j,tmp.matrix);
  box(0x494941,ax,.18,z,1.55,.36,1.44);box(0x77736a,ax,H,z,1.51,.14,1.36);
  if(j>=8&&j<=9)for(let k=0;k<38;k++)plant(k%3?0x42552f:0x5d6a37,ax+.67,8.54-rnd(k)*rnd(k+1)*3,z+Math.sin(k)*.52,.16,.23,.24)
 }
 for(let i=0;i<60;i++)box(i%3?0x656157:0x747164,ax,8.53,origin+(i+.5)*64/60,1.48,.22,1.05);
 for(let i=0;i<12;i++)box(0x716c61,ax,5.23,origin+64+(i+.5)*12.8/12,1.47,.22,1.053);
 // Dark reflecting basin. Low-cost projected arch silhouettes, no second scene pass.
 const pool=new T.Mesh(new T.PlaneGeometry(7.52,20.72),new T.MeshStandardMaterial({color:0x51483b,roughness:.2,metalness:.08}));
 pool.rotation.x=-Math.PI/2;pool.position.set(278.65,.164,-112.8);root.add(pool);
 pool.material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vBasin;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBasin=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader='varying vec3 vBasin;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ray=vBasin-cameraPosition;
    float k=(278.-vBasin.x)/(abs(ray.x)<.001?.001:ray.x);
    vec3 ref=vBasin+ray*k;
    float height=.328-ref.y+.026*sin(62.*ref.z);
    float ripple=sin(vBasin.z*104.+sin(vBasin.x*55.))*min(1.,k*.42);float zc=mod(ref.z+164.+.133*ripple,6.4)-3.2;
    float line=(ref.z>-106.4?2.18:4.85)+sqrt(max(0.,6.60-zc*zc));
    float mask=float(k>0.&&ref.z>=-164.&&ref.z< -87.2&&height<8.6&&(height>line||abs(zc)>2.57));
    float f=pow(1.-abs(normalize(ray).y),3.);
    outgoingLight=mix(outgoingLight,vec3(.32,.37,.41)*min(1.,irradiance.g),.72*f)*(1.-mask*.47+.07*ripple);
    #include <opaque_fragment>`);
 };
 for(const sign of [-1,1]){
  box(0x605f5a,278.65+sign*3.84,.13,-112.8,.17,.26,21);
  box(0x605f5a,278.65,.13,-112.8+sign*10.44,7.82,.26,.17)
 }
 // Granite joints and inset bands beside the shallow pool and central axis.
 for(let i=0;i<=26;i++)box(i%3?0xafa299:0xa77c6c,283.62,.014,-122.5+i*.75,1.94,.028,.737);
 axisPaving(T,root,S);
 // Red vertical fins and pale lintels on the end bays facing the ceremonial axis.
 for(const h of S.layout.filter(b=>['G01','G02','G04'].includes(b.id))){
  const [lo,z0,hi,z1]=h.bb,sign=h.id<'G04'?1:-1;
  const sides=h.ring.map((p,i)=>[p,h.ring[(i+1)%h.ring.length]]).filter(([a,b])=>Math.abs(a[1]-b[1])>10).sort(([a,b],[c,d])=>sign*(c[0]+d[0]-a[0]-b[0]));
  if(!sides.length)continue;
  const [a,b]=sides[0],L=Math.hypot(a[0]-b[0],a[1]-b[1]),ang=Math.atan2(b[0]-a[0],b[1]-a[1]);
  const H={G01:14.95,G02:15.3,G03:15.72,G04:14.78,G05:16.1}[h.id];
  const at=(t)=>[a[0]+(b[0]-a[0])*t+sign*.015,a[1]+(b[1]-a[1])*t];
  for(const t of [.135,.865]){
   const [x,z]=at(t);
   for(let j=-2;j<=2;j++){
    const xx=x+Math.sin(ang)*j*.415,zz=z+Math.cos(ang)*j*.415;
    const safe=Math.hypot(xx-h.door.p[0],zz-h.door.p[1])>2.3;
    box(j===0?0xa54831:0x97442b,xx,(H+(safe?.24:3.1))/2,zz,.42,H-(safe?.24:3.1),.16,ang);
   }
  }
  const [x,z]=at(.5);
  for(let j=1;j<=4;j++)box(0xe2dfd4,x,H*j/4-.14,z,.41,j===4?.55:.26,L*.79,ang);
 }
 for(const [geo,items] of bins){
  const mat=new T.MeshLambertMaterial({color:0xffffff});
  const m=new T.InstancedMesh(geo,mat,items.length);m.name='V11 / public landscape '+geo.type;
  items.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)});m.computeBoundingSphere();root.add(m);
 }
}
