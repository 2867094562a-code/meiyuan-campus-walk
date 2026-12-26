import {createFoyer38} from '../../foyer38.mjs';
import {streamRooms36} from '../../stream36.mjs';
import {canRegisterGameLift} from './lift-policy.mjs';
import {createDormExhibits} from '../../v9/dorm/tour.mjs';
import {profiles as A} from './teaching.mjs';import {profiles as B} from './living.mjs';import {profiles as C} from './ancillary.mjs';import {profiles as D} from './public-upper.mjs';
import {floorSpecs} from './floors.mjs';import {planFloorCell,planLift} from './layout.mjs';import {fitLevel} from './floorfit.mjs';import {buildFunctionalFloor} from './room-kit.mjs';import {createLiftSystem} from './lift.mjs';import {createPublicInteraction} from '../roam/interaction.mjs';import {createInteriorUI} from '../roam/ui.mjs';import {floorIndexAt,indoorHeight45} from './floor-engine.mjs';
export const PROFILES={...A,...B,...C,...D};
export function createAllIndoors({T,S,scene,base,st,renderer=null,canInteract,setYaw,pub,managed=false}){
 const dormTour=createDormExhibits({T,scene,st,setYaw});const cells=new Map(),houses=new Map(S.layout.map(h=>[h.id,h])),cache=new Map();let shown=null,active=null,seatedRecord=null,last='',loading=false;const issues=[],pubBy=new Map(pub.rooms.map(x=>[x.id,x])),lifts=[];
 for(const h of S.layout){
  const pr=PROFILES[h.id],specs=floorSpecs(h,pr),home=planFloorCell(h,pr);if(!home.ok)throw Error(h.id+' 房间无法放置：'+home.reason);
  for(let si=0;si<specs.length;si++)dormTour.register(h.id,si,specs[si].rooms);let items=[];for(let i=0;i<specs.length;i++){if(i===0&&pubBy.has(h.id))items.push(null);else items.push(fitLevel(h,home,i))}
  const maskUnion={...home,placement:{...home.placement,containsWorld(x,z,m=0){return items.some(item=>item?.placement.containsWorld(x,z,m))}}};
  // The two exposed porches have their own solid shells, including the glazing.
  // The retired rectangular indoor mockups occupied the glazing and generated unreachable seat prompts.
  // Keep both external models, their grade, shade and collision, and every occupied indoor room.
  cells.set(h.id,{h,pr,specs,home,items,exteriorOnly44:h.id==='X04'||h.id==='X05',publicGround:pubBy.has(h.id)});
  if(h.levels>1&&canRegisterGameLift(h.id)){const plan=planLift(h,maskUnion,base,pubBy.get(h.id));if(plan.ok)lifts.push(plan);else issues.push({id:h.id,reason:plan.reason,kind:'lift'});}
 }
 const lift=createLiftSystem(T,scene,lifts,setYaw);
 const foyer38=createFoyer38(T,S,scene,cells,lifts);
 const empty={};function evict(){if(cache.size<7)return;for(const [k,r]of cache){if(r===shown||r===seatedRecord)continue;cache.delete(k);scene.remove(r.group);r.group.traverse(o=>{if(o.isMesh){o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()}});break;}}
 function load(id,index=0){const cell=cells.get(id);if(!cell||cell.exteriorOnly44||index<0||index>=cell.specs.length)return null;if(index===0&&cell.publicGround)return {public:true,id,kind:pubBy.get(id).kind,name:pubBy.get(id).name,grade:pubBy.get(id).grade,group:pubBy.get(id).group,features:pubBy.get(id).features,h:cell.h,index:0,it:pub.it,physics:pub.phy,placement:pubBy.get(id).placement,portals:[],spec:cell.specs[0]};
  const k=id+'/'+index;if(cache.has(k)){const rec=cache.get(k);if(cache.keys().next().value!==k||cache.size>1){cache.delete(k);cache.set(k,rec)}return rec;}const spec=cell.specs[index],cf=cell.items[index],plan=cf.placement,groupOpts={id,level:index,rooms:spec.rooms,accent:cell.pr.accent,variant:id+'-'+index,width:cf.width,depth:cf.depth,ceilingHeight:cf.ceilingHeight,openSides:cell.pr.openSides===true||id==='W04',preserveOnly:cell.pr.preserveOnly===true,noFurniture:cell.pr.noFurniture===true,provisional:cell.pr.provisional===true||['W04','X03'].includes(id)};
  const kit=buildFunctionalFloor(T,groupOpts),g=kit.group;g.name='V8/functional/'+k;g.position.set(plan.center[0],cf.Y+.035,plan.center[1]);g.rotation.y=plan.yaw;g.updateMatrixWorld(true);g.visible=false;const placement={...plan,root:g,object3D:g};
  const rec={id,index,public:false,kind:spec.rooms?.[0]?.kind||'commons',h:cell.h,name:cell.pr.name+' · '+spec.name,grade:cell.pr.grade,spec,group:g,features:kit.features,placement,portals:kit.portals||[],config:groupOpts};foyer38?.bind(rec);const it=createPublicInteraction(T,[rec]);rec.it=it;rec.physics=it.wrapPhysics(base);evict();cache.set(k,rec);scene.add(g);dormTour.prepare(rec);return rec;}
 function forPoint(p,y){
  const v=dormTour.at(p,y);if(v)return v;
  const h=base.locate(p);
  if(!indoorHeight45(h,p,y))return null;
  return load(h.id,floorIndexAt(h,y));
 }
 const getPhy=(p,y)=>forPoint(p,y)?.physics||pub.phy;
 const stream36=streamRooms36(T,S,scene,renderer,cells,cache,load,st);
 function cabStep(s,dx,dz,air){
   const ph=getPhy([s.x,s.z],s.y),go=()=>air?ph.airMove(s,dx,dz):ph.move(s,dx,dz);
   const x=s.x,z=s.z,y=s.y,blocked=(px,pz)=>lift.blocks([px,pz],s.y,s.bodyHeight??1.72);
   if(blocked(x+dx,z+dz)){
     if(dx&&dz&&!blocked(x+dx,z))dz=0;
     else if(dx&&dz&&!blocked(x,z+dz))dx=0;
     else return s;
   }
   go();if(blocked(s.x,s.z)){s.x=x;s.z=z;s.y=y}return s
 }
 const phy={locate:(p)=>dormTour.at(p,st.y)?.h||base.locate(p),blocked:(p,y,h)=>lift.blocks(p,y,h)||getPhy(p,y).blocked(p,y,h),support:(p,y)=>getPhy(p,y).support(p,y),
 move(st,dx,dz){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.19));for(let i=0;i<n;i++)cabStep(st,dx/n,dz/n,false);return st},
 airMove(st,dx,dz){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.129));for(let i=0;i<n;i++)cabStep(st,dx/n,dz/n,true);return st}};
 const pick=()=>seatedRecord||forPoint([st.x,st.z],st.y);
 function trigger(){if(managed)return {ok:false,reason:"managed"};if(!canInteract()||lift.ownsMovement())return {ok:false,reason:'paused-or-riding'};const a=pick();if(!a)return {ok:false};const out=a.it.tryInteract(st,a.physics);if(out.ok){seatedRecord=out.seated?a:null;if(out.seated&&Number.isFinite(out.yaw))setYaw(out.yaw)}return out}
 const ui=managed?{update(){}}:createInteriorUI({onInteract:trigger});
 const step=(st0,cmd,dt,motor)=>{if(!seatedRecord&&lift.step(st0,dt,canInteract(),phy))return st0;const a=seatedRecord;if(a?.it.isSeated())return a.it.step(st0,cmd,dt,motor,a.physics);return motor(phy,st0,cmd,dt)};
 function renderIndoor(cam,playing,aerial=false){
  S.shown44=null;
  // Camera coordinates are relative to the local grade until draw(). A drone
  // can cross a tall facade well below its crown without entering a room.
  aerial=aerial||(playing&&cam.position.y>Math.max(4.3,st.y+3.5));
  S.aerial45=aerial;
  foyer38?.update(cam,aerial);pub.renderIndoor(cam,false,aerial);
  const v=dormTour.getActive();if(v){if(shown&&!shown.public&&shown!==v)shown.group.visible=false;v.group.visible=true;shown=v;active=v;return;}
  const cp=[cam.position.x,cam.position.z],h=base.locate(cp);let rec=null;
  if(!aerial&&indoorHeight45(h,cp,cam.position.y)){// Low tripods and seated photo cameras must not drop the visible scene to the floor below.
   const dy=cam.position.y-st.y,byPlayer=dy>=.08&&dy<2.61&&Math.hypot(st.x-cp[0],st.z-cp[1])<4.65&&base.locate([st.x,st.z])===h;
   const feet=byPlayer?st.y:cam.position.y-.38,idx=floorIndexAt(h,feet);rec=load(h.id,Math.max(0,Math.min(h.levels-1,idx)));}
  if(shown&&!shown.public&&shown!==rec)shown.group.visible=false;
  if(rec&&!rec.public)rec.group.visible=true;
  if(h&&pubBy.has(h.id))pubBy.get(h.id).group.visible=!!(rec?.public&&rec.index===0);
  shown=rec;active=rec;S.shown44=rec;stream36.step(cam,rec,playing);
  if(managed)return;const near=rec&&playing&&!seatedRecord&&!lift.ownsMovement()?rec.it.nearest(st,rec.physics):null;
  const k=[playing,rec?.id,rec?.index,near?.id,!!seatedRecord,lift.ownsMovement()].join('/');if(k!==last){last=k;ui.update({playing:playing&&!lift.ownsMovement(),room:rec&&{id:rec.id,kind:rec.kind,name:rec.name,grade:rec.grade},near:near?'坐下体验':'',seat:!!seatedRecord})}
 }
 return {foyer38,phy,step,trigger,renderIndoor,dormTour,forPlayer:(s)=>dormTour.getActive()||forPoint([s.x,s.z],s.y),getActive:()=>dormTour.getActive()||active,rooms:pub.rooms,publicCore:pub,cells,load,cache,stream36,lift,lifts,issues,forPoint,it:{isSeated:()=>!!seatedRecord,nearest:(st,ph)=>{const r=pick();return r?.it.nearest(st,r.physics)},inspect:()=>pub.it.inspect()},stats:()=>({ids:cells.size,floors:[...cells.values()].reduce((n,c)=>n+c.specs.length,0),lifts:lifts.length,pending:issues,cache:cache.size})};
}
