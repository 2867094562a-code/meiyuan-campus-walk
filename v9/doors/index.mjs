// V9 fictional indoor, non-locking swing leaves. No knowledge of campus access systems.
// Positive angle rotates +X towards +Z in room-local coordinates; Three Y uses the opposite sign.
import {makeDoorArt} from './art.mjs';
const P=Math.PI, finite=Number.isFinite, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const DEFAULT_R=.30, BODY=1.72, MAX_DESC=48, KEY=/^[^\x00-\x1f]{1,140}$/;
function optsOf(d){
 return {id:d.id,style:['timber','paint','glazed'].includes(d.style)?d.style:'paint',
  swing:['both','positive','negative'].includes(d.swing)?d.swing:'both',leaf:d.leaf,
  t:clamp(finite(d.thickness)?d.thickness:.046,.022,.10),limit:clamp(finite(d.maxAngle)?Math.abs(d.maxAngle):P*.463,P/3,P*.49)};
}
// Only literal wall openings are eligible. Portals used as waypoints are NOT door openings.
export function doorDescriptors(rec){
 if(!rec||!rec.group||rec.config?.openSides||rec.config?.preserveOnly||rec.group.userData?.openSides||rec.group.userData?.preserveOnly)return [];
 const explicit=rec.features?.doors;
 if(Array.isArray(explicit))return explicit; // even empty = deliberately no motion leaves
 const list=rec.group.userData?.wallAssembly?.doorways;
 if(!Array.isArray(list))return [];
 const corridor=rec.group.userData.wallAssembly?.gauges?.corridor,paired=list.some(d=>d.axis==='z'&&d.id?.includes('cross-door'));
 return list.map(d=>({...d,insetJamb:paired&&d.id==='wall/front-door'&&finite(corridor)?Math.max(0,(d.end-d.start-corridor)/2+.025):0,panels:d.end-d.start>=1.54?2:1,style:d.id.includes('cross')?'timber':'glazed',swing:'both'}));
}
function decode(ds){
 const seen=new Set,out=[];
 function add(d,H,D,w,h,a,flip){
  const opt=optsOf(d);
  if(!KEY.test(opt.id)||seen.has(opt.id)||![...H,...D,w,h,a].every(finite)||w<(d.fixed?.045:.36)||w>2.41||h<1.6||h>3.5)return;
  seen.add(opt.id);out.push({...opt,p:H,phi:a,w,h,dir:flip,fixed:d.fixed===true});
 }
 for(const d of ds.slice(0,MAX_DESC)){if(!d||typeof d.id!=='string'||!KEY.test(d.id))continue;
  if(Array.isArray(d.hinge)&&d.hinge.length===3){
   const [x,y,z]=d.hinge;const dir=d.closedDir??(Array.isArray(d.to)?[d.to[0]-x,d.to[1]-z]:null);
   if(!dir||!dir.every(finite)||Math.hypot(...dir)<1e-5)continue;
   add(d,[x,y,z],dir,finite(d.width)?d.width:Math.hypot(...dir),d.height,Math.atan2(dir[1],dir[0]),1);continue;
  }
  if(!['x','z'].includes(d.axis)||![d.start,d.end,d.normal,d.bottom??0,d.top].every(finite)||d.end<=d.start)continue;
  const pos=s=>d.axis==='x'?[s,d.normal]:[d.normal,s], base=d.axis==='x'?0:P/2,total=d.end-d.start,n=d.panels===2?2:1;
  const bottom=(d.bottom??0)+.014,h=d.top-.014-bottom;const jamb=clamp(d.insetJamb??0,0,total*.18);
  if(jamb>.04){for(const [tag,u] of [['a',d.start],['b',d.end-jamb]]){const p=pos(u);
   add({...d,id:d.id+'#fixed-'+tag,style:'paint',fixed:true},[p[0],bottom,p[1]],[1,0],jamb,h,base,1);}}
  for(let i=0;i<n;i++){const flip=(n===2&&i===1)||(n===1&&d.hingeSide==='end')?-1:1;
   const p=pos(flip>0?d.start+jamb+.031:d.end-jamb-.031);const signAdjusted=flip<0&&d.swing&&d.swing!=='both'?(d.swing==='positive'?'negative':'positive'):d.swing;
   add({...d,swing:signAdjusted,id:d.id+(n===2?(i===0?'#a':'#b'):'')},[p[0],bottom,p[1]],[1,0],(total-2*jamb)/n-(n===2?.040:.062),h,base+(flip<0?P:0),flip);
  }
 }
 return out;
}
export function createDoorSystem(T,scene,opts={}){
 const art=makeDoorArt(T),radius=clamp(opts.radius??DEFAULT_R,.18,.52),holdTime=clamp(opts.holdTime??.75,.15,4);
 const leaves=[],memory=new Map(),seqs=new Map();let dormAxes=null;let root=null,room='',clock=0,seq=0;
 const stock={pushes:0,antiPinch:0,stalls:0,wrongWay:0,solidStops:0};
 function save(){if(!room)return;memory.set(room,{time:clock,rows:leaves.map(s=>[s.id,s.a,s.goal,s.rem,s.open])});if(memory.size>48)memory.delete(memory.keys().next().value)}
 function detach(){for(const l of leaves){if(l.custom){l.node.rotation.y=-l.phi;l.node.updateMatrix()}else art.release(l.node)}leaves.length=0;root=null;room='';dormAxes=null}
 function pose(l){l.node.rotation.y=-(l.phi+l.a);l.node.updateMatrix();const t=l.phiw+l.a;l.c=Math.cos(t);l.s=Math.sin(t)}
 function activate(rec,custom){
  const key=rec&&String(rec.id??'room')+'/'+String(rec.index??rec.level??0);
  if(root===rec?.group&&key===room&&custom===undefined)return leaves.filter(l=>!l.fixed).length;
  save();detach();if(!rec?.group)return 0;root=rec.group;room=key;
  const ds=decode(custom??doorDescriptors(rec)),saved=memory.get(key),rows=new Map(saved?.rows.map(x=>[x[0],x])??[]);
  root.updateWorldMatrix(true,false);const e=root.matrixWorld.elements,sx=Math.hypot(e[0],e[2]),sz=Math.hypot(e[8],e[10]),sy=e[5];
  // Game room floors translate, rotate about Y and can uniformly shrink. Reject shear/skew.
  if(sx<.1||sy<.1||Math.abs(sx-sz)>1e-5||Math.abs(e[0]*e[8]+e[2]*e[10])>1e-5||e[0]*e[10]-e[2]*e[8]<=0||[1,4,6,9].some(i=>Math.abs(e[i])>1e-5))return 0;
  // Preserve the local direction when pushing a rotated student door.
  // World-axis retries can otherwise deflect a centred approach into the jamb.
  if(rec.features?.studentDoorAxes)dormAxes=[e[0]/sx,e[2]/sx];
  for(const d of ds){
   const [px,py,pz]=d.p,wx=e[0]*px+e[8]*pz+e[12],wz=e[2]*px+e[10]*pz+e[14],lo=e[5]*py+e[13];
   const v=[Math.cos(d.phi),Math.sin(d.phi)],phiw=Math.atan2(e[2]*v[0]+e[10]*v[1],e[0]*v[0]+e[8]*v[1]);
   const node=d.leaf??art.make(d);
   if(d.leaf&&(!node?.isObject3D||node.parent!==root))continue; // callers supply room-local hinge group, not a mesh in world coordinates
   if(!d.leaf){node.name='V9 / '+d.id;root.add(node)}
   const entry=d.fixed?{key:'v9.door.jamb.fixed',title:'窄固定侧框',category:'envelope',geometryVariant:'hinge-inset side jamb',materialVariant:'paint and flush plate'}:{key:'v9.door.'+(d.leaf?'suite':'kit')+'.'+d.style,title:(d.leaf?'样板房':'功能室')+({glazed:'玻璃推门',timber:'木饰面推门',paint:'涂装推门'}[d.style]),category:'envelope',geometryVariant:d.leaf?'authored hinged leaf':'coaxial slab with visual frame',materialVariant:d.style};
   node.userData.catalogAsset=node.userData.catalogAsset||entry;
   node.position.set(px,py,pz);const l={...d,node,custom:!!d.leaf,wx,wz,lo,hi:lo+d.h*sy,L:d.w*sx,th:d.t*sx/2,phiw,a:0,goal:0,open:0,rem:0,velocity:0,net:null,rebounds:0,pushes:0};
   const r=rows.get(d.id),elapsed=clock-(saved?.time??0);if(r&&elapsed<1){l.a=r[1];l.goal=r[2];l.rem=Math.max(0,r[3]-elapsed);l.open=r[4]}
   l.neighbors=[];
   for(const b of rec.features?.colliders??[]){if(!b||!finite(b.x)||!finite(b.z)||!finite(b.y0)||!finite(b.y1))continue;
    const y0=e[13]+sy*b.y0,y1=e[13]+sy*b.y1;if(l.lo>=y1-.002||l.hi<=y0+.002)continue;
    const cx=e[0]*b.x+e[8]*b.z+e[12],cz=e[2]*b.x+e[10]*b.z+e[14],cr=b.shape==='circle'?b.r*sx:Math.hypot(b.w??0,b.d??0)*sx/2;
    if(!finite(cr)||cr<=0||Math.hypot(cx-l.wx,cz-l.wz)>cr+l.L+l.th+.02)continue;
    if(b.shape==='circle')l.neighbors.push({circle:true,cx,cz,r:cr});
    else if(b.shape==='box'&&b.w>0&&b.d>0){const a=(b.yaw??0),vx=Math.cos(a),vz=-Math.sin(a);const phi=Math.atan2(e[2]*vx+e[10]*vz,e[0]*vx+e[8]*vz);
     l.neighbors.push({cx,cz,c:Math.cos(phi),s:Math.sin(phi),w:b.w*sx/2,t:b.d*sx/2});}
   }
   pose(l);leaves.push(l);
  }
  return leaves.filter(l=>!l.fixed).length;
 }
 const height=(l,y,H)=>finite(y)&&y+H>l.lo+.004&&y<l.hi-.004;
 // Signed distance to the exact slab rectangle, not a circle around the hinge.
 function local(l,x,z,c=l.c,s=l.s){let X=x-l.wx,Z=z-l.wz;return [X*c+Z*s,-X*s+Z*c]}
 function gap(l,x,z,r,a){const c=a===undefined?l.c:Math.cos(l.phiw+a),s=a===undefined?l.s:Math.sin(l.phiw+a),[u,v]=local(l,x,z,c,s);
  const q=Math.abs(u-l.L/2)-l.L/2,b=Math.abs(v)-l.th;return Math.hypot(Math.max(0,q),Math.max(0,b))+Math.min(0,Math.max(q,b))-r;}
 function closeTo(l,x,z,reach){return Math.abs(x-l.wx)<l.L+reach&&Math.abs(z-l.wz)<l.L+reach}
 function blocked(p,y,H=BODY){return leaves.some(l=>height(l,y,H)&&closeTo(l,p[0],p[1],radius+.08)&&gap(l,p[0],p[1],radius)<-.00001)}
 function contact(l,st,end,base){
  const dx=end.x-st.x,dz=end.z-st.z,len=Math.hypot(dx,dz),H=st.bodyHeight??BODY;
  if(!len||!height(l,Math.min(st.y,end.y),H+Math.abs(st.y-end.y))||!closeTo(l,st.x,st.z,radius+.19))return false;
  const g0=gap(l,st.x,st.z,radius),g1=gap(l,end.x,end.z,radius);
  if(g1>=-.00001)return false;
  // Let a pre-existing numerical intersection move OUT, never deeper or around the hinge.
  if(g0<0&&g1>g0+.000001)return false;
  if(l.fixed)return true;
  const [u,v]=local(l,end.x,end.z),du=dx*l.c+dz*l.s,dv=-dx*l.s+dz*l.c;
  if(u<Math.min(.10,l.L*.16)||u>l.L+radius||Math.abs(dv)<len*.23||dv*v>=0&&g0>=0)return true;
  const slide=u<0?0:u>l.L?l.L:u;const cx=l.wx+slide*l.c,cz=l.wz+slide*l.s;
  // A genuine independent wall/jamb between the body and leaf takes priority.
  if(base.blocked){for(let i=1;i<=3;i++){let k=i/3;const p=[end.x+(cx-end.x)*k,end.z+(cz-end.z)*k];if(base.blocked(p,st.y,H)){
    // The incoming point can still be on native y=0 while the three probes already
    // touch a real 0.035-m raised room floor. Only recheck on proven, very low support.
    const fy=base.support?.(p,st.y);if(!finite(fy)||fy<=st.y+.0001||fy-st.y>.0455||base.blocked(p,fy,H))return true;
   }}}
  const sign=Math.sign(dv);
  if((l.swing==='positive'&&sign<0)||(l.swing==='negative'&&sign>0)){stock.wrongWay++;return true}
  const target=l.limit*sign;
  if(l.rem>.04 && l.goal && Math.sign(l.goal)!==sign && Math.abs(l.a)<l.limit-.035)return true;
  if(l.goal!==target||l.rem<=0){l.pushes++;stock.pushes++;opts.onPush?.({room,id:l.id,sign,target,angle:l.a,hold:holdTime});l.sent=clock}
  l.localTouched=true;l.goal=target;l.open=sign;l.rem=holdTime;l.net=null;
  return true;
 }
 function wrapPhysics(base){
  if(!base?.move||!base?.airMove||!base?.blocked)throw new TypeError('V9 doors need complete game physics');
  function move(name,st,dx,dz){
   const dist=Math.hypot(dx,dz);if(!dist||!leaves.some(l=>height(l,st.y,st.bodyHeight??BODY)&&closeTo(l,st.x,st.z,dist+radius+.1)))return base[name](st,dx,dz);
   const n=Math.max(1,Math.ceil(dist/.055));const ax=dx/n,az=dz/n;
   const attempt=(x,z)=>{if(!x&&!z)return false;const test={...st};base[name](test,x,z);if(test.x===st.x&&test.z===st.z)return false;
    let hit=false;for(const l of leaves)if(contact(l,st,test,base))hit=true;
    if(hit)return false;Object.assign(st,test);return true;};
   // At a skewed entrance, X/Z retries can slide a head-on push into a hinge.
   // Keep the full collision test. Only omit sideways retries for near-normal pushes.
   const axis=opts.pushAxis,straight=axis&&Math.abs(dx*axis[1]-dz*axis[0])<.32*dist||
    dormAxes&&Math.min(Math.abs(dx*dormAxes[0]+dz*dormAxes[1]),Math.abs(dx*dormAxes[1]-dz*dormAxes[0]))<.32*dist;
   for(let i=0;i<n;i++){if(!attempt(ax,az)&&ax&&az&&!straight){attempt(ax,0);attempt(0,az)}if(name==='move'&&st.air)break}
   return st;
  }
  return {...base,blocked:(p,y,H=BODY)=>base.blocked(p,y,H)||blocked(p,y,H),move:(st,x,z)=>move('move',st,x,z),airMove:(st,x,z)=>move('airMove',st,x,z)};
 }
 // Actor sweep: angular substeps + chord-motion envelope, including remote in-game avatars.
 function swept(l,a,b,bodies){
  for(const p of bodies){if(!p||!height(l,p.y,p.bodyHeight??BODY)||!closeTo(l,p.x,p.z,.85))continue;
   const r=clamp(p.radius??radius,.13,.52),g=gap(l,p.x,p.z,r,a),m=gap(l,p.x,p.z,r,(a+b)/2),e=gap(l,p.x,p.z,r,b),err=(l.L+l.th)*Math.abs(b-a)/4;
   if(g<=.00005){if(e<g-.000001||m<g-.000001)return true}
   else if(e<.000005||m<.000005||(Math.min(g,m,e)<err&&g>e&&m>e&&e<.00015))return true;
  }return false;
 }
 // Wall/furniture blockers and adjacent leaves use uninflated geometry (not player-radius walls).
 function slab(l,a){const c=Math.cos(l.phiw+a),s=Math.sin(l.phiw+a);return {cx:l.wx+l.L*c/2,cz:l.wz+l.L*s/2,c,s,w:l.L/2,t:l.th}}
 function overlap(A,B){const dx=B.cx-A.cx,dz=B.cz-A.cz,D=A.c*B.c+A.s*B.s,K=A.c*B.s-A.s*B.c;
  return Math.min(A.w+B.w*Math.abs(D)+B.t*Math.abs(K)-Math.abs(dx*A.c+dz*A.s),
   A.t+B.t*Math.abs(D)+B.w*Math.abs(K)-Math.abs(-dx*A.s+dz*A.c),
   B.w+A.w*Math.abs(D)+A.t*Math.abs(K)-Math.abs(dx*B.c+dz*B.s),
   B.t+A.t*Math.abs(D)+A.w*Math.abs(K)-Math.abs(-dx*B.s+dz*B.c));}
 function solids(l,a,b){const B=slab(l,b),A=slab(l,a);
  for(const h of l.neighbors){const d=h.circle?-gap(l,h.cx,h.cz,h.r,b):overlap(B,h);if(d>.001){const old=h.circle?-gap(l,h.cx,h.cz,h.r,a):overlap(A,h);if(d>old+.000005||old<=.001)return true}}
  for(const o of leaves){if(o===l||l.hi<=o.lo||o.hi<=l.lo||!closeTo(o,l.wx,l.wz,l.L+.1))continue;const S=slab(o,o.a),d=overlap(B,S);if(d>.001&&d>overlap(A,S)+.000005)return true}
  return false;
 }
 function step(st,dt,others=[]){
  if(!finite(dt)||dt<=0)return;dt=Math.min(dt,.25);clock+=dt;if(!leaves.length)return;
  const bodies=Array.isArray(others)?[st,...others]:[st];const n=Math.ceil(dt*100),h=dt/n;
  for(let i=0;i<n;i++)for(const l of leaves){
   if(l.fixed)continue;
   if(l.rem>0)l.rem=Math.max(0,l.rem-h);
   const nearBody=bodies.some(p=>p&&height(l,p.y,p.bodyHeight??BODY)&&Math.hypot(p.x-l.wx,p.z-l.wz)<l.L+.51);
   const localNear=st&&height(l,st.y,st.bodyHeight??BODY)&&Math.hypot(st.x-l.wx,st.z-l.wz)<l.L+.51;
   if(l.goal&&localNear&&l.localTouched){if(clock-(l.sent??0)>=.32){l.sent=clock;opts.onPresence?.({room,id:l.id,present:true,angle:l.a,target:l.goal,sign:Math.sign(l.goal),hold:holdTime})}l.pres=true}
   else if(l.pres){l.pres=false;l.localTouched=false;opts.onPresence?.({room,id:l.id,present:false,angle:l.a,target:0,sign:0,hold:0})}
   if(!l.net&&l.rem<=0&&(!nearBody||l.goal===0))l.goal=0; // wait near an opened threshold; do not open by range
   let goal=l.goal;
   if(l.net){l.net.time-=h;goal=l.net.a;if(l.net.time<=0||Math.abs(goal-l.a)<.015){l.net=null;goal=l.goal}}
   if(Math.abs(goal-l.a)<.000002){l.velocity=0;if(!goal)l.localTouched=false;continue}
   const closing=l.a!==0&&(Math.sign(l.a)!==Math.sign(goal)||Math.abs(goal)<Math.abs(l.a));
   const vmax=closing?1.38:2.72,dist=goal-l.a;
   const wanted=Math.sign(dist)*Math.min(vmax,Math.sqrt(2*(closing?4.6:10.5)*Math.abs(dist)));
   l.velocity+=clamp(wanted-l.velocity,-11*h,11*h);
   let delta=l.velocity*h;if(Math.sign(delta)===Math.sign(dist)&&Math.abs(delta)>Math.abs(dist))delta=dist;
   const next=clamp(l.a+delta,-l.limit,l.limit);
   if(solids(l,l.a,next)){l.velocity=0;stock.solidStops++;continue}
   if(swept(l,l.a,next,bodies)){
    l.velocity=0;if(closing){l.goal=(Math.sign(l.a)||l.open||1)*l.limit;l.open=Math.sign(l.goal);l.rem=holdTime;l.net=null;l.rebounds++;stock.antiPinch++}else stock.stalls++;continue;
   }
   l.a=next;pose(l);
  }
 }
 function snapshot(){return {v:1,room,seq:++seq,doors:leaves.filter(s=>!s.fixed).map(s=>({id:s.id,angle:s.a,target:s.goal,hold:s.rem}))}}
 function applySnapshot(p,authority='host'){
  if(!p||p.v!==1||p.room!==room||!room||!Array.isArray(p.doors)||p.doors.length>MAX_DESC*2||!Number.isSafeInteger(p.seq)||p.seq<0)return false;
  const key=String(authority)+'|'+room;if(p.seq<=(seqs.get(key)??-1))return false;
  const map=new Map(leaves.filter(s=>!s.fixed).map(l=>[l.id,l])),rows=[],ids=new Set();
  for(const d of p.doors){const l=map.get(d?.id);if(!l||ids.has(d.id)||![d.angle,d.target,d.hold].every(finite)||Math.abs(d.angle)>l.limit+.002||Math.abs(d.target)>l.limit+.002||d.hold<0||d.hold>5)return false;
   if((l.swing==='positive'&&(d.angle<-.001||d.target<-.001))||(l.swing==='negative'&&(d.angle>.001||d.target>.001)))return false;
   rows.push([l,d]);ids.add(d.id)}
  seqs.set(key,p.seq);if(seqs.size>256)seqs.delete(seqs.keys().next().value);
  for(const [l,d] of rows){const a=clamp(d.angle,-l.limit,l.limit);l.goal=clamp(d.target,-l.limit,l.limit);l.rem=d.hold;l.open=Math.sign(l.goal||a);
   // Observe authoritative pose without teleporting a solid through the local avatar.
   l.net=Math.abs(a-l.a)>.075?{a,time:.60}:null;}
  return true;
 }
 function inspect(){return {room,stats:{...stock},fixedJambs:leaves.filter(s=>s.fixed).length,doors:leaves.filter(s=>!s.fixed).map(l=>({id:l.id,angle:l.a,target:l.goal,hold:l.rem,hinge:[l.wx,l.lo,l.wz],latch:[l.wx+l.c*l.L,l.lo,l.wz+l.s*l.L],width:l.L,height:l.hi-l.lo,thickness:l.th*2,pushes:l.pushes,rebounds:l.rebounds,style:l.style,swing:l.swing}))}}
 return {activate,register:activate,step,wrapPhysics,blocked,inspect,snapshot,applySnapshot,dispose(){detach();art.dispose();memory.clear();seqs.clear()}};
}
