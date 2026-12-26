import {academyBridgeLevel45,academyBridgeBlocked45} from './academyEast45.mjs';
import {clockCourt45} from './clockCourt45.mjs';
import {infoPostBlocked45} from './infoWings45.mjs';
import {lanSouthLevel45} from './lanSouth45.mjs';
import {dormLanes45} from './dormLanes45.mjs';
import {kaiWalls45} from './kaiSouth45.mjs';
import {circle45} from './circle45.mjs';
import {lowerSupport45,lowerBlocked45,libraryBoundary45} from './libraryBase45.mjs';
import {songCollision45} from './songWalk45.mjs';
import {poolRailHit45} from './pool-ladder45.mjs';
import {stairSupport45} from './switchback45.mjs';
import {racketBlocked45} from './racket45.mjs';
import {standBarrier45,centralPass45} from './standPass45.mjs';
import {courtyardPhysics45} from './terraces45.mjs';
import {guiyuanCollision45} from './guiyuan45.mjs';
import {yardBlocked45} from './yard45.mjs';
import {hallCourtBlocks45} from './hallCourt45.mjs';
import {taiheBlocks45,taiheFloor45} from './taihe45.mjs';
import {poolHouseCollision45} from './pool-house45.mjs';
import {aqueductCollision45} from './aqueduct45.mjs';
import {poolFencePlan45} from './poolFences45.mjs';
import {swimLanes45} from './sport24.mjs';
import {trunkBlocked45} from './trees45.mjs';
import {exteriorSteps45} from './sport-steps45.mjs';
import {gymLimit44} from './gym-return44.mjs';
import {edgeProfile44}from './perimeter44.mjs';
import {promenade40} from './promenade40.mjs';
import {edgeFloor39} from './verge39.mjs';
import {blocks38} from './front-pairs38.mjs';
import {trackZone36} from './cover36.mjs';
import {facadeBodies36} from './v6-secondary.js';
import {step27}from './porches27.mjs';
import {profileCollision25} from './wing25.mjs';
import {stepSurface} from './landings22.mjs';
import {hitsFlightGuard} from './flight-guard.mjs';
import {shorelinePhysics} from './shoreline.mjs';
import {applyFacadeLevels,floorContains,maskContains,roofAt,floorIndexAt} from './v8/groups/floor-engine.mjs';
export {floorIndexAt};
import {wallDepthFor} from './v8/groups/exterior-liner.mjs';
// The registered virtual perimeter and old outside contact plane stay fixed. Only the
// additional wall body goes inward. Capsule vs oriented rectangles also preserves the
// side surfaces of the original door and its head; never fabricate walls for open shelters.
export function buildPerimeterCollision(h){
 const thickness=wallDepthFor(h);if(!Number.isFinite(thickness)||thickness<0)throw Error('Invalid wall depth '+h.id);
 const area=h.ring.reduce((v,a,i)=>{const b=h.ring[(i+1)%h.ring.length];return v+a[0]*b[1]-b[0]*a[1]},0),sign=area>=0?1:-1;
 const outside=.095, parts=[];
 if(thickness>0)for(const [a,b,lo,hi] of h.walls||decomp(h)){
   const x=b[0]-a[0],z=b[1]-a[1],length=Math.hypot(x,z);if(length<=1e-7||hi<=lo)continue;
   const tx=x/length,tz=z/length;
   parts.push({a,tx,tz,ix:-tz*sign,iz:tx*sign,length,lo,hi});
 }
 return {depth:thickness,inner:thickness-outside,outside,parts,open:thickness===0};
}
export function perimeterBlocked(h,p,y,H=1.72){
 const c=h.v8WallBody;if(!c||c.open)return false;
 for(const w of c.parts){
   if(y+H<=w.lo+.015||y>=w.hi-.005)continue;
   const x=p[0]-w.a[0],z=p[1]-w.a[1],along=x*w.tx+z*w.tz,side=x*w.ix+z*w.iz;
   const du=Math.max(-along,along-w.length,0),dv=Math.max(-c.outside-side,side-c.inner,0);
   if(du*du+dv*dv<R*R-1e-10)return true;
 }
 return false;
}
export const R=.30, EYE=1.64;
export function inside(p,q){let b=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],v=q[j];if((a[1]>p[1])!=(v[1]>p[1])&&p[0]<(v[0]-a[0])*(p[1]-a[1])/(v[1]-a[1])+a[0]) b=!b;}return b}
export const inParts=(p,ps)=>ps.some(g=>inside(p,g.o)&&!g.h.some(h=>inside(p,h)));
const near=(p,h,pad)=>{const b=h.bb;return p[0]>=b[0]-pad&&p[0]<=b[2]+pad&&p[1]>=b[1]-pad&&p[1]<=b[3]+pad};
export function local(pt,s){const x=pt[0]-s.c[0],z=pt[1]-s.c[1],c=Math.cos(s.a),v=Math.sin(s.a);return [x*c+z*v,-x*v+z*c]}
export function toWorld(u,v,s){const c=Math.cos(s.a),d=Math.sin(s.a);return [s.c[0]+c*u-d*v,s.c[1]+d*u+c*v]}
function distance(p,a,b){const x=b[0]-a[0],z=b[1]-a[1],l=x*x+z*z,t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/l));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*z)}
export function decomp(h){let ws=[];h.ring.forEach((a,i)=>{const b=h.ring[(i+1)%h.ring.length];if(i!==h.door.edge){ws.push([a,b,0,h.height]);return}const d=h.door,dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),f=d.w/(2*L),p=[d.p[0]-dx*f,d.p[1]-dz*f],q=[d.p[0]+dx*f,d.p[1]+dz*f];ws.push([a,p,0,h.height],[q,b,0,h.height],[p,q,2.64,h.height]);});return h.id==='D21'&&h.levelYs?.length===4?kaiWalls45(h,ws):ws}
import {residenceFences45} from './residenceFence45.mjs';
export function createPhysics(S){
 const pool45=poolFencePlan45(S);
 const bleachers=S.layout.find(h=>h.id==='W02');
 if(bleachers)bleachers.door=centralPass45(bleachers);
 const lanes45=dormLanes45(S),fences45=residenceFences45(S);applyFacadeLevels(S);const shore=shorelinePhysics(S,inParts,R),steps=stepSurface(S);const houses=S.layout,water=S.land.filter(l=>l.kind==='lake');for(const h of houses){h.walls=decomp(h);h.v8WallBody=buildPerimeterCollision(h);}const ps24=S.sport24,ca24=Math.cos(ps24?.angle||0),sa24=Math.sin(ps24?.angle||0);
 function poolEdge24(p,y){if(!ps24)return false;const x=p[0]-ps24.center[0],z=p[1]-ps24.center[1];
   if(x>51||x< -93||z>51||z< -115)return false;
   const u=x*ca24-z*sa24,v=x*sa24+z*ca24;
   return ps24.nets.some(([a,b,A,B])=>u>Math.min(a,A)-R-.048&&u<Math.max(a,A)+R+.048&&v>Math.min(b,B)-R-.048&&v<Math.max(b,B)+R+.048)||ps24.pools.some(([a,b,w,h])=>{
     const x=Math.abs(u-a),z=Math.abs(v-b)-h*.5;
     if(x<w*.5+.27+R&&z<.27+R)return true;
     if(poolRailHit45(x-w*.5,v-b,h,y,R))return true;
     if(y>=.63||x>=w*.5||z>=.84+R)return false;
     const pitch=w/swimLanes45;
     return Math.abs(x-pitch*Math.round(x/pitch))<.295+R
   })
 }
 const publicFront40=promenade40(S),library=houses.find(h=>h.id==='L01')?.court45;
 const gymStairs=exteriorSteps45(S),gymJamb44=gymLimit44(S),wallMap44=edgeProfile44(S),pairedBody38=blocks38(S),covered36=trackZone36(S),court36=S.gates?.some(h=>h.id==="GATE-SECOND")?facadeBodies36(S):null,frontBody=profileCollision25(S),decks=step27(S);
 const disk45=circle45(S),courtSteps=courtyardPhysics45(S),songSteps=songCollision45(S);
 const annex45=poolHouseCollision45(S);
 const aqueduct=aqueductCollision45(S),gui=guiyuanCollision45(S),standBarrier=standBarrier45(S);
 const towers=clockCourt45(S);
 function blocked(p,y,H=1.72){
 if(academyBridgeBlocked45(S,p,y,H,R)||towers.blocked(p,y,H,R))return true;
 if(S.lakeHall45?.blocked(p,y,H,R))return true;
 if(S.plum45?.blocked(p,y,H,R))return true;
 if(S.twinCourt45?.blocked(p,y,H,R))return true;
 if(S.parkingBoards45?.(p,y,H,R))return true;
 if(S.lotCars45?.blocked(p,y,H,R))return true;
 if(pool45.blocks(p,y,H,R))return true;
 if(infoPostBlocked45(S,p,y,H,R))return true;
 if(lanes45?.blocked(p,y,H,R)||fences45?.blocked(p,y,H,R))return true;
 const lower=lowerBlocked45(p,y,H,R);if(lower!=null)return lower;
 if(annex45?.(p,y,H,R))return true;
 if(aqueduct.blocked(p,y,H,R)||racketBlocked45(p,y,H,R))return true;
 if(standBarrier?.(p,y,H,R))return true;
 if(songSteps?.blocked(p,y,H,R)||courtSteps?.blocked(p,y,H,R))return true;
 if(disk45?.blocked(p,y,H,R))return true;
 if(gui?.blocked(p,y,H,R))return true;
 if(yardBlocked45(p,y,H,R,S))return true;
 if(hallCourtBlocks45(p,y,H,R,S))return true;
 const indoor36=covered36?.blocked(p,y,H,R);if(indoor36!=null)return indoor36;
 if(taiheBlocks45(p,y,H,R)||taiheFloor45(p,S)>y+.242)return true;
 if(S.gates&&trunkBlocked45(p,y,H,R)||library?.blocked(p,y,H,R))return true;
 if(gymStairs?.blocks(p,y,H,R)||gymJamb44(p,y,H,R)||wallMap44?.blocks(p,y,H,R))return true;if(publicFront40?.blocked(p,y,H,R))return true;if(pairedBody38(p,y,H,R)||court36?.test(p,y,H,R)||frontBody(p,y,H,R)||decks.blocks(p,y,H,R)||decks.surface(p)>y+.242||poolEdge24(p,y))return true;if(shore.blocks(p,y,H)||steps(p)>y+.242)return true;for(const f of S.propBlocks||[]){if(aqueduct.omit(f)||(f.role==='sport24-lamp'&&pool45.old.has(f)))continue;if(y<f.y+f.H-.01&&y+H>f.y+.015&&(f.radius?Math.hypot(p[0]-f.x,p[1]-f.z)<f.radius+R:Math.abs(p[0]-f.x)<f.w/2+R&&Math.abs(p[1]-f.z)<f.d/2+R))return true;}if(water.some(w=>inParts(p,w.parts))&&!S.winter31?.ice(p))return true;
for(const h of houses){if(!near(p,h,1))continue;
if(h.id==='W01'&&gymStairs?.outside(p))continue;
if(h.id==='L02'&&decks.outsideHall(p))continue;
if(perimeterBlocked(h,p,y,H)||hitsFlightGuard(h,p,y,H,R))return true;
if(inside(p,h.ring)){
const nativeRoof=h.v9OutdoorOpenSky===true?Infinity:roofAt(h,p),roof=h.v9StandRoofAt?.(p,nativeRoof)??nativeRoof;if(y<roof-.06&&y+H>roof-.14)return true;
for(let lev=1;lev<h.levels;lev++){const slab=h.levelYs[lev];if(y<slab-.045&&y+H>slab-.12&&floorContains(h,lev,p))return true}
}
if(h.furn)for(const f of h.furn)if(y<f.y+f.H-.01&&y+H>f.y&&p[0]>f.x-f.w/2-R&&p[0]<f.x+f.w/2+R&&p[1]>f.z-f.d/2-R&&p[1]<f.z+f.d/2+R)return true;
}return false}
function support(p,y){const lower=lowerSupport45(p,y);if(lower!=null)return lower;const bed36=covered36?.level(p,y);if(bed36!=null)return bed36;if(S.winter31?.ice(p))return S.winter31.height(p);let top=Math.max(academyBridgeLevel45(S,p,y),towers.level(p,y),lanSouthLevel45(S,p),fences45?.ju?.level(p)||0,S.lakeHall45?.level(p)||0,S.plum45?.level(p)||0,S.parkingLevel45?.(p)||0,S.twinCourt45?.level(p)||0,songSteps?.level(p)||0,courtSteps?.surface(p)||0,disk45?.surface(p,y)||0,gui?.surface(p)||0,taiheFloor45(p,S),library?.surface(p,y)||0,gymStairs?.surface(p)||0,publicFront40?.level(p)||0,edgeFloor39(S,p),shore.floor(p),steps(p),decks.surface(p));for(const h of houses){if(!near(p,h,.02)||!inside(p,h.ring)) continue;top=Math.max(top,stairSupport45(h,p,y));
for(let l=h.levels-1;l>0;l--){if(h.levelYs[l]<=y+.24&&floorContains(h,l,p)){top=Math.max(top,h.levelYs[l]);break}}
}return S.winter31&&top<.048?Math.max(top,S.winter31.snowAt(p)):top}
const terrain=(x,z)=>S.grade22?.at(x,z)||0;
function supportWorld(p,y){const offset=terrain(p[0],p[1]);return offset+support(p,y-offset)}
function attempt(st,p){
 const change=terrain(p[0],p[1])-terrain(st.x,st.z);
 const current=libraryBoundary45([st.x,st.z],p)?st.y-change:st.y;
 const next=support(p,current);
 if(blocked(p,Math.max(current,next),st.bodyHeight??1.72))return false; if(next+change>st.y+.24)return false;
// Do not sidestep off an open stairwell into a long drop. Reach floors only at landings.
if(st.y-next-change>.33)return false;st.x=p[0];st.z=p[1];st.y=next;return true}
function move(st,dx,dz){const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.11));for(let i=0;i<count;i++){
const p=[st.x+dx/count,st.z+dz/count];if(!attempt(st,p)){if(dx)attempt(st,[st.x+dx/count,st.z]);if(dz)attempt(st,[st.x,st.z+dz/count]);}}return st}
function locate(p){return houses.find(h=>near(p,h,.2)&&inside(p,h.ring)&&!(h.id==='W01'&&gymStairs?.outside(p))&&!(h.id==='L02'&&decks.outsideHall(p)))}
function airMove(st,dx,dz){const oldBase=terrain(st.x,st.z);let count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.075));for(let i=0;i<count;i++){
const a=st.x+dx/count,b=st.z+dz/count;
const free=(x,z)=>{
 const y=x>84&&x<177&&z>20&&z<116?st.y+oldBase-terrain(x,z):st.y;
 return !blocked([x,z],y,st.bodyHeight)
};
if(free(a,b)){st.x=a;st.z=b}else{if(free(a,st.z))st.x=a;if(free(st.x,b))st.z=b}}
st.y+=oldBase-terrain(st.x,st.z)}
 lanes45?.fit(support);
 return {blocked,support,supportWorld,terrain,move,locate,airMove};}
