import {site31} from './snowSite31.mjs';
import {inParts,newMotor} from './physics.mjs';
export function createIceGame({S,r,st,phy,v9,indoors,playing,yaw,setLook}){
 const {THREE:T,scene}=r;
 let season='clear',ride=false,home=null,vx=0,vz=0,geometry=null,zone=null;
 const bankGrid=new Map(),piles=[],code=(x,z)=>Math.floor(x/6)*65536+Math.floor(z/6),shore=[site31.ring];
 const lake=p=>inParts(p,shore),ice=p=>ride&&lake(p);
 const snowing=()=>season==='snow'||season==='blizzard';
 const height=([x,z])=>.034-S.grade22.at(x,z);
 const profile=(u,v,phase)=>Math.max(0,1-u*u-v*v)**1.38*(.92+.09*Math.sin(6*u+phase)*Math.cos(v*3.4)+.115*Math.sin(4.3*v+2.7*u+phase));
 function snowAt([x,z]){
  if(season!=='blizzard')return 0;
  let best=0;
  for(const a of bankGrid.get(code(x,z))||[]){
   const X=x-a.x,Z=z-a.z;
   const u=(X*a.c+Z*a.s)/a.L,v=(Z*a.c-X*a.s)/a.W;
   if(u*u+v*v<1)best=Math.max(best,profile(u,v,a.phase)*a.H)
  }
  return best
 }
 function stormBanks(){
  if(geometry)return;
  const positions=[],colours=[],triangles=[],shade=new T.Color();
  for(const [x,z,theta,L,W,H]of site31.banks){
   if(phy.blocked([x,z],.05,1.77)||phy.support([x,z],0)>.07)continue;
   const phase=(x*.231+z*.698)%6.28,c=Math.cos(theta),s=Math.sin(theta);
   const idx=positions.length/3,a={x,z,L,W,H,c,s,phase,theta};
   for(let i=0;i<=10;i++)for(let j=0;j<=6;j++){
    const u=i*.2-1,v=j/3-1,px=x+u*c*L-v*s*W,pz=z+u*s*L+v*c*W;
    const h=profile(u,v,phase)*H;
    positions.push(px,S.grade22.at(px,pz)+(h>.002?h+.011:-.022),pz);
    shade.setRGB(.83,.91,.967).multiplyScalar(.752+.176*h/H+.045*Math.cos(3*v+phase));
    colours.push(shade.r,shade.g,shade.b);
    if(i&&j){const k=idx+i*7+j;triangles.push(k-8,k-7,k,k-8,k,k-1)}
   }
   for(let i=Math.floor((x-L)/6);i<=Math.floor((x+L)/6);i++)for(let j=Math.floor((z-L)/6);j<=Math.floor((z+L)/6);j++){
    let key=i*65536+j;if(!bankGrid.has(key))bankGrid.set(key,[]);bankGrid.get(key).push(a)
   }
   piles.push(a)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colours,3));g.setIndex(triangles);g.computeVertexNormals();
  geometry=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,metalness:0}));
  geometry.userData.absolute22=true;geometry.name='Frost · loose banks';geometry.receiveShadow=true;scene.add(geometry);
  const order=g.index.array.slice();let prevX=-1e8,prevZ=-1e8,prevRange=0;
  geometry.onBeforeRender=(renderer,scene,cam)=>{
    const {x,z}=cam.position,range=Math.min(170,scene.userData.qualityBudget32?.snowDistance||(matchMedia('(pointer:coarse)').matches?76:148));
    if(Math.abs(x-prevX)+Math.abs(z-prevZ)<9&&prevRange===range)return;
    prevX=x;prevZ=z;prevRange=range;
    let c=0;piles.forEach((a,i)=>{if((x-a.x)**2+(z-a.z)**2>range**2)return;
     g.index.array.set(order.subarray(i*360,i*360+360),c);c+=360
    });g.setDrawRange(0,c);g.index.needsUpdate=true
  }
 }
 function entryRing(){
  if(zone)return;const xyz=[];
  for(const ring of [site31.ring.o,...site31.ring.h])for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],n=Math.ceil(Math.hypot(X-x,Z-z)/1.78);
   for(let j=0;j<n;j++)xyz.push(x+(X-x)*j/n,.061,z+(Z-z)*j/n,x+(X-x)*(j+.41)/n,.061,z+(Z-z)*(j+.41)/n)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  zone=new T.LineSegments(g,new T.LineBasicMaterial({color:0xecffff,transparent:true,opacity:.77,depthWrite:false}));
  zone.userData.absolute22=true;zone.name='虚拟冰场 · 游戏线';zone.renderOrder=4;scene.add(zone);
 }
 const label=document.createElement('button');label.id='iceGame31';label.type='button';label.hidden=true;
 label.setAttribute('aria-label','虚拟冰场，进入或返回原位置');
 const note=document.createElement('div');note.id='iceHint31';note.setAttribute('role','status');note.hidden=true;
 const css=document.createElement('style');
 css.textContent='#iceGame31,#iceHint31{position:fixed;z-index:25;left:50%;transform:translateX(-50%);max-width:88vw;line-height:1.4;color:#eefaff;background:rgba(11,43,66,.87);font-size:13px;font-weight:550;letter-spacing:.05em;border:1px solid #c6f0ff6b;border-radius:30px;padding:8px 16px;box-shadow:0 4px 17px #14385129}#iceGame31{bottom:max(7vh,54px)}#iceHint31{top:22%;pointer-events:none}#iceGame31[hidden],#iceHint31[hidden]{display:none}@media(max-width:650px){#iceGame31{bottom:auto;top:calc(105px + env(safe-area-inset-top));font-size:12px;padding:7px 15px}#iceHint31{top:26%;width:max-content;max-width:76vw;text-align:center}}';
 document.head.append(css);document.body.append(label,note);
 let timer;function say(s){note.textContent=s;note.hidden=false;clearTimeout(timer);timer=setTimeout(()=>note.hidden=true,4100)}
 function show(){
   label.hidden=!snowing()||!playing();
   const txt=(ride?'退出冰场':'虚拟溜冰')+(matchMedia('(pointer:coarse)').matches?'':'  [ I ]');
   if(label.textContent!==txt)label.textContent=txt;
   if(!playing())note.hidden=true
 }
 const safe=p=>!phy.blocked(p,phy.support(p,0),1.72);
 function arrive(p,y){newMotor(st);Object.assign(st,{x:p[0],y,z:p[1],_jump:false,_crouch:false,action:'站立'});vx=vz=0;v9.syncRoom()}
 function leave(){
  if(!ride)return false;
  ride=false;zone.visible=false;
  let p=home.p;
  if(!safe(p))p=S.spawn.slice(0,2);
  const y=phy.support(p,home.y+.04);
  arrive(p,y);setLook(...home.look);home=null;show();return true
 }
 function toggle(){
  if(!playing()||!snowing())return false;
  if(ride)return leave();
  const p=[st.x,st.z];
  if(v9.rest.state().phase!=='idle'||indoors.lift.ownsMovement()||indoors.getActive()||st.air||st.slideLeft>0||!safe(p)||Math.abs(st.y-phy.support(p,0))>.13){
    say('请先在室外平地站稳，再进入虚拟冰场。');return false
  }
  home={p,y:st.y,look:yaw()};ride=true;
  const start=site31.start,Y=height(start);
  if(phy.blocked(start,Y,1.72)){ride=false;home=null;say('冰场暂时不可用。');return false}
  entryRing();zone.visible=true;arrive(start,Y);setLook(2.07,-.12);
  say('虚拟冰场 · 移动滑行，松开滑行一段，蹲下制动。现实中请勿踏冰。');show();return true
 }
 label.addEventListener('click',toggle);
 addEventListener('keydown',e=>{if(e.code==='KeyI'&&!e.repeat&&snowing()&&playing()&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.target?.closest?.('input,select,textarea,[contenteditable]')){e.preventDefault();toggle()}});
 function weather(v){
  if(season===v)return;
  const bank=snowAt([st.x,st.z]);season=v;
  if(v==='blizzard')stormBanks();
  if(geometry)geometry.visible=v==='blizzard';
  if(!snowing()&&ride)leave();
  if(!ride&&bank&&!st.air&&Math.abs(st.y-bank)<.055)st.y=phy.support([st.x,st.z],0);
  show()
 }
 function motor(p,s,cmd,dt,walk){
  if(!ride){
   if(season!=='blizzard'||s.air||s.y>.3)return walk(p,s,cmd,dt);
   const h=snowAt([s.x,s.z]);
   if(h<.009)return walk(p,s,cmd,dt);
   const factor=1-Math.min(.38,2.36*h);
   return walk(p,s,{...cmd,x:factor*cmd.x,z:factor*cmd.z},dt)
  }
  dt=Math.max(0,Math.min(.05,dt));
  let x=cmd.x||0,z=cmd.z||0,L=Math.hypot(x,z),drive=L>.12&&!cmd.crouch;
  let response=cmd.crouch?12:drive?2.33:.629;
  let u=Math.exp(-response*dt),gain=drive?(cmd.run?8.65:5.24)*(1-u)/Math.max(1,L):0;
  vx=vx*u+x*gain;vz=vz*u+z*gain;
  if(Math.hypot(vx,vz)<.039)vx=vz=0;
  const x0=s.x,z0=s.z;let N=Math.max(1,Math.ceil(Math.hypot(vx,vz)*dt/.096));
  for(let i=0;i<N;i++){
    let to=[s.x+vx*dt/N,s.z+vz*dt/N];
    if(!lake(to)||p.blocked(to,height(to),1.72)){vx*=-.09;vz*=-.09;break}
    p.move(s,vx*dt/N,vz*dt/N);
  }
  if(!ice([s.x,s.z])){leave();return s}
  s.y=height([s.x,s.z]);s.air=false;s.vy=0;s.eyeHeight=cmd.crouch?1.33:1.64;
  s.action=cmd.crouch?'刹冰':Math.hypot(s.x-x0,s.z-z0)>.0001?'滑冰':'冰上站立';return s
 }
 const obj={motor,weather,toggle,leave,show,ice,height,snowAt,stats:()=>({season,ride,vx,vz,count:geometry?.visible?piles.length:0,markers:!!zone?.visible,iceY:height(site31.start),inZone:lake([st.x,st.z])})};
 Object.defineProperty(S,'winter31',{value:obj});scene.userData.weatherHook31=weather;return obj
}
