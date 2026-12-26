import {gymPorchDetail45,gymFinish45} from './gymDetail45.mjs';
import {glassBlocks45} from './gym-glass45.mjs';
import {gymAngle45,sill45,landingFloor45,landingLimit45,gymLobby45} from './gym-landing45.mjs';
// 体育馆_005 shows three runs with two planted terraces. All dimensions, including
// the number of risers, are a game fit to the existing upper sill, not a survey.
export const angle45=gymAngle45;
const C=Math.cos(angle45),D=Math.sin(angle45),toe=-38.43,top=-28.31,sill=sill45,
      height=3.65,first=.294,inner=4.45,outer=13.02;
const edge=i=>toe+.27125*i+(i>=10?.72:0)+(i>=21?.72:0);
const rise=i=>first+(height-first)*i/31;
export const treads45=Array.from({length:32},(_,i)=>({lo:edge(i),hi:edge(i+1),y:rise(i)}));

export function exteriorSteps45(S){
 const h=S.layout.find(q=>q.id==='W01');
 if(!h)return null;
 const panes=glassBlocks45(h),[cx,cz]=h.c,pad=S.grade22?.pads?.W01??0;
 const local=([x,z])=>{
  x-=cx;z-=cz;
  if(x< -7||x>34||z< -42||z> -9)return null;
  const u=Math.abs(x*C+z*D),v=z*C-x*D;
  return u>16.3||v<toe-.6||v> -21.2?null:[u,v]
 };
 function surface(p){
  // The gallery and court finishes have fixed elevations relative to the gym datum.
  const dx=p[0]-cx,dz=p[1]-cz;
  if(Math.abs(dx)<48&&Math.abs(dz)<39){
   const finish=gymFinish45(dx*C+dz*D,dz*C-dx*D);
   if(finish)return finish+pad-(S.grade22?.at(...p)??0)
  }
  const loc=local(p);if(!loc)return 0;
  const [u,v]=loc;
  if(v>=sill)return landingFloor45(u,v);
  if(u>outer||v<toe||v>sill||(v<top&&u<inner))return 0;
  const y=v>=top?height:treads45.find(t=>v<t.hi)?.y??height;
  // Keep the visible treads horizontal while the motor operates above the local TIN.
  return y+pad-(S.grade22?.at(...p)??0)
 }
 function blocks(p,y,H,R){
  if(panes(p,y,H,R))return true;
  const loc=local(p);if(!loc)return false;
  const [u,v]=loc;
  if(landingLimit45(u,v,y,H,R))return true;
  if(v>=sill||v<toe-R||u>outer+.38+R)return false;
  if(u>outer-R||u<inner+R&&v<top+R)return true;
  return surface(p)>y+.242;
 }
 // The old polygon extends across both stairs. Only replace the wall in their
 // footprint. The sill separates the outdoor flights from the indoor lobby.
 function outside(p){
  const loc=local(p);return !!loc&&loc[0]<=outer+.19&&loc[1]<sill;
 }
 return {surface,blocks,outside}
}

