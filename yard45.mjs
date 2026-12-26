// The west road, lakeside walk, north game door and L02 keep their old axes.
// The photo shows a gate on the west of the south wall, not its dimensions.
const A=[-102.93,127.62],B=[-69.42,128.63],C=[-69.42,104.35];
const SOUTH=[A,B],G=2.85,half=1.18;
function axis([x,z],[X,Z]){
 const length=Math.hypot(X-x,Z-z),u=(X-x)/length,v=(Z-z)/length;
 return {x,z,u,v,length,point:(a,b=0)=>[x+u*a-v*b,z+v*a+u*b]};
}
const front=axis(...SOUTH),gate=front.point(G);
const outline=[
 [[-102.93,120.62],A,'brick'],[A,front.point(G-half-.24),'brick'],
 [front.point(G+half+.24),B,'brick'],[B,[-69.42,119.9],'brick'],
 [[-69.42,119.9],[-69.42,107.9],'lime'],[[-69.42,107.9],[-69.42,105.85],'door'],
 [[-69.42,105.85],C,'lime'],[C,[-70.38,100.28],'lime'],
 [[-70.38,100.28],[-73.65,97.22],'lime'],[[-73.65,97.22],[-79.5,95.93],'lime'],
 [[-79.5,95.93],[-86.5,95.93],'lime']
];
// Closed solids and collision use the same dimensioned schedule. Each corner
// is owned by one pier. Heights are absolute, including the buried footings.
const cache=new WeakMap(),fallback={grade22:{at:()=>0}};
function schedule(S=fallback){
 const key=S.grade22;
 if(cache.has(key))return cache.get(key);
 const H=key.at,parts=[],nodes=new Set(),roof=[],high=[],tileLines=[];
 function box(f,u,z,w,d,low,top,slot,color=0xffffff,hit=true){
  const [x,b]=f.point(u,z);
  const block={x,z:b,c:f.u,s:f.v,w:w/2,d:d/2,low,top,slot,color,hit};
  parts.push(block);return block;
 }
 const cap=0x866046,stone=0xd7c9ab,grey=0xc9bea3;
 const wallLevel=H(...gate)+2.88;
 const junction=(f,q)=>{
  const p=f.point(q),id=p.map(t=>t.toFixed(3)).join('/');
  if(nodes.has(id)||Math.abs(p[1]-gate[1])<.16&&Math.abs(p[0]-gate[0])<1.7)return;
  nodes.add(id);
  const ground=H(...p);
  box(f,q,0,.425,.448,ground-.19,wallLevel-.11,'rock',0xe9e4df);
  box(f,q,0,.43,.425,wallLevel-.11,wallLevel+.015,'plain',cap);
 };
 for(const [a,b,kind] of outline){
  const f=axis(a,b),n=Math.ceil(f.length/5.55);
  for(let j=0;j<=n;j++)junction(f,f.length*j/n);
  for(let j=0;j<n;j++){
   const u=f.length*j/n,v=f.length*(j+1)/n,m=(u+v)/2;
   const low=Math.min(...[u,m,v].map(t=>H(...f.point(t))))-.19;
   const w=v-u-.3,band=wallLevel-1.14;
   const panel=(lo,top,slot,depth,col)=>box(f,m,0,w,depth,lo,top,slot,col);
   if(kind==='door'){
    panel(low,wallLevel-.32,'plain',.185,0x583429);
    for(let k=0;k<10;k++)box(f,m+w*((k+.5)/10-.5),0,w/10-.014,.206,low,wallLevel-.32,'plain',k%2?0x824534:0x703d31);
    panel(wallLevel-.32,wallLevel-.11,'plain',.32,0x61382b);
   }else if(kind==='lime'){
    panel(low,wallLevel-2.54,'rock',.355);
    panel(wallLevel-2.54,wallLevel-.11,'plain',.32,0xe3dfd2);
   }else{
    panel(low,band-.045,'rock',.35);
    panel(band-.045,band+.018,'plain',.372,grey);
    panel(band+.018,wallLevel-.11,'brick',.313);
   }
   panel(wallLevel-.11,wallLevel-.035,'plain',.405,0x72513c);
   panel(wallLevel-.035,wallLevel,'plain',.4,0xa65637);
  }
 }
 const base=H(...gate),at=(u,v,y)=>{const [x,z]=front.point(G+u,v);return [x,base+y,z]};
 const beam=(u,v,w,d,y,h,col,mat='plain')=>box(front,G+u,v,w,d,base+y,base+y+h,mat,col);
 for(const s of [-1,1]){
  const mid=s*(half+.24);
  beam(mid,0,.534,.665,-.18,.49,0xe1dcd1,'rock');
  beam(mid,0,.48,.56,.31,2.45,0xf4efe2,'rock');
  beam(mid,0,.638,.726,2.76,.116,grey);
  beam(mid,0,.724,.813,2.876,.155,stone);
  beam(mid,0,.791,1.35,3.031,.153,grey);
  beam(mid,0,.57,2.11,3.184,.137,stone);
  for(const t of [-1,1]){
   beam(mid,.447*t,.37,.357,3.184,.25,0xcab690);
   beam(mid,.633*t,.459,.366,3.327,.18,0xe1cfa7);
   // Pale stepped returns supporting the small porch eaves.
   beam(mid,.766*t,.643,.183,3.325,.137,0xe7d9b6);
  }
 }
 beam(0,0,2*half,.46,2.633,.127,grey);
 beam(0,0,2*half-.09,.41,2.76,.271,stone);
 beam(0,0,2*half-.25,.39,3.031,.153,0xd0bd9f);
 beam(0,0,2.30,1.10,3.184,.137,stone);
 for(const s of [-1,1]){
  beam(0,.708*s,3.89,.194,3.485,.177,grey);
  for(let i=-5;i<=5;i++)beam(i*.342,.96*s,.104,.42,3.472,.11,0xe7d7b2);
  beam(0,.708*s,4.02,.245,3.659,.257,stone);
 }
 // Curved hipped roof. The ridge has finite length. All four pitches share
 // identical hip points, throat heights and eave thickness at their corners.
 const width=2.28,depth=1.64,ridge=.75;
 const sample=(face,a,t)=>{
  const run=ridge+(width-ridge)*t;
  const x=face===0?run*a:face===1?run:face===2?-run*a:-run;
  const z=(face===0?1:face===1?-a:face===2?-1:a)*depth*t;
  const h=3.71+.812*(1-t)**2+.069*(1-t)+.434*Math.abs(x/width)**4*Math.abs(z/depth)**2+.178*(1-t)*(x/run)**4;
  return at(x,z,h);
 };
 const down=p=>[p[0],p[1]-.167,p[2]];
 for(let f=0;f<4;f++){
  const count=f%2?14:20;
  for(let j=0;j<count;j++){
   const a=2*j/count-1,b=2*(j+1)/count-1,path=[];
   for(let i=0;i<=7;i++){
    const p=sample(f,a,i/7);path.push(p);
    if(i===7)break;
    const q=sample(f,b,i/7),r=sample(f,b,(i+1)/7),s=sample(f,a,(i+1)/7);
    roof.push({p,q,r,s,face:f,last:i===6,tip:f%2&&i===0});
    // Narrow local envelopes for overhead contacts, omitted from walking checks.
    const px=[p,q,r,s].map(pt=>(pt[0]-gate[0])*front.u+(pt[2]-gate[1])*front.v);
    const pz=[p,q,r,s].map(pt=>(pt[2]-gate[1])*front.u-(pt[0]-gate[0])*front.v);
    const ys=[p,q,r,s].map(pt=>pt[1]),U=Math.min(...px),V=Math.min(...pz),W=Math.max(...px),D=Math.max(...pz);
    const [x,z]=front.point(G+(U+W)/2,(V+D)/2);
    high.push({x,z,c:front.u,s:front.v,w:(W-U)/2+.008,d:(D-V)/2+.008,low:Math.min(...ys)-.167,top:Math.max(...ys)+(j===0?.124:.047)});
   }
   tileLines.push({path,r:j===0?.109:.036,col:j===0?0xa44b2d:(j%3?0xcf6740:0xd97447)});
  }
 }
 const crest=Array.from({length:25},(_,i)=>sample(0,i/12-1,0));
 tileLines.push({path:crest,r:.128,col:0xa64d2f});
 for(const side of [-1,1]){
  const start=crest[side===-1?0:24],tip=at(side*.81,0,5.001);
  tileLines.push({path:[start,tip],r:.084,col:0xad5536});
  const [x,z]=front.point(G+side*.775,0);
  high.push({x,z,c:front.u,s:front.v,w:.132,d:.137,low:start[1]-.125,top:tip[1]+.026});
 }
 const result={parts,roof,tileLines,high,base,down};
 cache.set(key,result);return result;
}
function meets(o,x,z,r){
 const dx=x-o.x,dz=z-o.z,du=Math.max(0,Math.abs(dx*o.c+dz*o.s)-o.w),dv=Math.max(0,Math.abs(dz*o.c-dx*o.s)-o.d);
 return du*du+dv*dv<=r*r;
}
export function yardBlocked45([x,z],y=0,H=1.72,r=.30,S=fallback){
 if(x< -104-r||x> -69+r||z<95.5-r||z>129.1+r)return false;
 if(!S?.grade22)S=fallback; // isolated indoor layout fitting has no terrain
 const {parts,high,base}=schedule(S),ground=S.grade22.at(x,z)+y,head=ground+H;
 const test=o=>ground<o.top&&head>o.low&&meets(o,x,z,r);
 return parts.some(test)||(head>base+3.53&&Math.abs(x-gate[0])<=2.47+r&&Math.abs(z-gate[1])<=1.86+r&&high.some(test));
}
export function yardReserve45(x,z,r=0){
 if(x< -104-r||x> -69+r||z<95.5-r||z>129.1+r)return false;
 // Retain low branches overhanging the enclosure, reserve the trunks and gate.
 return schedule().parts.some(o=>meets(o,x,z,Math.max(.12,r*.18)))||Math.hypot(x-gate[0],z-gate[1])<2.64+r*.4;
}
function texture(T,kind){
 const n=256,raw=new Uint8Array(n*n*4),brick=kind==='brick',pave=kind==='paving';
 const [cols,rows]=brick?[8,16]:pave?[4,6]:[4,8];
 const rgb=brick?[173,91,72]:pave?[192,185,169]:[204,195,178];
 let state=49154;
 const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)-.5;
 const tint=Array.from({length:rows*cols},()=>rnd()*(brick?39:20));
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const row=j*rows/n,k=Math.floor(row),col=i*cols/n+.5*(k%2),m=Math.floor(col);
  const seam=col-m<(brick?.036:.021)||row-k<(brick?.122:.045);
  const lum=rnd()*(brick?25:19)+tint[k*cols+m%cols]+3*Math.sin(i*.22+j*.19),b=(j*n+i)*4;
  for(let t=0;t<3;t++)raw[b+t]=Math.max(0,Math.min(255,(seam?(brick?205:153):rgb[t])+lum));
  raw[b+3]=255;
 }
 const tex=new T.DataTexture(raw,n,n,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.anisotropy=4;tex.needsUpdate=true;return tex;
}
export function buildYard45(T,S,scene){
 const root=new T.Group();root.name='礼园 / 院墙与廊门';scene.add(root);
 const {parts,roof,tileLines,down}=schedule(S),slots={};
 const color=new T.Color(),point=new T.Vector3(),obj=new T.Object3D();
 const tri=(k,col,a,b,c,uv)=>{
  const g=slots[k]??={pos:[],uv:[],color:[]};
  color.setHex(col);
  for(const p of [a,b,c]){g.pos.push(...p);g.color.push(color.r,color.g,color.b)}
  if(uv)g.uv.push(...uv);
 };
 const quad=(col,a,b,c,d)=>{tri('plain',col,a,b,c);tri('plain',col,a,c,d)};
 const cube=new T.BoxGeometry();
 function merge(geo,slot,col){
  const indexed=geo.index.array,{position,uv}=geo.attributes;
  obj.updateMatrix();
  for(let i=0;i<indexed.length;i+=3){
   const p=[],map=[];
   for(let j=i;j<i+3;j++){
    const a=indexed[j];point.fromBufferAttribute(position,a).applyMatrix4(obj.matrix);p.push(point.toArray());
    if(slot==='plain')continue;
    const side=i<12,cap=i>=12&&i<24;
    map.push(uv.getX(a)*(side?obj.scale.z:obj.scale.x)/(slot==='brick'?1.94:2.62),
     uv.getY(a)*(cap?obj.scale.z:obj.scale.y)/(slot==='brick'?1.12:1.83));
   }
   tri(slot,col,...p,map);
  }
 }
 for(const o of parts){
  obj.position.set(o.x,(o.low+o.top)/2,o.z);obj.scale.set(o.w*2,o.top-o.low,o.d*2);
  obj.rotation.set(0,-Math.atan2(o.s,o.c),0);
  merge(cube,o.slot,o.color);
 }
 for(const {p,q,r,s,last,tip} of roof){
  if(!tip){tri('plain',0xb95536,p,s,q);tri('plain',0xe3ceb0,down(p),down(q),down(s))}
  tri('plain',0xb95536,q,s,r);tri('plain',0xe3ceb0,down(q),down(r),down(s));
  if(last)quad(0xa34a31,s,down(s),down(r),r);
 }
 // Sweep one sealed rail down each tile line, sharing adjacent profiles.
 const up=new T.Vector3(0,1,0),side=new T.Vector3(),normal=new T.Vector3(),v=new T.Vector3();
 for(const {path,r,col} of tileLines){
  let prev;
  for(let i=0;i<path.length;i++){
   const [x,y,z]=path[i],a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
   v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
   side.crossVectors(v,up).normalize();normal.crossVectors(v,side).normalize();
   const ring=Array.from({length:6},(_,j)=>{
    const t=j*Math.PI/3;
    return point.set(x,y,z).addScaledVector(side,r*Math.cos(t)).addScaledVector(normal,r*Math.sin(t)).toArray();
   });
   for(let j=0;j<6;j++){
    const n=(j+1)%6;
    if(prev)quad(col,prev[j],prev[n],ring[n],ring[j]);
    else tri('plain',col,path[i],ring[n],ring[j]);
    if(i===path.length-1)tri('plain',col,path[i],ring[j],ring[n]);
   }
   prev=ring;
  }
 }
 cube.dispose();
 // Clip individual convex paving strips against the existing TIN, retaining
 // exposed lawn around the three garden trees and outside the west road.
 function pave(ring){
  const x=ring.map(t=>t[0]),z=ring.map(t=>t[1]);
  for(let f of S.grade22.facets25(Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z))){
   for(let i=0;i<ring.length&&f.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];
    const d=a=>(X-x)*(a[2]-z)-(Z-z)*(a[0]-x);
    let a=f.at(-1),l=d(a);const q=[];
    for(const b of f){
     const m=d(b);
     if((l<0)!==(m<0))q.push(a.map((v,j)=>v+(b[j]-v)*l/(l-m)));
     if(m>=0)q.push(b);a=b;l=m;
    }
    f=q;
   }
   for(let j=2;j<f.length;j++){
    const p=[f[0],f[j],f[j-1]].map(([x,y,z])=>[Math.fround(x),y+.024,Math.fround(z)]);
    const [a,b,c]=p;
    if((b[2]-a[2])*(c[0]-a[0])-(c[2]-a[2])*(b[0]-a[0])<1e-7)continue;
    tri('paving',0xffffff,...p,p.flatMap(([x,y,z])=>[x/2.74,z/2.46]));
   }
  }
 }
 const west=gate[0]-1.19,east=gate[0]+1.19;
 pave([[west,120.66],[east,120.66],[east,128.45],[west,128.45]]);
 pave([[east,120.66],[-75,120.66],[-75,122.63],[east,122.63]]);
 pave([[west,128.45],[-93.45,128.45],[-93.45,134.30],[-96.5,134.30],[west,132.55]]);
 const names={rock:'灰石墙脚与柱',brick:'分段红砖',plain:'粉墙与翘檐小门',paving:'院坪石径'};
 for(const [k,{pos,uv,color}] of Object.entries(slots)){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(color,3));
  if(uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  const material=new T.MeshLambertMaterial({vertexColors:true,map:k==='plain'?null:texture(T,k)});
  const m=new T.Mesh(g,material);m.name='X01 / '+names[k];m.userData.absolute22=true;
  m.castShadow=k!=='paving';m.receiveShadow=true;root.add(m);
 }
 root.userData.yard45={gate:[...gate],south:[A,B],faces:root.children.reduce((a,o)=>a+o.geometry.attributes.position.count/3,0),source:'学术礼堂_002、DJI_0116 7.22s。墙线、门宽和铺装适配游戏'};
 return root;
}
