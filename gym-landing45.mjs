import {galleryTiles45} from './gymDetail45.mjs';
// W01 exterior follows 体育馆_005 and the 110 s shot in 九月_001.
// The upper lobby, two descent stairs and their wayfinding are a local game fit.
// Units are metres in the existing gym frame. No level is added above the court.
import {createDoorSystem} from './v9/doors/index.mjs';
export const gymAngle45=28*Math.PI/180;
const c=Math.cos(gymAngle45),s=Math.sin(gymAngle45);
export const gymDoors45=[-10.61,-6.53,-2.45,2.45,6.53,10.61];
export const sill45=-25.94;
const yTop=3.65, edge=-23.54, back=-21.7, upper=7.79, wide=13.02;
const depth=.298, flights=22, gap=.84, rise=yTop/flights;
const xStep=i=>upper+depth*i+(i>10?gap:0);
export const gymDescent45=Array.from({length:flights-1},(_,i)=>({
 from:xStep(i),to:xStep(i+1),y:yTop-(i+1)*rise
}));
const end=xStep(flights-1);
export function landingFloor45(u,v){
 if(v<sill45||v>back)return 0;
 if(v<edge)return u<=wide?yTop:0;
 if(u>=end)return 0;
 if(u<upper)return yTop;
 return gymDescent45.find(q=>u<q.to).y
}
export function landingLimit45(u,v,y,H,r){
 if(v<sill45-r-.24||v>back+r+.19||u>16.2+r)return false;
 if(Math.abs(v-sill45)<r+.12&&u<wide+r+.08){
  const axis=Math.min(Math.abs(u-gymDoors45[3]),Math.abs(u-gymDoors45[4]),Math.abs(u-gymDoors45[5]));
  if(y+H>6.285||axis>1.018-r)return true
 }
 if(v<sill45)return false;
 if(landingFloor45(u,v)>y+.242)return true;
 // Keep the slab edges, high landing and both sloping rails solid.
 if(v<=edge+r&&Math.abs(u-wide)<r+.08)return true;
 if(u>=upper-r&&Math.abs(v-edge)<r+.066&&u<end+r+.215)return true;
 if(Math.abs(v-back-.068)<r+.05||Math.abs(v-back)<r+.04&&u<end+r+.215)return true;
 return false
}
// Keep the same number and ordering of source triangles for V9 glass, shell
// edge profiles and the baked ambient occlusion table. The six former static
// glass boxes are transoms only, with real through-openings below.
export function gymEntrance45(box,front,glass,steel){
 for(let i=-5;i<=5;i++){
  const x=i?Math.sign(i)*(2.45+(Math.abs(i)-1)*4.08):0;
  const Y=i?(Math.abs(i)>=4?.13:7.48):11.72, hi=i?11.72:11.95;
  const w=i?3.7:41.25;
  box(x,(hi+Y)/2,front,w,hi-Y,.34,'#d8e3e4');
  for(let j=0;j<9;j++)box(x,(Y+(hi-Y)*(j+.5)/9),front-.182,w-.03,i?.038:.011,.026,'#96a6aa');
  for(let a of [-1,1])box(x+a*(w/2-.034),(Y+hi)/2,front-.194,.062,hi-Y,.045,'#e1e5e6');
 }
 for(const x of gymDoors45){
  box(x,6.945,sill45+.035,3.645,1.088,.069,glass,'glass');
  for(const a of [-1,1])box(x+a*1.067,4.99,sill45-.012,.10,2.68,.16,'#dce5e7');
  box(x,6.34,sill45,3.69,.12,.16,'#dce5e7');
  box(x,6.94,sill45-.037,.068,1.09,.082,steel)
 }
 for(const a of [-1,1])box(a*12.59,5.565,sill45,.552,3.83,.26,'#9caeaf');
 box(0,7.525,sill45,26,.09,.21,steel);
 for(const x of [-8.57,-4.49,0,4.49,8.57])box(x,5.566,sill45, x===0?1.16:.406,3.832,.27,'#c37958','clay')
}
export function gymLobby45(T,shape){
 const obj=new T.Object3D(),bins={};
 function part(x,y,z,w,h,d,color,rz=0,key='building'){
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,0,rz);
  obj.updateMatrix();(bins[key]??=[]).push([obj.matrix.clone(),new T.Color(color)])
 }
 const metal=0x475762,al=0xe3e8e5,stone=0xc2c5c1,slate=0x556669;
 const span=(x,X,y,Y,z,d,color)=>part((x+X)/2,(y+Y)/2,z,Math.hypot(X-x,Y-y)+.016,d,d,color,Math.atan((Y-y)/(X-x)));
 for(const x of gymDoors45)for(const a of [-1,1]){
  part(x+a*1.465,4.969,sill45,.703,2.612,.042,0x5b7989,0,'glass');
  part(x+a*1.831,4.969,sill45,.068,2.612,.115,al);
  for(let k=0;k<=4;k++)part(x+a*1.465,3.667+k*.649,sill45,.714,.05,.121,al);
 }
 const dz=edge-sill45,mid=(back+edge)/2,wd=back-edge;
 part(0,yTop/2,(edge+sill45)/2,wide*2,yTop,dz,stone);
 part(0,yTop/2,mid,upper*2,yTop,wd,stone);
 part(0,6.827,(sill45+back)/2,26.12,.18,back-sill45,0xe3e0db);
 for(const side of [-1,1]){
  part(side*14.64,6.827,mid,3.16,.18,wd,0xe3e0db);
  part(side*13.071,5.194,(edge+sill45)/2,.111,3.113,dz,0xeae9e4);
  part(side*13.025,5.22,(edge+sill45)/2,.057,2.829,dz-.147,0xbdc6c6);
  for(let i=0;i<=3;i++)part(side*12.991,5.22,sill45+.085+i*(dz-.17)/3,.056,2.869,.035,metal);
  part(side*14.614,5.142,edge-.056,3.194,3.284,.112,0xe1e2dc);
  part(side*16.173,5.142,mid,.084,3.284,wd+.035,0xe1e2dc);
  part(side*14.614,3.47,edge-.094,3.18,.16,.125,0x8d9394);
  part(side*16.173,3.47,mid,.137,.16,wd+.046,0x8d9394);
 }

 part(0,3.42,back+.068,32.4,6.815,.1,0xf0ede6);
 part(0,4.54,back+.01,14.94,1.77,.035,0x903e30);
 for(let i=-32;i<=32;i++)part(i*.227,4.54,back-.012,.034,1.75,.023,0xb95c40);
 part(0,3.819,back-.017,14.94,.126,.033,0x524e4b);
 for(let i=-7;i<=7;i++)part(i*2.1,6.734,-23.0,1.77,.026,.18,metal);
 for(let j=-7;j<=7;j++)part(j*2.1,6.714,-23.0,1.73,.023,.138,0xfff6dd,0,'lights');
 for(let j=-12;j<=12;j++){
  part(j,3.651,(edge+sill45)/2,.01,.003,dz-.006,0x959d9f);
  if(Math.abs(j)<upper)part(j,yTop+.001,mid,.01,.003,wd-.006,0x959d9f);
 }
 part(0,yTop+.001,-24.55,wide*2,.003,.012,0x959d9f);
 for(const sign of [-1,1]){
  for(const {from,to,y} of gymDescent45){
   const x=sign*(from+to)/2;
   part(x,y/2,mid,to-from,y,wd,0xb7bdbd);
   part(x,y-.022,mid,to-from-.002,.044,wd-.01,0xd2d4ce);
   part(sign*(to-.04),y+.002,mid,.043,.005,wd-.043,slate);
   part(sign*(to+.002),y-.032,mid,.005,.016,wd-.043,0x838985)
  }
  const stations=[[upper,yTop],[xStep(10)+depth,yTop-11*rise],[xStep(11),yTop-11*rise],[end+.191,0]];
  for(const z of [back,edge]){
   for(let i=0;i<3;i++){
    const [x,y]=stations[i],[X,Y]=stations[i+1];
    for(const level of [.93,.47])span(sign*x,sign*X,y+level,Y+level,z,.052,metal);
    const N=Math.ceil((X-x)/.37);
    for(let j=0;j<N;j++){
     const t=j/N,u=x+t*(X-x),h=y+(Y-y)*t+.93;
     const low=landingFloor45(Math.min(u+.003,end+.01),mid);
     part(sign*u,(low+h)/2,z,.029,h-low+.008,.032,metal);
    }
   }
   part(sign*(end+.191),.47,z,.045,.94,.05,metal);
  }
  // Outer edge of the high platform and its own guard above the descending stair.
  const length=wide-upper,midX=sign*(wide+upper)/2;
  for(let j=0;j<=18;j++)part(sign*(upper+length*j/18),yTop+.495,edge-.066,.031,.99,.035,al);
  for(let j=0;j<=8;j++)part(sign*(wide-.023),yTop+.495,sill45+(dz-.066)*j/8,.039,.99,.041,al);
  for(let y of [yTop+.185,yTop+.995]){
   part(midX,y,edge-.066,length+.028,.052,.06,metal);
   part(sign*(wide-.023),y,(edge+sill45-.066)/2,.06,.052,dz-.066,metal);
  }
 }
 for(const [key,rows] of Object.entries(bins)){
  const mat=key==='lights'?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.66,metalness:.09,
   ...(key==='glass'?{transparent:true,opacity:.68,depthWrite:false,roughness:.2}:{} )});
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,rows.length);
  mesh.name='W01 / 双向内梯 · '+key;mesh.userData.artReturn=true;mesh.receiveShadow=true;
  for(let i=0;i<rows.length;i++){mesh.setMatrixAt(i,rows[i][0]);mesh.setColorAt(i,rows[i][1])}
  shape.add(mesh)
 }
 if(typeof document==='undefined')return;
 function label(text,detail,x,y,z,angle,w,h){
  const el=document.createElement('canvas');el.width=1024;el.height=192;
  const g=el.getContext('2d');g.fillStyle='#153748';g.fillRect(0,0,1024,192);
  g.fillStyle='#ffe9aa';g.fillRect(0,0,15,192);g.textAlign='center';
  g.font='bold 70px Microsoft YaHei, sans-serif';g.fillStyle='#fffefa';g.fillText(text,515,85,953);
  g.font='38px Microsoft YaHei, sans-serif';g.fillStyle='#d2e4e4';g.fillText(detail,514,151,937);
  const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));
  m.name='W01 / '+text;m.position.set(x,y,z);m.rotation.y=angle;m.userData.artReturn=true;shape.add(m)
 }
 label('← 篮球主场       乒乓球室 · 羽毛球馆 →','由两侧内梯下行至一层  ·  游戏动线示意',0,5.02,back-.04,Math.PI,5.48,1.028);
}
// Use the existing push-and-return door motor at platform level. The inherited
// ground-floor door stays separate, including its original network room ID.
export function upperGymDoors45(T,S,scene,send,ground){
 const h=S.layout.find(q=>q.id==='W01');
 if(!h)return ground;
 const group=new T.Group(),id='public24-W01-upper';
 group.name='W01 / 六组上平台玻璃门';group.userData.v7Sample='W01';
 group.position.set(h.c[0],0,h.c[1]);group.rotation.y=-gymAngle45;scene.add(group);
 const system=createDoorSystem(T,scene,{onPush:send,onPresence:send,pushAxis:[-s,c]});
 const doors=gymDoors45.map((u,i)=>({id:'upper-'+i,axis:'x',start:u-1.013,end:u+1.013,panels:2,
  normal:sill45,bottom:yTop,top:6.278,style:'glazed',maxAngle:1.488}));
 if(system.activate({id,group,index:0,features:{doors}})!==12)throw Error('W01 upper doors');
 const p=ground.phy,upper=system.wrapPhysics(p),X=h.c[0]-s*sill45,Z=h.c[1]+c*sill45;
 const near=(x,z)=>Math.abs(x-X)<16&&Math.abs(z-Z)<11;
 const move=(key,a,dx,dz)=>near(a.x,a.z)?upper[key](a,dx,dz):p[key](a,dx,dz);
 const hit=(pt,y,height)=>near(...pt)&&system.blocked(pt,y,height);
 const phy={...p,blocked:(pt,y,H)=>hit(pt,y,H)||p.blocked(pt,y,H),
   move:(a,x,z)=>move('move',a,x,z),airMove:(a,x,z)=>move('airMove',a,x,z)};
 let remain=0;
 return {...ground,phy,upperGym:system,
  blocked:(pt,y,H)=>hit(pt,y,H)||ground.blocked(pt,y,H),
  step(actor,dt,others=[],net=null){
   ground.step(actor,dt,others,net);
   if(near(actor.x,actor.z)||others.some(o=>o&&near(o.x,o.z)))remain=4;
   if(remain<=0)return;
   remain-=dt;
   if(net?.active)net.applyDoorRoom(system,id+'/0');
   system.step(actor,dt,others);
   if(net?.active)net.observeDoorRoom(system,id+'/0')
  },
  dispose(){system.dispose();group.removeFromParent();ground.dispose()}
 }
}

