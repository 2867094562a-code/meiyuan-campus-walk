import {parkingBlocked45,parkingLift45} from './parking45.mjs';
// Athletic field frame. U is east, V is south. Survey anchors are approximate.
export const drop=4.68,face=54,rim=61,half=42.195,west=-.192,east=-.044,stop=.737;
export const polar=(a,r)=>[r*Math.sin(a),half+r*Math.cos(a)];
export const line=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
export const arcs=[line(-stop,west,32),line(west,east,9),line(east,stop,46)];
export const arc=arcs.flatMap((v,i)=>v.slice(i?1:0));
// Cross sections start at the outer drainage grate and follow the bend up to the street.
export const path=[
 [polar(west,face),polar(east,face)],
 [polar(west,rim),polar(east,rim)],
 [[-14.80,108.16],[-7.30,111.63]],
 [[-18.63,113.89],[-11.77,118.02]],
 [[-24.02,120.09],[-17.42,124.33]],
 [[-29.60,124.97],[-23.10,129.35]]
];
export const well=[36.55,47.8,74.44,77.46],riseStart=38;
export const wellLoop=s=>[[36.55*s,74.44],[47.8*s,74.44],[47.8*s,77.46],[36.55*s,77.46]];
export const trench=[...arc.map(a=>polar(a,50.7)),...arc.slice().reverse().map(a=>polar(a,rim))];
export const rampCut=[...path.slice(1).map(q=>q[0]),...path.slice(1).reverse().map(q=>q[1]),...arcs[1].slice(1,-1).reverse().map(a=>polar(a,rim-.19))];
export const innerLoop=[[-49,55.5],[49,55.5],[49,65],[36.55,65],[36.55,77.46],[36.55,82.2],...arc.slice().reverse().filter(a=>a<=west||a>=east-1e-8).map(a=>polar(a,face)),[-36.55,82.2],[-36.55,77.46],[-36.55,65],[-49,65]];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function segment(p,a,b){
 const x=b[0]-a[0],z=b[1]-a[1],f=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z)));
 return Math.hypot(p[0]-a[0]-f*x,p[1]-a[1]-f*z)
}
export function trackZone36(S){
 if(!S.field23||!S.cover36)return null;
 const F=S.field23,C=Math.cos(F.rotation),D=Math.sin(F.rotation),[X,Z]=F.center;
 const uv=(x,z)=>[(x-X)*C-(z-Z)*D,(x-X)*D+(z-Z)*C],world=(u,v)=>[X+u*C+v*D,Z+v*C-u*D];
 const base=S.grade22?.pads?.W02??0,ground=p=>(S.grade22?.at(...world(...p))??base)-base;
 const pillars=[];
 for(let j=0;j<4;j++)for(let i=-5;i<=5;i++){
  const u=i*8.5,v=65+j*8.5;
  if(Math.abs(u)<36.1&&Math.hypot(u,v-half)<52.83)pillars.push([u,v])
 }
 for(let i=0;i<=14;i++){
  const a=(i/14*2-1)*.723;
  if(a>west-.02&&a<east+.02)continue;
  const q=polar(a,53.12);
  if(!pillars.some(p=>dist(q,p)<2.6))pillars.push(q)
 }
 const route=path.map(pair=>pair.map(p=>p.slice()));
 const lengths=[0];
 for(let i=1;i<path.length;i++)lengths.push(lengths[i-1]+.5*(dist(path[i-1][0],path[i][0])+dist(path[i-1][1],path[i][1])));
 const top=path.at(-1).map(ground);
 const ramp=route.map((pair,i)=>pair.map(([u,v],j)=>[u,-drop+(top[j]+drop)*lengths[i]/lengths.at(-1),v]));
 const faces=[],rails=[];
 for(let i=1;i<ramp.length;i++){
  const [a,b]=ramp[i-1],[c,d]=ramp[i];
  faces.push([a,b,c],[c,b,d]);
  for(let j of [0,1])rails.push([path[i-1][j],path[i][j]])
 }
 function slope(x,z){
  for(const [[u,y,v],[p,h,q],[l,k,m]] of faces){
   const t=(p-u)*(m-v)-(q-v)*(l-u);
   const a=((x-u)*(m-v)-(z-v)*(l-u))/t,b=((z-v)*(p-u)-(x-u)*(q-v))/t;
   if(a>=-1e-6&&b>=-1e-6&&a+b<=1.000001)return y+(h-y)*a+(k-y)*b
  }
  return null
 }
 function env(p,y){
  if(Math.abs(p[0]-X)>63||p[1]-Z<51||p[1]-Z>135)return null;
  const [u,v]=uv(...p),w=Math.abs(u),r=Math.hypot(u,v-half),a=Math.atan2(u,v-half);
  const off=(S.grade22?.at(...p)??base)-base,alt=y+off;
  const rate=v>=95.1&&u<0?slope(u,v):null;
  const stairs=w>=36.55&&w<47.8&&v>=74.44&&v<=77.46;
  const room=v>=55.5&&(w<=49&&v<=65||w<36.55&&v<=Math.max(82.2,half+Math.sqrt(face*face-u*u))||stairs);
  const below=room&&alt< -1.80;
  let floor=rate;const hump=parkingLift45(u,v);if(hump>0)floor=off+hump;
  if(stairs)floor=-drop+Math.max(0,Math.min(28,Math.ceil((w-riseStart)/.35-1e-6)))*drop/28;
  else if(below)floor=-drop;
  else if(floor==null&&Math.abs(a)<=stop&&r>=50.7&&r<=54.05)floor=0;
  return {u,v,w,r,a,alt,below,stairs,room,onRamp:rate!=null,floor:floor==null?null:floor-off}
 }
 function blocked(p,y,H,R){
  const e=env(p,y);if(!e)return null;
  const {u,v,w,r,a,alt,below,stairs,onRamp}=e,loc=[u,v];
  if(parkingBlocked45(u,v,y,H,R))return true;
  if(v>94.4&&v<130.1&&u<0&&rails.some(([a,b])=>segment(loc,a,b)<R+.12))return true;
  if(onRamp)return false;
  // The two end flights are lit from above but their upper gates are closed.
  if(v>=74.44-R-.09&&v<=77.46+R+.09&&w>=36.55-R-.09&&w<=47.8+R+.09){
   if(w>=47.72-R||v<=74.49+R||v>=77.41-R)return true;
   if(w<36.55+R+.08&&alt>-1.82)return true;
   if(stairs)return false
  }
  const throat=a>west&&a<east&&alt< -1.82;
  if(!throat&&Math.abs(a)<=stop+.008&&r>face-.26-R&&r<rim+R+.1)return true;
  if(below){
   if(alt+H>-.29||v<55.59+R||w>49-R||u>27.8-R&&u<33.4+R&&v<56.98+R)return true;
   if(v>65-R&&w>36.55-R&&!(v>74.49+R&&v<77.41-R))return true;
   if(pillars.some(([x,z])=>Math.abs(x-u)<.37+R&&Math.abs(z-v)<.37+R))return true;
   return false
  }
  if(alt< -2.2&&w<52&&v>=54&&v<97)return true;
  return null
 }
 return {world,uv,base,pillars,env,blocked,ground,ramp,faces,level:(p,y)=>env(p,y)?.floor??null}
}
