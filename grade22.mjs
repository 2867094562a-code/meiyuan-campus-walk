import {addWestSlope45,westGrade45} from './westSlope45.mjs';
import {installLotCars45,drawLotCars45} from './lotCars45.mjs';
import {drawEastPlinth45} from './eastPlinth45.mjs';
import {installTwinCourt45,drawTwinCourt45} from './twinCourt45.mjs';
import {installParking45,drawParking45} from './parkingLots45.mjs';
import {installRoads45} from './roadUpdate45.mjs';
import {libraryDatum45,upper45} from './libraryBase45.mjs';
import {liyuanDatum45} from './liyuanTerrace45.mjs';
// Y is expressed in metres above the local datum for room logic. One triangular surface
// supplies the absolute world level to collision, terrain, camera, reflections and light pools.
import {installDiskRoad45,drawDiskRoad45} from './diskRoad45.mjs';
import {installLibraryGrounds45} from './libraryGround45.mjs';
import {installPlum45,drawPlum45} from './plumCourt45.mjs';
import {installLakeHall45,drawLakeHall45} from './lakeHall45.mjs';
// Aerial 0119 and 学生社区_002 show a stone-lined watercourse here.
// Retire only its old estimated terrace. The former aqueduct blocks
// still identify the collision adapter and must keep their original IDs.
function clearEastReach54(S){
 const group=S.terrain22;
 if(!group?.bands?.some(t=>t.area==='3'))return;
 const keep=t=>t.area!=='3',beds=group.gardens.filter(g=>!keep(g));
 S.propBlocks=S.propBlocks.filter(p=>p.role!=='plantedRiser'||!beds.some(({bb:[x,z,u,v]})=>
  Math.abs(p.x-(x+u)/2)<.001&&Math.abs(p.z-(z+v)/2)<.001));
 const areas={...group.areas};delete areas['3'];
 S.terrain22={...group,areas,bands:group.bands.filter(keep),rails:group.rails.filter(keep),gardens:group.gardens.filter(keep)}
}
export function bindGrade(S,raw,meta){
 // Legacy scene.json is shared with the two protected gates. Resolve the
 // planning placeholder before building navigation, facades or interior cells.
 const planned=S.layout.find(h=>h.id==='W04');
 if(planned){
  const {id,ring,bb,c}=planned;
  S.westPlot45={id,n:'看台后坡地',kind:'plot',ring,bb,c};
  S.layout=S.layout.filter(h=>h!==planned)
 }
 clearEastReach54(S);
 installRoads45(S);
 // The user identified the residential cluster behind the parcel station. Avoid inventing house numbers.
 for(const h of S.layout||[])if(/^D(19|20|21)$/.test(h.id))h.n='楷苑教师宿舍 · '+h.id;
 const head=new Uint32Array(raw,0,2),num=head[0],nf=head[1];
 if(num!==meta.nodes||nf!==meta.faces||8+12*num+6*nf!==raw.byteLength)throw Error('标高索引不一致');
 const p=new Float32Array(raw,8,num*3),i=new Uint16Array(raw,8+num*12,3*nf);
 const grid=new Map(),coeff=new Float64Array(8*nf),plane=new Float64Array(3*nf),cell=(x,z)=>x*2048+z;
 const tile=x=>Math.floor(x/12);
 for(let j=0;j<nf;j++){
  const a=i[j*3]*3,b=i[j*3+1]*3,c=i[j*3+2]*3;
  const x=p[a],z=p[a+1],u=p[b]-x,v=p[b+1]-z,l=p[c]-x,m=p[c+1]-z,det=u*m-v*l;
  if(det<1e-9)throw Error('退化坡面');
  const y=p[a+2],h=p[b+2]-y,k=p[c+2]-y,t=j*8;
  coeff.set([x,z,m/det,-l/det,-v/det,u/det,0,0],t);
  const gx=(h*m-v*k)/det,gz=(u*k-h*l)/det;
  plane.set([gx,gz,y-x*gx-z*gz],3*j);
  const x1=tile(Math.max(x,p[b],p[c])),z1=tile(Math.max(z,p[b+1],p[c+1]));
  for(let q=tile(Math.min(x,p[b],p[c]));q<=x1;q++)for(let r=tile(Math.min(z,p[b+1],p[c+1]));r<=z1;r++){
   let key=cell(q,r),bin=grid.get(key);if(!bin)grid.set(key,bin=[]);bin.push(j)
  }
 }
 let previous=-1;
 const fits=(j,x,z)=>{
  const q=j*8,dx=x-coeff[q],dz=z-coeff[q+1],a=dx*coeff[q+2]+dz*coeff[q+3];
  if(a< -1e-7||a>1.0000001)return false;
  const b=dx*coeff[q+4]+dz*coeff[q+5];return b>=-1e-7&&a+b<=1.0000001;
 };
 function find(x,z){
  if(previous>=0&&fits(previous,x,z))return previous;
  const list=grid.get(cell(tile(x),tile(z)));if(!list)return -1;
  for(let j=0;j<list.length;j++)if(fits(list[j],x,z))return previous=list[j];
  return -1;
 }
 let plum45;
 function at(x,z){
  if(plum45&&x>385&&x<462&&z> -182&&z< -134){const H=plum45.grade(x,z);if(H!==undefined)return H}
  const t=find(x,z)*3;
  if(t<0)return 0;
  const y=plane[t]*x+plane[t+1]*z+plane[t+2];
  if(x< -492&&x> -562&&z<5&&z> -32)return westGrade45(x,z,y);
  return libraryDatum45(x,z,liyuanDatum45(x,z,y));
 }
 const pads=Object.fromEntries(Object.entries(meta.pads).map(([id,height])=>[id,height-meta.datum]));
 if(S.westPlot45)delete pads.W04;
 // Clip the actual TIN, keeping all breaks in slope. The result goes directly
 // to the paving mesh, not to a second height approximation.
 function facets25(x0,z0,x1,z1){
  const ids=new Set(),result=[],heights=new Map();
  for(let x=tile(x0);x<=tile(x1);x++)for(let z=tile(z0);z<=tile(z1);z++)
   for(const face of grid.get(cell(x,z))||[])ids.add(face);
  const snap=([x,z])=>[Math.fround(x),Math.fround(z)];
  for(const j of ids){
   let pts=[0,1,2].map(k=>{const a=i[j*3+k]*3;return [p[a],p[a+1]]});
   for(const [axis,base,dir]of [[0,x0,1],[1,z0,1],[0,x1,-1],[1,z1,-1]]){
    if(!pts.length)break;
    const next=[];let a=pts[pts.length-1],u=(a[axis]-base)*dir;
    for(const b of pts){
     const v=(b[axis]-base)*dir;
     if((u<0)!==(v<0)){
      const f=u/(u-v),q=[0,0];q[axis]=base;q[1-axis]=a[1-axis]+f*(b[1-axis]-a[1-axis]);next.push(q)
     }
     if(v>=0)next.push(b);a=b;u=v
    }
    pts=next;
   }
   const face=pts.map(snap).filter((p,k,q)=>{const a=q[(k+1)%q.length];return a[0]!==p[0]||a[1]!==p[1]});
   if(face.length<3)continue;
   result.push(face.map(([x,z])=>{const key=x+','+z;if(!heights.has(key))heights.set(key,at(x,z));return [x,heights.get(key),z]}));
  }
  return result
 }

 pads.L01=upper45;
 const grade={at,pads,find,plane,meta,facets25,world(x,y,z){return y+at(x,z)},relative(x,z){return meta.datum+at(x,z)}};
 Object.defineProperty(S,'grade22',{value:grade,configurable:true,enumerable:false});
 plum45=installPlum45(S);
 installLibraryGrounds45(S);
 installLakeHall45(S);
 installDiskRoad45(S);
 installTwinCourt45(S);
 installParking45(S);
 installLotCars45(S);
 return grade;
}
export async function prepareGrade(S){
 const grab=async name=>{let r=await fetch(new URL('./data/'+name,import.meta.url));if(!r.ok)throw Error('地形文件缺失 '+name);return r};
 const [v,b,m]=await Promise.all([grab('grade22.bin'),grab('rise22.json'),grab('surface22.gz')]);
 const height=bindGrade(S,await v.arrayBuffer(),await b.json());
 const input=await m.arrayBuffer(),bytes=new Uint8Array(input);
 const output=bytes[0]===31&&bytes[1]===139?await new Response(new Blob([input]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():input;
 const header=new Uint32Array(output,0,4);
 if(header[0]!==0x52323201||output.byteLength!==16+52*(header[1]+header[2]+header[3]))throw Error('坡面打包数据不完整');
 height.sheet=output;return height;
}
// Terrain vertices have been split along all TIN edges. Preserve the original height code
// separately so material lookups, road paint and groundwater shading are independent of slope.
import {drawResidenceFences45} from './residenceFence45.mjs';
export function placeSurface(T,scene,S){
 if(S.westPlot45){
  addWestSlope45(T,scene,S);
  if(S.grade22.gardenSheet45)S.grade22.gardenSheet45=S.grade22.sheet
 }
 drawPlum45(T,scene,S);
 drawResidenceFences45(T,scene,S);
 drawLakeHall45(T,scene,S);
 drawDiskRoad45(T,scene,S);
 drawTwinCourt45(T,scene,S);
 drawParking45(T,scene,S);
 drawEastPlinth45(T,scene,S);
 drawLotCars45(T,scene,S);
 const h=S.grade22,head=new Uint32Array(h.sheet,0,4),cache=new Map();
 let off=16;
 const list=[];
 for(let i=0;i<3;i++){
  let n=head[i+1],data=new Float32Array(h.sheet,off,13*n);
  off+=data.byteLength;
  const geo=new T.BufferGeometry(),pos=new Float32Array(9*n),col=new Float32Array(9*n),local=new Float32Array(3*n);
  for(let t=0,j=0,k=0,p=0;t<n;t++){
   const v=data[k++];let c=cache.get(v);if(!c){c=new T.Color(v);cache.set(v,c)}
   for(let u=0;u<3;u++){
    pos[j]=data[k++];pos[j+2]=data[k++];pos[j+1]=data[k++]+(i===1?.00185:0);local[p++]=data[k++];col[j]=c.r;col[j+1]=c.g;col[j+2]=c.b;j+=3;
   }
  }
  geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));
  geo.setAttribute('nominalY',new T.BufferAttribute(local,1));geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
  const common={vertexColors:true,side:T.DoubleSide};
  const mat=i===1?new T.MeshLambertMaterial({...common,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,depthWrite:false}):new T.MeshLambertMaterial(common);
  const m=new T.Mesh(geo,mat);m.name=['V7/base-terrain-shell','V10 / stone inlays and road paint','V22 / bevelled paving edge'][i];m.userData.terrainMesh=true;
  if(i===1)m.renderOrder=1;scene.add(m);list.push(m)
 }
 h.sheet=null;h.layers=list;scene.userData.grade22=h;
 return list;
}
// Keep existing materials grouped in 64 m tiles, cull inactive index ranges without changing any vertex.
export function gradeTiles(T,S){
 const h=S.grade22,rows=[];
 for(const obj of h.layers){
  const g=obj.geometry,p=g.attributes.position.array;
  let spans=g.groups.length?g.groups.slice():[{start:0,count:g.index?.count||p.length/3,materialIndex:0}];
  const idx=g.index?.array??Uint32Array.from({length:p.length/3},(_,i)=>i);
  const groups=[];
  for(const group of spans){
   const blocks=new Map();
   for(let j=group.start;j<group.start+group.count;j+=3){
    const a=idx[j],b=idx[j+1],c=idx[j+2],x=p[a*3],z=p[a*3+2];
    const key=Math.floor(x/64)*4096+Math.floor(z/64);let v=blocks.get(key);
    if(!v)blocks.set(key,v={indices:[],bb:new T.Box3()});
    for(const pt of [a,b,c]){
     v.indices.push(pt);const k=3*pt,m=v.bb.min,r=v.bb.max;
     m.x=Math.min(m.x,p[k]);m.y=Math.min(m.y,p[k+1]);m.z=Math.min(m.z,p[k+2]);
     r.x=Math.max(r.x,p[k]);r.y=Math.max(r.y,p[k+1]);r.z=Math.max(r.z,p[k+2]);
    }
   }
   for(let v of blocks.values()){v.indices=new idx.constructor(v.indices);v.bb.expandByScalar(1.4)}
   groups.push({key:group.materialIndex,blocks:Array.from(blocks.values())});
  }
  const a=new T.BufferAttribute(new idx.constructor(idx),1);a.setUsage(T.DynamicDrawUsage);g.setIndex(a);rows.push({g,a,groups});
 }
 const stats=h.stats={all:rows.reduce((n,r)=>n+r.a.count/3,0),visible:0,groups:0,frameY:0};
 h.cull=(frustum)=>{
  let faces=0,bins=0;
  for(let row of rows){
   let {g,a,groups}=row,changed=false;let count=0;
   for(let group of groups)for(let block of group.blocks){const on=frustum.intersectsBox(block.bb);if(block.on!==on){changed=true;block.on=on}}
   if(changed){
    g.clearGroups();
    for(let group of groups){
     const start=count;
     for(let {indices,on} of group.blocks)if(on){a.array.set(indices,count);count+=indices.length}
     if(count>start)g.addGroup(start,count-start,group.key);
    }
    g.setDrawRange(0,count);a.clearUpdateRanges();if(count)a.addUpdateRange(0,count);a.needsUpdate=true;row.draw=count
   }
   faces+=row.draw/3;bins+=g.groups.length
  }
  stats.visible=faces;stats.groups=bins;
 };
 return stats
}

