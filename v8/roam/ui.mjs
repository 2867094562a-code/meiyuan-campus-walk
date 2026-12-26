// Local public-interior overlay; no scene, navigation, physical controls or global bindings are modified.
const TYPES = [
  [/library|L01|图文|图书|阅览/i, '公共阅览区', '实拍参照'],
  [/hall|L02|学术礼堂|报告厅|观演/i, '公共观演区', '实拍参照'],
  [/gym|W01|体育馆|运动馆/i, '篮球主场', '局部实拍'],
  [/canteen|N13|C01|食堂|餐厅/i, '公共用餐区', '类型参照'],
];
const text = v => typeof v === 'string' ? v.trim() : '';
const short = (v, n = 48) => text(v).slice(0, n);
const rules = `
.v8-room-line{display:block;border-top:1px solid #37674c38;margin-top:6px;padding-top:5px;color:#38574d;font-size:11px;line-height:1.45;overflow-wrap:anywhere;pointer-events:none}
.v8-room-line b{font-weight:650}
.v8-room-line small{font-size:inherit;color:#4f695f}
.v8-room-free{position:fixed;z-index:4;top:22%;left:14px;max-width:min(68vw,295px);background:#f3f5e8e8;border:1px solid #839e8960;border-radius:8px;padding:6px 9px}
.v8-int-act{position:fixed;z-index:6;left:50%;bottom:max(55px,9.5vh);transform:translateX(-50%);min-height:36px;max-width:min(48vw,240px);display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid #c6d7c4bd;border-radius:999px;background:#183b34eb;color:#fffef0;box-shadow:0 2px 8px #12322532;padding:6px 13px;font:600 13px/1.35 "Microsoft YaHei",system-ui,sans-serif;white-space:normal;touch-action:none;-webkit-user-select:none;user-select:none;pointer-events:auto;-webkit-tap-highlight-color:transparent}
.v8-int-act kbd{display:inline-grid;place-content:center;min-width:21px;height:21px;padding:0 4px;border-radius:4px;color:#1c3b32;background:#edf1df;font:700 12px/1 system-ui}
body.touch .v8-int-act{bottom:auto;transform:none;min-width:72px;min-height:44px;max-width:min(44vw,175px);font-size:14px}
body.touch .v8-int-act kbd{display:none}
.v8-int-act:focus-visible{outline:3px solid #ffd795;outline-offset:2px}
.v8-int-act:active{background:#305d4d}
.v8-int-act[hidden],.v8-room-line[hidden],body.editingControls .v8-int-act,body.editingControls .v8-room-line,body.atlasOpening .v8-int-act,body.atlasOpening .v8-room-line{display:none!important}
@media(max-width:570px){.v8-room-line{font-size:10px;max-width:58vw}}
`;
function describe(room, stage) {
  if(!room) return null;
  const obj = typeof room === 'object' ? room : {};
  const name = short(typeof room === 'string' ? room : obj.name || obj.title || obj.id);
  const s = [obj.kind, obj.id, name].filter(Boolean).join(' ');
  const def = TYPES.find(t => t[0].test(s));
  const raw = short(obj.grade || obj.evidence);
  // Never upgrade an unknown room to a measured or photographic reconstruction.
  let grade = /类型|组团|同类|同型/.test(raw) ? '类型参照' : /非实拍|无实拍|估|游戏|示意/.test(raw) ? '场景示意' : /实拍|照片/.test(raw) ? '实拍参照' : (def?.[2] || '场景示意');
  if(def?.[1] === '公共用餐区') grade='类型参照';
  if(obj.id==='W01'||obj.kind==='gym')return {part:'体育馆 · 篮球主场',grade:'局部实拍参照',note:'一楼另有乒乓球室。羽毛球馆楼层待核。'};
  const part = short(obj.area || obj.function || obj.purpose,22) || def?.[1] || name || '公共室内';
  const note = typeof stage === 'string' && stage.trim() && !/^[a-z0-9_.-]+$/i.test(stage) ? short(stage,14) : '';
  return {part, grade, note};
}
function actionOf(near, seated) {
  if(seated) return '起身';
  if(!near) return '';
  if(typeof near === 'string') return short(near,40);
  if(typeof near === 'object') return short(near.label || near.text || near.prompt || near.actionLabel,40) || '坐下';
  return '坐下';
}
function freeKey(){
  let k;
  try{k=JSON.parse(localStorage.getItem('mzu.controls.v2')||'{}')?.key}catch{}
  const used=new Set(Object.values(k||{}));
  return ['KeyE','KeyF','KeyG','KeyV','KeyB','KeyN','KeyT','KeyH','KeyJ','KeyK','KeyL'].find(c=>!used.has(c)) || 'KeyE';
}
export function createInteriorUI({onInteract}={}) {
  const doc=document, win=window, body=doc.body;
  if(!body) throw new Error('室内交互需在页面就绪后创建');
  const hud=doc.getElementById('hud'), style=doc.createElement('style');
  style.textContent=rules; doc.head.append(style);
  const line=doc.createElement('div'), part=doc.createElement('b'), info=doc.createElement('small');
  line.id='v8-interior-room';line.className='v8-room-line'+(hud?'':' v8-room-free');line.hidden=true;
  line.setAttribute('role','status');line.setAttribute('aria-live','polite');line.append(part,info);(hud||body).append(line);
  const btn=doc.createElement('button'), cap=doc.createElement('kbd'), label=doc.createElement('span');
  btn.type='button';btn.id='v8-interior-action';btn.className='v8-int-act';btn.hidden=true;cap.setAttribute('aria-hidden','true');btn.append(cap,label);body.append(btn);
  const listeners=[],listen=(t,type,fn,opts)=>{t.addEventListener(type,fn,opts);listeners.push(()=>t.removeEventListener(type,fn,opts));};
  let current={playing:false,room:null,near:null,seat:false,stage:null}, disposed=false, available=false, key='KeyE', touch=false, signature='',lastFire=-1e6,press=null,late=null,layoutID=0;
  const obstructed=()=>body.classList.contains('editingControls') || body.classList.contains('atlasOpening') || ['ctrlSettings','map'].some(id=>{const e=doc.getElementById(id);return e&&!e.hidden;}) || !!doc.querySelector('dialog[open]');
  const can=()=>!disposed&&current.playing&&current.room&&available&&!btn.hidden&&!doc.hidden&&!obstructed();
  const interactiveElement=el=>!!el?.closest?.('textarea,input,select,[contenteditable="true"],[role="textbox"],dialog[open]');
  const stop=e=>{if(e.cancelable)e.preventDefault();e.stopPropagation();};
  const fire=()=>{const now=performance.now();if(!can()||now-lastFire<270)return false;lastFire=now;onInteract?.();return true;};
  const rect=(x,y,w,h)=>({left:x,top:y,right:x+w,bottom:y+h});
  const hits=(a,b,g=6)=>a.left<b.right+g&&a.right>b.left-g&&a.top<b.bottom+g&&a.bottom>b.top-g;
  function place(){
    layoutID=0;if(disposed||!available||!touch)return;
    // DOM measures actual post-customisation positions. The lookpad stays active anywhere outside this one pill.
    btn.hidden=false;
    const b=btn.getBoundingClientRect(), vw=win.innerWidth, vh=win.innerHeight;
    if(!b.width||!b.height)return;
    const obstacles=['#stick','#act-run','#act-jump','#act-crouch','#topActions','#status','#hud','.public-route-panel','body>header'];
    const boxes=obstacles.flatMap(s=>Array.from(doc.querySelectorAll(s))).filter(el=>!el.hidden&&el.getClientRects().length).map(el=>el.getBoundingClientRect()).filter(b=>b.width&&b.height);
    const margin=10,w=b.width,h=b.height,fit=(cx,cy)=>{
      const x=Math.max(margin,Math.min(vw-margin-w,cx-w/2)),y=Math.max(margin,Math.min(vh-margin-h,cy-h/2)),r=rect(x,y,w,h);
      if(x+w>vw-margin+1||y+h>vh-margin+1||boxes.some(q=>hits(r,q)))return false;
      btn.style.left=Math.round(x)+'px';btn.style.top=Math.round(y)+'px';return true;
    };
    // Prefer low centre, away from the aiming reticle, tour HUD and default joystick/action clusters.
    for(const cy of [.87,.77,.70,.62,.40,.35,.26,.19])for(const cx of [.50,.48,.54,.38,.63,.30,.72])if(fit(vw*cx,vh*cy))return;
    for(let y=vh-margin-h/2;y>=margin+h/2;y-=12)for(let x=margin+w/2;x<=vw-margin-w/2;x+=12)if(fit(x,y))return;
    btn.hidden=true; // All free pixels occupied by user-resized controls; never steal a control hitbox.
  }
  const requestPlace=()=>{if(!layoutID&&touch&&available)layoutID=win.requestAnimationFrame(place);};
  function update(state={}){
    if(disposed)return;
    const prevPlaying=current.playing;current=state;
    const nextTouch=body.classList.contains('touch'), on=!!(state.playing&&state.room);
    if(on&&!prevPlaying||!signature)key=freeKey();
    const room=on?describe(state.room,state.stage):null, action=on?actionOf(state.near,!!state.seat):'';
    const sig=JSON.stringify([on,nextTouch,room?.part,room?.grade,room?.note,action,key]);
    if(sig===signature)return;
    signature=sig;touch=nextTouch;available=!!action;
    line.hidden=!room;btn.hidden=!available;
    if(room){part.textContent=room.part;info.textContent=' · '+room.grade+' · 游戏布局'+(room.note?' · '+room.note:'');}
    if(available){cap.textContent=key.slice(3);label.textContent=action;btn.setAttribute('aria-label',action);btn.title=touch?action:(action+'（'+key.slice(3)+'）');}
    if(!touch){btn.style.removeProperty('left');btn.style.removeProperty('top');}
    if(touch&&available)place();
    if(!available&&press){press=null;}
  }
  function keydown(e){
    if(e.defaultPrevented||e.isComposing||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.code!==key||interactiveElement(e.target)||!can())return;
    // Respect controls rebound to E during this session, even when changed by another tab.
    const fresh=freeKey();if(key!==fresh){key=fresh;signature='';update(current);return;}
    stop(e);fire();
  }
  function down(e){
    if(e.button!==0||!can())return;stop(e);
    if(press)return;
    late=null;press={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now(),cancel:false,action:label.textContent,room:current.room?.id||part.textContent};
    try{btn.setPointerCapture(e.pointerId)}catch{}
  }
  function move(e){if(press?.id!==e.pointerId)return;stop(e);if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)press.cancel=true;}
  function up(e){
    const p=press;if(p?.id!==e.pointerId)return;stop(e);press=null;
    late={x:e.clientX,y:e.clientY,at:performance.now()};
    const b=btn.getBoundingClientRect(), gap=3, isInside=e.clientX>=b.left-gap&&e.clientX<=b.right+gap&&e.clientY>=b.top-gap&&e.clientY<=b.bottom+gap;
    if(!p.cancel&&isInside&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<=10&&performance.now()-p.at<850&&p.action===label.textContent&&p.room===(current.room?.id||part.textContent))fire();
  }
  function cancel(e){if(press?.id===e.pointerId){press=null;}}
  function captureClick(e){
    // A touch may synchronously hide/change the button. Swallow its delayed compatibility click before the canvas sees it.
    if(late&&performance.now()-late.at<620&&Math.hypot(e.clientX-late.x,e.clientY-late.y)<=18&&(e.detail!==0||e.pointerType)){late=null;stop(e);return;}
    if(e.target===btn||btn.contains(e.target)){stop(e);if(can())fire();}
  }
  listen(win,'keydown',keydown);listen(win,'resize',requestPlace);if(win.visualViewport)listen(win.visualViewport,'resize',requestPlace);
  listen(win,'pointerdown',()=>{late=null;},true);listen(btn,'pointerdown',down);listen(btn,'pointermove',move);listen(btn,'pointerup',up);
  listen(btn,'pointercancel',cancel);listen(btn,'lostpointercapture',cancel);
  listen(btn,'contextmenu',stop);listen(win,'click',captureClick,true);
  listen(win,'blur',()=>{press=null;late=null;});
  return {update,dispose(){if(disposed)return;disposed=true;if(layoutID)win.cancelAnimationFrame(layoutID);for(const off of listeners)off();line.remove();btn.remove();style.remove();}};
}
