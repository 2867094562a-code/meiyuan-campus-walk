export const validKey=s=>typeof s==='string'&&s.length<=128&&/^[A-Za-z0-9_-]+\/(?:0|[1-9]\d?)\/(seat|bed)-[A-Za-z0-9_.:-]+$/.test(s);
const F=Number.isFinite,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),P=s=>[s.x,s.z];
function point(v){return Array.isArray(v)&&v.length===2&&v.every(F)}
function hit(k,x,z,rad){const dx=x-k.x,dz=z-k.z;if(k.shape==='circle')return Math.hypot(dx,dz)<k.r+rad;const a=k.yaw||0,c=Math.cos(a),s=Math.sin(a),u=c*dx-s*dz,v=s*dx+c*dz;return Math.hypot(Math.max(0,Math.abs(u)-k.w/2),Math.max(0,Math.abs(v)-k.d/2))<rad+.00001}
export function collectRoomOccupants(T,record){
 const f=record.features||{},root=record.group??record.placement?.root,h=record.h;if(!root?.isObject3D||!h?.id)throw TypeError('rest: actual room object required');
 root.updateWorldMatrix(true,false);const M=root.matrixWorld.clone(),inv=M.clone().invert(),v=new T.Vector3(),scale=Math.hypot(M.elements[0],M.elements[2]);
 const floor=Number.isInteger(record.index)?record.index:record.floor??0;function W(x,y,z){v.set(x,y,z).applyMatrix4(M);return [v.x,v.y,v.z]}
 function ground(p){const z=W(p[0],0,p[1]);return [z[0],z[2]]}
 const entries=[],seen=new Set();for(const [mode,source]of [['seat',f.seats||[]],['bed',f.beds||[]]])for(const s of source){
   const key=h.id+'/'+floor+'/'+mode+'-'+s.id;if(!validKey(key)||seen.has(key))throw Error('rest duplicate or invalid key');seen.add(key);
   if(![s.x,s.y,s.z,s.floorY??0].every(F)||!(s.exits||[]).every(point))throw Error('rest invalid pose '+key);
   const center=W(s.x,s.surfaceY??s.y,s.z),floorY=W(s.x,s.floorY??0,s.z)[1],e={key,id:key,localId:s.id,building:h.id,floor,mode,label:s.label??(mode==='bed'?'床位':'座位'),x:center[0],y:center[1],z:center[2],floorY,angle:(s.yaw||0)+Math.atan2(M.elements[8],M.elements[10]),exits:(s.exits||[]).map(ground),ownHull:s.colliderId??s.id,nativePhysics:record.physics?.publicBase??record.basePhysics??null};
   if(mode==='bed'){e.elevated=s.elevated??center[1]-floorY>1.05;e.ladderBase=point(s.ladderBase)?ground(s.ladderBase):point(s.approach)?ground(s.approach):null;e.ladderTop=point(s.ladderTop)?ground(s.ladderTop):null;e.ladderFoot=point(s.ladderFoot)?ground(s.ladderFoot):null;e.approach=point(s.approach)?ground(s.approach):e.ladderBase;e.headClearance=s.headClearance??null;if(e.elevated&&(!e.ladderBase||!e.ladderTop))e.ineligible='missing-ladder'}
   e.blockedByOther=(p,y,H,rad=.30)=>{v.set(p[0],y,p[1]).applyMatrix4(inv);const x=v.x,z=v.z,lo=v.y,hi=lo+H/M.elements[5];return (f.colliders||[]).some(k=>k.id!==e.ownHull&&!(e.mode==='bed'&&k.id===e.localId+'-ladder')&&lo<k.y1-.008&&hi>k.y0+.012&&hit(k,x,z,rad/scale))};entries.push(e);
 }return entries
}
export function settleIdleFloor(st,phy,{input=false,activeRest=false}={}){if(!st||input||activeRest||st.air||st.slideLeft>0||st.vy>0||st.crouched||st.action==='坐下'||st.action==='就寝')return false;const p=P(st),y=phy.support(p,st.y);if(!F(y)||y-st.y<=.0001||y-st.y>.0455||phy.blocked(p,y,st.bodyHeight??1.72))return false;st.y=y;return true}
function safeStand(e,p,ph){if(!point(p)||ph.locate&&e.building&&ph.locate(p)?.id!==e.building)return null;const y=ph.support(p,e.floorY+.02);return F(y)&&Math.abs(y-e.floorY)<=.23&&!ph.blocked(p,y,1.72)?y:null}
const baseOf=phy=>phy.restBase??phy.publicBase??phy;
function clearAt(e,p,y,H,ph){return !(e.nativePhysics??baseOf(ph)).blocked(p,y,H)&&!ph.restForeignBlocked?.(p,y,H,e)&&!e.blockedByOther?.(p,y,H)}
function segment(e,a,b,ph,H){const len=Math.hypot(...a.map((k,i)=>k-b[i])),n=Math.max(1,Math.ceil(len/.11));for(let i=0;i<=n;i++){const t=i/n,p=[a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t],y=a[1]+(b[1]-a[1])*t;if(!clearAt(e,p,y,H,ph))return false}return true}
function bedSpine(e){const p=e.approach;if(!e.elevated)return[[p[0],e.floorY,p[1]]];const top=e.ladderTop,lf=e.ladderFoot??e.ladderBase,L=Math.hypot(p[0]-lf[0],p[1]-lf[1])||1,rx=(p[0]-lf[0])/L,rz=(p[1]-lf[1])/L,climb=[lf[0]+rx*.335,lf[1]+rz*.335],ax=[-Math.sin(e.angle),-Math.cos(e.angle)],d=(top[0]-e.x)*ax[0]+(top[1]-e.z)*ax[1];return[[p[0],e.floorY,p[1]],[climb[0],e.floorY,climb[1]],[climb[0],e.y,climb[1]],[top[0],e.y,top[1]],[e.x+ax[0]*d,e.y,e.z+ax[1]*d]]}
export function canUseRest(st,e,ph){if(!st||!e||e.ineligible||st.air||st.slideLeft>0||Math.abs(st.y-e.floorY)>.30)return false;const p=P(st),here=safeStand(e,p,ph);if(here===null)return false;
 if(e.mode==='bed'){if(!point(e.approach)||dist(p,e.approach)>(e.elevated?.48:1.15)||e.elevated&&e.ladderFoot&&dist(p,e.ladderFoot)>.82||e.headClearance!=null&&e.headClearance<.43)return false;const path=[[p[0],here,p[1]],...bedSpine(e),[e.x,e.y,e.z]];return safeStand(e,e.approach,ph)!==null&&path.slice(1).every((q,i)=>segment(e,path[i],q,ph,i<2?1.42:.46))}
 if(dist(p,[e.x,e.z])>1.70)return false;return segment(e,[p[0],here,p[1]],[e.x,e.floorY,e.z],ph,1.10)&&clearAt(e,[e.x,e.z],e.y,.90,ph)}
