import {finishLibraryEast45} from './libraryEast45.mjs';
// L01. DJI_0115 5s + 14s (two recessed east portals), DJI_0116 14s (upper
// forecourt and staircase), 图书馆_002 (daylight on the lower lake facade).
// Local fitted metres, including the illustrative clear span and column grid.
export const upper45=4.22;
const x0=85.22,x1=146.35,h=upper45,foot=.119,base=foot-h;
const west=36.31,north=21.68,cap=39.8,lowerZ=60.5,outerZ=98.38;
export const lowerDoors45=[63.52,81.62];
const south=x=>113.93-(x-90.24)*.1199;
const clamp=x=>Math.max(0,Math.min(1,x));
const grid=[];
for(let x=92;x<142;x+=8.15)for(let z=68;z<107;z+=8.48)if(z<south(x)-2.5)grid.push([x,z]);
function flat(x,z){return x>=x0&&x<=x1&&z>=cap&&z<=south(x)}
export function libraryDatum45(x,z,original){
 if(x<west||x>158.4||z<north||z>115)return original;
 if(flat(x,z))return h;
 if(z>(x<x0?outerZ:x>x1?lowerZ:cap))return original;
 // West approach above the lake. Keep the lower shore and B1 datum fixed.
 if(x<61.85){
  const landing=z>76.4?2.842-.182*(z-76.4)/48.92:2.842;
  const shoulder=landing+(h-landing)*clamp((66.06-z)/3.84);
  const edge=shoulder+(h-shoulder)*clamp((x-west)/(61.85-west));
  return original+(edge-original)*clamp((z-north)/(cap-north))
 }
 const blend=clamp((z-north)/(cap-north))*clamp((x-west)/(61.85-west));
 return original+(h-original)*blend
}
// The planted southwest shoulder is outside the walking lane.
const bermHeight=x=>.25+3.57*clamp((115.38-x)/15.66);
const lowerAt=(x,z)=>x>=x0&&x<=x1&&z>lowerZ&&z<south(x);
const gap=(z,r)=>lowerDoors45.some(d=>Math.abs(z-d)<1.04-r);
export function below45([x,z],y){return y< -1.1&&lowerAt(x,z)}
export function lowerSupport45([x,z],y){
 if(y< -1.1&&lowerAt(x,z))return base;
 return null
}
export function lowerBlocked45([x,z],y,H,r){
 if(x<x0-.5||x>x1+.65||z<lowerZ-.5||z>118.4)return null;
 if(x>x0-r&&x<115.38+r&&z>=south(x)-r&&z<south(x)+3.06+r&&y<bermHeight(x))return true;
 if(y< -1.1&&lowerAt(x,z)){
  if(y+H>-.264||z<lowerZ+.25+r||z>south(x)-.14-r||x<x0+.18+r)return true;
  if(x>x1-.19-r&&(!gap(z,r)||y+H>2.54-h))return true;
  if(x>x1-1.18-r&&lowerDoors45.some(d=>Math.abs(Math.abs(z-d)-1.08)<.046+r))return true;
  for(const [px,pz] of grid)if(Math.abs(x-px)<.26+r&&Math.abs(z-pz)<.26+r)return true;
  return false
 }
 // The upper glass rail shares its plan coordinates with the lower openings.
 // Here the terrain datum has already dropped back to the parking level.
 if(x>x1&&x<x1+.61&&z>lowerZ&&z<=south(x1)+r&&y<2.57){
  if(gap(z,r))return y+H>2.545?true:null;
  if(x<x1+r+.05)return true
 }
 return null
}
// An open doorway changes the local coordinate datum by one storey. Compute
// support in the target frame before comparing world heights or testing a wall.
export function libraryBoundary45(p,q){
 return Math.min(p[0],q[0])<=x1&&Math.max(p[0],q[0])>x1&&
  Math.abs(q[0]-x1)<.4&&gap(q[1],.30)
}
export function finishLibraryBase45(S,face,put,trim){
 const grade=S.grade22,at=grade.at;
 const metal=0x606565,light=0xd1d0c7,cream=0xd8d6ce,brick=0x946a66,stone=0xb5b3ab;
 const block=(x,y,z,w,b,d,col,a=0)=>put(trim,x,y,z,w,b,d,a,col);
 function run(a,b,lo,hi,col){
  const p=(v,y)=>[v[0],y,v[1]];
  face(p(a,lo),p(b,lo),p(b,hi),p(a,hi),col)
 }
 // No terrain is drawn inside the B1 volume above foot level. Use the same
 // plane as walking for all new forecourt strips. Preserve the old road edge.
 function sheet(X,Z,Y,shade){
  for(let i=1;i<X.length;i++)for(let j=1;j<Z.length;j++){
   const a=X[i-1],b=X[i],u=Z[j-1],v=Z[j];
   const p=(x,z)=>[x,Y(x,z),z];
   face(p(a,u),p(a,v),p(b,v),p(b,u),shade((a+b)*.5,(u+v)*.5))
  }
 }
 function ticks(lo,hi,step,special=[]){
  const n=Math.ceil((hi-lo)/step);
  return [...new Set([...Array.from({length:n+1},(_,i)=>lo+(hi-lo)*i/n),...special.filter(x=>x>lo&&x<hi)])].sort((a,b)=>a-b)
 }
 const xs=[42.66,78.3,86.3,96.1,107.4,137.7,145.1,156.6],zs=[22.41,32.41,45.21,49.96,56.4];
 const stops=v=>v.flatMap(t=>[t,t+.28]);
 const on=(a,vs)=>vs.some(t=>a>t&&a<t+.28);
 const tile=(x,z)=>on(x,xs)||on(z,zs)?brick:(Math.floor(x)+Math.floor(z))%2?0xd1cec6:0xcdcbc3;
 const height=(x,z)=>at(x,z)+.011;
 sheet(ticks(west,158.4,1.03,[...stops(xs),x0,x1]),ticks(north,50.4,.85,[...stops(zs),cap]),height,tile);
 sheet(ticks(west,x0,.88,stops(xs)),ticks(50.4,59.1,.95,stops(zs)),height,tile);
 sheet(ticks(west,x0,.87,[37.5,37.81,74.5,74.81,81.7,83.5]),ticks(59.1,outerZ,1.03,[60,62.22,66.06,75,76.4,78,92.6,95]),height,(x,z)=>{
  if(x>81.7&&x<83.5&&z>60&&z<95&&(z<75||z>78))return 0x343c3b;
  if(z>=92.6&&x<74.81)return z<92.86?0x55514b:tile(x,z);
  if(x>37.81&&x<74.5)return 0x72854c;
  return x<37.81||x<74.81?brick:0xceccc3
 });
 for(const [a,b] of [[60,75],[78,95]])for(const x of [81.6,83.6]){
  block(x,h+.1,(a+b)/2,.17,.2,b-a,0xb5b4aa)
 }
 // The cool paving below the two doors continues to the bridge approach.
 finishLibraryEast45(S,face,put,trim);
 // Protect the existing southeast plaza tree at the edge of the new paving.
 sheet(ticks(169.065,171.181,.54),ticks(96.267,98.383,.54),(x,z)=>at(x,z)+.04,()=>0x647c49);
 // The outer ends of the grade transition need retaining faces too.
 for(let z=north;z<50.4;z+=.78){
  const Z=Math.min(z+.78,50.4);
  face([158.4,0,z],[158.4,at(158.4,z),z],[158.4,at(158.4,Z),Z],[158.4,0,Z],stone)
 }
 // Elevation 018 shows a planted shoulder below the southwest glazing,
 // with a sloping pale coping descending to the low lake side.
 for(let x=x0;x<115.38;x+=.25){
  const X=Math.min(x+.25,115.38);
  const pt=(x,t,d=0)=>[x,bermHeight(x)*(1-.64*t)+d,south(x)+3.06*t];
  face(pt(x,0),pt(x,1),pt(X,1),pt(X,0),0x6b803e);
  face(pt(x,1),[x,-.03,south(x)+3.06],[X,-.03,south(X)+3.06],pt(X,1),0x8b7163);
  face(pt(x,.035,.06),pt(x,.105,.06),pt(X,.105,.06),pt(X,.035,.06),light);
  face(pt(x,.92,.035),pt(x,1,.035),pt(X,1,.035),pt(X,.92,.035),0xbdac9c);
  if(x===x0||X===115.38){
   const e=x===x0?x:X;
   face(pt(e,0),[e,-.02,south(e)],[e,-.02,south(e)+3.06],pt(e,1),stone)
  }
 }

 // The slab under the set-back ground facade doubles as the low-level ceiling.
 const corners=[[x0,50.4],[x1,50.4],[x1,south(x1)],[x0,south(x0)]];
 const ring=(y,col)=>face(...[0,3,2,1].map(i=>[corners[i][0],y,corners[i][1]]),col);
 ring(h-.009,cream);ring(h-.27,0xc7c6bd);
 const wet=[x0,lowerZ],east=[x1,lowerZ];
 face([x0,foot,lowerZ],[x0,foot,south(x0)],[x1,foot,south(x1)],[x1,foot,lowerZ],0xbab9b1);
 run(wet,east,-.24,h-.27,stone);
 run(wet,corners[3],-.26,h-.009,stone);
 for(let a=west;a<x0;a+=1){
  const b=Math.min(a+1,x0);
  face([a,-.26,outerZ],[a,at(a,outerZ),outerZ],[b,at(b,outerZ),outerZ],[b,-.26,outerZ],stone)
 }
 // Honed stone wall, two portals recessed under small grey canopies.
 function wall(a,b){
  if(b<=a)return;
  const d=b-a,z=(a+b)*.5;
  block(x1-.088,1.57,z,.176,3.74,d,light);
  for(let y=.84;y<3.44;y+=.77)block(x1+.005,y,z,.016,.015,d,0x929490);
  for(let u=a+1.85;u<b-.08;u+=1.85)block(x1+.008,1.707,u,.022,3.38,.016,0x9f9f98);
  block(x1+.017,.255,z,.04,.47,d,0x96988f)
 }
 let last=lowerZ;
 for(const z of lowerDoors45){
  wall(last,z-1.04);last=z+1.04;
  block(x1-.087,3.003,z,.176,.875,2.08,light);
  block(x1+.47,2.622,z,1.38,.128,2.53,0x848780);
  block(x1+.52,2.55,z,.072,.025,1.57,0xefe5cf);
  block(x1-.07,.059,z,.3,.12,2.08,stone);
  for(const k of [-1,1]){
   block(x1-.024,1.31,z+1.065*k,.286,2.59,.077,metal);
   block(x1-.14,1.298,z+1.115*k,.41,2.48,.06,0x475557);
   // Open double leaves sit against the inside returns.
   block(x1-.68,1.341,z+1.08*k,1.007,2.43,.064,0x35464c);
   block(x1-1.137,1.341,z+1.08*k,.053,2.43,.075,metal);
   block(x1-1.031,1.18,z+1.012*k,.047,.513,.048,0xcbc6b6)
  }
 }
 wall(last,south(x1));
 block(x1-.09,3.742,(lowerZ+south(x1))/2,.18,.94,south(x1)-lowerZ,light);
 block(x1-.04,h-.11,(lowerZ+south(x1))/2,.21,.205,south(x1)-lowerZ,cream);
 // Exposed lake-side glass leads into the sloping planted berm to the west.
 const rot=Math.atan(.1199);
 for(let x=x0;x<x1;x+=1.87){
  const X=Math.min(x1,x+1.87),cx=(x+X)/2,d=(X-x)*Math.hypot(1,.1199);
  block(cx,1.525,south(cx)-.054,d,3.86,.112,x<107||x>131?light:0x435864,rot);
  if(x>=107&&x<=131){
   block(x,1.89,south(x)+.014,.076,3.78,.125,metal,rot);
   block(cx,2.442,south(cx)+.013,d,.092,.097,metal,rot)
  }
  block(cx,3.711,south(cx),d,1.008,.28,cream,rot);
  block(cx,.167,south(cx),d,.34,.38,stone,rot)
 }
 for(const [x,z] of grid){
  block(x,2.034,z,.52,3.98,.52,cream);
  block(x,.334,z,.53,.43,.53,0x868784);
  block(x,h-.49,z,.714,.4,.714,light)
 }
 for(let z=65;z<106;z+=4.24){
  block(115.8,h-.304,z,57.2,.066,.095,0xe8e3d3);
  block(115.8,foot+.002,z,56.32,.004,.02,0xa4a097)
 }
}
