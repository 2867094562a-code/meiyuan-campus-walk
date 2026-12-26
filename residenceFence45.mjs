import {drawLanSouth45,lanSouthBlocked45} from './lanSouth45.mjs';
import {juWest45,drawJuWest45} from './juWest45.mjs';
import {drawJuSides45,juSides45} from './juSides45.mjs';
import {courtAprons45} from './courtAprons45.mjs';
import {drawLanEntry45,lanEntryBlocked45} from './lanEntry45.mjs';
import {drawJuPorch45,juPorchBlocked45} from './juPorch45.mjs';
import {drawLodges45,lodgeBlocked45} from './lodge45.mjs';
// Residence court boundaries. Endpoints are fitted to the walk mesh, live doors and routed passages.
const rows=[
["兰苑","net",212.1,-169.2,212.1,-176.1],
["兰苑","net",212.1,-176.1,230.0,-176.1],
["兰苑","net",234.2,-176.1,251.12,-176.1],
["兰苑","net",251.12,-176.1,251.12,-168.7],
["兰苑","net",258.646,-128.924,259.1,-118.1],
["兰苑","bed",140.5,-99.44,145.9,-99.66],
["兰苑","bed",173.0,-100.52,180.4,-100.75],
["兰苑","bed",212.419,-101.949,215.2,-102.05],
["兰苑","bed",244.25,-103.13,251.0,-103.4],
["菊苑","picket",25.0,-140.7,52.0,-141.5],
["菊苑","picket",57.0,-141.9,96.8,-143.25],
["菊苑","wall",98.11,-87.032,98.11,-83.84],
["菊苑","wall",98.11,-75.73,98.11,-70.14],
["菊苑","picket",-8.16,-71.374,-8.16,-65.62],
["菊苑","bed",-9.46,-16.89,-5.78,-17.069],
["菊苑","bed",17.7,-18.03,26.0,-18.36],
["菊苑","bed",83.0,-19.22,94.0,-19.7],
["竹苑","net",188.12,-297.1,188.12,-278.16],
["竹苑","net",187.0,-261.1,187.0,-244.85],
["竹苑","net",134.65,-216.89,141.545,-217.09],
["竹苑","picket",65.14,-306.97,65.306,-304.44],
["竹苑","picket",65.627,-299.56,66.34,-288.71],
["竹苑","picket",66.697,-266.492,65.84,-254.44],
["竹苑","picket",58.98,-237.51,58.05,-219.13],
["竹苑","wall",140.588,-211.39,147.46,-211.69],
["竹苑","wall",152.0,-211.79,161.91,-212.11],
["竹苑","bed",134.1,-208.65,142.17,-209.0],
["松苑","net",203.33,-318.11,203.503,-308.44],
["松苑","net",203.59,-303.56,203.69,-297.96],
["松苑","net",204.44,-282.01,204.47,-261.82],
["松苑","net",206.78,-246.7,206.79,-243.35],
["松苑","net",206.807,-238.069,206.84,-227.25],
["松苑","picket",336.22,-355.1,336.22,-352.104],
["松苑","picket",336.22,-351.002,336.22,-336.8],
["松苑","picket",336.45,-321.51,336.45,-301.6],
["松苑","wall",278.6,-214.76,293.65,-214.76],
["松苑","wall",293.65,-214.76,293.65,-222.86],
["松苑","bed",212.401,-211.122,219.45,-211.46],
["松苑","bed",233.35,-211.92,250.08,-212.7],
["松苑","fold",263.078,-215.86,263.625,-215.86],
["松苑","fold",267.705,-215.86,268.252,-215.86],
["梅苑","picket",375.7,-300.3,375.53,-296.5],
["梅苑","picket",375.41,-291.56,375.2,-286.28],
["梅苑","picket",430.56,-281.21,431.385,-269.743],
["梅苑","wall",411.28,-213.02,410.49,-208.6],
["梅苑","wall",409.26,-201.86,408.38,-197.22],
["梅苑","picket",473.186,-187.24,472.56,-184.83],
["梅苑","picket",471.37,-180.13,470.22,-174.28],
["梅苑","bed",404.44,-172.6,414.2,-169.05],
["梅苑","bed",434.8,-161.9,446.9,-157.6],
["梅苑","bed",450.0,-156.43,460.443,-152.62]
];
const profile={net:[.116,2.12],picket:[.116,1.84],wall:[.22,2.04],bed:[.39,.66],fold:[.093,1.46]};
const cache=new WeakMap(),cell=x=>Math.floor(x/8),key=(i,j)=>i*4096+j;
export function residenceFences45(S){
 if(!S.grade22||!S.layout?.some(h=>h.id==='D11'))return null;
 if(cache.has(S))return cache.get(S);
 const ju=juSides45(S),grid=new Map(),spans=[];
 for(const [group,kind,x,z,X,Z] of rows){
  const L=Math.hypot(X-x,Z-z),tx=(X-x)/L,tz=(Z-z)/L,[r,h]=profile[kind];
  const f={group,kind,x,z,X,Z,L,tx,tz,r,h};
  spans.push(f);
  for(let i=cell(Math.min(x,X)-1);i<=cell(Math.max(x,X)+1);i++)
   for(let j=cell(Math.min(z,Z)-1);j<=cell(Math.max(z,Z)+1);j++){
    const k=key(i,j);
    if(!grid.has(k))grid.set(k,[]);
    grid.get(k).push(f);
   }
 }
 const juWest=juWest45(S);
 function blocked([x,z],y,H=1.72,R=.3){
  if(juWest.blocked([x,z],y,H,R))return true;
  if(ju?.blocked([x,z],y,H,R))return true;
  if(juPorchBlocked45(S,[x,z],y,H,R))return true;
  if(lanSouthBlocked45(S,[x,z],y,H,R))return true;
  if(lanEntryBlocked45(S,[x,z],y,H,R))return true;
  if(lodgeBlocked45(S,[x,z],y,H,R))return true;
  const nearby=grid.get(key(cell(x),cell(z)));
  if(!nearby)return false;
  for(const f of nearby){
   const u=Math.max(0,Math.min(f.L,(x-f.x)*f.tx+(z-f.z)*f.tz));
   const a=f.x+u*f.tx,b=f.z+u*f.tz;
   if((x-a)**2+(z-b)**2>=(R+f.r)**2)continue;
   const d=S.grade22.at(a,b)-S.grade22.at(x,z);
   if(y<d+f.h&&y+H>d-.1)return true;
  }
  return false;
 }
 const api={spans,blocked,ju};cache.set(S,api);return api;
}
export function drawResidenceFences45(T,scene,S){
 const api=residenceFences45(S);
 if(!api)return [];
 drawJuPorch45(T,S,scene);
 drawJuSides45(T,S,scene);
 drawJuWest45(T,S,scene);
 drawLanSouth45(T,S,scene);
 drawLanEntry45(T,S,scene);
 drawLodges45(T,S,scene);
 courtAprons45(T,S,scene);
 const groups=new Map(),endpoints=new Set(),meshes=[];
 const iron=0x313e40,metal=0x556365,cream=0xe3ded1,stone=0xabaea8,red=0x994939;
 for(const f of api.spans){
  const {group,kind,x,z,L,tx,tz,h}=f;
  if(!groups.has(group))groups.set(group,[]);
  const items=groups.get(group);
  const y=u=>S.grade22.at(x+tx*u,z+tz*u);
  function beam(a,b,v,w,H,K,d,color){
   const t=(a+b)/2,l=b-a,lo=y(a)+H,hi=y(b)+K;
   items.push([new T.Matrix4().set(
    tx*l,0,-tz*w,x+tx*t-tz*v,
    hi-lo,d,0,(lo+hi)/2,
    tz*l,0,tx*w,z+tz*t+tx*v,
    0,0,0,1),color]);
  }
  function post(t,w,d,lo,hi,color){beam(t-w/2,t+w/2,0,d,(hi+lo)/2,(hi+lo)/2,hi-lo,color)}
  if(kind==='fold'){
   for(let i=0;i<=3;i++){
    const a=i*L/3,b=(i+1)*L/3;
    post(a,.042,.106,.04,h-.05,iron);post(a,.065,.121,h-.05,h,metal);
    post(a,.091,.136,-.025,.11,iron);
    if(i<3)for(const sign of [-1,1])beam(a,b,sign*.068,.026,sign<0?.23:1.27,sign<0?1.27:.23,.126,metal);
   }
   continue;
  }
  const count=Math.ceil(L/2.48),spacing=L/count,bed=kind==='bed',wall=kind==='wall',net=kind==='net';
  for(let i=0;i<=count;i++){
   const a=i*spacing,b=a+spacing;
   if(!bed){
    const id=[x+tx*a,z+tz*a].map(v=>v.toFixed(3)).join();
    if(!endpoints.has(id)){
     endpoints.add(id);
     if(wall){
      post(a,.37,.37,-.21,h-.115,cream);post(a,.406,.406,-.16,.24,stone);
      post(a,.417,.417,h-.115,h-.072,stone);post(a,.436,.436,h-.072,h,red);
     }else{
      post(a,.095,.095,-.15,h-.045,iron);post(a,.122,.122,h-.045,h,metal);
      post(a,.15,.178,.166,.27,metal);
     }
    }
   }
   if(i===count)break;
   if(bed){
    beam(a,b,0,.706,.04,.04,.52,red);
    for(const s of [-1,1])beam(a,b,.321*s,.124,.334,.334,.068,stone);
    beam(a,b,0,.518,.316,.316,.032,0x52483a);
    const n=Math.ceil(spacing/.42);
    for(let j=0;j<n;j++){
     const t=a+j*spacing/n,k=(j+3*i)%5;
     beam(t,t+spacing/n,.023*(k-2),.39+.022*k,.461+.012*k,.461+.012*k,.26+.015*k,[0x506e3a,0x607848,0x566e39,0x6d8446,0x486436][k]);
    }
    continue;
   }
   const base=wall?.61:.19,top=h-.114;
   beam(a,b,0,wall?.315:.174,(base-.26)/2,(base-.26)/2,base+.16,wall?cream:stone);
   beam(a,b,0,wall?.36:.21,base-.024,base-.024,.052,wall?red:0xc3c3b8);
   for(const t of [base+.074,top])beam(a,b,0,.062,t,t,.057,iron);
   const n=Math.ceil(spacing/(net?.14:.163));
   for(let j=1;j<n;j++){
    if(wall&&Math.min(j,n-j)*spacing/n<.2)continue;
    post(a+spacing*j/n,net?.015:.029,net?.018:.032,base+.05,top+.004,iron);
   }
   if(net)for(let j=1;j<7;j++){
    const t=base+.074+j*(top-base-.074)/7;
    beam(a,b,.012,.012,t,t,.014,metal);
   }
  }
 }
 const geo=new T.BoxGeometry(),mat=new T.MeshStandardMaterial({roughness:.76});
 for(const [group,items] of groups){
  const mesh=new T.InstancedMesh(geo,mat,items.length);
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))});
  mesh.name=group+'·院界';mesh.userData.absolute22=true;
  mesh.castShadow=mesh.receiveShadow=true;mesh.computeBoundingSphere();scene.add(mesh);meshes.push(mesh);
 }
 return meshes;
}
