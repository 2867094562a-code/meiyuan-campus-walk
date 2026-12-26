import {buildAqueduct45} from './aqueduct45.mjs';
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
 buildAqueduct45(T,root,S);
 axisPaving(T,root,S);
 // Red vertical fins and pale lintels on the end bays facing the ceremonial axis.
 for(const h of S.layout.filter(b=>b.id==='G04')){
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
