import {buildInteriorSpecimen} from '../kit/specimens.mjs';
import {fitPublicRoom} from './placement.mjs';
import {publicFeatures,finishForRoam} from './semantics.mjs';
import {createPublicInteraction} from './interaction.mjs';
import {createInteriorUI} from './ui.mjs';
export const PUBLIC=[['L01','library','图文信息中心 · 公共阅览区','单栋室内实拍'],['L02','hall','学术礼堂 · 公共观众厅','单栋室内实拍'],['W01','gym','体育馆 · 球场与看台','单栋室内实拍'],['C01','canteen','桂园餐厅 · 窗边就餐样板','弧窗与黑顶就餐区局部对应，排布为游戏适配'],['N13','canteen','荔园餐厅 · 窗边长桌区','栋名为两栋比对推断；就餐布置为游戏设计']];
export const isPublicId=id=>PUBLIC.some(a=>a[0]===id);
export function createCampusPublicInteriors({T,S,scene,base,st,canInteract,getYaw,setYaw,managed=false}){
 const rooms=PUBLIC.map(([id,kind,name,grade])=>{
  const h=S.layout.find(h=>h.id===id);const g0=buildInteriorSpecimen(T,kind);const group=finishForRoam(T,g0,kind,id)||g0;
  group.name='V8/public/'+id;const placement=fitPublicRoom(T,h,group);if(!placement.placed||!placement.headroomFits)throw Error('室内样板未能在原尺寸及净高内落位：'+id+' / '+(placement.reason||placement.artHeight));group.updateMatrixWorld(true);group.visible=false;scene.add(group);const features=publicFeatures(kind,id);
  return {id,kind,name,grade,h,group,placement,features};
 });
 const it=createPublicInteraction(T,rooms);const phy=it.wrapPhysics(base);let active=null;
 const trigger=()=>{if(managed)return {ok:false,reason:'managed'};if(!canInteract())return {ok:false,reason:'paused'};const a=it.tryInteract(st,phy);if(a?.ok&&a.seated&&Number.isFinite(a.yaw))setYaw(a.yaw);return a};
 const ui={update(){}};let last='';
 function renderIndoor(cam,playing,aerial=false) {
  const h=base.locate([cam.position.x,cam.position.z]);const y=cam.position.y;active=null;
  for(const rm of rooms){
   const {p}=rm.h.door;const nearDoor=Math.hypot(cam.position.x-p[0],cam.position.z-p[1])<6;
   const layer=rm.h.levelYs?.[1]??rm.h.height;
   rm.group.visible=!aerial&&y>=-.25&&((h===rm.h&&y<layer)||(nearDoor&&y<Math.min(layer,4.3)));
   if(h===rm.h&&rm.group.visible)active=rm;
  }
  const n=!managed&&playing&&active&&!it.isSeated()?it.nearest(st,phy):null;
  const k=[playing,active?.id,!!n,it.isSeated(),n?.id].join('/');if(k!==last){last=k;ui.update({playing,room:active&&{id:active.id,kind:active.kind,name:active.name,grade:active.grade},near:n?'坐下体验':'',seat:it.isSeated(),stage:null})}
 }
 return {rooms,it,phy,trigger,renderIndoor,getActive:()=>active,step:(st,cmd,dt,motor)=>it.step(st,cmd,dt,motor,phy)};
}
