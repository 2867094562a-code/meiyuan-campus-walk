import {blockedPhrases} from './words37.mjs';
const clean=x=>x.normalize('NFKC').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu,'').trim();
const gap='[\\p{Zs}._·\\-/]{0,2}';
const rules=blockedPhrases.map(w=>clean(w).replaceAll(' ','')).sort((a,b)=>b.length-a.length).map(w=>{
 if(!/^[\p{L}\p{N}]+$/u.test(w))throw Error('词表只允许文字、数字及空格');
 const word=Array.from(w).join(gap);
 return /^[a-z]/i.test(w)?'(?<![a-z0-9_])'+word+'(?![a-z0-9_])':word;
});
const matcher=new RegExp(rules.join('|'),'giu');
export function filter36(raw){
 if(typeof raw!=='string'||raw.length>480||/[\ud800-\udfff]/u.test(raw))return '';
 const x=clean(raw);if(!x||[...x].length>120)return '';
 return x.replace(matcher,part=>'*'.repeat([...part].length));
}
// Author is determined by the room host from the active connection. Nicknames are not authenticated identities.
export function makeChat36({info,peers,roster,send,publish,now=()=>performance.now()}){
 let session='',serial=0,highest=0,lastSend=0,nextLabel=0;
 const gates=new Map(),from=new Map(),labels=new Map(),remoteLabels=new Map();
 function reset(){gates.clear();from.clear();remoteLabels.clear();labels.clear();nextLabel=0;session='';serial=highest=lastSend=0;publish(null)}
 function start(k){if(!session&&typeof k==='string'&&/^[a-z0-9-]{10,52}$/i.test(k))session=k}
 function leave(id){gates.delete(id);gates.delete('echo/'+id);from.delete(id);labels.delete(id);remoteLabels.delete(id)}
 const live=x=>session&&x.room&&x.me&&(x.state==='connected'||x.state==='ready')&&roster.has(x.me);
 function throttle(who,consume=true){
  const n=now(),a=(gates.get(who)||[]).filter(t=>n-t<5000);
  if(a.length>=4)return false;
  if(consume){a.push(n);gates.set(who,a)}return true
 }
 function display(id,number,text){
  publish({self:id===info().me,author:filter36(roster.get(id)?.name)||'旅伴',number,text});
 }
 function fanout(id,text){
  const x=info();if(!labels.has(id))labels.set(id,id===x.me?0:++nextLabel);
  const pkt={t:'say36',v:1,room:x.room,session,id,number:labels.get(id),seq:++serial,text};
  let ok=0,miss=0;
  for(const [pid] of roster){
   if(pid===x.me)continue;
   const c=peers.get(pid);
   try{if(c?.open&&send(c,pkt))ok++;else miss++}catch{miss++}
  }
  if(id===x.me && ok===0)return miss?'消息未送出，请检查房间连接':'尚无其他在线成员';
  display(id,pkt.number,text);
  return miss?'部分成员未收到，请检查连接':'';
 }
 function post(raw){
  const x=info();if(!live(x))return '该房间暂不支持聊天';
  const text=filter36(raw);if(!text)return '请输入 1 至 120 个字';
  if(!throttle(x.me,false))return '发送太快，请稍等';
  if(x.mode==='host'){if(!peers.size)return '等待旅伴加入后再发送';const failed=fanout(x.me,text);if(failed){if(failed.startsWith('部分'))throttle(x.me);return failed}}
  else{
   const h=peers.get('mzu-campus-v9-'+x.room);
   if(!h||!send(h,{t:'chat36',v:1,room:x.room,session,seq:++lastSend,text}))return '消息未送出，请稍后重试';
  }
  throttle(x.me);return ''
 }
 function read(c,m){
  if(m?.t!=='chat36'&&m?.t!=='say36')return false;
  const x=info();
  if(!live(x)||!c.open||peers.get(c.peer)!==c||!roster.has(c.peer)||m.v!==1||m.session!==session||m.room!==x.room||!Number.isSafeInteger(m.seq)||m.seq<1)return true;
  if(x.mode==='host'){
   if(m.t!=='chat36'||Object.keys(m).length!==6||m.seq<=(from.get(c.peer)||0)||!throttle(c.peer))return true;
   const text=filter36(m.text);if(!text)return true;
   from.set(c.peer,m.seq);fanout(c.peer,text);
  }else{
   if(m.t!=='say36'||Object.keys(m).length!==8||c.peer!=='mzu-campus-v9-'+x.room||!roster.has(m.id)||m.seq<=highest||!Number.isSafeInteger(m.number)||m.number<0||((m.number===0)!==(m.id===c.peer)))return true;
   if(remoteLabels.has(m.id)&&remoteLabels.get(m.id)!==m.number||[...remoteLabels].some(([id,n])=>id!==m.id&&n===m.number))return true;
   const text=filter36(m.text);if(!text||!throttle('echo/'+m.id))return true;
   remoteLabels.set(m.id,m.number);
   highest=m.seq;display(m.id,m.number,text)
  }
  return true
 }
 return {post,read,start,reset,leave,session:()=>session}
}
