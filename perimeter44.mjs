import {outline44} from './data/edge44.mjs';
import {bayParts44,boxTriangle44,span44} from './bay44.mjs';
import {bayAO44} from './data/bayAO44.mjs';
// One game-only perimeter shared by the walkable world and all rendering quality levels.
// The real extent, profiles, fence heights and pitch are unknown. No surveying data here.
const memo=new WeakMap();
const key=(x,z)=>x*4096+z;
export function edgeProfile44(S){
 if(!S?.campus?.length||!S.grade22?.at)return null;
 if(memo.has(S))return memo.get(S);
 const cells=new Map(),lines=[],at=S.grade22.at;
 for(const route of outline44){
  const arr=[];
  for(let j=1;j<route.length;j++){
   const [x0,z0]=route[j-1],[x1,z1]=route[j],l=Math.hypot(x1-x0,z1-z0);
   const n=Math.max(1,Math.round(l/span44));
   const dx=(x1-x0)/n,dz=(z1-z0)/n,L=l/n,ax=dx/L,az=dz/L;
   for(let k=0;k<n;k++){
    const x=x0+k*dx,z=z0+k*dz,y=at(x,z),dy=at(x+dx,z+dz)-y;
    let gap=0,cover=0;
    for(let t=0;t<=10;t++)for(let q=-1;q<=1;q++){
     const dY=y+t*.1*dy-at(x+t*.1*dx+az*q*.14,z+t*.1*dz-ax*q*.14);
     gap=Math.max(dY,gap);cover=Math.max(-dY,cover)
    }
    const g={x,z,ax,az,dx,dz,L,y,dy,gap,cover,drop:Math.max(0,gap-.093)};
    arr.push(g);
    const ax0=Math.floor((Math.min(x,x+dx)-1.25)/12),ax1=Math.floor((Math.max(x,x+dx)+1.25)/12),
     az0=Math.floor((Math.min(z,z+dz)-1.25)/12),az1=Math.floor((Math.max(z,z+dz)+1.25)/12);
    for(let u=ax0;u<=ax1;u++)for(let v=az0;v<=az1;v++){
     const h=key(u,v);if(!cells.has(h))cells.set(h,[]);cells.get(h).push(g);
    }
   }
  }
  lines.push(arr)
 }
 function blocks([x,z],y,H,R=.30){
  if(y>2.45||y+H<-.16)return false;
  const list=cells.get(key(Math.floor(x/12),Math.floor(z/12)));if(!list)return false;
  for(const e of list){
   const u=Math.max(0,Math.min(e.L,(x-e.x)*e.ax+(z-e.z)*e.az)),pier=u<.19||u>e.L-.19;
   if((x-e.x-u*e.ax)**2+(z-e.z-u*e.az)**2>=(R+(pier?.196:.142))**2)continue;
   const offset=e.y+e.dy*u/e.L-at(x,z);
   if(y<(pier?1.638:1.474)+offset&&y+H>offset-.18-e.drop)return true;
  }
  return false;
 }
 const profile={lines,blocks};memo.set(S,profile);return profile
}
export function installEdge44(T,S,scene){
 const profile=edgeProfile44(S);if(!profile)return ()=>{};
 const parts=bayParts44();if(bayAO44.length!==parts.length*36)throw Error('外围墙遮蔽数量与构件不一致');
 const mat=new T.MeshStandardMaterial({roughness:.76,metalness:.074,vertexColors:true});
 function shape(role){
  const p=[],c=[],n=[];
  for(let i=0;i<parts.length;i++){
   if(parts[i][0]!==role)continue;
   const raw=boxTriangle44(T,parts[i]);
   for(let j=0;j<36;j++){
    const b=j*9,shade=.647+.353*bayAO44[i*36+j]/255;
    p.push(raw[b],raw[b+1],raw[b+2]);n.push(...raw.subarray(b+6,b+9));
    c.push(raw[b+3]*shade,raw[b+4]*shade,raw[b+5]*shade);
   }
  }
  const geo=new T.BufferGeometry();
  for(const [k,x]of [['position',p],['normal',n],['color',c]])geo.setAttribute(k,new T.Float32BufferAttribute(x,3));
  return geo
 }
 const geometry=[0,1,2].map(shape),root=new T.Group();root.name='Public landscape / low wall and uprights';root.userData.absolute22=true;scene.add(root);
 const tiles=[],tint=new T.Color(),M=new T.Matrix4();
 let bays=0;
 for(const arr of profile.lines)for(let k=0;k<arr.length;k+=26){
  const chunk=arr.slice(k,k+26),posts=chunk.slice(),last=chunk[chunk.length-1];
  if(k+26>=arr.length)posts.push({...last,x:last.x+last.dx,z:last.z+last.dz,y:last.y+last.dy});
  const bounds=new T.Box3(),meshes=[];
  for(const role of [0,1,2]){
   const list=role?chunk:posts,m=new T.InstancedMesh(geometry[role],mat,list.length);
   m.userData.absolute22=true;m.receiveShadow=true;m.name=['V44 / landscape pier','V44 / plinth and handrail','V44 / vertical tracery'][role];
   list.forEach((s,i)=>{
    const {x,y,z,ax,az,dx,dz,dy,drop}=s;
    if(role)M.set(dx/span44,0,-az,x,dy/span44,1,0,y,dz/span44,0,ax,z,0,0,0,1);
    else M.set(ax,0,-az,x,0,1,0,y,az,0,ax,z,0,0,0,1);
    m.setMatrixAt(i,M);const tone=.965+.029*Math.sin(x*.723+z*.431);
    m.setColorAt(i,tint.setRGB(tone,tone,tone*.987));
   });
   m.computeBoundingBox();m.computeBoundingSphere();bounds.union(m.boundingBox);root.add(m);meshes.push(m)
  }
  bays+=chunk.length;tiles.push({bounds,meshes,near:true});
 }
 scene.userData.perimeter44={bays,sections:tiles.length,sharedAO:bayAO44.length};
 return (cam,f,far)=>{
  for(const tile of tiles){
   const d=tile.bounds.distanceToPoint(cam.position),inView=d<Math.min(far,730)&&f.intersectsBox(tile.bounds);
   if(d<81)tile.near=true;else if(d>96)tile.near=false;
   for(let i=0;i<3;i++)tile.meshes[i].visible=inView&&(i<2||tile.near);
  }
 }
}
