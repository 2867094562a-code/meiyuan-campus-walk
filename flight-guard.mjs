// Structural return stairs. Visible nosings, handrails and safety tests use the same runs.
import {frame,flightStudy,GAP,WAIST} from './switchback45.mjs';
export {flightStudy,hitsFlightGuard} from './switchback45.mjs';

export function drawFlightGuard(h,quad){
 function beam(a,b,w,height,offset,color){
  const dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz)||1,x=dz*w/(2*d),z=-dx*w/(2*d);
  const v=(pt,s,y)=>[pt[0]+x*s,pt[1]+offset+y,pt[2]+z*s];
  const ring=p=>[v(p,1,0),v(p,-1,0),v(p,-1,height),v(p,1,height)],u=ring(a),v2=ring(b);
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(u[i],u[j],v2[j],v2[i],color)}
  quad(...u,color);quad(...v2.reverse(),color)
 }
 const dorm=/^[DN]/.test(h.id)&&h.id!=='N13';
 const hue=dorm?[0xd6cebb,0xcac3b8,0xb9af9d,0x71675a,0x9d6b45]:[0xd5d6d2,0xcdcdc7,0xb6b5ac,0x60696a,0x73513b];
 for(const [i,s] of h.flights.entries()){
  const {U,W,mid,dy,pitch,n,endU}=s.turn45;
  const pos=(u,v,y)=>{const [x,z]=frame(s,u,v);return [x,y,z]};
  // Draw a closed, continuous waist below both flights. Each profile has one
  // vertical riser and a full depth walking surface, with independent side faces.
  for(const lane of [-1,1]){
   const start=lane<0?s.start:mid;
   const at=(t,v,y)=>pos(lane<0?t-U:endU-t,lane<0?v:-v,y);
   const t0=-W,t1=-GAP*.5;
   for(let j=0;j<n;j++){
    const a=j*pitch,b=(j+1)*pitch,y=start+j*dy,Y=y+dy;
    const P=(x,v,t)=>at(x,v,t);
    quad(P(a,t0,y),P(a,t1,y),P(a,t1,Y),P(a,t0,Y),hue[2]);
    quad(P(a,t0,Y),P(a,t1,Y),P(b,t1,Y),P(b,t0,Y),hue[j%2]);
    quad(P(a+.009,t0+.052,Y+.002),P(a+.009,t1-.052,Y+.002),P(a+.044,t1-.052,Y+.002),P(a+.044,t0+.052,Y+.002),hue[3]);
    for(const v of [t0,t1]){
     const p=[P(a,v,y-WAIST),P(b,v,Y-WAIST),P(b,v,Y),P(a,v,Y)];
     if(v===t0)p.reverse();
     quad(...p,0xb7b3a8)
    }
   }
   const len=pitch*n,bottom=start-WAIST,top=start+n*dy-WAIST;
   quad(at(0,t0,bottom),at(len,t0,top),at(len,t1,top),at(0,t1,bottom),0xc7c2b8);
   quad(at(0,t0,bottom),at(0,t1,bottom),at(0,t1,start),at(0,t0,start),0xb5afa4);
   quad(at(len,t1,top),at(len,t0,top),at(len,t0,top+WAIST),at(len,t1,top+WAIST),0xb5afa4)
  }
  const a=pos(endU,0,mid),b=pos(U,0,mid);
  beam(a,b,2*W,WAIST,-WAIST,0xd4cfc4);
  for(const v of [-W+.128,W-.128]){
   const base=i?h.flights[i-1].turn45.mid:s.start;
   beam(pos(U-.226,v,mid),pos(U-.024,v,mid),.207,mid-base-WAIST,base-mid,0xb8b6af)
  }
  // Light stone returns and a narrow dark landing reveal.
  for(const v of [W-.116,-W+.116]){
   quad(pos(endU,v-.037,mid+.003),pos(endU,v+.037,mid+.003),pos(U,v+.037,mid+.003),pos(U,v-.037,mid+.003),hue[3])
  }
 }
 for(const {a,b,k,s,d2} of flightStudy(h)){
  const slab=k==='slab',run=k==='run';
  const top=slab?1.036:.93,dim=slab?.052:.065;
  beam(a,b,dim,.052,top,slab?0x6c7677:hue[4]);
  beam(a,b,.023,.024,.193,0x9ca7a7);
  beam(a,b,.021,.019,top-.21,0xabb6b7);
  if(k==='newel')continue;
  function post(t){
   const p=a.map((v,i)=>v+(b[i]-v)*t);
   const sink=run?s.turn45.dy*.56:k==='turn'?s.turn45.dy*.5+.011:.012;
   beam([p[0]-.021,p[1],p[2]],[p[0]+.021,p[1],p[2]],.042,top+sink+.004,-sink,0x778081);
  }
  if(run){
   const n=s.turn45.n;
   const count=Math.max(2,Math.ceil(n/4));
   for(let i=0;i<=count;i++)post((Math.round((n-1)*i/count)+.5)/n)
  }else{
   const count=Math.ceil(Math.sqrt(d2)/1.24);
   for(let i=0;i<=count;i++)post(i/count)
  }
 }
}
