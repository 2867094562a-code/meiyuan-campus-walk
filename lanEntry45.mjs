// 兰苑 3号/2号西口. DJI_0278 33.0 & 36.5 s: the recessed transverse
// low wing and projecting white door surround. Its dimensions, heights,
// subdivisions and passage width are game fits. No new enterable room.
// Separate turnstiles fit at X=138.40, centred at Z=-159.12, facing -X.
const axis=-159.12,clear=2.85,n=axis-clear,s=axis+clear;
const x0=137.63,x1=140.27,z0=-167.99,z1=-147.62;
const white=0xf6f5ee,faint=0xebeae5,stone=0xa49e96,foot=0x88817a,
 steel=0x556269,slate=0x53646c,blue=0x789299,ink=0x283537,
 red=0xa55546,tile=0xb66356,rim=0x8c473b;
const schedule=new WeakMap();
function wing(S){
 const G=S?.grade22;
 if(!G?.at)return null;
 if(schedule.has(G))return schedule.get(G);
 const datum=G.at(138.4,axis);
 const head=datum+3.35,top=datum+6.34,slab=datum+3.51,cap=top+.288;
 const walls=[],parts=[],panes=[];
 function solid(x,X,z,Z,y,Y){
  walls.push({x,X,z,Z,y,Y})
 }
 function box(x,X,z,Z,y,Y,c,collide=false){
  if(!(X>x&&Z>z&&Y>y))throw Error('兰苑西口构件尺寸');
  (c===null?panes:parts).push([(x+X)*.5,(y+Y)*.5,(z+Z)*.5,X-x,Y-y,Z-z,c]);
  if(collide)solid(x,X,z,Z,y,Y)
 }
 // The 3 and 2 towers have a 0.865 m grade difference. Keep their lower
 // window strips clear. Only the narrow blank ends take the closing return.
 const foundation=datum-1.05;
 function bay(a,b){
  solid(x0,x1,a,b,foundation,cap);
  box(x0,x1,a,b,foundation,datum+.438,foot);
  box(x0,x1,a,b,datum+.438,top-.216,faint);
  box(x0-.041,x1+.038,a,b,top-.216,top,white);
  box(x0,x1,a,b,top,top+.034,tile);
  for(const x of [x0,x1-.135]){
   box(x,x+.135,a,b,top+.034,cap-.04,red);
   box(x-.019,x+.154,a,b,cap-.04,cap,rim)
  }
 }
 bay(z0,n);bay(s,z1);
 // The adjacent towers are not quite parallel, so the return depth varies.
 for(const [x,X,z,Z] of [[138.47,139.015,-169.199,z0],[138.95,139.94,z1,-146.27]]){
  box(x,X,z,Z,foundation,top+.036,faint,true);
  box(x,X,z,Z,top+.036,cap,red,true)
 }
 // The lintel and actual passage share the same clear height.
 box(x0,x1,n,s,head,top-.216,white,true);
 box(x0-.041,x1+.038,n,s,top-.216,top,white,true);
 box(x0,x1,n,s,top,top+.034,tile);
 for(const x of [x0,x1-.135]){
  box(x,x+.135,n,s,top+.034,cap-.04,red);
  box(x-.019,x+.154,n,s,cap-.04,cap,rim)
 }
 solid(x0,x1,n,s,top,cap);
 for(const z of [z0,z1-.14]){
  box(x0+.136,x1-.136,z,z+.14,top+.034,cap,red)
 }
 // Recessed dark band, white jambs and fine vertical glazing.
 function windowBand(a,b,y,Y,N){
  const d=(b-a)/N;
  solid(x0-.139,x0,a-.066,b+.066,y-.1,Y+.089);
  box(x0-.016,x0,a,b,y,Y,ink);
  for(let j=0;j<N;j++){
   const u=a+d*j,v=u+d;
   box(x0-.048,x0-.018,u+.024,v-.024,y+.04,Y-.042,j%3===0?slate:blue);
   box(x0-.06,x0-.052,u+.025,v-.025,y+.042,Y-.044,null)
  }
  for(let j=0;j<=N;j++){
   const z=a+j*d;
   box(x0-.078,x0-.009,z-.021,z+.021,y,Y,steel)
  }
  for(const z of [a-.051,b+.051])box(x0-.103,x0,z-.032,z+.032,y,Y,white);
  box(x0-.14,x0,a-.082,b+.082,y-.101,y,stone);
  box(x0-.118,x0,a-.082,b+.082,Y,Y+.088,white)
 }
 windowBand(axis-4.01,axis+4.01,slab+.52,top-.674,9);
 for(const sign of [-1,1]){
  const a=sign<0?n-.366:s,b=a+.366,j=sign<0?n-.44:s;
  const centre=sign<0?n-1.19:s+1.19;
  windowBand(centre-.612,centre+.612,datum+.816,datum+2.91,2);
  // Side wall skirting is buried beneath the existing grade at both ends.
  box(135.637,136.003,a,b,foundation,datum+.414,stone,true);
  box(135.637,136.003,a,b,datum+.414,head,white,true);
  box(137.392,x0,a,b,foundation,head,white,true);
  box(135.853,x1+.024,a,b,head-.106,head,faint,true);
  box(x1,x1+.042,j,j+.44,foundation,head,white,true);
  box(x1-.021,x1+.042,j,j+.44,head,head+.265,faint,true)
 }
 // Open across Z=-161.97..-156.27, at the unmodified ground elevation.
 // No synthetic threshold, ground plane or turnstile in this module.
 box(135.555,x0,axis-3.269,axis+3.269,head,head+.219,white,true);
 box(135.555,135.626,axis-3.269,axis+3.269,head+.219,head+.292,white,true);
 for(const z of [axis-3.269,axis+3.195])box(135.626,x0,z,z+.074,head+.219,head+.292,faint,true);
 box(135.628,x0-.021,axis-3.193,axis+3.192,head+.219,head+.237,stone);
 box(135.601,135.662,n,s,head-.024,head,steel,true);
 for(let i=-3;i<=3;i++)box(135.94,137.39,axis+i*.742-.025,axis+i*.742+.025,head-.033,head,faint,true);
 // Interior face gets a thin upper reveal so the passage is legible on return.
 box(x1,x1+.042,n,s,head,head+.265,faint,true);
 const o={walls,parts,panes,datum,head};schedule.set(G,o);return o
}
export function lanEntryBlocked45(S,[x,z],y,H=1.72,r=.3){
 if(x<135.52-r||x>140.36+r||z< -169.24-r||z> -146.19+r)return false;
 const q=wing(S);
 if(!q)return false;
 const f=S.grade22.at(x,z)+y;
 for(const b of q.walls){
  if(f>=b.Y||f+H<=b.y)continue;
  const a=Math.max(b.x-x,x-b.X,0),d=Math.max(b.z-z,z-b.Z,0);
  if(a*a+d*d<r*r)return true
 }
 return false
}
export function drawLanEntry45(T,S,scene){
 const q=wing(S);if(!q)return null;
 const root=new T.Group(),o=new T.Object3D();
 root.name='兰苑 / 3号与2号之间西侧门廊';
 root.userData={absolute22:true,lanEntry45:{axis:[138.4,axis],width:2*clear,datum:q.datum,head:q.head,estimated:true}};
 for(const arr of [q.parts,q.panes]){
  const pane=arr===q.panes;
  const mat=new T.MeshStandardMaterial(pane?{roughness:.19,metalness:.13,color:0x98adbb,transparent:true,opacity:.29,depthWrite:false}:{roughness:.78});
  const m=new T.InstancedMesh(new T.BoxGeometry(),mat,arr.length);
  m.name='兰苑西门廊 / '+(pane?'玻璃':'低房与白色门框');
  m.castShadow=!pane;m.receiveShadow=true;m.userData.absolute22=true;
  for(const [i,[x,y,z,w,h,d,c]] of arr.entries()){
   o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();
   m.setMatrixAt(i,o.matrix);if(!pane)m.setColorAt(i,new T.Color(c))
  }
  root.add(m)
 }
 scene.add(root);return root
}
