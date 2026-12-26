// V8 RC2 • fictional gameplay spaces. No output describes an on-site route.
import {planPublicPlacement} from '../roam/placement.mjs';
const PUBLIC=new Set(['L01','L02','W01','C01','N13']);
const finite=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1], norm=a=>Math.hypot(...a), dist=(a,b)=>norm(sub(a,b));
const unit=v=>{const n=norm(v);return n>1e-9?[v[0]/n,v[1]/n]:[0,0]};
const mix=(a,b,t)=>add(a,sub(b,a),t), dseg=(p,a,b)=>{const u=sub(b,a),l=dot(u,u);return dist(p,add(a,u,l?Math.min(1,Math.max(0,dot(sub(p,a),u)/l)):0))};
const rim=(ring,p)=>Math.min(...ring.map((a,i)=>dseg(p,a,ring[(i+1)%ring.length])));
const inRing=(p,ring)=>{let b=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],c=ring[j];if((a[1]>p[1])!==(c[1]>p[1])&&p[0]<(c[0]-a[0])*(p[1]-a[1])/(c[1]-a[1])+a[0])b=!b}return b};
function gameDaylight(h,p,profile){const ring=h.ring,edges=ring.map((a,i)=>{const b=ring[(i+1)%ring.length];return {a,b,i,d:dseg(p.center,a,b)}}).sort((a,b)=>a.d-b.d);const e=edges[0],u=sub(e.b,e.a),f=Math.max(0,Math.min(1,dot(sub(p.center,e.a),u)/(dot(u,u)||1))),wall=add(e.a,u,f),local=p.toLocal(...wall),edgeDir=unit(u),side=Math.abs(local[0])>=Math.abs(local[1])?(local[0]<0?'left':'right'):(local[1]<0?'back':'front');
  return {side,edgeDirection:edgeDir,basis:profile.facade||'按既有游戏轮廓最近一侧取光；未核窗型',estimated:true};
}
function stairPad(h,p,margin=.25){const s=h.stair;if(!s)return false;const d=sub(p,s.c),u=[Math.cos(s.a),Math.sin(s.a)],t=[-u[1],u[0]];return Math.abs(dot(d,u))<=s.run/2+1.08+margin&&Math.abs(dot(d,t))<=s.width/2+.48+margin}
function gameHeights(h){const ys=h?.levelYs;if(ys!==undefined){return Array.isArray(ys)&&ys.length>0&&Math.abs(ys[0])<.02&&ys.every((y,i)=>Number.isFinite(y)&&(i===0||y>ys[i-1]+.5))?[...ys]:null}
  const L=h?.levels;if(!Number.isInteger(L)||L<1)return null;if(L===1)return [0];const r=h?.stair?.rise;if(!Number.isFinite(r)||r<=.5)return null;return Array.from({length:L},(_,i)=>i*r)}
