// The outlet of N13, registered against the local metre grid. Photographic
// evidence determines the course. Water levels and hidden sections are fitted.
import {pool25} from './pool25.mjs';
import {lakeGeo} from './modules/atmosphere/geo.js';

// West and east bank stations. Section 1–2 passes under the existing road.
// Changes in pool height line up with the two transverse stone sills.
const rows=[
 [243,-1.25,253.3,-.10],
 [238.2,2.33,252.3,5.44],
 [232.94,16.55,247.2,19.43],
 [231.65,21.6,245.53,24.6],
 [229.22,26.6,242.66,30.31],
 [227.2,33.4,240.1,37],
 [225.45,39.6,238.68,43.18],
 [224.02,46.72,237.31,51.29],
 [220.4,52.7,235.6,58.95],
 [218.57,58.27,232.74,64.92],
 [215.81,64.74,227.05,68.53],
 [211.0,70.4,223.4,72.4],
 [203.6,74.28,222.64,76.28],
 [198.36,76.91,222.8,78.69],
 [196.1,80.45,222.86,80.45]
];
const west=rows.map(q=>q.slice(0,2)),east=rows.map(q=>q.slice(2));
const ring=(a,b)=>[...west.slice(a,b+1),...east.slice(a,b+1).reverse()];
const eastBay=[[218.65,80.45],[222.86,80.45],[222.75,87],[222.52,92],[222.15,95.225],[218.65,95.225]];
export const bridge45=[west[1],east[1],east[2],west[2]];
export const riverLevels45=[
 {y:.77,outline:[...ring(0,5),[250,-.25]]}, {y:.225,outline:ring(5,8)},
 {y:.034,outline:[...west.slice(8),eastBay[0],...eastBay.slice(3).reverse(),eastBay[2],...east.slice(8).reverse()]}
];
// Convex cuts share edges with the rendered terraces. A crossing keeps its
// road, paint, path and collision surfaces intact. Only its soffit is new.
export const riverCuts45=rows.slice(1).flatMap((r,i)=>i===1?[]:[[west[i],east[i],east[i+1],west[i+1]]]);
const mid=[(west[1][0]+east[1][0])*.5,(west[1][1]+east[1][1])*.5];
riverCuts45.splice(0,1,[west[0],[250,-.25],mid,west[1]],[[250,-.25],east[0],east[1],mid]);
riverCuts45.push(eastBay);
const lines=[
 [west[1],east[1]], [west[2],east[2]],
 [[195.74,80.66],[218.46,80.66]],[[218.46,80.66],[218.46,95.44]],[[218.46,95.44],[222.58,95.44]]
];
export const riverRails45=lines;
function inward(poly){
 return poly.map(([x,z],i)=>{
  const [u,v]=poly[(i+1)%poly.length],len=Math.hypot(u-x,v-z);
  const a=(z-v)/len,b=(u-x)/len;
  return (X,Z)=>a*(X-x)+b*(Z-z);
 });
}
const reaches=riverCuts45.map(pts=>{
 const x=pts.map(p=>p[0]),z=pts.map(p=>p[1]);
 return {x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...z),z1:Math.max(...z),edges:inward(pts)};
});
const road=inward(bridge45);
export function overBridge45(x,z){return road.every(edge=>edge(x,z)>=-1e-6)}
export function channel45(x,z,r=0){
 if(x<196-r||x>254+r||z< -1.26-r||z>95.23+r)return false;
 for(const p of reaches){
  if(x<p.x0-r||x>p.x1+r||z<p.z0-r||z>p.z1+r)continue;
  if(p.edges.every(t=>t(x,z)>=-r))return true;
 }
 return false;
}
export function riverBlock45(x,z,y,r){
 if(x<194||x>255||z< -2||z>97)return false;
 if(channel45(x,z,r+.17))return true;
 if(y>1.129)return false;
 for(const [[a,b],[c,d]] of lines){
  const dx=c-a,dz=d-b, t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
  if((x-a-t*dx)**2+(z-b-t*dz)**2<(r+.09)**2)return true;
 }
 return false;
}
// Streamside group in the existing game's instancing inventory and collision grid.
export function riverTrees45(existing){
 const out=[];
 const poses=[[222,25],[218,30],[213,34],[207,42],[205,48],[201,54],[197.6,60],[200,63],
  [224,32],[219,38],[215,42],[211,47],[209,53],[206,60],[202.7,66],[199,71],
  [221,44],[218,48],[215,53],[211.2,58.1],[207.6,63],[205,71],[213,63.4],[217,56.6],
  [225,25],[220,20],[215,25],[210,26],[209,32],[203,39],[201,45],[203.3,49.9],
  [241.2,43.2],[228.9,71.8],[225.6,81.4],[226.12,90],[234.4,63.6],[237.1,60.3]];
 for(const [i,[x,z]] of poses.entries()){
  if(channel45(x,z,1.25)||[...existing,...out].some(([u,v])=>(x-u)**2+(z-v)**2<10.3))continue;
  const k=Math.sin(x*16.8+z*2.1);
  out.push([x,z,i<32?10.9+k*2.3:6.72+k,2.08+k*.27,i<32?2:1,i*2.4,.91+.12*k])
 }
 return out
}

