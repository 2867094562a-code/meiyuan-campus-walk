// V8 RC2 | inward visual depth for existing V7 game facades. No survey/structural data.
// This never constructs a blind perimeter. Only recognised source face/colour pairs
// participate. A render-only layer: the original exterior, admission data and materials
// are retained. Units are scene art metres, not measurements of a real building.
import {levelPlan} from './facade-levels.mjs';
const OPEN=/^(?:X0[1-5]|W02|W04)$/;
export function wallDepthFor(h){const id=typeof h==='string'?h:h?.id||'';if(OPEN.test(id))return 0;
 if(id==='L02')return .30;if(id==='W01')return .32;if(id==='C01'||id==='N13')return .26;
 if(id[0]==='A')return .27;if(id[0]==='G')return .25;return .24}
export function wallDepthProfile(h){const wall=wallDepthFor(h);return {wall,glass:wall?.024:0,open:!wall,doorWidth:h.door?.w??0,doorHeight:2.64,entryPad:.14,scope:'仅冻结游戏外观的内衬美术尺度，非现场构造'}}

// Exact sRGB palette classes used by the frozen vertex-coloured groups (mesh-labelled
// glass batches have priority). Roofs, logos, steps, seats, screens, trim and metal are excluded.
const PS={
 teaching:{w:'e4e3d9 cecec4 ae654d 9b533d bbb9af a6a399 d0cfc5 a3a398',g:'476371 526c77 68818a 567382 536f79 71858b'},
 dorm:{w:'e9e6df b25a40 ab5036 ad5035 bb886d c2c2b8 f6f3eb',g:'668995 86a0a1 496974'},
 central:{w:'b35c45 bf6c50 944b3d f0eee6 d4d7d0 b47863 a57752 b78b69',g:'718d96 526d79 a1b7b8'},
 annex:{w:'b16853 e2e0d7 b0b3ad 98523f',g:'839da5'},
 drum:{w:'b7b4aa dce0df c9c5ba',g:'536b73 74909a 63858d 637e82 839699 677f85 99835d'},
 library:{w:'526575 bcb7aa',g:'566f83 627d94 566a81 728797 4e5b70 4e647d 647681 567391 607e99 516874 344b54'},
 gym:{w:'e47849 dd6c42 e4794e de6c42 e68350 e16e46 a1452b a24b35',g:'637f89'}};
const linKey=(r,g,b)=>((Math.round(r*4095)*4096+Math.round(g*4095))*4096+Math.round(b*4095));
function palette(T,id){const key=id==='C01'?'drum':id==='L01'?'library':id==='W01'?'gym':id[0]==='A'||id==='W03'||id==='W05'?'teaching':id[0]==='D'?'dorm':id[0]==='N'?'central':'annex';
 let map=new Map;for(const [tag,str]of Object.entries(PS[key]||{}))for(const s of str.split(' ')){let c=new T.Color('#'+s);map.set(linKey(c.r,c.g,c.b),tag)}
 return map}
const eps=1e-6,P=(x,y,z)=>[x,y,z],mix=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t),idp=p=>p.map(n=>Math.round(n*2000)).join(','),dist=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k]));
const area2=(p)=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0))*.5;
const sign2=p=>Math.sign(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0))||1;
function clip(p,plane){let a=p.at(-1),fa=plane(a),out=[];for(const b of p){const fb=plane(b);if((fa>eps)!==(fb>eps)&&Math.abs(fa-fb)>eps){const k=Math.max(0,Math.min(1,fa/(fa-fb)));out.push(mix(a,b,k))}if(fb>=-eps)out.push(b);a=b;fa=fb}
 return out.filter((v,i,a)=>!i||dist(v,a[i-1])>1e-5).filter((v,i,a)=>i!==a.length-1||a.length<2||dist(v,a[0])>1e-5)}
function subtract(p,planes){if(!p.length)return[];if(planes.some(fn=>p.every(q=>fn(q)<-eps)))return[p];if(planes.every(fn=>p.every(q=>fn(q)>=eps)))return [];let center=p;
 for(const plane of planes){center=clip(center,plane);if(center.length<3)return[p]}
 // A tangential touch is not a cut. Compare fan area in 3D.
 if(area3(center)<.00003)return [p];let out=[],inside=p;
 for(const plane of planes){const outside=clip(inside,q=>-plane(q));if(outside.length>=3&&area3(outside)>.000015)out.push(outside);inside=clip(inside,plane);if(inside.length<3)break}return out}
