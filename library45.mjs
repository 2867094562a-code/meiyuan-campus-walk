// L01, photos 008 / 014 / 018 / 032 / 034. Plan dimensions, stair count
// and the height of the public roof light are fitted to the existing game.
import {addRooflight45} from './skylight45.mjs';
import {galleryFit45,furnishGallery45} from './gallery45.mjs';
import {intersect44} from './fitted44.mjs';
import {ramp45,buildRamp45} from './readingRamp45.mjs';
import {readingSteps45,makeReadingSteps45} from './readingSteps45.mjs';
import {highStairs45,buildHighStairs45} from './atriumFlights45.mjs';
const half=10.6;
const angle=Math.atan2(4.46,55.8),cs=Math.cos(angle),sn=Math.sin(angle);
export function libraryCourt45(h){
 const fit=galleryFit45(h.levelYs);
 const [cx,cz]=h.c,top=h.levelYs[1];
 const toWorld=(x,z)=>[cx+cs*x+sn*z,cz-sn*x+cs*z];
 const local=([x,z])=>[(x-cx)*cs-(z-cz)*sn,(x-cx)*sn+(z-cz)*cs];
 const hole=[[-half,-half],[half,-half],[half,half],[-half,half]].map(q=>toWorld(...q));
 const reading=readingSteps45(toWorld,top,angle);
 const ramp=ramp45(top),high=highStairs45(h.levelYs);
 function rails(i,side){
  const [a,b]=reading.opening,[lo,hi]=ramp.opening;
  const spans=i===1&&side===1?[[-half,-b],[-a,half]]
   :i===1&&side===2?[[-half,-hi],[-lo,half]]:[[-half,half]];
  return high.spans(i,side,spans)
 }
 const guards=h.levelYs.map((_,i)=>[0,1,2,3].map(side=>rails(i,side)));
 const surface=(p,y=0)=>{
  if(Math.abs(p[0]-cx)>13||Math.abs(p[1]-cz)>13)return 0;
  const [x,z]=local(p);
  return Math.max(reading.height(x,z),ramp.support(x,z,y),high.support(x,z,y))
 };
 function blocked(p,y,H,r){
  const [x,z]=local(p),u=Math.abs(x),v=Math.abs(z);
  if(u>20||v>14)return false;
  if(fit.blocked(x,z,y,H,r))return true;
  if(u>half+2||v>half+2)return false;
  if(reading.blocked(x,z,y,H,r)||ramp.blocked(x,z,y,H,r)||high.blocked(x,z,y,H,r))return true;
  for(const a of [-3.9,-1.34])if(y>2.2&&y<3.65&&Math.hypot(x-a,z-9.8)<.15+r)return true;
  if(Math.abs(u-half)<r+.115&&v<half+r||Math.abs(v-half)<r+.115&&u<half+r){
   for(const [i,floor] of h.levelYs.entries()){
    if(!i||i<6&&y>=floor+1.13||y+H<=floor-.84)continue;
    const bars=(side,k)=>guards[i][side].some(([a,b])=>k>=a-r-.06&&k<=b+r+.06);
    if(Math.abs(u-half)<r+.115&&(x>0?bars(1,-z):bars(3,z)))return true;
    if(Math.abs(v-half)<r+.115&&(z>0?bars(0,x):bars(2,-x)))return true
   }
  }
  if(y<28.53)for(const [a,b] of columns)if((x-a)**2+(z-b)**2<(r+.29)**2)return true;
  return exhibits.some(([a,b])=>y<1.87&&Math.abs(x-a)<r+1.35&&Math.abs(z-b)<r+.31)
 }
 const columns=[],exhibits=[[-6.3,-6.95],[-2.6,-6.95],[1.1,-6.95]];
 // Keep the full-height column out of both the return ramp and the gallery exit.
 for(const s of [-1,1])for(const a of [-7.5,0,7.5])columns.push([s*(half+.85),a],[s<0&&a===7.5?4.45:a,s*(half+.85)]);
 return {fit,reading,ramp,high,guards,half,hole,columns,exhibits,stairs:reading.fine,local,toWorld,blocked,surface,top}
}

