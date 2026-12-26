// W01 ground glass. Generate the render bays and the collision strips from
// identical endpoints, including the recess at the original side entrance.
import {gymAngle45} from './gym-landing45.mjs';
const c=Math.cos(gymAngle45),s=Math.sin(gymAngle45);
const N=22,pitch=80/N,f=(side,x)=>side<0?-19-6*(1-(x/40)**2):20.8+8.5*(1-(x/40)**2);
const uv=(x,z)=>[c*x+s*z,-s*x+c*z];
export function gymSkin45(h){
 const door=h.door||{p:h.c,n:[1,0],w:3};
 const [x,z]=uv(door.p[0]-h.c[0],door.p[1]-h.c[1]),[a,b]=uv(...door.n);
 const skip=(u,v)=>Math.abs((u-x)*b-(v-z)*a)<Math.max(2.05,(door.w||3.2)/2+.31)&&Math.abs((u-x)*a+(v-z)*b)<18;
 const cap=p=>p[1]<-20&&Math.abs(p[0])<=13.16?3.53:3.82;
 function panels(A,B,side=0){
  const dx=B[0]-A[0],dz=B[1]-A[1],n=Math.ceil(Math.hypot(dx,dz)/1.56);
  const at=t=>[A[0]+t*dx,A[1]+t*dz];
  const out=[];
  for(let j=0;j<n;j++){
   const M=at((j+.5)/n);
   if(skip(...M))continue;
   const start=at(j/n),end=at((j+1)/n);
   for(const p of [start,end]){
    // Join the recessed run to the end return on both sides of the court.
    if(side&&Math.abs(Math.abs(p[0])-40)<.001)p[1]=f(side,p[0]);
    if(M[1]<-20){
     const fit=Math.max(0,Math.min(1,(19-Math.abs(p[0]))/4));
     p[1]+=(Math.min(p[1],-24.94)-p[1])*fit
    }
   }
   out.push([start,end])
  }
  return out
 }
 function bay(t,i){
  const u=-40+i*pitch,v=u+pitch;
  return panels([u,f(t,u)-t*.84],[v,f(t,v)-t*.84],t)
 }
 function ends(t){
  const u=40*t,U=45.55*t,v0=-13.4,v1=14.8;
  const front=panels([u,f(-1,u)],[U,v0]),back=panels([u,f(1,u)],[U,v1]);
  return {u,U,v0,v1,front,back,center:panels([U,v0],[U,v1])}
 }
 function outer(t){
  const u=48.4*t,start=-10,end=13.5,len=(end-start)/8-.05,lights=[];
  for(let i=0;i<8;i++){
   const v=start+.2+(end-start-.4)*(i+.5)/8;
   if(!skip(u,v))lights.push(v)
  }
  const posts=[start,end].filter(v=>!skip(u,v));
  return {u,start,end,len,lights,posts}
 }
 return {N,pitch,f,skip,cap,bay,ends,outer}
}
export function glassBlocks45(h){
 const {cap,bay,ends,outer}=gymSkin45(h),bins=new Map(),[cx,cz]=h.c;
 function segment([A,B],r=.075,hi=null){
  const [x,z]=A,dx=B[0]-x,dz=B[1]-z;
  const row={x,z,dx,dz,inv:1/(dx*dx+dz*dz),r,y0:hi??cap(A),y1:hi??cap(B)};
  const pad=r+.55;
  for(let i=Math.floor((Math.min(x,B[0])-pad)/3);i<=Math.floor((Math.max(x,B[0])+pad)/3);i++)
   for(let j=Math.floor((Math.min(z,B[1])-pad)/3);j<=Math.floor((Math.max(z,B[1])+pad)/3);j++){
    const key=i*64+j;
    if(!bins.has(key))bins.set(key,[]);
    bins.get(key).push(row)
   }
 }
 for(const t of [-1,1]){
  for(let i=0;i<N;i++)for(const line of bay(t,i))segment(line);
  const {front,back,center}=ends(t);
  for(const line of [...front,...back,...center])segment(line);
  const {u,len,lights,posts}=outer(t);
  for(const v of lights)segment([[u,v-len/2],[u,v+len/2]],.11,5.86);
  for(const v of posts)segment([[u,v-.18],[u,v+.18]],.195,6.25)
 }
 return function blocks([x,z],y,H,r){
  if(Math.abs(x-cx)>58||Math.abs(z-cz)>53||y>=6.26||y+H<.04)return false;
  const [u,v]=uv(x-cx,z-cz),rows=bins.get(Math.floor(u/3)*64+Math.floor(v/3));
  if(!rows)return false;
  for(const e of rows){
   const a=u-e.x,b=v-e.z,t=Math.min(1,Math.max(0,(a*e.dx+b*e.dz)*e.inv));
   if(y<e.y0+(e.y1-e.y0)*t&&((a-t*e.dx)**2+(b-t*e.dz)**2<(r+e.r)**2))return true
  }
  return false
 }
}
