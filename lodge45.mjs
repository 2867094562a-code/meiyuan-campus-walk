// 竹苑: DJI_0278 at 36.62s, DJI_0119 at 60s. 松苑: 学生社区_002, _006.
// Local annexes only. Legacy central ramp, side stair returns, portals,
// railings and heightfield remain the source of the walking grade.
const houses=[
 // 松苑 north court. DJI_0117 and 学生社区_002. The near corners return
 // against the game footprints, preserving the accessible door of D14.
 {"id":"D08","datum":13.358,"high":2.79,"p":[[248.41,-319.34],[251.77,-319.34],[251.77,-324.17],[249.56046,-324.17],[249.83,-320.95],[248.41,-320.88402]],"windows":{"0":[[0.274,0.424,1.028,1.913,1],[0.523,0.673,1.028,1.913,1]],"1":[[0.284,0.37,0.568,2.277,1],[0.453,0.539,0.568,2.277,1]]}},
 {"id":"D09","datum":11.913,"high":2.79,"p":[[259.46,-283.584],[263.13,-283.584],[263.13,-288.37],[260.73115,-288.37],[260.99,-285.28],[259.46,-285.21885]],"windows":{"0":[[0.274,0.424,1.028,1.913,1],[0.523,0.673,1.028,1.913,1]],"1":[[0.284,0.37,0.568,2.277,1],[0.453,0.539,0.568,2.277,1]]}},
 {"id":"D10","datum":10.661,"high":2.876,"p":[[257.02,-247.721],[261.07,-247.721],[261.07,-252.75],[258.49632,-252.75],[258.76,-249.6],[257.02,-249.52757]],"windows":{"0":[[0.274,0.424,1.028,1.913,1],[0.523,0.673,1.028,1.913,1]],"1":[[0.284,0.37,0.568,2.277,1],[0.453,0.539,0.568,2.277,1]]}},
 {"id":"D12","datum":14.4,"high":2.79,"p":[[259.59,-351.575],[263.86,-351.575],[263.86,-353.34411],[262.1,-353.29],[261.85527,-356.24],[259.59,-356.24]],"windows":{"0":[[0.274,0.424,1.028,1.913,1],[0.523,0.673,1.028,1.913,1]],"5":[[0.284,0.37,0.568,2.277,1],[0.453,0.539,0.568,2.277,1]]}},
 {"id":"D13","datum":12.933,"high":2.79,"p":[[271.553,-317.906],[275.21,-317.906],[275.21,-319.91085],[273.26,-319.84],[272.9796,-323.22],[271.553,-323.22]],"windows":{"0":[[0.274,0.424,1.028,1.913,1],[0.523,0.673,1.028,1.913,1]],"5":[[0.284,0.37,0.568,2.277,1],[0.453,0.539,0.568,2.277,1]]}},
 {"id":"D14","datum":11.288,"high":2.876,"p":[[273.17,-282.299],[277.377,-282.299],[277.377,-284.23078],[275.5,-284.16],[275.34179,-286.05],[273.17,-286.05]],"windows":{"0":[[0.274,0.424,1.028,1.913,1],[0.523,0.673,1.028,1.913,1]],"5":[[0.284,0.37,0.568,2.277,1],[0.453,0.539,0.568,2.277,1]]}},
 // Clockwise X,Z boundaries, starting on the south face. Window spans are
 // fractions of a face, followed by sill, head and number of panes.
 {id:'D04',datum:9.77,high:3.12,
  p:[[115.68,-204.62],[120.17,-204.62],[120.88,-205.68],[120.88,-209.56],
     [120.10,-209.56],[120.39,-206.09],[115.68,-205.92]],
  windows:{0:[[.378,.499,1.14,1.991,1],[.569,.69,1.14,1.991,1]],2:[[.052,.634,.865,2.04,3]]}},
 {id:'D07',datum:10.06,high:2.92,
  p:[[130.69,-224.91],[134.92,-224.91],[134.92,-227.38],[132.645,-227.283],
     [132.32,-231.08],[130.69,-231.08]],
  windows:{0:[[.15,.284,1.045,1.90,1],[.351,.485,1.045,1.90,1]]}},
 // West wing is tucked under the number wall. Its thin return stays outside
 // the D11 ground-floor stair, and the front edge clears the existing landing.
 {id:'D11-W',datum:9.47,high:2.935,
  p:[[255.68,-214.898],[258.56,-214.898],[259.50,-215.65],[259.50,-219.45],
     [257.285,-219.45],[257.655,-215.025],[255.68,-214.935]],
  windows:{1:[[.295,.997,.821,2.151,2]],2:[[.002,.581,.821,2.151,3]]}},
 {id:'D11-E',datum:9.14,high:3.09,
  p:[[271.83,-216.472],[272.715,-215.76],[278.47,-215.76],[278.47,-220.198],
     [271.83,-220.198]],
  windows:{0:[[.006,.788,.91,2.248,2]],1:[[.563,.953,.516,2.592,11,'grille']],4:[[.374,.994,.91,2.248,3]]}}
];
const zGate=-209.33,L=122.805,R=127.688;
const solids=[];
const add=(p,lo,hi,name)=>{
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);
 solids.push({p,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs),lo,hi,name})
};
const rect=(x,z,w,d,...args)=>add([[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]],...args);
// East-facing shallow red-capped porches beside 3 and 2.
// The covered area is open to the lane. Keep the posts and lintels solid.
const shaded=[];
for(const h of houses.filter(h=>h.id==='D09'||h.id==='D10')){
 const [X,Z]=h.p[2],Y=h.datum,dir=h.id==='D09'?1:-1;
 const addPart=(x,y,z,w,t,d,c)=>{
  shaded.push([x,Y+y,z,w,t,d,c]);rect(x,z,w,d,Y+y-t/2,Y+y+t/2,h.id+' 门檐')
 };
 const L=4.527+dir*.162,x=X-1.435,z=Z-L*.5;
 addPart(x,2.749,z,2.796,.25,L,0xf4efe7);
 addPart(x,2.937,z,2.848,.135,L+.039,0x9d473c);
 addPart(x,3.010,z,2.685,.026,L-.118,0xb87464);
 addPart(x,1.145,Z-L+.127,2.681,3.007,.264,0xeee9df);
 addPart(X-.167,1.151,Z-.111,.267,2.99,.218,0xf7f4eb)
}
for(const h of houses)add(h.p,h.datum-1.1,h.datum+h.high+.145,h.id);
// White stone returns round the two projecting service windows (student
// community 006). Use the very same extents for the swept body at sill level.
function serviceBay(house,face){
 const [x,z]=house.p[face],[X,Z]=house.p[(face+1)%house.p.length];
 const l=Math.hypot(X-x,Z-z),c=(X-x)/l,s=(Z-z)/l;
 const pt=(u,d)=>[x+c*u-s*d,z+s*u+c*d];
 for(const [u,v,b,t,n,kind] of house.windows[face]){
  if(kind==='grille')continue;
  for(const [lo,hi,depth,w]of [[b-.109,b+.007,.196,.084],[t-.027,t+.086,.114,.074],[b,t,.063,.051]]){
   const a=l*u-w,h=l*v+w;
   add([pt(a,-.019),pt(a,depth),pt(h,depth),pt(h,-.019)],lo+house.datum,hi+house.datum,house.id+' 窗套')
  }
 }
}
for(const house of houses)if(house.id.startsWith('D11'))
 for(const i of Object.keys(house.windows))serviceBay(house,+i);