function normal(a,b,c){const u=b.map((v,k)=>v-a[k]),v=c.map((w,k)=>w-a[k]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
function area3(p){let sum=0;for(let j=1;j<p.length-1;j++)sum+=Math.hypot(...normal(p[0],p[j],p[j+1]))*.5;return sum}
const mean=a=>a[0].map((_,k)=>a.reduce((s,p)=>s+p[k],0)/a.length);
function inRing(x,z,r){let b=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],c=r[j];if((a[1]>z)!==(c[1]>z)&&x<(c[0]-a[0])*(z-a[1])/(c[1]-a[1])+a[0])b=!b}return b}
function appendEdges(r,holes,store){const s=sign2(r)*(holes?-1:1);for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz;if(L2<.002)continue;store.push({a,dx,dz,L2,nx:-s*dz/Math.sqrt(L2),nz:s*dx/Math.sqrt(L2)})}}
function nearest(a,x,z,ax,az){let low=Infinity,best=null;for(const e of a){const u=x-e.a[0],v=z-e.a[1],t=Math.max(0,Math.min(1,(u*e.dx+v*e.dz)/e.L2)),align=Math.abs(ax*e.nx+az*e.nz);
 if(align<.47)continue;const ds=(u-t*e.dx)**2+(v-t*e.dz)**2,cost=ds/(align*align)+4*(1-align);if(cost<low){low=cost;best=e}}
 if(!best)return null;return(ax*best.nx+az*best.nz)>=0?[ax,az]:[-ax,-az]}
function bounds(p){return [0,1,2].flatMap(k=>[Math.min(...p.map(q=>q[k])),Math.max(...p.map(q=>q[k]))])}
function tiles(b,pad,fn){const cs=5;for(let x=Math.floor((b[0]-pad)/cs);x<=Math.floor((b[1]+pad)/cs);x++)for(let z=Math.floor((b[4]-pad)/cs);z<=Math.floor((b[5]+pad)/cs);z++)for(let y=Math.floor((b[2]-pad)/cs);y<=Math.floor((b[3]+pad)/cs);y++)fn(x+'|'+y+'|'+z)}
function faceMatch(f,g){if(!g||f.kind!==g.kind||f.src!==g.src||Math.abs(f.nx*g.nx+f.nz*g.nz)<.9995)return null;
 const pts=new Map([...f.p,...g.p].map(p=>[idp(p),p]));if(pts.size!==4)return null;const q=[...pts.values()],N=normal(...f.p),len=Math.hypot(...N)||1;if(q.some(v=>Math.abs(v.reduce((a,n,j)=>a+(n-f.p[0][j])*N[j],0)/len)>.012))return null;const m=mean(q),t=[-f.nz,f.nx];
 q.sort((a,b)=>Math.atan2(a[1]-m[1],(a[0]-m[0])*t[0]+(a[2]-m[2])*t[1])-Math.atan2(b[1]-m[1],(b[0]-m[0])*t[0]+(b[2]-m[2])*t[1]));
 return Math.abs(area3(q)-area3(f.p)-area3(g.p))<.002?{...f,p:q}:null}
