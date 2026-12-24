
export const DEFAULT_KEYS={forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',run:'ShiftLeft',jump:'Space',crouch:'ControlLeft',map:'KeyM'};
const LABEL={forward:'前进',back:'后退',left:'左移',right:'右移',run:'跑（按住）',jump:'跳',crouch:'蹲 / 滑铲',map:'地图'};
const defLayout={stick:[21,80,116],run:[72,65,52],jump:[89,69,58],crouch:[87,83,58]};
export function classifyDevice(n=navigator){const ua=n.userAgent||'',platform=n.platform||'';return /Android|iPhone|iPad|iPod|Mobile|IEMobile|Windows Phone|Opera Mini/i.test(ua)||(/Mac/i.test(platform)&&n.maxTouchPoints>1)}
export function loadSettings(){let d={};try{d=JSON.parse(localStorage.getItem('mzu.controls.v2')||'{}')||{}}catch{}let key={...DEFAULT_KEYS},used=new Set();
for(const [name,val] of Object.entries({...DEFAULT_KEYS,...d.key})){if(name in DEFAULT_KEYS&&typeof val==='string'&&val!=='Escape'&&!used.has(val)){key[name]=val;used.add(val)}} 
if(new Set(Object.values(key)).size!==8)key={...DEFAULT_KEYS};const layout={};for(const [id,[x,y,s]] of Object.entries(defLayout)){let p=d.layout?.[id]||[x,y,s];layout[id]=[clamp(p[0],8,92,x),clamp(p[1],18,92,y),clamp(p[2],36,170,s)]}
return {device:['auto','desktop','mobile'].includes(d.device)?d.device:'auto',key,layout,look:clamp(d.look,.35,2.5,1),stick:clamp(d.stick,.6,1.8,1)}}
function clamp(n,a,b,d){return Number.isFinite(+n)?Math.min(b,Math.max(a,+n)):d}
export function createControls({isPlaying,pause,play,toggleMap,onMode,onAdjust}){const $=id=>document.getElementById(id);let cfg=loadSettings(),keys=new Set(),axes=[0,0],actions={run:false,jump:false,crouch:false},binding=null,editing=false,settings=false;
const mobile=()=>cfg.device==='mobile'||cfg.device==='auto'&&classifyDevice();const save=()=>localStorage.setItem('mzu.controls.v2',JSON.stringify(cfg));
const format=s=>s.replace(/^Key/,'').replace(/^Digit/,'').replace('Left',' 左').replace('Right',' 右').replace('Space','空格');
function reset(){keys.clear();axes.fill(0);for(const k in actions)actions[k]=false;$('stick').querySelector('i').style.transform='none'}
function mode(){document.body.classList.toggle('touch',mobile());$('device').value=cfg.device;for(const [name,[x,y,size]] of Object.entries(cfg.layout)){const el=$(name==='stick'?name:'act-'+name);Object.assign(el.style,{left:x+'%',top:y+'%',width:size+'px',height:size+'px',transform:'translate(-50%,-50%)',right:'auto',bottom:'auto'})}}
function updateKeys(){$('bind-list').innerHTML='';for(const [k,label] of Object.entries(LABEL)){const row=document.createElement('div');row.className='bindrow';const span=document.createElement('span');span.textContent=label;let b=document.createElement('button');b.dataset.bind=k;b.textContent=binding===k?'按新键…':format(cfg.key[k]);b.onclick=()=>{binding=k;$('bind-feedback').textContent='按一个新键（Esc 取消）';updateKeys();$('ctrlSettings').focus()};row.append(span,b);$('bind-list').append(row)}}
function display(){mode();updateKeys();$('look-sense').value=cfg.look;$('stick-sense').value=cfg.stick;$('size-id').value=$('size-id').value||'stick';$('size-range').value=cfg.layout[$('size-id').value][2];save()}
function open(){pause();settings=true;$('ctrlSettings').hidden=false;display()}
function close(){settings=false;editing=false;binding=null;document.body.classList.remove('editingControls');$('ctrlSettings').hidden=true;reset();mode();onMode();if(mobile())play()}
$('settingsButton').onclick=open;$('introSettings').onclick=open;$('closeSettings').onclick=close;
$('device').onchange=e=>{cfg.device=e.target.value;reset();display();onMode()};
$('look-sense').oninput=e=>{cfg.look=+e.target.value;save()};$('stick-sense').oninput=e=>{cfg.stick=+e.target.value;save()};
$('size-id').onchange=()=>{$('size-range').value=cfg.layout[$('size-id').value][2]};
$('size-range').oninput=e=>{cfg.layout[$('size-id').value][2]=+e.target.value;display()};
$('editLayout').onclick=()=>{editing=true;$('ctrlSettings').hidden=true;document.body.classList.add('editingControls');$('finishLayout').hidden=false};
$('finishLayout').onclick=()=>{editing=false;document.body.classList.remove('editingControls');$('finishLayout').hidden=true;$('ctrlSettings').hidden=false;display()};
$('resetControls').onclick=()=>{localStorage.removeItem('mzu.controls.v2');cfg=loadSettings();binding=null;display();$('bind-feedback').textContent='已恢复默认'};
addEventListener('keydown',e=>{if(settings){if(binding===null)return;e.preventDefault();if(e.code==='Escape'){binding=null;updateKeys();return}if(e.repeat)return;
if(Object.entries(cfg.key).some(([k,v])=>v===e.code&&k!==binding)){$('bind-feedback').textContent='键位冲突：该键已绑定，请换一个键。';return}
cfg.key[binding]=e.code;binding=null;$('bind-feedback').textContent='已保存';updateKeys();save();return}
if(e.code===cfg.key.map&&!e.repeat){toggleMap();e.preventDefault();return}
if(e.code==='Escape'){pause();return}
if(isPlaying()&&Object.values(cfg.key).includes(e.code)){e.preventDefault();keys.add(e.code)}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden){reset();pause()}});
for(const id of Object.keys(cfg.layout)){const el=$(id==='stick'?id:'act-'+id);let pid=null;
function stick(e){const r=el.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,m=Math.max(r.width*.34/cfg.stick,Math.hypot(dx,dy));axes=[dx/m,-dy/m];el.querySelector('i').style.transform='translate('+axes[0]*r.width*.29+'px,'+-axes[1]*r.height*.29+'px)'}
el.addEventListener('pointerdown',e=>{if(pid!==null||!editing&&!isPlaying())return;pid=e.pointerId;e.preventDefault();el.setPointerCapture(pid);if(editing)return;if(id==='stick')stick(e);else actions[id]=true});
el.addEventListener('pointermove',e=>{if(pid!==e.pointerId)return;e.preventDefault();if(editing){const r=$('mobile').getBoundingClientRect();cfg.layout[id][0]=clamp((e.clientX-r.left)/r.width*100,8,92,50);cfg.layout[id][1]=clamp((e.clientY-r.top)/r.height*100,18,92,60);mode();save()}else if(id==='stick')stick(e)});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,e=>{if(e.pointerId!==pid)return;pid=null;if(id==='stick'){axes=[0,0];el.querySelector('i').style.transform='none'}else actions[id]=false})}
let lookID=null,lx=0,ly=0;$('lookpad').addEventListener('pointerdown',e=>{if(editing||!isPlaying()||lookID!==null)return;lookID=e.pointerId;lx=e.clientX;ly=e.clientY;e.preventDefault();$('lookpad').setPointerCapture(lookID)});$('lookpad').addEventListener('pointermove',e=>{if(e.pointerId!==lookID||!isPlaying())return;onAdjust((e.clientX-lx)*cfg.look*1.5,(e.clientY-ly)*cfg.look*1.5);lx=e.clientX;ly=e.clientY});
for(const e of ['pointerup','pointercancel','lostpointercapture'])$('lookpad').addEventListener(e,event=>{if(event.pointerId===lookID)lookID=null});
const read=()=>({fw:axes[1]+Number(keys.has(cfg.key.forward))-Number(keys.has(cfg.key.back)),side:axes[0]+Number(keys.has(cfg.key.right))-Number(keys.has(cfg.key.left)),run:actions.run||keys.has(cfg.key.run),jump:actions.jump||keys.has(cfg.key.jump),crouch:actions.crouch||keys.has(cfg.key.crouch)});
display();return {mobile,read,reset,settings:()=>settings,settingsValue:()=>JSON.parse(JSON.stringify(cfg)),open,close,mouseLook:(x,y)=>onAdjust(x*cfg.look,y*cfg.look)}}
