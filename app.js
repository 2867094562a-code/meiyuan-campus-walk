import {applyTerraceAO45} from './terraceAO45.mjs';
import {addRelief45} from './relief45.mjs';
import {below45} from './libraryBase45.mjs';
import {return39} from './verge39.mjs';
import {createPhoto32} from './photo32.mjs';
import {createBudget32} from './quality32.mjs';
import {createIceGame} from './iceGame31.mjs';
import {outerDistance}from './distant.mjs';
import {prepareScreen}from './detail-level.js';
import {solarFilm}from './solar.mjs';
import {prepareAO,applyAO} from './visibility.mjs';
import {prepareReturns} from './shell.mjs';
import {campusLights} from './lighting.js';
import {prepareGameGlass} from './v9/glass/policy.mjs';
import {createExerciseCourt} from './v9/outdoor-exercise/court.mjs';
import {createV9Bridge} from './v9/bridge.mjs';
import {createParcelService,loadParcelLocation} from './v9/parcel/service.mjs';
import {createAllIndoors} from './v8/groups/campus.mjs';
import {floorIndexAt} from './v8/groups/floor-engine.mjs';
import {createCampusPublicInteriors,isPublicId} from './v8/roam/index.mjs';
import {registerSamples} from './v7/index.js';
import {createEducation} from './modules/education/index.mjs';
import {prepareGrade} from './grade22.mjs';
import {applyCampusLandscape} from './modules/landscape/index.js';
import {applyCampusMaterials} from './modules/materials/material-v4.js';
import {createGuide} from './modules/route/guide.js';
import {createOpening} from './modules/opening/index.js';import {createAtmosphere} from './modules/atmosphere/index.js';
import {setup} from './render.js';import {furnish,createPhysics,audit,inside,inParts,newMotor,stepMotor} from './physics.mjs';
import {createControls} from './controls.mjs';
const $=s=>document.getElementById(s);let ctrl,opening,sky,photo;
const progress=(v,label)=>{$('boot-step').textContent=label;$('boot-pct').textContent=v+' / 8';$('boot-progress').value=v;performance.mark('boot-step37-'+v)};
const allowPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve()));
try{const resp=await fetch('./data/scene.json',{cache:'no-store'});if(!resp.ok)throw Error('找不到场景数据');const S=await resp.json();progress(1,"正在读取地形");const ground=await fetch('./data/render-ground.json');if(!ground.ok)throw Error('地面数据未载入');S.renderGround=await ground.json();
const finishes=await fetch('./data/v10-details.json');
if(!finishes.ok)throw Error('铺装平面载入失败');
S.surfaceInk=await finishes.json();if(S.layout.length!==64)throw Error('场景版本不符');progress(2,'正在准备建筑外观');
await Promise.all([prepareGrade(S),registerSamples(),prepareGameGlass(),prepareReturns(),prepareAO(),prepareScreen()]);for(const h of S.layout)h.furn=[];progress(3,'正在构建校园');await allowPaint();
S.grade22.gardenSheet45=S.grade22.sheet;
const basePhysics=createPhysics(S),r=setup($('world'),S),st=newMotor({x:S.spawn[0],z:S.spawn[1],y:0});let yaw=0,pitch=0,playing=false,started=false,mapping=false,target=null;
progress(4,'正在准备室内与通行');let network=null,networkLoad=null,chatTyping37=false;
const allowV9=()=>playing&&!photo?.active&&!mapping&&!opening?.ownsCamera&&!ctrl?.settings?.();
const parcel=createParcelService({T:r.THREE,scene:r.scene,S,mark:await loadParcelLocation(),base:basePhysics,st,canInteract:allowV9});
const priorX03=r.scene.getObjectByName('V7/X03');if(priorX03)priorX03.removeFromParent();
outerDistance(r.THREE,r.scene);
const exercise=createExerciseCourt({T:r.THREE,S,scene:r.scene}),sitePhysics=exercise.wrapPhysics(parcel.phy);
applyAO(r.THREE,r.scene,exercise.group,'exercise');
exercise.legacyCanopyDetached=!!priorX03&&!priorX03.parent;
const publicCore=createCampusPublicInteriors({T:r.THREE,S,scene:r.scene,base:sitePhysics,st,canInteract:allowV9,getYaw:()=>yaw,setYaw:a=>{yaw=a;pitch=0},managed:true});
const indoors=createAllIndoors({T:r.THREE,S,scene:r.scene,renderer:r.renderer,base:sitePhysics,st,canInteract:allowV9,setYaw:a=>{yaw=a;pitch=0},pub:publicCore,managed:true});
const v9=createV9Bridge({T:r.THREE,S,scene:r.scene,base:sitePhysics,indoors,st,network:()=>network,parcel,exercise,canInteract:allowV9,getYaw:()=>yaw,setYaw:a=>{yaw=a},onPlaceChange:()=>{if(started)refreshHUD(performance.now(),true)}}),phy=v9.phy;
progress(5,'正在载入校园导览');
const routeData=await (await fetch('./modules/route/data.json')).json();
Object.defineProperty(S,'gardenRoute45',{value:routeData.segments,configurable:true});
const guide=createGuide({THREE:r.THREE,scene:r.scene,data:routeData,grade:S.grade22,mount:$('topActions'),info:document.body});
progress(6,'正在载入材质与景观');const cd=()=>ctrl?.reset();
window.addEventListener('campus-chat-active',e=>{chatTyping37=!!e.detail;ctrl?.reset()});
const talkEnabled37=()=>started&&!mapping&&!photo?.active&&!opening?.ownsCamera&&!ctrl.settings()&&!Object.values(ctrl.settingsValue().key).includes('KeyT');
const wireActions={'滑铲':'slide','跳跃':'jump','下蹲':'crouch','奔跑':'run','步行':'walk','站立':'idle'};
const wireState=()=>{const q=v9.rest.state(),fixed=q.phase==='rest';
 return {x:st.x,y:st.y,z:st.z,yaw:fixed&&Number.isFinite(q.yaw)?q.yaw:yaw,action:playing?(wireActions[st.action]||'idle'):'idle',restPhase:q.phase,restStage:q.motionStage||null,restBlend:Math.round(Math.min(1,Math.max(0,q.recline||0))*1000)/1000,restMode:q.mode||null,restKey:q.key||null,restWaiting:!!q.waiting,sideStep:!!st.v9SideStep};};
async function openRoom(){
 if(!started||mapping||opening?.ownsCamera)return;
 pause();const btn=$('p2pButton');
 try{
   if(!networkLoad)networkLoad=import('./v9/network/index.mjs').then(({createMultiplayer})=>network=createMultiplayer({THREE:r.THREE,scene:r.scene,localState:wireState,ui:'external',canTalk:talkEnabled37})).catch(e=>{networkLoad=null;throw e});
   btn.disabled=true;const nw=await networkLoad;nw.open();
 }catch(e){$('status').textContent='联机模块未载入，可继续单人漫游';console.warn('Campus multiplayer unavailable',e)}
 finally{btn.disabled=false}
}
$('p2pButton').onclick=openRoom;
window.addEventListener('pagehide',()=>{network?.dispose();v9.dispose()},{once:true});

function ui(v){playing=v;winter.show();document.body.classList.toggle('play',v);$('intro').hidden=v||mapping||!!opening?.ownsCamera;$('hud').hidden=!started||mapping;$('topActions').hidden=!started||mapping;$('dot').hidden=!v;$('mode').textContent=v?'步行中':'已暂停';if(!v){cd();st.runTime=0;st.slideLeft=0}}
function play(){if(opening?.ownsCamera)return;mapping=false;$('map').hidden=true;started=true;ui(true);if(!ctrl.mobile()&&!document.pointerLockElement&&r.canvas.requestPointerLock){try{const lock=r.canvas.requestPointerLock();if(lock?.catch)lock.catch(()=>{$('status').textContent='点击画面锁定鼠标；亦可按住左键拖动环视';})}catch{}}$('enter').textContent='继续步行　↗';r.view(st,yaw,pitch)}
function pause(){if(photo?.active)return;if(document.pointerLockElement)document.exitPointerLock();ui(false)}
$('enter').onclick=play;$('pauseButton').onclick=pause;r.canvas.addEventListener('click',()=>{if(playing&&!ctrl.mobile()&&!document.pointerLockElement)play()});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing&&!chatTyping37&&!photo?.active&&!mapping&&!ctrl.mobile()&&!ctrl.settings())pause()});
const adjust=(a,b)=>{yaw-=a*.0026;pitch=Math.max(-1.22,Math.min(1.22,pitch-b*.00245))};
ctrl=createControls({isPlaying:()=>playing&&!chatTyping37&&!photo?.active,pause:()=>{if(mapping){closeMap();return}pause()},play,toggleMap:()=>{if(started){mapping?closeMap():openMap()}},onMode:()=>{if(document.pointerLockElement&&ctrl.mobile())document.exitPointerLock()},onAdjust:adjust});
sky=createAtmosphere({THREE:r.THREE,scene:r.scene,camera:r.cam,renderer:r.renderer,data:S});
const updateLights=campusLights(r.THREE,r.scene,r.cam,S);
const winter=createIceGame({S,r,st,phy,v9,indoors,playing:()=>playing,yaw:()=>[yaw,pitch],setLook:(x,y)=>{yaw=x;pitch=y}});
const env={time:'auto',weather:'clear',season:'summer',paused:false,hour:6};
try{
 const v=JSON.parse(localStorage.getItem('mzu.environment.v22')||'{}');
 if(['day','night','auto'].includes(v.time))env.time=v.time;
 if(['rain','clear','snow','blizzard'].includes(v.weather))env.weather=v.weather;
 if(['spring','summer','autumn','winter'].includes(v.season))env.season=v.season;
 env.paused=env.time==='auto'&&v.paused===true;
 if(Number.isFinite(v.hour)&&v.hour>=0&&v.hour<24)env.hour=v.hour
}catch{}
const clockBtn=$('holdCycle43');
function saveClock43(){
 if(started&&env.time==='auto')env.hour=sky.getState().hour;
 try{localStorage.setItem('mzu.environment.v22',JSON.stringify(env))}catch{}
}
function clockUI43(){
 clockBtn.disabled=env.time!=='auto';
 clockBtn.setAttribute('aria-pressed',String(env.paused));
 clockBtn.textContent=clockBtn.disabled?'已固定时段':env.paused?'恢复昼夜循环':'暂停昼夜循环';
 const m=Math.floor(env.hour*60);
 $('cycleLabel43').textContent=clockBtn.disabled?'选择自动昼夜即可恢复循环':env.paused?'已停在 '+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'):'白天 10 分钟 · 夜晚 10 分钟'
}
// The title-screen sky follows the campus wall clock (China Standard Time, UTC+8).
// Game preferences and elapsed time stay separate from the preview.
let menuMinute44=-1;
function campusMenuClock44(now=Date.now()){
 const minute=Math.floor(now/60000);
 if(minute===menuMinute44)return false;
 menuMinute44=minute;
 const h=((now+28800000)%86400000+86400000)%86400000/3600000;
 sky.setTime(h,true);return true
}
function gameClock44(){sky.setTime(env.time,true);if(env.time==='auto')sky.setCyclePaused(env.paused,env.hour)}
sky.setWeather(env.weather);campusMenuClock44();
$('skyTime').value=env.time;$('skyWeather').value=env.weather;clockUI43();
$('skyTime').onchange=e=>{
 env.time=e.target.value;env.paused=false;
 if(started){sky.setTime(env.time);if(env.time==='auto')sky.setCyclePaused(false)}
 saveClock43();clockUI43()
};
$('skyWeather').onchange=e=>{env.weather=e.target.value;sky.setWeather(env.weather);saveClock43()};
$('vegSeason').value=env.season;
$('vegSeason').onchange=e=>{env.season=e.target.value;r.scene.userData.campusLandscape?.setSeason(env.season);saveClock43()};
clockBtn.onclick=()=>{
 if(env.time!=='auto')return;
 env.paused=!env.paused;if(started)sky.setCyclePaused(env.paused);
 saveClock43();clockUI43();refreshMenu=true
};
window.addEventListener('pagehide',saveClock43);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveClock43()});

