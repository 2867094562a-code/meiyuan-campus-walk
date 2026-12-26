import {eastBlocked54,addEastReach54} from './eastReach54.mjs';
import {linkBlocked53,addLinkStream53} from './linkStream53.mjs';
import {buildWestLobby45,westLobbyFloor45,westLobbyBlocks45} from './liyuanLobby45.mjs';
import {plazaFloor45,plazaBlocks45} from './liyuanWest45.mjs';
import {apronBlocks45} from './liyuanTerrace45.mjs';
import {riverBlock45} from './river45.mjs';
import {liyuanBankBlocks45} from './liyuanBank45.mjs';
import {liyuanPond45,liyuanWet45,liyuanStep45} from './liyuan45.mjs';
import {islet25} from './isle25.mjs';
// Only the game scene is described here. The rail geometry and collision cache share one source.
// The north end tapers sharply. Keep the top rail between the seat backs
// and the original outer steelwork (V7b t=.177). Both render and collision
// use this same polyline. All 13 tiers and every seat and exit stay fixed.
export function stadiumRails45(rails){
 const rear=rails.find(r=>r.extension==='stadium'&&r.mode==='rail'&&r.p.length===81);
 if(!rear)return rails;
 const [x,z]=rear.p[0];
 const slope=rails.find(r=>r.extension==='stadium'&&r!==rear&&Math.hypot(r.p.at(-1)[0]-x,r.p.at(-1)[1]-z)<.1);
 if(!slope)return rails;
 const line=rear.p.map(([X,Z,Y],i)=>[X-.255*Math.min(1,Math.max(0,(10-i)/5)),Z,Y]);
 // A short level return connects to the end of the sloping north handrail.
 return rails.map(r=>r===rear?{...r,p:line,northReturn:true}:r===slope?{...r,p:[...r.p,line[0]]}:r)
}
export function shorelinePhysics(S,inside,radius){
 const data=S.shore18;
 if(!data)return {blocks:()=>false,floor:()=>0};
 const grid=new Map(),cell=(x,z)=>Math.floor(x/8)*2048+Math.floor(z/8);
 const margin=radius+.070;
 // A single L01 rail can bridge the full-height podium and several
 // stepped surfaces. Interpolate the visible handrail in world space.
 const extra=S.grade22?(S.terrain22?.rails||[]).map(r=>r.area==='2'?{...r,world:true}:{...r,p:r.local}):[];
 for(const rail of [...stadiumRails45(data.rails),...extra]){
  for(let i=1;i<rail.p.length;i++){
   const [x,z,y]=rail.p[i-1],[u,v,w]=rail.p[i];
   const dx=u-x,dz=v-z,d2=dx*dx+dz*dz;
   if(d2<1e-8)continue;
   const segment={world:rail.world,x,z,y,dx,dz,d2,dy:w-y,crest:rail.mode==='rail'?.99:1.153};
   for(let j=Math.floor((Math.min(x,u)-margin)/8);j<=Math.floor((Math.max(x,u)+margin)/8);j++)
    for(let k=Math.floor((Math.min(z,v)-margin)/8);k<=Math.floor((Math.max(z,v)+margin)/8);k++){
     const code=j*2048+k;if(!grid.has(code))grid.set(code,[]);grid.get(code).push(segment)
    }
  }
 }
 const blocks=([x,z],feet,height)=>{
  if(eastBlocked54(x,z,feet,radius))return true;
  if(westLobbyBlocks45(S.grade22,x,z,feet,height,radius))return true;
  if(x> -64&&x< -19&&z> -25&&z<105&&linkBlocked53(x,z,feet,radius))return true;
  if(plazaBlocks45(x,z,feet,height,radius)||apronBlocks45(x,z,feet,height,radius)||riverBlock45(x,z,feet,radius)||liyuanWet45(x,z,radius+.19)||liyuanBankBlocks45(x,z,feet,height,radius))return true;
  const nearby=grid.get(cell(x,z));if(!nearby)return false;
  for(const r of nearby){
   const t=Math.min(1,Math.max(0,((x-r.x)*r.dx+(z-r.z)*r.dz)/r.d2));
   const h=r.y+t*r.dy-(r.world?S.grade22.at(x,z):0);
   if(feet>h+r.crest||feet+height<h-.02)continue;
   const i=x-r.x-t*r.dx,j=z-r.z-t*r.dz;
   if(i*i+j*j<margin*margin)return true;
  }
  return false;
 };
 const levels=data.terrace.map(({parts,h})=>{
  const coords=parts.flatMap(p=>p.o),xs=coords.map(p=>p[0]),zs=coords.map(p=>p[1]);
  return {parts,h,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}
 }).sort((a,b)=>b.h-a.h);
 const floor=pt=>{
  let [x,z]=pt;
  if(S.grade22&&x>=118&&x<=176&&z<0)return Math.max(westLobbyFloor45(S.grade22,x,z),plazaFloor45(S.grade22,x,z));
  if(S.grade22&&x>=204.2&&x<=250&&z<0)return liyuanStep45(S,x,z);
  for(const f of levels)if(x>=f.x0&&x<=f.x1&&z>=f.z0&&z<=f.z1&&inside(pt,f.parts))return f.h;
  return 0
 };
 return {blocks,floor}
}

