// Fictional in-game accessibility platforms; not a model of actual buildings or machinery.
// step() => true: this frame's player motion is owned here; do not also run the walking motor.
import {canRegisterGameLift,liftLabel} from './lift-policy.mjs';
export function createLiftSystem(T,scene,definitions=[]){
  const EPS=.0001,STAND=1.72,n=Math.hypot,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const xyz=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite),mix=(a,b,t)=>a+(b-a)*t;
  const cars=[],by=new Map(),skipped=[];let owner=null,lastSt=null,lastPhy=null,on=false,panel=null,
    caption=null,actions=null,signature='',lastNear=null,closed=false,renderClock=0;
  const active=new Set(),visual=new Set(),drawRadius=28;let assets=null;
  for(const d of definitions){
    if(!d||!d.id||!canRegisterGameLift(d.id)||by.has(d.id)||!xyz(d.center)||!xyz(d.exit)||!Array.isArray(d.floors)||
       d.floors.length<2||!d.floors.every((y,i,a)=>Number.isFinite(y)&&(!i||y>a[i-1]+.7))){
      skipped.push(d?.id??null);continue;
    }
    const dx=d.exit[0]-d.center[0],dz=d.exit[1]-d.center[1],dl=n(dx,dz);
    if(dl<.45||dl>5.5){skipped.push(d.id);continue;}
    const c={id:d.id,name:d.name||d.id,center:[...d.center],exit:[...d.exit],
      floors:[...d.floors],floorExits:(d.floorExits||[]).map(p=>xyz(p)?[...p]:null),
      fx:dx/dl,fz:dz/dl,d:dl,y:d.floors[0],level:0,goal:0,door:1,phase:'parked',
      path:[],pathIndex:0,stalled:0,cancelled:false,calls:0,trips:0,rides:0,
      cancellations:0,maxStepY:0,lastExit:null,reason:'',view:null};
    cars.push(c);by.set(c.id,c);
  }
  function asset(){
    if(assets)return assets;
    const mats=[0x3c7774,0xe6d6b2,0x446260,0xf1b354,0xbbd5cf].map(color=>new T.MeshStandardMaterial({color,roughness:.8,metalness:.06}));
    return assets={box:new T.BoxGeometry(1,1,1),mats};
  }
  function visualFor(c){
    if(c.view)return c.view;
    const a=asset(),root=new T.Group(),cab=new T.Group(),left=new T.Group(),right=new T.Group();
    root.name='V8/fictional-public-lift/'+c.id;root.position.set(c.center[0],0,c.center[1]);
    root.rotation.y=Math.atan2(c.fx,c.fz);root.add(cab);cab.add(left,right);
    const bo=(g,x,y,z,w,h,d,m)=>{const o=new T.Mesh(a.box,a.mats[m]);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;};
    bo(cab,0,-.04,0,1.72,.08,1.68,0);bo(cab,0,2.20,-.60,1.66,.12,.29,0);
    bo(cab,0,1.12,-.79,1.61,2.12,.065,4);
    for(const k of [-1,1]){
      bo(cab,k*.83,.60,0,.045,1.15,1.56,2);bo(cab,k*.81,1.04,.02,.07,.065,1.47,1);
      bo(cab,k*.84,1.10,.78,.075,2.19,.075,0);
    }
    bo(cab,0,2.18,.78,1.75,.12,.10,0);
    for(const [l,k] of [[left,1],[right,-1]]){
      bo(l,0,1.02,.79,.77,1.93,.05,4);bo(l,k*.30,1.04,.83,.040,.36,.035,3);
    }
    // Simple stationary markers, not replicas of real installations.
    for(const y of c.floors)bo(root,.9,y+1.16,.82,.12,.17,.075,3);
    scene?.add(root);c.view={root,cab,left,right};return c.view;
  }
  function draw(c){
    const v=visualFor(c);v.root.visible=true;v.cab.position.y=c.y;
    v.left.position.x=-.398-.72*c.door;v.right.position.x=.398+.72*c.door;
  }
  function syncVisual(st){
    if(!scene||!T?.Mesh)return;
    for(const c of [...visual])if(c!==owner&&n(st.x-c.center[0],st.z-c.center[1])>drawRadius+3){
      c.view.root.visible=false;visual.delete(c);
    }
    for(const c of cars)if(c===owner||(Math.abs(st.x-c.center[0])<drawRadius&&
       Math.abs(st.z-c.center[1])<drawRadius&&n(st.x-c.center[0],st.z-c.center[1])<drawRadius)){
      visual.add(c);draw(c);
    }
  }
  function stopMotion(st,action){
    st.vy=0;st.air=false;st.slideLeft=0;st.runTime=0;st.crouched=false;
    st.bodyHeight=STAND;st.eyeHeight=1.64;st.action=action;
  }
  function nearestFloor(c,y){
    let i=0;for(let j=1;j<c.floors.length;j++)if(Math.abs(c.floors[j]-y)<Math.abs(c.floors[i]-y))i=j;
    return Math.abs(c.floors[i]-y)<.30?i:-1;
  }
  function scan(st){
    if(!st||st.air||st.slideLeft>0||st.action==='坐下'||st.action==='就坐')return null;
    let best=null,sc=Infinity;
    for(const c of cars){
      const x=st.x-c.center[0],z=st.z-c.center[1];if(Math.abs(x)>6.4||Math.abs(z)>6.4)continue;
      const i=nearestFloor(c,st.y);if(i<0)continue;
      const ex=c.floorExits[i]||c.exit,d=n(st.x-ex[0],st.z-ex[1]),cc=n(x,z);
      if(d>1.38&&cc>1.10)continue;
      if(Math.min(d,cc)<sc){sc=Math.min(d,cc);best={c,i};}
    }
    return best;
  }
  function near(st){
    const a=owner?{c:owner,i:owner.level}:scan(st);return a?{id:a.c.id,name:a.c.name,floor:a.i,
      carFloor:a.c.level,phase:a.c.phase,canBoard:a.c.phase==='parked'&&a.i===a.c.level, riding:!!owner}:null;
  }
  const within=(c,x,z,phy)=>!phy.locate||phy.locate([x,z])?.id===c.id;
  function stand(c,p,y,phy){
    if(!within(c,p[0],p[1],phy))return null;
    const sy=phy.support(p,y+.005);
    return Number.isFinite(sy)&&Math.abs(sy-y)<.19&&!phy.blocked(p,sy,STAND)?sy:null;
  }
  function trace(c,from,targets,level,phy){
    const fy=c.floors[level],s={x:from[0],z:from[1],y:from[2],bodyHeight:STAND};
    if(stand(c,[s.x,s.z],fy,phy)==null)return null;
    for(const p of targets){
      if(stand(c,p,fy,phy)==null)return null;
      const x=s.x,z=s.z,len=n(p[0]-x,p[1]-z),k=Math.max(1,Math.ceil(len/.145));
      for(let i=1;i<=k;i++){
        const xx=mix(x,p[0],i/k),zz=mix(z,p[1],i/k);phy.move(s,xx-s.x,zz-s.z);
        if(n(s.x-xx,s.z-zz)>.045||Math.abs(s.y-fy)>.19||!within(c,s.x,s.z,phy))return null;
      }
    }
    return targets.map(p=>[...p]);
  }
  function exits(c,level,phy){
    const fy=c.floors[level],sy=stand(c,c.center,fy,phy);if(sy==null)return null;
    const point=c.floorExits[level]||c.exit,dx=point[0]-c.center[0],dz=point[1]-c.center[1],ln=n(dx,dz)||1;
    const plist=[point],ux=dx/ln,uz=dz/ln;
    for(const k of [1,-1,2,-2])plist.push([point[0]+uz*.24*k,point[1]-ux*.24*k]);
    for(const r of [1.24,1.48,1.08])for(const ang of [0,.28,-.28,.56,-.56]){
      const si=Math.sin(ang),co=Math.cos(ang);plist.push([c.center[0]+r*(ux*co+uz*si),c.center[1]+r*(uz*co-ux*si)]);
    }
    for(const p of plist){
      const dist=n(p[0]-c.center[0],p[1]-c.center[1]);if(dist<.90||dist>5.5)continue;
      const path=trace(c,[c.center[0],c.center[1],sy],[p],level,phy);if(path)return path;
    }
    return null;
  }
  function outcome(ok,reason,c){return {ok,reason,id:c?.id,phase:c?.phase,riding:!!owner};}
  function pathStart(c,phase,path){c.phase=phase;c.path=path;c.pathIndex=0;c.stalled=0;active.add(c);}
  function op(c){c.phase='opening';active.add(c);}
  function closeTo(c,level){c.goal=level;c.phase='closing';active.add(c);}
  function board(st=lastSt,phy=lastPhy){
    if(closed||!st||!phy)return outcome(false,'not-ready');
    lastSt=st;lastPhy=phy;
    if(owner){if(owner.phase==='choosing'||owner.phase==='exit-blocked')return cancel();
      return outcome(false,'in-progress',owner);}
    const a=scan(st);if(!a)return outcome(false,'not-near');
    const {c,i}=a;
    if(!within(c,st.x,st.z,phy))return outcome(false,'outside-game-building',c);
    if(c.phase!=='parked')return outcome(false,c.goal===i?'called-already':'busy',c);
    if(!exits(c,i,phy)){c.reason='no-safe-landing';return outcome(false,c.reason,c);}
    c.reason='';c.cancelled=false;
    if(c.level!==i){c.calls++;closeTo(c,i);return outcome(true,'empty-car-called',c);}
    let p=trace(c,[st.x,st.z,st.y],[c.center],i,phy);
    if(!p)p=trace(c,[st.x,st.z,st.y],[c.floorExits[i]||c.exit,c.center],i,phy);
    if(!p)return outcome(false,'no-board-path',c);
    owner=c;c.origin=[st.x,st.z,st.y];pathStart(c,'boarding',p);return outcome(true,'walking-into-car',c);
  }
  function select(i){
    const c=owner;if(!c||c.phase!=='choosing')return outcome(false,'not-choosing',c);
    if(!Number.isInteger(i)||i<0||i>=c.floors.length)return outcome(false,'invalid-floor',c);
    if(i===c.level)return cancel();
    if(!lastPhy||!exits(c,i,lastPhy)){c.reason='no-safe-landing';return outcome(false,c.reason,c);}
    c.reason='';c.cancelled=false;closeTo(c,i);return outcome(true,'destination-set',c);
  }
  function beginExit(c,phy){
    const s=lastSt,p=s&&[s.x,s.z,s.y],fy=c.floors[c.level];
    let path=null;
    if(p&&c.origin&&Math.abs(c.origin[2]-fy)<.19&&n(p[0]-c.origin[0],p[1]-c.origin[1])>.92){
      path=trace(c,p,[[c.origin[0],c.origin[1]]],c.level,phy);
    }
    const fallback=!path&&exits(c,c.level,phy);
    if(!path&&fallback&&p)path=trace(c,p,fallback,c.level,phy);
    if(!path){c.phase='exit-blocked';c.reason='no-safe-landing';active.delete(c);return false;}
    c.reason='';pathStart(c,'alighting',path);return true;
  }
  function cancel(){
    const c=owner;
    if(!c)return outcome(false,'not-aboard');
    if(!c.cancelled)c.cancellations++;c.cancelled=true;
    if(c.phase==='moving'){return outcome(true,'exit-on-arrival',c);}
    if(c.phase==='closing'){c.goal=c.level;op(c);return outcome(true,'reopening-at-current-floor',c);}
    if(c.phase==='boarding'||c.phase==='choosing'||c.phase==='exit-blocked'){
      return outcome(beginExit(c,lastPhy),'safe-exit-requested',c);
    }
    return outcome(true,'exit-on-arrival',c);
  }
  function walking(st,c,dt,phy){
    const tar=c.path[c.pathIndex],dx=tar[0]-st.x,dz=tar[1]-st.z,ds=n(dx,dz);
    const k=Math.min(1,dt*1.95/Math.max(ds,.00001));
    const x=st.x,z=st.z;stopMotion(st,c.phase==='boarding'?'乘入平台':'走出平台');
    phy.move(st,dx*k,dz*k);
    if(n(st.x-x,st.z-z)<.1*dt&&ds>.045)c.stalled+=dt;else c.stalled=0;
    if(c.stalled>.65){
      if(c.phase==='boarding'&&stand(c,[st.x,st.z],c.floors[c.level],phy)!=null){
        owner=null;c.phase='parked';c.reason='board-path-obstructed';active.delete(c);stopMotion(st,'站立');
      }else{c.phase='exit-blocked';c.reason='no-safe-landing';active.delete(c);}
      return;
    }
    if(n(tar[0]-st.x,tar[1]-st.z)>.022)return;
    if(++c.pathIndex<c.path.length)return;
    if(c.phase==='boarding'){
      c.phase='choosing';c.goal=c.level;c.rides++;active.delete(c);stopMotion(st,'选择楼层');
    }else{
      if(stand(c,[st.x,st.z],c.floors[c.level],phy)==null||phy.blocked([st.x,st.z],st.y,STAND)){
        c.phase='exit-blocked';c.reason='no-safe-landing';active.delete(c);return;
      }
      c.lastExit=[st.x,st.y,st.z];c.phase='parked';c.cancelled=false;owner=null;
      active.delete(c);stopMotion(st,'站立');
    }
  }
  function tick(c,dt,st,phy){
    if(c.phase==='boarding'||c.phase==='alighting'){walking(st,c,dt,phy);return;}
    if(c.phase==='closing'){
      if(owner===c)stopMotion(st,'平台关门');
      c.door=Math.max(0,c.door-dt/1.02);
      if(c.door<=EPS){
        c.door=0;c.fromY=c.y;c.startFoot=owner===c?st.y:null;c.elapsed=0;
        c.duration=Math.max(1.28,Math.abs(c.floors[c.goal]-c.y)/1.72+.80);c.phase='moving';
      }
      return;
    }
    if(c.phase==='moving'){
      c.elapsed=Math.min(c.duration,c.elapsed+dt);
      const u=c.elapsed/c.duration, eased=u*u*(3-2*u),old=c.y;
      c.y=mix(c.fromY,c.floors[c.goal],eased);c.maxStepY=Math.max(c.maxStepY,Math.abs(c.y-old));
      if(owner===c){stopMotion(st,'平台升降中');st.y=c.startFoot+c.y-c.fromY;}
      if(u>=1){c.level=c.goal;c.trips++;op(c);}
      return;
    }
    if(c.phase==='opening'){
      if(owner===c)stopMotion(st,'到站开门');c.door=Math.min(1,c.door+dt/1.02);
      if(c.door>=1-EPS){
        c.door=1;if(owner===c)beginExit(c,phy);
        else{c.phase='parked';active.delete(c);}
      }
    }
  }
  function getState(id){
    const entry=c=>({id:c.id,name:c.name,phase:c.phase,level:c.level,goal:c.goal,floors:[...c.floors],
      y:c.y,door:c.door,center:[...c.center],exit:[...c.exit],occupied:c===owner,cancelPending:c.cancelled,
      calls:c.calls,rides:c.rides,trips:c.trips,cancellations:c.cancellations,maxStepY:c.maxStepY,
      lastExit:c.lastExit&&[...c.lastExit],lastReason:c.reason});
    if(id)return by.has(id)?entry(by.get(id)):null;
    return {total:cars.length,skipped:[...skipped],activeId:owner?.id??null,ownsMovement:!!owner,
      active:owner?entry(owner):null,near:lastNear,visibleCabins:visual.size,lifts:cars.map(entry)};
  }
  function mount(){
    if(typeof document==='undefined'||!document.body)return;
    panel=document.createElement('section');panel.className='v8-game-lift-panel';
    panel.setAttribute('aria-label','游戏无障碍升降平台');panel.hidden=true;
    const style=document.createElement('style');style.textContent=
      '.v8-game-lift-panel{position:fixed;z-index:51;left:50%;bottom:max(92px,calc(env(safe-area-inset-bottom) + 78px));transform:translateX(-50%);width:max-content;max-width:min(350px,92vw);box-sizing:border-box;border:1px solid #9cae99;border-radius:12px;color:#f5f7ef;background:#173431ef;padding:7px 10px;font:600 13px/1.35 system-ui,sans-serif;pointer-events:auto;text-align:center}.v8-game-lift-panel[hidden]{display:none!important}.v8-game-lift-panel button{font:inherit;color:#163b36;background:#e1eee3;border:0;border-radius:7px;min-width:42px;min-height:42px;margin:3px;cursor:pointer}.v8-game-lift-panel button[disabled]{background:#35524d;color:#b3c1b5;cursor:default}.v8-game-lift-panel .v8-lift-buttons{max-height:min(29vh,160px);overflow:auto;touch-action:pan-y}.v8-game-lift-panel :focus-visible{outline:2px solid #ffd47d}';
    caption=document.createElement('div');caption.setAttribute('aria-live','polite');
    actions=document.createElement('div');actions.className='v8-lift-buttons';panel.append(style,caption,actions);
    document.body.appendChild(panel);panel.addEventListener('pointerdown',e=>e.stopPropagation());
    panel.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button[data-act]');if(!b||!on)return;
      const k=b.dataset.act;if(k==='board')board();else if(k==='cancel')cancel();else select(+k);refresh(lastSt,true);
    });window.addEventListener('keydown',key,true);
  }
  function key(e){
    if(!on||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.('input,select,textarea,[contenteditable=true]'))return;
    if(!owner&&!scan(lastSt))return;
    if(e.code==='KeyF')board();else if(owner&&e.code==='KeyX')cancel();
    else if(owner&&/^(?:Digit|Numpad)[1-9]$/.test(e.code))select(+e.code.slice(-1)-1);else return;
    e.preventDefault();e.stopPropagation();refresh(lastSt,true);
  }
  function refresh(st,force=false){
    if(!panel)return;
    const a=on&&st?near(st):null;lastNear=a;if(!a){panel.hidden=true;signature='';return;}
    const c=by.get(a.id), sig=[a.id,a.floor,c.level,c.goal,c.phase,c.reason,c.cancelled,!!owner].join('/');
    if(!force&&sig===signature)return;signature=sig;panel.hidden=false;actions.replaceChildren();
    const b=(label,act,disabled=false)=>{const el=document.createElement('button');el.type='button';el.textContent=label;
      el.dataset.act=String(act);el.disabled=disabled;actions.appendChild(el);};
    const floor=i=>String(i+1)+' 层',to=floor(c.goal);
    const stateText={boarding:'正在乘入平台',choosing:'请选择楼层',closing:'正在关门',moving:'正在前往 '+to,
      opening:'到站，正在开门',alighting:'正在走出平台','exit-blocked':'出口暂被占用，可重试'};
    caption.textContent=liftLabel(c.id)+' · '+(stateText[c.phase]||floor(a.floor));
    if(c.reason==='no-safe-landing')caption.textContent+=' · 该处没有可站立落点';
    if(c.cancelled&&c.phase==='moving')caption.textContent+=' · 到站安全退出';
    if(c.phase==='choosing'){
      for(let i=0;i<c.floors.length;i++)b(floor(i),i,i===c.level);b('退出 X','cancel');
    }else if(owner)b(c.phase==='exit-blocked'?'重试出口':'安全退出 X','cancel',c.phase==='alighting');
    else if(c.phase==='parked')b((a.canBoard?'乘入':'呼梯')+' F','board');
    else b('平台运行中','board',true);
  }
  function step(st,dt,playing,phy){
    if(closed||!st||!phy)return false;lastSt=st;lastPhy=phy;on=!!playing;
    const had=!!owner;let elapsed=on&&Number.isFinite(dt)?clamp(dt,0,.15):0;
    // Frame spikes are subdivided, pause never advances the car or the passenger.
    while(elapsed>EPS){const d=Math.min(.032,elapsed);elapsed-=d;for(const c of active)tick(c,d,st,phy);}
    if(owner&&owner.phase==='choosing')stopMotion(st,'选择楼层');
    if(owner&&owner.phase==='exit-blocked')stopMotion(st,'等待安全出口');
    renderClock+=on&&Number.isFinite(dt)?Math.max(0,Math.min(dt,.15)):0;
    if(renderClock>=.20||owner&&!visual.has(owner)){syncVisual(st);renderClock=0;}
    for(const c of visual)if(active.has(c)||owner===c)draw(c);
    if(!panel)mount();refresh(st);return had||!!owner;
  }
  function dispose(){
    if(owner)return false;closed=true;
    panel?.remove();if(typeof window!=='undefined')window.removeEventListener('keydown',key,true);
    for(const c of cars)if(c.view)scene?.remove(c.view.root);
    if(assets){assets.box.dispose();for(const m of assets.mats)m.dispose();}
    active.clear();visual.clear();return true;
  }
  return {step,near,board,select,cancel,getState,ownsMovement:()=>!!owner,dispose};
}
