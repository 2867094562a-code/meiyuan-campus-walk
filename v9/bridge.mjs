import {buildDormReaders45} from '../dormReaders45.mjs';
import {racketSpot45} from '../racket45.mjs';
import {portraitRig} from '../portrait32.mjs';
import {softContact35} from '../safeLens35.mjs';
import {publicPortals} from '../entries24.mjs';
// V9 runtime bridge. One player, one native scene/motor, one keyboard/touch action dispatcher.
import {applyInteriorGlass} from './glass/policy.mjs';
import {createDoorSystem} from './doors/index.mjs';
import {collectRoomOccupants,createRestController,settleIdleFloor,createGameStand} from './occupancy/index.mjs';
import {applyFurnitureRig} from './network/avatar.mjs';
export function createV9Bridge({T,S,scene,base,indoors,st,network=()=>null,parcel,exercise=null,canInteract=()=>true,getYaw=()=>0,setYaw=()=>{},standController=null,ui=true,onPlaceChange=()=>{}}){
 const net=()=>typeof network==='function'?network():network,channel=()=>net()?.interactions;
 const sendDoor=m=>{const ns=channel();if(ns?.active)ns.pushDoor(m)};
 const doors=createDoorSystem(T,scene,{onPush:sendDoor,onPresence:sendDoor}),rest=createRestController({getNetwork:channel,canUse:()=>!!canInteract()&&!indoors.lift.ownsMovement()});
 const wh=S.layout.find(h=>h.id==='W02'),stand=standController??createGameStand(T,wh,{scene});
 wh.v9StandRoofAt=stand.roofAt;
 const inner=doors.wrapPhysics(indoors.phy),core24=stand.wrap(inner),entrances=publicPortals({T,S,scene,base:core24,send:sendDoor}),normal=entrances.phy;
 let rec=null,entries=[],clock=0,queryAt=-10,lastX=Infinity,lastZ=Infinity,lastY=Infinity,online=false,requestedYaw=null,self=false,rig=null,activeKey=null,closed=false,externalDirty=true;
 const caches=new WeakMap(),buckets=new Map(),grid=3.5;
 const bucket=(x,z)=>Math.floor(x/grid)+'/'+Math.floor(z/grid);
 for(const e of stand.items){const key=bucket(e.x,e.z);let b=buckets.get(key);if(!b)buckets.set(key,b=[]);b.push(e)}
 const nativeAt=(p,y)=>indoors.dormTour?.at(p,y)?.physicsBase??base;
 const rawClear={blocked:(p,y,H)=>nativeAt(p,y).blocked(p,y,H)||doors.blocked(p,y,H)||entrances.blocked(p,y,H),support:(p,y)=>nativeAt(p,y).support(p,y),locate:p=>indoors.phy.locate(p)};
 // The object being sat/laid upon is deliberately omitted by the occupancy controller,
 // but moving leaves and unrelated furnishings must remain obstacles. Standing uses the full wrapper.
 const phy={...normal,restBase:rawClear,restForeignBlocked:(p,y,H)=>doors.blocked(p,y,H)||(!indoors.dormTour?.at(p,y)&&(!!parcel?.blocked(p,y,H)||!!exercise?.blocked(p,y,H)))};
 const readers=buildDormReaders45(T,S,scene,base);
 const sys=Object.freeze({readers,doors,entrances,rest,stand,parcel,exercise});let balconyMenu=false,parcelResult='',choicesCache=[],rowActions=[],page=0,choiceToken='',camPlan=null,camId='',yawTween=null;
 const panel=mountActions(key=>{void trigger(key).catch(e=>{console.error('V9 interaction',e);panel.feedback('互动未完成，请再试一次')})},{ui});
 const currentRoom=()=>indoors.forPlayer?.(st)??indoors.dormTour?.getActive()??indoors.forPoint([st.x,st.z],st.y);
 function syncRoom(){
  const r=currentRoom();if(rec?.group===r?.group&&(r?.id??null)===activeKey){if(r)rec=r;return rec}
  rec=r||null;activeKey=r?.id??null;doors.activate(rec);if(rec?.group)applyInteriorGlass(T,rec.group);
  if(r){let es=caches.get(r.group);if(!es){es=collectRoomOccupants(T,r);
   if(r.h?.court45&&r.index===0)es.push(...r.h.court45.reading.places);
   caches.set(r.group,es)}entries=es}
  else entries=[];
  externalDirty=true;return rec;
 }
 function spatial(){
  let es=entries;if(rec?.id==='W02'||(!rec&&stand.tier([st.x,st.z]))){const gx=Math.floor(st.x/grid),gz=Math.floor(st.z/grid),a=[];
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const e of buckets.get((gx+i)+'/'+(gz+j))||[])if(Math.abs(e.floorY-st.y)<.32&&Math.hypot(st.x-e.x,st.z-e.z)<1.72)a.push(e);es=es.concat(a)}
  return es.filter(e=>{const p=e.mode==='bed'?e.approach:[e.x,e.z];return p&&Math.abs((e.floorY??0)-st.y)<.32&&Math.hypot(p[0]-st.x,p[1]-st.z)<1.73});
 }
 function choices(force=true){syncRoom();if(!canInteract()||indoors.lift.ownsMovement()||rest.state().phase!=='idle')return [];
  if(force||externalDirty||clock-queryAt>.18||Math.hypot(lastX-st.x,lastZ-st.z)>.18||Math.abs(lastY-st.y)>.12){
   choicesCache=rest.choices(st,spatial(),phy);lastX=st.x;lastZ=st.z;lastY=st.y;queryAt=clock;externalDirty=false;}
  return choicesCache;
 }
 function candidates(force=true){
  if(!canInteract())return [];syncRoom();const state=rest.state(),ex=!!rec?.isDormExhibit;
  if(state.phase==='pending')return [{key:'cancel-pending',hot:'E',title:'取消等待'}];
  if(state.phase!=='idle'){if(state.phase==='entering'&&state.waiting)return [{key:'leave-rest',hot:'E',title:'通道被挡 · 沿原路退回'}];if(state.phase!=='rest')return [{key:'transition',title:state.phase==='leaving'?'正在起身…':state.mode==='bed'?'正在上床…':'正在入座…',disabled:true}];
   return [{key:'leave-rest',hot:'E',title:state.mode==='bed'?'下床':'起身'},{key:'self-view',hot:'V',title:self?'回到第一人称':state.mode==='bed'?'看看躺姿':'看看坐姿'}]}
  if(indoors.lift.ownsMovement())return [];
  const balconyAble=!ex&&!!indoors.dormTour?.enterBalcony&&!st.air&&!st.slideLeft;
  if(balconyMenu&&balconyAble)return [
   {key:'balcony-caption',title:'独立游戏样板 · 不对应真实宿舍楼',disabled:true},
   {key:'balcony:student-a',hot:'1',title:'男生 · 独立阳台'},
   {key:'balcony:student-b',hot:'2',title:'女生 · 两室共阳台'},
   {key:'balcony:teacher',hot:'3',title:'教师公寓阳台'},
   {key:'balcony-menu',hot:'B',title:'收起样板目录'}];
  balconyMenu=false;
  const a=[],pkg=!ex&&parcel?.nearest(st);if(pkg){const q=parcel.state();a.push({key:'parcel',hot:'E',title:q.open?(q.carrying?'归还示范资料包':'领取示范资料包'):'查看校园快递站'});if(q.open)a.push({key:'parcel-close',hot:'Q',title:'关闭取件单'})}
  const dr=indoors.dormTour;
  const tour=ex?null:dr?.nearest(st,rec);if(tour&&!indoors.lift.near(st)){a.push({key:'exhibit:'+tour.id,hot:'F',title:tour.home?tour.home.court+' · '+(tour.home.type==='teacher'?'教师公寓':tour.home.type==='student-b'?'两室共阳台':'独立阳台'):'参观六人间样板'});if(dr.enterTeacher&&!tour.home)a.push({key:'teacher-exhibit',hot:'T',title:'参观教师公寓样板'})}
  if(ex){const pp=rec.placement.toLocal(st.x,st.z);if((rec.features.roomCenters??[0]).some(cx=>Math.abs(pp[0]-cx)<=1.35)&&pp[1]>rec.features.entrance.z-.35)a.push({key:'leave-exhibit',hot:'F',title:'返回展区'})}
  const available=choices(force),token=available.map(e=>e.key).join('|');if(token!==choiceToken){choiceToken=token;page=0}
  const count=Math.ceil(available.length/4);let hasE=!!pkg,ix=0;for(const e of available.slice(page*4,page*4+4)){const verb=e.mode==='bed'?'躺下':'坐下';a.push({key:e.key,title:verb+' · '+(e.label||e.localId),hot:hasE?String(++ix):'E'});hasE=true}
  if(count>1)a.push({key:'more',hot:'Tab',title:'更多位置 '+(page+1)+'/'+count});if(balconyAble)a.push({key:'balcony-menu',hot:'B',title:'阳台样板',aux:true});
  return a;
 }
 const words={'occupied':'这处已有人使用','no-safe-exit':'旁边暂时没有安全落脚点','not-reachable':'请从座位前或床梯旁靠近','network-syncing':'正在与房主同步','not-at-fictional-use-point':'请走到样板体验标记旁','timeout':'房主尚未确认，本次未入座','disconnected':'联机已断开','approach-changed':'你已离开可互动位置'};
 async function trigger(key=null){
  if(!canInteract())return {ok:false,reason:'paused'};const a=candidates(true),hit=key?a.find(x=>x.key===key):a.find(x=>x.hot==='E')??a[0];if(!hit||hit.disabled)return {ok:false,reason:'no-nearby-action'};
  key=hit.key;let result;const t=indoors.dormTour;
  if(key==='balcony-menu'){balconyMenu=!balconyMenu;result={ok:true,menu:balconyMenu};if(balconyMenu)indoors.lift.step(st,0,false,phy)}
  else if(key.startsWith('balcony:')){result=t.enterBalcony(st,rec,key.slice(8),{yaw:getYaw(),locked:rest.ownsMovement()||indoors.lift.ownsMovement()});if(result?.ok)balconyMenu=false}
  else if(key==='more'){page=(page+1)%Math.max(1,Math.ceil(choicesCache.length/4));result={ok:true,page}}
  else if(key==='cancel-pending')result={ok:rest.cancelPending()};
  else if(key==='self-view'){self=!self;result={ok:true,self}}
  else if(key==='leave-rest'){result=rest.leave(st,phy);if(result.ok){self=false;if(rig)rig.group.visible=false}}
  else if(key==='parcel')result=parcel.trigger(st);
  else if(key==='parcel-close')result=parcel.interact(st,'close');
  else if(key.startsWith('exhibit:'))result=t.enter(st,rec,key.slice(8),{yaw:getYaw(),locked:rest.ownsMovement()||indoors.lift.ownsMovement()});
  else if(key==='teacher-exhibit')result=t.enterTeacher(st,rec,{yaw:getYaw(),locked:rest.ownsMovement()||indoors.lift.ownsMovement()});
  else if(key==='leave-exhibit')result=t.leave(st,{locked:rest.ownsMovement()||indoors.lift.ownsMovement()});
  else {const e=choicesCache.find(q=>q.key===key);if(!e)return {ok:false,reason:'no-live-target'};result=await rest.request(st,e,phy);if(result.ok){requestedYaw=e.angle;const a=getYaw();yawTween={from:a,to:a+Math.atan2(Math.sin(e.angle-a),Math.cos(e.angle-a)),t:0,applied:a}}}
  externalDirty=true;syncRoom();
  if(key==='parcel'&&result?.ok&&['pickup','return'].includes(result.action))parcelResult=result.action;
  if(result?.ok===false)panel.feedback(words[result.reason]||'此处暂时不可用');
  else if(key==='parcel')panel.feedback(result.action==='pickup'?'已领取游戏纸样资料包':result.action==='return'?'示范资料包已归还':'纸样资料包 · 免费游戏演示件');
  rowActions=candidates(false);panel.update(rowActions,true);onPlaceChange(spot());
  return result;
 }
 function spot(){
  const sample=racketSpot45(st.x,st.z,st.y);if(sample)return sample;
  const v=indoors.dormTour?.getActive();if(v)return {key:'exhibit:'+v.id,title:v.name,line:'按组团区分的样板间，尺寸和门牌为游戏拟合'};
  if(parcel){const pos=parcel.station.local(st.x,st.z),within=Math.abs(pos[0])<=parcel.station.width/2+.02&&Math.abs(pos[1])<=parcel.station.depth/2+.02&&st.y>=-.15&&st.y<3.15;
   if(within||parcel.nearest(st)){const ps=parcel.state(),activity=ps.carrying?'已领取：游戏纸样资料包':parcelResult==='return'?'已归还：游戏纸样资料包':ps.open?'取件单：可免费领取示范资料包':'服务台可查看、领取或归还演示资料包';
    return {key:'parcel:'+activity,title:'校园快递站 · 游戏示意',line:activity,open:ps.open,carrying:ps.carrying};}}
  if(exercise?.on([st.x,st.z])&&st.y>-.3&&st.y<5)return {key:'open-exercise',title:'露天运动器械区 · 公开画面参照',line:'开放地面 · 器材为游戏示意，头顶无棚'};
  return null;
 }
 function updateNetwork(dt){
  const nw=net(),ns=nw?.interactions,isOnline=!!ns?.active;
  if(online!==isOnline){if(online||rest.ownsMovement()||rest.state().phase==='pending')rest.disconnected(st,phy);externalDirty=true;online=isOnline}
  const others=isOnline?(nw.status?.().players||[]).filter(q=>q.id!==ns.me&&q.pose).map(q=>q.pose):[];
  const id=rec?rec.id+'/'+(rec.index??0):'';
  if(isOnline&&id)ns.applyDoorRoom(doors,id);
  readers?.step(st,dt,others);doors.step(st,dt,others);entrances.step(st,dt,others,ns);
  if(isOnline&&id)ns.observeDoorRoom(doors,id);
 }
 // A04: a skewed entrance opens onto a lateral aisle. Slide past the
 // free end of an open leaf using the regular motor and its full collision radius.
 const elbow=S.layout.find(h=>h.id==='A04')?.door;
 function alongLeaf(s,cmd,dt){
  if(!elbow||!cmd||s.air||s.y>.19||s.y<-.08||cmd.jump||s.slideLeft>0)return cmd;
  const X=s.x-elbow.p[0],Z=s.z-elbow.p[1];
  if(Math.abs(X)>3||Math.abs(Z)>3)return cmd;
  const [u,v]=elbow.n,k=Math.hypot(u,v),nx=u/k,nz=v/k;
  const depth=X*nx+Z*nz,side=X*nz-Z*nx;
  if(depth<1.37||depth>1.76||side< -1.4||side>-.55)return cmd;
  const x=cmd.x||0,z=cmd.z||0,m=Math.hypot(x,z);
  if(m<.15||x*nz-z*nx>-.92*m)return cmd;
  const leaf=entrances.entries.find(e=>e.id==='A04')?.system;
  const lead=Math.min(.32,.115+Math.max(0,dt)*(cmd.run?5.8:3.15));
  if(!leaf?.blocked([s.x+x*lead/m,s.z+z*lead/m],s.y,s.bodyHeight))return cmd;
  for(const slope of [.64,.32,0]){
   const dx=(nx-slope*nz)/Math.hypot(1,slope),dz=(nz+slope*nx)/Math.hypot(1,slope);
   if(!phy.blocked([s.x+dx*lead,s.z+dz*lead],s.y,s.bodyHeight))return {...cmd,x:m*dx,z:m*dz};
  }
  return cmd;
 }
 function step(s,cmd,dt,motor){
  if(closed)return s;if(yawTween){const w=yawTween,delta=Math.atan2(Math.sin(getYaw()-w.applied),Math.cos(getYaw()-w.applied));if(Math.abs(delta)>.044||!rest.ownsMovement())yawTween=null;else{w.t=Math.min(1,w.t+Math.max(0,dt)/.52);const ease=w.t*w.t*(3-2*w.t);w.applied=w.from+(w.to-w.from)*ease;setYaw(w.applied);if(w.t>=1)yawTween=null}}
  clock+=Math.min(.2,Math.max(0,dt||0));syncRoom();updateNetwork(dt);
  if(rest.state().phase!=='idle'||rec?.isDormExhibit||balconyMenu)indoors.lift.step(s,0,false,phy);
  if(balconyMenu)return s;
  if(rest.step(s,dt,phy)){if(rest.state().phase==='idle'){self=false;requestedYaw=null;externalDirty=true}return s}
  if(rest.state().phase==='pending')return s; // Never move the avatar onto an ungranted resource.
  if(!rec?.isDormExhibit&&indoors.lift.step(s,dt,canInteract(),phy)){externalDirty=true;return s}
  s.v9SideStep=false;const hasInput=!!(cmd?.x||cmd?.z||cmd?.jump||cmd?.crouch);const raised=settleIdleFloor(s,phy,{input:hasInput,activeRest:false});
  if(!raised&&!hasInput&&!s.air&&!s.crouched&&!(s.slideLeft>0)&&!(Math.abs(s.vy||0)>.001)){const p=[s.x,s.z],support=phy.support(p,s.y),drop=s.y-support;
   if(Number.isFinite(support)&&drop>.0001&&drop<=.0455&&!phy.blocked(p,support,s.bodyHeight??1.72))s.y=support;}
  const result=motor(phy,s,alongLeaf(s,cmd,dt),dt);
  // A zero-length native move can project a standing avatar through thin
  // furnishings. Keep the same validated support used on leaving a bench.
  if(!hasInput&&(rec?.config?.openSides||((rec?.id==='C01'||rec?.id==='A01')&&rec?.index===0)))settleIdleFloor(s,phy);
  if(s.v9SideStep&&!s.air&&(cmd?.x||cmd?.z))s.action='侧身入排';
  if(rec?.isDormExhibit){const outcome=indoors.dormTour.advance(s,{locked:false});if(outcome?.ok){externalDirty=true;syncRoom()}}return result;
 }
 function draw(cam,playing){
  if(closed)return;if(!playing){balconyMenu=false;indoors.lift.step(st,0,false,phy);panel.update([],false);if(rig)rig.group.visible=false;parcel?.update(st,false);return}
  syncRoom();parcel?.update(st,!rec?.isDormExhibit);
  rowActions=candidates(false);panel.update(rowActions,true);const rs=rest.state();if(!self||rs.phase!=='rest'){if(rig)rig.group.visible=false;return}
  if(!rig)rig=createSelfRig(T,scene);const pose=rs.mode==='bed'?'lie':'sit';applyFurnitureRig(T,rig,{pose,anchor:[st.x,st.y,st.z,rs.yaw||0]});rig.group.visible=true;
  if(!rig.roundLegs35){for(const sh of rig._v9.shins){
    sh.geometry.dispose();sh.geometry=softVolume(T,.155,.38,.17,.061)
   }rig.roundLegs35=true}
  for(const f of rig.feet)f.visible=pose==='lie';for(const f of rig.seatFeet)f.visible=pose==='sit';
  if(cam){const seat=entries.find(e=>e.key===rs.key)??stand.items.find(e=>e.key===rs.key);
   if(!seat){rig.group.visible=false;return}
   const venue=pose==='sit'&&(seat.key.startsWith('L01/0/seat-court-')||['L02','W01'].includes(seat.building)||rec?.spec?.rooms?.[0]?.kind?.startsWith('study-'));
   rig.chest.position.z=venue?-.047:0;rig.head.position.z=venue?-.047:0;
   for(let i=0;i<2;i++){
    const leg=rig.legs[i],arm=rig.arms[i],shoe=rig.seatFeet[i],sh=rig._v9.shins[i],s=i?1:-1;
    const seatH=seat.y-seat.floorY;
    arm.scale.set(1,1,1);leg.scale.set(1,1,1);sh.scale.set(1,1,1);
    sh.position.set(s*.13,.50,-.47);shoe.position.set(s*.13,.31,-.495);
    if(!venue&&pose==='sit'&&seatH>.28&&seatH<.62){
     const sy=.70-seatH+.0455,lower=sy+.043;
     shoe.position.y=sy;sh.position.y=(.792+lower)/2;sh.scale.y=(.792-lower)/.38
    }
    if(venue){
     // Seat top, sole support and arm caps, all expressed from the exact occupied floor.
     const inner=seat.building==='L02',piano=seat.localId?.startsWith('r0-piano-seat-'),shoeY=.70-seatH+.0455;
     shoe.position.set(s*.13,shoeY,-.493);
     leg.position.set(s*.13,.786,-.221);leg.scale.y=.82;
     const shinBottom=shoeY+.043,shinTop=.819;
     sh.position.set(s*.13,(shinTop+shinBottom)/2,-.414);sh.scale.y=(shinTop-shinBottom)/.38;
     arm.position.set(s*.286,inner?1.084:piano?1.113:1.008,inner?-.171:piano?-.196:-.119);
     arm.rotation.x=inner?1.21:piano?1.37:.57;arm.scale.y=inner?.819:.855
    }
   }
   rig.placeArms35(pose==='sit'&&seat.localId?.startsWith('r0-piano-seat-'),seat.y-seat.floorY);
   if(!rig.sole35)rig.sole35=softContact35(T,rig.group);
   rig.group.updateWorldMatrix(true,true);
   for(let i=0;i<2;i++){
    const pad=rig.sole35[i];
    pad.visible=pose==='sit'&&Number.isFinite(seat.floorY);
    if(pad.visible){
      const contact=rig.seatFeet[i].getWorldPosition(new T.Vector3());
      contact.y=seat.floorY+.009;
      pad.position.copy(rig.group.worldToLocal(contact))
    }
   }
   const key=rs.key+'|'+cam.aspect.toFixed(3)+'|'+cam.fov;
   if(key!==camId||!camPlan){camId=key;camPlan=selectSelfCamera(T,cam,rig,rec,seat,phy,doors)??{completeBody:false}}
   if(camPlan.completeBody){cam.position.fromArray(camPlan.p);cam.lookAt(...camPlan.look);cam.updateMatrixWorld()}else{rig.group.visible=false;panel.feedback('这里没有能看清全身的室内机位');}
  }
 }
 function inspect(){syncRoom();return {ready:!closed,room:rec?rec.id+'/'+(rec.index??0):null,virtual:!!rec?.isDormExhibit,door:doors.inspect(),rest:rest.state(),roomFurniture:entries.length,standSeats:stand.items.length,standPartial:stand.partial.length,parcel:parcel?.state()??null,exercise:exercise?.inspect?.()??null,sourceUses:indoors.dormTour?.stats()??null,actionKeys:rowActions.map(a=>a.key),selfView:!!(self&&rig?.group.visible&&camPlan?.completeBody),selfComposition:self?camPlan:null,online:!!channel()?.active,authorityReady:!!channel()?.ready}}
 function dispose(){closed=true;readers?.dispose();panel.dispose();doors.dispose();entrances.dispose();stand.dispose();if(wh.v9StandRoofAt===stand.roofAt)delete wh.v9StandRoofAt;parcel?.dispose?.();exercise?.dispose?.();if(rig){scene.remove(rig.group);rig.group.traverse(o=>{o.geometry?.dispose?.();if(o.isMesh)o.material?.dispose?.()})}}
 return {...sys,phy,step,draw,trigger,choices,candidates,syncRoom,spot,inspect,touchDock:()=>panel.touchDock?.()??null,dispose,roomEntries:()=>{syncRoom();return entries.slice()},setSelfVisible(v){camId='';self=!!v&&rest.state().phase==='rest';return self},get selfRig(){return rig}};
}
function softVolume(T,w,h,d,r){
 const half=new T.Vector3(w,h,d).multiplyScalar(.5);
 r=Math.min(half.x,half.y,half.z,r||.05);
 const g=new T.BoxGeometry(w,h,d,6,6,6),p=g.attributes.position,n=g.attributes.normal;
 const outer=new T.Vector3(),inner=new T.Vector3(),nn=new T.Vector3(),hi=half.clone().addScalar(-r),lo=hi.clone().negate();
 for(let i=0;i<p.count;i++){
   outer.fromBufferAttribute(p,i);inner.copy(outer).clamp(lo,hi);nn.subVectors(outer,inner).normalize();
   inner.addScaledVector(nn,r);p.setXYZ(i,inner.x,inner.y,inner.z);n.setXYZ(i,nn.x,nn.y,nn.z)
 }
 return g
}
function createSelfRig(T,scene){
 const group=new T.Group(),body=new T.Group();group.name='V9 本人坐卧预览';group.userData.noCollision=true;group.add(body);scene.add(group);
 const mat=(color)=>new T.MeshStandardMaterial({color,roughness:.84}),skin=mat('#e3aa87'),shirt=mat('#2e7569'),accent=mat('#343c4b'),shoe=mat('#202632'),cuff=mat('#215950'),sole=mat('#e3e7d8'),parts=[];
 function soft(parent,m,x,y,z,w,h,d,r){
  const n=new T.Mesh(softVolume(T,w,h,d,r),m);n.position.set(x,y,z);parent.add(n);parts.push(n);return n
 }
 const chest=soft(body,shirt,0,1.04,0,.404,.567,.24,.103),head=portraitRig(T,body,true);head.position.set(0,1.51,0);
 soft(chest,cuff,0,-.016,-.119,.008,.396,.008,.003);
 soft(chest,sole,.093,.108,-.121,.065,.051,.011,.005);
 soft(chest,skin,0,.298,0,.142,.17,.132,.046);
 soft(chest,cuff,0,.247,0,.211,.068,.199,.032);
 const legs=[-1,1].map(s=>soft(body,accent,s*.13,.37,0,.155,.70,.17,.073));
 const arms=[-1,1].map(s=>{
   const a=new T.Group();body.add(a);a.position.set(s*.31,.99,0);
   soft(a,shirt,0,.046,0,.14,.451,.154,.069);
   soft(a,cuff,0,-.151,.001,.126,.049,.134,.024);
   soft(a,skin,0,-.209,-.012,.101,.118,.108,.048);
   return a
 });
 // Local-only arms. Endpoints nest in the adjoining clothes rather than joining at tangent caps.
 const axis35=new T.Vector3(0,1,0),V35=(x,y,z)=>new T.Vector3(x,y,z);
 function join35(parent,r0,r1){
  const m=new T.Mesh(new T.CylinderGeometry(r1,r0,1,12),shirt);
  parent.add(m);parts.push(m);
  return (a,b)=>{m.position.copy(a).lerp(b,.5);m.scale.y=a.distanceTo(b);
   m.quaternion.setFromUnitVectors(axis35,b.clone().sub(a).normalize());return m}
 }
 const sets=arms.map((arm,index)=>{
   const sign=index?1:-1;
   const sleeve=join35(body,.078,.063),main=arm.children.slice(),keyboard=new T.Group(),tips=[];
   const elbow=V35(.252*sign,1.003,-.324),start=V35(.22*sign,1.186,-.073),end=V35(.176*sign,1.139,-.591);
   join35(keyboard,.068,.055)(start,elbow);
   join35(keyboard,.057,.041)(elbow,end);
   soft(keyboard,shirt,...elbow.toArray(),.107,.111,.109,.052);
   soft(keyboard,shirt,...start.toArray(),.137,.14,.141,.067);
   soft(keyboard,cuff,.181*sign,1.133,-.57,.09,.086,.062,.03);
   soft(keyboard,skin,.17*sign,1.124,-.614,.107,.045,.093,.02);
   for(let j=0;j<4;j++){
    const x=(5+j)*.02542*sign;
    const f=soft(keyboard,skin,x,1.106,-.675+.008*Math.abs(1.5-j),.0175,.0178,.066,.008);
    tips.push(f)
   }
   soft(keyboard,skin,.116*sign,1.118,-.641,.026,.024,.062,.011).rotation.y=.31*sign;
   return {arm,main,keyboard,sign,tips,start,sleeve}
 });
 function placeArms35(piano,H){
   for(const a of sets){
    const {arm,main,keyboard,start,tips,sleeve,sign}=a;
    if(!!keyboard.parent!==!!piano){
     if(piano){for(const m of main)arm.remove(m);arm.add(keyboard)}
     else{arm.remove(keyboard);for(const m of main)arm.add(m)}
    }
    if(piano){
     arm.position.set(0,0,0);arm.scale.set(1,1,1);arm.rotation.set(0,0,0);
     // 0.8424+0.021/2 is the authored white-key top in study29; neutral playing-ready pose.
     for(const f of tips)f.position.y=.70-H+(.8529-.010)+.0089+.003;
    }
    arm.updateMatrix();
    const from=V35(.138*sign,1.165,chest.position.z),to=piano?start:V35(0,.134,0).applyMatrix4(arm.matrix);
    const m=sleeve(from,to);
    m.name='Sleeve join '+sign;m.userData.armEndpoints35=[from.toArray(),to.toArray()];
   }
 }
 const foot=(p,x,y,z)=>{
  const f=new T.Group();p.add(f);f.position.set(x,y,z);
  soft(f,sole,0,-.029,0,.156,.033,.224,.015);
  soft(f,shoe,0,.009,0,.155,.073,.217,.035);
  for(let i=0;i<3;i++)soft(f,sole,0,.043-i*.003,-.012-.022*i,.075,.005,.007,.002);
  return f
 };
 const feet=legs.map(l=>foot(l,0,-.32,-.037)),seatFeet=[-.13,.13].map(x=>foot(body,x,.31,-.495));
 const sprite=new T.Object3D();group.add(sprite);group.visible=false;return {group,body,legs,arms,sprite,accent,head,chest,feet,seatFeet,parts,placeArms35,fingers35:sets.flatMap(a=>a.tips)};
}

