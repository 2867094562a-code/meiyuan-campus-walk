// V5 public educational interpretation layer. Positions remain in metres/world XZ.
export const evidenceVersion="edu5.0";
const cmp=(a,b)=>a.id.localeCompare(b.id);
export function createEducation({THREE:T,scene,data:S,renderer,materials={},showcase=null,textures=true,preserveExistingLandmarkExterior=false}){
 const target=S.layout.filter(h=>/^A\d\d$/.test(h.id)).sort(cmp),group=new T.Group();group.name="V5 · 教学与文化";scene.add(group);
 const geo=new T.BoxGeometry(1,1,1),d=new T.Object3D(),bucket=new Map(),extents=[],mats={},owned=[],tex=[],inv=[],seats=[],texReady=[];
 const cfg={wall:[0xf2f0e5,'02_warm_white_concrete'],terra:[0xc27454,'01_terracotta_wall'],ash:[0x9baeb1],glass:[0x486f7a],wood:[0xa27748,'07_warm_timber'],paint:[0xe4e6dd,'15_interior_paint'],ink:[0x294b50],blue:[0x46748f],red:[0xc74e32],tile:[0xb9b3a1,'08_gray_floor_tile'],brick:[0xa86149,'14_liyuan_brick'],roof:[0x5f6464,'17_gray_roof_tile'],pages:[0xd9d3bb]};
 for(const [k,[c,slug]] of Object.entries(cfg)){if(materials[slug||k]){mats[k]=materials[slug||k];continue}
  const m=new T.MeshStandardMaterial({color:c,roughness:k==='glass'?.22:.84,metalness:k==='ash'?.35:k==='glass'?.13:0});mats[k]=m;owned.push(m);
  if(textures&&slug){const loader=new T.TextureLoader(),u=new URL('./tex/'+slug+'/',import.meta.url);m.color.setHex(0xffffff);
   for(const [prop,name] of [['map','color.webp'],['normalMap','normal.webp'],['roughnessMap','rough.webp']]){const p=new Promise(resolve=>{const t=loader.load(new URL(name,u).href,()=>{m.needsUpdate=true;resolve(true)},undefined,()=>{if(prop==='map')m.color.setHex(c);m[prop]=null;m.needsUpdate=true;resolve(false)});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(4,renderer?.capabilities?.getMaxAnisotropy?.()||1);if(prop==='map')t.colorSpace=T.SRGBColorSpace;m[prop]=t;tex.push(t)});texReady.push(p)}m.normalScale.set(.27,.27);}
 }
 function box(id,k,x,y,z,w,h,dep,ang=0){if([w,h,dep].some(n=>n<=.002)||![x,y,z,w,h,dep,ang].every(Number.isFinite))throw Error('bad component '+id);const a=bucket.get(k)||[];bucket.set(k,a);d.position.set(x,y,z);d.scale.set(w,h,dep);d.rotation.set(0,ang,0);d.updateMatrix();a.push(d.matrix.clone());extents.push({id,x,y,z,w,h,dep,ang})}
 const materialSlots=Object.keys(cfg);
 function edges(h){let area=0;h.ring.forEach(([x,z],i)=>{let b=h.ring[(i+1)%h.ring.length];area+=x*b[1]-b[0]*z});return h.ring.map((a,i)=>{let b=h.ring[(i+1)%h.ring.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),nx=Math.sign(area)*dz/L,nz=-Math.sign(area)*dx/L;
 return {i,L,at:(s,off)=>[a[0]+dx/L*s+nx*off,a[1]+dz/L*s+nz*off],ang:-Math.atan2(dz,dx),dc:(h.door.p[0]-a[0])*dx/L+(h.door.p[1]-a[1])*dz/L}})}
 function put(h,e,k,s,y,off,w,height,depth){if(w<.05||height<.01)return;
 if(e.i===h.door.edge&&y-height/2<2.8&&Math.abs(s-e.dc)<w/2+h.door.w/2+.4)return;
 const [x,z]=e.at(s,off);box(h.id,k,x,y,z,w,height,depth,e.ang)}
 for(const h of target){const ee=edges(h),isA=h.id[0]==='A',lib=h.id==='L01',aud=h.id==='L02',n=+h.id.slice(1),rank=ee.slice().sort((a,b)=>b.L-a.L),publicWall=rank.find(e=>e.i!==h.door.edge)||rank[0], before=extents.length;
 for(const e of ee){if(e.L<4)continue;const lim=e.L-.9,bays=Math.max(1,Math.floor(lim/(isA?4.85:lib?3.7:4.1))),step=lim/bays;
 if(isA&&!h.v7SampleExterior){const end=e.L<22&&e.i!==h.door.edge;
   if(end){put(h,e,'terra',e.L*.5,h.height*.5,.116,e.L-.6,h.height-.16,.025);for(let j=0;j<2;j++)put(h,e,'paint',e.L*(.26+.44*j),h.height*.55,.14,.17,h.height*.71,.05);continue}
   for(let level=0;level<h.levels;level++){let y=3.6*level;put(h,e,'wall',e.L*.5,y+2.94,.15,lim,.16,.12);
    for(let j=0;j<bays;j++){const u=.45+step*(j+.5);put(h,e,'glass',u,y+1.83,.112,step-.33,1.5,.024);put(h,e,'ash',u,y+1.83,.148,.065,1.55,.055);put(h,e,'ash',u,y+2.09,.145,step-.38,.046,.04);
     if(j%2===0)put(h,e,n%3===0?'terra':'wall',u-step/2+.07,y+1.95,.155,.14,2.16,.10);}
   }
  }else if(lib&&!preserveExistingLandmarkExterior){for(let j=0;j<bays;j++){const u=.45+step*(j+.5);/* pattern of external silver fin sides */put(h,e,'ash',u,(h.height+4.1)*.5,.17,.105,h.height-4.1,.19)}
  }else if(aud&&!preserveExistingLandmarkExterior){for(let j=0;j<bays;j++){const u=.45+step*(j+.5);put(h,e,'ash',u,h.height*.55,.16,.094,h.height*.76,.105)}
  }
 }
 const e=publicWall,s=e.L*.5, ww=Math.min(e.L*.58,isA?6.5:9);
 if(isA&&!h.v7SampleExterior){
   put(h,e,'ink',s,1.9,-.13,ww,1.83,.047); put(h,e,'glass',s,1.92,-.16,ww*.68,1.56,.022);
   put(h,e,'ash',s,1.04,-.17,ww,.074,.06);
   put(h,e,n%2?'red':'blue',s+ww*.41,1.92,-.17,ww*.12,1.5,.018);
 }else if(lib&&!h.v7SampleExterior){
   // Wall-bound intarsia band and canopy ribs, inspired by the public multilevel atrium.
   for(let l=0;l<h.levels;l++)for(const re of ee)if(re.L>9){put(h,re,'wood',re.L*.5,l*3.6+2.96,-.129,re.L-.7,.27,.045);put(h,re,'ash',re.L*.5,l*3.6+3.17,-.128,re.L-.7,.08,.042)}
 }else if(aud&&!h.v7SampleExterior){
   put(h,e,'wood',s,4.4,-.135,ww*1.45,6.5,.04);put(h,e,'paint',s,4.9,-.165,ww,4.2,.028);
   for(let j=0;j<11;j++)put(h,e,'wood',s-ww*.60+j*ww*.12,8.25,-.14,.14,2.7,.058);
 }
 // Existing furniture hulls are already in navigation; keep details inside them.
 for(const [fi,f] of (h.furn||[]).entries()){if(f.y!==0)continue;
   if(lib&&f.type==='shelf'){for(let li=0;li<2;li++)for(let j=0;j<5;j++){const k=['terra','ink','pages','blue','wood'][(j+fi+li)%5];box(h.id,k,f.x-f.w*.38+j*f.w*.17,f.y+.28+li*.55,f.z,f.w*.15,.36+(j%2)*.055,f.d*.76)}}
   else if(isA&&!h.v7SampleExterior){box(h.id,n%2?'blue':'terra',f.x,f.y+f.H-.11,f.z,.44,.047,Math.min(.41,f.d*.77))}
 }
 if(aud){
  // Freestanding demonstration seating: each small bank has its own collision,
  // a central aisle, side aisles, no alteration of the approved door.
  const pp=h.c, dx=e.at(1,0)[0]-e.at(0,0)[0],dz=e.at(1,0)[1]-e.at(0,0)[1],sx=-dz,sz=dx;
  const inside=(x,z)=>{let res=false;for(let i=0,j=h.ring.length-1;i<h.ring.length;j=i++){let a=h.ring[i],b=h.ring[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])res=!res}return res};
  for(let row=0;row<5;row++)for(const side of [-1,1])for(let j=0;j<4;j++){
   let u=side*(2.0+j*1.05),v=(row-2)*1.7,x=pp[0]+u*dx+v*sx,z=pp[1]+u*dz+v*sz;
   if(!inside(x,z)||Math.hypot(x-h.door.p[0],z-h.door.p[1])<8||(h.furn||[]).some(f=>Math.abs(f.x-x)<f.w/2+1&&Math.abs(f.z-z)<f.d/2+1))continue;
   box(h.id,'wood',x,.22,z,.66,.4,.53,e.ang);box(h.id,'blue',x,.46,z,.76,.12,.59,e.ang);box(h.id,'blue',x+sx*.25,.68,z+sz*.25,.73,.36,.10,e.ang);
   const f={x,z,y:0,H:.86,w:.85,d:.85,kind:'V5示意座椅'};seats.push(f);
  }
 }
 inv.push({id:h.id,parts:extents.length-before,levels:h.levels,position:h.id[0]==='A'?'组团级，不指定系部':'总图功能',interior:'D：公共参观示意'});
 }
 // Liyuan is a photographed structure without matched satellite ID; standalone only.
 if(showcase){const [cx,cz]=showcase;const put=(k,x,y,z,w,h,dep,a=0)=>box('LI-PROTO',k,cx+x,y,cz+z,w,h,dep,a);
 for(const z of [-3.2,3.2]){for(const x of [-4.5,-1.5,1.5,4.5])put('brick',x,1.5,z,.23,3,.23);put('wood',0,2.86,z,9.5,.25,.24);}
 for(const x of [-4.4,4.4]){put('paint',x,1.3,0,.18,2.6,5.7);for(const z of [-1.6,0,1.6])put('wood',x+(x>0?-.13:.13),1.5,z,.10,1.18,1.24);}
 for(let j=-10;j<=10;j++){const z=j*.36;put('roof',0,3.15+(10-Math.abs(j))*.085,z,10.0,.13,.39);}
 }
 if(seats.length){S.propBlocks??=[];S.propBlocks.push(...seats)}
 for(const [k,rows] of bucket){const m=new T.InstancedMesh(geo,mats[k],rows.length);m.name='edu/'+k;rows.forEach((mat,i)=>m.setMatrixAt(i,mat));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();group.add(m)}
 return {group,inventory:inv,extents,colliders:seats,materialSlots,ready:Promise.all(texReady),update(){},dispose(){if(S.propBlocks&&seats.length)S.propBlocks=S.propBlocks.filter(x=>!seats.includes(x));scene.remove(group);for(const m of group.children)m.dispose?.();geo.dispose();owned.forEach(m=>m.dispose());tex.forEach(t=>t.dispose())}};
}
export default createEducation;