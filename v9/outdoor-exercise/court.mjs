// X03. 运动场所_002 shows checker tiles, red tips, paired bars and a blue
// climbing frame. _004 gives the first two columns. _018 at 05s/11.5s/14s
// and DJI_0968 show the extended dark pad and yellow overhead ladders.
// Game placements combine these views. The survey count is unknown.
const CAT={
 pave:['paving','浅色硬铺面','road','浅色石板 / 细缝'],
 mat:['rubber-mat','方格防护地垫','sport','砖红、灰绿方格'],
 parallel:['parallel-rails','双杠','sport','蓝柱黄杆 / 成对低杠'],
 high:['standing-bars','高低杠','sport','蓝柱 / 多跨横杠'],
 rack:['wall-bars','蓝色攀架','sport','银色横档与斜撑'],
 ladder:['overhead-bars','悬垂横梯','sport','蓝柱 / 黄色弧顶横梯']
};
const clamp=(a,b,c)=>Math.min(c,Math.max(b,a)),dist=(p,a,b)=>{let x=b[0]-a[0],z=b[1]-a[1],t=clamp(((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1),0,1);return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*z)};

function key(g,k){
 const [id,title,category,variant]=CAT[k];
 g.userData.catalogAsset={key:'outdoor.exercise.'+id,title,category,geometryVariant:variant,
  materialVariant:k==='pave'?'浅灰拼缝':k==='mat'?'砖红、灰绿方块':'钴蓝钢柱、黄杆与银灰接头'};
 g.name=title;return g
}
const blue=0x1156bd,yellow=0xffcf34,steel=0xc7cbd0,nut=0x677786,navy=0x154796;
function art(T,kind,{w=2,d=2,mode='',baked=false,odd=0,cells=null}={}){
 const g=key(new T.Group(),kind),parts=[],rods=[];
 const mat=(color,roughness=.74,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const use=(o,legacy=false)=>{
  o.receiveShadow=true;
  if(!legacy)o.userData.artReturn=true;
  g.add(o);return o
 };
 if(kind==='pave'||kind==='mat'){
  const rubber=kind==='mat',pitch=rubber?.51:1.55;
  const [nx,nz]=cells??[Math.max(1,Math.round(w/pitch)),Math.max(1,Math.round(d/pitch))];
  const Y=rubber?.042:.022,gap=rubber?.007:.017;
  const colors=rubber?[0xa94e40,0x496f63]:[0xd1c9b9],bins=colors.map(()=>[]);
  const back=use(new T.Mesh(new T.BoxGeometry(w,.014,d),mat(rubber?0x3b3c36:0x948c80)),baked);
  back.position.y=Y-.009;
  const a=new T.Matrix4(),cube=new T.BoxGeometry(1,1,1);
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   a.makeScale(w/nx-gap,.008,d/nz-gap);
   a.setPosition(-w/2+(i+.5)*w/nx,Y,-d/2+(j+.5)*d/nz);
   const f=.938+.119*(.5+.5*Math.sin(i*78.22+j*135.407+odd));
   bins[rubber?(i+j+odd)%2:0].push([a.clone(),new T.Color(f,f*.994,f*.989)])
  }
  bins.forEach((arr,i)=>{
   const o=use(new T.InstancedMesh(cube,mat(colors[i],rubber?.95:.82),arr.length),baked);
   arr.forEach(([m,c],j)=>{o.setMatrixAt(j,m);o.setColorAt(j,c)});
   o.computeBoundingSphere()
  });
  g.userData.tileCount=nx*nz;g.userData.cells=[nx,nz];
 }else{
  // Keep the four original groups' visible cylinder slots in the same
  // order as the AO bake. All additional shafts and fittings are instanced.
  const up=new T.Vector3(0,1,0),o=new T.Object3D(),finish=new Map();
  function tube(a,b,r,color,solid=true,legacy=false){
   const A=new T.Vector3(...a),B=new T.Vector3(...b),dir=B.clone().sub(A);
   o.position.copy(A).lerp(B,.5);o.scale.set(r,dir.length(),r);
   o.quaternion.setFromUnitVectors(up,dir.normalize());o.updateMatrix();
   if(legacy&&baked){
    if(!finish.has(color))finish.set(color,mat(color,.42,.135));
    const p=use(new T.Mesh(new T.CylinderGeometry(r,r,o.scale.y,10),finish.get(color)),true);
    p.position.copy(o.position);p.quaternion.copy(o.quaternion);p.castShadow=true
   }else parts.push([o.matrix.clone(),new T.Color(color)]);
   if(solid)rods.push({a,b,r})
  }
  function post(x,z,h,r=.058,tip=blue,old=false){
   tube([x,.046,z],[x,h,z],r,blue,true,old);
   tube([x,.046,z],[x,.071,z],r+.013,navy,false,old);
   tube([x,h-.011,z],[x,h+.013,z],r+.004,tip,false);
   tube([x,h+.013,z],[x,h+.03,z],r*.756,tip,false);
   tube([x,h-.129,z],[x,h-.061,z],r+.004,navy,false);
   tube([x,h-.085,z+r-.002],[x,h-.085,z+r+.006],.009,steel,false)
  }
  if(kind==='parallel'){
   const H=mode==='front'?1.22:1.357;
   for(const z of [-.315,.315]){
    for(const x of [-1.043,1.043]){
     post(x,z,H-.038,.035,blue,true);
     tube([x,H-.041,z],[x,H-.012,z],.045,blue,false);
     tube([x,H-.013,z],[x,H+.011,z],.041,yellow,false)
    }
    tube([-1.515,H,z],[1.515,H,z],.033,yellow,true,true);
    for(const s of [-1,1])tube([s*1.495,H,z],[s*1.527,H,z],.034,0xf3bb26,false)
   }
   for(const x of [-1.043,1.043])tube([x,.047,-.315],[x,.047,.315],.009,blue,false)
  }else if(kind==='high'){
   const paired=mode==='pair',east=mode==='east';
   const xs=paired?[-2.04,-.081,.081,2.04]:east?[-1.899,0,1.899]:[-2.052,-.684,.684,2.052];
   const heights=paired?[1.905,1.905]:east?[2.073,2.16]:[1.908,2.235,2.507];
   const sites=xs.map((x,i)=>[x,Math.max(heights[i]||0,heights[i-1]||0)+.041]);
   if(paired)for(const p of sites)p[1]=1.992;
   const place=i=>post(sites[i][0],0,sites[i][1],paired?.052:.061,paired?0xe44636:blue,i<3);
   for(let i=0;i<3;i++)place(i);
   for(const [i,h] of heights.entries()){
    const k=paired?2*i:i;
    tube([xs[k],h,0],[xs[k+1],h,0],.021,east?steel:yellow,true,i<2)
   }
   if(xs.length===4)place(3)
  }else if(kind==='rack'){
   for(let i=-2;i<=2;i++){
    const x=i*1.043;post(x,0,2.454,.045);
    for(const z of [-.287,.287]){
     tube([x,2.12,0],[x,2.461,z],.026,navy);
     tube([x,2.461,0],[x,2.461,z],.028,blue)
    }
    if(i===2)continue;
    for(let k=0;k<7;k++)tube([x,.383+.26*k,0],[x+1.043,.383+.26*k,0],.018,steel);
    for(const z of [-.287,.287])tube([x,2.461,z],[x+1.043,2.461,z],.022,steel)
   }
  }else if(kind==='ladder'){
   const h=2.267,w=1.63,z0=.433;
   for(const s of [-1,1]){
    for(const z of [-z0,z0])post(s*w,z,h,.048);
    for(const H of [.423,.811,1.205])tube([s*w,H,-z0],[s*w,H,z0],.02,steel);
    tube([-w,h,s*z0],[w,h,s*z0],.034,yellow)
   }
   for(let j=0;j<11;j++){
    const x=-w+2*w*j/10;
    for(const s of [-1,1])tube([x,h,s*z0],[x,h+.148,s*.322],.025,yellow);
    tube([x,h+.148,-.322],[x,h+.148,.322],.025,yellow)
   }
  }
  const m=use(new T.InstancedMesh(new T.CylinderGeometry(1,1,1,10),mat(0xffffff,.437,.137),parts.length));
  m.castShadow=true;
  parts.forEach(([mx,c],i)=>{m.setMatrixAt(i,mx);m.setColorAt(i,c)});
  m.computeBoundingSphere()
 }
 g.userData.localSolids=rods;return g
}
export const EXERCISE_ASSETS=Object.values(CAT).map(([a,title,category,geometryVariant])=>({key:'outdoor.exercise.'+a,title,category,geometryVariant}));
export function buildExercisePrototype(T,key){const k=Object.keys(CAT).find(k=>'outdoor.exercise.'+CAT[k][0]===key);if(!k)throw Error('未知露天运动构件');return art(T,k,{w:k==='pave'?4:3.3,d:2.5})}
export function createExerciseCourt({T,S,scene}){
 const h=S.layout.find(x=>x.id==='X03');if(!h||!h.ring||h.ring.length!==4)throw Error('露天运动候选缺原底图轮廓');
 const rect=[Math.min(...h.ring.map(q=>q[0])),Math.max(...h.ring.map(q=>q[0])),Math.min(...h.ring.map(q=>q[1])),Math.max(...h.ring.map(q=>q[1]))];const cx=(rect[0]+rect[1])/2,cz=(rect[2]+rect[3])/2,W=rect[1]-rect[0]-.22,D=rect[3]-rect[2]-.22;
 const group=new T.Group();group.position.set(cx,0,cz);
 group.name='公开画面参照 · 露天器械与铺面';
 group.userData.evidence='运动场所_002、004、018 05–14秒；DJI_0968 开头。器械分组及尺寸为游戏拟合。';
 const grps=[],solids=[],west=Math.min(W*.40,D*1.17),MD=D-.13;
 const MW=west*53/25,lip=west*4/25,tongue=MD*2/21;
 const left=-W/2+.06,north=-MD/2;
 function place(k,x,z,opt){
  const a=art(T,k,opt);a.position.set(x,0,z);group.add(a);grps.push(a);
  for(const col of a.userData.localSolids||[])solids.push({
   p:[cx+x+col.a[0],cz+z+col.a[2]],q:[cx+x+col.b[0],cz+z+col.b[2]],
   lo:Math.min(col.a[1],col.b[1])-col.r,hi:Math.max(col.a[1],col.b[1])+col.r,r:col.r
  });
  return a
 }
 place('pave',0,0,{w:W,d:D,baked:true});
 const rubber=place('mat',left+west/2,0,{w:west,d:MD,baked:true});
 for(const [w,d,u,v,n] of [[MW-west,MD,MW/2,0,28],[lip,tongue,MW+lip/2-west/2,north+tongue/2,4]]){
  const pad=art(T,'mat',{w,d,odd:1,cells:[n,d===MD?21:2]});
  pad.position.set(u,0,v);delete pad.userData.catalogAsset;
  rubber.add(pad);rubber.userData.tileCount+=pad.userData.tileCount
 }
 // Coordinates below start at the northwest corner. The two west columns
 // retain the old four AO entries. Both north ladders are on the added pad.
 const gear=(type,u,v,mode='',baked=false)=>place(type,left+u,north+v,{mode,baked});
 gear('high',2.576,1.253,'three',true);
 gear('parallel',2.576,6.514,'back',true);
 gear('high',7.879,3.951,'pair',true);
 gear('parallel',7.879,6.514,'back',true);
 gear('high',2.576,3.951,'three');
 gear('rack',7.879,1.253);
 for(const x of [2.576,7.879])gear('parallel',x,9.156,'front');
 for(const x of [16.215,22.324]){
  gear('ladder',x,1.39);
  gear('high',x,3.951,'east');
  gear('parallel',x,6.514,'back');
  gear('parallel',x,9.156,'front')
 }
 scene?.add(group);group.updateMatrixWorld(true);
 const oldName=h.n;h.v9OutdoorOpenSky=true;h.n='露天运动器械区 · 公开画面参照';
 const on=(p,pad=0)=>p[0]>=cx-W/2-pad&&p[0]<=cx+W/2+pad&&p[1]>=cz-D/2-pad&&p[1]<=cz+D/2+pad;
 function support(p,y){
  if(!on(p)||y<-.27)return 0;
  const u=p[0]-cx-left,v=p[1]-cz-north;
  return u>=0&&v>=0&&v<=MD&&(u<=MW||u<=MW+lip&&v<=tongue)?.046:.026
 }
 function blocked(p,y,H=1.72,R=.30){if(!on(p,.55))return false;return solids.some(c=>y+H>c.lo+.009&&y<c.hi-.008&&dist(p,c.p,c.q)<R+c.r-.0005)}
 function wrapPhysics(base){
  const wrap={...base,blocked:(p,y,H)=>blocked(p,y,H)||base.blocked(p,y,H),support:(p,y)=>on(p)?Math.max(support(p,y),base.support(p,y)):base.support(p,y)};
  for(const meth of ['move','airMove'])if(typeof base[meth]==='function')wrap[meth]=(st,dx,dz)=>{
   const p=[st.x,st.z],dst=[p[0]+dx,p[1]+dz];if(!on(p,1.5)&&!on(dst,1.5)&&Math.hypot(dx,dz)<1)return base[meth](st,dx,dz);
   const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.115));const step=(xx,zz)=>{let s={...st};base[meth](s,xx,zz);const pt=[s.x,s.z],supp=support(pt,s.y);if(blocked(pt,Math.max(s.y,supp),s.bodyHeight??1.72))return false;if(meth==='move'&&!s.air&&supp>s.y&&supp<=s.y+.07)s.y=supp;Object.assign(st,s);return true};
   for(let i=0;i<n;i++)if(!step(dx/n,dz/n)){if(dx)step(dx/n,0);if(dz)step(0,dz/n)}return st
  };return wrap
 }
 function inspect(){return {name:h.n,source:'运动场所_002.jpg、004.jpg、018.mp4 00:05–00:14，DJI_0968.MP4',openSky:true,wallCount:0,roofCount:0,realSiteQuantity:null,gameAssetCounts:Object.fromEntries(Object.keys(CAT).map(k=>[CAT[k][0],grps.filter(g=>g.userData.catalogAsset.key==='outdoor.exercise.'+CAT[k][0]).length])),artSize:[W,D],openStripWidth:W-MW-lip-.06,rubberCells:rubber.userData.tileCount,rubberWidth:MW,raisedStrip:lip,rods:solids.length,equipmentSeats:0,verticalTravel:false}}
 function dispose(){h.n=oldName;delete h.v9OutdoorOpenSky;scene?.remove(group);const geo=new Set(),mats=new Set();group.traverse(o=>{if(o.isMesh){geo.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m)}});for(const g of geo)g.dispose();for(const m of mats)m.dispose()}
 return {group,items:grps,catalog:EXERCISE_ASSETS,solids,on,rect,blocked,support,wrapPhysics,inspect,dispose};
}