// Single keyboard/touch dispatcher; keyboard controls are disabled while typing.
// Evaluate free rectangles around the user's *actual* controls, not assumed screen corners.
export function planTouchActionDock(view,natural,obstacles){
 const gap=7,pad=Math.min(9,view.w/20,view.h/20),L=pad,R=view.w-pad,U=pad,D=view.h-pad;
 const hard=(obstacles||[]).filter(o=>o.right>o.left&&o.bottom>o.top).map(o=>({x0:Math.max(L,o.left-gap),x1:Math.min(R,o.right+gap),y0:Math.max(U,o.top-gap),y1:Math.min(D,o.bottom+gap)})).filter(o=>o.x1>o.x0&&o.y1>o.y0);
 const xs=[...new Set([L,R,...hard.flatMap(o=>[o.x0,o.x1])])].sort((a,b)=>a-b),cx=view.w/2,desiredBottom=view.h-Math.max(82,Math.min(122,view.h*.17));let best=null,score=Infinity;
 for(let i=0;i<xs.length-1;i++)for(let j=i+1;j<xs.length;j++){
  const x0=xs[i],x1=xs[j],w=Math.min(natural.w,x1-x0);if(w<36)continue;
  const x=Math.max(x0,Math.min(x1-w,cx-w/2)),blocked=hard.filter(o=>x<o.x1-.001&&x+w>o.x0+.001).sort((a,b)=>a.y0-b.y0);
  let y0=U;for(const o of [...blocked,{y0:D,y1:D}]){
   if(o.y0-y0>=36){const avail=o.y0-y0,ratio=natural.w/w,h=Math.min(avail,natural.h*(ratio>1.04?Math.ceil(ratio*1.04):1)),bottom=Math.max(y0+h,Math.min(o.y0,desiredBottom)),scroll=Math.max(0,natural.h*(ratio>1.04?Math.ceil(ratio*1.04):1)-h);
    const s=scroll*7+Math.max(0,natural.w-w)*2+Math.abs(bottom-desiredBottom)*.43+Math.abs(x+w/2-cx)*.85;
    if(s<score){score=s;best={x,top:y0,w,maxH:avail,bottom,freeBottom:o.y0,hard:hard.length}}}
   y0=Math.max(y0,o.y1);
  }
 }return best;
}

