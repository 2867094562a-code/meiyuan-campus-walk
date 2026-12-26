// West of L01. Geometry follows local Z18, 航拍湄园_012 and _028.
// The water levels, sill thickness and underside of the road are game fits.
import {pool25} from './pool25.mjs';
import {lakeGeo} from './modules/atmosphere/geo.js';

// West and east cut edges. Index 3..4 spans the existing paved road. Keep
// its paving, paint, walkway, lamp and collision plane intact.
export const linkRows53=[
 [-35.13,-22.41,-28.19,-21.04],
 [-38.55,-18.81,-25.41,-17.82],
 [-38.49,-12.27,-24.61,-11.72],
 [-37.61,-8.28,-24.46,-6.31],
 [-37.43,7.18,-25.16,9.11],
 [-37.14,15.18,-25.08,16.40],
 [-37.65,21.14,-25.54,22.33],
 [-38.39,27.79,-26.39,29.04],
 [-39.07,37.57,-27.83,39.27],
 [-39.91,45.86,-29.28,49.43],
 [-44.83,54.87,-34.76,59.49],
 [-51.59,64.29,-43.53,69.18],
 [-56.31,69.62,-46.79,73.85],
 [-59.37,75.22,-46.99,77.04],
 [-58.19,84.33,-47.74,83.57],
 [-56.35,91.14,-47.49,92.39],
 [-55.54,96.68,-48.74,96.82],
 [-55.3848,101.6936,-51.5368,102.0784]
];
const W=linkRows53.map(r=>r.slice(0,2)),E=linkRows53.map(r=>r.slice(2));
const levels=[[0,5,1.93],[5,7,1.55],[7,9,1.04],[9,11,.59],[11,15,.158],[15,17,0]];
const mix=(a,b,t)=>a+(b-a)*t,at=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const rails=[[[-38.11,-7.92],[-24.02,-5.86]],[[-38.21,6.76],[-24.45,8.84]]];
// Match all four existing F02 shoreline vertices. Neither extend a second
// water face into the lake nor leave a triangle of terrain across the mouth.
const lip=[W[17],[-54.584,100.8876],[-53.336,101.0124],E[17]];
const clips=[];
for(let i=0;i<16;i++)if(i!==3)clips.push([W[i],E[i],E[i+1],W[i+1]]);
for(let j=0;j<3;j++)clips.push([at(W[16],E[16],j/3),at(W[16],E[16],(j+1)/3),lip[j+1],lip[j]]);
const cells=clips.map(p=>{
 const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);
 const edges=p.map(([x,z],i)=>{
  const [u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-z);
  return [(z-v)/l,(u-x)/l,x,z]
 });
 return {p,edges,x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z)}
});
const side=(f,x,z)=>f[0]*(x-f[2])+f[1]*(z-f[3]);
function close(x,z,[a,b],[c,d],r){
 const dx=c-a,dz=d-b,l=dx*dx+dz*dz;
 const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/l));
 return (x-a-dx*t)**2+(z-b-dz*t)**2<r*r
}
export function linkReserve53(x,z,r=0){
 if(x< -59.38-r||x> -24.45+r||z< -22.42-r||z>102.08+r)return false;
 for(const b of cells){
  if(x<b.x0-r||x>b.x1+r||z<b.z0-r||z>b.z1+r)continue;
  if(b.edges.every(e=>side(e,x,z)>=-1e-6))return true;
  if(r>0&&b.p.some((a,i)=>close(x,z,a,b.p[(i+1)%4],r)))return true
 }
 return false
}
// These are raw source indices, before filtering in trees45.
const moves=new Map([
 [68,[-59.54,95.43]],[198,[-39.72,19.65]],[205,[-24.03,31.32]],
 [212,[-43.81,46.59]],[217,[-37.32,65.88]],[227,[-60.09,88.91]],
 [620,[-22.26,12.49]],[657,[-21.84,-10.23]],[658,[-41.35,-11.55]],
 [734,[-44.91,95.67]],[756,[-47.11,100.25]]
]);
export function linkTree53(row,i){return moves.has(i)?[...moves.get(i),...row.slice(2)]:row}
const young=[[-40.42,14.19],[-23.07,18.69],[-40.62,26.98],[-23.78,24.41],
 [-41.52,35.7],[-26.66,43.49],[-29.12,53.06],[-32.95,60.79],[-47.05,54.86],
 [-55.41,65.2],[-42.77,75.56],[-60.98,77.72],[-45.26,80.88],[-61.12,83.15],
 [-22.89,-15.18],[-40.71,-17.64]];
