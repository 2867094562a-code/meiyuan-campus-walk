// X03: public outdoor fitness art only. Selected local overhead/oblique evidence: hard plaza,
// checker rubber floor + open metal rail equipment, not precise quantity or survey dimensions.
const CAT={pave:['paving','浅色硬铺面','road','浅色石板 / 细缝'],mat:['rubber-mat','方格防护地垫','sport','深色方格 / 双色'],parallel:['parallel-rails','站立式双横杆','sport','蓝柱黄杆 / 双杆'],high:['standing-bars','站立式高低横杆','sport','蓝柱黄杆 / 高低']};
const clamp=(a,b,c)=>Math.min(c,Math.max(b,a)),dist=(p,a,b)=>{let x=b[0]-a[0],z=b[1]-a[1],t=clamp(((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1),0,1);return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*z)};
function key(g,k){const [id,title,category,variant]=CAT[k];g.userData.catalogAsset={key:'outdoor.exercise.'+id,title,category,geometryVariant:variant,materialVariant:k==='pave'?'浅灰拼缝':k==='mat'?'炭灰、暗红方块':'蓝灰钢柱、黄色横杆'};g.name=title;return g}
function art(T,kind,{w=2,d=2}={}){
 const g=key(new T.Group(),kind);const mats=[];const mat=(hex,r=.77)=>{let m=new T.MeshStandardMaterial({color:hex,roughness:r,metalness:0});mats.push(m);return m};
 const mesh=(geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.receiveShadow=true;g.add(o);return o};
 const cols={pave:0xc6c1b4,seam:0x96958b,rubber1:0x4a454b,rubber2:0x594d50,yellow:0xe1b541,blue:0x344e70,foot:0x677279};const rods=[];
 if(kind==='pave'||kind==='mat'){
  const is=kind==='mat',pitch=is?.51:1.55,nx=Math.max(1,Math.round(w/pitch)),nz=Math.max(1,Math.round(d/pitch)),Y=is?.042:.022,
   materials=is?[mat(cols.rubber1),mat(cols.rubber2)]:[mat(cols.pave)],back=mat(is?0x39363b:cols.seam);
  mesh(new T.BoxGeometry(w,.014,d),back,0,Y-.009,0);const batches=materials.map(()=>[]),a=new T.Matrix4(),cube=new T.BoxGeometry(1,1,1),gap=is?.013:.025;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){a.makeScale(w/nx-gap,.008,d/nz-gap);a.setPosition(-w/2+(i+.5)*w/nx,Y,-d/2+(j+.5)*d/nz);batches[is?(i+j)%2:0].push(a.clone())}
  batches.forEach((arr,i)=>{let o=new T.InstancedMesh(cube,materials[i],arr.length);arr.forEach((m,j)=>o.setMatrixAt(j,m));o.receiveShadow=true;o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();g.add(o)});g.userData.tileCount=nx*nz;
 }else{
  const blue=mat(cols.blue,.45),yellow=mat(cols.yellow,.46),foot=mat(cols.foot,.74),v=new T.Vector3(),up=new T.Vector3(0,1,0);
  function rod(a,b,rad,m){const x=new T.Vector3(...a),y=new T.Vector3(...b);v.subVectors(y,x);let o=mesh(new T.CylinderGeometry(rad,rad,v.length(),10),m);o.quaternion.setFromUnitVectors(up,v.clone().normalize());o.position.addVectors(x,y).multiplyScalar(.5);rods.push({a,b,r:rad});return o}
  function pole(x,z,h){rod([x,.048,z],[x,h,z],.057,blue);mesh(new T.CylinderGeometry(.105,.125,.058,10),foot,x,.07,z)}
  if(kind==='parallel'){for(const z of [-.32,.32]){for(const x of [-1.08,1.08])pole(x,z,1.01);rod([-1.23,1.025,z],[1.23,1.025,z],.039,yellow)}}
  else{for(const [x,hi]of[[-1.57,1.52],[0,1.91],[1.57,1.91]])pole(x,0,hi);rod([-1.57,1.48,0],[0,1.48,0],.037,yellow);rod([0,1.87,0],[1.57,1.87,0],.037,yellow)}
 }
 g.userData.localSolids=rods;return g
}
export const EXERCISE_ASSETS=Object.values(CAT).map(([a,title,category,geometryVariant])=>({key:'outdoor.exercise.'+a,title,category,geometryVariant}));
export function buildExercisePrototype(T,key){const k=Object.keys(CAT).find(k=>'outdoor.exercise.'+CAT[k][0]===key);if(!k)throw Error('未知露天运动构件');return art(T,k,{w:k==='pave'?4:3.3,d:2.5})}
export function createExerciseCourt({T,S,scene}){
 const h=S.layout.find(x=>x.id==='X03');if(!h||!h.ring||h.ring.length!==4)throw Error('露天运动候选缺原底图轮廓');
 const rect=[Math.min(...h.ring.map(q=>q[0])),Math.max(...h.ring.map(q=>q[0])),Math.min(...h.ring.map(q=>q[1])),Math.max(...h.ring.map(q=>q[1]))];const cx=(rect[0]+rect[1])/2,cz=(rect[2]+rect[3])/2,W=rect[1]-rect[0]-.22,D=rect[3]-rect[2]-.22;
 const group=new T.Group();group.position.set(cx,0,cz);group.name='公开画面参照 · 露天器械与铺面';group.userData.evidence='运动场所_004 / 运动场所_018 00:14；构件类型与色彩有据，数量、尺寸和布置为游戏美术';
 const grps=[],solids=[],MW=Math.min(W*.40,D*1.17),MX=-W/2+MW/2+.06,MD=D-.13;
 function place(k,x,z,w=2,d=2){const a=art(T,k,{w,d});a.position.set(x,0,z);group.add(a);grps.push(a);
  for(const col of a.userData.localSolids||[])solids.push({p:[cx+x+col.a[0],cz+z+col.a[2]],q:[cx+x+col.b[0],cz+z+col.b[2]],lo:Math.min(col.a[1],col.b[1])-col.r,hi:Math.max(col.a[1],col.b[1])+col.r,r:col.r});return a;}
 place('pave',0,0,W,D);place('mat',MX,0,MW,MD);
 for(const x of [-1,1])for(const z of [-1,1])place(z===1?'parallel':'high',MX+x*MW*.235,z*MD*.235);
 scene?.add(group);group.updateMatrixWorld(true);
 const oldName=h.n;h.v9OutdoorOpenSky=true;h.n='露天运动器械区 · 公开画面参照'; // frozen scene.json and original V7 artwork remain untouched
 const on=(p,pad=0)=>p[0]>=cx-W/2-pad&&p[0]<=cx+W/2+pad&&p[1]>=cz-D/2-pad&&p[1]<=cz+D/2+pad;
 function support(p,y){if(!on(p)||y<-.27)return 0;return Math.abs(p[0]-cx-MX)<=MW/2&&Math.abs(p[1]-cz)<=MD/2?.046:.026}
 function blocked(p,y,H=1.72,R=.30){if(!on(p,.55))return false;return solids.some(c=>y+H>c.lo+.009&&y<c.hi-.008&&dist(p,c.p,c.q)<R+c.r-.0005)}
 function wrapPhysics(base){
  const wrap={...base,blocked:(p,y,H)=>blocked(p,y,H)||base.blocked(p,y,H),support:(p,y)=>Math.max(support(p,y),base.support(p,y))};
  for(const meth of ['move','airMove'])if(typeof base[meth]==='function')wrap[meth]=(st,dx,dz)=>{
   const p=[st.x,st.z],dst=[p[0]+dx,p[1]+dz];if(!on(p,1.5)&&!on(dst,1.5)&&Math.hypot(dx,dz)<1)return base[meth](st,dx,dz);
   const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.115));const step=(xx,zz)=>{let s={...st};base[meth](s,xx,zz);const pt=[s.x,s.z],supp=support(pt,s.y);if(blocked(pt,Math.max(s.y,supp),s.bodyHeight??1.72))return false;if(meth==='move'&&!s.air&&supp>s.y&&supp<=s.y+.07)s.y=supp;Object.assign(st,s);return true};
   for(let i=0;i<n;i++)if(!step(dx/n,dz/n)){if(dx)step(dx/n,0);if(dz)step(0,dz/n)}return st
  };return wrap
 }
 function inspect(){return {name:h.n,source:'运动场所_004.jpg；运动场所_018.mp4 00:14',openSky:true,wallCount:0,roofCount:0,realSiteQuantity:null,gameAssetCounts:Object.fromEntries(Object.keys(CAT).map(k=>[CAT[k][0],grps.filter(g=>g.userData.catalogAsset.key==='outdoor.exercise.'+CAT[k][0]).length])),artSize:[W,D],openStripWidth:W-MW,rods:solids.length,equipmentSeats:0,verticalTravel:false}}
 function dispose(){h.n=oldName;delete h.v9OutdoorOpenSky;scene?.remove(group);const geo=new Set(),mats=new Set();group.traverse(o=>{if(o.isMesh){geo.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m)}});for(const g of geo)g.dispose();for(const m of mats)m.dispose()}
 return {group,items:grps,catalog:EXERCISE_ASSETS,solids,on,rect,blocked,support,wrapPhysics,inspect,dispose};
}
