// Orchid west side, separate southern lobby N02/N04. DJI_0283 49–51 s,
// DJI_0278 29–35 s. Storey height, stairs and grade transitions are fits.
// Only the upper passage is open. No new apartment, shop interior or reader.
const axis=-123.60,n=axis-2.84,s=axis+2.84,cache=new WeakMap();
const pale=0xf7f5ef,warm=0xe9e6df,stone=0xc7c2ba,skirt=0xb4aea6,
 rim=0x994b3c,tile=0xb76851,steel=0x4a5359,slate=0x5e737d,ink=0x29373b;
const clamp=(u,a,b)=>Math.min(b,Math.max(a,u));
function make(S){
 const G=S?.grade22;
 if(!G?.at||!G.pads?.N04)return null;
 if(cache.has(G))return cache.get(G);
 const boxes=[],glass=[],walls=[],slopes=[],patches=[];
 const ground=G.at,foot=5.84,base=ground(126.84,-103.36)+.013,r=.162,t=.324;
 const mid=base+r*9,H=mid+r*11;
 const W=127.84,E=133.78,A=-128.4,B=-108.564,turn=129.756;
 function solid(x,X,z,Z,y,Y){walls.push({x,X,z,Z,y,Y})}
 function box(x,X,z,Z,y,Y,color,hit=false){
  if(!(x<X&&z<Z&&y<Y))throw Error('兰苑南口构件尺寸');
  (color===null?glass:boxes).push([(x+X)/2,(Y+y)/2,(z+Z)/2,X-x,Y-y,Z-z,color]);
  if(hit)solid(x,X,z,Z,y,Y)
 }
 function flat(x,X,z,Z,y,c){
  patches.push({x,X,z,Z,y});
  box(x,X,z,Z,foot,y,c)
 }
 function curb(x,X,z,Z,y,h=.922){
  box(x,X,z,Z,foot,y+h-.046,warm,true);
  box(x-.008,X+.008,z-.008,Z+.008,y+h-.046,y+h,pale,true)
 }
 // The public stair turns north at the west end of N04. Use one rise table
 // for tread collision, visible edges and the quarter landing.
 function step(x,X,z,Z,y,j,east){
  flat(x,X,z,Z,y,j%2?0xd6d1c9:0xdcd6ce);
  box(x+(east?.028:.024),east?x+.065:X-.024,east?z+.024:Z-.065,east?Z-.024:Z-.028,y,y+.003,0x8b837a)
 }
 for(let j=0;j<9;j++){
  const x=126.84+j*t,y=base+r*(j+1);
  step(x,x+t,-105,-101.72,y,j,true);
 }
 flat(turn,E,-105,-101.72,mid,stone);
 curb(turn,E,-101.72,-101.566,mid,.934);
 curb(E,E+.154,-105,-101.566,mid,.934);
 for(let j=0;j<11;j++){
  const Z=-105-j*t,y=mid+r*(j+1);
  step(turn,E,Z-t,Z,y,j,false);
 }
 // Box planter between the outside flight and the end of the lower arcade.
 box(W,turn-.19,B,-105.21,foot,base+.78,warm,true);
 box(W+.11,turn-.30,B+.086,-105.33,base+.78,base+.98,0x74844c,true);
 // The folded stair, lobby and shops have one continuous upper level.
 flat(W,E,A,B,H,0xd6d0c6);
 flat(E,137.62,A,-112.84,H,0xd6d0c6);
 flat(137.62,141.4,n,s,H,0xc8c1b7);
 box(W-.18,W,A,B,H,H+.877,warm,true);
 box(W-.194,W+.014,A,B,H+.877,H+.93,pale,true);
 curb(W-.18,129.14,A-.165,A,H);
 curb(132.14,137.62,A-.165,A,H);
 curb(W-.18,turn,B,B+.16,H);
 box(W-.063,turn-.145,B+.16,B+.183,H+.536,H+.641,rim);
 curb(E,E+.18,-112.84,B,H);
 curb(E,137.62,-112.84,-112.68,H);
 // West-facing row at the LOWER grade. The sign boxes remain unlettered.
 // No individual shop name can be read from this view.
 const count=5,pitch=(B-A-.30)/count;
 for(let i=0;i<count;i++){
  const z=A+.15+i*pitch,Z=z+pitch,y=ground(W-.13,(z+Z)*.5)-.139;
  box(W-.107,W,z,Z,y,H-.19,skirt,true);
  box(W-.142,W-.106,z+.14,Z-.14,y+.178,H-.58,ink);
  const d=(pitch-.39)/4;
  for(let k=0;k<4;k++){
   const L=z+.195+d*k;
   box(W-.163,W-.14,L+.021,L+d-.021,y+.233,H-.642,k===0?slate:0x445b63);
   box(W-.177,W-.167,L+.025,L+d-.025,y+.235,H-.646,null)
  }
  box(W-.203,W-.138,z+.135,Z-.135,H-.986,H-.946,steel);
  box(W-.186,W-.122,z+.133,Z-.133,y+.11,y+.241,skirt);
  box(W-.258,W-.142,z+.112,Z-.112,H-.581,H-.55,pale);
  box(W-.197,W-.108,z+.044,Z-.044,H-.56,H-.204,[steel,0x6a787c,0x8c766e,0x647280,slate][i]);
  box(W-.231,W-.107,z-.054,z+.085,y,H-.184,pale,true);
 }
 box(W-.205,W,B-.154,B,foot,H-.18,pale,true);
 box(W-.318,W,A,B,H-.192,H,pale,true);
 // Ramp edges are solid. For each of the two sloped returns, use exactly
 // the diagonal of its rendered triangles in the support function.
 function slope(west,x,X,z,Z,corners,sideOnly=false){
  const [a,b,c,d]=corners;
  function height(p,q){
   const u=clamp((p-x)/(X-x),0,1),v=clamp((q-z)/(Z-z),0,1);
   return u>=v?a+(b-a)*u+(c-b)*v:a+(c-d)*u+(d-a)*v
  }
  const ends=[[x,a,z],[X,b,z],[X,c,Z],[x,d,Z]];
  const rails=west?[[0,3,-.154,0],[1,2,.154,0]]:[[0,1,0,-.154],[3,2,0,.154]];
  slopes.push({ends,rails,sideOnly});
  if(!sideOnly)patches.push({x,X,z,Z,height});
  for(const [i,j,dx,dz] of rails){
   const P=ends[i],Q=ends[j];
   const box={x:Math.min(P[0],Q[0])+Math.min(0,dx),X:Math.max(P[0],Q[0])+Math.max(0,dx),
    z:Math.min(P[2],Q[2])+Math.min(0,dz),Z:Math.max(P[2],Q[2])+Math.max(0,dz),y:foot,height};
   walls.push(box)
  }
 }
 // The original survey flattens the upper street. Return to the original
 // elevations before reaching the north approach or N04 unit door.
 const toe=(x,z)=>ground(x,z)+.067;
 slope(true,129.14,132.14,-148.5,A,[toe(129.14,-148.5),toe(132.14,-148.5),H,H]);
 slope(false,141.4,155.2,n,s,[H,toe(155.2,n),toe(155.2,s),H]);
 for(const z of [n-.167,s])curb(140.27,141.4,z,z+.167,H);
 // The plastered stair cheeks have straight sloping caps over the steps.
 slope(false,126.84,turn,-105,-101.72,[base,mid,mid,base],true);
 slope(true,turn,E,B,-105,[H,H,mid,mid],true);
 // Independent two-storey link, white projecting front and real empty bay.
 const x0=137.62,x1=140.27,z0=-134.57,z1=-112.87,head=H+3.34,top=H+6.28;
 for(const [z,Z] of [[z0,n],[s,z1]]){
  box(x0,x1,z,Z,foot,H+.29,skirt,true);
  box(x0,x1,z,Z,H+.29,top-.18,warm,true)
 }
 for(const [z,Z] of [[-135.47,z0],[z1,-111.85]]){
  box(138.58,139.32,z,Z,foot,top+.075,warm,true);
  box(138.58,139.32,z,Z,top+.075,top+.24,rim,true)
 }
 box(x0,x1,n,s,head,top-.18,pale,true);
 box(x0-.044,x1+.062,z0,z1,top-.18,top,pale,true);
 box(x0,x1,z0,z1,top,top+.053,tile,true);
 for(const x of [x0,x1-.123]){
  box(x,x+.123,z0,z1,top+.053,top+.235,tile,true);
  box(x-.017,x+.14,z0,z1,top+.235,top+.288,rim,true)
 }
 for(const z of [z0,z1-.12])box(x0+.123,x1-.123,z,z+.12,top+.053,top+.244,tile,true);
 // Deep glazing with an opaque backing. No view into invented interiors.
 function band(z,Z,y,Y,N){
  solid(x0-.16,x0,z-.08,Z+.08,y-.083,Y+.084);
  box(x0-.035,x0,z,Z,y,Y,ink);
  const d=(Z-z)/N;
  for(let j=0;j<N;j++){
   const u=z+j*d;
   box(x0-.069,x0-.034,u+.023,u+d-.023,y+.035,Y-.033,j%3?slate:0x738996);
   box(x0-.083,x0-.074,u+.026,u+d-.026,y+.038,Y-.036,null)
  }
  for(let i=0;i<=N;i++)box(x0-.103,x0-.038,z+i*d-.022,z+i*d+.022,y,Y,steel);
  for(const v of [z-.055,Z+.055])box(x0-.134,x0,v-.034,v+.034,y,Y,pale);
  box(x0-.16,x0,z-.08,Z+.08,y-.083,y,stone);
  box(x0-.14,x0,z-.08,Z+.08,Y,Y+.084,pale)
 }
 band(axis-4.43,axis+4.43,H+3.90,top-.63,10);
 for(const [z,Z] of [[n-1.97,n-.62],[s+.62,s+1.97]])band(z,Z,H+.76,head-.38,2);
 for(const z of [n-.355,s]){
  box(135.46,135.82,z,z+.355,H,H+.315,stone,true);
  box(135.46,135.82,z,z+.355,H+.315,head,pale,true);
  box(x0-.203,x0,z,z+.355,H,head,pale,true);
  box(135.82,x0-.203,z,z+.355,head-.105,head,pale,true);
  box(x1,x1+.067,z,z+.355,H,head+.163,pale,true)
 }
 box(135.412,x0,n-.41,s+.41,head,head+.216,pale,true);
 box(135.412,135.496,n-.41,s+.41,head+.216,head+.295,pale,true);
 for(const z of [n-.41,s+.331])box(135.496,x0,z,z+.079,head+.216,head+.295,pale,true);
 box(135.496,x0,n-.329,s+.329,head+.216,head+.238,stone);
 box(x1,x1+.067,n,s,head,head+.163,pale,true);
 for(let j=-3;j<=3;j++)box(135.798,x0,axis+j*.764-.023,axis+j*.764+.023,head-.036,head,warm,true);
 const q={patches,walls,slopes,boxes,glass,H,head,base,mid};
 cache.set(G,q);return q
}
export function lanSouthLevel45(S,[x,z]){
 if(x<126.84||x>155.2||z< -148.5||z> -101.72)return 0;
 const q=make(S);if(!q)return 0;
 let v=0;
 for(const a of q.patches)if(x>=a.x-1e-7&&x<=a.X+1e-7&&z>=a.z-1e-7&&z<=a.Z+1e-7)
  v=Math.max(v,a.height?a.height(x,z):a.y);
 return Math.max(0,v-S.grade22.at(x,z))
}
export function lanSouthBlocked45(S,p,y,height=1.72,R=.30){
 const [x,z]=p;
 if(x<126.77-R||x>155.2+R||z< -148.5-R||z> -101.5+R)return false;
 const q=make(S);if(!q)return false;
 if(lanSouthLevel45(S,p)>y+.242)return true;
 const f=S.grade22.at(x,z)+y;
 for(const b of q.walls){
  if(f+height<=b.y)continue;
  const a=Math.max(0,b.x-x,x-b.X),d=Math.max(0,b.z-z,z-b.Z);
  if(a*a+d*d>=R*R)continue;
  if(f<(b.height?b.height(x,z)+.934:b.Y)-.004)return true
 }
 return false
}
export function drawLanSouth45(T,S,scene){
 const q=make(S);if(!q)return null;
 const root=new T.Group(),o=new T.Object3D();
 root.name='兰苑 / 2号与1号西侧高台及门廊';
 root.userData={absolute22:true,lanSouth45:{axis:[138.4,axis],datum:q.H,base:q.base,mid:q.mid,head:q.head,estimated:true}};
 for(const parts of [q.boxes,q.glass]){
  const pane=parts===q.glass;
  const mat=new T.MeshStandardMaterial(pane?{color:0xa7bdc5,roughness:.21,metalness:.14,transparent:true,opacity:.26,depthWrite:false}:{roughness:.8});
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,parts.length);
  for(const [i,[x,y,z,w,h,d,c]]of parts.entries()){
   o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();
   mesh.setMatrixAt(i,o.matrix);if(!pane)mesh.setColorAt(i,new T.Color(c))
  }
  mesh.name=pane?'兰苑南廊 / 玻璃':'兰苑南廊 / 白框商铺与转角阶梯';
  mesh.receiveShadow=true;mesh.castShadow=!pane;mesh.userData.absolute22=true;
  mesh.computeBoundingSphere();root.add(mesh)
 }
 const pts=[],rgb=[];
 function face(a,b,c,d,hue){
  const color=new T.Color(hue).toArray();
  for(const v of [a,b,c,a,c,d]){pts.push(...v);rgb.push(...color)}
 }
 const low=([x,,z])=>[x,5.84,z];
 // Exclude fills at the high ends: each is already closed by the flat deck.
 for(const [j,{ends,rails,sideOnly}]of q.slopes.entries()){
  const [a,b,c,d]=ends;
  if(!sideOnly){
   face(a,b,c,d,0xd0cac0);
   const [u,v]=j?[b,c]:[a,b];
   face(u,v,low(v),low(u),skirt)
  }
  for(const [i,k,dx,dz]of rails){
   const P=ends[i],Q=ends[k];
   const pt=([x,y,z],out,h)=>[x+out*dx,y+h,z+out*dz];
   const r=(out,h)=>[pt(P,out,h),pt(Q,out,h)];
   const [p,m]=r(0,.884),[l,n]=r(1,.884),[p1,m1]=r(0,.934),[l1,n1]=r(1,.934);
   face(P,Q,m,p,warm);face(l,n,low(n),low(l),warm);
   face(p,m,m1,p1,pale);face(l,n,n1,l1,pale);
   face(p1,m1,n1,l1,0xe8e4da);
   face(p1,l1,low(l),low(p),warm);face(m1,n1,low(n),low(m),warm)
  }
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 geom.computeVertexNormals();geom.computeBoundingSphere();
 const ramps=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83}));
 ramps.userData.absolute22=true;ramps.name='兰苑南廊 / 回坡与侧缘';
 ramps.receiveShadow=ramps.castShadow=true;root.add(ramps);
 scene.add(root);return root
}
