// Outdoor aprons only. Plan #19, z18, DJI_0115 8 s and DJI_0282 64 s.
// Bay counts, wheel stops and blue P wayfinding are local fits, not a survey.
// The existing W02 lot and both gates are outside these three sites.
const frame=(x,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return (u,v)=>[x+c*u-s*v,z+s*u+c*v]};
const lib=frame(0,0,0),training=frame(-116.5,207.1,2.063),south=frame(-126.27,267.75,.424),east=frame(344.69,147.34,.312);
const moves=new Map([
 [1257,[-125.346,231.427,...training(25.4,5.12)]], [202,[174.87,21.89,174.7,14.45]],[207,[160.11,28.81,160.88,33.21]],
 [311,[164.87,18.96,165.78,32.84]],[321,[170.59,30.2,170.6,32.85]],
 [627,[180.17,15.83,180.17,14.54]],[760,[178.066,27.69,175.1,32.92]],
 [843,[373.832,174.553,...east(35.8,21.62)]],[888,[399.904,185.537,...east(64.3,22.39)]],
 [947,[397.995,178.788,...east(60.2,8.55)]],[959,[383.103,175.395,...east(45.1,21.4)]],
 [668,[...east(80.96,19.43),...east(79,23.58)]]
]);
export function parkingTree45(a,id){
 const p=moves.get(id);
 return p&&Math.hypot(p[0]-a[0],p[1]-a[1])<.018?[p[2],p[3],...a.slice(2)]:a
}
const rect=(f,x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]].map(v=>f(...v));
// Each row starts at the aisle. Its normal points towards the back of the bay.
export const lots45=[
 {id:'L01',f:lib,rows:[[165.73,20.42,-1,7,2.62],[159.55,26.42,1,10,2.55]],
  pads:[rect(lib,159.35,15.25,185.22,31.57),[lib(159.03,14.164),lib(165.48,13.977),lib(165.25,15.25),lib(159.35,15.25)]],
  post:[169.58,14.53,0],route:[[162.4,11.8],[162.4,23.42],[184.1,23.42]]},
 {id:'G06',f:training,rows:[[7,-3,1,7,2.59],[36,-3,1,8,2.59],[7,-9,-1,7,2.59],[36,-9,-1,8,2.59]],
  pads:[rect(training,6.55,-14.22,57.6,2.25),[training(29.28,2.25),training(35.18,2.25),training(35.18,11.579),training(29.28,12.208)],
   [training(57.6,-3),training(57.6,-9),south(-11,1.32),south(-16.95,7.05)],
   [south(-16.95,7.05),south(-11,1.32),south(.6,1.32),south(.6,7.05)]],
  post:[36.41,7.11,0],route:[[31.6,13.6],[31.6,-6],[8,-6],[56,-6]]},
 {id:'G06-S',f:south,rows:[[6.68,7.05,1,10,2.55]],pads:[rect(south,.6,1.32,33.5,7.05),rect(south,6.45,7.05,33.5,12.2)],
  route:[[1,4.1],[32.8,4.1]]},
 {id:'A08',f:east,rows:[[26.41,15.11,-1,15,2.56]],
  pads:[rect(east,26.13,9.96,65.07,15.11),[east(26.13,15.11),east(65.07,15.11),east(83.699,15.11),east(83.325,20.81),east(26.13,20.81)]],
  post:[78.36,13.6,Math.PI/2],route:[[85.5,17.8],[28,17.8]]}
];
// The support function and rendering share row lengths, depth and the same
// clipped pad polygons. Wheel stops can be stepped over from either direction.
const boxes=lots45.map(({f,pads,rows})=>{
 const pts=pads.flat(),xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
 const [x,z]=f(0,0),[X,Z]=f(1,0);
 return {minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs),x,z,c:X-x,d:Z-z,rows,pads}
});
function insidePad(x,z,pad){
 let neg=false,pos=false;
 for(let j=0;j<pad.length;j++){
  const a=pad[j],b=pad[(j+1)%pad.length],side=(b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]);
  if(side<-.00001)neg=true;else if(side>.00001)pos=true;
  if(neg&&pos)return false
 }
 return true
}
function parkingLevel45([x,z]){
 for(const box of boxes){
  if(x<box.minX||x>box.maxX||z<box.minZ||z>box.maxZ)continue;
  const u=(x-box.x)*box.c+(z-box.z)*box.d,v=(z-box.z)*box.c-(x-box.x)*box.d;
  for(const [s,t,k,n,w] of box.rows){
   const j=Math.floor((u-s)/w),delta=Math.abs((v-t)*k-4.08);
   if(j<0||j>=n||delta>.096||Math.abs(Math.abs(u-s-(j+.5)*w)-.699)>.279)continue;
   return .116-.07*Math.max(0,delta-.042)/.054
  }
  for(const pad of box.pads)if(insidePad(x,z,pad))return .009
 }
 return 0
}
export function installParking45(S){
 if(!S.grade22||!S.propBlocks||S.propBlocks.some(q=>q.role==='parkingP45'))return;
 Object.defineProperty(S,'parkingLevel45',{value:parkingLevel45,configurable:true});
 const boards=[];
 for(const {post,f} of lots45)if(post){
  const [x,z]=f(...post);
  const [a,b,r]=post,[u,v]=f(a+Math.cos(r),b+Math.sin(r));
  boards.push({x,z,c:u-x,s:v-z,h:S.grade22.at(x,z)});
  S.propBlocks.push({role:'parkingP45',x,z,y:0,radius:.083,H:2.572})
 }
 // Same local axes as both faces. Allow walking beneath the blade.
 Object.defineProperty(S,'parkingBoards45',{configurable:true,value:([x,z],y,H,R)=>{
  if(y+H<1.75||y>2.75)return false;
  for(const p of boards){
   const u=x-p.x,v=z-p.z;
   if(Math.abs(u)>1.3||Math.abs(v)>1.3)continue;
   const foot=y+S.grade22.at(x,z)-p.h;
   if(foot+H<=1.839||foot>=2.573)continue;
   const dx=Math.max(0,Math.abs(u*p.c+v*p.s)-.366),dz=Math.max(0,Math.abs(v*p.c-u*p.s)-.048);
   if(dx*dx+dz*dz<R*R)return true
  }
  return false
 }})
}
function clip(poly,edge){
 for(let i=0;i<edge.length&&poly.length;i++){
  const [x,z]=edge[i],[X,Z]=edge[(i+1)%edge.length];
  const side=([u,v])=>(X-x)*(v-z)-(Z-z)*(u-x);
  const next=[];let a=poly.at(-1),s=side(a);
  for(const b of poly){
   const t=side(b);
   if((t<0)!==(s<0)){const r=s/(s-t);next.push([a[0]+r*(b[0]-a[0]),a[1]+r*(b[1]-a[1])])}
   if(t>=0)next.push(b);a=b;s=t
  }
  poly=next
 }
 return poly
}
export function drawParking45(T,scene,S){
 const g=S.grade22;if(!g||scene.userData.parkingLots45)return;
 const meta=scene.userData.parkingLots45=[];
 for(const lot of lots45){
  const {f,pads,rows,post}=lot,positions=[],col=[],tint=new T.Color();
  const all=pads.flat(),xs=all.map(p=>p[0]),zs=all.map(p=>p[1]);
  const facets=g.facets25(Math.min(...xs)-.04,Math.min(...zs)-(lot.id==='L01'?2.7:.04),Math.max(...xs)+.04,Math.max(...zs)+.04).map(face=>face.map(([x,y,z])=>[x,z]));
  function tri(a,b,c,color){
   const u=b.map((v,i)=>v-a[i]),v=c.map((q,i)=>q-a[i]);
   if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-7)return;
   positions.push(...a,...b,...c);tint.setHex(color);
   for(let i=0;i<3;i++)col.push(tint.r,tint.g,tint.b)
  }
  const quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
  const ground=([x,z],h)=>[x,g.at(x,z)+h,z],pt=(u,v,h)=>ground(f(u,v),h);
  // Existing lawn is 44 mm below grade. Split boundary edges at all
  // T-junctions to avoid doubling the vertical returns inside a shared lane.
  const sides=[],nearPads=lots45.filter(o=>o===lot||o.id.startsWith('G06')&&lot.id.startsWith('G06')).flatMap(o=>o.pads);
  function outside(a,b){
   const dx=b[0]-a[0],dz=b[2]-a[2],length=Math.hypot(dx,dz);
   if(length<1e-5)return;
   const cuts=[0,1];
   for(const points of nearPads)for(const [x,z] of points){
    const u=x-a[0],v=z-a[2],t=(u*dx+v*dz)/(length*length);
    if(t>1e-6&&t<.999999&&Math.abs(dx*v-dz*u)<1e-6*length)cuts.push(t)
   }
   cuts.sort((s,t)=>s-t);
   const at=t=>[a[0]+dx*t,a[1]+(b[1]-a[1])*t,a[2]+dz*t];
   for(let i=1;i<cuts.length;i++){
    const s=cuts[i-1],t=cuts[i];if((t-s)*length<1e-5)continue;
    const [x,,z]=at((s+t)/2),o=.0005/length;
    const has=dir=>nearPads.some(p=>insidePad(x+dir*dz*o,z-dir*dx*o,p));
    if(has(-1)!==has(1))sides.push([at(s),at(t)])
   }
  }
  function paint(edge,h,c){
   let sign=0;edge.forEach(([x,z],i)=>{const q=edge[(i+1)%edge.length];sign+=x*q[1]-z*q[0]});
   if(sign<0)edge=edge.slice().reverse();
   for(const face of facets){
    const poly=clip(face,edge).map(p=>ground(p,h));
    for(let i=2;i<poly.length;i++)tri(poly[0],poly[i],poly[i-1],c);
    if(h===.009&&poly.length>=3)for(let i=0;i<poly.length;i++)outside(poly[i],poly[(i+1)%poly.length]);
   }
  }
  for(const pad of pads)paint(pad,.009,lot.id==='L01'?0xb3aba0:0x747c7c);
  const stripe=(a,b,c,d,colour=0xf0eee1,h=.014)=>paint(rect(f,a,b,c,d),h,colour);
  const floorTriangles=positions.length/9;
  const low=([x,y,z])=>[x,y-.066,z];
  for(const [a,b] of sides)quad(a,b,low(b),low(a),0x696966);
  const returnLength=sides.reduce((sum,[a,b])=>sum+Math.hypot(a[0]-b[0],a[2]-b[2]),0);
  let count=0;
  for(const [s,t,k,n,w] of rows){
   const at=d=>t+k*d;
   stripe(s-.045,t,s+n*w+.045,at(.096));
   stripe(s-.045,at(4.92),s+n*w+.045,at(5));
   for(let i=0;i<=n;i++){
    const u=s+i*w;
    stripe(u-.045,at(.096),u+.045,at(4.92));
    if(i===n)break;
    count++;
    // Shallow rubber blocks. Both feet follow the grade and clear the aisle.
    for(const side of [-1,1]){
     const m=u+w*.5+side*.699,atStop=(d,h,x)=>pt(m+x,at(4.08+d),h);
     const profile=[[-.096,.006],[-.096,.046],[-.042,.116],[.042,.116],[.096,.046],[.096,.006]];
     for(let j=1;j<profile.length;j++){
      const e=profile[j-1],r=profile[j];
      quad(atStop(...e,-.279),atStop(...r,-.279),atStop(...r,.279),atStop(...e,.279),j===3?0x424243:0x343437);
      if(j===2||j===4)for(const a of [-.224,.099]){
       const q=(p,x)=>atStop(p[0]+(j===2?-.002:.002),p[1]+.002,x);
       quad(q(e,a),q(r,a),q(r,a+.125),q(e,a+.125),0xecc146)
      }
     }
     for(const x of [-.279,.279])for(let j=2;j<profile.length;j++)tri(atStop(...profile[0],x),atStop(...profile[j-1],x),atStop(...profile[j],x),0x27272a);
    }
   }
  }
  if(lot.id==='L01'){
   // DJI_0115 at 8 s. The footpath crosses the entrance inside the two
   // old edging strips. Keep the lamp east of the last white stripe.
   for(let i=0;i<9;i++){
    const x=159.205+i*.71,z=11.813-(x-159.205)*.028;
    stripe(x,z,x+.408,z+2.082,0xf1efe3,.006)
   }
   stripe(163.84,18.64,164.58,19.24,0x484d4f);
   for(let i=0;i<8;i++)stripe(163.9+i*.083,18.71,163.94+i*.083,19.17,0x2a2d32,.018);
  }
  if(post){
   const [u,v,a]=post,[x,z]=f(u,v),y=g.at(x,z);
   const pos=(l,b,h)=>{const [p,q]=f(u+Math.cos(a)*l-Math.sin(a)*b,v+Math.sin(a)*l+Math.cos(a)*b);return [p,y+h,q]};
   const ring=(i,r,h)=>pos(r*Math.cos(i*Math.PI/6),r*Math.sin(i*Math.PI/6),h);
   for(let i=0;i<12;i++){
    for(const [r,h,H] of [[.078,-.023,.14],[.041,.14,2.38]])quad(ring(i,r,h),ring(i+1,r,h),ring(i+1,r,H),ring(i,r,H),0x9c9fa0);
    quad(ring(i,.078,.14),ring(i+1,.078,.14),ring(i+1,.041,.14),ring(i,.041,.14),0xacaca8)
   }
   const corner=(i,d)=>pos(i===0||i===1?-.366:.366,d,i===0||i===3?1.84:2.572);
   for(let i=0;i<4;i++)quad(corner(i,-.042),corner((i+1)%4,-.042),corner((i+1)%4,.042),corner(i,.042),0xbfbfb9);
   for(const face of [-1,1]){
    const P=(s,t,offset=.048)=>pos(face*s,face*offset,2.206+t);
    const panel=(l,b,r,t,o,k)=>quad(P(l,b,o),P(r,b,o),P(r,t,o),P(l,t,o),k);
    panel(-.366,-.366,.366,.366,.042,0xf1f0e9);panel(-.337,-.337,.337,.337,.045,0x17569b);
    panel(-.145,-.224,-.064,.218,.048,0xffffff);panel(-.064,.14,.039,.218,.048,0xffffff);panel(-.064,-.055,.039,.023,.048,0xffffff);
    const curve=(i,r)=>P(.039+Math.sin(i*Math.PI/14)*r,.0815+Math.cos(i*Math.PI/14)*r);
    for(let i=0;i<14;i++)quad(curve(i,.0585),curve(i,.1365),curve(i+1,.1365),curve(i+1,.0585),0xffffff);
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  mesh.userData.absolute22=true;mesh.userData.artReturn=true;mesh.name='paving / '+lot.id+' 地面停车区';mesh.receiveShadow=true;
  scene.add(mesh);meta.push({id:lot.id,count,triangles:positions.length/9,floorTriangles,returnLength})
 }
}