let finishMaterial=null,finishError=null;
const materialReady=applyCampusMaterials({THREE:r.THREE,scene:r.scene,camera:r.cam,renderer:r.renderer,data:S,quality:ctrl.mobile()?'mobile':'desktop'}).then(v=>(finishMaterial=v)).catch(e=>{finishError=String(e);console.error('校园材质加载失败',e);return null});
const landscapeReady=materialReady.then(()=>applyCampusLandscape({THREE:r.THREE,scene:r.scene,camera:r.cam,renderer:r.renderer,data:S,environment:env,quality:ctrl.mobile()?"mobile":"desktop"}));
const edu=createEducation({THREE:r.THREE,scene:r.scene,data:S,renderer:r.renderer,preserveExistingLandmarkExterior:true});
const eduReady=edu.ready;document.body.classList.add('atlasOpening');
function landing38(){
 const mark=S.front23;if(!mark||started)return;
 const aspect=Math.max(.421,r.cam.aspect||innerWidth/innerHeight);
 // Keep the same 66° vertical lens. Find the nearest unobstructed standing
 // point on the plaza fitting both ends of the wall, including its raised rim.
 const need=.65+(mark.signWidth*.5+.04)/(.89*Math.tan(33*Math.PI/180)*aspect);
 const depth=aspect>=1.54?S.spawn[1]-mark.z:Math.min(43.5,Math.max(S.spawn[1]-mark.z,need));
 const z=mark.z+depth;
 if(!basePhysics.blocked([mark.x,z],0,1.72)){st.x=mark.x;st.z=z}
}
opening=createOpening({THREE:r.THREE,scene:r.scene,camera:r.cam,renderer:r.renderer,data:S,enterPose:()=>{landing38();return {x:st.x,y:st.y+st.eyeHeight,z:st.z,yaw,pitch}},ready:false,onGuide:openMap,onLink:openRoom,isTouch:()=>ctrl.mobile(),onSettings:()=>ctrl.open(),night:()=>sky.getState().night,onFinish:p=>{yaw=p.yaw;pitch=p.pitch;document.body.classList.remove('atlasOpening');started=true;gameClock44();mapping=false;ui(true);$('enter').textContent='继续步行　↗';r.view(st,yaw,pitch)}});
$('intro').hidden=true;$('status').textContent='V45 · 实景复核';
document.addEventListener('mousemove',e=>{if(!photo?.active&&!chatTyping37&&playing&&!ctrl.mobile()&&(document.pointerLockElement||e.buttons===1))ctrl.mouseLook(e.movementX,e.movementY)});
const canvas=$('mc'),ctx=canvas.getContext('2d');let rings=[...S.layout.map(h=>h.ring),...S.land.flatMap(f=>f.parts.map(q=>q.o))],all=rings.flat(),xb=Math.min(...all.map(x=>x[0])),xt=Math.max(...all.map(x=>x[0])),zb=Math.min(...all.map(x=>x[1])),zt=Math.max(...all.map(x=>x[1]));const sc=Math.min((canvas.width-36)/(xt-xb),(canvas.height-36)/(zt-zb)),mp=p=>[18+(p[0]-xb)*sc,18+(p[1]-zb)*sc],line=q=>{q.forEach((v,k)=>{const [x,y]=mp(v);k?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath()};
const guideEntry45=h=>h.id==="W02"?indoors.cells.get(h.id).items[0].placement.entry:h.door.p;
function map(){ctx.clearRect(0,0,canvas.width,canvas.height);for(const g of S.land){ctx.fillStyle=({lake:'#7cafbb',track:'#c38f79',courts:'#a5b7a5',entrepreneur_zone:'#d58642',vehicle_road:'#8d9a94',pedestrian_plaza:'#d9c79e'})[g.kind]||'#bdc9b6';for(const p of g.parts){ctx.beginPath();line(p.o);p.h.forEach(line);ctx.fill('evenodd')}}
for(const zone of S.zones||[]){ctx.save();ctx.strokeStyle='#a75d31';ctx.lineWidth=2;ctx.setLineDash([5,4]);for(const pp of zone.parts){ctx.beginPath();line(pp.o);pp.h?.forEach(line);ctx.stroke()}ctx.restore()}for(const h of S.layout){ctx.beginPath();ctx.fillStyle=target===h?'#ba703e':h.v9OutdoorOpenSky?'#a8b997':'#7d8b86';line(h.ring);ctx.fill()}for(const g of S.gates||[]){if(!g.c)continue;const [gx,gy]=mp(g.c);ctx.fillStyle='#164f43';ctx.fillRect(gx-3,gy-3,6,6);ctx.font='bold 11px sans-serif';ctx.fillText(g.n||g.id,gx+6,gy-5)}if(target?.id==="W02"){const [u,v]=mp(guideEntry45(target));ctx.save();ctx.beginPath();ctx.arc(u,v,4,0,Math.PI*2);ctx.fillStyle="#144739";ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.6;ctx.stroke();ctx.restore()}let [x,y]=mp([st.x,st.z]);ctx.save();ctx.translate(x,y);ctx.rotate(-yaw);ctx.beginPath();ctx.fillStyle='#1c5144';ctx.moveTo(0,-9);ctx.lineTo(-6,7);ctx.lineTo(0,4);ctx.lineTo(6,7);ctx.closePath();ctx.fill();ctx.restore();ctx.font='bold 14px sans-serif';ctx.fillText('N ↑',canvas.width-45,22);}
for(const h of S.layout){let opt=document.createElement('option');opt.value=h.id;opt.textContent=h.id+' · '+h.n;$('dest').append(opt)} $('dest').onchange=e=>{target=S.layout.find(h=>h.id===e.target.value);map()};
function openMap(){mapping=true;if(document.pointerLockElement)document.exitPointerLock();ui(false);$('map').hidden=false;map();if(!started){document.querySelector('.mxi').inert=true;$('closeMap').focus()}}
function closeMap(){mapping=false;$('map').hidden=true;if(!started){const panel=document.querySelector('.mxi');panel.inert=false;panel.querySelector('[data-c=guide]').focus();return}if(ctrl.mobile()){play()}else{ui(false);$('enter').focus()}}
document.addEventListener('keydown',e=>{if(!started&&mapping&&(e.code==='Escape'||e.code==='KeyM')){e.preventDefault();closeMap()}});
$('mapButton').onclick=openMap;$('closeMap').onclick=closeMap;
let old=0,elapsed=0,refresh=0,frameCount=0,lastSpecial='';
function refreshHUD(t,force=false){const sp=below45([st.x,st.z],st.y)?{key:'L01-B1',title:'图文信息中心 · 负一层',line:'东侧低广场出入口 · 室内布局示意'}:v9.spot(),key=sp?.key||'';if(!force&&key===lastSpecial&&t-refresh<=320)return;lastSpecial=key;refresh=t;if(sp){const vn=indoors.dormTour.getActive()?.features?.gameNumber;$('loc').textContent=sp.title+(vn?' · 游戏 '+vn:'');$('near').textContent=sp.line;return}const h=phy.locate([st.x,st.z]),land=h?null:S.land.find(f=>inParts([st.x,st.z],f.parts));$('loc').textContent=indoors.dormTour.getActive()?(indoors.dormTour.getActive().name+' · 虚构体验空间'):h?h.id+' · '+h.n:land?land.name:'校园 · 室外';$('near').textContent= target?('步行指引：'+target.id+(target.id==='W02'?' 中央开口':'')+'　直线 '+Math.round(Math.hypot(guideEntry45(target)[0]-st.x,guideEntry45(target)[1]-st.z))+' m'):(h?'公共空间示意 · 第 '+(floorIndexAt(h,st.y)+1)+' 层':'薄绿色门楣标识可步行通过的入口');}
const budget=createBudget32({r,indoors,ctrl,v9});
photo=createPhoto32({r,S,st,phy,ctrl,v9,indoors,canOpen:()=>started&&!chatTyping37&&!mapping&&!opening.ownsCamera&&!ctrl.settings(),isPlaying:()=>playing,look:()=>[yaw,pitch],onLeave:(wasPlaying)=>{if(wasPlaying)play();else ui(false);old=0}});
function sceneBudget(ms){if(playing&&!photo.active)budget.sample(ms)}
function frame(t){
 if(opening.stage==='menu'){
  old=t;const menuTick=!window.__campusQA&&campusMenuClock44();
  if(refreshMenu||menuTick){refreshMenu=false;opening.update(0);sky.update(0,elapsed,st);updateLights(sky.getState(),elapsed);r.render()}
  requestAnimationFrame(frame);return
 }
 if(old)sceneBudget(t-old);const shotDt=old?(t-old)/1000:0;const realDt=old?Math.min(.2,Math.max(0,(t-old)/1000)):0;let dt=Math.min(.05,realDt);old=t;elapsed+=realDt;if(opening.ownsCamera){opening.update(shotDt);}
if(photo.active){
  guide.setVisible(false);network?.tick(realDt);photo.view(realDt);
  sky.update(realDt,elapsed,st);indoors.renderIndoor(r.cam,true,photo.mode==='air');
  v9.draw(r.cam,photo.mode==='self'&&v9.rest.state().phase==='rest');
  budget.step(realDt,photo.mode==='air');updateLights(sky.getState(),elapsed);r.render();frameCount++;requestAnimationFrame(frame);return
}
if(playing){let input=chatTyping37||st.back39?{fw:0,side:0,run:false,jump:false,slide:false,crouch:false}:ctrl.read(),fw=input.fw,side=input.side;v9.step(st,{x:-Math.sin(yaw)*fw+Math.cos(yaw)*side,z:-Math.cos(yaw)*fw-Math.sin(yaw)*side,run:input.run,jump:input.jump,crouch:input.crouch},dt,(p,s,c,t)=>winter.motor(p,s,c,t,stepMotor));$('mode').textContent=return39(S,st,dt)?'漫游边缘 · 返回步道':st.action;r.view(st,yaw,pitch)}
if(started)refreshHUD(t);
guide.setVisible(started&&!mapping&&!opening.ownsCamera);if(playing)guide.update(st);network?.tick(realDt);sky.update(realDt,elapsed,st);indoors.renderIndoor(r.cam,playing);v9.draw(r.cam,playing);budget.step(realDt,opening.ownsCamera);updateLights(sky.getState(),elapsed);r.render();frameCount++;requestAnimationFrame(frame)}
let refreshMenu=false;
addEventListener('resize',()=>{refreshMenu=true});
for(const key of ['skyTime','skyWeather','vegSeason','quality32','range32'])$(key).addEventListener('change',()=>{refreshMenu=true});
await Promise.all([eduReady,landscapeReady]);if(finishError)throw Error(finishError);await addRelief45(r.THREE,S,r.scene,r.renderer,ctrl.mobile());await applyTerraceAO45(r.THREE,r.scene);S.grade22.placeStatic();await Promise.all([solarFilm(r.THREE,r.scene,S),sky.prepareMirror()]);
progress(7,'正在绘制首帧');await allowPaint();
opening.update(0);guide.setVisible(false);campusMenuClock44();sky.update(.016,0,st);
indoors.renderIndoor(r.cam,false);v9.draw(r.cam,false);updateLights(sky.getState(),0);r.render();
progress(8,'准备就绪');await allowPaint();$('enter').disabled=false;
opening.setReady(true);if(window.campusIntro37)window.campusIntro37.finish();else $('mx-loading')?.remove();
requestAnimationFrame(frame);if(new URLSearchParams(location.search).has('qa')){window.__campusQA={photo,budget,winter,S,st,phy,basePhysics,indoors,v9,parcel,exercise,qaPose:(x,y,z,a)=>{if(![x,y,z].every(Number.isFinite))return {ok:false,reason:'invalid-pose'};
 const vr=indoors.dormTour.getActive();if(vr&&!indoors.dormTour.at([x,z],y)){if(v9.rest.state().phase!=='idle'||indoors.lift.ownsMovement())return {ok:false,reason:'finish-current-interaction'};const left=indoors.dormTour.leave(st);if(!left.ok)return left}
 st.x=x;st.y=y;st.z=z;if(Number.isFinite(a))yaw=a;pitch=0;v9.syncRoom();if(started)refreshHUD(performance.now(),true);r.view(st,yaw,pitch);indoors.renderIndoor(r.cam,playing);r.render();return {ok:true,spot:v9.spot()}},r,opening,sky,relight:updateLights,eduReady,landscapeReady,getEducation:()=>edu,materialReady,getMaterial:()=>finishMaterial,getMaterialError:()=>finishError,getGuide:()=>guide,getNetwork:()=>network,getState:()=>({playing,touch:ctrl.mobile(),yaw,x:st.x,z:st.z,y:st.y,siteY:S.grade22.relative(st.x,st.z)+st.y,frameCount,input:ctrl.read(),action:st.action,runTime:st.runTime,eyeHeight:st.eyeHeight,slideLeft:st.slideLeft,settings:ctrl.settingsValue()}),audit:()=>audit(S,phy)}}
}catch(e){console.error(e);if($('boot-step')){window.campusIntro37?.failed();$('boot-step').textContent='加载中断，请重新载入';$('boot-step').title=e.message;$('boot-reload').hidden=false;$('boot-reload').onclick=()=>location.reload()}$('status').textContent='未能启动：'+e.message;$('enter').textContent='请通过本地启动器打开';}