function mountActions(invoke,opts={}){
 if(typeof document==='undefined'||opts.ui===false)return {update(){},feedback(){},dispose(){}};
 const root=document.createElement('div'),style=document.createElement('style');root.id='v9-functional-actions';root.hidden=true;root.setAttribute('aria-label','附近可用的校园漫游互动');document.body.appendChild(root);
 const tools=document.getElementById('topActions'),top=tools?document.createElement('button'):null;if(top){top.type='button';top.dataset.v9Action='balcony-menu';top.textContent='阳台样板';top.title='浏览宿舍阳台样板（B）';top.hidden=true;top.onclick=e=>{e.preventDefault();e.stopPropagation();invoke('balcony-menu')};tools.appendChild(top)}
 style.textContent='[data-v9-action="balcony-menu"][hidden]{display:none!important}#v9-functional-actions{position:fixed;bottom:clamp(78px,12vh,122px);left:50%;transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:5px;max-width:min(90vw,650px);width:max-content;z-index:27;pointer-events:none;font:13px system-ui,sans-serif;color:#fff}#v9-functional-actions[hidden]{display:none}#v9-functional-actions button,#v9-functional-actions .v9-tip{border:1px solid #91b1a2;border-radius:.65rem;background:#223630ed;color:#fff;padding:.55rem .78rem;min-height:38px;text-align:center}#v9-functional-actions button{pointer-events:auto;cursor:pointer;touch-action:manipulation}#v9-functional-actions .v9-tip{background:#1e302bee;max-width:95%;width:max-content}@media(max-width:680px){#v9-functional-actions{bottom:max(122px,calc(env(safe-area-inset-bottom) + 112px));max-width:86vw;font-size:12px}#v9-functional-actions button{padding:.45rem .6rem;min-height:42px}}';
 document.head.appendChild(style); const nativeIds=['stick','act-run','act-jump','act-crouch'];let dock=null;
 function clearDock(){for(const k of ['left','top','bottom','width','maxHeight','transform','overflowY','pointerEvents','touchAction'])root.style[k]='';dock=null}
 function layoutDock(){
  clearDock();if(root.hidden||!document.body.classList.contains('touch')||!document.body.classList.contains('play'))return;
  const rect=el=>{if(!el||el.hidden)return null;const b=el.getBoundingClientRect();return b.width&&b.height?{left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height}:null};
  const controls=nativeIds.map(id=>[id,rect(document.getElementById(id))]).filter(x=>x[1]);if(!controls.length)return;
  const headers=['topActions','hud'].map(id=>rect(document.getElementById(id))).filter(Boolean),vw=document.documentElement.clientWidth||innerWidth,vh=document.documentElement.clientHeight||innerHeight;
  const natural=rect(root);if(!natural)return;const request={w:natural.width,h:natural.height},view={w:vw,h:vh};
  const protectedBoxes=controls.map(x=>x[1]),p=planTouchActionDock(view,request,[...protectedBoxes,...headers])||planTouchActionDock(view,request,protectedBoxes);
  if(!p)return;root.style.left=p.x+'px';root.style.width=p.w+'px';root.style.maxHeight=p.maxH+'px';root.style.bottom='auto';root.style.transform='none';root.style.overflowY='auto';
  const h=root.getBoundingClientRect().height;root.style.top=Math.max(p.top,Math.min(p.bottom-h,p.freeBottom-h))+'px';
  if(root.scrollHeight>root.clientHeight+1){root.style.pointerEvents='auto';root.style.touchAction='pan-y'}
  const actual=rect(root);dock={playerControls:controls.map(([id,box])=>({id,...box})),box:actual,scroll:root.scrollHeight>root.clientHeight+1,overlap:controls.filter(([,b])=>actual.left<b.right-.1&&actual.right>b.left+.1&&actual.top<b.bottom-.1&&actual.bottom>b.top+.1).map(x=>x[0])};
 }
 const observer=typeof MutationObserver==='function'?new MutationObserver(()=>layoutDock()):null;
 for(const id of nativeIds){const el=document.getElementById(id);if(el)observer?.observe(el,{attributes:true,attributeFilter:['style','hidden']})}
 observer?.observe(document.body,{attributes:true,attributeFilter:['class']});window.addEventListener('resize',layoutDock);window.visualViewport?.addEventListener('resize',layoutDock);

 let current='',visible=false,buttons=[],msg='',until=0;
 function feedback(str){msg=str||'';until=Date.now()+2000;current='';}
 function update(actions,on){visible=!!on;buttons=actions;const m=Date.now()<until?msg:'';const token=JSON.stringify([on,m,actions.map(a=>[a.key,a.title,a.hot,a.disabled])]);if(current===token)return;current=token;
  root.replaceChildren();const hasCatalog=actions.some(a=>a.key==='balcony-menu');if(top)top.hidden=!on||!hasCatalog;
  const visibleActions=top?actions.filter(a=>!a.aux):actions;root.hidden=!on||(!visibleActions.length&&!m);if(root.hidden){clearDock();return}
  for(const a of visibleActions){const b=document.createElement('button');b.type='button';b.dataset.v9Action=a.key;b.textContent=(a.hot?'['+a.hot+'] ':'')+a.title;b.disabled=!!a.disabled;b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(!a.disabled)invoke(a.key)});root.appendChild(b)}
  if(m){const x=document.createElement('span');x.className='v9-tip';x.setAttribute('role','status');x.textContent=m;root.appendChild(x)}layoutDock();
 }
 function key(e){if(!visible||e.defaultPrevented||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/i.test(e.target?.tagName||''))return;
  const hot=({KeyE:'E',KeyF:'F',KeyV:'V',KeyT:'T',KeyQ:'Q',KeyB:'B',Tab:'Tab'})[e.code]||(/^(Digit|Numpad)[1-5]$/.test(e.code)?e.code.slice(-1):'');if(!hot)return;const a=buttons.find(b=>b.hot===hot&&!b.disabled);if(!a)return;e.preventDefault();e.stopImmediatePropagation();invoke(a.key)}
 window.addEventListener('keydown',key,true);return {update,feedback,touchDock:()=>dock,dispose(){observer?.disconnect();window.removeEventListener('resize',layoutDock);window.visualViewport?.removeEventListener('resize',layoutDock);window.removeEventListener('keydown',key,true);root.remove();top?.remove();style.remove()}};
}