// A plinth never warps a wall. Multi-site static instances get one height per origin.
// Actor and door logic uses local metres, including animated pivots and elevation-independent network packets.
export function campusDatum(T,scene,S){
 const H=S.grade22,at=H.at,tmp=new T.Vector3(),stem=new T.Vector3(),point=new T.Vector3();
 const placed=new WeakSet(),shifted=[],srcGrade=new WeakMap();let altered=0;
 function basis(o,k,j,base){
  if(!['Leaf canopy contact','Pools of light'].includes(o.name))return;
  const n=H.find(k[j+12],k[j+14]);if(n<0)return;
  const X=k[j+12],Z=k[j+14],local=X> -562&&X< -492&&Z> -32&&Z<5;
  const ax=local?(at(X+.01,Z)-at(X-.01,Z))*50:H.plane[3*n];
  const az=local?(at(X,Z+.01)-at(X,Z-.01))*50:H.plane[3*n+1];
  for(const d of [0,8])k[j+d+1]=ax*k[j+d]+az*k[j+d+2];
 }
 function liftInstances(o){
  const a=o.instanceMatrix.array;
  for(let i=0;i<o.count;i++){
   const j=i*16;
   const x=a[j+12],z=a[j+14];
   if(Math.abs(x)>950||Math.abs(z)>750)continue;
   a[j+13]+=at(x,z);
   basis(o,a,j)
  }
  o.instanceMatrix.needsUpdate=true;o.boundingSphere=null;o.computeBoundingSphere();
  o.userData.placed22=true;placed.add(o);
 }
 function putGround(g){
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+at(p.getX(i),p.getZ(i)));
  p.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox()
 }
 function prepare(){
  scene.updateMatrixWorld(true);
  scene.traverse(o=>{
   if(!o.geometry||placed.has(o))return;
   if(o.userData.terrainMesh||o.userData.absolute22||/^(Campus water|Campus atmosphere|Rain |Outer woodland|Far northern|V7\/raised-foundations)/.test(o.name))placed.add(o);
   if(!placed.has(o)&&o.isInstancedMesh&&/^(Street \/|V11 \/ public landscape|Lake18 \/|Tree trunks|Campus evergreen|Leaf canopy|Garden22 |问渠|风化石砌|V22 \/ public)/.test(o.name))liftInstances(o);
   if(o.parent?.parent?.name?.startsWith('Public visitor guide')){
    putGround(o.geometry);placed.add(o)
   }
  });
  H.cullReady=gradeTiles(T,S);
 }
 function move(o,elevation){if(!elevation)return;const el=o.matrixWorld.elements;shifted.push([el,el[13]]);el[13]+=elevation;altered++}
 function before(){
  scene.updateMatrixWorld(true);
  scene.matrixWorldAutoUpdate=false;altered=0;
  scene.traverseVisible(o=>{
   if(placed.has(o)||o.userData.absolute22||o.userData.placed22)return;
   if(o.isPointLight){const e=o.matrixWorld.elements;move(o,at(e[12],e[14]));return}
   if(!o.isMesh&&!o.isSprite&&!o.isLine)return;
   if(o.name==='Real authored twig texture / near LOD'||o.name==='Pools of light')return;
   const g=o.geometry;if(!g)return;
   if(o.parent?.userData.fixedDatum!=null){move(o,o.parent.userData.fixedDatum);return}
   let id=srcGrade.get(o);
   if(id===undefined){
    let par=o;
    while(par&&par!==scene&&!par.userData.v7Sample)par=par.parent;
    id=par?.userData?.v7Sample||(/V7\/interior\/([A-Z]\d\d)/.exec(o.name)?.[1]??'');
    srcGrade.set(o,id)
   }
   if(id&&H.pads[id]!==undefined){move(o,H.pads[id]);return}
   if(o.isInstancedMesh&&o.count>0){
    if(!o.boundingSphere)o.computeBoundingSphere();tmp.copy(o.boundingSphere.center)
   }else {
    if(!g.boundingSphere)g.computeBoundingSphere();
    if(!g.boundingSphere)return;
    tmp.copy(g.boundingSphere.center)
   }
   tmp.applyMatrix4(o.matrixWorld);
   if(Math.abs(tmp.x)<950&&Math.abs(tmp.z)<750)move(o,at(tmp.x,tmp.z))
  })
 }
 function after(){
  for(const [el,y]of shifted)el[13]=y;shifted.length=0;
  scene.matrixWorldAutoUpdate=true;
  if(H.stats)H.stats.rigidMeshes=altered;
 }
 H.placeStatic=prepare;H.alignLightPool=(a,j)=>basis({name:'Pools of light'},a,j);
 return {before,after,at};
}