function collect(T,h,outer,hulls,stats){
 const lut=palette(T,h.id),inv=new T.Matrix4().makeTranslation(-h.c[0],0,-h.c[1]),M=new T.Matrix4(),V=new T.Vector3(),items=[];
 outer.updateWorldMatrix(true,true);outer.traverse(obj=>{if(obj.userData.artReturn||!obj.isMesh||!obj.geometry?.getAttribute('position'))return;let name=obj.name||'';
 if(h.id==='L01'&&name!=='L01_screen_glass_soffit_roof')return;if(h.id==='L02'&&!/^L02_(brick|glass)/.test(name))return;
 if(h.id==='W01'&&(!/W01-(clay|glass)/.test(name)))return;
 const geo=obj.geometry,attr=geo.getAttribute('position'),C=geo.getAttribute('color'),idx=geo.index,dim=idx?idx.count:attr.count,verts=new Array(attr.count);M.multiplyMatrices(inv,obj.matrixWorld);
 const at=i=>{if(!verts[i])verts[i]=V.fromBufferAttribute(attr,i).applyMatrix4(M).toArray();return verts[i]};
 const tag=i=>{if(h.id==='L02')return name.includes('glass')?'g':'w';if(!C)return null;
 const ck=linKey(C.getX(i),C.getY(i),C.getZ(i));return lut.get(ck)||null};
 let pending=null;const flush=f=>{if(f)items.push(f)};
 for(let j=0;j<dim;j+=3){const I=[0,1,2].map(k=>idx?idx.getX(j+k):j+k),kind=tag(I[0]);if(!kind)continue;stats.sourceTriangles++;const p=I.map(at),N=normal(...p),v=Math.hypot(...N),len=Math.hypot(N[0],N[2]);if(v<.007||len/v<.92)continue;
 const b=bounds(p),span=Math.hypot(b[1]-b[0],b[5]-b[4]);if(b[3]-b[2]<(kind==='g'?.22:.17)||span<(kind==='g'?.18:.145))continue;
 const c=mean(p),dir=nearest(hulls,c[0],c[2],N[0]/len,N[2]/len);if(!dir)continue;
 if(obj.userData.measureReturn)obj.userData.measureReturn[j/3]=kind==='g'?2:1;
 const f={kind,p,nx:dir[0],nz:dir[1],src:name};if(h.id==='G04'&&name==='G04-glass')f.sourceTriangle=j/3;const merged=pending&&faceMatch(pending,f);if(merged){flush(merged);pending=null}else{flush(pending);pending=f}
 }flush(pending)});return items}
function doorPlanes(h,depth){const c=h.c,d=h.door;if(!d)return null;const x=d.p[0]-c[0],z=d.p[1]-c[1],l=Math.hypot(...d.n)||1,n=[d.n[0]/l,d.n[1]/l],t=[-n[1],n[0]],u=p=>(p[0]-x)*t[0]+(p[2]-z)*t[1],v=p=>(p[0]-x)*n[0]+(p[2]-z)*n[1],pad=depth+.15;
 return [p=>d.w/2+pad-u(p),p=>d.w/2+pad+u(p),p=>v(p)+.60+pad,p=>8.1+pad-v(p),p=>2.68-p[1]]}