export function furnish(h){const s=h.stair, result=[];const [x0,z0,x1,z1]=h.bb,v0=[h.door.p[0]+h.door.n[0]*4,h.door.p[1]+h.door.n[1]*4];
const type=h.id[0]==='D'?'bench':h.id==='C01'?'table':h.id==='L01'?'shelf':'table';const w=type==='shelf'?1.15:1.65,d=type==='shelf'?.52:.68,H=type==='shelf'?1.52:type==='bench'?.44:.74;let segs=decomp(h);
for(let z=z0+2.4;z<z1-1.6;z+=4.8){for(let x=x0+3;x<x1-2;x+=5.6){if(result.length>=Math.max(2,Math.min(12,Math.floor((x1-x0)*(z1-z0)/90))))break;
if(!inside([x,z],h.ring)||segs.some(([a,b])=>distance([x,z],a,b)<2.4)||Math.hypot(x-v0[0],z-v0[1])<5.8||Math.hypot(x-h.door.p[0],z-h.door.p[1])<6.5)continue;
if(s){const uv=local([x,z],s);if(Math.abs(uv[0])<6.8&&Math.abs(uv[1])<3.9)continue}
result.push({x,z,w,d,H,y:0,type});}}return result}
export function audit(S,phy){const tests=[];let stairs=0;for(const h of S.layout){const {p,n}=h.door, st={x:p[0]-n[0]*2,z:p[1]-n[1]*2,y:0};let before=phy.locate([st.x,st.z]);phy.move(st,n[0]*4,n[1]*4);const en=phy.locate([st.x,st.z])?.id===h.id&&before?.id!==h.id;phy.move(st,-n[0]*4,-n[1]*4);const ex=phy.locate([st.x,st.z])?.id!==h.id;const walls=decomp(h).filter(w=>w[2]===0).sort((a,b)=>Math.hypot(b[1][0]-b[0][0],b[1][1]-b[0][1])-Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1]));const [a,b]=walls[0];const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],openPerimeter=h.v8WallBody.open;let wl=openPerimeter?!perimeterBlocked(h,mid,0):phy.blocked(mid,0);
let stOK=true,failedFlights=[];
const legs=h.flights;
const stairTest=legs.length?{x:legs[0].entry[0],z:legs[0].entry[1],y:legs[0].start}:null;
function trace(points,level,reverse){
 const s=legs[level],heights=[s.start,s.turn45.mid,s.turn45.mid,s.end];
 let ok=true;
 for(let j=0;j<points.length;j++){
  const p=points[j];
  phy.move(stairTest,p[0]-stairTest.x,p[1]-stairTest.z);
  if(Math.hypot(stairTest.x-p[0],stairTest.z-p[1])>.055||
     Math.abs(stairTest.y-heights[reverse?points.length-j-1:j])>.035){ok=false;break}
 }
 if(!ok||!s.maskFit||!s.lowerLanding||!s.upperLanding){
   stOK=false;failedFlights.push({level:level+1,reverse,mask:s.maskFit,landings:[s.lowerLanding,s.upperLanding]})
 }
}
for(const [level,s] of legs.entries())trace(s.route,level,false);
for(let i=legs.length-1;i>=0;i--)trace(legs[i].route.slice().reverse(),i,true);
stairs+=legs.length;
tests.push({id:h.id,enter:en,leave:ex,wall:wl,openPerimeter,wallDepth:h.v8WallBody.depth,stairs:stOK,failedFlights})}return {entries:tests.length,flights:stairs,failures:tests.filter(t=>!t.enter||!t.leave||!t.wall||!t.stairs),tests}}

