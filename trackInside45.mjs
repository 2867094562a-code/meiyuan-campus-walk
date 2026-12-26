// Wind/rain track under the SOUTH arc. V4 30–42 s joins V3 0–20 s at the west stair.
// Local x east, z south, y relative to the upper field. All dimensions are game estimates.
// Rendered landing and rails fit [27.80,33.40] x [55.50,56.98], h <= 1.96 from floor.
export function inside45(T,inside,shape){
 const root=new T.Group(),floor=-4.68,ceil=4.34;
 root.name='南弧下层 / 北墙与灰坪构件';root.userData.absolute22=true;
 const batches=new Map(),cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,10);
 const head=new T.CylinderGeometry(1.17,.51,1,4);head.rotateY(Math.PI/4);
 const material=(roughness,metalness,extra={})=>new T.MeshStandardMaterial({roughness,metalness,...extra});
 const paint=material(.86,.015),metal=material(.41,.44),lens=material(.39,.12,{emissive:0xfff6df,emissiveIntensity:.53});
 paint.emissive.setRGB(.047,.046,.042);
 const W=0xf0efe9,ash=0xa3ada9,iron=0x94a0a6,red=0xaf3033,clamp=0x763436;
 const o=new T.Object3D(),up=new T.Vector3(0,1,0),delta=new T.Vector3(),color=new T.Color();
 function add(g,m,c,x,y,z,w,h,d,axis){
  const k=g.id+'/'+m.id;
  if(!batches.has(k))batches.set(k,{g,m,items:[]});
  o.position.set(x,floor+y,z);o.scale.set(w,h,d);
  if(axis)o.quaternion.setFromUnitVectors(up,axis);else o.quaternion.identity();
  o.updateMatrix();batches.get(k).items.push([o.matrix.clone(),color.set(c).clone()])
 }
 const box=(c,x,y,z,w,h,d,m=paint)=>add(cube,m,c,x,y,z,w,h,d);
 function rod(c,a,b,r,m=metal){
  delta.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
  const length=delta.length();if(length<.0001)return;
  add(tube,m,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,length,r,delta.normalize())
 }
 // A real return at each opening. The leaves stay closed. No invented rooms beyond the wall.
 const gaps=[];
 function door(x,y,w,h){
  gaps.push([x-w/2,x+w/2,y,y+h]);
  const post=0x818c91;
  for(const s of [-1,1]){
   box(post,x+s*(w/2-.031),y+h/2,55.452,.062,h,.141,metal);
   box(s<0?0xc8ced0:0xc1c9cc,x+s*(w-.12)/4,y+h/2-.019,55.392,w/2-.068,h-.068,.068);
   for(const f of [.16,.85])box(iron,x+s*(w/2-.058),y+h*f,55.456,.021,.123,.037,metal)
  }
  box(post,x,y+h-.024,55.463,w,.048,.103,metal);
  box(0x465054,x,y+h*.48,55.445,.024,.177,.049,metal);
  box(0x4f5657,x-.059,y+h*.49,55.482,.137,.021,.038,metal);
  box(0x657074,x+.18,y+h-.093,55.464,.226,.042,.051,metal)
 }
 function windowBay(x,w){
  const y=.87,h=1.14;
  gaps.push([x-w/2,x+w/2,y,y+h]);
  for(const s of [-1,1]){
   box(0x39484e,x+s*(w-.06)/2,y+h/2,55.434,.064,h,.155,metal);
   box(0x46555c,x,y+h/2+s*(h-.06)/2,55.434,w-.12,.061,.155,metal);
   // Opaque recess backing, translucent daylight glazing added as a separate batch.
   box(s<0?0x4d6058:0x718579,x+s*w/4,y+h/2,55.265,w/2,h,.038);
   box(0x96b8c2,x+s*w/4,y+h/2,55.394,w/2-.057,h-.083,.013,glass)
  }
  box(0x465157,x,y+h/2,55.43,.049,h-.09,.104,metal);
  box(0xbfc5c1,x,y-.019,55.492,w+.054,.053,.18)
 }
 const glass=material(.21,.09,{transparent:true,opacity:.48,depthWrite:false});
 glass.userData.v9ClearGlass=true;
 windowBay(-17.9,2.06);door(-13.55,0,1.54,2.19);door(-10.64,0,1.54,2.19);
 windowBay(-5.58,2.26);windowBay(8.41,2.20);door(18.52,0,1.7,2.19);door(29.41,.96,1.94,2.05);
 function wall(l,r,lo,hi){
  if(hi<=lo||r<=l)return;
  box(W,(l+r)/2,(hi+lo)/2,55.35,r-l,hi-lo,.3);
  if(lo===0)box(ash,(l+r)/2,.064,55.507,r-l,.128,.025)
 }
 let last=-49;
 for(const [l,r,lo,hi] of gaps){
  wall(last,l,0,ceil);wall(l,r,0,lo);wall(l,r,hi,ceil);last=r
 }
 wall(last,49,0,ceil);
 // End cabinet, exposed riser and the recessed panel above the landing door.
 for(const x of [-29.9,26.63]){
  rod(red,[x,1.32,55.545],[x,4.01,55.545],.035,paint);
  for(let j=0;j<2;j++){
   box(red,x,.423+j*.724,55.531,.636,.719,.067);
   box(0xd0d4d2,x,.423+j*.724,55.57,.586,.667,.014);
   box(0x7c8886,x+.234,.423+j*.724,55.581,.026,.091,.015,metal)
  }
 }
 box(0xd1d3cd,29.4,3.80,55.508,2.40,.89,.02);
 box(0x8e9596,28.04,1.64,55.541,.266,.594,.093,metal);
 box(0xad4440,28.09,1.85,55.59,.037,.037,.006);
 // V3 13–16 s. The east half has one six-step landing and a stainless return.
 const x0=27.80,x1=31.48,x2=33.40,z=56.92,height=.96;
 box(W,(x0+x1)/2,.48,56.24,x1-x0,.96,1.48);
 for(let i=0;i<6;i++){
  const h=(6-i)*.16,x=x1+(i+.5)*.32;
  box(W,x,h/2,56.24,.32,h,1.48);
  box(0xb2b6b2,x,h-.016,56.216,.319,.035,1.43);
  box(0x858d8d,x+.117,h+.004,56.21,.021,.004,1.39)
 }
 function guard(a,b,count){
  const along=t=>a.map((v,k)=>v+(b[k]-v)*t),lift=(p,h)=>[p[0],p[1]+h,p[2]];
  for(let i=0;i<=count;i++){
   const t=i/count,p=along(t),main=i%8===0||i===count;
   const foot=b[1]===a[1]?height-.01:Math.min(height,(6-Math.min(5,Math.floor(t*6)))*.16)-.009;
   rod(iron,[p[0],foot,p[2]],lift(p,.928),main?.024:.011)
  }
  for(const h of [.109,.932])rod(iron,lift(a,h),lift(b,h),h>.8?.029:.015)
 }
 guard([27.854,height,55.53],[27.854,height,z],10);
 guard([27.854,height,z],[x1,height,z],24);
 guard([x1,height,z],[x2-.059,0,z],12);
 // Dual plate and tapered square column capital. Use only the physics provider's centres.
 const rows=new Map();
 for(const [u,v] of shape.pillars){
  box(W,u,1.85,v,.72,3.70,.72);
  box(ash,u,.082,v,.726,.164,.726);
  add(head,paint,0xe9e8e2,u,3.939,v,1,.556,1);
  box(W,u,4.269,v,1.874,.142,1.874);
  if(!rows.has(v))rows.set(v,[]);rows.get(v).push(u)
 }
 // White ceiling tubes, cable trays and pipe hangers follow the column grid.
 function light(u,v){
  box(0xaeb5b2,u,4.267,v,1.21,.121,.136,metal);
  box(0xecece1,u,4.182,v,1.146,.052,.101,lens)
 }
 const allRows=[...rows].sort((a,b)=>a[0]-b[0]);
 const spanAt=v=>Math.min(48.72,Math.sqrt(Math.max(0,51.4**2-(v-42.195)**2))-.66);
 for(const v of [59.05,67.57,76.07,84.57]){
  const half=v>65?Math.min(35.8,spanAt(v+1)):48.98;
  if(!allRows.some(([p])=>p>v-1))continue;
  const y=3.713;
  rod(red,[-half,y,v],[half,y,v],.071,paint);
  for(let i=-Math.floor((half-.22)/4.25);i<=Math.floor((half-.22)/4.25);i++){
   const x=i*4.25;
   box(iron,x,(ceil+y)/2,v,.022,ceil-y,.026,metal);
   rod(clamp,[x-.041,y,v],[x+.041,y,v],.087,paint);
   if(i%2===0)light(x+.12,v+1.25)
  }
  box(0x6a7477,0,3.91,v-.873,half*2,.093,.211,metal);
  box(iron,0,3.966,v-.956,half*2,.041,.024,metal);
  for(let i=-Math.floor(half/8.5);i<=Math.floor(half/8.5);i++)for(const s of [-1,1])
   box(iron,i*8.5,4.11,v-.873+s*.096,.016,.457,.016,metal)
 }
 for(let i=-11;i<=11;i++){
  const u=i*4.25+.78;
  const end=Math.min(Math.abs(u)>36.55?65:89.4,42.195+Math.sqrt(Math.max(0,51.2**2-u*u))-1.3,89.4);
  if(end<56.1)continue;
  const y=3.798,lo=55.50;
  rod(0x983838,[u,y,lo],[u,y,end],.023,paint);
  for(let v=57.42;v<end-.08;v+=4.25){
   box(0x735453,u,4.07,v,.017,.54,.017);
   rod(0x8c4240,[u,y-.076,v],[u,y,v],.028,paint)
  }
 }
 const names=new Map([[paint,'白墙、方柱与管线'],[metal,'栏杆和金属构件'],[lens,'灯管'],[glass,'透光内窗']]);
 for(const {g,m,items} of batches.values()){
  const obj=new T.InstancedMesh(g,m,items.length);
  obj.name='南弧 / '+(g===head?'柱帽':names.get(m));
  obj.userData.absolute22=true;obj.userData.artReturn=true;
  obj.receiveShadow=m!==glass&&m!==lens;
  obj.castShadow=m===paint&&g===cube;
  if(m===glass)obj.userData.v9Glazing={role:'pane',kind:'internal'};
  items.forEach(([matrix,c],i)=>{obj.setMatrixAt(i,matrix);obj.setColorAt(i,c)});
  obj.instanceMatrix.needsUpdate=true;obj.instanceColor.needsUpdate=true;
  obj.computeBoundingSphere();root.add(obj)
 }
 // Atlas of original text and a simplified runner mark. No photograph is used.
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=2048;c.height=512;
  const ctx=c.getContext('2d');
  if(ctx){
   const pos=[],uv=[];
   function panel(x,h,w,H,left,top,W,R){
    const p=[[x-w/2,h-H/2],[x+w/2,h-H/2],[x+w/2,h+H/2],[x-w/2,h+H/2]];
    for(const i of [0,1,2,0,2,3]){
     pos.push(p[i][0],floor+p[i][1],55.521);
     uv.push((left+((i===1||i===2)?W:0))/2048,1-(top+(i<=1?R:0))/512)
    }
   }
   ctx.fillStyle='#214679';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.font='bold 101px "Microsoft YaHei",sans-serif';
   const phrases=['享受乐趣','增强体质','健全人格','锤炼意志','风雨兼程','踔厉奋进'];
   phrases.forEach((s,i)=>{
    const l=i%4*512,t=i<4?0:144;
    if(i===4)ctx.font='bold 98px KaiTi,serif';
    ctx.fillText(s,l+256,t+74,486);
    panel([-18.86,-6.14,6.55,18.83,35.73,41.89][i],i<4?3.02:2.52,i<4?6.11:5.06,1.244,l,t,512,144)
   });
   const A=1248;ctx.save();ctx.translate(A,144);ctx.lineCap='round';ctx.lineJoin='round';
   ctx.fillStyle='#384c7a';ctx.beginPath();ctx.arc(132,39,14,0,2*Math.PI);ctx.fill();
   for(const [path,col,r] of [
    [[[75,145],[116,71]],'#374574',28],[[[121,84],[164,101],[184,69]],'#983d4a',14],
    [[[109,83],[74,66],[48,104]],'#824b60',15],[[[82,143],[136,140],[156,194]],'#2a4b74',18],
    [[[75,141],[33,186],[10,169]],'#64547c',17]]){
    ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.strokeStyle=col;ctx.lineWidth=r;ctx.stroke()
   }
   ctx.restore();panel(46.39,2.37,1.67,1.965,A-8,144,211,240);
   const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
   const obj=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,alphaTest:.33,roughness:.56}));
   obj.name='南弧 / 北墙蓝字与跑步标识';obj.userData.absolute22=true;obj.userData.artReturn=true;
   obj.material.addEventListener('dispose',()=>tex.dispose());root.add(obj)
  }
 }
 inside.add(root);
 return root
}