function windowPlanes(w,nx,nz){const u=q=>-nz*q[0]+nx*q[2],proj=w.map(q=>[u(q),q[1]]),s=sign2(proj);return proj.map((a,i)=>{const b=proj[(i+1)%proj.length],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return p=>s*(dx*(p[1]-a[1])-dy*(u(p)-a[0]))/L+.002})}
function compile(T,h,outer,root,stats){
 const cell=wallDepthProfile(h);if(cell.open)return;const convert=r=>r.map(p=>[p[0]-h.c[0],p[1]-h.c[1]]),ring=convert(h.ring),hulls=[];appendEdges(ring,false,hulls);
 try{const lf=levelPlan(h);if(lf.levels.length>1){const i=Math.min(1,lf.levels.length-1);for(const a of lf.partsFor(i)){appendEdges(convert(a.o),false,hulls);for(const hole of a.h)appendEdges(convert(hole),true,hulls)}}}catch{/* use the model's original game polygon, never an invented solid shell */}
 const fs=collect(T,h,outer,hulls,stats),panes=fs.filter(f=>f.kind==='g'),index=new Map,dedup=new Set(),DP=doorPlanes(h,cell.wall);
 root.userData._paneQA=[];
 const bins={w:{p:[],edges:new Map},g:{p:[],edges:new Map}};const tri=(arr,a,b,c)=>{if(Math.hypot(...normal(a,b,c))<.00001)return;arr.push(...a,...b,...c)};
 const edge=(bin,a,b,A,B,nx,nz)=>{const f=idp(a),s=idp(b),key=(f<s?f+'|'+s:s+'|'+f)+'|'+Math.round(nx*28)+'|'+Math.round(nz*28);
 if(bin.edges.has(key)){bin.edges.delete(key);stats.seamsSuppressed++;}else bin.edges.set(key,[a,b,A,B])};
 panes.forEach((f,i)=>{f.c=mean(f.p);f.b=bounds(f.p);tiles(f.b,0,k=>{if(!index.has(k))index.set(k,[]);index.get(k).push(i)})});
 // Only these two source window quads in the immutable G04 annex acquired extra diagonal-fin reveals.
 // A true clear pane needs a swept void; on the intersecting low wing keep existing face/reveal geometry,
 // except the mistakenly extended reveal endcaps behind the pane. The source has opaque faces in front.
 const guardedAll=h.id==='G04'?panes.filter(f=>f.src==='G04-glass'&&[90,91,216,217].includes(f.sourceTriangle)).map(w=>{const v=p=>(p[0]-w.c[0])*w.nx+(p[2]-w.c[2])*w.nz;return {w,b:w.b,planes:[...windowPlanes(w.p,w.nx,w.nz),p=>.425-v(p),p=>v(p)+.425]}}):[];
 const guarded=guardedAll.filter(s=>s.w.sourceTriangle<216),crossReveal=guardedAll.find(s=>s.w.sourceTriangle>=216);
 function ringDistance(x,z){let low=Infinity;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[j],b=ring[i],u=b[0]-a[0],v=b[1]-a[1],s=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));low=Math.min(low,Math.hypot(x-a[0]-s*u,z-a[1]-s*v))}return low}
 for(const f of fs){const b=bounds(f.p),c=mean(f.p),key=f.kind+'/'+f.p.map(idp).sort().join(';');if(dedup.has(key))continue;dedup.add(key);
 let polys=[f.p];if(DP&&b[2]<2.70){let qq=subtract(f.p,DP);if(qq.length!==1||qq[0]!==f.p)stats.doorCutFaces++;polys=qq}
 if(f.kind==='w'&&polys.length){const found=new Set;tiles(b,1.6,k=>{for(const i of index.get(k)||[])found.add(i)});
  for(const i of found){const g=panes[i];if(Math.abs(f.nx*g.nx+f.nz*g.nz)<.986||Math.abs((g.c[0]-c[0])*f.nx+(g.c[2]-c[2])*f.nz)>1.52||g.b[2]>=b[3]-.002||g.b[3]<=b[2]+.002)continue;
   const cut=windowPlanes(g.p,f.nx,f.nz),q=[];for(const poly of polys){const minus=subtract(poly,cut);if(minus.length!==1||minus[0]!==poly)stats.windowOcclusionsCut++;q.push(...minus)}polys=q;if(!polys.length)break;
  }}
 if(f.kind==='w'&&polys.length&&guarded.length){for(const w of guarded){
   if(b[0]>w.b[1]+.75||b[1]<w.b[0]-.75||b[4]>w.b[5]+.75||b[5]<w.b[4]-.75||w.b[2]>=b[3]-.002||w.b[3]<=b[2]+.002)continue;
   const step=[f.nx*cell.wall,0,f.nz*cell.wall],zero=[0,0,0];
   const swept=w.planes.map(plane=>{const grow=Math.max(0,plane(step)-plane(zero));return p=>plane(p)+grow});
   const pieces=[];for(const poly of polys){const sub=subtract(poly,swept);if(sub.length!==1||sub[0]!==poly)stats.windowOcclusionsCut++;pieces.push(...sub)}polys=pieces;if(!polys.length)break;
  }}
 const d=f.kind==='w'?cell.wall:cell.glass,bin=bins[f.kind];
 for(const poly of polys){if(poly.length<3||area3(poly)<.002)continue;
  const back=poly.map(p=>P(p[0]+f.nx*d,p[1],p[2]+f.nz*d));if(back.some(p=>!inRing(p[0],p[2],ring)&&ringDistance(p[0],p[2])>.018)){stats.rejectedOutside++;continue}
  const a=area3(poly);if(f.kind==='w'){stats.wallPanels++;stats.solidArea+=a}else{stats.glassPanels++;stats.glazingArea+=a;if(a>1.15&&root.userData._paneQA.length<20&&((stats.glassPanels%9)===1||!root.userData._paneQA.length))root.userData._paneQA.push([mean(poly),[f.nx,0,f.nz]])}
  for(let j=1;j<back.length-1;j++)tri(bin.p,back[0],back[j+1],back[j]);for(let i=0;i<poly.length;i++){const j=(i+1)%poly.length;edge(bin,poly[i],poly[j],back[i],back[j],f.nx,f.nz)}
 }}
 for(const [kind,bin] of Object.entries(bins)){const glass=kind==='g';for(const [a,b,A,B] of bin.edges.values()){
   if(glass||!crossReveal){tri(bin.p,a,b,B);tri(bin.p,a,B,A);stats[glass?'glassReveals':'wallReveals']++;continue}
   let reveal=[a,b,B,A],emit=[reveal];{const W=crossReveal.w,nt=normal(a,b,B),nD=Math.hypot(...nt)||1;
    const mid=mean(reveal),v=(mid[0]-W.c[0])*W.nx+(mid[2]-W.c[2])*W.nz;
    if(Math.abs((nt[0]*W.nx+nt[2]*W.nz)/nD)>.995&&v>.285&&v<.355&&mid[1]>=W.b[2]-2&&mid[1]<=W.b[3]+2)emit=subtract(reveal,crossReveal.planes);
   }for(const p of emit){for(let j=1;j<p.length-1;j++)tri(bin.p,p[0],p[j],p[j+1]);}if(emit.length)stats[glass?'glassReveals':'wallReveals']++}
  const p=bin.p;if(!p.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
  const mat=new T.MeshStandardMaterial(glass?{color:0xb4cfce,roughness:.27,metalness:.055,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide}:{color:0xd0cec2,roughness:.89,metalness:0,side:T.DoubleSide});
  const mesh=new T.Mesh(g,mat);mesh.name='V8 inward '+(glass?'glazing':'solid wall')+' / '+h.id;mesh.userData.visualCategory=glass?'glass':'wall';mesh.castShadow=false;mesh.receiveShadow=false;root.add(mesh);stats.addedTriangles+=p.length/9;
 }
 stats.solidArea=+stats.solidArea.toFixed(3);stats.glazingArea=+stats.glazingArea.toFixed(3);stats.materialBatches=root.children.length;
}
/** Register cheaply. Use setActive(true) just on approach/inside; dispose to release caches. */
export function addInteriorWallDepth(T,scene,h,exterior){
 if(!h?.id||!exterior?.isObject3D)throw Error('V8 exterior liner requires a registered shell');
 const profile=wallDepthProfile(h),root=new T.Group();root.name='V8/wall-depth/'+h.id;root.position.set(h.c[0],0,h.c[1]);root.visible=false;
 const stats={id:h.id,artDepth:profile.wall,glassDepth:profile.glass,open:profile.open,scope:'render-only, estimated game shell',sourceTriangles:0,wallPanels:0,glassPanels:0,wallReveals:0,glassReveals:0,seamsSuppressed:0,rejectedOutside:0,doorCutFaces:0,windowOcclusionsCut:0,solidArea:0,glazingArea:0,addedTriangles:0,materialBatches:0,built:false};
 root.userData={id:h.id,stats,gameOnly:true};if(scene)scene.add(root);
 let disposed=false,pending=null;
 function prewarm(){if(disposed||stats.built||pending!==null||profile.open)return;const fn=()=>{pending=null;if(!disposed)ensure()};pending=typeof globalThis.requestIdleCallback==='function'?globalThis.requestIdleCallback(fn,{timeout:350}):globalThis.setTimeout(fn,0)}
 function ensure(){if(disposed)throw Error('liner disposed');if(!stats.built){if(exterior?.userData.nativeEntry25){
   // Already solid, including the offset rear face. Never project a second liner onto this wall.
   const parts=exterior.userData.solidSchedule25;
   stats.nativeVolume=true;stats.sourceTriangles=parts.reduce((n,p)=>n+p.count,0);stats.wallPanels=parts.filter(p=>p.k==='body').length;
   stats.glassPanels=parts.filter(p=>p.k==='glass').length;stats.materialBatches=exterior.children.length;root.userData._paneQA=[];
  }else compile(T,h,exterior,root,stats);stats.built=true;}return root}
 return {group:root,stats,profile,ensure,prewarm,setActive(on){if(disposed)return;if(on&&!profile.open)ensure();root.visible=!!on&&!profile.open},dispose(){if(disposed)return;if(pending!==null){if(typeof globalThis.cancelIdleCallback==='function')globalThis.cancelIdleCallback(pending);else globalThis.clearTimeout(pending);pending=null}root.removeFromParent();root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});root.clear();disposed=true}}
}
