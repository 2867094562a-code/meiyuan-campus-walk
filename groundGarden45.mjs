import {eastReserve54} from './eastReach54.mjs';
import {linkReserve53} from './linkStream53.mjs';
// Low seasonal cover only. Local reference: 花色湄园 002/020/022, stills 37,
// 49 and 370. Species, distribution and calendar are illustrative. No media.
// A half-metre raster over the actual turf triangles is eroded again before
// placement. S.gardenRoute45 is the existing guide data, never a second route.
function turfMask(S,trees){
 const G=S.grade22,sheet=G.sheet||G.gardenSheet45,header=new Uint32Array(sheet,0,4);
 const [west,north,east,south]=S.extent,ox=Math.floor(Math.min(west,S.westPlot45?.bb?.[0]??west))-2,oz=Math.floor(north)-2;
 const W=Math.ceil((east+2-ox)*2),H=Math.ceil((south+2-oz)*2),m=new Uint8Array(W*H);
 const a=new Float32Array(sheet,16,13*header[1]);
 // Rasterise the base layer at cell centres. The outside terrain, synthetic
 // playing fields, vertical rims and all paved or submerged faces are excluded.
 const col=x=>Math.ceil((x-ox)*2-.5),row=z=>Math.ceil((z-oz)*2-.5);
 for(let i=0;i<a.length;i+=13){
  if(a[i]!==0xc9d4bf||Math.abs(a[i+4]+.044)>.0002||Math.abs(a[i+8]+.044)>.0002||Math.abs(a[i+12]+.044)>.0002)continue;
  let x=a[i+1],z=a[i+2],u=a[i+5],v=a[i+6],X=a[i+9],Z=a[i+10];
  if(z>v){let t=x;x=u;u=t;t=z;z=v;v=t}
  if(v>Z){let t=u;u=X;X=t;t=v;v=Z;Z=t}
  if(z>v){let t=x;x=u;u=t;t=z;z=v;v=t}
  if(Z-z<1e-6)continue;
  const l=Math.max(0,row(z)),h=Math.min(H,row(Z));
  for(let j=l;j<h;j++){
   const w=oz+(j+.5)*.5,A=x+(X-x)*(w-z)/(Z-z),B=w<v?x+(u-x)*(w-z)/(v-z):u+(X-u)*(w-v)/(Z-v);
   const b=Math.max(0,col(Math.min(A,B))),e=Math.min(W,col(Math.max(A,B)));
   if(e>b)m.fill(1,j*W+b,j*W+e)
  }
 }
 function box(x,z,X,Z,pad=0){
  const x1=Math.max(0,col(x-pad)),x2=Math.min(W,col(X+pad)),end=Math.min(H,row(Z+pad));
  if(x1>=x2)return;
  for(let j=Math.max(0,row(z-pad));j<end;j++)m.fill(0,j*W+x1,j*W+x2)
 }
 function disc(x,z,R){
  const end=Math.min(H,row(z+R));
  for(let j=Math.max(0,row(z-R));j<end;j++){
   const dz=oz+(j+.5)*.5-z,dx=Math.sqrt(Math.max(0,R*R-dz*dz)),l=Math.max(0,col(x-dx)),r=Math.min(W,col(x+dx));
   if(l<r)m.fill(0,j*W+l,j*W+r)
  }
 }
 function bound(r,p){
  const xx=r.map(a=>a[0]),zz=r.map(a=>a[1]);
  box(Math.min(...xx),Math.min(...zz),Math.max(...xx),Math.max(...zz),p)
 }
 function corridor(line,r){
  for(let i=1;i<line.length;i++){
   const [x,z]=line[i-1],X=line[i][0]-x,Z=line[i][1]-z,n=Math.max(1,Math.ceil(Math.hypot(X,Z)/r));
   for(let j=0;j<=n;j++)disc(x+X*j/n,z+Z*j/n,r*1.16)
  }
 }
 for(const g of S.gates)disc(...g.c,71);
 // Avoid the two short vertical seams where the new slope joins legacy soil.
 if(S.westPlot45){
  corridor([[-493.41,-17.034],[-485.637,-24.049]],.28);
  corridor([[-500.055,-12.311],[-498.432,-12.502]],.28);
 }
 for(const [x,z]of trees)disc(x,z,.43);
 // Later N13 pools, outflow and stone banks were cut above the base TIN.
 corridor([[249,-2],[241,16],[235,29],[230,45],[224,61],[217,73]],9.55);
 box(193.34,71.57,225.65,97.32);box(228.83,-52.75,280.28,4.76);
 for(const q of S.gardenRoute45)corridor(q.line,3.14);
 for(const b of S.layout){
  const pad=/^(?:A0[1-8]|L0[12]|X01|C01|N13|W01|G07)$/.test(b.id)?8.87:/^D/.test(b.id)?3.68:4.81;
  bound(b.ring,pad);
  if(b.door?.n){const {p,n}=b.door;corridor([p,[p[0]-n[0]*9,p[1]-n[1]*9]],2.74)}
 }
 for(const f of S.propBlocks??[]){
  const w=(f.w||0)/2+(f.radius||0),d=(f.d||0)/2+(f.radius||0);
  box(f.x-w,f.z-d,f.x+w,f.z+d,.76)
 }
 for(const [x,z]of S.gameLampLayout||[])disc(x,z,1.03);
 for(const [x,z]of S.shore18?.stones??[])disc(x,z,.53);
 for(const [x,z]of S.shore18?.shrubs??[])disc(x,z,.81);
 for(const rail of S.shore18?.rails??[])corridor(rail.p,.712);
 for(const t of [...S.terrain22.bands,...S.terrain22.gardens])box(...t.bb,.75);
 for(const q of S.land){
  if(q.kind==='lake')for(const r of q.parts)corridor([...r.o,r.o[0]],1.41)
 }
 // The east row has discrete tree squares, not one sealed strip.
 for(const [x,z] of [[161,47.74],[165.94,47.58],[170.69,47.55],[175.42,47.41],
   [179.7,47.42],[180,42.62],[179.72,37.58],[179.57,32.82],[179.92,52.5],
   [179.96,57.66],[179.92,62.74],[179.88,67.87],[179.82,73.01]])box(x-1,z-1,x+1,z+1,.17);
 // Rebuilt decks, added outdoor steps and parking above the base TIN.
 // The two gates are already rejected independently above.
 for(const b of [
   // Keep the stadium, covered track and its parking entrance. Outside
   // that apron, the actual F01/F03 hard surfaces already cut the turf TIN.
   [-413,-107,-290,132],[-256,-58,-220,28],[-220,-33,-138,101],
   [-138,1,-111,70],[-273,113,-136,223],
   [-149,208,-109,279],[-137,263,-77,300],[-106,86,-59,147],
   // East return of the Song court wall, beyond its planted bed.
   [278.6,-222.86,293.65,-214.76],
   // Flush paving above grass is absent from stepSurface, e.g. courtAprons45,
   // the L02 west court, the parcel station and the library forecourt.
   [-21.17,-97.25,-18.83,-4.8],[-18.83,-77.5,-8.09,-73.82],[-18.83,-42.93,-6.82,-39.25],
   [34.18,-82.43,91.84,-77.14],[91.84,-83.763,94.28,-75.807],
   [120.82,-162.03,147.18,-156.21],[147.18,-161.19,158.29,-157.05],
   [128.84,-156.21,132.44,-148.5],[123.9,-128.24,127.63,-100.42],[155.2,-126.44,157.42,-113.35],
   [-101.5,134.3,-67.8,173.7],[484.36,-126.38,533,-99.13],
   [36.31,21.68,158.4,50.4],[36.31,50.4,85.22,98.38],[168,92,174.06,106.86],
   // The islet has its own elevated soil shell and rooted tufts (isle25).
   [156,147,188,171],
   // Raised west crosswalk, upper apron and short lakeshore landing at the motto stone.
   [36,91.7,49,99.1],[36,21,62,60.5],[83,186,105,201],
   [48,30,171,147],[158.9,11,185.4,31.65],[91,209,152,318],[155,260,171,273],
   [141,-84,259,-5],[325,-179,433,-30],[309,10,408,99],
   [332,145,427,199],[218,257,282,318],[248,246,281,257],[325,-99,346,-49],
   [240,-359,282,-312],[264,-286,344,-266],[301,-267,423,-174],
   [385,-251,478,-126],[106,-255,151,-195],[170,-249,213,-191],
   // Fitted courts and canopied walkways beyond their host footprints.
   [-78,-51,-46,-7],[123,-132,160,-104],[265,-224,286,-195],[205,-182,257,-164],
   [-19,-15,102,-9],[431,-48,453,-31],[130,-162,145,-149],[150,-217,165,-204],
   [201,-320,209,-246],[251,-218,262,-201],[333,-353,343,-293],[264,-316,274,-307],
   [58,-237,63,-219],[63,-303,70,-256],[182,-302,193,-244],
   [91,-122,102,-35],[-19,-87,-9,-75],[-13,-50,-4,-43],[255,-134,264,-119]
  ])box(...b,.74);
 return {m,W,H,ox,oz}
}
const info={
 spring:{density:.93,shoot:1.03,base:0x4c6630,tip:0xa1bc5c,leaf:0x70a049,bloom:0xed94b1,count:15,forks:6},
 summer:{density:1,shoot:1.22,base:0x31512b,tip:0x8cae4f,leaf:0x509250,bloom:0xde645d,count:18,forks:7},
 autumn:{density:.84,shoot:.96,base:0x61582e,tip:0xc6ae58,leaf:0x967939,bloom:0xc8833d,count:14,forks:5},
 winter:{density:.59,shoot:.68,base:0x655a43,tip:0xbaab77,leaf:0x667645,bloom:0x978056,count:10,forks:4}
};
const tau=2*Math.PI;
function key(x,z,s=0){
 let a=Math.imul(x,0x1f123bb5)^Math.imul(z,0x05491333)^Math.imul(s,0x723983);a^=a>>>16;
 a=Math.imul(a,0x45d9f3b);a^=a>>>16;
 return (a>>>0)/4294967296
}
// Each leaf has a root, a widening shoulder and a folded taper. Grass uses a
// rooted curved ribbon. Far blades keep their bases and gain width as count falls.
function foliage(T,name,kind,lod){
 const f=info[name],p=[],rgb=[],winter=name==='winter',autumn=name==='autumn';
 const color=h=>new T.Color(h),b=color(f.base),tip=color(f.tip),green=color(f.leaf),bark=color(0x675433);
 const point=(a,angle,r,y)=>[a[0]+r*Math.cos(angle),a[1]+y,a[2]+r*Math.sin(angle)];
 const tri=(a,b,c,A,B=A,C=A)=>{
  p.push(...a,...b,...c);for(const q of [A,B,C])rgb.push(q.r,q.g,q.b)
 };
 const ribbon=(a,t,u,v,c,d)=>{tri(a,t,u,c,c,d);tri(t,v,u,c,d,d)};
 const leaf=(o,t,r,dy,w,c,d)=>{
  const mid=point(o,t,r*.45,dy*.64+.011),l=point(mid,t-tau*.25,w,0),s=point(mid,t+tau*.25,w,-.007);
  const end=point(o,t,r,dy);tri(o,l,s,c,d,d);tri(l,end,s,d,d,d)
 };
 const stem=(a,z,w,c)=>{
  const u=[a[0]-w,a[1],a[2]-w],v=[a[0]+w,a[1],a[2]+w];
  const e=[z[0]-.6*w,z[1],z[2]-.6*w],d=[z[0]+.6*w,z[1],z[2]+.6*w];
  ribbon(u,v,e,d,c,c);
  if(!lod)ribbon([a[0]+w,a[1],a[2]-w],[a[0]-w,a[1],a[2]+w],[z[0]+w*.55,z[1],z[2]-w*.55],[z[0]-w*.55,z[1],z[2]+w*.55],c,c)
 };
 if(kind===0){
  const n=Math.max(4,Math.round(f.count*[1,.63,.34][lod])),sections=3-lod;
  for(let i=0;i<n;i++){
   const theta=i*2.39996+key(i,6)*.83,rad=.018+key(i,5)*.172;
   const a=[rad*Math.cos(theta),-.013,rad*Math.sin(theta)];
   const reach=.042+.098*key(i,7),height=(.106+.09*key(i,8))*f.shoot;
   const w=(.009+.009*key(i,98))*Math.sqrt(f.count/n);
   const tipColor=tip.clone().multiplyScalar(.78+.34*key(i,12));
   let L=point(a,theta+1.571,w,0),R=point(a,theta-1.571,w,0),old=b;
   for(let j=1;j<=sections;j++){
    const t=j/sections,m=point(a,theta,t*t*reach,height*t*(1.097-.097*t)),d=w*(1-t*t*.64);
    if(j===sections)tri(L,R,m,old,old,tipColor);
    else{
     const l=point(m,theta+1.571,d,0),r=point(m,theta-1.571,d,0),cc=b.clone().lerp(tipColor,t);
     ribbon(L,R,l,r,old,cc);L=l;R=r;old=cc
    }
   }
  }
 }else if(kind===1){
  const n=Math.max(3,f.forks-lod*2),levels=(winter?3:5)-lod,root=[0,-.022,0];
  for(let i=0;i<n;i++){
   const t=i*2.39996,reach=.112+key(i,61)*.124,y=(.26+.138*key(2,i))*(.54+.47*f.shoot);
   const top=point(root,t,reach,y);
   stem(root,top,.009,bark);
   for(let j=0;j<levels;j++){
    const h=1-j*.63/levels;
    const node=point(root,t,reach*h,y*h),theta=t+2.39996*j;
    const tw=green.clone().multiplyScalar(.84+key(i,j,5)*.44);
    if(autumn&&j%2===1)tw.lerp(color(0xab5734),.63);
    const r=(.075+.053*key(4,j))*(1+.13*lod),d=.041+.046*key(j,i);
    leaf(node,theta,r,d,r*.345,b,tw);
    if(lod<2&&!winter)leaf(node,theta+3.01,r*.88,d*.64,r*.337,b,tw)
   }
  }
 }else{
  const n=lod?1:2,orange=color(0xe3ab38);
  for(let i=0;i<n;i++){
   const t=i*2.43,root=[.027*i,-.011,.043*i],y=(.324-.066*i)*f.shoot;
   const top=point(root,t,.104,y);stem(root,top,lod?.007:.0048,b);
   for(let j=0;j<(lod?2:4);j++){
    const u=.32+j*.153;
    leaf(point(root,t,.104*u,y*u),t+j*2.4,.098,.056,.028,b,green)
   }
   if(winter||autumn){
    for(let j=0;j<(lod?3:6);j++)leaf(top,j*2.39996,.028,.054,.014,bark,tip);
    continue
   }
   const N=lod?5:8,hue=color(f.bloom),end=hue.clone().lerp(color(0xffe3c5),.28);
   for(let j=0;j<N;j++){
    const a=t+tau*j/N;
    leaf(top,a,lod?.074:.057,.018+.012*key(i,j),lod?.035:.019,hue,end);
    tri(top,point(top,a,.015,.025),point(top,a+tau/N,.015,.025),orange)
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
 const norm=g.attributes.normal;
 for(let i=0;i<norm.count;i++){
  const m=norm.getY(i)<0?-1:1,x=norm.getX(i)*m*.38,y=.72+.28*Math.abs(norm.getY(i)),z=norm.getZ(i)*m*.38,w=Math.hypot(x,y,z);
  norm.setXYZ(i,x/w,y/w,z/w)
 }
 g.computeBoundingSphere();return g
}
// Only the regraded west plot can contain retagged outer soil, whose real
// vertices lie up to 70 mm below grade. Cache the heights of fixed seeds
// by clipping them to the actual grass triangles. The sheet is released.
function westRootHeights45(S,step){
 const G=S.grade22;
 if(!S.westPlot45||!G.westSlope45)return null;
 const sheet=G.sheet||G.gardenSheet45,n=new Uint32Array(sheet,0,4)[1];
 const a=new Float32Array(sheet,16,n*13),level=new Map();
 for(let j=0;j<a.length;j+=13){
  if(a[j]!==0xc9d4bf||Math.abs(a[j+4]+.044)>.0002)continue;
  const x=a[j+1],z=a[j+2],u=a[j+5],v=a[j+6],X=a[j+9],Z=a[j+10];
  const x0=Math.max(-563,Math.min(x,u,X)),x1=Math.min(-467,Math.max(x,u,X));
  const z0=Math.max(-40,Math.min(z,v,Z)),z1=Math.min(7,Math.max(z,v,Z));
  if(x1<=x0||z1<=z0)continue;
  const U=u-x,V=v-z,P=X-x,Q=Z-z,det=U*Q-P*V;
  if(Math.abs(det)<1e-10)continue;
  for(let b=Math.ceil(z0/step-.369);b<=z1/step+.369;b++)for(let i=Math.ceil(x0/step-.377);i<=x1/step+.377;i++){
   const dx=(i+.754*(key(i,b,2)-.5))*step-x,dz=(b+.737*(key(i,b,3)-.5))*step-z;
   const m=(Q*dx-P*dz)/det,t=(U*dz-V*dx)/det;
   if(m<0||t<0||m+t>1)continue;
   level.set(i*2048+b,(1-m-t)*a[j+3]+m*a[j+7]+t*a[j+11]-.0145)
  }
 }
 return level
}
// The same lattice is sampled on desktop and touch. Coarse input omits a
// deterministic subset and uses smaller rings. No grass under the camera is cut.
export function createGroundGarden45(T,scene,S,mob=false,trees=[]){
 const G=S.grade22;
 const stats={ready:false,season:null,mobile:!!mob,meshes:0,visible:0,triangles:0,updates:0,active:0,tiers:[0,0,0],families:[0,0,0]};
 const empty=()=>{};
 if(!(G?.sheet||G?.gardenSheet45)||!S.gardenRoute45?.length)return {stats,setSeason:empty,update:empty,dispose:empty};
 const {m,W,H,ox,oz}=turfMask(S,trees);
 const root=new T.Group();root.name='Campus turf / planted edges';
 root.userData.noCollision=true;root.userData.absolute22=true;
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 // Both sides of these tiny folded leaves receive the same hemisphere fill.
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal*=faceDirection;')
 };
 mat.customProgramCacheKey=()=>'groundGarden45-1';
 const rings=mob?[7.7,15.5,23.6]:[11.5,23.5,39.4];
 const caps=mob?[[169,312,252],[17,37,42],[27,41]]:[[562,986,1140],[43,93,109],[82,106]];
 stats.rings=rings;stats.capacity=caps.flat().reduce((a,b)=>a+b,0);
 const step=.793,westHeight=westRootHeights45(S,step),order=[],r=Math.ceil(rings[2]/step)+1;
 for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){
  const d=dx*dx+dz*dz;if(d<=r*r)order.push([dx,dz,d])
 }
 order.sort((a,b)=>a[2]-b[2]);
 // Half a grid step of camera rounding plus both jitter axes is < 1 m.
 // Beyond these bounds, the existing outer density test must reject the
 // sample even on flat ground. Skip hashing its offsets and probing the TIN.
 const nearLimit=((rings[0]+1)/step)**2,midLimit=((rings[1]+1)/step)**2;
 const M=new T.Matrix4(),color=new T.Color(),Y=new T.Vector3();
 const pools=caps.map((a,k)=>a.map((n,j)=>{
  const g=foliage(T,'spring',k,j),mesh=new T.InstancedMesh(g,mat,n);
  mesh.name='Ground garden / '+['tuft','shrub','forb'][k]+' / '+j;
  mesh.count=0;mesh.userData.absolute22=true;mesh.userData.noCollision=true;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.receiveShadow=true;
  mesh.boundingSphere=new T.Sphere(new T.Vector3(),rings[j]+1);
  mesh.boundingBox=new T.Box3();
  root.add(mesh);return mesh
 }));
 scene.add(root);
 const all=pools.flat();
 stats.meshes=all.length;stats.season='spring';stats.ready=true;
 const dir=new T.Vector3(),prior=new T.Vector3();
 let lastX=Infinity,lastZ=Infinity,lastY=Infinity,lastCam=null,disposed=false,focus=0;
 function setSeason(name){
  if(disposed||!Object.hasOwn(info,name)||stats.season===name)return;
  for(const [k,pool]of pools.entries())for(const [j,o]of pool.entries()){
   const old=o.geometry;o.geometry=foliage(T,name,k,j);old.dispose()
  }
  stats.season=name;lastX=Infinity;if(lastCam)update(lastCam)
 }
 // Reject every cell touching the planting radius, not just the root. There
 // must be underlying grass on a 2 m square, including across tile borders.
 function clear(x,z){
  const u=Math.floor(2*(x-ox)),v=Math.floor(2*(z-oz));
  if(u<2||u>=W-2||v<2||v>=H-2)return false;
  const i=v*W+u;
  if(!m[i])return false;
  if(x>245&&x<311&&z> -220&&z< -12&&eastReserve54(x,z,.91))return false;
  if(x< -19&&x> -64&&z> -25&&z<105&&linkReserve53(x,z,.91))return false;
  if(x>134&&x<260&&z> -91&&z< -68)return false;
  for(let j=i-W*2;j<=i+2*W;j+=W)if(!(m[j-2]&&m[j-1]&&m[j]&&m[j+1]&&m[j+2]))return false;
  return true
 }
 function update(cam){
  if(disposed||!cam?.position)return;
  lastCam=cam;const {x:X,y:Y0,z:Z}=cam.position;
  const dx=X-lastX,dz=Z-lastZ,dy=Y0-lastY;
  // Keep a little outside the diagonal field of view to avoid edge popping
  // when walking or turning between instance updates.
  const view=cam.isPerspectiveCamera&&cam.getWorldDirection;
  if(view)cam.getWorldDirection(dir);
  const cutoff=view?Math.cos(Math.atan(Math.tan(cam.fov*Math.PI/360)*Math.hypot(cam.aspect,1)/(cam.zoom||1))+.265):-1;
  if(dx*dx+dz*dz+dy*dy<(mob?2.32:1.41)&&(!view||dir.dot(prior)>.988&&Math.abs(cutoff-focus)<.046))return;
  prior.copy(dir);focus=cutoff;
  lastX=X;lastZ=Z;lastY=Y0;stats.updates++;
  stats.visible=stats.triangles=stats.active=0;stats.tiers.fill(0);stats.families.fill(0);
  for(const o of all){o.count=0;o.boundingBox.makeEmpty()}
  const f=info[stats.season],x0=Math.round(X/step),z0=Math.round(Z/step);
  if(Y0-G.at(X,Z)<rings[2]+6)for(let j=0;j<order.length;j++){
   const [di,dj,gridD2]=order[j],i=x0+di,b=z0+dj,h=key(i,b,47);
   if(h>f.density*(gridD2>midLimit?(mob?.195:.267):gridD2>nearLimit?(mob?.342:.578):(mob?.58:1)))continue;
   const x=(i+.754*(key(i,b,2)-.5))*step,z=(b+.737*(key(i,b,3)-.5))*step;
   if(!clear(x,z))continue;
   const y=G.at(x,z),d=Math.hypot(X-x,Z-z,Y0-y);
   if(view&&(x-X)*dir.x+(y-Y0)*dir.y+(z-Z)*dir.z<d*cutoff-2.45)continue;
   if(d>=rings[2]||h>(d>rings[1]?f.density*(mob?.195:.267):d>rings[0]?f.density*(mob?.342:.578):1))continue;
   // Low mixed verge clusters, grass-dominant lawns and brighter dormitory
   // borders. Broad gradient bands follow the site rather than the camera.
   const slope=G.find(x,z);if(slope<0)continue;
   const local=x> -562&&x< -492&&z> -32&&z<5;
   const A=local?(G.at(x+.01,z)-G.at(x-.01,z))*50:G.plane[slope*3];
   const B=local?(G.at(x,z+.01)-G.at(x,z-.01))*50:G.plane[slope*3+1],grade=A*A+B*B;
   if(grade>.124)continue;
   const north=z< -65,shore=z>17&&z<232&&x> -126&&x<265;
   const patch=Math.sin(x*.284-z*.367)+Math.sin(x*.641+z*.294)+Math.cos(x*.14+z*.385);
   const grow=key(i,b,7);
   const k=patch>(north?1.24:shore?1.5:1.76)&&grow<.47&&grade<.059?1:
    patch<(north?-1.21:shore?-2.16:-1.73)&&grow<.58&&grade<.048?2:0;
   const jolt=(key(i,b,6)-.5)*2.36;
   const tier=d+jolt<rings[0]?0:d+jolt<rings[1]?1:2;
   if(k===2&&tier===2)continue;
   const o=pools[k][tier];
   if(o.count>=caps[k][tier])continue;
   const scale=.803+.376*key(i,b,34),angle=tau*key(i,b,21),c=Math.cos(angle)*scale,s=Math.sin(angle)*scale;
   const fade=Math.min(1,(rings[2]-d)*.188);
   const Ht=(.83+.35*key(i,b,97))*(north||shore?1:.81)*(1-grade*1.87)*fade;
   // Bases are embedded into the same -44 mm turf as the vertex shader,
   // with the local TIN tangent under every cluster instead of an upright disk.
   const rootY=westHeight&&x< -467?Math.min(y-.047,westHeight.get(i*2048+b)??Infinity):y-.047;
   M.set(c,0,-s,x,c*A+s*B,Ht,-s*A+c*B,rootY,s,0,c,z,0,0,0,1);
   const shade=.826+.183*key(i,b,41)+patch*.039;
   color.setRGB(shade*(north?.973:1.04),shade,shade*(shore?1.08:.96));
   o.setMatrixAt(o.count,M);o.setColorAt(o.count,color);o.count++;
   o.boundingBox.expandByPoint(Y.set(x,y,z));stats.families[k]++;stats.tiers[tier]++
  }
  for(const o of all){
   o.visible=o.count>0;
   if(!o.count)continue;
   stats.active++;stats.visible+=o.count;stats.triangles+=o.count*o.geometry.attributes.position.count/3;
   o.boundingBox.expandByScalar(.83);o.boundingBox.getBoundingSphere(o.boundingSphere);
   for(const ar of [o.instanceMatrix,o.instanceColor]){
    ar.clearUpdateRanges();ar.addUpdateRange(0,o.count*ar.itemSize);ar.needsUpdate=true
   }
  }
 }
 function dispose(){
  if(disposed)return;
  disposed=true;root.removeFromParent();
  for(const o of all){o.geometry.dispose();o.dispose()}
  mat.dispose();lastCam=null;stats.ready=false
 }
 return {setSeason,update,dispose,stats}
}