export function nearestRest(st,entries,phy,{ignore=()=>false}={}){let best=null,d=Infinity;for(const e of entries){if(!e||ignore(e.key))continue;const ref=e.mode==='bed'?e.approach:[e.x,e.z];if(!ref)continue;const v=dist(P(st),ref);if(v>d||v>1.70||!canUseRest(st,e,phy))continue;if(v<d-.0001||!best||e.key<best.key){best=e;d=v}}return best}
export function safeRestExit(e,origin,ph){const end=e.mode==='bed'?e.approach:[e.x,e.z];for(const p of [origin,...e.exits]){if(!point(p)||!end||dist(p,end)>1.75)continue;let y=safeStand(e,p,ph);if(y===null)continue;const a=[end[0],e.floorY,end[1]],b=[p[0],y,p[1]];if(segment(e,a,b,ph,1.08))return [p[0],y,p[1]]}return null}
export function createRestController({network=null,getNetwork=null,canUse=()=>true}={}){
 const net=()=>getNetwork?.()??network;let pending=null,active=null,nonce=0;
 function setIdle(s){Object.assign(s,{air:false,vy:0,slideLeft:0,runTime:0,crouched:false})}
 function state(){return active?{phase:active.phase,waiting:!!active.waiting,key:active.e.key,mode:active.e.mode,pose:active.e.mode==='bed'?'lying':'sitting',yaw:active.e.angle,recline:active.phase==='rest'?1:active.recline??0,motionStage:active.phase==='rest'?'rest':active.motionStage??'approach'}:pending?{phase:'pending',key:pending.e.key,mode:pending.e.mode}:{phase:'idle'}}
 function travel(a,path,s){a.recline=a.recline??(a.phase==='leaving'?1:0);a.motionStage=a.phase==='leaving'?'rising':'approach';a.path=path.filter((v,i)=>i===0||Math.hypot(...v.map((x,j)=>x-path[i-1][j]))>.003);a.step=1;a.t=0;const p=a.path[0];Object.assign(s,{x:p[0],y:p[1],z:p[2]});setIdle(s)}
 function start(s,e,ph){if(!canUseRest(s,e,ph)||!canUse(e))return false;active={e,phase:'entering',origin:P(s),fy:s.y};const a=active,from=[s.x,s.y,s.z],to=[e.x,e.y,e.z];let spine=e.mode==='bed'?bedSpine(e):[];a.spine=spine;travel(a,[from,...spine,to],s);return true}
 async function request(s,e,ph){if(!e||active||pending||!canUseRest(s,e,ph)||!canUse(e))return {ok:false,reason:'not-reachable'};const n=net(),seq=++nonce,online=!!n?.active;pending={e,seq};let grant=null;
 try{if(online){if(n.ready===false)return {ok:false,reason:'network-syncing'};if(n.ownerOf?.(e.key))return{ok:false,reason:'occupied'};grant=await n.occupy(e.key,e.mode==='bed'?'lie':'sit',{x:e.x,y:e.y,z:e.z,yaw:e.angle});
 if(grant?.ok!==true||!n.active)return {ok:false,reason:grant?.reason||'no-authority-grant'}}
 if(seq!==nonce||!canUseRest(s,e,ph)||!start(s,e,ph)){if(online&&grant?.ok&&n.active&&n.ownerOf?.(e.key))n.stand?.();return {ok:false,reason:'approach-changed'}}active.net=online?n:null;return {ok:true,mode:e.mode,key:e.key};
 }catch{return {ok:false,reason:'network-failed'}}finally{if(pending?.seq===seq)pending=null}}
 function disconnected(s,ph){nonce++;pending=null;if(!active)return true;active.net=null;if(active.phase==='rest')return leave(s,ph).ok;active.disconnectRequested=true;return true}
 function release(a){if(a.net?.active)Promise.resolve(a.net.stand?.()).catch(()=>{});}
  function leave(s,ph){if(!active)return {ok:false,reason:'not-resting'};const a=active,e=a.e;if(a.phase==='entering'&&a.waiting){const ret=a.path.slice(0,a.step).reverse();a.phase='leaving';a.waiting=false;travel(a,[[s.x,s.y,s.z],...ret],s);return {ok:true,reason:'retreat'}}if(a.phase!=='rest')return {ok:false,reason:'not-resting'};const q=safeRestExit(e,a.origin,ph);if(!q)return{ok:false,reason:'no-safe-exit'};a.phase='leaving';travel(a,[[s.x,s.y,s.z],...a.spine.slice().reverse(),q],s);return{ok:true}}
 const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=v=>{v=lim(v,0,1);return v*v*(3-2*v)};
 function posture(a,s,e){if(a.step>=a.path.length)return a.phase==='leaving'?1.64:e.mode==='bed'?.29:.77;
 if(e.mode==='bed'&&e.elevated){const rise=ease((s.y-e.floorY)/(e.y-e.floorY)),along=ease(dist(P(s),[e.x,e.z])/.76);return (1-rise)*1.64+rise*(.29+.55*along)}
 const f=ease((s.y-e.floorY)/(e.y-e.floorY||1));return 1.64+f*((e.mode==='bed'?.29:.77)-1.64)}
 function step(s,dt,ph){if(!active)return false;const a=active,e=a.e;if(a.net&&(!a.net.active||a.net.ready===true&&!a.net.ownerOf?.(e.key))){a.net=null;a.disconnectRequested=true}if((a.phase==='rest'||a.phase==='entering'&&a.waiting)&&a.disconnectRequested){const l=leave(s,ph);if(l.ok)a.disconnectRequested=false}if(a.phase==='rest'){setIdle(s);Object.assign(s,{x:e.x,y:e.y,z:e.z,action:e.mode==='bed'?'就寝':'坐下',eyeHeight:e.mode==='bed'?.29:.77,bodyHeight:e.mode==='bed'?.45:.91});return true}
 let t=Math.max(0,Math.min(.12,dt)),stop=false;while(t>.0001&&a.step<a.path.length){const p=a.path[a.step-1],q=a.path[a.step],L=Math.hypot(...p.map((x,j)=>x-q[j])),speed=e.mode==='bed'?(Math.abs(q[1]-p[1])>.6?.95:1.45):2.55,take=Math.min(t,(1-a.t)*L/speed);const prev=a.t;a.t+=take*speed/(L||1);t-=take;const c=p.map((x,j)=>x+(q[j]-x)*Math.min(1,a.t));
 if(!clearAt(e,[c[0],c[2]],c[1],Math.max(e.mode==='bed'?.45:.91,(s.eyeHeight??1.64)+.08),ph)){a.t=prev;stop=true;break}a.waiting=false;Object.assign(s,{x:c[0],y:c[1],z:c[2]});if(a.t>=.99999){a.step++;a.t=0}}
 setIdle(s);s.action=e.mode==='bed'?(a.phase==='leaving'?'下床':'上床'):(a.phase==='leaving'?'起身':'入座');const look=posture(a,s,e),maxLook=lim(dt,0,.12)*1.38,prevEye=s.eyeHeight??1.64;s.eyeHeight=prevEye+lim(look-prevEye,-maxLook,maxLook);s.bodyHeight=Math.max(e.mode==='bed'?.45:.91,s.eyeHeight+.08);
 const f=ease((s.y-e.floorY)/(e.y-e.floorY||1));a.recline=e.mode==='bed'&&e.elevated?f*ease(1-dist(P(s),[e.x,e.z])/.71):f;a.motionStage=Math.abs(s.y-e.floorY)<.06?'approach':e.mode==='bed'&&e.elevated&&s.y<e.y-.045?(a.phase==='leaving'?'descending':'climbing'):(a.phase==='leaving'?'rising':'settling');
 if(stop){a.waiting=true;s.action='等待通行';return true}
 if(a.step>=a.path.length){if(Math.abs(look-s.eyeHeight)>.0001)return true;if(a.phase==='entering'){a.phase='rest';s.action=e.mode==='bed'?'就寝':'坐下'}else{const p=P(s),y=safeStand(e,p,ph);if(y!==null){Object.assign(s,{y,eyeHeight:1.64,bodyHeight:1.72,action:'站立'});active=null;release(a)}else{a.waiting=true;s.action='等待安全落点'}}}return true}
 return{state,choices:(s,es,ph)=>es.filter(e=>!(net()?.active&&net().ownerOf?.(e.key))&&canUseRest(s,e,ph)).sort((a,b)=>dist(P(s),a.mode==='bed'?a.approach:[a.x,a.z])-dist(P(s),b.mode==='bed'?b.approach:[b.x,b.z])||a.key.localeCompare(b.key)),nearest:(s,es,ph)=>nearestRest(s,es,ph,{ignore:k=>!!net()?.active&&!!net().ownerOf?.(k)}),request,disconnected,cancelPending:()=>{if(!pending)return false;nonce++;pending=null;return true},leave,step,ownsMovement:()=>!!active};
}

export {createGameStand} from './stand.mjs';
