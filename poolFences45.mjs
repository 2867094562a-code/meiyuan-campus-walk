// Swimming deck. Survey references 游泳池_003 / _005, 运动场所_004 / _018.
// Use sport24 u,v for the fences and pool lights. The covered walk abuts
// X02's existing north fascia, so its columns stay on the building axes.
// Spans are game fits. The two pools share one open strip, without a gate.
const memo=new WeakMap();
export function poolFencePlan45(S){
 if(memo.has(S))return memo.get(S);
 const p=S.sport24,h=S.layout?.find(h=>h.id==='X02');
 const old=new Set(),retired=new Set();
 if(!p?.pools?.length||!h?.ring)return {old,retired,blocks:()=>false};
 const [cx,cz]=p.center,c=Math.cos(p.angle),s=Math.sin(p.angle);
 const toLocal=(x,z)=>[c*(x-cx)-s*(z-cz),s*(x-cx)+c*(z-cz)];
 const toWorld=(u,v)=>[cx+c*u+s*v,cz-s*u+c*v];
 const west=-88.35,east=-52.71,south=-23.64;
 const L=Math.min(...h.ring.map(([x])=>x)),N=Math.min(...h.ring.map(([,z])=>z));
 const J=Math.max(...h.ring.map(([,z])=>z));
 const outer=N-2.84,inner=N-.34,first=cx+(west+s*(inner-cz))/c;
 const north=toLocal(first,inner)[1],join=toLocal(L,J);
 const panels=[],piers=[],columns=[],lights=[],walls=[],posts=new Set();
 function block(x,z,w,d,b,t,world=false){walls.push({x,z,w:w/2,d:d/2,b,t,world})}
 function pier(x,z){
  const key=x.toFixed(3)+'/'+z.toFixed(3);
  if(posts.has(key))return;
  posts.add(key);piers.push([x,z]);
  block(x,z,.372,.372,-.1,2.05)
 }
 function fence(x,z,X,Z,count,capFirst=true,capLast=true){
  const vertical=x===X,L=Math.hypot(X-x,Z-z),w=vertical?.226:L,d=vertical?L:.226;
  if(capFirst)pier(x,z);
  for(let i=1;i<=count;i++){
   const u=x+(X-x)*i/count,v=z+(Z-z)*i/count;
   if(i<count||capLast)pier(u,v);
   panels.push([u-(X-x)/count/2,v-(Z-z)/count/2,L/count,vertical])
  }
  block((x+X)/2,(z+Z)/2,w,d,-.1,.235);
  block((x+X)/2,(z+Z)/2,vertical?.088:L,vertical?L:.088,.226,1.95)
 }
 // The two closely spaced piers occur at the shared transverse aisle in _004.
 fence(west,north,west,-52.981,10,false);
 fence(west,-52.981,west,-52.519,1);
 fence(west,-52.519,west,south,5);
 fence(west,south,east,south,6);
 fence(east,south,east,join[1]-.09,6);
 fence(east,join[1]-.09,join[0]+.04,join[1]-.09,1,true,false);
 for(let j=0;j<7;j++){
  const x=first+(L+.34-first)*j/7;
  for(const z of [outer,inner]){
   columns.push([x,z]);block(x,z,.403,.384,-.065,3.59,true)
  }
 }
 const lo=first-.42,hi=L-.195,roof=[(hi+lo)/2,outer+1.27,hi-lo,3.14];
 block(...roof,3.56,3.898,true);
 // Retire only the five legacy swimming lights and their exact prop records.
 // Basketball and tennis lamps and the scene data remain unchanged.
 const expected=[[-86,-105.6],[-86,-55.55],[-86,-25],[-54.1,-55.6],[-54.1,-25.2]];
 for(const a of p.poles||[]){
  if(!expected.some(([x,z])=>x===a[0]&&z===a[1]))continue;
  const [x,z]=toWorld(...a);
  const f=S.propBlocks?.find(q=>q.role==='sport24-lamp'&&Math.hypot(x-q.x,z-q.z)<.002);
  if(f)old.add(f);
  retired.add(a)
 }
 for(const x of [-87.87,-54.14])for(const z of [-96.3,-79.5,-63.64,-46.87,-29.71]){
  const side=x< -70?1:-1;
  lights.push([x,z,side]);
  block(x,z,.328,.328,-.12,.41);
  block(x,z,.171,.171,.41,10.13);
  block(x+side*.18,z,.58,1.96,10.13,10.49)
 }
 function blocks(q,y,H,r){
  const dx=q[0]-cx,dz=q[1]-cz;
  if(dx< -94||dx> -47||dz< -118||dz> -19)return false;
  const u=c*dx-s*dz,v=s*dx+c*dz;
  if(u<west-1.3||u> -48.5||v<north-3.7||v>south+.6)return false;
  const foot=y+(S.grade22?S.grade22.at(...q)-S.grade22.pads.W02:0);
  for(const a of walls){
   if(foot>=a.t||foot+H<=a.b)continue;
   const x=Math.abs((a.world?q[0]:u)-a.x)-a.w;
   if(x>=r)continue;
   const z=Math.abs((a.world?q[1]:v)-a.z)-a.d;
   if(z<r&&(x<=0||z<=0||x*x+z*z<r*r))return true
  }
  return false
 }
 const plan={old,retired,blocks,panels,piers,columns,lights,roof,toLocal,toWorld};
 memo.set(S,plan);return plan
}

