import {resolveSelfLens,softContact35} from './safeLens35.mjs';
import {portraitRig} from './portrait32.mjs';
export function createPhoto32({r,S,st,phy,ctrl,v9,indoors,canOpen,isPlaying,look,onLeave}){
 const T=r.THREE,c=r.cam,$=id=>document.getElementById(id),panel=$('studio32'),canvas=r.canvas;
 const g=$('drag32'),buttons=[...panel.querySelectorAll('[data-shot]')],zoom=$('focal32'),directions=new Set,points=new Map();
 const pos=new T.Vector3(),camFree=new T.Vector3(),to=new T.Vector3(),off=new T.Vector3();
 let mode='eyes',active=false,restore=null,angle=0,pitch=0,snap=null,lastSave=null,msgTimer,dirty=0;
 const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));let rig=null,frames=0,proof=null,lastPose='',standingPads;
 const trace=new T.Raycaster(),dir=new T.Vector3(),focus=new T.Vector3(),eye=new T.Vector3();
 function clearSight(from,aim,portrait){
  const rec=indoors.getActive(),room=rec?.group;
  if(!room)return true;
  room.updateWorldMatrix(true,true);
  eye.fromArray(from);
  for(const h of [1.579,1.195]){
   focus.set(st.x,st.y+h,st.z);dir.copy(focus).sub(eye);
   trace.near=.04;trace.far=dir.length()-.083;trace.set(eye,dir.normalize());
   if(trace.intersectObject(room,true).some(({object:o})=>{
    if(o.material?.transparent&&o.material.opacity<.43)return false;
    for(let a=o;a;a=a.parent)if(!a.visible)return false;
    return o.isMesh
   }))return false
  }
  return true
 }
 function say(t){$('say32').textContent=t;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('say32').textContent='',3300)}
 function tilt(dx,dy){
  angle-=dx*.0046;pitch=clamp(pitch-dy*.0046,mode==='self'?-.83:-1.545,mode==='self'?.97:1.5);dirty++
 }
 function setZoom(f){zoom.value=String(clamp(f,25,92));c.fov=+zoom.value;c.updateProjectionMatrix();dirty++}
 function choose(v){
  if(!active)return;
  const seated=!!restore.rest,indoor=indoors.getActive(),hand=ctrl.mobile();
  if(v==='air'&&(indoor||seated)){say('回到室外站立后可以自由航拍。');return}
  if(!['self','air','eyes'].includes(v))return;
  clearTimeout(msgTimer);$('say32').textContent='';mode=v;lastPose='';proof=null;directions.clear();points.clear();
  if(rig)rig.group.visible=false;
  v9.setSelfVisible(seated&&v==='self');
  for(const b of buttons){b.setAttribute('aria-pressed',String(b.dataset.shot===v));b.disabled=b.dataset.shot==='air'&&!!(indoor||seated)}
  const air=v==='air';$('pad32').hidden=!air;
  $('tip32').textContent=air?(hand?'按住方向键飞行 · 拖动取景 · 双指变焦':'WASD 平移　Q / E 升降　Shift 加速　拖动取景'):hand?'滑动取景 · 双指变焦 · 轻点快门保存':'拖动取景　滚轮变焦　空格保存　P 退出';
  [angle,pitch]=restore.look;
  if(air){
   const h=S.grade22?.at(st.x,st.z)||0;
   camFree.set(st.x+Math.sin(angle)*26,Math.max(44,st.y+h+37),st.z+Math.cos(angle)*26);pitch=-.648
  }else if(v==='self'){
   if(!rig&&!seated){rig=portraitRig(T,r.scene);standingPads=softContact35(T,rig.group);
    standingPads.forEach((p,i)=>{const s=i?1:-1;p.position.set(s*.115,.009,s*.038-.034).applyAxisAngle(new T.Vector3(0,1,0),.196);p.rotation.y=.196})}
   pitch=-.103;angle+=Math.PI;
  }
  setZoom(air?60:mode==='self'?(seated?66:51):restore.fov);dirty++
 }
 function open(){
  if(active||!canOpen())return false;
  const rs=v9.rest.state();if(!['idle','rest'].includes(rs.phase)||indoors.lift.ownsMovement()||st.air)return false;
  restore={playing:isPlaying(),p:c.position.clone(),q:c.quaternion.clone(),fov:c.fov,near:c.near,look:look(),rest:rs.phase==='rest',self:v9.selfRig?.group?.visible===true};
  active=true;panel.hidden=false;document.body.classList.add('photo32');c.near=.077;
  ctrl.reset();if(document.pointerLockElement)document.exitPointerLock();
  choose('eyes');$('quit32').focus({preventScroll:true});return true
 }
 function close(){
  if(!active)return;
  active=false;panel.hidden=true;document.body.classList.remove('photo32');directions.clear();points.clear();ctrl.reset();
  if(rig)rig.group.visible=false;
  v9.setSelfVisible(restore.self);c.position.copy(restore.p);c.quaternion.copy(restore.q);c.fov=restore.fov;c.near=restore.near;c.updateProjectionMatrix();c.updateMatrixWorld();
  onLeave(restore.playing);restore=null;mode='eyes'
 }
 function view(dt){
  frames++;
  const hand=ctrl.mobile(),a=Math.sin(angle),b=Math.cos(angle),seated=restore.rest;
  if(mode==='air'){
    const u=Number(directions.has('KeyD'))-Number(directions.has('KeyA')),v=Number(directions.has('KeyW'))-Number(directions.has('KeyS')),h=Number(directions.has('KeyE'))-Number(directions.has('KeyQ'));
    const l=(directions.has('ShiftLeft')?62:hand?21:18)*Math.min(dt,.055)/Math.max(1,Math.hypot(u,v,h));
    camFree.x=clamp(camFree.x+(b*u-a*v)*l,-645,698);camFree.z=clamp(camFree.z+(-a*u-b*v)*l,-674,645);camFree.y=clamp(camFree.y+h*l,14,242);
    c.position.copy(camFree);
    const grade=S.grade22.at(camFree.x,camFree.z);for(let j=0;j<8;j++)c.position.y=camFree.y-grade*T.MathUtils.smoothstep(85-c.position.y,0,45);
    c.rotation.set(pitch,angle,0,'YXZ');
  }else if(mode==='eyes')r.view(st,angle,pitch);
  else if(!seated){
    const id=[st.x,st.y,st.z,angle,pitch,c.aspect,c.fov,dirty,indoors.getActive()?.id].join('|');
    if(id!==lastPose||frames%24===0){
      const previous=proof;lastPose=id;
      proof=resolveSelfLens({x:st.x,y:st.y,z:st.z,angle,pitch,distance:clamp(2.687/Math.min(1,c.aspect*1.64),1.72,3.47),near:c.near,blocked:(p,y,h)=>phy.blocked(p,y,h),lineClear:clearSight});
      if(!proof.valid&&(!previous||previous.valid))say('这里没有可用的自拍机位，请移步到开阔处。');
      if(proof.valid&&!previous&&proof.changed)say('已避开障碍，自动换到可见角度。')
    }
    rig.group.visible=proof.valid;
    if(proof.valid){
      rig.group.rotation.y=proof.theta;rig.group.position.set(st.x,st.y,st.z);
      c.position.fromArray(proof.p);to.fromArray(proof.look);c.lookAt(to)
    }else r.view(st,angle-Math.PI,0);
  }
  c.updateMatrixWorld();
  let msg=Math.round(c.fov)+'°   ·   '+canvas.width+' × '+canvas.height;
  if(mode==='air')msg='游戏航拍　'+camFree.y.toFixed(1)+' m　·　'+msg;
  if($('meter32').textContent!==msg)$('meter32').textContent=msg
 }
 function save(){
  if(!active||snap)return;
  if(mode==='self'&&!(restore?.rest?v9.selfRig?.group.visible:proof?.valid&&rig?.group.visible)){say('此处机位不足，试试移动到开阔处自拍。');return}
  const label=mode,t=Date.now(),w=canvas.width,h=canvas.height;
  snap=t;
  try{
   r.render();canvas.toBlob(blob=>{
    snap=null;if(!blob){say('照片未保存，请重试。');return}
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='湄园-'+({eyes:'随身',air:'航拍',self:'自拍'})[label]+'-'+t+'.png';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    lastSave={name:a.download,mode:label,w,h,size:blob.size};say('已生成 PNG · '+w+' × '+h+'，请在下载中查看。')
   },'image/png')
  }catch(err){snap=null;say('当前浏览器无法保存画面。')}
 }
 for(const b of buttons)b.onclick=()=>choose(b.dataset.shot);
 $('camera32').onclick=open;$('pausePhoto35').onclick=open;
 function reflectCursor35(){
   const b=$('camera32'),locked=!!document.pointerLockElement;
   b.textContent=ctrl.mobile()?'摄影':locked?'摄影 · P':'摄影';
   b.title=locked?'按 P 拍摄，或按 Esc 暂停后点击摄影':'打开摄影';
   b.setAttribute('aria-label',b.title);
 }
 document.addEventListener('pointerlockchange',reflectCursor35);reflectCursor35();
 $('resetShot32').onclick=()=>choose(mode);$('snap32').onclick=save;$('quit32').onclick=close;
 zoom.oninput=()=>setZoom(+zoom.value);
 addEventListener('keydown',e=>{
  if(!active){
   if(e.code==='KeyP'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!Object.values(ctrl.settingsValue().key).includes('KeyP')&&open()){
     e.preventDefault();e.stopImmediatePropagation()
   }
   return
  }
  if(e.code==='Tab'||(e.code==='Enter'&&panel.contains(e.target))||(e.target===zoom&&e.code.startsWith('Arrow')))return;
  e.stopImmediatePropagation();e.preventDefault();
  if(!e.repeat){
   if(e.code==='KeyP'||e.code==='Escape')close();
   else if(e.code==='Space')save();
   else if(/^Digit[123]$/.test(e.code))choose(['eyes','self','air'][+e.code.slice(-1)-1]);
   else directions.add(e.code)
  }
 },true);
 addEventListener('keyup',e=>{directions.delete(e.code)},true);
 addEventListener('blur',()=>{directions.clear();points.clear()});
 panel.addEventListener('wheel',e=>{e.preventDefault();setZoom(c.fov+Math.sign(e.deltaY)*3)},{passive:false});
 for(const f of panel.querySelectorAll('[data-dir]')){
  f.onpointerdown=e=>{e.preventDefault();f.setPointerCapture(e.pointerId);directions.add(f.dataset.dir)};
  f.onpointerup=f.onpointercancel=f.onlostpointercapture=()=>directions.delete(f.dataset.dir)
 }
 g.onpointerdown=e=>{g.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY])};
 g.onpointerup=g.onpointercancel=g.onlostpointercapture=e=>points.delete(e.pointerId);
 g.onpointermove=e=>{
  const a=points.get(e.pointerId);if(!a)return;
  if(points.size===1)tilt(e.clientX-a[0],e.clientY-a[1]);
  else{const b=Array.from(points.values()).find(t=>t!==a);if(b)setZoom(c.fov*(Math.hypot(a[0]-b[0],a[1]-b[1])+2)/(Math.hypot(e.clientX-b[0],e.clientY-b[1])+2))}
  points.set(e.pointerId,[e.clientX,e.clientY])
 };
 return {get active(){return active},get mode(){return mode},view,open,close,save,state:()=>({active,mode,profile:restore?.rest?'rest':'standing',saved:lastSave,proof:mode==="self"?(restore?.rest?v9.inspect().selfComposition:proof):null,frames,fov:c.fov,pose:c.position.toArray(),inView:!!(rig?.group.visible||v9.selfRig?.group.visible),hand:ctrl.mobile()})}
}
