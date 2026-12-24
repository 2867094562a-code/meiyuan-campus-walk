// V9 shared state for fictional *game* furniture, doors and player animation.
// Host serializes occupancy; a client never guesses which concurrent claim won.
const num=Number.isFinite,clip=(x,a,b)=>Math.max(a,Math.min(b,x)),act=x=>x==='sit'||x==='lie',clock=()=>globalThis.performance?.now?.()??Date.now();
const idOK=x=>typeof x==='string'&&x.length>0&&x.length<=180&&!/[\u0000-\u001f\u007f]/.test(x);
const anchorOf=q=>{if(q==null)return null;const a=Array.isArray(q)?q:[q.x,q.y,q.z,q.yaw];return a.length===4&&a.every((v)=>num(v)&&Math.abs(v)<100000)?a.map(v=>Math.round(v*10000)/10000):null};
const safeSeq=q=>Number.isSafeInteger(q)&&q>0;
export const V9_GAME_PROTOCOL=1;
export const poseKind=(pose)=>({stand:'stand',sit:'sit',lie:'lie',standing:'stand',sitting:'sit',lying:'lie'}[pose]??null);
export const gameAssetIdOK=idOK;
export function doorPhase(state,now){
 if(!state)return 0;const dx=state.target-state.from;
 return !dx?state.target:state.from+Math.sign(dx)*Math.min(Math.abs(dx),Math.max(0,now-state.at)/state.unitMs)
}
export function createRoomAuthority({now=clock,acceptAsset=()=>true,session='v9-'+Math.random().toString(36).slice(2)}={}){
 const users=new Map(),owners=new Map(),doors=new Map();let rev=0,series=0;
 const valid=(id,k)=>{try{return idOK(id)&&acceptAsset(id,k)!==false}catch{return false}};
 function add(id){if(!idOK(id)||users.has(id)||users.size>=8)return false;users.set(id,{pose:'stand',assetId:null,anchor:null,seq:0,cache:new Map()});rev++;return true}
 function stand(id,u){if(u.assetId&&owners.get(u.assetId)===id)owners.delete(u.assetId);if(u.pose!=='stand'){Object.assign(u,{pose:'stand',assetId:null,anchor:null});rev++;}}
 function change(d,t,ms){if(d.target===t)return;const n=now();d.from=doorPhase(d,n);d.at=n;d.target=t;d.unitMs=ms;rev++;}
 function releaseDoor(id,d){if(!d.holds.delete(id))return false;if(!d.holds.size)change(d,0,clip(d.swing/1.38*1000,100,4000));return true}
 function remove(id){const u=users.get(id);if(!u)return false;stand(id,u);users.delete(id);for(const d of doors.values())releaseDoor(id,d);rev++;return true}
 function pulse(){const n=now();for(const [id,d] of doors){for(const [p,exp] of d.holds)if(n>=exp)releaseDoor(p,d);if(!d.holds.size&&d.target===0&&doorPhase(d,n)===0)doors.delete(id)}}
 function execute(pid,req){let u=users.get(pid);const q=req?.q,reply=(ok,reason)=>({t:'v9ack',v:1,session,q,ok,reason,rev});if(!u||!safeSeq(q))return reply(false,'invalid');
  if(u.cache.has(q))return u.cache.get(q);if(q<=u.seq)return reply(false,'older-intent');u.seq=q;pulse();let ok=false,reason='invalid-intent';
  if(req.op==='pose'){
   const pose=poseKind(req.pose);
   if(pose==='stand'){stand(pid,u);ok=true}
   else if(act(pose)&&valid(req.assetId,pose)){const id=req.assetId,who=owners.get(id),a=anchorOf(req.anchor);
    if(req.anchor!=null&&!a)reason='invalid-anchor';
    else if(who&&who!==pid)reason='occupied';
    else{if(u.pose!==pose||u.assetId!==id||JSON.stringify(u.anchor)!==JSON.stringify(a)){stand(pid,u);owners.set(id,pid);Object.assign(u,{pose,assetId:id,anchor:a});rev++}ok=true}
   }
  }else if(req.op==='door'&&valid(req.assetId,'door')&&[-1,0,1].includes(req.target)){
   const id=req.assetId,tar=req.target,amp=num(req.swing)?clip(Math.abs(req.swing),.02,Math.PI):1,ms=num(req.unitMs)?clip(req.unitMs,100,4000):560;let d=doors.get(id);
   if(!d&&tar===0)ok=true;else{
    if(!d){d={from:0,target:0,at:now(),unitMs:ms,swing:amp,holds:new Map()};doors.set(id,d)}
    if(tar===0){releaseDoor(pid,d);if(!d.holds.size)change(d,0,clip(d.swing/1.38*1000,100,4000));ok=true}
    else{const other=[...d.holds.keys()].some(k=>k!==pid);if(!d.holds.size)d.swing=amp;if(req.held!==false)d.holds.set(pid,now()+(num(req.holdMs)?clip(req.holdMs,250,5000):3000));
     if(!other||!d.target)change(d,tar,ms);ok=true}
   }
  }const ans=reply(ok,ok?'ok':reason);u.cache.set(q,ans);if(u.cache.size>32)u.cache.delete(u.cache.keys().next().value);return ans
 }
 function snapshot(){pulse();const n=now(),pp=[...users].map(([id,u])=>[id,u.pose,u.assetId,u.anchor]),dd=[...doors].map(([id,d])=>[id,+doorPhase(d,n).toFixed(5),d.target,d.unitMs,d.swing,Math.max(0,...[...d.holds.values()].map(e=>Math.max(0,e-n)))]);return {session,rev,series:++series,pp,dd}}
 function observe(id,angle,target){const d=doors.get(id);if(!d||!num(angle)||!num(target)||Math.abs(target-d.target*d.swing)>.07||Math.abs(angle)>d.swing+.04)return false;
  const p=clip(angle/d.swing,-1,1);if(Math.abs(p-doorPhase(d,now()))*d.swing<.065)return false;d.from=p;d.at=now();rev++;return true}
 return {session,add,remove,execute,snapshot,pulse,observe,get revision(){return rev},ownerOf:id=>owners.get(id)??null}
}
// Chunk messages well below the previous room's receive budget even with long asset names.
// Each full frame includes only non-settled-closed doors; reassembly is atomic & order-independent.
export function splitFrame(f){
 const parts=[{pp:[],dd:[]}];let used=0;for(const [k,rows] of [['pp',f.pp],['dd',f.dd]])for(const row of rows){
  const n=JSON.stringify(row).length+1;if(used+n>2600){parts.push({pp:[],dd:[]});used=0}parts.at(-1)[k].push(row);used+=n}
 return parts.map((v,i)=>({t:'v9s',v:1,s:f.session,r:f.rev,f:f.series,i,n:parts.length,...v}))
}
export function createRoomReplica({now=clock,onChange=()=>{}}={}){
 let session=null,rev=-1,latest=0,last=null;let people=new Map(),doors=new Map();const inflight=new Map();
 function reset(s=null){session=s;rev=-1;latest=0;last=null;people=new Map();doors=new Map();inflight.clear();onChange()}
 function ingest(m){if(!m||m.t!=='v9s'||m.v!==1||!idOK(m.s)||!safeSeq(m.f)||!Number.isSafeInteger(m.r)||m.r<0||!Number.isInteger(m.n)||m.n<1||m.n>4096||!Number.isInteger(m.i)||m.i<0||m.i>=m.n||!Array.isArray(m.dd)||!Array.isArray(m.pp)||m.pp.length>8||m.dd.length>300)return false;
  if(session!==null&&m.s!==session)return false;if(m.f<=latest||m.r<rev)return false;if(session===null)session=m.s;
  let slot=inflight.get(m.f);if(!slot){slot={n:m.n,r:m.r,parts:new Map()};inflight.set(m.f,slot);if(inflight.size>5)inflight.delete(Math.min(...inflight.keys()))}
  if(slot.n!==m.n||slot.r!==m.r)return false;slot.parts.set(m.i,m);if(slot.parts.size!==slot.n)return false;
  const ppl=new Map(),ds=new Map(),n=now();for(let j=0;j<slot.n;j++){
   const part=slot.parts.get(j);
   for(const [id,pose,assetId,anchor] of part.pp){if(!idOK(id)||poseKind(pose)!==pose||ppl.has(id)||ppl.size>=8)return false;const a=anchorOf(anchor);if((pose==='stand'&&(assetId!=null||anchor!=null))||(pose!=='stand'&&(!idOK(assetId)||(anchor!=null&&!a))))return false;ppl.set(id,{pose,assetId,anchor:a})}
   for(const [id,from,target,ms,swing,holdMs] of part.dd){if(!idOK(id)||!num(from)||Math.abs(from)>1.001||![-1,0,1].includes(target)||!num(ms)||ms<100||ms>4000||!num(swing)||swing<=0||swing>Math.PI||!num(holdMs)||holdMs<0||holdMs>5100)return false;
    const old=doors.get(id);let phase=clip(from,-1,1);if(old&&old.target===target){const local=doorPhase(old,n);phase=target>=local?Math.max(phase,local):Math.min(phase,local)}
    ds.set(id,{from:phase,target,at:n,unitMs:ms,swing,holdEnd:n+holdMs})}
  }people=ppl;doors=ds;const changed=rev!==slot.r;rev=slot.r;latest=m.f;for(const q of inflight.keys())if(q<=latest)inflight.delete(q);last={session,revision:rev,frame:latest};if(changed)onChange();return true
 }
 return {reset,ingest,get session(){return session},get revision(){return rev},get ready(){return !!last},pose:id=>people.get(id)??null,ownerOf:assetId=>{for(const [id,u]of people)if(u.assetId===assetId)return id;return null},door:id=>{const d=doors.get(id);return d?{phase:doorPhase(d,now()),target:d.target,unitMs:d.unitMs,swing:d.swing,hold:Math.max(0,d.holdEnd-now())/1000}:null},state:()=>({session,revision:rev,people:[...people].map(([id,v])=>({id,...v})),doors:[...doors].map(([assetId,d])=>({assetId,phase:doorPhase(d,now()),target:d.target,unitMs:d.unitMs,swing:d.swing,hold:Math.max(0,d.holdEnd-now())/1000}))})}
}
