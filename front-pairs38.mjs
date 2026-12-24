// V38 | game scenery. Static paired wayfinding sculptures, not an operating model.
import {set38,occlusion38} from './data/threshold38.mjs';
export function aisles38(S){
 return (S.front23?.art||[]).map((a,i)=>{
   const dir=i?-1:1, z=a.pairZ, centers=set38.centers.map(u=>a.pairX+dir*u);
   return {dir,z,centers,axis:[(centers[0]+centers[1])*.5,(centers[1]+centers[2])*.5],local:u=>a.pairX+dir*u}
 })
}
export function blocks38(S){
 const list=aisles38(S);
 return ([x,z],y,h,r)=>{
   if(y>1.115||y+h<=0)return false;
   for(const {centers,z:Z}of list)if(Math.abs(Z-z)<set38.hd+r&&centers.some(u=>Math.abs(u-x)<r+set38.hw))return true;
   return false
 }
}
export function pair38(T,scene,S){
 const placements=aisles38(S);if(!placements.length)return;
 const root=new T.Group();root.name='Main / two pairs · virtual public art';scene.add(root);
 const H=S.grade22.at,draws=new Map(),tmp=new T.Object3D(),unit=new T.BoxGeometry();
 const base=new T.MeshStandardMaterial({color:0xffffff,roughness:.43,metalness:.32});
 const view=new T.MeshStandardMaterial({color:0xa3cbd3,transparent:true,opacity:.71,roughness:.26,metalness:.12,depthWrite:false});
 const lip=new T.Shape(),lw=.182,ld=.77,cv=.073;
 lip.moveTo(-lw+cv,-ld);lip.lineTo(lw-cv,-ld);lip.lineTo(lw,-ld+cv);lip.lineTo(lw,ld-cv);lip.lineTo(lw-cv,ld);lip.lineTo(-lw+cv,ld);lip.lineTo(-lw,ld-cv);lip.lineTo(-lw,-ld+cv);lip.closePath();
 const casing=new T.ExtrudeGeometry(lip,{depth:1,bevelEnabled:false});casing.rotateX(-Math.PI/2);casing.translate(0,-.5,0);
 function add(geo,m,c,x,y,z,w,h,d) {
  const id=geo.id*20000+m.id;
  if(!draws.has(id))draws.set(id,{geo,m,a:[]});
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.updateMatrix();
  draws.get(id).a.push([tmp.matrix.clone(),new T.Color(c)])
 }
 function attach(o,name){o.name=name;o.userData.absolute22=true;o.receiveShadow=true;root.add(o)}
 const labels=[],uv=[];
 for(const [i,{dir,z,centers,local,axis}] of placements.entries()){
  const L=i?'right':'left';
  centers.forEach((x,j)=>{
   const b=H(x,z),clip=(c,Y,w,h,d,dx=0,dz=0)=>add(unit,base,c,x+dx,b+Y,z+dz,w,h,d);
   const accent=j===0?0x3a768f:j===2?0x3e876b:0x455c65;
   clip(0x384146,.086,.401,.207,1.561);
   clip(0x657278,.201,.381,.043,1.522);
   const body=(h,y,scale,c)=>add(casing,base,c,x,b+y,z,scale,h,scale);
   body(.734,.583,1,0xb4bfc1);body(.113,1.0065,1.026,0x273945);body(.035,1.08,1.059,0xb8c9ce);body(.016,1.105,1.007,0x34464c);
   for(const f of [-1,1]){
    clip(0x76858b,.525,.204,.575,.019,0,f*.777);
    clip(0xe1e6e4,.529,.18,.558,.017,0,f*.792);
    clip(accent,.887,.213,.103,.029,0,f*.778);
    clip(0xe8f3ed,1.004,.181,.02,.019,0,f*.796);
    clip(0x758083,.572,.022,.644,1.214,f*.187);
    add(unit,view,0xb8d5d8,x+f*.206,b+.724,z-.162,.035,.693,.741);
    clip(0xdce6e5,1.081,.04,.039,.78,f*.206,-.162);
    for(const t of [-1,1])clip(0x72848b,.722,.041,.693,.03,f*.206,-.162+t*.361)
   }
   if(j===1)return;
   const walk=j===0;
   labels.push({side:L,kind:walk?'pedestrian':'eBike',overheadSign:false});
  });
  const {nx,nz,origin,step}=set38,ps=[],col=[],ids=[];
  for(let iz=0;iz<nz;iz++)for(let ix=0;ix<nx;ix++){
    const x=local(origin[0]+ix*step),Z=z+origin[1]+iz*step,p=iz*nx+ix;
    ps.push(x,H(x,Z)+.056,Z);
    col.push(.022,.028,.032,occlusion38[p]/255);
    if(ix&&iz)ids.push(p-nx-1,p-1,p,p-nx-1,p,p-nx)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(ids);
  const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,vertexColors:true,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  m.renderOrder=-2;attach(m,'Main / '+L+' · baked contact');uv.push(g.attributes.color.count)
 }
 for(const {geo,m,a} of draws.values()){
  const o=new T.InstancedMesh(geo,m,a.length);a.forEach(([M,C],i)=>{o.setMatrixAt(i,M);o.setColorAt(i,C)});o.computeBoundingSphere();attach(o,'Main / joined casework')
 }
 root.userData.main38={labels,contacts:uv,groups:root.children.length,parts:[...draws.values()].reduce((s,t)=>s+t.a.length,0)};
 return root
}