export function addShoreline(T,scene,S){
 const data=S.shore18;if(!data)return;
 const root=new T.Group();root.name='叠翠湖 / 公共景观 · 游戏示意';scene.add(root);
 let seed=43873;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const node=new T.Object3D(),cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,8),rock=new T.DodecahedronGeometry(1,0);
 const mats={
  satin:new T.MeshStandardMaterial({roughness:.38,metalness:.26}),
  unit:new T.MeshLambertMaterial({side:T.DoubleSide}),
  leaf:new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),
  lite:new T.MeshStandardMaterial({color:0xadcfd3,transparent:true,opacity:.44,roughness:.17,metalness:.19,side:T.FrontSide,depthWrite:false,forceSinglePass:true})
 };
 liyuanPond45(T,scene,S);
 addLinkStream53(T,scene,S);
 addEastReach54(T,scene,S);
 buildWestLobby45(T,scene,S.grade22);
 islet25(T,S,root);
 const batches=new Map();
 function push(key,g,material,color,x,y,z,w,h,d,angle=0,tilt=0,roll=0){
  if(['sedge','stone','lily'].includes(key)){
   if(x>153&&x<190&&z>143&&z<173)return;
   // Open the old shoreline at the actual stream mouth. Do this after
   // randomisation to keep every other lakeside plant and rock stable.
   if(x> -55.28&&x< -51.80&&z>99.94&&z<102.21&&key!=='lily')return;
   // Water plants are clumps with bare stretches of bank, not a spiked fence.
   if(key==='sedge'){
    const group=Math.sin(.35*x+.14*z)+.76*Math.sin(.19*x-.45*z)+.35*Math.sin(x+z*.9);
    if(group<-.12)return;
    h*=.32+.19*group;w*=.75;d*=.75;
   }
   if(key==='lily'&&Math.cos(x*.32+z*.41)+Math.sin(.67*x-.25*z)<.72)return;
  }
  if(!batches.has(key))batches.set(key,{g,material,entries:[]});
  node.position.set(x,y,z);node.scale.set(w,h,d);node.rotation.set(tilt,angle,roll,'YXZ');node.updateMatrix();
  batches.get(key).entries.push([node.matrix.clone(),new T.Color(color)])
 }
 const box=(key,color,...args)=>push(key,cube,mats.unit,color,...args);
 const post=(x,z,y,slim)=>{
  const H=slim?.95:1.113;
  push('uprights',cube,mats.satin,0xb0baba,x,y+H/2,z,.049,H,.049);
  push('hubs',cube,mats.satin,0x77858a,x,y+.066,z,.118,.132,.118);
  if(!slim)for(const h of [.207,.881])push('clips',cube,mats.satin,0x748181,x,y+h,z,.084,.055,.082)
 };
 function top(a,b,h,r,key,color){
  const [x,z,y]=a,[u,v,w]=b,l=Math.hypot(u-x,v-z),L=Math.hypot(l,w-y);
  push(key,tube,mats.satin,color,(x+u)/2,(y+w)/2+h,(z+v)/2,r,L+.027,r,Math.atan2(u-x,v-z),Math.atan2(l,w-y));
 }
 let bays=0;
 for(const rail of stadiumRails45(data.rails)){
  // Extend the concrete lip under the displaced posts. The front edge
  // laps the original slab, with the new top 3 mm below the existing one.
  if(rail.northReturn)for(let i=0;i<10;i++){
   const [x,z,y]=rail.p[i],[u,v]=rail.p[i+1];
   box('W02 north rail plinth',0xa4acaa,(x+u)/2+.091,y-.09,(z+v)/2+.036,
    .47,.174,Math.hypot(u-x,v-z)+.002,Math.atan2(u-x,v-z))
  }
  const slim=rail.mode==='rail';let prevPole=null;
  for(let k=1;k<rail.p.length;k++){
   const a=rail.p[k-1],b=rail.p[k],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
   if(len<.005)continue;
   top(a,b,slim?.95:1.113,slim?.028:.036,'handrail',0xd7dcdb);
   if(slim&&rail.extension==='stadium'){top(a,b,.265,.016,'safety return',0x808a8d);top(a,b,.676,.018,'safety return',0x859191)}
   if(!slim){
    top(a,b,.148,.018,'base tendon',0x849397);
    box('kerb',0xa7a69c,(a[0]+b[0])/2,(a[2]+b[2])/2+.032,(a[1]+b[1])/2,.22,.153,len+.042,Math.atan2(b[0]-a[0],b[1]-a[1]))
   }
   const n=Math.max(1,Math.ceil(len/1.83)),yaw=Math.atan2(b[0]-a[0],b[1]-a[1]);
   for(let j=0;j<n;j++){
    const f=j/n,m=(j+.5)/n,t=(idx,k)=>a[idx]+(b[idx]-a[idx])*k;
    if(!prevPole||Math.hypot(t(0,f)-prevPole[0],t(1,f)-prevPole[1])>.53){
     post(t(0,f),t(1,f),t(2,f),slim);prevPole=[t(0,f),t(1,f)]
    }
    if(!slim&&len/n>.105){
     // Keep the public face fixed at +8.5 mm. The extra 2 mm sits behind it.
     push('glass',cube,mats.lite,0xd1e6e7,t(0,m)-.001*Math.cos(yaw),t(2,m)+.571,t(1,m)+.001*Math.sin(yaw),.019,.79,len/n-.054,yaw);
     push('glass cap',cube,mats.satin,0xb4d0d2,t(0,m),t(2,m)+.966,t(1,m),.022,.018,len/n-.053,yaw);bays++
    }
   }
   if(k===rail.p.length-1)post(b[0],b[1],b[2],slim)
  }
 }
 // Walkable pale granite treads, triangulated from exactly the same rings as the physics query.
 const pos=[],col=[],color=new T.Color();
 function tri(a,b,c,tint){color.setHex(tint);for(const pt of [a,b,c]){pos.push(...pt);col.push(color.r,color.g,color.b)}}
 for(const [i,t] of data.terrace.entries())for(const shape of t.parts){
  const rings=[shape.o,...shape.h].map(r=>r.map(([x,z])=>new T.Vector2(x,-z)));
  const ids=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),pts=rings.flat().map(p=>[p.x,t.h,-p.y]);
  for(const [a,b,c] of ids)tri(pts[a],pts[b],pts[c],[0xc9bfb2,0xd7d0c2,0xd5c8b8][i%3]);
  for(const ring of [shape.o,...shape.h]){
   for(let j=0;j<ring.length;j++){
    const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],lo=t.h-(i?.066:.101);
    tri([x,lo,z],[u,lo,v],[u,t.h,v],0x94897b);tri([x,lo,z],[u,t.h,v],[x,t.h,z],0x94897b);
   }
  }
 }
 function coloredGeo(v,c){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;
 }
 const steps=new T.Mesh(coloredGeo(pos,col),mats.leaf);steps.name='礼堂弧形浅阶';root.add(steps);
 for(const [x,z,a] of data.stones)push('stone',rock,mats.unit,[0x827d68,0x9a9782,0x706e5f,0x6b715d][Math.floor(rnd()*4)],x,.026,z,.26+.39*rnd(),.081+.26*rnd(),.49+.51*rnd(),a,.19*rnd());
 // Plant clusters and water lily leaves. Use only geometry. No external texture fetches.
 function plantGeometry(kind){
  const v=[],c=[];
  function face(a,b,d,tone){for(const p of [a,b,d]){v.push(...p);c.push(tone,tone,tone)}}
  if(kind==='pad'){
   for(let i=0;i<13;i++){
    let a=.13+i*.465,b=a+.467;
    face([0,0,0],[Math.sin(a),.023,Math.cos(a)],[Math.sin(b),.035,Math.cos(b)],.68+.32*rnd())
   }
  }else if(kind==='tuft'){
   for(let i=0;i<23;i++){
    const a=i*2.40,r=.12+.68*rnd(),x=Math.cos(a)*r,z=Math.sin(a)*r,h=.5+rnd()*.59;
    const base=[x*.42,-.05,z*.42],u=[x-.047*Math.sin(a),h*.74,z+.047*Math.cos(a)],w=[x+.047*Math.sin(a),h*.74,z-.047*Math.cos(a)];
    face(base,u,w,.46+.3*rnd());face(u,[x*1.33,h,z*1.33],w,.68+.32*rnd())
   }
  }else{
   const p=[];
   for(let j=0;j<=6;j++){
    const row=[];for(let i=0;i<11;i++){let a=(i+.27*(j%2))*Math.PI*2/11,r=[.34,.97,.74,1,.77,.55,.05][j]*(.82+.36*rnd());
     row.push([Math.cos(a)*r,j/6+.1*rnd(),Math.sin(a)*r])
    }p.push(row);
   }
   for(let j=0;j<6;j++)for(let i=0;i<11;i++){
    const k=(i+1)%11,tone=.36+.065*j+.29*rnd();
    face(p[j][i],p[j+1][i],p[j][k],tone);face(p[j][k],p[j+1][i],p[j+1][k],tone+.08)
   }
  }
  return coloredGeo(v,c)
 }
 const pad=plantGeometry('pad'),tuft=plantGeometry('tuft'),tree=plantGeometry('tree');
 for(const [x,z,a] of data.lotus)for(let j=0;j<3;j++){
  const b=rnd()*6.28,r=.14+.28*rnd();
  push('lily',pad,mats.leaf, [0x617b39,0x65883f,0x789951][j],x+.71*Math.sin(b),.056+j*.012,z+.71*Math.cos(b),r,.38,r*.91,a+rnd()*2)
 }
 for(const [x,z,a] of data.shrubs){
  const r=.62+.66*rnd();push('sedge',tuft,mats.leaf,[0x7b9141,0x5c772f,0x758749,0x456634][Math.floor(rnd()*4)],x,.014,z,r,.38+1.09*rnd(),r,a);
 }
 for(const [x,z,h,r] of data.trees){
  const trunk=h>10?.19:.13;
  push('trunks',tube,mats.unit,0x665744,x,h*.35-.06,z,trunk,h*.74,trunk);
  for(let i=0;i<4;i++){
   const phi=i*2.4,off=(i?.43:0)*r;
   push('grove',tree,mats.leaf,[0x698347,0x48683d,0x4f6c3b,0x779145][i],x+Math.sin(phi)*off,h*(i?.29:.49),z+Math.cos(phi)*off,r*(i?.62:.82),h*(i?.48:.54),r*.64,phi)
  }
 }
 for(const [key,bin]of batches){
  const m=new T.InstancedMesh(bin.g,bin.material,bin.entries.length);m.name='Lake18 / '+key;
  bin.entries.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});
  m.computeBoundingSphere();if(key==='glass'){m.renderOrder=3;m.userData.artDepth=.019;m.userData.lockedFace=.0085;}root.add(m)
 }
 root.userData={bays,scope:'公共景观艺术估计',handrails:data.rails.length,stadium:data.rails.filter(r=>r.extension==='stadium').length};
 return root
}
