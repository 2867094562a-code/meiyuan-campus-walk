import {createRoomAuthority,createRoomReplica,splitFrame,poseKind} from './state.mjs';
export const doorAssetKey=(room,id)=>JSON.stringify([String(room),String(id)]);
export const furnitureAssetKey=(buildingId,floorIndex,mode,localId)=>String(buildingId)+'/'+Number(floorIndex)+'/'+(localId===undefined?String(mode):String(mode)+'-'+String(localId));
const unpack=k=>{try{const v=JSON.parse(k);if(Array.isArray(v)&&v.length===2&&v.every(s=>typeof s==='string'))return v}catch{}return null};
export function createInteractionLink({sendTo,now=()=>performance.now(),acceptAsset,onChange=()=>{}}={}){
 let role='offline',me='',hostId='',host=null,q=0,lastTick=-Infinity,lastLocal=-Infinity,lastRev=-1;
 const send=(pid,msg)=>{try{return sendTo(pid,msg)!==false}catch{return false}};
 const replica=createRoomReplica({now}),other=new Map(),pending=new Map(),debounced=new Map(),doorControllers=new WeakMap(),listeners=new Set();let era=0,localSeries=0;
 const notify=()=>{for(const cb of listeners){try{cb(api.state())}catch{}}onChange()};let pushedRev=-2;
 function reset(){for(const v of pending.values())v.resolve({ok:false,reason:'disconnected'});pending.clear();debounced.clear();other.clear();q=0;lastTick=lastLocal=-Infinity;role='offline';me=hostId='';host=null;era++;pushedRev=-2;lastRev=-1;replica.reset();notify()}
 function beginHost(id){reset();role='host';me=hostId=id;host=createRoomAuthority({now,acceptAsset});host.add(id);advance(true)}
 function beginGuest(id,h){reset();me=id;hostId=h;role='guest'}
 function join(id){if(!host||!host.add(id))return;other.set(id,{sent:-1,finished:-Infinity,items:[],index:0,sendRev:-1});advance(true)}
 function leave(id){if(host){other.delete(id);host.remove(id);advance(true)}}
 function apply(f){for(const p of splitFrame(f))replica.ingest(p);changed()}
 function finish(v,id,m){pending.delete(id);if(debounced.get(v.key)===v.p)debounced.delete(v.key);v.resolve({ok:m.ok===true,reason:m.reason,revision:m.rev})}
 function changed(){for(const [id,v] of pending)if(v.ack&&replica.revision>=v.ack.rev)finish(v,id,v.ack);if(replica.revision!==pushedRev){pushedRev=replica.revision;notify()}}
 function advance(force=false){const n=now();if(!force&&n-lastTick<77)return;lastTick=n;
  if(host){host.pulse();let f=null;const frame=()=>f??=host.snapshot();if(lastRev!==host.revision||n-lastLocal>=1300){apply(frame());lastLocal=n;lastRev=host.revision}
   for(const [pid,c] of other){
    if(c.index>=c.items.length&&(c.sent!==host.revision||n-c.finished>=1400)){c.items=splitFrame(frame());c.index=0;c.sendRev=frame().rev}
    let j=0;while(c.index<c.items.length&&j++<4){if(!send(pid,c.items[c.index]))break;c.index++}
    if(c.items.length&&c.index===c.items.length){c.finished=n;c.sent=c.sendRev;c.items=[];c.index=0}
   }
  }else if(role==='guest'){
   for(const [id,v] of pending){if(n-v.started>5500){pending.delete(id);if(debounced.get(v.key)===v.p)debounced.delete(v.key);v.resolve({ok:false,reason:'timeout'});continue}
    if(!replica.ready||n-v.last<440)continue;const sent=send(hostId,{...v.msg,t:'v9i',v:1,s:replica.session});if(sent){v.last=n;break}}
  }}
 function receive(pid,m){if(!m||m.v!==1||typeof m.t!=='string'||!['v9i','v9s','v9ack'].includes(m.t))return false;
  if(host&&m.t==='v9i'&&other.has(pid)&&m.s===host.session){const result=host.execute(pid,m);send(pid,result);return true}
  if(role!=='guest'||pid!==hostId)return true;if(m.t==='v9s'){replica.ingest(m);changed()}
  if(m.t==='v9ack'&&m.session===replica.session){const v=pending.get(m.q);if(v){if(m.ok===true&&Number.isSafeInteger(m.rev)&&replica.revision<m.rev)v.ack=m;else finish(v,m.q,m)}}
  return true
 }
 function request(payload){if(!me||role==='offline')return Promise.resolve({ok:false,reason:'offline'});const key=JSON.stringify(payload),prev=debounced.get(key);if(prev&&pending.get(q)?.key===key)return prev;
  if(role==='guest'&&pending.size>=24)return Promise.resolve({ok:false,reason:'busy'});const msg={...payload,q:++q};
  if(host){const a=host.execute(me,msg);if(lastRev!==host.revision){apply(host.snapshot());lastLocal=now();lastRev=host.revision}return Promise.resolve({ok:a.ok,reason:a.reason,revision:a.rev})}
  let resolve;const p=new Promise(r=>resolve=r);pending.set(msg.q,{p,key,msg,resolve,started:now(),last:-Infinity});debounced.set(key,p);return p
 }
 function pushDoor({room,id,sign,target,angle,hold,held=true,unitMs}){
  if(room==null||id==null||!Number.isFinite(target))return Promise.resolve({ok:false,reason:'invalid-door'});
  const dir=target===0?0:Math.sign(Number.isFinite(sign)&&sign!==0?sign:target);
  return request({op:'door',assetId:doorAssetKey(room,id),target:dir,swing:Math.abs(target)||Math.abs(angle||0)||1,unitMs:unitMs??Math.abs(target)/2.72*1000,holdMs:Number.isFinite(hold)?Math.max(250,hold*1000):750,held});
 }
 // Only feed the active, fictional game floor. Original door controller owns collision and anti-pinch logic.
 function applyDoorRoom(controller,room){if(!replica.ready||!controller?.applySnapshot)return false;
  const key=String(room);let prev=doorControllers.get(controller);
  if(!prev||prev.room!==key||prev.era!==era)prev={room:key,ids:new Set(),seq:0,era,stamp:''};
  const snap=replica.state(),active=[];
  for(const d of snap.doors){const a=unpack(d.assetId);if(a?.[0]===key)active.push({id:a[1],angle:d.phase*d.swing,target:d.target*d.swing,hold:Math.max(0,d.hold)})}
  const ids=new Set(active.map(x=>x.id)),missing=[...prev.ids].filter(id=>!ids.has(id)).map(id=>({id,angle:0,target:0,hold:0}));
  const stamp=snap.revision+'|'+active.map(x=>[x.id,Math.round(x.angle*100),Math.round(x.hold*5)].join(':')).join('|');if(prev.stamp===stamp&&!missing.length)return false;
  prev.stamp=stamp;prev.ids=ids;prev.seq=++localSeries;doorControllers.set(controller,prev);
  if(active.length||missing.length){controller.applySnapshot({v:1,room:key,seq:prev.seq,doors:[...active,...missing]},'host');return true}return false
 }
 let lastObserve=-Infinity;
 function observeDoorRoom(controller,room){if(!host||!controller?.snapshot||now()-lastObserve<140)return false;lastObserve=now();const ss=controller.snapshot();if(!ss||ss.room!==room||!Array.isArray(ss.doors))return false;
  let changed=false;for(const d of ss.doors)if(host.observe(doorAssetKey(room,d.id),d.angle,d.target))changed=true;return changed}
 const api={state:()=>({...replica.state(),active:!!me,role,me,ready:replica.ready}),get active(){return !!me},get ready(){return replica.ready},get me(){return me},
  poseOf:id=>replica.pose(id),ownerOf:id=>replica.ownerOf(id),doorOf:id=>replica.door(id),onChange(cb){listeners.add(cb);return ()=>listeners.delete(cb)},
  occupy:(assetId,pose,anchor)=>request({op:'pose',assetId,pose:poseKind(pose),anchor}),stand:()=>request({op:'pose',pose:'stand'}),requestDoor:(assetId,target,options={})=>request({op:'door',assetId,target,...options}),pushDoor,applyDoorRoom,observeDoorRoom,
  dispose(){reset();listeners.clear()}};
 return {api,beginHost,beginGuest,join,leave,reset,receive,advance}
}