export function newMotor(st){Object.assign(st,{eyeHeight:1.64,bodyHeight:1.72,runTime:0,slideLeft:0,vy:0,air:false,crouched:false,slideX:0,slideZ:0,action:'站立'});return st}
export function stepMotor(phy,st,cmd,dt){dt=Math.max(0,Math.min(.05,dt));if(!dt)return st;const c=!!cmd.crouch,press=c&&!st._crouch;st._crouch=c;const jump=!!cmd.jump&&!st._jump;st._jump=!!cmd.jump;
let x=cmd.x||0,z=cmd.z||0,k=Math.max(1,Math.hypot(x,z));x/=k;z/=k;const moving=Math.hypot(x,z)>.15;
if(press&&st.runTime>=1-1e-7&&moving&&!st.air&&st.slideLeft<=0){st.slideLeft=.76;const m=Math.hypot(x,z);st.slideX=x/m;st.slideZ=z/m}
const p=[st.x,st.z];const stand=!phy.blocked(p,st.y,1.72);st.crouched=c||st.slideLeft>0||!stand;st.bodyHeight=st.crouched?.88:1.72;st.eyeHeight=st.crouched?.78:1.64;
if(jump&&!st.air&&!st.crouched){st.air=true;st.vy=4.15}
const prevX=st.x,prevZ=st.z;const sprint=cmd.run&&moving&&!st.crouched&&!st.air;let speed=sprint?5.8:st.crouched?1.75:3.15;
if(st.slideLeft>0){speed=3+5.2*(st.slideLeft/.76);x=st.slideX;z=st.slideZ;st.slideLeft=Math.max(0,st.slideLeft-dt)}
if(st.air){phy.airMove(st,x*speed*dt,z*speed*dt);let y=st.y+st.vy*dt-.5*9.81*dt*dt;st.vy-=9.81*dt;
if(st.vy>0&&phy.blocked([st.x,st.z],y,st.bodyHeight)){st.vy=0;y=st.y}
const floor=phy.support([st.x,st.z],st.y-.245);
if(st.vy<=0&&y<=floor+.015){if(!phy.blocked([st.x,st.z],floor,st.bodyHeight)){st.y=floor;st.vy=0;st.air=false}else{st.vy=0}}
else if(!phy.blocked([st.x,st.z],y,st.bodyHeight)){st.y=y}else{st.vy=Math.min(0,st.vy);}
}else phy.move(st,x*speed*dt,z*speed*dt);
const progress=Math.hypot(st.x-prevX,st.z-prevZ);
if(st.slideLeft>0&&progress<.04*dt)st.slideLeft=0;
st.runTime=sprint&&progress>speed*dt*.45?st.runTime+dt:0;
st.action=st.slideLeft>0?'滑铲':st.air?'跳跃':st.crouched?'下蹲':sprint&&progress>.001?'奔跑':moving?'步行':'站立';return st}