export function addPoolFences45(T,group,S){
 const plan=poolFencePlan45(S);
 if(!plan.panels)return plan;
 const {panels,piers,columns,lights,roof,toLocal}=plan;
 const shape=new T.BoxGeometry(),stem=new T.CylinderGeometry(1,1,1,12);
 const O=new T.Object3D(),bars=[],poles=[],glass=[],drains=[];
 const put=(list,C,x,y,z,w,h,d,b=0,roll=0)=>{
  O.position.set(x,y,z);O.scale.set(w,h,d);O.rotation.set(0,b,roll,'YXZ');O.updateMatrix();
  list.push([O.matrix.clone(),new T.Color(C)])
 };
 const b=(...a)=>put(bars,...a);
 const iron=0x46454c,trim=0x5e5d67,stone=0xc6c7c4,cap=0xe0e2df;
 for(const [x,z]of piers){
  b(stone,x,.102,z,.37,.344,.37);
  b(cap,x,1.131,z,.312,1.794,.312);
  b(0xa1a3a3,x,1.998,z,.328,.022,.328);b(cap,x,2.029,z,.347,.04,.347)
 }
 for(const [x,z,L,vertical]of panels){
  const part=(color,t,y,w,h,d)=>b(color,x+(vertical?0:t),y,z+(vertical?t:0),vertical?d:w,h,vertical?w:d);
  part(stone,0,.074,L,.292,.213);part(cap,0,.214,L,.042,.226);
  const length=L-.296;
  if(length<.2)continue;
  for(const y of [.317,.435,1.675,1.792])part(iron,0,y,length,.042,.072);
  for(const t of [-1,1])for(const y of [.317,1.792])part(trim,(length/2-.039)*t,y,.078,.094,.089);
  const count=Math.round(length/.113);
  for(let k=0;k<count;k++){
   const t=length*((k+.5)/count-.5);
   part(iron,t,1.068,.028,1.642,.029);
   part(trim,t,1.913,.045,.065,.048)
  }
 }
 // The extension joins the unmodified X02 porch. Keep both sides open below it.
 const arch=(C,x,y,z,w,h,d)=>{
  const [u,v]=toLocal(x,z);
  b(C,u,y,v,w,h,d,-S.sport24.angle)
 };
 for(const [x,z]of columns){
  arch(0x9f462f,x,1.843,z,.376,3.47,.36);arch(0x877d78,x,.058,z,.402,.151,.383);
  arch(0xc06340,x-.137,1.84,z+.184,.052,3.41,.012);
  arch(0x793e30,x,3.478,z,.391,.134,.373)
 }
 const [mx,mz,W,D]=roof;
 arch(0x8f908f,mx,3.715,mz,W,.274,D);
 arch(0xd9dad5,mx,3.57,mz,W,.026,D);
 for(const side of [-1,1]){
  arch(0xe7e9e4,mx,3.737,mz+side*(D/2+.022),W,.297,.057);
  arch(0xb5b5b1,mx,3.875,mz+side*(D/2-.054),W,.041,.131)
 }
 arch(cap,mx-W/2,3.737,mz,.046,.297,D+.1);
 for(const [x,z,side]of lights){
  b(0x777f83,x,.137,z,.324,.492,.324);
  put(poles,0xc8ccca,x,5.258,z,.084,9.897,.084);
  put(poles,0xa0a5a4,x,.388,z,.136,.041,.136);
  b(0xc6cecf,x,10.231,z,.106,.094,1.91);
  for(let i=-1.5;i<2;i++){
   const v=z+i*.504;
   b(0x969da2,x+side*.129,10.26,v,.246,.065,.068);
   b(0xc3c9c9,x+side*.262,10.307,v,.356,.138,.431,0,.293*side);
   b(0x78838a,x+side*.286,10.238,v,.324,.051,.407,0,.293*side);
   put(glass,0xf4f1da,x+side*.295,10.209,v,.298,.018,.389,0,.293*side)
  }
 }
 // A shallow slotted grille runs outside each row of blocks. The long-side
 // strips cover the existing channel; all tops are below the white coping.
 for(const [x,z,w,h]of S.sport24.pools)for(const side of [-1,1]){
  put(drains,0xe5e4da,x,.038,z+side*(h/2+1.033),w+1.106,.032,.246);
  put(drains,0xdadbd4,x+side*(w/2+.45),.042,z,h+1.81,.03,.189,Math.PI/2)
 }
 function draw(name,list,geo,mat,shadow=true){
  const mesh=new T.InstancedMesh(geo,mat,list.length);
  list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
  mesh.name='泳池 / '+name;mesh.receiveShadow=true;mesh.castShadow=shadow;
  mesh.computeBoundingSphere();group.add(mesh)
 }
 const mat=new T.MeshStandardMaterial({roughness:.65,metalness:.094});
 const glow=new T.MeshStandardMaterial({roughness:.36,emissive:0xfff2cf,emissiveIntensity:.023});
 glow.userData.lighting='street';
 const slot=new T.MeshStandardMaterial({roughness:.64});
 slot.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 strip45;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   strip45=vec2(uv.x*length(instanceMatrix[0].xyz)*37.,uv.y);
  `);
  shader.fragmentShader='varying vec2 strip45;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float span45=max(fwidth(strip45.x),.002);
   float cut45=abs(fract(strip45.x)-.5);
   float gap45=1.-smoothstep(.16-.5*span45,.16+.5*span45,cut45);
   float rim45=abs(strip45.y-.5);
   gap45*=smoothstep(.028,.051,rim45)*(1.-smoothstep(.399,.431,rim45));
   diffuseColor.rgb*=1.-.73*mix(gap45,.247,smoothstep(.36,1.25,span45));
  `)
 };
 slot.customProgramCacheKey=()=>'pool-slots45';
 draw('白墩密栏、北廊与四联灯架',bars,shape,mat);
 draw('四联灯杆',poles,stem,mat);
 draw('灯面',glass,shape,glow,false);
 draw('线性排水篦',drains,shape,slot,false);
 group.userData.poolFence45={piers:piers.length,panels:panels.length,columns:columns.length,
  lights:lights.length,heads:glass.length,channels:drains.length,estimated:true};
 return plan
}