export function buildStairs45(T,shape,rail,box,stick){
 const stone=0xd6d9d6,margin=0xe6e5df,r=new T.Object3D(),rows=[],leaves=[];
 function trim(x,y,z,w,h,d,color,angle=0,turn=0){
  r.position.set(x,y,z);r.scale.set(w,h,d);r.rotation.set(angle,turn,0);r.updateMatrix();
  rows.push([r.matrix.clone(),new T.Color(color)]);
 }
 let index=0;
 function tube(x,a,b){
  const dz=b[0]-a[0],dy=b[1]-a[1];
  r.position.set(x,(a[1]+b[1])/2,(a[0]+b[0])/2);r.rotation.set(Math.atan2(dz,dy),0,0);
  r.scale.set(1,Math.hypot(dy,dz),1);r.updateMatrix();rail.setMatrixAt(index++,r.matrix);
 }
 // Preserve the 64 closed box slots and 24 steel sections in the baked shell.
 // Each pair of former slab/nosing slots now provides two complete steps.
 for(const {lo,hi,y} of treads45)for(const side of [-1,1]){
  const mid=side*(outer+inner)/2;
  box(mid,(y-.05)/2,(lo+hi)/2,outer-inner,y+.05,hi-lo,0xb9bfbe);
  trim(mid,y-.018,(lo+hi)/2-.008,outer-inner,.035,hi-lo+.015,margin);
  trim(mid,y-.051,lo-.002,outer-inner,.017,.009,0x818b8c);
  for(const k of [-1,1])trim(mid+k*1.47,y+.001,(lo+hi)/2,.009,.003,hi-lo,0x8d9490);
 }
 const sections=[[toe,first],[edge(10)-.72,rise(9)],[edge(10),rise(9)],
                 [edge(21)-.72,rise(20)],[edge(21),rise(20)],[top,height],[sill,height]];
 for(const s of [-1,1]){
  const x=s*(outer+.17);
  // Uprights, level landings and inclined spans share endpoints.
  for(let k=0;k<6;k++){
   const [a,y]=sections[k],[b,Y]=sections[k+1],L=Math.hypot(b-a,Y-y),angle=-Math.atan2(Y-y,b-a);
   tube(s*(outer-.025),[a,y+.95],[b,Y+.95]);
   tube(s*(outer-.025),[a,y+.52],[a,y+.95]);
   trim(x,(y+Y)/2+.41,(a+b)/2,.36,.70,L+.025,stone,angle);
   trim(x,(y+Y)/2+.78,(a+b)/2,.39,.065,L+.025,margin,angle);
   const n=Math.ceil((b-a)/.6);
   for(let j=0;j<n;j++){
    const z=a+(j+.5)*(b-a)/n,cap=y+(Y-y)*(j+.5)/n+.27;
    trim(x,(cap-.06)/2,z,.344,cap+.06,(b-a)/n,0xbfc6c5);
   }
  }
  // The first two flights flank sloped green beds. The upper one flanks brick.
  for(const [a,b,y,Y]of [[toe,edge(10),first,rise(9)],[edge(10),edge(21),rise(9),rise(20)]])
   stick([s*(inner-.075),y+.2,a],[s*(inner-.075),Y+.2,b],.15,margin,.24);
 }
 // Five original boxes carry the two planter bases, their stone headers and the upper planter.
 const w=2*inner;
 for(const [a,b,y,Y]of [[toe,edge(10),first,rise(9)],[edge(10),edge(21),rise(9),rise(20)]]){
  const dz=b-a,dy=Y-y,L=Math.hypot(dz,dy),angle=-Math.atan2(dy,dz);
  box(0,y/2,(a+b)/2,w,y,dz,0x999a8b);
  box(0,(y+.236)/2,a+.07,w,y+.236,.14,margin);
  trim(0,(y+Y)/2+.094,(a+b)/2+.07,w-.22,.29,L-.40,0x4a6633,angle);
  trim(0,y+.32,a+.14,w,.095,.315,margin);
  for(let j=0;j<15;j++){
   const v=(j+.5)/15;
   trim(0,(y+dy*v)/2-.018,a+dz*v,w-.1,y+dy*v+.025,dz/15,0xa8ac9b);
  }
  // Deterministic small clusters break up the clipped hedge silhouette.
  for(let j=0;j<12;j++)for(let i=0;i<31;i++){
   const id=j*31+i,t=.081+.855*(j+.47+.18*Math.sin(id*35))/12;
   r.position.set((i-15)*.267+.053*Math.sin(id*47),y+dy*t+.181+.033*Math.sin(id*13),a+dz*t);
   r.scale.set(.221,.145,.235);r.rotation.set(angle,.87*Math.sin(id*2),.16*Math.cos(id*3));r.updateMatrix();
   const n=Math.abs(Math.sin(51.12*id+13.42*j));
   leaves.push([r.matrix.clone(),new T.Color([0x405c29,0x4c7732,0x386332,0x577739,0x456b2d][Math.floor(n*4.999)])]);
  }
 }
 const hedge=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.96}),leaves.length);
 hedge.name='W01 / 双层绿篱';hedge.userData.artReturn=true;hedge.receiveShadow=true;
 leaves.forEach(([m,c],i)=>{hedge.setMatrixAt(i,m);hedge.setColorAt(i,c)});
 shape.add(hedge);
 for(const s of [-1,1]){
  for(let j=0;j<12;j++)trim(s*2.285,12.02+j*.146,-26.707,4.39,.057,.097,0xcd8058,-.27);
  for(let j=-1;j<=1;j++)trim(s*2.285+j*1.12,12.83,-26.632,.046,1.72,.134,0xcc7857)
 }
 const a=edge(21),b=top;
 box(0,1.983,(a+b)/2,w,3.966,b-a,0x9d5743);
 trim(0,3.99,(a+b)/2,w+.06,.054,b-a+.045,margin);
 trim(0,4.064,(a+b)/2,w-.21,.14,b-a-.22,0x587039);
 for(let j=0;j<12;j++)for(let k=0;k<21;k++){
  const x=-inner+.213+k*.423+(j%2)*.212;
  if(x+.2>inner)continue;
  trim(x,3.907-j*.119,a-.013,.41,.108,.034,[0xbb7552,0xb5684e,0x974b39,0xcf8d6a][(k+3*j)%4]);
 }
 gymLobby45(T,shape);
 gymPorchDetail45(T,shape,treads45);
 const details=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.84}),rows.length);
 details.name='W01 / 石阶收边、栏板与红砖花池';
 details.userData.artReturn=true;details.castShadow=true;details.receiveShadow=true;
 rows.forEach(([m,c],i)=>{details.setMatrixAt(i,m);details.setColorAt(i,c)});
 shape.add(details);
}
