// Campus tour peer protocol v1. No analytics, accounts, media, remote libraries, or public STUN by default.
import {makeUI} from './ui.js';
const VER=1, LIMIT=8, HZ=12, ACTIONS=new Set(['idle','walk','run','jump','crouch','slide']);
const ids=/^[a-f0-9]{16}$/, roomRe=/^[A-Z2-9]{6}$/;
const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,'0')).join('');
const code=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('');
const nameOf=s=>Array.from(String(s||'校园旅伴').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,16).join('')||'校园旅伴';
const pose=o=>{if(!o||!ACTIONS.has(o.action)||![o.x,o.y,o.z,o.yaw].every(n=>Number.isFinite(n)&&Math.abs(n)<100000))return null;const r=n=>Math.round(n*1000)/1000;return {x:r(o.x),y:r(o.y),z:r(o.z),yaw:r(o.yaw%(2*Math.PI)),action:o.action};};
const pack=o=>'CW1.'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const unpack=s=>{s=String(s).trim();if(!s.startsWith('CW1.')||s.length>48000)throw Error('不是校园漫游的有效分享码');let v;try{v=JSON.parse(decodeURIComponent(escape(atob(s.slice(4)))))}catch{throw Error('分享码不完整')};if(v?.v!==VER||!roomRe.test(v?.room)||!ids.test(v?.h)||!ids.test(v?.p)||v.h===v.p||!v?.desc||!['offer','answer'].includes(v.desc.type)||typeof v.desc.sdp!=='string'||v.desc.sdp.length>24000)throw Error('分享码版本、房间或内容不匹配');return v;};
const ERR={room_closed:'房间已关闭或已过期',room_full:'房间已满（8 人）',lease_expired:'连接已过期，请重新加入',busy:'房间繁忙，请稍后再试',not_found:'此网页未启用局域网房间服务，请用手动邀请'};
const desc=async(pc,op)=>{await pc.setLocalDescription(await pc[op]());if(pc.iceGatheringState!=='complete'){await new Promise(resolve=>{let t;const end=()=>{clearTimeout(t);pc.removeEventListener('icegatheringstatechange',f);resolve()};const f=()=>{if(pc.iceGatheringState==='complete')end()};pc.addEventListener('icegatheringstatechange',f);t=setTimeout(end,7000);f()})}if(!pc.localDescription)throw Error('未能生成连接描述');return {type:pc.localDescription.type,sdp:pc.localDescription.sdp};};
export function createMultiplayer({THREE,scene,localState=()=>null,uiRoot=null,ui=true,iceServers=[],signalPath='/_p2p'}={}){
 const peers=new Map(), avatars=new Map(), roster=new Map(), bus=new EventTarget();
 let me='',host='',room='',mode='',nickname='校园旅伴',previous='',lease=null,pollTimer=0,ticker=0,epoch=0,seq=0,lastSnap=-1,notice='',gone=false,uiHandle=null,joining=false,backoff=0,retryAt=0,signalBusy=false;
 let nextAvatarFrame=0;
 const emit=(t,detail)=>bus.dispatchEvent(new CustomEvent(t,{detail}));
 const status=(text)=>{notice=text;emit('status',info())};
 const hostMode=()=>!!me&&me===host;
 const info=()=>({version:VER,room,me,host,mode,hostMode:hostMode(),nickname,players:[...roster].map(([id,p])=>({id,name:p.name,pose:p.pose})),peerCount:[...peers.values()].filter(p=>p.ready).length,message:notice,previous,available:typeof RTCPeerConnection!=='undefined'});
 const check=()=>{if(gone)throw Error('模块已卸载');if(typeof RTCPeerConnection==='undefined')throw Error('当前浏览器不能建立 WebRTC 连接，请用受支持的浏览器或 HTTPS');};
 const api=async(op,body,abort)=>{const res=await fetch(signalPath.replace(/\/$/,'')+'/'+op,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'same-origin',cache:'no-store',signal:abort||AbortSignal.timeout(6000)});let d;try{d=await res.json()}catch{throw Error(ERR.not_found)}if(!res.ok){const e=Error(ERR[d.error]||d.error);e.code=d.error;throw e}return d;};
 const send=(p,o)=>{if(!p?.dc||p.dc.readyState!=='open'||p.dc.bufferedAmount>32768)return false;try{p.dc.send(JSON.stringify({v:VER,r:room,...o}));return true}catch{return false}};
 const start=(n,h,m,rr)=>{check();me=n;host=h;mode=m;room=rr;seq=0;lastSnap=-1;backoff=0;retryAt=0;roster.set(me,{name:nickname,pose:null});ticker=setInterval(pulse,1000/HZ);status(m==='manual'?'手动邀请模式':'等待直连');};
 function avatar(pid,row,dt){
   if(!THREE||!scene||!row.pose)return;
   let a=avatars.get(pid);
   if(!a){const group=new THREE.Group(),body=new THREE.Group();group.name='校园旅伴-'+pid.slice(-4);group.userData.visualOnly=true;group.userData.noCollision=true;group.add(body);
     const mat=new THREE.MeshStandardMaterial({color:0xdbebed,roughness:.82}),accent=new THREE.MeshStandardMaterial({color:0x668898,roughness:.78}),parts=[];
     const piece=(geo,m,x,y,z)=>{const mesh=new THREE.Mesh(geo,m);mesh.position.set(x,y,z);mesh.userData.noCollision=true;body.add(mesh);parts.push(mesh);return mesh;};
     piece(new THREE.BoxGeometry(.48,.62,.3),mat,0,1.02,0);piece(new THREE.SphereGeometry(.19,12,8),mat,0,1.54,0);
     const legs=[piece(new THREE.BoxGeometry(.17,.60,.20),accent,-.13,.37,0),piece(new THREE.BoxGeometry(.17,.60,.20),accent,.13,.37,0)];
     const arms=[piece(new THREE.BoxGeometry(.13,.56,.15),mat,-.31,.99,0),piece(new THREE.BoxGeometry(.13,.56,.15),mat,.31,.99,0)];
     const cv=document.createElement('canvas');cv.width=512;cv.height=80;const ctx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv),spriteMat=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false});
     const sprite=new THREE.Sprite(spriteMat);sprite.userData.noCollision=true;sprite.scale.set(2.1,.32,1);sprite.position.y=1.9;group.add(sprite);scene.add(group);group.position.set(row.pose.x,row.pose.y,row.pose.z);group.rotation.y=row.pose.yaw;
     a={group,body,legs,arms,parts,mat,accent,spriteMat,sprite,ctx,tex,label:'',phase:0};avatars.set(pid,a);
   }if(a.label!==row.name){a.label=row.name;a.ctx.clearRect(0,0,512,80);a.ctx.strokeStyle='#223342';a.ctx.lineWidth=8;a.ctx.font='bold 44px sans-serif';a.ctx.textAlign='center';a.ctx.textBaseline='middle';a.ctx.strokeText(row.name,256,40,498);a.ctx.fillStyle='#fff';a.ctx.fillText(row.name,256,40,498);a.tex.needsUpdate=true;}
   const g=a.group,o=row.pose,k=1-Math.exp(-12*Math.max(0,Math.min(.15,dt)));
   if((g.position.x-o.x)**2+(g.position.z-o.z)**2>36)g.position.set(o.x,o.y,o.z);
   else{g.position.x+=(o.x-g.position.x)*k;g.position.y+=(o.y-g.position.y)*k;g.position.z+=(o.z-g.position.z)*k;}
   g.rotation.y+=Math.atan2(Math.sin(o.yaw-g.rotation.y),Math.cos(o.yaw-g.rotation.y))*k;
   const crouched=o.action==='slide'||o.action==='crouch';a.body.scale.y=crouched?.64:1;a.sprite.position.y=crouched?1.36:1.9;
   a.body.rotation.x=o.action==='slide'?.38:0;const moving=o.action==='run'||o.action==='walk';a.phase+=dt*(o.action==='run'?11:7);
   const swing=moving?Math.sin(a.phase)*.35:0;a.legs[0].rotation.x=swing;a.legs[1].rotation.x=-swing;a.arms[0].rotation.x=-swing;a.arms[1].rotation.x=swing;
 }
 function dropAvatar(pid){const a=avatars.get(pid);if(!a)return;scene.remove(a.group);a.parts.forEach(p=>p.geometry.dispose());[a.mat,a.accent,a.tex,a.spriteMat].forEach(x=>x.dispose());avatars.delete(pid);}
 function cleanPeer(pid,why){const p=peers.get(pid);if(!p)return;peers.delete(pid);clearTimeout(p.expiry);try{p.dc?.close();p.pc.close()}catch{}roster.delete(pid);dropAvatar(pid);
   if(me&&pid===host&&!hostMode()){for(const [i] of roster){if(i!==me){roster.delete(i);dropAvatar(i)}}
     if(mode==='lan'){retryAt=Date.now()+Math.min(12000,1000*2**Math.min(4,backoff++));status('直连中断，正在尝试重新连接');}else status('连接中断，双方请重新交换邀请及应答码');
   }else if(me)status(why||'旅伴已离开');
 }
 function leave(silent=false){const l=lease;epoch++;clearTimeout(pollTimer);clearInterval(ticker);const isLan=mode==='lan';me='';host='';room='';mode='';lease=null;retryAt=0;signalBusy=false;joining=false;
   for(const i of [...peers.keys()])cleanPeer(i);for(const i of avatars.keys())dropAvatar(i);roster.clear();
   if(l&&isLan)api('leave',l).catch(()=>{});if(!silent)status('已离开房间');
 }
 function onPacket(p,txt){
  if(typeof txt!=='string'||txt.length>4600)return;
  const now=performance.now();if(now-p.window>1000){p.window=now;p.count=0}if(++p.count>36)return;
  let m;try{m=JSON.parse(txt)}catch{return}if(!m||m.v!==VER||m.r!==room||typeof m.t!=='string')return;
  if(hostMode()){
   if(m.t==='hello'&&!p.ready&&m.id===p.pid&&typeof m.n==='string'){p.ready=true;clearTimeout(p.expiry);roster.set(p.pid,{name:nameOf(m.n),pose:null});send(p,{t:'ok',id:me,n:nickname});status('已与旅伴建立直连');return;}
   if(m.t==='pose'&&p.ready&&Number.isSafeInteger(m.s)&&m.s>p.seq){const po=pose(m.p);if(po){p.seq=m.s;roster.get(p.pid).pose=po;}}
  }else if(p.pid===host){
   if(m.t==='ok'&&m.id===host){p.ready=true;backoff=0;clearTimeout(p.expiry);roster.set(host,{name:nameOf(m.n),pose:null});status('已与房主建立直连');return;}
   if(m.t==='scene'&&p.ready&&Number.isSafeInteger(m.s)&&m.s>lastSnap&&Array.isArray(m.rows)&&m.rows.length<=LIMIT){
     const members=new Map();for(const r of m.rows){if(!r||!ids.test(r.id)||members.has(r.id)||typeof r.n!=='string')return;const po=r.p==null?null:pose(r.p);if(r.p!=null&&!po)return;members.set(r.id,{name:nameOf(r.n),pose:po});}
     if(!members.has(host)||!members.has(me))return;lastSnap=m.s;const differs=[...roster.keys()].sort().join(',')!==[...members.keys()].sort().join(',');
     for(const [i] of roster){if(!members.has(i)){roster.delete(i);dropAvatar(i)}}for(const [i,r] of members){if(i!==me)roster.set(i,r)}if(differs)emit('status',info());
   }
  }
 }
 function peer(pid,initiator){if(peers.has(pid))cleanPeer(pid,'重建直连');if(peers.size>=LIMIT-1)throw Error(ERR.room_full);
  const pc=new RTCPeerConnection({iceServers});const p={pid,pc,dc:null,ready:false,window:0,count:0,seq:-1};peers.set(pid,p);
  const bind=dc=>{if(dc.label!=='campus-v1'||p.dc){dc.close();return}p.dc=dc;dc.onmessage=e=>{if(peers.get(pid)===p)onPacket(p,e.data)};let opened=false;dc.onopen=()=>{if(opened||peers.get(pid)!==p)return;opened=true;if(!hostMode())send(p,{t:'hello',id:me,n:nickname})};if(dc.readyState==='open')queueMicrotask(()=>dc.onopen?.());dc.onclose=()=>{if(peers.get(pid)===p)cleanPeer(pid)};};
  pc.onconnectionstatechange=()=>{if(peers.get(pid)===p&&['failed','closed'].includes(pc.connectionState))cleanPeer(pid);};
  pc.ondatachannel=e=>bind(e.channel);if(initiator)bind(pc.createDataChannel('campus-v1',{ordered:true}));
  p.expiry=setTimeout(()=>{if(peers.get(pid)===p&&!p.ready)cleanPeer(pid,'邀请过期，可重新邀请')},mode==='manual'?300000:26000);return p;
 }
 function pulse(){if(!me)return;let po=null;try{po=pose(localState?.())}catch{}const mine=roster.get(me);if(mine&&po)mine.pose=po;
  if(hostMode()){const rows=[...roster].map(([id,r])=>({id,n:r.name,p:r.pose}));const snap={t:'scene',s:++seq,rows};for(const p of peers.values())if(p.ready)send(p,snap);}
  else{const p=peers.get(host);if(p?.ready&&po)send(p,{t:'pose',s:++seq,p:po});if(mode==='lan'&&retryAt&&Date.now()>retryAt&&!signalBusy&&!p){retryAt=0;makeOffer(epoch).catch(()=>{if(mode==='lan'&&!peers.has(host))retryAt=Date.now()+5000})}}
 }
 async function makeOffer(e){if(!lease||hostMode()||e!==epoch)return;signalBusy=true;let p;try{p=peer(host,true);const d=await desc(p.pc,'createOffer');if(e===epoch)await api('send',{...lease,to:host,desc:d});}catch(err){if(e===epoch&&peers.get(host)===p)cleanPeer(host);throw err;}finally{if(e===epoch)signalBusy=false;}}
 async function poll(e){if(e!==epoch||!lease)return;try{const {items}=await api('poll',lease);if(e!==epoch)return;
   for(const m of (items||[])){if(e!==epoch)break;if(!ids.test(m.from)||m.from===me)continue;try{
     if(hostMode()&&m.desc?.type==='offer'){const p=peer(m.from,false);await p.pc.setRemoteDescription(m.desc);const d=await desc(p.pc,'createAnswer');if(e===epoch)await api('send',{...lease,to:m.from,desc:d});}
     else if(m.from===host&&m.desc?.type==='answer'){const p=peers.get(host);if(p&&p.pc.signalingState==='have-local-offer')await p.pc.setRemoteDescription(m.desc);}
   }catch{/* ignore expired handshake */}}
  }catch(err){if(e!==epoch)return;if(['room_closed','lease_expired'].includes(err.code)){if(!hostMode()&&!info().peerCount){leave(true);status('房间已关闭；房主还在线可重新加入');return;} if(info().peerCount){lease=null;status('信令已过期；现有直连仍可用，不能再新增旅伴');return;}}}
  if(e===epoch&&lease)pollTimer=setTimeout(()=>poll(e),650);
 }
 async function lan(op,c,n){check();if(joining)throw Error('正在建立房间，请稍候');let roomCode=String(c||'').trim().toUpperCase();if(op==='join'&&!roomRe.test(roomCode))throw Error('请输入六位房间码');
  leave(true);joining=true;nickname=nameOf(n);const e=epoch;try{const res=await api(op,op==='join'?{room:roomCode}:{});if(e!==epoch){api('leave',res).catch(()=>{});return;}
  lease=res;start(res.id,res.host,'lan',res.room);previous=res.room;poll(e);if(!hostMode())await makeOffer(e);else status('房间已建立，等待旅伴');return info();
  }catch(err){if(e===epoch){leave(true);status(err.message)}throw err;}finally{if(e===epoch)joining=false;}}
 function manualHost(n){check();if(!hostMode()||mode!=='manual'){leave(true);nickname=nameOf(n);const i=id();start(i,i,'manual',code())}}
 async function invite(n){manualHost(n);const h=host,rr=room,e=epoch,pid=id(),p=peer(pid,true);try{const d=await desc(p.pc,'createOffer');if(e!==epoch)throw Error('房间已更换');return pack({v:VER,h,p:pid,room:rr,desc:d});}catch(err){if(e===epoch)cleanPeer(pid);throw err;}}
 async function answer(s,n){check();const o=unpack(s);if(o.desc.type!=='offer')throw Error('请粘贴房主给的邀请，不是应答');leave(true);nickname=nameOf(n);start(o.p,o.h,'manual',o.room);const p=peer(host,false),e=epoch;try{await p.pc.setRemoteDescription(o.desc);const d=await desc(p.pc,'createAnswer');if(e!==epoch)throw Error('房间已更换');return pack({...o,desc:d});}catch(err){if(e===epoch)leave();throw err;}}
 async function accept(s){const o=unpack(s);const p=peers.get(o.p);if(!hostMode()||mode!=='manual'||o.h!==me||o.room!==room||o.desc.type!=='answer'||!p||p.pc.signalingState!=='have-local-offer')throw Error('应答与当前待加入的旅伴不匹配');await p.pc.setRemoteDescription(o.desc);}
 function tick(dt=1/60){if(!me)return;dt=Number.isFinite(dt)?Math.min(.2,Math.max(0,dt)):0;for(const [i,r] of roster)if(i!==me)avatar(i,r,dt);}
 async function routes(){const out=[];for(const [i,p] of peers){const stats=await p.pc.getStats();let pair;stats.forEach(s=>{if(s.type==='transport'&&s.selectedCandidatePairId)pair=stats.get(s.selectedCandidatePairId)});if(!pair)stats.forEach(s=>{if(s.type==='candidate-pair'&&s.nominated&&s.state==='succeeded')pair=s});const l=stats.get(pair?.localCandidateId),r=stats.get(pair?.remoteCandidateId);out.push({id:i,connection:p.pc.connectionState,local:l?.candidateType??null,remote:r?.candidateType??null,protocol:l?.protocol??null,sent:pair?.bytesSent||0,received:pair?.bytesReceived||0})}return out;}
 const apiOut={host:n=>lan('create','',n),join:(c,n)=>lan('join',c,n),rejoin:(n)=>lan('join',previous,n??nickname),invite,answer,accept,leave,tick,update:tick,status:info,routes,on:(event,fn)=>{const cb=e=>fn(e.detail);bus.addEventListener(event,cb);return()=>bus.removeEventListener(event,cb)},open:()=>uiHandle?.open(),dispose:()=>{leave(true);gone=true;uiHandle?.dispose();window.removeEventListener('pagehide',bye)}};
 const bye=()=>leave(true);window.addEventListener('pagehide',bye);if(ui)uiHandle=makeUI(apiOut,uiRoot,ui==='external');return apiOut;
}
