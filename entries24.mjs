import {upperGymDoors45} from './gym-landing45.mjs';
import {gymReturn44} from './gym-return44.mjs';
// General game room entrance kits. Art dimensions are estimated. Simulation only.
import {entry27} from './porches27.mjs';
import {wallDepthFor} from './v8/groups/exterior-liner.mjs';
import {createDoorSystem} from './v9/doors/index.mjs';
export function publicPortals({T,S,scene,base,send=()=>{}}){
 const entries=[],open=[],geometry=new T.BoxGeometry(),paint=[],panes=[],root=new T.Group(),o=new T.Object3D();
 root.name='公共空间 / 入口样板';scene.add(root);
 const palette={
  heritage:[0x754533,0x552e23,0x847569,0xac9b7e,.238],
  academic:[0x4e6069,0x354c55,0x799aa9,0xd3d5c9,.328],
  residence:[0x6a7777,0x31444b,0x8a9f97,0xb2b0a3,.437],
  culture:[0x33444f,0x1f333e,0x628699,0xc0c7c4,.282],
  dining:[0x74665e,0x433d3b,0x89a4ab,0xc1aca0,.396],
  sport:[0x566874,0x254551,0x7b9dae,0xacb9b9,.256]
 };
 const cell=new Map(),tile=x=>Math.floor(x/12),indices=(x,z)=>tile(x)*1024+tile(z);
 for(const h of S.layout){
  if(!h.door||!wallDepthFor(h)){open.push(h.id);continue}
  const stage27=entry27(h),up=stage27?.height||0;
  const {p,n,w}=h.door,Y=(S.grade22?.pads?.[h.id]??0)+up,yaw=Math.atan2(n[0],n[1]),group=new T.Group();
  const kind=h.id==='X01'?'heritage':/^(C01|N13)$/.test(h.id)?'dining':/^[ND]/.test(h.id)?'residence':h.id[0]==='L'?'culture':h.id[0]==='W'?'sport':'academic';
  const [al,dark,glass,sill,standardSide]=palette[kind],side=h.id==='C01'?.280:standardSide,q=kind==='residence',wd=w/2,axis=wd-side,th=.054,baseZ=.031,leafW=axis-.046;
  group.position.set(p[0],up,p[1]);group.rotation.y=yaw;group.name='游戏门扇 / '+h.id;
  root.add(group);group.updateMatrixWorld(true);
  const matrix=new T.Matrix4().makeRotationY(yaw).setPosition(p[0],Y,p[1]);
  if(h.id==='W01'){
   const walls=gymReturn44(T);
   walls.position.set(p[0],Y,p[1]);walls.rotation.y=yaw;root.add(walls)
  }
  const desc=[],dynamic=[];
  function part(x,y,z,a,b,c,color,leaf=null,gl=false){
   o.position.set(x,y,z);o.scale.set(a,b,c);o.updateMatrix();
   const target=gl?panes:paint,r={mat:o.matrix.clone(),color:new T.Color(color),ref:target,i:target.length};
   if(leaf){r.leaf=leaf;r.rel=r.mat.clone();dynamic.push(r)}else r.mat.premultiply(matrix);
   target.push(r);
  }
  part(0,2.588,.023,w+.126,.111,.284,dark);
  part(0,2.453,.027,w-.116,.134,.019,glass,null,true);
  part(0,2.349,.025,w-.117,.073,.132,al);
  part(0,.012,.024,w+.029,.016,.397,0x818780);
  part(0,.017,-.183,w+.031,.012,.013,0x555a5b);
  // Keep the central passage, with a recessed, closed metal-and-glass return on each side.
  const fascia=({C01:[3,1.48,3.69],W01:[2,1.27,3.33],L01:[3,1.35,3.45]})[h.id];
  if(fascia){
   const [count,bay,rise]=fascia,L=wd+.14+count*bay;
   for(const i of [-1,1]){
    for(let j=0;j<count;j++){
     const a=i*(wd+.14+(j+.5)*bay);
     part(a,.15,.071,bay-.008,.284,.245,al);
     part(a,1.428,.064,bay-.052,2.279,.029,glass,null,true);
     part(a,1.018,.058,bay-.042,.043,.109,al);
     if(j+1<count)part(i*(wd+.14+(j+1)*bay),(rise-.116)*.5,.078,.055,rise-.116,.19,dark);
    }
    part(i*L,(rise-.117)*.5,-.012,.154,rise-.117,.292,sill);
    part(i*(wd+.143),2.592,.081,.164,(rise-2.56)*2,.203,al);
   }
   part(0,2.603,.047,2*L,.101,.185,dark);
   part(0,(2.667+rise-.128)*.5,.037,2*L-.161,rise-.128-2.667,.041,glass,null,true);
   part(0,rise-.055,.072,2*L+.15,.11,.31,al);
   const extension=h.id==='L02'?1.71:h.id==='W01'?1.05:h.id==='L01'?.52:1.07;
   part(0,2.929,-extension*.5-.13,2*L+.09,.111,extension,sill);
   for(const j of [0,1,2])part(0,2.897+j*.038,-extension-.169,2*L+.124,.018,.067,al);
   for(let k=-2;k<=2;k++)part(k*L*.398,2.837,-extension/2-.127,.052,.069,extension-.087,dark)
  }


  if(h.id==='A01'){
   for(const j of [-1,1]){
     part(j*1.979,1.421,-.207,.532,2.807,.56,0xbeb9aa);
     part(j*1.978,.1695,-.237,.599,.333,.655,0x858580);
     part(j*1.912,1.58,-.521,.222,2.466,.031,0x828785);
   }
   part(0,3.102,-.463,5.944,.41,1.605,0xbcbdb5);
   part(0,2.769,-.14,4.471,.231,.443,0x526365);
   part(0,2.933,-1.311,5.967,.057,.074,0x4b5051);
   part(0,3.169,-1.313,5.96,.181,.07,0x9a9d98);
   for(let j=-2;j<=2;j++)part(j*1.11,2.846,-.844,.122,.047,.346,0xf2dfc3);
  }else if(!fascia&&!stage27){
   part(0,2.71,-.169,w+.302,.136,.474,sill);
   part(0,2.647,-.342,w+.174,.015,.031,al);
  }
  for(let i of [-1,1]){
   part(i*(wd-.03),1.305,.009,.06,2.46,.206,al);
   part(i*(wd+.089),1.287,-.107,.161,2.575,.215,sill);
   part(i*(axis+.043),1.164,.027,.066,2.296,.093,al);
   part(i*(wd-side*.5),1.206,.028,side-.160,2.123,.018,glass,null,true);
   part(i*(wd-side*.5),.063,.027,side-.158,.103,.094,dark);
   part(i*(wd-side*.5),2.289,.027,side-.158,.038,.094,dark);
   const pivot=new T.Group();group.add(pivot);
   // Leave clearance for the body beside a fully open residence leaf.
   // Both swing directions still stop short of the wall and use real thickness.
   desc.push({id:'panel'+(i<0?'L':'R'),width:leafW,height:2.265,hinge:[i*(axis-.035),.035,baseZ],closedDir:[-i,0],swing:'both',maxAngle:q?1.535:1.475,thickness:th,style:'glazed',leaf:pivot});
   desc.push({id:'side'+(i<0?'L':'R'),width:side+.001,height:2.274,hinge:[i*axis,.026,baseZ],closedDir:[i,0],fixed:true,thickness:.078,style:'glazed',leaf:new T.Group()});
   group.add(desc.at(-1).leaf);
   const st=.055,foot=kind==='heritage'?.77:q?.223:.105;
   for(const x of [st/2,leafW-st/2])part(x,1.1325,0,st,2.265,th,dark,pivot);
   part(leafW/2,foot/2,0,leafW-.11,foot,th,al,pivot);part(leafW/2,2.229,0,leafW-.11,.072,th,dark,pivot);
   // The kick, pull and rails have separate meeting edges. The glazing is cut at the horizontal rail.
   part(leafW/2,(.847+foot)/2,0,leafW-.113,.847-foot,.015,glass,pivot,true);
   part(leafW/2,(2.193+.881)/2,0,leafW-.113,2.193-.881,.015,glass,pivot,true);
   part(leafW/2,.864,0,leafW-.111,.034,.045,al,pivot);
   for(let sign of [-1,1]){
    part(leafW-.131,1.103,sign*.047,.026,.584,.026,0xb9bdba,pivot);
    for(let j of [-1,1])part(leafW-.131,1.103+j*.221,sign*.022,.018,.039,.029,al,pivot);
    for(let y of [.131,2.145])part(.044,y,sign*.028,.078,.092,.01,al,pivot);
   }
  }
  const system=createDoorSystem(T,scene,{onPush:send,onPresence:send,pushAxis:/^(C01|N0[678]|D1[5-9]|D2[01]|L02|A\d{2}|G0[56])$/.test(h.id)?n:null});
  const room='public24-'+h.id,ctl=system.activate({group,id:room,index:0,features:{doors:desc}});
  if(ctl!==2)throw Error('门框载入失败 '+h.id);
  let entry={id:h.id,p,group,kind,system,dynamic,matrix,room:room+'/0',phys:system.wrapPhysics(base),busy:false,leafW};
  entries.push(entry);
  for(let i=tile(p[0]-6);i<=tile(p[0]+6);i++)for(let j=tile(p[1]-6);j<=tile(p[1]+6);j++){const key=i*1024+j;if(!cell.has(key))cell.set(key,[]);cell.get(key).push(entry)}
 }
 const materials=[new T.MeshStandardMaterial({roughness:.49,metalness:.27}),new T.MeshStandardMaterial({transparent:true,opacity:.63,depthWrite:false,roughness:.19,metalness:.22})];
 const batches=[paint,panes].map((rows,j)=>{
  const m=new T.InstancedMesh(geometry,materials[j],rows.length);m.name=j?'公共入口 / 蓝灰玻璃':'公共入口 / 金属与石材';
  m.userData.absolute22=true;m.receiveShadow=true;
  rows.mesh=m;for(const r of rows){m.setColorAt(r.i,r.color);if(!r.leaf)m.setMatrixAt(r.i,r.mat)}
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(m);return m
 });
 function sync(e,force=false){
  let mark=0;
  for(const c of e.group.children)mark=mark*7+c.rotation.y;
  if(!force&&e.mark===mark)return false;e.mark=mark;
  for(const a of e.dynamic){
   a.mat.multiplyMatrices(e.matrix,a.leaf.matrix).multiply(a.rel);a.ref.mesh.setMatrixAt(a.i,a.mat);
  }
  return true
 }
 for(const e of entries)sync(e,true);
 for(const m of batches){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.boundingSphere.radius+=2.4}
 const nearby=(x,z)=>cell.get(indices(x,z))||[];
 const inRange=(e,x,z,r)=>Math.abs(e.p[0]-x)<r&&Math.abs(e.p[1]-z)<r;
 function step(actor,dt,others=[],net=null){
  let changed=false;
  for(const e of entries){
   const close=inRange(e,actor.x,actor.z,5),other=others.length&&others.some(p=>p&&inRange(e,p.x,p.z,6));
   if(!close&&!other&&!e.busy)continue;
   if(net?.active)net.applyDoorRoom(e.system,e.room);
   e.system.step(actor,dt,others);
   if(net?.active)net.observeDoorRoom(e.system,e.room);
   if(sync(e))changed=true;
   e.busy=close||other||Math.abs(e.group.children[0].rotation.y)>.000001||Math.abs(Math.abs(e.group.children[2].rotation.y)-Math.PI)>.000001;
  }
  if(changed)for(const m of batches)m.instanceMatrix.needsUpdate=true;
 }
 const move=(type,a,dx,dz)=>{
  if(a.y>2.4||a.y< -1.85)return base[type](a,dx,dz);
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/1.92));
  for(let j=0;j<n;j++){
   const e=nearby(a.x,a.z).find(x=>inRange(x,a.x,a.z,4.45));
   (e?.phys??base)[type](a,dx/n,dz/n);
  }
  return a
 };
 const blocked=(p,y,h)=>nearby(...p).some(e=>inRange(e,...p,3.4)&&e.system.blocked(p,y,h));
 return upperGymDoors45(T,S,scene,send,{entries,open,step,blocked,phy:{...base,blocked:(p,y,h)=>blocked(p,y,h)||base.blocked(p,y,h),move:(a,x,z)=>move('move',a,x,z),airMove:(a,x,z)=>move('airMove',a,x,z)},dispose(){for(const e of entries)e.system.dispose();for(const m of batches)m.dispose();for(const m of materials)m.dispose();geometry.dispose();root.removeFromParent()}});
}
