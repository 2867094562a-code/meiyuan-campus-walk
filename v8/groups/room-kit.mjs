import {studentFurnish} from './student-kit.mjs';
import {fitChairExits45} from '../../chairExit45.mjs';
import {safeGallery45} from '../../safeGallery45.mjs';
import {attachZone34} from '../../volume34.mjs';
import {studyRoom} from './study29.mjs';
import {fitLight} from '../kit/fixtures.mjs';
// V8 RC2 -- independently authored public-use room types in game-local units.
// No geographic room positions are inferred. Facing the rear wall is -Z; entry is +Z.
import {meshKit} from '../kit/geometry.mjs';
import {dressZone} from './room-kit-furnish.mjs';
import {wallGauges,addVolumeWalls} from './room-wallkit.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const tone=['#677e82','#7a8e76','#7886a2','#ad856e','#658d87','#8e8091','#7b8972'];
const floorPal={dorm:'#c4ae8f',reading:'#c1ab8b',lounge:'#bfaf99',seminar:'#cbbda5',dining:'#c5c7b5',laundry:'#c0c9c6',workshop:'#abb5ae',studio:'#c8bcab',fitness:'#b6bdac',display:'#d7ccc0',porch:'#c1c0ad'};
const bool=(x)=>x!==undefined&&x!==null;
function panelName(T,g,title,x,y,z){
 if(typeof document==='undefined'||!document.createElement||!title)return;
 const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');if(!ctx)return;
 ctx.fillStyle='#e9e9db';ctx.fillRect(0,0,256,64);ctx.fillStyle='#3b4a47';ctx.font='600 32px "Microsoft Yahei", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(title),128,34,242);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(1.49,.37),new T.MeshBasicMaterial({map:tx,side:T.FrontSide,polygonOffset:true,polygonOffsetFactor:-1}));m.userData.floorLabel65=true;m.name='概念房名 · '+title;m.position.set(x,y,z);g.add(m)
}
export function buildFunctionalFloor(T,o={}){
 if(o.id==='W03'&&o.level===0&&o.rooms?.length===2&&o.width===12&&o.depth===8&&o.ceilingHeight>=3&&!o.preserveOnly&&!o.noFurniture)return safeGallery45(T,o);
 const W=Math.min(14,o.width==null?11:Number(o.width)),D=Math.min(10,o.depth==null?7.5:Number(o.depth)),H=Math.min(3.09,o.ceilingHeight==null?3.09:Number(o.ceilingHeight)),id=String(o.id||'public'),lvl=o.level??1,seed=hash(id+'|'+lvl+'|'+(o.variant??'')),ax=0;
 if(!Number.isFinite(W)||!Number.isFinite(D)||W<4.58||D<3.98)throw RangeError('functional room requires clear game dimensions of at least 4.6 x 4.0 m');
 const open=o.openSides===true||id.toUpperCase()==='W04',preserve=o.preserveOnly===true,omit=o.noFurniture===true,vacant=id.toUpperCase()==='X03'||preserve||!o.rooms?.length, lowCeiling=H<2.48,compact=W<6.2||D<4.65,oneOnly=W<7.0||D<4.85||compact,raw=vacant?[]:o.rooms.slice(0,oneOnly?1:2),g=new T.Group(),K=meshKit(T,g),{box,rod}=K;
 const fixtures=[],cols=[],seats=[],beds=[],supports=[],portals=[],details=[],front=D/2,back=-D/2,hw=W/2;
 if(!vacant&&(!Number.isFinite(H)||H<2.18))throw RangeError('functional room requires clear ceiling height >=2.18 m');
 g.name='V8_FUNCTIONAL_'+id+'_L'+lvl;const acc=typeof o.accent==='string'&&/^#[0-9a-f]{6}$/i.test(o.accent)?o.accent:tone[seed%tone.length];
 const hit=(key,x,z,w,d,y0,y1,yaw=0)=>{cols.push({id:key,shape:'box',x,z,w,d,y0,y1,yaw});return key};
 const circle=(key,x,z,r,y0,y1)=>{cols.push({id:key,shape:'circle',x,z,r,y0,y1});return key};
 supports.push({id:'functional-floor',shape:'box',x:0,z:0,w:W,d:D,baseY:0,y:0});
 box(0,-.045,0,W,.09,D,vacant?'#bec3b9':'#d1d0c3');
 const pZ=raw[0]?.studentRoom&&raw.length===2?Math.min(D*.275,front-1.50):D*.275,gauges=wallGauges(raw),clearInside=gauges.corridor/2+gauges.part+.018;
 if(!vacant){
 if(!open){
  addVolumeWalls(T,g,{W,D,H,raw,front,back,hw,pZ,acc,hit});
  const ceiling=new T.Group();ceiling.name='V8_ROAM_CEILING';ceiling.userData.hideForCutaway=true;const C=meshKit(T,ceiling);C.box(0,H-.038,0,W-.10,.076,D-.10,'#e6e7de');C.finish();
  if(raw[0]?.kind?.startsWith('study-'))ceiling.traverse(q=>{if(q.material?.emissive)q.material.emissive.setHex(0x9c9b94)});
  g.add(ceiling);
  hit('ceiling',0,0,W-.10,D-.10,H-.076,H);
 }
 
 raw.forEach((room,i)=>{
  const side=raw.length===2?(i===0?-1:1):1,inner=raw.length===2?clearInside:-hw+gauges.shell+.028,w=raw.length===2?hw-gauges.shell-.028-inner:W-2*(gauges.shell+.028);
  const toX=u=>raw.length===2?side*(inner+u):inner+u;
  const cx=toX(w/2),kind=String(room.kind||'commons'),title=String(room.title||kind),t=hash(id+'|'+lvl+'|'+i+'|'+kind+'|'+(o.variant??'')),
   mat=room.studentRoom?(kind==='dorm'?'#dadad0':'#d3d7d3'):floorPal[kind]||'#c5c5b6',a=acc,pfx='r'+i+'-';
  if(raw.length===1&&kind.startsWith('study-')&&!omit&&!open){
   const report=studyRoom({T,K,g,id,lvl,kind:kind.slice(6),W,D,H,front,back,hw,pZ,gauges,hit,circle,seats,fixtures,acc});
   portals.push({title,kind,point:[0,pZ],id:pfx+'portal'});details.push({title,kind,feature:room.feature,objects:report});return
  }
  box(cx,-.010,0,w-.03,.025,D-.23,mat);
  // Inlaid flooring joints are thin, correctly scaled; no arbitrary obstacles in the central axis.
  for(let k=-D/2+.95;k<front-.17;k+=.94)box(cx,.004,k,w-.045,.003,.006,'#aeb5a7');
  if(room.studentRoom)for(let x=cx-w/2+.94;x<cx+w/2-.06;x+=.94)box(x,.004,0,.005,.003,D-.34,'#b5b9ad');
  let layout=omit?[]:room.studentRoom?studentFurnish({K,w,D,H,cx,kind,side,rawCount:raw.length,pfx,hit,beds,seed:t,accent:acc,addSeat:s=>seats.push(s),level:lvl}):dressZone({asset44:id,T,K,g,kind,w,D,cx,toX,seed:t,accent:a,compact,H,openSides:open,pfx,hit,circle,addSeat:s=>seats.push(s),title,feature:room.feature||'',side,rawCount:raw.length});
  const x=raw.length===2?toX(Math.min(.82,w*.25)):0;portals.push({title,kind,point:[x,pZ],id:pfx+'portal'});details.push({title,kind,feature:room.feature||'',objects:layout});
  // Deliberately limited draw cost; ceiling lighting is emissive, not a point-light per room.
  const lx=cx,lD=Math.min(2.35,D*.32),ll=Math.min(w*.44,2.13);
  if(!open)fixtures.push(fitLight(K,id,kind,lx,H,w,D,t))
  if(!open&&room.studentRoom&&kind==='laundry')panelName(T,g,title,raw.length===1?cx-w/2+1.56:cx,Math.min(1.75,H-.35),back+.225);
  else if(!open&&o.signage===true)panelName(T,g,title,cx,H-.40,back+gauges.shell+.004);
 });
 }
 K.finish();g.userData={...g.userData,fixtures,kind:'library',actualKind:'functional-floor',openSides:open,noFurniture:omit||vacant,preserveOnly:preserve,compactMode:compact&&!vacant,lowCeiling:lowCeiling&&!vacant,building:id,level:lvl,provisional:!!o.provisional||vacant,ceilingGroup:'V8_ROAM_CEILING',placementProfile:{entranceX:0,openFrontZ:front,endZ:pZ,actualTop:vacant?.01:H},localRoomUses:details,sourceType:'游戏功能概念布置，不代表现实校舍的房号或内部位置'};
 fitChairExits45(seats,cols);
 const features={kind:'functional',colliders:cols,seats,...(raw[0]?.studentRoom?{beds}:{}),supports,bounds:[-hw,back,hw,front],entrance:{x:ax,z:front,y:0,forward:[0,-1]},scope:'fictional local floor, no real interior mapping'};
 if(raw.length===2&&raw[0]?.studentRoom&&!open){
  const {doorways,gauges:a}=g.userData.wallAssembly;
  features.studentDoorAxes=true;
  features.doors=doorways.map(d=>({...d,panels:2,style:d.axis==='z'?'timber':'glazed',swing:'both',
   insetJamb:d.axis==='z'?0:Math.max(0,(d.end-d.start-a.corridor)/2+.025)}));
 }
 attachZone34(T,g);
 return {group:g,features,portals,floorArea:W*D,width:W,depth:D,height:vacant?.01:H,lowCeiling:lowCeiling&&!vacant,roles:details,openSides:open,noFurniture:omit||vacant,preserveOnly:preserve,compactMode:compact&&!vacant,deferredRooms:vacant?[]:o.rooms.slice(portals.length).map(r=>r.title),provisional:!!o.provisional||vacant};
}