// Frame the actual pose, not a camera at a fixed arm's length. Work only when pose/aspect changes.
function selectSelfCamera(T,cam,rig,rec,e,phy,doors){
 rig.group.updateWorldMatrix(true,true);const actor=new T.Box3(),points=[],vp=new T.Vector3(),bb=new T.Box3();
 rig.group.traverseVisible(n=>{if(!n.isMesh||!n.geometry||n.userData.sole35)return;const g=n.geometry;g.computeBoundingBox();bb.copy(g.boundingBox);
  for(let i=0;i<8;i++){const v=new T.Vector3(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(n.matrixWorld);points.push(v);actor.expandByPoint(v)}});
 if(!points.length)return null;
 const ctr=actor.getCenter(new T.Vector3()),target=ctr.clone();target.y-=.035;
 const head=rig.head.localToWorld(new T.Vector3(0,.01,-.06)),lying=e.mode==='bed',feet=(lying?rig.feet:rig.seatFeet).filter(o=>o&&o.visible).map(o=>o.getWorldPosition(new T.Vector3()));
 if(!feet.length)for(const leg of rig.legs)feet.push(leg.localToWorld(new T.Vector3(0,-.32,0)));
 const torso=rig.chest.getWorldPosition(new T.Vector3()),focus=[head,...feet,torso],testCam=cam.clone();
 // The atrium is behind the public room, outside its old display bounds.
 // Use the actual staircase and railing meshes for seat-camera occlusion.
 const court=e.key.startsWith('L01/0/seat-court-')?rec?.h?.court45:null;
 const group=court?.mesh??rec?.group;
 group?.updateWorldMatrix(true,false);
 const inv=group?.matrixWorld.clone().invert();
 const features=court?{bounds:[-court.half,-court.half,court.half,court.half]}:(rec?.features??{});
 const bounds=features.bounds,coll=features.colliders??[];
 const local=p=>inv?p.clone().applyMatrix4(inv):p, probes=focus.map(local), headLevel=head.y;
 const areas=Array.isArray(bounds)&&bounds.length===4, publicRoom=rec&&rec.id!=='W02',solid=coll.map(k=>({...k,cos:Math.cos(k.yaw||0),sin:Math.sin(k.yaw||0)}));
 // Axis-aligned slab intersection after transforming into each collider's local frame.
 function crosses(k,a,b,pad=0){
  const c=k.cos,s=k.sin,conv=(v)=>{const x=v.x-k.x,z=v.z-k.z;return [c*x-s*z,v.y,s*x+c*z]},P=conv(a),Q=conv(b),hx=k.shape==='circle'?k.r:k.w/2,hz=k.shape==='circle'?k.r:k.d/2;
  if(!Number.isFinite(hx)||!Number.isFinite(hz))return false;const lo=[-hx-pad,k.y0-pad,-hz-pad],hi=[hx+pad,k.y1+pad,hz+pad];
  let t0=0,t1=1;for(let i=0;i<3;i++){const d=Q[i]-P[i];if(Math.abs(d)<1e-9){if(P[i]<lo[i]||P[i]>hi[i])return false;continue}
   let u=(lo[i]-P[i])/d,v=(hi[i]-P[i])/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return false}return t1>.022&&t0<.999;
 }
 const h0=group?.position.y??0,cap=rec?.config?.ceilingHeight??(rec?.isDormExhibit?rec.h.height:Infinity);
 const side=e.approach?[e.approach[0]-ctr.x,e.approach[1]-ctr.z]:[-Math.sin(e.angle),-Math.cos(e.angle)];
 const ref=Math.atan2(side[0],side[1]);let best=null,safeCount=0;const shortlist=[],reject={bounds:0,cameraSolid:0,clipped:0,envelope:0,short:0},occluders={};const floorY=e.floorY??0;
 // Room limit is physical, independent of which direction looks prettiest.
 for(const deg of [0,-18,18,-35,35,-52,52,-70,70,-92,92,-113,113,-135,135,-158,158,180])for(const dist of [1.3,1.55,1.9,2.35,2.8,3.35,3.95,4.55])for(const up of (lying?[.62,.92,.37,1.20]:[.14,.36,.65,.91,1.17,1.38])){
  const dir=ref+deg*Math.PI/180,p=new T.Vector3(ctr.x+Math.sin(dir)*dist,ctr.y+up,ctr.z+Math.cos(dir)*dist),lp=local(p);
  if(publicRoom&&areas&&(lp.x<bounds[0]+.19||lp.z<bounds[1]+.19||lp.x>bounds[2]-.19||lp.z>bounds[3]-.19))continue;
  if(p.y<floorY+.28||p.y>h0+cap-.20||phy.restBase.blocked([p.x,p.z],p.y-.11,.22)||doors.blocked([p.x,p.z],p.y-.11,.22))continue;
  // Protect near clip volume as well as the optical centre.
  if(solid.some(k=>k.y1>=lp.y-.15&&k.y0<=lp.y+.15&&crosses(k,lp,lp,.16)))continue;
  testCam.position.copy(p);testCam.up.set(0,1,0);testCam.lookAt(target);testCam.updateMatrixWorld();testCam.updateProjectionMatrix();
  let L=Infinity,B=Infinity,R=-Infinity,A=-Infinity;for(const v of points){vp.copy(v).project(testCam);L=Math.min(L,vp.x);R=Math.max(R,vp.x);B=Math.min(B,vp.y);A=Math.max(A,vp.y)}
  if(L<-.91||R>.91||A>.86||B<-.77)continue;const rect=[L,B,R,A],width=(R-L)/2,height=(A-B)/2;if(Math.max(width,height)<.25)continue;
  // A side/diagonal view with head AND feet visible beats a close shot of a torso.
  let clear=0,env=false;for(let i=0;i<probes.length;i++){let blocked=false;const end=probes[i];
   for(const k of solid){if((k.y0>Math.max(lp.y,end.y)+.01)||(k.y1<Math.min(lp.y,end.y)-.01))continue;
    if(crosses(k,lp,end)){blocked=true;occluders[k.id]=(occluders[k.id]||0)+1;if(/^(?:wall\/|ceiling$|sidewall-|entry-(pier|head)|balcony-divider-(reveal|lint|base|pier|head)|gallery-back|balcony-return|balcony-guard)/.test(k.id))env=true;break}}
   if(!blocked)clear|=1<<i;
  }
  const all=(1<<probes.length)-1;if(env){reject.envelope++;continue}
  const ndH=head.clone().project(testCam),ndF=feet.map(f=>f.clone().project(testCam)),span=Math.max(...ndF.map(f=>Math.hypot((ndH.x-f.x)*cam.aspect,(ndH.y-f.y))/2));
  if(span<(lying?.21:.26))continue;
  safeCount++;const fill=Math.max(width,height),score=1.22-Math.abs(fill-.66)*1.8+.45*Math.min(span,.72)+.065*Math.cos(deg*Math.PI/180)+(lying&&p.y>headLevel+.28?.035:0);
  const full=clear===all,seenBits=clear.toString(2).split('1').length-1;const adjusted=score+(full?.3:0)+.08*seenBits;
  shortlist.push({p:p.toArray(),look:target.toArray(),score:adjusted,fill,span,clearMask:clear,extentsNdc:rect,headNdc:ndH.toArray().slice(0,2),footNdc:ndF.map(x=>x.toArray().slice(0,2)),nearClip:cam.near,roomBound:publicRoom?!!areas:false,aspect:cam.aspect});
 }
 // A chair's gameplay collider is larger than its visible frame. Resolve the highest-ranked
 // views against the rendered triangles rather than treating the whole chair volume as opaque.
 const rc=new T.Raycaster(),eye=new T.Vector3(),v=new T.Vector3();group?.updateWorldMatrix(true,true);shortlist.sort((a,b)=>b.score-a.score);let tested=0;
 for(const c of shortlist.slice(0,60)){tested++;eye.fromArray(c.p);let visible=true;
  if(group&&publicRoom){for(const f of focus){v.copy(f).sub(eye);const length=v.length();rc.set(eye,v.multiplyScalar(1/length));rc.near=.16;rc.far=length-.055;
    const hit=rc.intersectObject(group,true).some(x=>{const ob=x.object,mat=Array.isArray(ob.material)?ob.material[x.face?.materialIndex??0]:ob.material;
     if(!ob.isMesh||mat?.visible===false||mat?.transparent&&mat.opacity<.40)return false;for(let n=ob;n&&n!==group;n=n.parent)if(!n.visible)return false;return true});
    if(hit){visible=false;break}
   }}
  if(visible){best=c;break}
 }
 if(best){best.validCandidates=safeCount;best.fullMeshVisibility=true;best.candidatesRaycast=tested;best.completeBody=true;best.headFeetRaysClear=true;return best}
 return {completeBody:false,candidates:safeCount,checked:tested,blockers:Object.entries(occluders).sort((a,b)=>b[1]-a[1]).slice(0,6)};
}