export const linkTrees53=young.map(([x,z],i)=>[x,z,4.23+.49*Math.sin(3.7*i),1.38+.21*Math.cos(i*2.4),i%4===1?3:1,i*2.71,.89]);
const poles=young.flatMap(([x,z],i)=>[0,1,2].map(k=>{
 const a=i*.79+k*2*Math.PI/3;
 return [[x+.63*Math.cos(a),z+.63*Math.sin(a)],[x+.063*Math.cos(a),z+.063*Math.sin(a)]]
}));
export function linkBlocked53(x,z,y,r=.3){
 if(x< -63||x> -20||z< -24||z>104)return false;
 if(linkReserve53(x,z,r+.04))return true;
 if(y<1.16)for(const [a,b]of rails)if(close(x,z,a,b,r+.097))return true;
 if(y<1.48)for(const [a,b]of poles)if(close(x,z,a,b,r+.037))return true;
 return false
}
// Convex subtraction on the pre-material terrain. Carry every attribute,
// including local grading, across the new edge. All untouched faces retain
// their exact original attribute values and order.
function minus(poly,edges){
 if(edges.some(e=>poly.every(p=>side(e,p[0],p[2])<=1e-8)))return [poly];
 const fragments=[];
 for(const e of edges){
  const out=[],keep=[];let a=poly.at(-1),d=side(e,a[0],a[2]);
  for(const b of poly){
   const t=side(e,b[0],b[2]);
   if(d*t<0){
    const p=a.map((v,i)=>mix(v,b[i],d/(d-t)));out.push(p);keep.push(p)
   }
   if(t>=0)keep.push(b);if(t<=0)out.push(b);a=b;d=t
  }
  if(out.length>=3)fragments.push(out);
  if(keep.length<3)break;
  poly=keep
 }
 return fragments
}
function dig(T,g){
 if(g.index)throw Error('linkStream53 requires pre-material terrain');
 const keys=Object.entries(g.attributes),p=g.attributes.position.array;
 const extras=[],runs=[];
 function read(j){
  const a=[];for(const [,t] of keys)for(let k=0;k<t.itemSize;k++)a.push(t.array[j*t.itemSize+k]);return a
 }
 let from=0,hit=0,area=0;
 const size=(a,b,c)=>Math.abs((b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]))*.5;
 for(let j=0;j<p.length;j+=9){
  const u=Math.min(p[j],p[j+3],p[j+6]),v=Math.max(p[j],p[j+3],p[j+6]);
  if(u> -24.4||v< -59.4)continue;
  const l=Math.min(p[j+2],p[j+5],p[j+8]),m=Math.max(p[j+2],p[j+5],p[j+8]);
  if(l>102.1||m< -22.5)continue;
  const i=j/3,src=[read(i),read(i+1),read(i+2)];
  // Restrict cuts to the turf. Preserve curbs, road, paint and original F02 faces.
  if(Math.abs(g.attributes.nominalY.getX(i)+.044)>.0001)continue;
  let q=[src];
  for(const b of cells)if(b.x1>u&&b.x0<v&&b.z1>l&&b.z0<m)q=q.flatMap(a=>minus(a,b.edges));
  if(q.length===1&&q[0]===src)continue;
  runs.push([from,i]);from=i+3;hit++;
  area+=size(...src);
  for(const a of q)for(let k=2;k<a.length;k++){
   const A=size(a[0],a[k-1],a[k]);
   const fp=t=>[Math.fround(t[0]),0,Math.fround(t[2])];
   if(A<1e-7||size(fp(a[0]),fp(a[k-1]),fp(a[k]))<1e-8)continue;
   area-=A;extras.push(a[0],a[k-1],a[k])
  }
 }
 if(!hit)return {hit,area};
 runs.push([from,p.length/3]);
 let offset=0;
 for(const [key,attr]of keys){
  const size=attr.itemSize,b=new attr.array.constructor(size*(p.length/3-3*hit+extras.length));
  let k=0;for(const [a,c]of runs){b.set(attr.array.subarray(a*size,c*size),k);k+=(c-a)*size}
  for(const row of extras)for(let j=0;j<size;j++)b[k++]=row[offset+j];
  g.setAttribute(key,new T.BufferAttribute(b,size,attr.normalized));offset+=size
 }
 g.computeBoundingBox();g.computeBoundingSphere();return {hit,area}
}

