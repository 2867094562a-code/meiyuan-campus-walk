// A single anonymous teaching-foyer illustration. Reference photographs establish broad material
// families, not the position of art, furnishings or signs in any real building.
import {hall38 as spec} from './data/hall38-data.mjs';
export function createFoyer38(T,S,scene,cells,lifts) {
 const cell=cells.get('A01'),h=cell?.h,car=lifts.find(q=>q.id==='A01');
 if(!h||!car||!T?.Group||!T?.BoxGeometry)return null;
 const [x,z]=h.door.p,[nx,nz]=h.door.n,L=Math.hypot(nx,nz),xx=nz/L,xz=-nx/L;
 const toLocal=(a,b)=>[(a-x)*xx+(b-z)*xz,(a-x)*-xz+(b-z)*xx];
 const world=(u,v)=>[x+xx*u-xz*v,z+xz*u+xx*v],angle=Math.atan2(nx,nz);
 const [u,v]=toLocal(...car.center);
 if(Math.abs(u+1.9)>.009||Math.abs(v-11.6)>.009||Math.abs(h.levelYs[1]-4.5)>.00001)return null;
 const group=new T.Group();
 group.name='V38 / A01 / entry hall';group.userData.fixedDatum=S.grade22?.pads[h.id]??0;
 group.rotation.y=angle;group.position.set(x,0,z);group.visible=false;
 scene.add(group);
 const state={ready:false,batches:0,map:'waiting',marks:spec.marks.length,parts:spec.parts.length,chairs:spec.seats.length,queued:false};
 function merge(){
  if(state.ready)return;
  const kit=new T.BoxGeometry(),p=kit.attributes.position,n=kit.attributes.normal,idx=kit.index.array;
  const bins=new Map(),color=new T.Color();
  for(const [key,mat,tint,px,py,pz,w,ht,dep,yaw,shading] of spec.parts){
   if(!bins.has(mat))bins.set(mat,{pos:[],norm:[],col:[],indices:[]});
   const B=bins.get(mat),off=B.pos.length/3,co=Math.cos(yaw),si=Math.sin(yaw);
   color.set('#'+tint);
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i),dx=a*w,dy=b*ht,dz=c*dep;
    let lift=dy;
    if(mat===3&&b>0){lift+=Math.sin(px*51+pz*53)*.018;}
    B.pos.push(px+dx*co+dz*si+(mat===3&&b>0?.08*si:0),py+lift,pz-dx*si+dz*co+(mat===3&&b>0?.08*co:0));
    const mx=n.getX(i),my=n.getY(i),mz=n.getZ(i);
    B.norm.push(mx*co+mz*si,my,-mx*si+mz*co);
    const ao=shading[(a>0?1:0)|(b>0?2:0)|(c>0?4:0)]/255;
    B.col.push(color.r*ao,color.g*ao,color.b*ao);
   }
   for(const k of idx)B.indices.push(off+k)
  }
  kit.dispose();
  for(const [kind,B]of bins){
   const g=new T.BufferGeometry();
   for(const [k,p]of [['position',B.pos],['normal',B.norm],['color',B.col]])g.setAttribute(k,new T.Float32BufferAttribute(p,3));
   g.setIndex(B.indices);g.computeBoundingSphere();
   const opts=kind===2?{emissive:0xfff2d6,emissiveIntensity:1.32,roughness:.5}:
    {roughness:kind===1?.48:.74,metalness:kind===1?.225:.018,emissive:0x090c0d,emissiveIntensity:.46};
   const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,...opts}));
   mesh.name='V38 / foyer / '+['building','outline','fluorescent','foliage'][kind];group.add(mesh);
  }
  // Closed, low-rise terrazzo bed with an opening for the lift. UVs lock to the design grid.
  const [x0,z0,x1,z1]=spec.extent;
  const V=([a,b])=>new T.Vector2(a,-b);
  const rect=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(V),hole=spec.hole.map(V);
  const tris=T.ShapeUtils.triangulateShape(rect,[hole]),poly=[...rect,...hole];
  const positions=[],uv=[];
  const add=(pt,y)=>{positions.push(pt.x,y,-pt.y);uv.push((pt.x-x0)/(x1-x0),1-(-pt.y-z0)/(z1-z0))};
  for(const [i,j,k] of tris){
   for(const id of [i,j,k])add(poly[id],.016);
   for(const id of [k,j,i])add(poly[id],.010);
  }
  for(const ring of [rect,hole]){
   const list=T.ShapeUtils.isClockWise(ring)===(ring===rect)?ring:[...ring].reverse();
   for(let i=0;i<list.length;i++){
    const a=list[i],b=list[(i+1)%list.length];
    add(a,.016);add(b,.016);add(b,.010);add(b,.010);add(a,.010);add(a,.016)
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();
  let map=null;
  if(typeof document!=='undefined'){
   map=new T.TextureLoader().load(new URL('./data/hall38-grain.png',import.meta.url).href,()=>{state.map='ready'},undefined,()=>{state.map='failed'});
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  }
  const floor=new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.55,metalness:.043,map,color:0xf7f6f2,side:T.DoubleSide}));
  floor.name='V38 / foyer / terrazzo';group.add(floor);
  if(typeof document!=='undefined'){
   // All lettering is local, unbranded and only part of the game.
   for(const [px,py,pz,w,ht,yaw,label,bg,fg,sub] of spec.marks){
    const cv=document.createElement('canvas');cv.width=512;cv.height=Math.max(96,Math.round(cv.width*ht/w));
    const pen=cv.getContext('2d'),cw=cv.width,ch=cv.height;
    pen.fillStyle=bg;pen.fillRect(0,0,cw,ch);pen.fillStyle=fg;
    pen.textAlign='center';pen.textBaseline='middle';
    if(label==='~'){
     pen.strokeStyle='#416472';pen.lineWidth=1.6;
     for(let j=12;j<cw;j+=20){pen.beginPath();pen.moveTo(j,0);pen.lineTo(j,ch);pen.stroke()}
     for(let j=12;j<ch;j+=20){pen.beginPath();pen.moveTo(0,j);pen.lineTo(cw,j);pen.stroke()}
     pen.beginPath();for(const [k,[a,b]]of [[.02,.56],[.12,.56],[.18,.45],[.21,.56],[.29,.56],[.318,.72],[.357,.15],[.385,.87],[.415,.54],[.49,.54],[.57,.34],[.64,.56],[.79,.56],[.84,.45],[.88,.56],[.98,.56]].entries())pen[k?'lineTo':'moveTo'](a*cw,b*ch);
     pen.strokeStyle=fg;pen.lineJoin='round';pen.lineWidth=5;pen.stroke();
    }else{
     pen.font='600 '+Math.floor(ch*(sub?.446:.51))+'px "Microsoft YaHei",sans-serif';
     pen.fillText(label,cw*.5,ch*(sub?.375:.5),cw*.92);
     if(sub){pen.font='500 '+Math.floor(ch*.158)+'px "Microsoft YaHei",sans-serif';pen.fillText(sub,cw*.5,ch*.793,cw*.90)}
    }
    const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const sign=new T.Mesh(new T.BoxGeometry(w,ht,.006),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
    sign.name='V38 / foyer / label';sign.position.set(px,py,pz);sign.rotation.y=Math.PI+yaw;group.add(sign)
   }
  }
  group.updateMatrixWorld(true);state.ready=true;state.batches=group.children.length
 }
 function bind(r){
  if(r.id!=='A01'||r.index!==0||r.features.foyer38)return;
  const transform=(u,v)=>r.placement.toLocal(...world(u,v)),delta=angle-r.group.rotation.y,y0=r.group.position.y;
  for(const b of spec.colliders){
   const [x,z]=transform(b.x,b.z);
   r.features.colliders.push({...b,x,z,yaw:b.yaw+delta,y0:b.y0-y0,y1:b.y1-y0})
  }
  for(const b of spec.seats){
   const [x,z]=transform(b.x,b.z);
   r.features.seats.push({...b,x,z,yaw:b.yaw+delta,y:b.y-y0,floorY:b.floorY-y0,exits:b.exits.map(q=>transform(...q))})
  }
  const [x0,z0,x1,z1]=spec.extent,[mx,mz]=transform((x0+x1)/2,(z0+z1)/2);
  r.features.supports.push({id:'foyer-floor',shape:'box',x:mx,z:mz,w:x1-x0,d:z1-z0,yaw:delta,baseY:-y0,y:.016-y0});
  r.features.foyer38=true
 }
 function update(cam,aerial=false){
  const dist=Math.hypot(cam.position.x-x,cam.position.z-z),was=group.visible;
  state.near=!aerial&&dist<128&&cam.position.y>=-.25&&cam.position.y<h.levelYs[1];
  if(!state.near){group.visible=false;return}
  if(dist<128&&!state.ready&&!state.queued){
    state.queued=true;
    const build=()=>{state.queued=false;if(state.near)merge()};
    if(typeof requestIdleCallback==='function')requestIdleCallback(build,{timeout:112});else setTimeout(build,1)
  }
  if(dist<22&&!state.ready)merge();
  group.visible=state.ready&&dist<(was?99:88)&&cam.position.y<43;
 }
 return {group,bind,update,merge,state}
}