export function addLibrary45(T,h,exterior,shell){
 const q=h.court45;
 // Cut the 5.1m exterior soffit and the opaque backing beneath the glazing.
 // Clipping follows AO attachment so every retained vertex keeps its baked data.
 const frame=new T.Matrix4().makeRotationY(angle).setPosition(h.c[0],0,h.c[1]).invert();
 const zone={frame,key:'L01/atrium',limits:[-half,half,4.64,28.625,-half,half]};
 exterior.updateWorldMatrix(true,true);
 const body=exterior.getObjectByName('L01-corner25-body');
 const cut=intersect44(T,body.geometry,body.matrixWorld,zone);
 if(!cut)throw Error('图文中心天井未开通');
 body.geometry=cut;
 const root=new T.Group();root.name='L01 / exhibition atrium';
 root.position.set(h.c[0],0,h.c[1]);root.rotation.y=angle;
 // The grade pass translates the parent mesh only. Give the child meshes
 // their own explicit building datum in the same local rendering convention.
 shell.add(root);
 Object.defineProperty(q,'mesh',{value:root,configurable:true});
 const tmp=new T.Object3D(),batches={};
 const wood=0xba895e,lip=0xe0ad78,iron=0xd6dcde,dark=0x535e64;
 function box(x,y,z,w,t,d,color,yaw=0,pitch=0,batch='solid',roll=0){
  tmp.position.set(x,y,z);tmp.rotation.set(pitch,yaw,roll,'YXZ');tmp.scale.set(w,t,d);tmp.updateMatrix();
  (batches[batch]??=[]).push([tmp.matrix.clone(),new T.Color(color)])
 }
 function along(side,k,y,z,w,t,d,color,batch){
  const a=side*Math.PI/2,c=Math.cos(a),s=Math.sin(a);
  box(k*c+z*s,y,z*c-k*s,w,t,d,color,a,0,batch)
 }
 for(const [x,z] of q.columns)box(x,14.27,z,.29,28.52,.29,dark,0,0,'column');
 for(let i=1;i<=6;i++){
  const y=h.levelYs[i];
  for(let side=0;side<4;side++){
   const spans=q.guards[i][side];
   for(const [a,b] of spans){
    const k=(a+b)*.5,w=b-a;
    along(side,k,y-.424,half,w,.85,.21,wood);
    along(side,k,y-.82,half,w,.088,.27,0x755137);
    along(side,k,y-.048,half,w,.147,.31,lip);
    // The public atrium ends at the last open gallery, below the rooflight.
    // Close the two service-floor edges, including the space above the diffuser.
    if(i===6){
     along(side,k,(h.height+y)/2,half+.028,w,h.height-y,.183,0x999c98);
     along(side,k,y+.829,half-.068,w,1.686,.068,wood);
     along(side,k,y+1.62,half-.1,w,.16,.12,lip);
     along(side,k,y+2.116,half-.081,w,.838,.086,0x74818a);
     for(let j=0;j<=21;j++)along(side,a+j*w/21,y+2.116,half-.135,.059,.854,.071,dark);
     along(side,k,y+2.632,half-.075,w,.248,.19,dark);
     continue
    }
    along(side,k,y+1.075,half,w,.065,.084,iron);
    along(side,k,y+.12,half,w,.046,.048,iron);
    const n=Math.ceil(w/.156);
    for(let j=0;j<n;j++)along(side,a+(j+.5)*w/n,y+.57,half,j%8?.021:.048,.99,.035,iron);
    const m=Math.ceil(w/2.7);
    for(let j=0;j<m;j++)along(side,a+(j+.5)*w/m,y-.184,half+2.38,.078,.022,2.98,0xfff8e6,'lights')
   }
  }
 }
 makeReadingSteps45(q,box);
 buildRamp45(q,box);
 buildHighStairs45(q,box);
 // Freestanding panels, with abstract colour studies in place of reproduced artwork.
 for(const [x,z] of q.exhibits){
  for(const sign of [-1,1]){
   box(x+sign*1.18,.92,z,.05,1.81,.056,dark);
   box(x+sign*1.18,.058,z,.11,.063,.62,dark)
  }
  box(x,1.16,z,2.65,1.3,.09,0xecdcc5);
  for(let j=0;j<5;j++){
   const u=x+(j-2)*.485;
   box(u,1.17,z,.397,.923,.11,[0x69838b,0x9d5043,0xc48e43,0x455f52,0x8c705c][j]);
   box(u,1.02+j*.058,z,.29,.032,.124,0xf2e3cb)
  }
 }
 furnishGallery45(T,root,q,box);
 const projectRoof45=addRooflight45(T,root,q,box);
 for(const [kind,rows] of Object.entries(batches)){
  const geo=kind==='leaves'?new T.OctahedronGeometry(.62,0):kind==='column'?new T.CylinderGeometry(1,1,1,20):new T.BoxGeometry();
  const mat=kind==='lights'?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.71,metalness:.06});
  if(kind==='lights')mat.userData.lighting='indoor';
  if(kind==='stone')mat.onBeforeCompile=sh=>{
   const pre='varying vec3 stonePosition;\n';
   sh.vertexShader=pre+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstonePosition=(instanceMatrix*vec4(position,1.)).xyz;');
   sh.fragmentShader=pre+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=stonePosition.xz;
    vec2 ix=p/vec2(.78,.63);
    float variation=sin(dot(floor(ix),vec2(28.21,55.14)));
    vec2 seam=abs(fract(ix+.5)-.5);
    vec2 joints=1.-smoothstep(vec2(.001),vec2(.0018)+fwidth(ix),seam);
    float edge=min(5.85-abs(p.x),10.27-p.y);
    float soft=.64+.36*smoothstep(.0,.74,edge);
    float relief=abs(p.x-1.17);
    float rail=smoothstep(.0,.56,relief);
    diffuseColor.rgb*=soft*(.9+.1*rail)*(.879+.035*variation-.134*max(joints.x,joints.y));
   `)
  }
  if(kind==='solid'||kind==='stone'||kind==='column')projectRoof45(mat);
  const mesh=new T.InstancedMesh(geo,mat,rows.length);
  if(mat.userData.syncRoof45)mesh.onBeforeRender=mat.userData.syncRoof45;
  rows.forEach(([matrix,c],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,c)});
  mesh.name='L01 / gallery '+kind;root.add(mesh)
 }
 return root
}