// The public room and the two racket rooms share a continuous floor. Direction
// strips and signs terminate at their actual openings, never at a wall panel.
export function gymRoutes45(T,root,origin){
 const obj=new T.Object3D(),steps=[],light=[];
 const part=(x,y,z,w,h,d,col,turn=0,lamp=false)=>{
  obj.position.set(x-origin,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,turn,0);obj.updateMatrix();
  (lamp?light:steps).push([obj.matrix.clone(),new T.Color(col)])
 };
 const ivory=0xe9e5dc,trim=0x374955,rail=0x7b8c90,west=0x267975,east=0xb65034;
 function sign(text,detail,u,y,v,angle,width,at){
  const c=document.createElement('canvas');c.width=1024;c.height=220;
  const g=c.getContext('2d');g.fillStyle='#1b3a48';g.fillRect(0,0,c.width,c.height);
  g.fillStyle=at?'#e59b61':'#69ceb2';g.fillRect(0,0,25,c.height);
  g.textAlign='center';g.fillStyle='white';g.font='bold 81px Microsoft YaHei, sans-serif';g.fillText(text,528,96,955);
  g.font='44px Microsoft YaHei, sans-serif';g.fillStyle='#dbebee';g.fillText(detail,528,174,943);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const board=new T.Mesh(new T.PlaneGeometry(width,width*220/1024),new T.MeshBasicMaterial({map:tex}));
  board.position.set(u-origin,y,v);board.rotation.y=angle;board.name='W01 / '+text;root.add(board);
 }
 for(const tile of galleryTiles45)part(...tile);
 // Intersect only the skirting of the existing wall, with the walking zone clear.
 for(const side of [-1,1]){
  const right=side>0,col=right?east:west;
  const x=right?19.35:-17.886,w=right?4.27:3.28,b=right?17.18:-16.22;
  const near=-21.23,far=20.76,z=(near+far)/2;
  const runs=right?[[-21.12,-1.985],[1.655,20.78]]:[[-21.12,20.78]];
  for(const [lo,hi] of runs){
   const length=hi-lo,mid=(lo+hi)/2;
   part(b,.59,mid,.07,1.16,length,0xc7c7bd);
   part(b+.04*side,.113,mid,.06,.172,length,trim);
   part(b+.039*side,1.127,mid,.067,.091,length,col);
   const n=Math.ceil(length/1.23);
   for(let i=1;i<n;i++)part(b+.037*side,.64,lo+i*length/n,.009,.88,.012,rail)
  }
  const cap=right?5.35:4.23;
  part(x,cap,z,w,.17,far-near,ivory);
  for(const n of [-1,1])part(x+n*(w/2-.07),cap-.116,z,.111,.21,far-near,rail);
  for(let i=-5;i<=5;i++){
   const u=i*3.74;
   part(x,cap-.106,u,w,.06,.078,0xb8b7b2);
   for(let n of [-1,1]){
    part(x+n*.89,cap-.125,u,.176,.04,2.34,trim);
    part(x+n*.89,cap-.15,u,.143,.016,2.26,0xfff6de,0,true)
   }
  }
  // Lower junction, both faces of one suspended sign. Clear headroom > 2.65 m.
  for(const v of [-16.14,16.18]){
   const y=3.02;
   part(x,y,v,2.75,.603,.078,trim);
   for(let n of [-1,1])part(x+n*1.09,(y+.28+cap)/2,v,.036,cap-y-.28,.036,trim);
   if(v<0){
    sign(right?'篮球主场  →':'乒乓球室 · 羽毛球馆  →','游戏导向  /  动线示意',x,y,v-.043,Math.PI,2.72,right);
    sign('上平台入口  ↑','沿色带前行，由内梯上行',x,y,v+.043,0,2.72,right);
   }else{
    sign(right?'篮球主场  ←':'乒乓球室 · 羽毛球馆  ←','游戏导向  /  动线示意',x,y,v+.043,0,2.72,right);
    sign('环廊  ↑',right?'前往乒乓球室和羽毛球馆':'前往篮球主场',x,y,v-.043,Math.PI,2.72,right);
   }
  }
 }
 part(17.185,3.589,-.165,.088,.816,3.88,trim);
 sign('篮球主场','主馆局部实拍参照',17.235,3.59,-.165,Math.PI/2,3.78,true);
 for(const v of [-3.3,2.97]){
  part(17.188,2.23,v,.094,4.42,2.18,east);
  for(let n=-4;n<=4;n++)part(17.245,2.23,v+n*.207,.028,4.42,.061,0xc96746);
 }
 for(const [list,m,label] of [[steps,new T.MeshStandardMaterial({roughness:.78}),'地面与回廊'],[light,new T.MeshBasicMaterial(),'条灯']]){
  const g=new T.InstancedMesh(new T.BoxGeometry(),m,list.length);g.name='W01 / '+label;
  list.forEach(([mat,color],i)=>{g.setMatrixAt(i,mat);g.setColorAt(i,color)});
  root.add(g)
 }
}