// The raised plaque tiles, grille and badge stand proud of the lower plaster.
rect(257.159,-214.8865,1.684,.023,10.04,11.73,'松苑圆章');
rect(274.327,-215.736,1.833,.048,9.68,11.49,'松苑字牌');
rect(277.077,-215.7472,2.37,.026,9.65,11.75,'松苑格栅');
for(const [x,s] of [[L,1],[R,-1]]){
 rect(x,zGate,.706,.712,9.14,13.07,'竹苑砖柱');
 rect(x+s*.568,zGate,.489,.187,9.74,11.328,'竹苑收拢门架')
}
rect((L+R)/2,zGate,9.29,3.69,12.823,13.37,'竹苑门廊');
rect(131.814,-209.33,4.288,.242,8.73,11.10,'竹苑短围栏');
rect(278.50,-215.259,.226,1.102,8.26,11.024,'松苑护栏收口');
function near(q,x,z,r){
 if(x<q.x0-r||x>q.x1+r||z<q.z0-r||z>q.z1+r)return false;
 const {p}=q;
 let inside=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[j],[c,d]=p[i],u=c-a,v=d-b;
  if((b>z)!==(d>z)&&x<a+(z-b)*u/v)inside=!inside;
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));
  if((x-a-t*u)**2+(z-b-t*v)**2<r*r)return true
 }
 return inside
}
export function lodgeBlocked45(S,[x,z],y,H=1.72,r=.30){
 if(z< -358||z> -203||x<114||x>280||x>136&&x<247)return false;
 const base=y+S.grade22.at(x,z);
 return solids.some(q=>base<q.hi&&base+H>q.lo&&near(q,x,z,r))
}
export function drawLodges45(T,S,host){
 const parts=[],glass=[],tile=[],tone=[],root=new T.Group(),unit=new T.Object3D();
 root.name='竹苑、松苑 / 院口低房';root.userData.absolute22=true;
 const white=0xf1eee6,slate=0xa6a39a,sill=0xe1dfd6,cap=0x993f37,tint=0xad5e55,
       iron=0x3d4141,metal=0x776b61,brick=0xa24f3b,cream=0xdedacd;
 function box(x,y,z,w,h,d,c,yaw=0,pitch=0,bank=0){
  unit.position.set(x,y,z);unit.rotation.set(pitch,yaw,bank,'YXZ');
  unit.scale.set(w,h,d);unit.updateMatrix();
  (c===null?glass:parts).push([unit.matrix.clone(),new T.Color(c??0xffffff)])
 }
 for(const args of shaded)box(...args);
 function beam(a,b,w,d,col){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),u=B.clone().sub(A);
  unit.position.copy(A).lerp(B,.5);unit.scale.set(w,u.length(),d);
  unit.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.normalize());
  unit.updateMatrix();parts.push([unit.matrix.clone(),new T.Color(col)])
 }
 function tri(a,b,c,k){
  const rgb=new T.Color(k).toArray();tile.push(...a,...b,...c);tone.push(...rgb,...rgb,...rgb)
 }
 function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
 // Every wall aperture has real depth, dark backing and a separate glazed
 // reveal. No fitted-out rooms or unverified walk-through doors are added.
 for(const {p,windows,datum:y,high:H,id} of houses){
  const contour=p.map(([x,z])=>new T.Vector2(x,z));
  for(const idx of T.ShapeUtils.triangulateShape(contour,[])){
   const v=idx.map(i=>[p[i][0],y+H+.012,p[i][1]]);
   tri(...v,tint)
  }
  for(const [i,[x,z]] of p.entries()){
   const [X,Z]=p[(i+1)%p.length],l=Math.hypot(X-x,Z-z),c=(X-x)/l,s=(Z-z)/l,angle=-Math.atan2(s,c);
   const pt=(t,h,k=0)=>[x+c*t-s*k,y+h,z+s*t+c*k];
   const panel=(a,b,lo,hi,k=white,offset=0)=>quad(pt(a,lo,offset),pt(b,lo,offset),pt(b,hi,offset),pt(a,hi,offset),k);
   const strip=(a,b,lo,hi,d,k,off=0)=>box(...pt((a+b)/2,(lo+hi)/2,off),b-a,hi-lo,d,k,angle);
   let last=0;
   for(const [u,v,b,t,n,kind]of windows[i]||[]){
    const a=l*u,h=l*v;
    panel(last,a,-1.1,H);panel(a,h,-1.1,b);panel(a,h,t,H);last=h;
    const grille=kind==='grille';
    const dep=grille?.141:.194;
    for(const e of [a,h])quad(pt(e,b),pt(e,t),pt(e,t,-dep),pt(e,b,-dep),slate);
    for(const m of [b,t])quad(pt(a,m),pt(h,m),pt(h,m,-dep),pt(a,m,-dep),sill);
    panel(a,h,b,t,grille?0x424b4c:0x263d46,-dep);
    if(!grille){
     strip(a,h,b+.015,t-.015,.009,null,-.072);
     strip(a,h,b+.043,t-.036,.022,0x5c7278,-.166);
     // Short recessed lower rail catches the daylight below the angled bay.
     strip(a,h,b+.024,b+.064,.083,iron,-.038);
     if(id.startsWith('D11')){
      // Chamfered corner windows turn as a pair. Project the white lintel
      // and sill over the mullions, leaving a dark reveal below the slab.
      const pale=0xfaf6ec;
      strip(a-.084,h+.084,b-.092,b+.007,.225,pale,.0835);
      strip(a-.079,h+.079,b-.109,b-.092,.15,slate,.058);
      strip(a-.074,h+.074,t-.027,t+.086,.146,pale,.041);
      for(const e of [a,h])if(e>.072&&e<l-.072)
       strip(e-.051,e+.051,b+.007,t-.027,.117,white,.0045);
      for(let k=0;k<n;k++)strip(a+k*(h-a)/n+.016,a+(k+1)*(h-a)/n-.016,
       t-.238,t-.208,.049,metal,-.031)
     }else strip(a-.036,h+.036,b-.057,b,.218,cream,-.048)
    }
    for(let j=0;j<=n;j++){
     const a0=a+j*(h-a)/n,w=grille?.032:.022;
     strip(a0-w,a0+w,b,t,grille?.121:.069,grille?sill:iron,-.035)
    }
    strip(a-.032,h+.032,t-.047,t+.037,.137,grille?cream:metal,-.019)
   }
   panel(last,l,-1.1,H);
   strip(-.012,l+.012,.016,.106,.031,slate,.005);
   strip(-.018,l+.018,H-.13,H+.128,.083,cap,-.012);
   strip(-.021,l+.021,H+.124,H+.148,.112,0xb1695b,-.014);
   strip(.005,l-.005,H-.155,H-.128,.026,0xbcaca2,.004);
   if(i===0&&id==='D11-W')for(let j=0;j<4;j++)
    strip(1.973,2.344,2.36+j*.025,2.369+j*.025,.021,iron,.009)
  }
 }
 // 竹苑. The space between brick piers remains open. The narrow folded
 // rails describe the ends only, like the playable entrance opposite 松苑.
 const mid=(L+R)/2;
 for(const [x,s] of [[L,1],[R,-1]]){
  box(x,11.012,zGate,.697,2.948,.698,brick);
  for(let j=1;j<=20;j++)box(x,9.70+j*.132,zGate,.712,.011,.704,0xb2725a);
  box(x,12.605,zGate,.386,.794,.391,sill);
  box(x,12.407,zGate,.731,.071,.738,0xb46951);
  box(x,9.793,zGate,.713,.192,.712,0x874538);
  for(let k=0;k<4;k++){
   const X=x+s*(.355+k*.143);
   box(X,10.567,zGate,.041,1.46,.091,iron);
   box(X,9.862,zGate,.057,.111,.157,iron);
   if(k<3)for(const m of [-1,1]){
    const Z=zGate+m*.053;
    beam([X,10.58+m*.529,Z],[X+s*.143,10.58-m*.529,Z],.035,.026,0x586265)
   }
  }
  beam([x,12.673,zGate],[x,13.061,zGate+1.758],.151,.162,cream)
 }
 box(mid,12.973,zGate,9.27,.302,.332,cream);
 for(let k=-4;k<=4;k++)box(mid+k*1.15,13.177,zGate,.067,.124,3.673,metal);
 for(let j=-2;j<=2;j++)box(mid,13.263,zGate+j*.906,9.27,.076,.068,iron);
 box(mid,13.32,zGate,9.28,.026,3.684,null);
 box(mid,13.349,zGate+1.819,9.31,.036,.065,slate);
 // Join the two short ends of the existing courtyard boundaries.
 box(131.814,9.731,zGate,4.288,.37,.241,sill);
 box(131.814,9.893,zGate,4.287,.058,.268,cap);
 for(const h of [10.004,10.958])box(131.814,h,zGate,4.288,.045,.063,iron);
 for(let j=0;j<=30;j++)box(129.723+j*.139,10.44,zGate,.022,1.02,.032,iron);
 for(const x of [129.77,133.875]){
  box(x,10.185,zGate,.199,1.795,.211,cream);
  box(x,11.065,zGate,.219,.069,.223,cap)
 }
 box(278.50,9.701,-215.259,.226,2.545,1.102,white);
 box(278.50,10.986,-215.259,.247,.077,1.131,cap);
 // 松苑 already has a ramp, roof, pillars and folded end posts in
 // songWalk45 + residenceFence45. Add only the lighter upper braces, the
 // brick joints and small suspended lanterns visible in 学生社区_006.
 for(const [x,d] of [[262.63,-1],[268.70,1]]){
  box(x,12.374,-215.86,.674,.858,.682,white);
  box(x,11.934,-215.86,.694,.056,.699,0xae583d);
  for(let i=0;i<16;i++)box(x,9.58+i*.146,-215.86,.651,.009,.651,0xb36750);
  beam([x,12.415,-215.86],[x+d*.365,12.818,-213.97],.126,.159,cream);
  const a=x+d*.66,b=-214.64;
  box(a,12.452,b,.022,.726,.021,iron);
  box(a,12.068,b,.187,.038,.19,0xb77920);
  box(a,11.732,b,.173,.036,.163,0xcc8127);
  box(a,11.643,b,.026,.167,.023,0xc3782e);
  for(let i=0;i<10;i++){
   const q=Math.PI*i*.2;
   box(a+.137*Math.cos(q),11.902,b+.137*Math.sin(q),.113,.301,.131,i%2?0xb52b1e:0xc53523,-q)
  }
 }
 // Circle, pine boughs and vertical name are drawn here from simple paths.
 // Retain the photographed plaque's stepped arrangement of eight columns.
 function mark(c,x,y,r,ink){
  c.save();c.translate(x,y);c.scale(r,r);c.strokeStyle=ink;c.fillStyle=ink;
  c.lineJoin='round';c.lineCap='round';
  c.lineWidth=.106;c.beginPath();c.arc(0,0,.94,0,2*Math.PI);c.stroke();
  c.beginPath();c.moveTo(-.47,.823);c.bezierCurveTo(.21,.689,.1,.396,.354,.236);
  c.bezierCurveTo(.57,.04,.394,-.15,.538,-.415);
  c.bezierCurveTo(.258,.008,.701,.079,.222,.372);
  c.bezierCurveTo(.094,.525,.009,.729,-.47,.823);c.fill();
  const trees=[[-.46,.329,.191],[-.189,.294,.188],[.162,.267,.22],[.546,.008,.231],[.305,-.451,.244],[-.242,-.299,.239],[-.43,-.227,.183],[.116,-.135,.241]];
  for(const [u,v,w] of trees){
   c.lineWidth=.034;c.beginPath();c.moveTo(.436,v+.092);c.lineTo(u,v);c.stroke();
   c.save();c.translate(u,v);c.scale(w,w);c.lineWidth=.071;
   c.beginPath();c.moveTo(-1,.28);c.quadraticCurveTo(0,-.947,1,.28);c.quadraticCurveTo(.47,.105,0,.241);c.quadraticCurveTo(-.53,.052,-1,.28);c.fill();
   c.beginPath();for(let i=-8;i<=8;i++){c.moveTo(.076*i,.066);c.lineTo(.11*i,-.393+.007*i*i)}c.stroke();c.restore()
  }
  c.restore()
 }
 function label(name,x,y,z,w,h,fn){
  if(typeof document==='undefined')return;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';fn(ctx);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,alphaTest:.42,roughness:.74}));
  m.name=name;m.position.set(x,y,z);m.userData.absolute22=true;root.add(m)
 }
 label('松苑 / 圆章',257.159,10.885,-214.875,1.684,1.684,c=>{
  mark(c,512,512,504,'#599b8c');
  c.font='bold 283px KaiTi, STKaiti, SimSun, serif';c.fillStyle='#045845';
  c.shadowColor='#496758';c.shadowOffsetX=5;c.shadowOffsetY=6;c.shadowBlur=5;
  c.fillText('松',516,376);c.fillText('苑',516,658)
 });
 const lines=['雪霜中。','如今未堪看，须是','叫砌虫。','枝拂行苔鹤，声分','月，向客满襟风。','众木同。侵僧半窗','虽小天然别，难将','题唐兴寺小松'];
 const bX=274.327,bY=10.591;
 for(let j=0;j<8;j++){
  const h=lines[j].length+1;
  box(bX+(91+99*j-512)/512,bY+(512-59-h*50)/512,-215.736,.192,h*100/512,.038,0xe6e4ef)
 }
 box(bX+.684,bY+.39,-215.736,.305,.579,.038,0xe6e4ef);
 label('松苑 / 题唐兴寺小松',bX,bY,-215.712,2,2,c=>{
  c.fillStyle='#394555';c.font='78px KaiTi, STKaiti, serif';
  for(const [i,col] of lines.entries()){
   const x=91+99*i;mark(c,x,109,41,'#33484e');
   for(let j=0;j<col.length;j++)c.fillText(col[j],x,210+j*100)
  }
  c.font='109px KaiTi, STKaiti, serif';c.fillText('松',862,241);c.fillText('苑',862,390)
 });
 const surface=new T.BufferGeometry();
 surface.setAttribute('position',new T.Float32BufferAttribute(tile,3));
 surface.setAttribute('color',new T.Float32BufferAttribute(tone,3));
 surface.computeVertexNormals();surface.computeBoundingSphere();
 const body=new T.Mesh(surface,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.88}));
 body.name='院口低房 / 屋面与外墙';body.userData.absolute22=true;
 body.castShadow=body.receiveShadow=true;root.add(body);
 for(const [label,data,clear] of [['门廊与收边',parts,false],['窗与玻璃棚',glass,true]]){
  const mat=new T.MeshStandardMaterial(clear?{color:0xb0cbd4,transparent:true,depthWrite:false,
     opacity:.39,roughness:.22,metalness:.115}:{roughness:.76});
  if(clear)mat.userData.v9ClearGlass=true;
  const m=new T.InstancedMesh(new T.BoxGeometry(),mat,data.length);m.name='院口低房 / '+label;
  m.userData.absolute22=true;m.castShadow=m.receiveShadow=!clear;
  data.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});
  m.computeBoundingSphere();root.add(m)
 }
 host.add(root);return root
}
