// W01: return panels between the registered game portal and the separate,
// angled ground curtain wall. Dimensions are local to the game kit.
import {attachZone34}from './volume34.mjs';
const legs=[[-4.28,.082,-2.368,8.1549,6],[4.28,.082,1.5409,5.7176,5]];
export function gymLimit44(S){
 const d=S.layout.find(h=>h.id==='W01')?.door;
 if(!d)return ()=>false;
 const [X,Z]=d.p,[c,s]=[d.n[1],d.n[0]];
 const planes=legs.map(([x,z,X,Z])=>{const u=X-x,v=Z-z;return{x,z,u,v,k:u*u+v*v}});
 return ([x,z],y,h,r)=>{
  if(y>3.76||y+h<.02||Math.abs(x-X)>10||Math.abs(z-Z)>10)return false;
  const a=c*(x-X)-s*(z-Z),b=s*(x-X)+c*(z-Z);
  for(const p of planes){
   const u=a-p.x,v=b-p.z,t=Math.min(1,Math.max(0,(u*p.u+v*p.v)/p.k));
   if((u-t*p.u)**2+(v-t*p.v)**2<(r+.10)**2)return true
  }
  return false;
 }
}
export function gymReturn44(T){
 const root=new T.Group();root.name='W01 / angled foyer return';
 const bins=[[],[]],tmp=new T.BoxGeometry(),o=new T.Object3D(),n=new T.Matrix3(),v=new T.Vector3();
 const steel=0x394b54,edge=0x99a9ac,stone=0xa5a39a;
 function panel(x,y,z,w,h,d,c,ry=0,gl=0){
  o.position.set(x,y,z);o.rotation.y=ry;o.scale.set(w,h,d);o.updateMatrix();n.getNormalMatrix(o.matrix);
  const {position,normal}=tmp.attributes,col=new T.Color(c),bin=bins[gl];
  for(let i=0;i<tmp.index.count;i++){
   const j=tmp.index.getX(i);
   v.fromBufferAttribute(position,j).applyMatrix4(o.matrix);bin.push(v.x,v.y,v.z);
   v.fromBufferAttribute(normal,j).applyMatrix3(n).normalize();bin.push(v.x,v.y,v.z,col.r,col.g,col.b)
  }
 }
 for(const [a,b,x,z,m]of legs){
  const dx=x-a,dz=z-b,L=Math.hypot(dx,dz),ang=Math.atan2(dx,dz),step=L/m;
  const box=(t,y,w,h,d,color,glass=0)=>panel(a+dx*t,y,b+dz*t,w,h,d,color,ang,glass);
  box(.5,.127,.194,.234,L,stone);box(.5,.27,.15,.051,L,edge);
  box(.5,1.04,.115,.033,L,steel);box(.5,2.826,.132,.088,L,steel);
  box(.5,3.607,.189,.388,L,steel);box(.5,3.805,.203,.044,L,edge);
  for(let i=0;i<=m;i++){
   box(i/m,1.855,i===0||i===m?.165:.089,3.272,.103,steel);
   if(i<m){box((i+.5)/m,1.546,.034,2.513,step-.048,0x527587,1);box((i+.5)/m,3.132,.029,.557,step-.048,0x628698,1)}
  }
 }
 // Preserve the original portal’s entire clear width. This soffit only spans
 // the visual joint between the game door head and the upper curtain wall.
 panel(0,3.572,.062,8.543,.457,.216,steel);
 for(let i=0;i<6;i++){
  const z=.10+(i+.5)*.91,lo=-4.28+1.912*(z-.082)/8.073,hi=4.28-2.7391*(z-.082)/5.6356;
  panel((lo+hi)/2,3.751,z,hi-lo+.018,.062,.903,0xa7aeae);
  panel((lo+hi)/2,3.67,z-.437,hi-lo,.106,.054,steel)
 }
 // Irregular end capped by two triangles under the angled terracotta corner.
 const A=[-2.988,3.73,5.562],B=[1.592,3.73,5.562],C=[1.541,3.73,5.718],D=[-2.368,3.73,8.155];
 const col=new T.Color(0xa7aeae);
 for(const [x,y,z]of [A,B,C,A,C,D])bins[0].push(x,y,z,0,-1,0,col.r,col.g,col.b);
 const high=([x,y,z])=>[x,y+.059,z];
 for(const [x,y,z]of [A,D,C,A,C,B].map(high))bins[0].push(x,y,z,0,1,0,col.r,col.g,col.b);
 for(const [a,b]of [[A,B],[B,C],[C,D],[D,A]]){
  const u=b[0]-a[0],v=b[2]-a[2],len=Math.hypot(u,v);
  for(const [x,y,z]of [a,high(a),high(b),a,high(b),b])bins[0].push(x,y,z,-v/len,0,u/len,col.r,col.g,col.b)
 }
 for(let j=0;j<2;j++){
  const a=bins[j],geom=new T.BufferGeometry();
  for(const [i,name]of ['position','normal','color'].entries()){
   const ar=new Float32Array(a.length/3);for(let k=0;k<a.length;k+=9)ar.set(a.slice(k+3*i,k+3*i+3),k/3);
   geom.setAttribute(name,new T.BufferAttribute(ar,3))
  }
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:j?.23:.58,metalness:j?.14:.27,transparent:!!j,opacity:j?.71:1,depthWrite:!j});
  const m=new T.Mesh(geom,mat);m.name=j?'W01 lateral glass':'W01 sill and deep mullions';root.add(m)
 }
 tmp.dispose();attachZone34(T,root);return root
}
