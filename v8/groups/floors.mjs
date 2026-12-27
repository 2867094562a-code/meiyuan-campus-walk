import {studentFloor,studentBuilding} from './student-plan.mjs';
const names=['窗侧','休息','作品','自习','交流','材料','研习','共享','光影','合作'];
export function floorSpecs(h,profile){
 const actual=h.levelYs?.length||h.levels;const defs=profile.levels||[];if(!defs.length)throw Error('游戏层资料缺失 '+h.id);
 if(studentBuilding(h.id))return Array.from({length:actual},(_,index)=>({
   ...studentFloor(h.id,index,defs[0].rooms[0].finish),index,facadeExtended:index>=defs.length
 }));
 return Array.from({length:actual},(_,i)=>{if(i<defs.length)return {...defs[i],index:i,facadeExtended:false};const original=defs[1+(i-1)%Math.max(1,defs.length-1)]||defs[0],a=String(h.id).charCodeAt(0)+Number(h.id.slice(1))*3+i,badge=names[a%names.length];return {name:badge+' · 延展游戏层',index:i,facadeExtended:true,rooms:original.rooms.map((r,j)=>({...r,title:badge+' · '+r.title,variant:(Number.isFinite(r.variant)?r.variant:0)+i*7+j,basis:'外部窗带约束的新增游戏层、无单层实景证明'}))}})
}
