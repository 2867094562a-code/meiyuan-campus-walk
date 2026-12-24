import {roomNumber} from './linen.mjs';
// Main-scene, opt-in furnished life exhibit. Original logical uses are preserved, not augmented with real residential geography.
import {buildDormSuite,BALCONY_STUDIES} from './suite.mjs';
import {createPublicInteraction} from '../../v8/roam/interaction.mjs';
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const sq=(x,z)=>x*x+z*z;
const pose=st=>({x:st.x,z:st.z,y:st.y,eyeHeight:st.eyeHeight,bodyHeight:st.bodyHeight,yaw:st.yaw,action:st.action});
function teleport(st,p){Object.assign(st,{x:p.x,y:p.y,z:p.z,vy:0,air:false,slideLeft:0,runTime:0,crouched:false,bodyHeight:1.72,eyeHeight:1.64,action:'站立'});if(Number.isFinite(p.yaw))st.yaw=p.yaw;}
function panel(T,group,title,subtitle,x,y,z){
 if(typeof document==='undefined'||!document.createElement)return;
 const c=document.createElement('canvas');c.width=512;c.height=160;const ctx=c.getContext('2d');if(!ctx)return;
 ctx.fillStyle='#23473f';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#f2f0da';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 38px "Microsoft YaHei",sans-serif';ctx.fillText(title,256,51,477);ctx.fillStyle='#b9d1be';ctx.font='25px "Microsoft YaHei",sans-serif';ctx.fillText(subtitle,256,112,484);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const mat=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide});const m=new T.Mesh(new T.PlaneGeometry(1.45,.454),mat);m.position.set(x,y,z);m.rotation.y=Math.PI;m.name=title;group.add(m);
}
export function createDormExhibits({T,scene,st,setYaw=null}){
 const bySource=new Map(),byId=new Map();let active=null,origin=null,lastRecord=null,unlocked=false,sourceFloors=0;
 const type='六人间类型体验',virtualId=n=>'SIMD'+String(n+1).padStart(3,'0');
 function register(id,index,rooms=[]){const key=id+'/'+index;if(bySource.has(key))return;
  const specs=[];for(let j=0;j<rooms.length;j++)if(rooms[j]?.kind==='dorm'){
   const n=byId.size,p={id:virtualId(n),ordinal:n,gameNumber:roomNumber(index,specs.length+1),sourceKey:key,role:j,label:type};byId.set(p.id,p);specs.push(p);
  }if(specs.length){bySource.set(key,specs);sourceFloors++}
 }
 function prepare(rec){
  if(!rec||rec.public||rec.isDormExhibit||rec.exhibitPortals)return rec;
  const specs=bySource.get(rec.id+'/'+rec.index)||[],out=[];
  for(const spec of specs){const po=rec.portals?.[spec.role];if(!valid(po?.point))continue;
    const loc=po.point.slice(),entry={id:spec.id,label:type+' · 游戏 '+spec.gameNumber,gameNumber:spec.gameNumber,point:loc,sourceRole:spec.role,virtual:true};out.push(entry);
    // A flat inlay on an already-existing fictional floor point, not a real door, does not alter movement or introduce solid walls.
    const gg=new T.RingGeometry(.23,.268,24),mm=new T.MeshBasicMaterial({color:'#d1c593',side:T.DoubleSide,transparent:true,opacity:.70,depthWrite:false});const marker=new T.Mesh(gg,mm);
    marker.rotation.x=-Math.PI/2;marker.position.set(loc[0],.020,loc[1]);marker.name='示意套间体验点 · 非真实房号';marker.userData.virtualExhibit=true;rec.group.add(marker);
  }
  rec.exhibitPortals=out;rec.features.exhibitPortals=out;return rec;
 }
 function nearest(s,rec,limit=1.52){
  if(active||!s||!rec||rec.isDormExhibit||s.air||s.slideLeft>0)return null;
  let best=null;const r=prepare(rec),Y=r.group?.position.y||0;if(Math.abs(s.y-Y)>.42)return null;
  for(const o of r.exhibitPortals||[]){const p=r.placement.toWorld(...o.point),dist=Math.hypot(s.x-p[0],s.z-p[1]);if(dist<=limit&&(!best||dist<best.distance))best={id:o.id,label:o.label,distance:dist,virtual:true};}return best
 }
 function createRecord(slot){
  const teacher=slot.kind==='teacher',profile=BALCONY_STUDIES[slot.balconyType??(teacher?'teacher':'')],family=(slot.balconyType?profile?.title:null)??(teacher?'教师公寓类型体验 · 未定位':type),W=teacher?5.4:4.08,D=teacher?6.4:9.2,H=3.10,kit=buildDormSuite(T,{gameKey:slot.id,gameNumber:slot.gameNumber,variant:teacher?'teacher':'student',width:W,depth:D,ceilingHeight:H,doorsOpen:true,washSuite:!teacher,balcony:{verified:false,...(profile?{type:slot.balconyType??'teacher'}:{depth:1.36})}}),
   group=kit.group,fr=D/2,x0=3000+34*(slot.ordinal%16),z0=3000+32*Math.floor(slot.ordinal/16),h={id:slot.id,n:family,levels:1,levelYs:[0],height:H};
  group.position.set(x0,0,z0);group.updateMatrixWorld(true);group.name='虚构体验空间 '+slot.id;group.visible=true;group.userData.mainSceneExhibit=true;
  const slab=(id,x,y,z,w,hh,d,color)=>{const geom=new T.BoxGeometry(w,hh,d),mat=new T.MeshStandardMaterial({color,roughness:.83});const m=new T.Mesh(geom,mat);m.name=id;m.position.set(x,y,z);group.add(m);return m};
  const L=1.94,lw=3.64;slab('体验门廊地面',0,-.050,fr+L/2,lw,.10,L,'#bbbeae');kit.features.supports.push({id:'gallery-pad',shape:'box',x:0,z:fr+L/2,w:lw,d:L,y:0,baseY:0});
  for(const s of [-1,1]){slab('门廊矮翼',s*(lw/2-.06),.62,fr+L/2,.12,1.24,L,'#a4b0a4');kit.features.colliders.push({id:'gallery-return-'+s,shape:'box',x:s*(lw/2-.06),z:fr+L/2,w:.12,d:L,y0:0,y1:1.24})}
  slab('返回展区面板',0,1.1,fr+L-.05,lw,2.20,.10,'#546a61');kit.features.colliders.push({id:'gallery-back',shape:'box',x:0,z:fr+L-.05,w:lw,d:.1,y0:0,y1:2.20});
  panel(T,group,'生活样板 · 返回展区','这里不对应实际房号',0,1.57,fr+L-.106);
  const san=kit.features.sanitary,wing=(a,b,pad=0)=>san&&a>=san.bounds[0]+pad&&a<=san.bounds[2]-pad&&b>=san.bounds[1]+pad&&b<=san.bounds[3]-pad,join=(a,b,pad=0)=>san&&Math.abs(a-san.access.point[0])<.49&&Math.abs(b-san.access.point[1])<kit.features.balcony.depth/2-.10-pad;
 const toWorld=(x,z)=>[x+x0,z+z0],toLocal=(x,z)=>[x-x0,z-z0],within=(x,z,pad=0)=>{const [a,b]=toLocal(x,z);return !!wing(a,b,-pad)||Math.abs(a)<=W/2+pad&&b>=-D/2-pad&&b<=D/2+L+pad},
  onDeck=(p,pad=0)=>{let[a,b]=toLocal(...p);return !!wing(a,b,pad)||!!join(a,b,pad)||(Math.abs(a)<=W/2-pad&&b>=-D/2+pad&&b<=D/2+.011)||(Math.abs(a)<=lw/2-pad&&b>=D/2-.012&&b<=D/2+L-pad)};
  const physicsBase={locate:p=>onDeck(p,0)?h:null,support:(p,y)=>onDeck(p,0)?0:-1000,blocked:(p,y,HH)=>!onDeck(p,.10)||y<-.05,
    move(s,dx,dz){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.10));for(let k=0;k<n;k++){let xx=s.x+dx/n,zz=s.z+dz/n;if(onDeck([xx,zz],.14)){s.x=xx;s.z=zz}else if(onDeck([xx,s.z],.14))s.x=xx;else if(onDeck([s.x,zz],.14))s.z=zz}return s},airMove(s,dx,dz){return this.move(s,dx,dz)}};
  const placement={ok:true,scale:1,yaw:0,center:[x0,z0],root:group,object3D:group,toWorld,toLocal,containsWorld:within};
  const rec={id:slot.id,index:0,public:false,kind:teacher?'studio':'dorm',isDormExhibit:true,virtualSpaceId:slot.id,name:family,grade:'家具类型实拍 · 布局虚构',spec:{name:family,rooms:[{kind:teacher?'studio':'dorm',title:family},{kind:'porch',title:'内收阳台'}]},h,group,placement,features:kit.features,portals:kit.portals,roles:kit.roles,scope:'not geographically registered',physicsBase};
  rec.it=createPublicInteraction(T,[rec]);rec.physics=rec.it.wrapPhysics(physicsBase);group.updateMatrixWorld(true);scene.add(group);return rec;
 }
 function enter(s,sourceRec,id=null,options={}){
  if(active)return {ok:false,reason:'already-in-exhibit'};const hot=nearest(s,sourceRec);if(!hot||id&&id!==hot.id)return {ok:false,reason:'not-at-fictional-use-point'};
  if(sourceRec?.it?.isSeated?.()||options.locked)return {ok:false,reason:'finish-current-action'};
  const slot=byId.get(hot.id);return activate(s,sourceRec,slot,options)
 }
 function enterTeacher(s,sourceRec,options={}){
  if(active||!s||!sourceRec||s.air||sourceRec.it?.isSeated?.()||options.locked)return {ok:false,reason:'finish-current-action'};
  return activate(s,sourceRec,{id:'SIMTEACHER',kind:'teacher',ordinal:512},options)
 }
 function enterBalcony(s,sourceRec,type,options={}){
  const slot=({'student-a':{id:'SIMBALCONYA',ordinal:513},'student-b':{id:'SIMBALCONYB',ordinal:514},teacher:{id:'SIMTEACHER',ordinal:512}})[type];if(!slot||!Object.hasOwn(BALCONY_STUDIES,type))return{ok:false,reason:'unknown-exhibit-type'};
  if(active||!s||s.air||s.slideLeft>0||sourceRec?.it?.isSeated?.()||options.locked)return{ok:false,reason:'finish-current-action'};
  return activate(s,sourceRec,{...slot,kind:type==='teacher'?'teacher':'student',balconyType:type},options)
 }
 function activate(s,sourceRec,slot,options){const rec=createRecord(slot),front=rec.features.entrance.z,q=rec.placement.toWorld(0,front+1.02);origin={s:pose(s),yaw:Number.isFinite(options.yaw)?options.yaw:s.yaw};active=rec;lastRecord=sourceRec;unlocked=false;
  if(sourceRec?.group)sourceRec.group.visible=false;teleport(s,{x:q[0],z:q[1],y:0,yaw:0});if(setYaw)setYaw(0);return {ok:true,record:rec,worldYaw:0,spaceId:slot.id}
 }
 function dispose(rec){scene.remove(rec.group);rec.group.traverse(m=>{if(!m.isMesh)return;m.geometry?.dispose?.();for(let x of (Array.isArray(m.material)?m.material:[m.material])){x?.map?.dispose?.();x?.dispose?.()}})}
 function leave(s,options={}){
  if(!active||!origin)return {ok:false,reason:'not-in-exhibit'};if(active.it?.isSeated?.()||options.locked)return {ok:false,reason:'finish-current-action'};
  const id=active.id,saved=origin,old=active;active=null;origin=null;unlocked=false;dispose(old);teleport(s,saved.s);if(Number.isFinite(saved.yaw)&&setYaw)setYaw(saved.yaw);if(lastRecord)lastRecord.group.visible=true;lastRecord=null;return {ok:true,worldYaw:saved.yaw,spaceId:id};
 }
 function advance(s,options={}){if(!active)return null;const [x,z]=active.placement.toLocal(s.x,s.z),fr=active.features.entrance.z;if(z<fr-.40)unlocked=true;if(unlocked&&Math.abs(x)<.94&&z>=fr+.84&&s.y<.28)return leave(s,options);return null}
 function at(p,y){return active&&active.placement.containsWorld(p[0],p[1],.36)&&y>-.6&&y<active.h.height+1.5?active:null}
 return {register,prepare,nearest,enter,enterTeacher,enterBalcony,leave,advance,at,getActive:()=>active,stats:()=>({logicalUsePoints:byId.size,logicalSourceFloors:sourceFloors,active:active?.id||null,registration:'unlocated-fictional-interior'}),close:()=>active&&leave(st)};
}