// Generate one physical bank and one contact boundary for the same open reaches.
// The two faces of the bridge are independent of the retained street surface.
// Include the last reach in F02 before depth, reflections and rain are built.
// Preserve the surveyed bank in S.land for pedestrian tests and the original cut.
function joinedLake54(parts){
 const same=(a,b)=>a&&len(a,b)<.001;
 return parts.map(part=>{
  const ring=part.o,at=ring.findIndex(p=>same(p,E[17]));
  if(at<0||!same(ring[at+1],lip[2])||!same(ring[at+2],lip[1])||!same(ring[at+3],W[17]))return part;
  const o=[...ring.slice(0,at+1),E[16],E[15],W[15],W[16],...ring.slice(at+3)];
  return {...part,o}
 })
}
export function addLinkStream53(T,scene,S){
 const G=S.grade22;
 if(!G?.layers?.[0])return;
 if(scene.userData.linkStream53)return scene.userData.linkStream53;
 const cuts=dig(T,G.layers[0].geometry);
 const root=new T.Group();root.name='W / 图文西北连珠渠';root.userData.absolute22=true;scene.add(root);
 let seed=58269;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const P=[],C=[],rgb=new T.Color(),boulders=[],posts=[],pipes=[],leaves=[],tint=[];
 const stone=[0xb9af98,0x9b8d79,0x807462,0x73695c,0xab9e83,0xbab09b,0x8d836e];
 const pt=([x,z],y)=>[x,y,z],ground=p=>G.at(...p)-.044;
 const tone=(hex,k)=>rgb.setHex(hex).multiplyScalar(k).getHex();
 const wall=(a,b,c,d,color)=>{
  rgb.setHex(color);for(const p of [a,b,c,a,c,d]){P.push(...p);C.push(rgb.r,rgb.g,rgb.b)}
 };
 const tmp=new T.Object3D(),V=new T.Vector3(),up=new T.Vector3(0,1,0);
 function beam(rows,a,b,w,d,color){
  V.fromArray(b).sub(new T.Vector3(...a));
  tmp.position.fromArray(a).addScaledVector(V,.5);tmp.scale.set(w,V.length()+.003,d);
  tmp.quaternion.setFromUnitVectors(up,V.normalize());tmp.updateMatrix();
  rows.push([tmp.matrix.clone(),color])
 }
 function rock(p,r,lit){
  tmp.position.fromArray(p);tmp.rotation.set((rnd()-.5)*.61,rnd()*6.283,(rnd()-.5)*.72);
  tmp.scale.set(r*(.93+.46*rnd()),r*(.44+.34*rnd()),r*(.79+.42*rnd()));tmp.updateMatrix();
  boulders.push([tmp.matrix.clone(),tone(stone[Math.floor(rnd()*stone.length)],lit)])
 }
 function tuft(p,h,count){
  for(let j=0;j<count;j++){
   const angle=(rnd()+j)*2.4,dx=Math.cos(angle),dz=Math.sin(angle),w=.017+.021*rnd(),r=h*(.14+.39*rnd());
   const node=(f,k,y)=>[p[0]+r*dx*f+w*dz*k,p[1]+h*y,p[2]+r*dz*f-w*dx*k];
   const a=node(.17,-.4,-.1),b=node(.24,1,.39),c=node(.24,-1,.39),d=node(.72,0,.63+.52*rnd());
   rgb.setHex([0x7d873e,0x526635,0x77914e,0x647d39][j%4]).multiplyScalar(.82+.36*rnd());
   for(const q of [a,b,c,c,b,d]){leaves.push(...q);tint.push(rgb.r,rgb.g,rgb.b)}
  }
 }
 function batch(name,rows,geo,mat){
  const m=new T.InstancedMesh(geo,mat,rows.length);
  for(let i=0;i<rows.length;i++){m.setMatrixAt(i,rows[i][0]);m.setColorAt(i,rgb.setHex(rows[i][1]))}
  m.name='Link53 / '+name;m.userData.absolute22=true;m.computeBoundingSphere();root.add(m)
 }
 function shell(name,pos,col){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));
  m.name='Link53 / '+name;m.userData.absolute22=true;root.add(m)
 }
 // Each separated surface uses the same one-at-a-time mirror as N13.
 const parts=[];
 for(const [i,[a,b,y]] of levels.entries()){
  const o=[...W.slice(a,b+1),...(b===17?lip.slice(1,3):[]),...E.slice(a,b+1).reverse()];
  if(b===17){parts.push({o,y:.034,sharedLake:true,triangles:0});continue}
  const xs=o.map(p=>p[0]),zs=o.map(p=>p[1]);
  const u=Math.min(...xs),v=Math.max(...xs),l=Math.min(...zs),h=Math.max(...zs);
  pool25(T,scene,root,S,(u+v)*.5,(l+h)*.5,v-u+.48,h-l+.48);
  const q=scene.userData.axis25.parts.at(-1),mesh=q.mesh;
  mesh.geometry.dispose();mesh.geometry=lakeGeo(T,{o});
  mesh.rotation.set(0,0,0);mesh.position.set(0,y,0);
  mesh.name='Link53 / 连珠渠 '+(i+1);
  q.y=y;q.box.setFromObject(mesh).expandByScalar(.02);
  mesh.material.fragmentShader=mesh.material.fragmentShader.replace('vec3(.046,.068,.036),vec3(.075,.085,.048)','vec3(.047,.123,.108),vec3(.109,.166,.114)');
  parts.push({o,y,triangles:mesh.geometry.index.count/3})
 }
 // Slopes run from the old grass edge to a continuous submerged toe.
 const bed=linkRows53.map((q,i)=>Math.min(...levels.filter(([a,b])=>i>=a&&i<=b).map(k=>k[2]))-.21);
 const foot=(a,b,y)=>at(a,b,Math.min(.20,(.39+.64*Math.max(0,ground(a)-y))/len(a,b)));
 const L=W.map((a,i)=>foot(a,E[i],bed[i])),R=E.map((a,i)=>foot(a,W[i],bed[i]));
 function slope(a,b,c,d,lo,hi,upstream){
  const n=Math.ceil(len(a,b)/.52);
  const q=(f,t)=>{
   const rim=at(a,b,f),toe=at(c,d,f);
   return pt(at(rim,toe,t),mix(ground(rim),mix(lo,hi,f),t))
  };
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n;
   for(const [s,t,k] of [[0,.25,0x83785e],[.25,.74,0x746650],[.74,1,0x564b3e]])
    wall(q(u,s),q(v,s),q(v,t),q(u,t),tone(k,.87+rnd()*.22));
   const a0=q(u,0),a1=q(v,0);
   wall(a0,a1,[a1[0],a1[1]-.12,a1[2]],[a0[0],a0[1]-.12,a0[2]],0x746a54);
   const t=.15+rnd()*.47,f=(j+.18+.63*rnd())/n,p=q(f,t),r=.22+.27*rnd();
   p[1]+=.02;rock(p,r,.69+.38*rnd());
   if(rnd()<.60)rock(q((j+.61)/n,.69),.17+.22*rnd(),.58+.29*rnd());
   if(!upstream&&rnd()<.27)tuft(q(f,.035),.28+.37*rnd(),7);
  }
 }
 for(let i=0;i<17;i++){
  if(i===3)continue;
  slope(W[i],W[i+1],L[i],L[i+1],bed[i],bed[i+1],i<3);
  slope(E[i],E[i+1],R[i],R[i+1],bed[i],bed[i+1],i<3)
 }
 const capW=at(L[0],L[1],.36),capE=at(R[0],R[1],.36);
 slope(W[0],E[0],capW,capE,bed[0],bed[0],true);
 for(const [p,foot,toe] of [[W[0],L[0],capW],[E[0],R[0],capE]]){
  rgb.setHex(0x6f654e);
  for(const v of [pt(p,ground(p)),pt(foot,bed[0]),pt(toe,bed[0])]){
   P.push(...v);C.push(rgb.r,rgb.g,rgb.b)
  }
 }
 // Broken granite and fieldstone rows over a closed, sloping transverse sill.
 for(let k=1;k<levels.length;k++){
  const [i,,low]=levels[k],high=levels[k-1][2],n=Math.ceil(len(W[i],E[i])/.39);
  const run=k<5?1.48:1.09;
  function s(t,f){
   const a=at(W[i],E[i],t),b=at(W[i+1],E[i+1],t),p=at(a,b,f*run/len(a,b));
   return pt(p,mix(high+.069,low+.007,f))
  }
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n;
   wall(s(u,0),s(v,0),s(v,1),s(u,1),0x736755);
   wall(s(u,0),s(v,0),pt(at(W[i],E[i],v),low-.15),pt(at(W[i],E[i],u),low-.15),0x685a4b);
   for(let f=0;f<4;f++){
    const a=s((j+.06+.87*rnd())/n,(f+.12+.82*rnd())/4);
    rock(a,.172+.19*rnd(),.84+.28*rnd())
   }
  }
 }
 // The road is a retained bridge. The opening and both abutments stop at
 // the original pavement; no second deck or walkable crossing is added.
 for(const side of [W,E]){
  const a=side[3],b=side[4];
  wall(pt(a,ground(a)),pt(b,ground(b)),pt(b,1.61),pt(a,1.61),0x73746d)
 }
 const soffit=p=>pt(p,G.at(...p)-.676);
 wall(soffit(W[3]),soffit(E[3]),soffit(E[4]),soffit(W[4]),0x535755);
 for(const [j,[a,b]] of rails.entries()){
  const w=W[3+j],e=E[3+j];
  const outward=j===0?-1:1;
  const edge=(t,d,y)=>{
   const p=at(w,e,t);
   return [p[0]-.153*d*outward,G.at(...p)+y,p[1]+.9882*d*outward]
  };
  // Sloping stone cap, panel joints, a dark underside reveal and drip edge.
  const bands=[[.012,.074,0xc3bcab],[-.012,.075,0x716858],[-.037,.053,0xa39b8d],[-.094,.061,0x625f55],
   [-.137,.024,0xaaa79d],[-.588,.024,0x96968f],[-.615,.028,0x685f55],[-.653,.012,0x706c63],[-.676,0,0x6d6e68]];
  const q=(t,y)=>{const p=at(a,b,t);return pt(p,G.at(...p)+y)};
  for(let k=0;k<8;k++){
   const u=k/8,v=(k+1)/8;
   wall(q(u,.012),q(v,.012),edge(v,.074,.012),edge(u,.074,.012),0xccc6b8);
   for(let h=1;h<bands.length;h++){
    const [y,d]=bands[h-1],[Y,D,c]=bands[h];
    wall(edge(u,d,y),edge(v,d,y),edge(v,D,Y),edge(u,D,Y),tone(c,h===5?.94+.025*(k%4):1));
   }
   if(k>0)wall(edge(u-.0007,.027,-.141),edge(u+.0007,.027,-.141),edge(u+.0007,.027,-.586),edge(u-.0007,.027,-.586),0x645e52)
  }
  // Each side has a recessed abutment with a return and a bearing course.
  // There is no evidence of a freestanding pier in the visible opening.
  for(const side of [0,1]){
   const ud=side===0?1:-1;
   const part=(t,d,y)=>edge(side+ud*t,d,y);
   for(const [lo,hi,reach,run,c]of [[-.665,-.784,.131,.015,0x858174],[-.784,-.838,.123,-.027,0x54514b],[-.838,-2.01,.116,-.014,0x817e74]]){
    const p=(u,d,y)=>part(u*reach,d,y);
    wall(p(0,run,lo),p(1,run,lo),p(1,run,hi),p(0,run,hi),c);
    wall(p(1,run,lo),p(1,-.97,lo),p(1,-.97,hi),p(1,run,hi),tone(c,.71));
    wall(p(0,run,hi),p(1,run,hi),p(1,-.97,hi),p(0,-.97,hi),tone(c,.57));
   }
   const shoulder=part(.087,.18,-.668),bank=part(.008,.76,-.77);
   wall(shoulder,bank,part(.008,.76,-1.91),part(.087,.18,-1.91),0x898477);
   for(let l=0;l<6;l++)rock(part(.015+.067*rnd(),.22+.44*rnd(),-.53-rnd()*.52),.249+.161*rnd(),.82+.26*rnd())
  }
  const n=Math.ceil(len(a,b)/1.47);
  for(let k=0;k<n;k++){
   const u=k/n,v=(k+1)/n;
   beam(posts,q(u,.042),q(v,.042),.12,.195,0xc9c2b3);
   for(const h of [.232,.417,.604,.79,1.02])beam(pipes,q(u,h),q(v,h),h===1.02?.038:.022,h===1.02?.038:.022,0x9da5a6);
  }
  for(let k=0;k<=n;k++){
   const t=k/n;
   beam(posts,q(t,.096),q(t,1.046),.064,.074,0x838d90);
   beam(posts,q(t,.086),q(t,.17),.119,.133,0x686f6d)
  }
 }
 const roots=[];
 for(const [x,z,h,r,k]of linkTrees53){
  const p=[x,z],y=G.at(x,z),w=r*(k===3?.06035:.0688);
  beam(roots,pt(p,y-.135),pt(p,y+.204),w,w,0x68503c);
  for(const lift of [1.253,1.308])beam(pipes,pt(p,y+lift),pt(p,y+lift+.038),w+.049,w+.049,0x4b4235)
 }
 for(const [a,b]of poles)beam(pipes,pt(a,G.at(...a)-.088),pt(b,G.at(...b)+1.38),.026,.026,0x6d4d33);
 batch('root flares',roots,new T.CylinderGeometry(.74,1.39,1,8),new T.MeshLambertMaterial());
 for(let j=0;j<102;j++){
  const f=rnd(),a=at(W[1],E[1],.11+.45*rnd()),b=at(W[3],E[3],.15+.39*rnd());
  // Leave the last metre clear of the north abutment and soffit.
  tuft(pt(at(a,b,.893*f),1.918),.36+.93*rnd(),9)
 }
 shell('stone banks and bridge soffit',P,C);
 shell('reeds and verge',leaves,tint);
 batch('broken stone',boulders,new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial());
 batch('rail posts',posts,new T.BoxGeometry(),new T.MeshStandardMaterial({metalness:.27,roughness:.48}));
 batch('satin bars and young tree props',pipes,new T.CylinderGeometry(1,1,1,7),new T.MeshStandardMaterial({metalness:.19,roughness:.57}));
 return scene.userData.linkStream53={joinedLake54,cuts,parts,rails,rocks:boulders.length,posts:posts.length,pipes:pipes.length}
}
