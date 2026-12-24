import {filter36,makeChat36} from './chat37.mjs';
import {mountChat37} from './panel37.mjs';
import {makeUI} from '../../modules/remote/ui.js';
import {createInteractionLink} from './link.mjs';
import {normalizePose as pose,acceptPose,drawRemoteFurniture} from './motion.mjs';
export {furnitureAssetKey,doorAssetKey,createInteractionLink} from './link.mjs';
const LIMIT=8,HZ=12,ROOM=/^\d{6}$/,PFX='mzu-campus-v9-',ACTIONS=new Set(['idle','walk','run','jump','crouch','slide']);
const rnd=()=>crypto.getRandomValues(new Uint32Array(1))[0],genCode=()=>String(rnd()%1000000).padStart(6,'0');
const cleanName=s=>Array.from(filter36(String(s||'旅伴').replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,'').trim())).slice(0,16).join('')||'旅伴';
// Position packets carry animation phase separately from host-issued seat/bed leases.
let lib=null;const load=()=>{if(window.Peer)return Promise.resolve(window.Peer);if(!lib)lib=new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=new URL('../../modules/remote/vendor/peerjs-1.5.5.min.js',import.meta.url);s.onload=()=>window.Peer?resolve(window.Peer):reject(Error('联机组件初始化失败'));s.onerror=()=>{lib=null;reject(Error('联机组件载入失败'))};document.head.append(s)});return lib};
export function createMultiplayer({THREE,scene,localState=()=>null,uiRoot=null,ui=true,canTalk=()=>true,acceptAsset,loadPeer=load}={}){
 const bus=new EventTarget(),avatars=new Map(),roster=new Map(),peers=new Map();let me='',room='',mode='',state='idle',message='尚未连接',previous=null,peer=null,handle=null,epoch=0,timer=0,disposed=false;
 let localSeq=0,rosterSeq=0,seenRoster=0;
 const info=()=>({state,message,room,me,mode,previous:!!previous,hostMode:mode==='host',peerCount:peers.size,players:[...roster].map(([id,v])=>({id,...v}))});
 const notify=(txt,st)=>{message=txt;if(st)state=st;bus.dispatchEvent(new CustomEvent('status',{detail:info()}))};const on=(name,fn)=>{const f=e=>fn(e.detail);bus.addEventListener(name,f);return ()=>bus.removeEventListener(name,f)};
 const send=(c,val)=>{if(c.open&&(c.dataChannel?.bufferedAmount||0)<32768){try{c.send(JSON.stringify(val));return true}catch{}}return false};
 const chat=makeChat36({info,peers,roster,send,publish:detail=>bus.dispatchEvent(new CustomEvent('chat',{detail}))});
 let tray=null;
 const shared=createInteractionLink({acceptAsset,sendTo(id,m){const c=peers.get(id);return !!c&&send(c,m)}});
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
   const swing=moving?Math.sin(a.phase)*.35:0;a.legs[0].rotation.x=swing;a.legs[1].rotation.x=-swing;a.arms[0].rotation.x=-swing;a.arms[1].rotation.x=swing;drawRemoteFurniture(THREE,a,o,shared.api.poseOf(pid),dt);
 }
 function dropAvatar(pid){const a=avatars.get(pid);if(!a)return;scene.remove(a.group);a.parts.forEach(p=>p.geometry.dispose());[a.mat,a.accent,a.tex,a.spriteMat].forEach(x=>x.dispose());avatars.delete(pid);}


 let joiningReject=null;
 function cleanup(){chat.reset();epoch++;localSeq=rosterSeq=seenRoster=0;shared.reset();if(joiningReject){const f=joiningReject;joiningReject=null;f(Error('已断开连接'))}clearInterval(timer);timer=0;for(const c of peers.values())try{c.close()}catch{}peers.clear();if(peer)try{peer.destroy()}catch{}peer=null;for(const id of avatars.keys())dropAvatar(id);roster.clear();me='';room='';mode='';}
 function leave(){cleanup();notify('已离开房间','idle')}
 function fail(txt){cleanup();notify(txt,'disconnected')}
 const snapshot=()=>({t:'all',chatRoom:chat.session(),syncSeq:++rosterSeq,rows:[...roster].slice(0,LIMIT).map(([id,{name,pose}])=>({id,name,pose}))});
 function put(self,pos){const row=roster.get(self);if(row)row.pose=acceptPose(row.pose,pos)}
 function pulse(){shared.advance();if(!me||(!peer&&!peers.size))return;const raw=localState(),pos=raw?pose({...raw,poseSeq:++localSeq}):null;if(pos)put(me,pos);if(mode==='host'){for(const c of peers.values())if(c.open&&roster.has(c.peer))send(c,snapshot())}else if(pos){let c=peers.get(PFX+room);if(c?.open)send(c,{t:'p',p:pos})}}
 function openClient(P,id,e){return new Promise((resolve,reject)=>{let p;try{p=new P(id,{host:'0.peerjs.com',port:443,path:'/',secure:true,debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}],iceTransportPolicy:'all'}})}catch(x){reject(x);return}peer=p;let opened=false,t=setTimeout(()=>{finish();reject(Error('握手服务连接超时'))},14000);
   function finish(){clearTimeout(t);if(joiningReject===cancel)joiningReject=null}function cancel(x){finish();reject(x)}joiningReject=cancel;
   p.on('open',()=>{if(e!==epoch)return;opened=true;finish();resolve(p)});p.on('error',x=>{if(e!==epoch)return;const msg=({['unavailable-id']:'房间号已占用',network:'连接握手服务失败','server-error':'握手服务无响应','peer-unavailable':'未找到房间，请核对房间号'})[x.type]||'远程联机连接失败';if(!opened){finish();reject(Object.assign(Error(msg),{kind:x.type}));}else if(mode==='guest'&&state!=='connected'){const cb=joiningReject;if(cb)cb(Error(msg))}else if(x.type!=='peer-unavailable')notify(msg)});p.on('disconnected',()=>{if(e===epoch&&opened){if(state==='connected'||state==='ready')notify('握手服务暂时离线；既有直连继续')}});})}
 function attach(c,e){if(e!==epoch||mode!=='host'){c.close();return}if(peers.has(c.peer)||peers.size>=LIMIT-1||!/^mzu-campus-guest-[a-z0-9]{12,36}$/.test(c.peer)){c.on('open',()=>{send(c,{t:'reject'});setTimeout(()=>c.close(),140)});return}
  peers.set(c.peer,c);let dead=false;const pending=setTimeout(()=>{if(!roster.has(c.peer))c.close()},16000);
  const close=()=>{clearTimeout(pending);if(dead||e!==epoch)return;dead=true;if(peers.get(c.peer)===c)peers.delete(c.peer);roster.delete(c.peer);chat.leave(c.peer);shared.leave(c.peer);dropAvatar(c.peer);notify('旅伴已离开','ready')};c.on('close',close);c.on('error',close);
  c.on('data',str=>{if(e!==epoch||dead||typeof str!=='string'||str.length>7000)return;let m;try{m=JSON.parse(str)}catch{return}if(chat.read(c,m))return;if(roster.has(c.peer)&&shared.receive(c.peer,m))return;if(m?.t==='name'&&!roster.has(c.peer)){clearTimeout(pending);roster.set(c.peer,{name:cleanName(m.n),pose:null});send(c,snapshot());shared.join(c.peer);notify('旅伴已加入','ready')}else if(m?.t==='p'&&roster.has(c.peer)){let p=pose(m.p);if(p)put(c.peer,p)}})}
 async function host(n='旅伴'){leave();if(disposed)throw Error('联机组件已退出');let P=await loadPeer();for(let i=0;i<4;i++){cleanup();const e=epoch,path=genCode();room=path;mode='host';me=PFX+room;notify('正在建立房间','connecting');try{let p=await openClient(P,me,e);if(e!==epoch)throw Error('建房已取消');roster.set(me,{name:cleanName(n),pose:pose(localState())});chat.start([rnd(),rnd(),rnd(),rnd()].map(v=>v.toString(16).padStart(8,'0')).join(''));shared.beginHost(me);p.on('connection',c=>attach(c,e));previous={mode,room};timer=setInterval(pulse,1000/HZ);notify('房间已开启','ready');return room}catch(x){if(e!==epoch)throw x;if(x.kind==='unavailable-id'&&i<3)continue;fail(x.message);throw x}}}
 async function join(code,n='旅伴'){if(!ROOM.test(String(code)))throw Error('房间码须为六位数字');leave();if(disposed)throw Error('联机组件已退出');const e=epoch,P=await loadPeer();if(e!==epoch)throw Error('已取消加入');room=String(code);mode='guest';me='mzu-campus-guest-'+[rnd(),rnd(),rnd()].map(v=>v.toString(36).padStart(7,'0')).join('');shared.beginGuest(me,PFX+room);notify('正在连接房主','connecting');
  try{const p=await openClient(P,me,e);if(epoch!==e)throw Error('已取消加入');await new Promise((resolve,reject)=>{const c=p.connect(PFX+room,{reliable:true,serialization:'json'});peers.set(c.peer,c);let ready=false;const t=setTimeout(()=>cancel(Error('无法直连房主，请更换网络后重试')),18000);
   function stop(){clearTimeout(t);if(joiningReject===cancel)joiningReject=null}function cancel(x){stop();reject(x)}joiningReject=cancel;
   c.on('open',()=>{if(e===epoch)send(c,{t:'name',n:cleanName(n)})});c.on('data',str=>{if(e!==epoch||typeof str!=='string'||str.length>12000)return;let m;try{m=JSON.parse(str)}catch{return}if(chat.read(c,m))return;if(shared.receive(c.peer,m))return;if(m?.t==='reject'){cancel(Error('房间已满，或已存在相同连接'));return}if(m?.t!=='all'||!Array.isArray(m.rows)||m.rows.length>LIMIT)return;if(!Number.isSafeInteger(m.syncSeq)||m.syncSeq<=seenRoster)return;const rows=new Map();for(const r of m.rows){if(!r||typeof r.id!=='string'||r.id.length>60)continue;rows.set(r.id,{name:cleanName(r.name),pose:acceptPose(roster.get(r.id)?.pose,r.pose)})}if(!rows.has(me)||!rows.has(c.peer))return;seenRoster=m.syncSeq;for(const id of roster.keys())if(!rows.has(id)){dropAvatar(id);chat.leave(id)};const changed=rows.size!==roster.size;roster.clear();for(const [id,val] of rows)roster.set(id,val);if(!ready){chat.start(m.chatRoom);ready=true;stop();previous={room,mode};timer=setInterval(pulse,1000/HZ);notify('已连接房间','connected');resolve()}else if(changed)notify('成员已更新','connected')});
   const lost=()=>{if(e!==epoch)return;if(!ready)cancel(Error('房主未能建立直连'));else fail('与房主连接已断开')};c.on('close',lost);c.on('error',lost)});return room}catch(x){if(epoch===e)fail(x.message);throw x}}
 function tick(dt){for(const [id,row] of roster)if(id!==me)avatar(id,row,dt)}
 const api={post:chat.post,open:()=>{tray?.close();handle?.open()},host,join,leave,rejoin:n=>previous?.mode==='guest'?join(previous.room,n):host(n),status:info,on,tick,avatarState(pid){const a=avatars.get(pid);return a?{...a.group.userData.v9Motion,root:a.group.position.toArray(),yaw:a.group.rotation.y,bodyPitch:a.body.rotation.x,faceUp:new THREE.Vector3(0,0,-1).applyQuaternion(a.body.quaternion).y,arms:a.arms.map(m=>m.rotation.x)}:null},interactions:shared.api,dispose(){disposed=true;leave();shared.api.dispose();tray?.dispose();tray=null;handle?.dispose();handle=null}};
 if(ui){handle=makeUI(api,uiRoot,ui==='external');tray=mountChat37(api,uiRoot,canTalk)}return api
}