const lerp=(a,b,t)=>a+(b-a)*t;
const between=([x,z],[u,v],t)=>[lerp(x,u,t),lerp(z,v,t)];
const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v);
export function addRiver45(T,scene,root,H,S,pebbles){
 let seed=2760313;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const walls=[],colors=[],C=new T.Color(),M=new T.Object3D();
 const boxes=[],boulders=[],tubes=[],grass=[],tints=[];
 const face=(a,b,c,d,color)=>{
  C.setHex(color);
  for(const p of [a,b,c,a,c,d]){walls.push(...p);colors.push(C.r,C.g,C.b)}
 };
 const XYZ=([x,z],y)=>[x,y,z];
 const rise=([x,z],dy=0)=>[x,H.at(x,z)+dy,z];
 function put(rows,p,d,rot,color){
  M.position.fromArray(p);M.rotation.set(...rot,'YXZ');M.scale.fromArray(d);M.updateMatrix();
  rows.push([M.matrix.clone(),color]);
 }
 const add=(m,id)=>{
  m.name='N13 / '+id;m.userData.absolute22=true;
  if(m.isInstancedMesh)m.computeBoundingSphere();root.add(m);return m
 };
 const up=new T.Vector3(0,1,0),V=new T.Vector3();
 function link(list,a,b,w,d,color){
  V.fromArray(b).sub(new T.Vector3(...a));
  M.position.fromArray(a).addScaledVector(V,.5);
  M.scale.set(w,V.length()+.005,d);M.quaternion.setFromUnitVectors(up,V.normalize());M.updateMatrix();
  list.push([M.matrix.clone(),color]);
 }
 const batch=(id,list,geo,mat)=>{
  const m=new T.InstancedMesh(geo,mat,list.length);
  list.forEach(([q,tint],i)=>{m.setMatrixAt(i,q);m.setColorAt(i,C.setHex(tint))});
  return add(m,id)
 };
 // Keep a level surface in each reach, sharing the existing single mirror pass.
 const levels=[];
 for(const [idx,{outline,y}] of riverLevels45.entries()){
  const xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1]);
  const x=Math.min(...xs),z=Math.min(...zs),w=Math.max(...xs)-x,l=Math.max(...zs)-z;
  pool25(T,scene,root,S,x+w*.5,z+l*.5,w+.5,l+.5);
  const rec=scene.userData.axis25.parts.at(-1),water=rec.mesh;
  water.geometry.dispose();water.geometry=lakeGeo(T,{o:outline});
  water.rotation.set(0,0,0);water.position.set(0,y,0);
  water.name='N13 / 南河 '+(idx+1);rec.y=y;rec.box.setFromObject(water).expandByScalar(.02);
  levels.push({y,triangles:water.geometry.index.count/3});
 }
 // The three transverse stone lines are shallow sills. Dense rows of
 // broken stone line their upper lip. The lowest one meets the lake.
 const earth=[0x787060,0x77756a,0x71695a,0x877b68,0x746355];
 const stone=[0xbfaf9a,0xb19b81,0x8f887a,0xbfb6a5,0x99877a,0xbba88f,0xafa99b];
 const rock=(p,r,dry=1)=>{
  const tone=stone[Math.floor(rnd()*stone.length)];
  put(boulders,p,[r*(.94+.37*rnd()),r*(.44+.26*rnd()),r*(.85+.45*rnd())],
    [rnd()*.45-.22,6.28*rnd(),rnd()*.44-.22],C.setHex(tone).multiplyScalar(dry).getHex());
 };
 function sill(p,q,top,bottom,reach){
  const n=Math.ceil(dist(p,q)/.34);
  for(let i=0;i<n;i++){
   const slope=(k,f)=>{const [x,z]=between(p,q,k/n);return [x-.24*f*reach,lerp(top,bottom,f),z+f*reach]};
   for(let k=0;k<3;k++){
    face(slope(i,k/3),slope(i,(k+1)/3),slope(i+1,(k+1)/3),slope(i+1,k/3),earth[(i+k)%5]);
    const a=slope(i+rnd(),(k+rnd())/3);
    a[1]+=.02;rock(a,.13+rnd()*.24,.58+.36*rnd());
   }
   face(slope(i,0),slope(i+1,0),XYZ(between(p,q,(i+1)/n),bottom-.2),XYZ(between(p,q,i/n),bottom-.2),0x575043);
  }
 }
 sill(west[0],[250,-.25],2.055,.70,2.64);
 sill([250,-.25],east[0],2.055,.70,2.64);
 sill(west[5],east[5],.799,.19,1.03);
 sill(west[8],east[8],.252,.008,.56);
 // The bank must continue behind every rock. Use a shared vertex profile
 // at both ends of every station, including the drop at each sill.
 function shoreline(path,side,arm=false){
  function station(i){
   const p=path[i],a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
   const ux=(b[1]-a[1])/dist(a,b)*side,uz=(a[0]-b[0])/dist(a,b)*side;
   const h=Math.max(.145,H.at(...p)+(!arm&&(i===1||i===2)?-.105:.012));
   const y=arm||i>=8?.034:i>=5?.225:.77;
   const w=arm?.62:i===1||i===2?.34:i>=13?.48:1.03+.22*Math.sin(1.6*i);
   const base=h-y;
   return [[p[0]-.29*ux,H.at(p[0]-.29*ux,p[1]-.29*uz)-.064,p[1]-.29*uz],
    XYZ(p,h),[p[0]+w*.49*ux,h-base*.35,p[1]+w*.49*uz],
    [p[0]+w*ux,y-.10,p[1]+w*uz]];
  }
  for(let i=1;i<path.length;i++){
   const pa=path[i-1],pb=path[i],a=station(i-1),b=station(i);
   const n=Math.ceil(dist(pa,pb)/.52);
   const at=(t,k)=>a[k].map((v,j)=>lerp(v,b[k][j],t));
   for(let j=0;j<n;j++){
    const t=j/n,u=(j+1)/n;
    face(at(t,1),at(u,1),XYZ(between(pa,pb,u),-.42),XYZ(between(pa,pb,t),-.42),0x564d46);
    if(i===2&&!arm)continue;
    for(let k=0;k<3;k++)face(at(t,k),at(u,k),at(u,k+1),at(t,k+1),k?earth[(3*i+j+k)%5]:0x73824a);
    for(let k=0;k<3;k++){
     const m=lerp(t,u,rnd()),p=at(m,k?2:1),q=at(m,k?3:2),f=k===2?.81+rnd()*.16:rnd()*.67;
     const r=.18+.29*rnd();
     rock(p.map((v,d)=>lerp(v,q[d],f)+(d===1?-.085*r:(rnd()-.5)*.19)),r,k===2?.56:.88);
    }
    if(!(i<=3&&!arm)&&rnd()<.44){
     const p=at((t+u)/2,2);
     for(let blade=0;blade<13;blade++){
      const ang=6.28*rnd(),dx=Math.sin(ang),dz=Math.cos(ang);
      const x=p[0]+dx*.18*rnd(),z=p[2]+dz*.18*rnd(),y=p[1]-.11;
      const height=.27+.49*rnd();
      grass.push(x-dz*.027,y,z+dx*.027,x+dz*.027,y,z-dx*.027,x+dx*height*.58,y+height,z+dz*height*.58);
      C.setHex(rnd()<.52?0x71833e:0x879344);
      for(const f of [.58,.63,1.12])tints.push(C.r*f,C.g*f,C.b*f);
     }
    }
   }
  }
 }
 shoreline(west,1);shoreline(east,-1);shoreline(eastBay.slice(1,-1),-1,true);
 // Solid two-stage fascia with a continuous sloped soffit, bearing on
 // stone-faced abutments. No pier in the clear channel.
 for(let k=0;k<2;k++){
  const [a,b]=lines[k],out=k?1:-1;
  const pt=(t,e,y)=>{const [x,z]=between(a,b,t);return [x-e*.21*out,H.at(x,z)+y,z+e*out]};
  for(let i=0;i<20;i++){
   const u=i/20,v=(i+1)/20;
   for(const [depth,top,low,tone]of [[.043,.015,-.12,0xd4ccc3],[.012,-.12,-.58,0x9e9d99],[-.025,-.58,-.7,0x777877]]){
    face(pt(u,depth,top),pt(v,depth,top),pt(v,depth,low),pt(u,depth,low),tone);
    if(low>-.7)face(pt(u,depth,low),pt(v,depth,low),pt(v,-.09,low),pt(u,-.09,low),0x747573);
   }
   const plane=(i,t)=>rise(between(west[i],east[i],t),-.68);
   if(!k)face(plane(1,u),plane(2,u),plane(2,v),plane(1,v),0x625e56);
   if(i>3&&i<16)face(pt(u,.015,-.57),pt(v,.015,-.57),pt(v,.015,-.78),pt(u,.015,-.78),0x858784);
  }
  const s=k?east:west;
  const edge=(t,o,d)=>{const [x,z]=between(s[1],s[2],t);return [x+(k?-o:o),d??H.at(x,z)-.10,z]};
  for(let j=0;j<9;j++){
   const u=j/9,v=(j+1)/9;
   face(edge(u,.17),edge(v,.17),edge(v,.17,.52),edge(u,.17,.52),0x80776b);
   for(const t of (j===0?[0]:j===8?[1]:[]))face(edge(t,-.2),edge(t,.17),edge(t,.17,.52),edge(t,-.2,.52),0x8d887f);
  }
 }
 // Shared rail paths feed both the collision tests and the render batches.
 for(const [i,[a,b]] of lines.entries()){
  const n=Math.ceil(dist(a,b)/1.85);
  const P=(t,y)=>rise(between(a,b,t),y);
  for(let j=0;j<=n;j++){
   const u=j/n,v=(j+1)/n;
   for(const dt of (i<2?[-.037,.037]:[0])){
    const t=u+dt/dist(a,b);
    link(tubes,P(t,-.03),P(t,1.01),.022,.022,0xb4b5b2);
   }
   link(tubes,P(u,-.07),P(u,.112),.072,.072,0x83887c);
   if(j===n)break;
   for(const h of [.202,.47,.741,1.016])link(tubes,P(u,h),P(v,h),h>1?.037:.016,h>1?.037:.016,h>1?0xe5e9e7:0xbcc3bd);
   link(boxes,P(u,.031),P(v,.031),.147,.15,0xbab1a4);
   if(i>=2){
    const A=between(a,b,u),B=between(a,b,v),m=(i===2?[0,-.21]:i===3?[.19,0]:[0,-.215]);
    const slab=([x,z],y)=>[x+m[0],y,z+m[1]];
    face(slab(A,.074),slab(B,.074),slab(B,-.34),slab(A,-.34),0xb9b0a1);
    face(slab(A,.074),slab(B,.074),P(v,.07),P(u,.07),0xe1d9cb);
   }
  }
 }
 // A pair of white open diamonds, projected onto the crossfall of the deck.
 for(const [x,z] of [[242.8,8.25],[241.82,12.98]]){
  const P=(u,v)=>rise([x+u*.978-v*.209,z+u*.209+v*.978],.008);
  const outer=[[-1.9,0],[0,-.64],[1.9,0],[0,.64]];
  const inner=[[-1.48,0],[0,-.493],[1.48,0],[0,.493]];
  for(let i=0;i<4;i++){
   const j=(i+1)%4;
   face(P(...outer[i]),P(...outer[j]),P(...inner[j]),P(...inner[i]),0xf2f0df);
  }
 }
 function band(id,verts,tones){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  g.setAttribute('color',new T.Float32BufferAttribute(tones,3));g.computeVertexNormals();
  return add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})),id);
 }
 band('桥梁、护岸与浅石坎',walls,colors);band('河岸水草',grass,tints);
 batch('南河散石',boulders,pebbles.geometry,pebbles.material);
 batch('桥面护栏',tubes,new T.CylinderGeometry(1,1,1,8),new T.MeshStandardMaterial({roughness:.39,metalness:.24}));
 batch('护栏基座',boxes,new T.CylinderGeometry(1,1,1,6),new T.MeshLambertMaterial());
 scene.userData.river45={levels,stones:boulders.length,rails:lines,bankTriangles:walls.length/9,blades:grass.length/9};
}
