import {wireExpand40} from '../../expand40.mjs';
import schoolMark from './brand.mjs';
// Menu and the first frame share a single view of the reconstructed lake.
// The menu shares the opening camera with frame zero of the actual scene.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const STYLE=new URL('./opening.css',import.meta.url).href;
const pref=(key,fallback)=>{try{const v=localStorage.getItem('campus.opening.'+key);return v===null?fallback:v==='1'}catch{return fallback}};
const save=(key,v)=>{try{localStorage.setItem('campus.opening.'+key,v?'1':'0')}catch{}};
function channel(keys,k,t){
 let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],h=b[0]-a[0],p=clamp((t-a[0])/h);
 const tangent=j=>{if(j===0||j===keys.length-1)return 0;const p=keys[j-1],q=keys[j],r=keys[j+1],d0=q[0]-p[0],d1=r[0]-q[0],a=(q[k]-p[k])/d0,b=(r[k]-q[k])/d1;if(a*b<=0)return 0;const w0=2*d1+d0,w1=d1+2*d0;return(w0+w1)/(w0/a+w1/b)};
 return (2*p**3-3*p*p+1)*a[k]+(p**3-2*p*p+p)*h*tangent(i)+(-2*p**3+3*p*p)*b[k]+(p**3-p*p)*h*tangent(i+1)
}
function markup(){return `<div class="mx-photo" aria-hidden="true"></div>
<div class="mx-vig" aria-hidden="true"></div>
<div class="mx-brand"><div><b>湄洲湾职业技术学院</b><small>HANJIANG CAMPUS　·　PUTIAN</small></div></div>
<nav class="mx-ruler" aria-label="漫游工具">
<button type="button" data-expand40="menu" aria-pressed="false" title="全屏"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5M8 21H3v-5"/></svg><span>全屏</span></button>
<button data-c="opt" aria-expanded="false" type="button"><svg viewBox="0 0 24 24"><path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/></svg>设置</button>
<button data-c="link" type="button"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 2.5-6 6.5-6s6.5 2 6.5 6m0-15.5a3.5 3.5 0 0 1 0 7m2 3c2.5.7 4 2 4 5.5"/></svg>联机</button>
<button type="button" data-c="info"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11.5v5m0-9v.1"/></svg>关于</button>
</nav>
<section class="mx-copy" aria-label="校园漫游">
<p class="mx-kicker"><i></i>福建 · 莆田<span></span>涵江校区</p>
<h1>湄园步行志</h1>
<div class="mx-actions">
<button class="mx-primary" type="button" data-c="go" disabled>开始漫游 <svg viewBox="0 0 24 24"><path d="M3 12h17m-6-6 6 6-6 6"/></svg></button>
<button class="mx-secondary" type="button" data-c="guide"><svg viewBox="0 0 24 24"><path d="M2.5 5 9 2.8 15 5l6.5-2.2V19L15 21.2 9 19l-6.5 2.2zM9 2.8V19m6-14v16.2"/></svg>校园导览</button>
</div>
<div class="mx-foot"><div class="mx-load" role="status" aria-live="polite"></div><span class="mx-picture"><svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/></svg>叠翠湖畔 · 三维场景</span></div></section>
<footer class="mx-icp44" style="position:absolute;left:12px;right:12px;bottom:max(10px,env(safe-area-inset-bottom,0px));z-index:3;text-align:center;color:#fffdf6;font:400 12px/1.5 system-ui,sans-serif;text-shadow:0 1px 4px #132b34"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:2px;pointer-events:auto;">闽ICP备2023017518号</a></footer>
<section class="mx-options" role="dialog" aria-label="游览设置" hidden>
<b>游览设置</b><label><input data-c="reduce" type="checkbox"> 减少镜头运动</label><p>开启后直接从南门开始步行。</p>
<button data-c="controls" type="button">操控与环境设置 <span>↗</span></button>
<button data-c="back" type="button">返回</button></section>
<dialog id="mx-info" aria-labelledby="mx-info-title"><button class="mx-x" data-c="close-info" aria-label="关闭关于">×</button><b id="mx-info-title">关于湄园步行志</b>
<p>漫游湄洲湾职业技术学院涵江校区。菜单和游览画面均来自本项目的三维场景。本项目为非官方游戏。楼内空间、门牌、景观尺寸和灯位为游戏设计，不能用于现场导航。</p>
<div class="mx-v7-refs"><a href="./review/" target="_blank" rel="noopener">模型图册 ↗</a><a href="./rooms64.html" target="_blank" rel="noopener">室内功能 ↗</a><a href="./atlas64.html" target="_blank" rel="noopener">建筑外观 ↗</a><a href="./review/scenes/" target="_blank" rel="noopener">场景图册 ↗</a><a href="./architecture.html" target="_blank" rel="noopener">重点建筑 ↗</a><a href="./exhibit.html" target="_blank" rel="noopener">主校门外观 ↗</a><a href="./secondary.html" target="_blank" rel="noopener">第二校门外观 ↗</a></div>
<small>键鼠用 WASD 行走，鼠标环视，Shift 快走。触屏用左侧摇杆行走，右侧拖动环视。联机入口会在进入校园后打开房间面板。</small></dialog>
<div class="mx-flight" hidden><div class="mx-caption"><strong>叠翠湖</strong><small>涵江校区</small></div><button class="mx-skip" type="button">跳过入场 <span aria-hidden="true">↵</span></button><span class="mx-phaseline"></span></div>
<button class="mx-resume" hidden type="button">点击启用鼠标环视</button>`}
export function createOpening({THREE,scene,camera,renderer,data,enterPose,onFinish,onSettings,onPhase,onGuide,onLink,mount=document.body,isTouch,ready=false,duration=6.2}={}){
 if(!scene||!camera||!renderer?.domElement||!data?.spawn)throw Error('场景初始化未完成');
 const canvas=renderer.domElement,doc=canvas.ownerDocument,poseDefault={x:data.spawn[0],y:1.64,z:data.spawn[1],yaw:0,pitch:0};
 const getEnd=()=>Object.assign({},poseDefault,typeof enterPose==='function'?enterPose():enterPose);
 const touch=()=>typeof isTouch==='function'?!!isTouch():isTouch!=null?!!isTouch:matchMedia('(pointer:coarse)').matches;
 if(!doc.querySelector('link[data-campus-opening]')){const style=doc.createElement('link');style.rel='stylesheet';style.href=STYLE;style.dataset.campusOpening='';doc.head.append(style)}
 const pane=doc.createElement('div');pane.className='mxi';pane.innerHTML=markup();mount.append(pane);wireExpand40(doc);
 const title=pane.querySelector('.mx-brand');
 if(schoolMark){
  const mark=new Image();mark.alt='湄洲湾职业技术学院';mark.width=2048;mark.height=373;
  mark.onload=()=>{title.replaceChildren(mark);title.classList.add('mx-private')};
  mark.src=schoolMark
 }
 const $=q=>pane.querySelector(q),control=k=>$('[data-c="'+k+'"]'),btn=control('go'),opt=control('opt'),card=$('.mx-options'),copy=$('.mx-copy'),reduce=control('reduce'),flight=$('.mx-flight'),cap=$('.mx-caption strong'),en=$('.mx-caption small'),bar=$('.mx-phaseline'),info=$('#mx-info');
 let state='menu',elapsed=0,phase=-1,keys=[],done=false,wasReady=ready,linkAfter=false,reduced=pref('reduce',matchMedia('(prefers-reduced-motion:reduce)').matches),pendingLock=false,disposed=false;
 const aborter=new AbortController(),listen=(el,n,fn)=>el.addEventListener(n,fn,{signal:aborter.signal});
 reduce.checked=reduced;const initialFov=camera.fov,initialFar=camera.far;
 function updateStatus(v,message){
  wasReady=!!v;for(const k of ['go','link','guide'])control(k).disabled=!v;
  $('.mx-load').textContent=message||(v?(touch()?'左侧摇杆行走　右侧拖动环视':'WASD 行走　·　鼠标环视'):'正在准备校园场景…')
 }
 function stateUI(s){
  state=s;pane.dataset.state=s;const menu=s==='menu';
  $('.mx-brand').hidden=!menu;$('.mx-ruler').hidden=!menu;$('.mx-icp44').hidden=!menu;copy.hidden=!menu;
  opt.setAttribute('aria-expanded','false');card.hidden=true;flight.hidden=s!=='flight';
  if(!menu&&info.open)info.close();
 }
 function lock(){
  if(touch()||doc.pointerLockElement===canvas||pendingLock||!canvas.requestPointerLock)return;
  try{pendingLock=true;const p=canvas.requestPointerLock();if(p?.then)p.then(()=>pendingLock=false,()=>pendingLock=false);else pendingLock=false}catch{pendingLock=false}
 }
 function setCam(x,y,z,yaw,pitch,fov){
  camera.position.set(x,y,z);camera.rotation.set(pitch,yaw,0,'YXZ');
  if(Math.abs(camera.fov-fov)>.0002){camera.fov=fov;camera.updateProjectionMatrix()}
 }
 function menuCam(){
  const aspect=camera.aspect,ratio=1240/717;
  const crop=Math.min(1,ratio/aspect);
  // Narrow displays keep the lake and reading room in frame.
  const narrow=Math.max(0,Math.min(1,(1.08-aspect)/.62)),off=.211*narrow;
  setCam(244.241595,43.65,192.515654,1.317-off,-.183-.022*narrow,360/Math.PI*Math.atan(Math.tan((79.7+5.6*narrow)*Math.PI/360)*crop));
 }
 function notice(i){
  if(phase===i)return;phase=i;
  const c=[['叠翠湖','涵江校区'],['教学区','校园中轴'],['南门广场','准备步行']][i];
  cap.textContent=c[0];en.textContent=c[1];onPhase?.(i,c[0])
 }
 function beginFlights(){
  const p=getEnd(),a=p.yaw;
  menuCam();keys=[[0,...camera.position.toArray(),camera.rotation.y,camera.rotation.x,camera.fov],
    [.13,...camera.position.toArray(),camera.rotation.y,camera.rotation.x,camera.fov],
    [.37,217,62,287,.87,-.238,62],
    [.61,147,52,393,.292,-.34,53],
    [.78,p.x+4,26,p.z+16,.066,-.388,56],
    [.933,p.x,p.y+3.7,p.z+2,a,p.pitch-.104,initialFov-1.4],
    [1,p.x,p.y,p.z,a,p.pitch,initialFov]];
  elapsed=0;phase=-1;stateUI('flight');notice(0);bar.style.transform='scaleX(0)'
 }
 function finish(reason='arrived'){
  if(done||disposed)return;
  done=true;const p=getEnd();camera.far=initialFar;camera.updateProjectionMatrix();setCam(p.x,p.y,p.z,p.yaw,p.pitch,initialFov);
  stateUI('walk');onFinish?.({...p,reason});pane.style.pointerEvents='none';
  if(linkAfter)requestAnimationFrame(()=>onLink?.());
 }
 function start(join=false){
  if(!wasReady||state!=='menu'||disposed||!card.hidden||info.open)return false;
  linkAfter=join===true;
  if(!linkAfter)lock();
  if(reduced){finish('reduced-motion');return true}beginFlights();return true
 }
 function skip(){if(!wasReady||state!=='flight')return false;finish('skip');return true}
 function update(dt){
  if(disposed||state==='walk')return false;
  if(state==='menu'){menuCam();return true}
  elapsed+=Number.isFinite(dt)?clamp(dt,0,.63):0;
  const t=clamp(elapsed/Math.max(1,duration));setCam(...[1,2,3,4,5,6].map(i=>channel(keys,i,t)));
  notice(t<.41?0:t<.74?1:2);bar.style.transform='scaleX('+t+')';if(t>=1)finish();return state!=='walk'
 }
 const closeCard=()=>{card.hidden=true;copy.hidden=false;opt.setAttribute('aria-expanded','false');opt.focus()};
 listen(btn,'click',()=>start());listen($('.mx-skip'),'click',skip);
 // Under pointer lock the canvas receives the click regardless of cursor location.
 listen(canvas,'click',ev=>{if(state==='flight'&&doc.pointerLockElement===canvas&&ev.button===0)skip()});
 listen(opt,'click',()=>{if(!card.hidden)return closeCard();copy.hidden=true;card.hidden=false;opt.setAttribute('aria-expanded','true');reduce.focus()});
 listen(control('back'),'click',closeCard);
 listen(reduce,'change',()=>{reduced=reduce.checked;save('reduce',reduced)});
 listen(control('controls'),'click',()=>{closeCard();onSettings?.()});
 listen(control('link'),'click',()=>{if(!card.hidden)closeCard();start(true)});
 listen(control('guide'),'click',()=>{if(wasReady)onGuide?.()});
 listen(control('info'),'click',()=>{if(!card.hidden)closeCard();info.showModal()});
 listen(control('close-info'),'click',()=>info.close());
 listen(info,'click',e=>{if(e.target===info){const b=info.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)info.close()}});
 listen(doc,'keydown',ev=>{
  if(state==='flight'&&['Enter','Space','KeyK'].includes(ev.code)){ev.preventDefault();ev.stopPropagation();skip()}
  else if(state==='menu'&&!card.hidden&&ev.code==='Escape'){ev.preventDefault();closeCard()}
 });
 function dispose(){if(disposed)return;disposed=true;aborter.abort();pane.remove();camera.far=initialFar;camera.updateProjectionMatrix()}
 stateUI('menu');updateStatus(ready);camera.far=Math.max(initialFar,1350);camera.updateProjectionMatrix();menuCam();
 return {start,skip,update,dispose,setReady:updateStatus,get stage(){return state},get ownsCamera(){return !disposed&&state!=='walk'},get ready(){return wasReady},get snapshot(){return {stage:state,phase,progress:clamp(elapsed/duration),locked:doc.pointerLockElement===canvas,reduced,linkAfter}}}
}