function floorPitch(h,ys){return ys.map((y,i)=>{const top=i+1<ys.length?ys[i+1]:h.height;return Number.isFinite(top)&&top>y?top-y:0})}
function noCell(h,reason){return {ok:false,id:h?.id,reason,placement:null,width:0,depth:0,style:'shell-only',provisional:true}}
export function planFloorCell(h,profile={}){if(!h?.ring?.length||!finite(h.door?.p)||!finite(h.door?.n))return noCell(h,'invalid-game-shell');
 const ys=gameHeights(h);if(!ys)return noCell(h,'invalid-game-level-heights');const pitches=floorPitch(h,ys),start=PUBLIC.has(h.id)?1:0,pitch=Math.min(...(pitches.slice(start).length?pitches.slice(start):pitches)),artHeight=Math.min(3.25,pitch-.21);if(artHeight<2.18)return noCell(h,'insufficient-game-headroom');const geo=h.stair?{...h,levels:ys.length,stair:{...h.stair,rise:pitch}}:{...h,levels:ys.length};
 const sparse=['X03','W04'].includes(h.id), group=h.id[0], area=Math.abs(h.ring.reduce((s,p,i)=>{const q=h.ring[(i+1)%h.ring.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2),levels=profile.levels||[],two=levels.some(l=>l.rooms?.length>1);
 const short=area<280||['X04','X05'].includes(h.id),narrow=['N','D'].includes(group)&&!['D19','D20','D21','N13'].includes(h.id),compact=sparse||short;
 // W02 is a walk-through bay with the original bench clearances.
 // A generic multi-room footprint would bridge across the two supports.
 const dims=h.id==='W02'?[[10,6]]:compact?[[7.2,5.2],[6.2,4.8],[5.6,4.4],[4.6,4],[4.2,3.6]]:
   narrow?[[10,6],[9,5.5],[8,5],[7.2,4.8],[6,4.5],[4.6,4]]:
   two?[[12,8],[12,6],[10,6],[8,5],[7.2,4.8],[6,4.5],[4.6,4]]:[[10,6],[8,5],[7.2,4.8],[6,4.5],[4.6,4]];
 for(const [w,d] of dims){const bounds=[-w*.5-.16,-d*.5-.16,w*.5+.16,d*.5+.16],p=planPublicPlacement(geo,{kind:'library',bounds,actualTop:artHeight,entranceX:0,openFrontZ:d/2,endZ:-d*.24});
   if(!p.ok||!p.headroomFits||p.scale!==1)continue;
   const daylight=gameDaylight(h,p,profile),rooms=(!compact&&two&&w>=8)?2:1,style=sparse?'open-concept':short?'pocket-open':rooms===2?'double':'single';
   return {ok:true,id:h.id,placement:p,width:w,depth:d,style,provisional:sparse||profile.grade==='轮廓推估',maxRoomZones:rooms,compact,daylight,facade:daylight.basis,detailScale:1,originalSize:[w,d,artHeight],artHeight,heights:ys,pitches,ceilingHeight:artHeight,firstCellFloor:PUBLIC.has(h.id)?1:0,publicBaseOnly:PUBLIC.has(h.id),notice:'活动家具为原尺度游戏道具，窗向/节奏为游戏摆位，非实地内业。'};
 }
 return noCell(h,'no-contained-full-scale-cell');
}
const rectangles=(cell,pub)=>[cell?.placement,pub?.placement??pub].filter(p=>p&&p.ok!==false&&(typeof p.containsWorld==='function'||p.footprint?.length));
function inReserve(p,rm,m){if(typeof rm.containsWorld==='function')return rm.containsWorld(p[0],p[1],m);
 return inRing(p,rm.footprint)||rim(rm.footprint,p)<=m}
function siteOK(h,rooms,p,pad){if(!inRing(p,h.ring)||rim(h.ring,p)<pad+.08||stairPad(h,p,pad)||dist(p,h.door.p)<2.05+pad)return false;
 const n=unit(h.door.n),a=add(h.door.p,n,3.05);if(dseg(p,h.door.p,a)<.8+pad)return false;
 for(const r of rooms){if(inReserve(p,r,pad+.15)||r.containsApproach?.(p[0],p[1],.48+pad))return false}
 return true}
function physicsOK(h,base,p,y){if(typeof base.locate==='function'&&base.locate(p)?.id!==h.id)return false;
 if(Math.abs(base.support(p,y)-y)>.055||base.blocked(p,y,1.72))return false;return true}
function supportedCross(h,base,p,y,pad){if(!physicsOK(h,base,p,y))return false;for(const [dx,dz] of [[pad,0],[-pad,0],[0,pad],[0,-pad]]){const q=[p[0]+dx,p[1]+dz];if(!physicsOK(h,base,q,y))return false}return true}
const fail=(h,reason)=>({ok:false,id:h?.id,reason,center:null,exit:null,floors:[],indices:[],heights:[]});
import {canRegisterGameLift,liftLabel} from './lift-policy.mjs';
export function planLift(h,cell,base,publicPlacement=null){if(!canRegisterGameLift(h?.id))return fail(h,'no-lift-confirmed-for-group');const d=planFitAnchor(h,cell,base,publicPlacement);if(d.ok)d.name=liftLabel(h.id);return d}
// Only a walkable alignment reference for the fictional floor exhibit: this does not register, draw, board or imply a lift.
export function planFitAnchor(h,cell,base,publicPlacement=null){const ys=gameHeights(h);if(!ys)return fail(h,'invalid-game-level-heights');if(ys.length===1)return fail(h,'single-game-level');if(!h.stair||!finite(h.door?.p)||!base?.support||!base?.blocked)return fail(h,'invalid-baseline');
 const rm=rectangles(cell,publicPlacement),p0=h.door.p,n=unit(h.door.n),t=[-n[1],n[0]],floorIds=ys.map((_,i)=>i),heights=ys,origin=add(p0,n,2),callers=[origin];if(finite(cell?.placement?.entry))callers.push(cell.placement.entry);if(finite((publicPlacement?.placement||publicPlacement)?.entry))callers.push((publicPlacement?.placement||publicPlacement).entry);
 const cand=[],keys=new Set();function candidate(p,cost){const k=Math.round(p[0]*10)+','+Math.round(p[1]*10);if(keys.has(k))return;keys.add(k);// 1.78 m enclosing radius includes the laterally opened panels (half-span 1.51 m).
 if(!siteOK(h,rm,p,1.78))return;const d=dist(p,origin);cand.push({p,cost:d+cost})}
 for(const a of callers){for(const x of [1.9,-1.9,2.9,-2.9,4.1,-4.1,5.6,-5.6,7.7,-7.7,10.1,-10.1,13,-13,16,-16])for(const z of [0,1.3,-1.3,2.8,-2.8,4.8,6.8,9.6,14,18])candidate(add(add(a,t,x),n,z),0)}
 const search=()=>{cand.sort((a,b)=>a.cost-b.cost);for(const {p} of cand){
   if(!heights.every(y=>supportedCross(h,base,p,y,.49)))continue;
   const toward=unit(sub(origin,p)),choices=[toward,t,[-t[0],-t[1]],n,[-n[0],-n[1]],...Array.from({length:12},(_,i)=>[Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)])];
   for(const dir of choices){if(norm(dir)<.9)continue;const e=add(p,dir,1.48),end=add(e,dir,.35);if(!siteOK(h,rm,e,.38)||!siteOK(h,rm,end,.32))continue;
    // Verify actual cab, the open sliding-panel sweep, and a 2.28 m header envelope.
    const lat=[-dir[1],dir[0]],cabPoints=[];for(const x of [-.89,0,.89])for(const z of [-.85,0,.85])cabPoints.push(add(add(p,lat,x),dir,z));for(const x of [-1.51,-1.18,1.18,1.51])cabPoints.push(add(add(p,lat,x),dir,.82));
    let ok=!cabPoints.some(q=>!siteOK(h,rm,q,.19)||heights.some(y=>!physicsOK(h,base,q,y)||base.blocked(q,y,2.28)));if(!ok)continue;
    for(let i=0;i<=12&&ok;i++){const q=mix(p,end,i/12);if(!siteOK(h,rm,q,.32)||heights.some(y=>!supportedCross(h,base,q,y,.17)))ok=false}if(!ok)continue;
    if(typeof base.move==='function'){for(const y of heights){const a={x:p[0],z:p[1],y,bodyHeight:1.72};base.move(a,end[0]-p[0],end[1]-p[1]);if(Math.abs(a.y-y)>.055||Math.hypot(a.x-end[0],a.z-end[1])>.055){ok=false;break}base.move(a,p[0]-end[0],p[1]-end[1]);if(Math.abs(a.y-y)>.055||Math.hypot(a.x-p[0],a.z-p[1])>.055){ok=false;break}}}if(!ok)continue;
    return {ok:true,id:h.id,name:'游戏楼层切换点',center:[...p],exit:e,floors:heights,indices:floorIds,heights,clearRadius:.49,sweptCabRadius:1.78,vehicleHeadroom:2.28,walkTestLength:1.83,scope:'仅虚构游戏楼层；已验每层脚下支持、身体净空和短程双向离台，不代表实地位置或楼内完整通行。'};
   }}return null};
 let plan=search();if(plan)return plan;cand.length=0;const [x0,z0,x1,z1]=h.bb||[Math.min(...h.ring.map(p=>p[0])),Math.min(...h.ring.map(p=>p[1])),Math.max(...h.ring.map(p=>p[0])),Math.max(...h.ring.map(p=>p[1]))];
 for(let z=z0+1;z<z1;z+=1.15)for(let x=x0+1;x<x1;x+=1.15)candidate([x,z],.3);
 return search()||fail(h,'no-game-lift-with-all-level-clearance');
}
