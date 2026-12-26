import {supportedFoot45,woodlandFeet45,seatWoodland45} from './woodlandFeet45.mjs';
import {ridge45} from './ridge45.mjs';
import {createGroundGarden45} from '../../groundGarden45.mjs';
import {seasonal45,protected45} from './seasons45.mjs';
import {landscape45} from '../../trees45.mjs';
export async function applyCampusLandscape({THREE:T,scene,camera,renderer,data,environment,quality='auto'}){
 if(scene.userData.campusLandscape)return scene.userData.campusLandscape;
 const mob=quality==='mobile'||quality==='low'||quality==='auto'&&(/Mobile|Android/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches);
 const url=new URL('./landscape.json',import.meta.url),S=landscape45;
 const seasons=seasonal45(T,mob,scene);
 const loader=new T.TextureLoader(),[mask,leaf]=await Promise.all([loader.loadAsync(new URL('./green-mask.png',url)),loader.loadAsync(new URL('./leaf.webp',url))]);mask.colorSpace=T.NoColorSpace;leaf.colorSpace=T.SRGBColorSpace;
 const root=new T.Group();root.name='V5 / 校园公共绿化（卫星约束、非测树）';root.userData.noCollision=true;const tracked=[],geo=[],materials=[],oldHooks=[];const ext=S.extent, width=ext[2]-ext[0],depth=ext[3]-ext[1];
 const cn=document.createElement('canvas');cn.width=768;cn.height=560;const ctx=cn.getContext('2d');ctx.fillStyle='black';ctx.fillRect(0,0,cn.width,cn.height);for(const [x,z,h,rad] of S.trees){
 let u=(x-ext[0])/width*cn.width,v=(z-ext[1])/depth*cn.height,R=Math.max(1.5,rad*cn.width/width*1.55);let k=ctx.createRadialGradient(u,v,.05,u,v,R);k.addColorStop(0,'rgba(255,255,255,.9)');k.addColorStop(.7,'rgba(255,255,255,.33)');k.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=k;ctx.fillRect(u-R,v-R,2*R,2*R)}
 const ao=new T.CanvasTexture(cn);ao.colorSpace=T.NoColorSpace;const apply=m=>{if(!m||oldHooks.some(a=>a[0]===m))return;const old=m.onBeforeCompile,cache=m.customProgramCacheKey,priorKey=cache.call(m);oldHooks.push([m,old,cache]);m.onBeforeCompile=function(sh,r){old.call(this,sh,r);
 sh.uniforms.vegMask={value:mask};sh.uniforms.vegOcc={value:ao};sh.uniforms.vegExt={value:new T.Vector4(...ext)};
 sh.vertexShader='attribute float nominalY; varying vec3 vMzuVeg;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMzuVeg=vec3(position.x,nominalY,position.z);');
 sh.fragmentShader='varying vec3 vMzuVeg;uniform sampler2D vegMask;uniform sampler2D vegOcc;uniform vec4 vegExt;\n'+sh.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\n if(abs(vMzuVeg.y+.044)<.003){vec2 uv=(vMzuVeg.xz-vegExt.xy)/(vegExt.zw-vegExt.xy);uv.y=1.-uv.y;float cov=texture2D(vegMask,uv).r;float occ=texture2D(vegOcc,uv).r;float mott=.5+.5*sin(vMzuVeg.x*.31+sin(vMzuVeg.z*.32))*cos(vMzuVeg.z*.25+sin(vMzuVeg.x*.1));vec2 qxz=vMzuVeg.xz;vec2 twist=mat2(.788,.616,-.616,.788)*qxz; vec3 shifted=texture2D(map,twist*.183+vec2(.183,.612)).rgb; float dst=smoothstep(.02,.27,length(fwidth(qxz))); diffuseColor.rgb=mix(diffuseColor.rgb,shifted,.42+.21*mott); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.161,.223,.078),.26*dst);vec3 grass=mix(vec3(.105,.172,.082),vec3(.20,.265,.115),mott);diffuseColor.rgb*=mix(vec3(.83,.79,.62),vec3(.8,.86,.7)+.91*grass,smoothstep(.12,.78,cov));diffuseColor.rgb*=1.-.29*occ;}');seasons.turf(sh);scene.userData.westSoil45?.(sh)};
 m.customProgramCacheKey=()=>priorKey+':campusV5Veg3';m.needsUpdate=true;};
 function bindGround(){scene.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes.nominalY||!o.geometry?.attributes.color||o.geometry.attributes.position.count<30000)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)if(m.name==='campus:bankBase'&&m.map)apply(m)})}
 bindGround();
 const instance=(g,mat,trans,name)=>{let m=new T.InstancedMesh(g,mat,trans.length);m.name=name;m.userData.noCollision=true;let D=new T.Object3D(),col=new T.Color();
 trans.forEach((v,i)=>{D.position.set(...v[0]);D.scale.set(...v[1]);D.rotation.set(...v[2]);D.updateMatrix();m.setMatrixAt(i,D.matrix);col.setHex(v[3]);m.setColorAt(i,col)});m.computeBoundingSphere();root.add(m);geo.push(g);materials.push(mat);return m;};
 const rnd=i=>{let x=Math.sin(i*127.1+316.77)*43758.5453;return x-Math.floor(x)},colors=[0x486f4c,0x52734a,0x657f4c,0x54744c,0x577341,0x60794e,0x4f7958,0x6e834e];
 const [models,stemPacked,grove]=await Promise.all([
  fetch(new URL('./clusters.json',url)).then(r=>r.json()),
  fetch(new URL('./branches.bin',url)).then(r=>r.arrayBuffer()).then(a=>new Float32Array(a)),
  loader.loadAsync(new URL('./grove.webp',url))]);
 grove.colorSpace=T.SRGBColorSpace;grove.anisotropy=mob?2:4;
 const green=new T.MeshLambertMaterial({color:0xffffff,map:grove,side:T.DoubleSide,alphaTest:.32,transparent:false});
 // A leaf area has many orientations, including transmitted sky light on the back of each cutout.
 green.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
      float stem26=length(instanceMatrix[1].xyz);
      // Keep the first two metres of tall bank trees open beneath the crown.
      if(stem26>4.6 && position.y>=-.03 && position.y<1.3){
       float lift26=1.82/stem26;
       transformed.y+=lift26*max(0.,.88-.93*position.y);
      }
    #endif`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
 normal=normalize(mat3(viewMatrix)*vec3(.10,.96,.12));`)};
 green.customProgramCacheKey=()=>'lambert-projected-foliage-22';
 const card=(family,kind=0)=>{
  const g=new T.BufferGeometry(),v=[],uv=[],ind=[];
  function rect(a,b,c,d,row){
   let j=v.length/3;v.push(...a,...b,...c,...d);
   const l=family/4+.0011,r=l+.2478,t=1-row/4-.0011,y=t-.2478;
   uv.push(l,y,r,y,r,t,l,t);ind.push(j,j+1,j+2,j,j+2,j+3)
  }
  const r=1.81,y=-.02,t=1.245;
  if(kind<2){
   rect([-r,y,0],[r,y,0],[r,t,0],[-r,t,0],0);
   rect([0,y,r],[0,y,-r],[0,t,-r],[0,t,r],1);
   if(!kind)rect([-r,.687,r],[r,.617,r],[r,.717,-r],[-r,.787,-r],2)
  }else {
   rect([-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0],3);
   if(kind===2){rect([0,-1,1],[0,-1,-1],[0,1,-1],[0,1,1],3);rect([-1,.04,1],[1,.12,1],[1,.33,-1],[-1,.2,-1],3)}
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();
  return g;
 };
 // Use a tapered bole and two scaffold branches beyond the detailed model.
 // All families share a single batch with the same world origin as the crown.
 function farStems(rows){
  const P=[],I=[];
  function limb(a,b,r,t,n){
   const axis=b.clone().sub(a).normalize(),side=new T.Vector3(0,0,1).cross(axis).normalize(),up=axis.clone().cross(side);
   for(let i=0,first=P.length/3;i<n;i++){
    const rad=i*2*Math.PI/n,delta=side.clone().multiplyScalar(Math.cos(rad)).addScaledVector(up,Math.sin(rad));
    for(const [v,k]of [[a,r],[b,t]])P.push(...v.clone().addScaledVector(delta,k).toArray());
    const j=first+i*2,h=first+(i+1)%n*2;
    I.push(j,h,j+1,j+1,h,h+1)
   }
  }
  const v=(...p)=>new T.Vector3(...p);
  limb(v(0,-.013,0),v(.14,.66,0),1,.36,6);
  limb(v(0,.265,0),v(3.55,.56,1.26),.6,.2,4);
  limb(v(.1,.326,0),v(-3.22,.588,-1.87),.57,.19,4);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  const mesh=instance(g,new T.MeshLambertMaterial({color:0x88694f}),rows,'Tree trunks / distance');
  mesh.userData.stemBeyond45=mob?32:47;
  mesh.userData.distanceLimit=Infinity
 }
 const stems=[];
 let offset=0;
 const crowns=[],fars=[],forest=Array.from({length:4},()=>[]);
 const variety=[0xfff6e3,0xeaf2de,0xe4ebf8,0xe2e2db,0xfffef8,0xe6f4fb,0xfff0ca,0xefeddf];
 for(let i=0;i<S.trees.length;i++){
  const [x,z,h,r,k,a,width]=S.trees[i];
  const row=[[x,0,z],[r,h,r*width],[0,a,0],variety[Math.floor(rnd(S.sourceIndex.get(S.trees[i])+137)*variety.length)]];
  forest[k].push(row);crowns.push(row);
  if(!protected45(x,z)){
   const rad=r*[.05448,.06880,.10162,.06035][k];
   stems.push([row[0],[rad,h,rad*width],row[2],row[3]])
  }
 }
 farStems(stems);
 for(let k=0;k<4;k++){
  const g=new T.BufferGeometry(),n=models[k].stem,xyz=[],cc=[];
  for(let i=0;i<n;i++){
   const p=offset+6*i;xyz.push(...stemPacked.subarray(p,p+3));cc.push(...stemPacked.subarray(p+3,p+6))
  }
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(cc,3));g.computeVertexNormals();offset+=6*n;
  const tag=k?' '+k:'';
  const tree=instance(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),forest[k],'Tree trunks & branches'+tag);
  tree.userData.distanceLimit=mob?32:47;
  tree.userData.cyclesAO=true;tree.userData.forked=false;
  const top=instance(card(k),seasons.cards(green,k,'local'),forest[k],'Campus evergreen crowns'+tag);
  top.userData.lobes=1;top.userData.family=models[k].family;
  seasons.add(k,models[k],forest[k],instance,seasons.canopy(grove),xyz);
 }
 const ridge=ridge45(S,data.grade22,mob);
 const hinterland=new T.BufferGeometry();
 hinterland.setAttribute('position',new T.Float32BufferAttribute(ridge.positions,3));
 hinterland.setAttribute('color',new T.BufferAttribute(ridge.tones,4));
 hinterland.setIndex(ridge.triangles);hinterland.computeVertexNormals();hinterland.computeBoundingSphere();
 const bed=new T.MeshLambertMaterial({vertexColors:true,side:T.FrontSide,transparent:true,alphaTest:.002,depthWrite:true});
 const terrain=new T.Mesh(hinterland,bed);
 terrain.renderOrder=-4;terrain.name='Far northern forest floor';terrain.userData.absolute22=true;
 root.add(terrain);geo.push(hinterland);materials.push(bed);
 const ridges=[[],[],[]],stalks=[];
 function woodland(x,y,z,h,r,k,a,tone){
  const w=r*(k===2?.088:.061);
  [x,y,z]=supportedFoot45(x,y,z,w,ridge.ground);
  ridges[k].push([[x,y,z],[r,h,r*.94],[0,a,0],tone]);
  stalks.push([[x,y,z],[w,h,w],[0,a,0],0xffffff])
 }
 for(const [x,y,z,h,r,k,a] of ridge.trees)woodland(x,y,z,h,r,k,a,0xd5ddc5);
 for(let i=0;i<S.distantTrees.length;i++){
  const [x,z,y,h]=S.distantTrees[i];if(mob&&i%2)continue;
  const ground=ridge.ground(x,z);
  if(ground===undefined)fars.push([[x,y,z],[h*.44,h,h*.46],[0,rnd(i)*6.28,0],0xc2d1c8]);
  else woodland(x,ground,z,h,h*.395,0,rnd(i)*6.28,0xc2d1c8)
 }
 for(const [k,rows]of ridges.entries()){
  const o=instance(card(k),seasons.cards(green,k,'far'),rows,'Outer woodland / clustered '+k);
  o.userData.absolute22=true
 }
 const footMask=woodlandFeet45(T,bed,stalks,ridge.ground);
 const pole=new T.CylinderGeometry(.29,1,1,5,1,true);pole.translate(0,.5,0);
 const trunks=instance(pole,new T.MeshLambertMaterial({color:0x70553d}),stalks,'Outer woodland stems');
 seatWoodland45(T,trunks,stalks,ridge.ground);
 trunks.userData.absolute22=true;
 terrain.userData.ridge45={faces:ridge.triangles.length/3,trees:stalks.length,added:ridge.trees.length};
 instance(card(0,1),seasons.cards(green,0,'far'),fars,'Outer woodland crowns / illustrative');
 const shrubs=[[],[],[],[]];
 const shrub=(k,x,y,z,w,h,d,a,tint)=>shrubs[k].push([[x,y,z],[w,h,d],[0,a,0],tint]);
 for(const [color,x,y,z,w,h,d,a=0,tint=0]of data?.parkLeaves22||[]){
  const hue=new T.Color(color);const red=hue.r>hue.g;
  shrub(red?3:0,x,y,z,w*1.19,h*1.31,d*1.17,a,tint||(red?0xfbbbbb:0xf2f6cd))
 }
 for(const [j,p]of (data?.terrain22?.gardens||[]).entries()){
  const [w,n,e,s]=p.bb,y=p.y+p.ht-(data.grade22?.at((w+e)/2,(s+n)/2)||0);
  for(let x=w+.235;x<e-.09;x+=.402)for(let z=n+.14;z<s;z+=.4){
   const t=j*991+x*712+z*19;
   shrub(j%8===0?3:0,x,y+.113+.065*rnd(t),z,.37,.21+.12*rnd(t+1),.32,rnd(t+2)*4,0xe6ecbf)
  }
 }
 for(let i=0;i<4;i++)if(shrubs[i].length){
  const sh=instance(card(i,2),seasons.cards(green,i,'hedge'),shrubs[i],'Garden22 / hedge '+i);sh.userData.distanceLimit=mob?105:186;
 }


 if(S.reliefIndex.length){const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(S.reliefPosition.flat(),3));ge.setIndex(S.reliefIndex);let cs=[];for(const [x,y,z] of S.reliefPosition){const t=Math.max(0,Math.min(1,y/37+.13*Math.sin(x*.025+z*.015)));const c=new T.Color(0x697c5a).lerp(new T.Color(0x768773),t);cs.push(c.r,c.g,c.b)}ge.setAttribute('color',new T.Float32BufferAttribute(cs,3));ge.computeVertexNormals();const mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});const hill=new T.Mesh(ge,mt);hill.name='Far northern wooded landform / non-surveyed elevation';root.add(hill);geo.push(ge);materials.push(mt)}
 const garden=createGroundGarden45(T,scene,data,mob,S.trees);
 delete data.grade22.gardenSheet45;
 const near=[],nearGeo=card(0,3),cardsN=mob?164:362;
 let lastX=Infinity,lastY=0,lastZ=Infinity;
 for(let k=0;k<4;k++){
  const g=k?card(k,3):nearGeo,mesh=new T.InstancedMesh(g,green,cardsN);
  mesh.name='Real authored twig texture / near LOD'+(k?' '+k:'');mesh.frustumCulled=false;mesh.userData.absolute22=true;
  mesh.count=0;root.add(mesh);geo.push(g);near.push(mesh)
 }
 const D=new T.Object3D();
 const reserved=S.trees.map((t,i)=>[t,i]).filter(([[x,z]])=>protected45(x,z));
 function update(cam=camera){
  garden?.update(cam);
  if(!cam||Math.hypot(cam.position.x-lastX,cam.position.y-lastY,cam.position.z-lastZ)<3)return;
  lastX=cam.position.x;lastZ=cam.position.z;lastY=cam.position.y;
  const list=reserved.map(([t,i])=>[i,(t[0]-lastX)**2+(t[1]-lastZ)**2]).filter(q=>q[1]<(mob?23:36)**2&&lastY<32).sort((a,b)=>a[1]-b[1]);
  for(let m of near)m.count=0;
  for(const [i,sq]of list){
   const [x,z,h,r,k,a,width]=S.trees[i],m=near[k],base=data?.grade22?.at(x,z)||0;
   const keys=models[k].keys,rate=sq<180?(mob?2:1):(mob?4:2);
   for(let j=0;j<keys.length&&m.count<cardsN;j+=rate){
    const [u,y,v,rx,ry,rz,b]=keys[j];
    D.position.set(x+r*(u*Math.cos(a)+v*width*Math.sin(a)),base+Math.max(y*h,h>5.5?2.21+.86*ry*h:0),z+r*(v*width*Math.cos(a)-u*Math.sin(a)));
    D.rotation.set((rnd(i+j+7)-.5)*1.58,a+b+1.48,(rnd(i-j)-.5)*.76,'YXZ');D.scale.set(rx*r*.98,ry*h*.93,1);
    D.updateMatrix();m.setMatrixAt(m.count++,D.matrix);
   }
  }
  for(const m of near)m.instanceMatrix.needsUpdate=true
 }


 // Soft contact shading on large new and retained paved surfaces.
 const shadeMap=document.createElement('canvas');shadeMap.width=shadeMap.height=96;
 const ctx2=shadeMap.getContext('2d'),gr=ctx2.createRadialGradient(48,48,1,48,48,48);
 gr.addColorStop(0,'rgba(23,34,21,.56)');gr.addColorStop(.53,'rgba(41,49,26,.28)');gr.addColorStop(1,'rgba(48,50,28,0)');
 ctx2.fillStyle=gr;ctx2.fillRect(0,0,96,96);
 const shadowTex=new T.CanvasTexture(shadeMap),shade=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const shadeGeo=new T.PlaneGeometry(1,1);shadeGeo.rotateX(-Math.PI*.5);
 // A lit RGB decal casts a halo on dark turf. A black alpha-only tint
 // can only darken the receiving surface. Retain the two gate inventories.
 const contacts=S.trees.map(([x,z,h,r])=>[[x,.015,z],[r*1.34,1,r*1.22],[0,-.45,0],protected45(x,z)?0xffffff:0]);
 const sh=instance(shadeGeo,shade,contacts,'Leaf canopy contact');sh.renderOrder=2;
 scene.add(root);seasons.waterPlants();
 function setSeason(name){if(!seasons.setSeason(name))return false;garden?.setSeason(name);return true}
 setSeason(environment?.season||'summer');update();
 const out={setSeason,stats:{seasons:seasons.state,ground:garden?.stats,...S.qa,quality:mob?'mobile':'desktop',drawcalls:root.children.length,localCrownInstances:crowns.length,woodland:terrain.userData.ridge45,distantCrownInstances:fars.length+stalks.length,treeCollisionBoxes:S.trees.length},bindGround,update,dispose(){garden?.dispose();seasons.dispose();scene.remove(root);for(const [m,a,b] of oldHooks){m.onBeforeCompile=a;m.customProgramCacheKey=b;m.needsUpdate=true}for(const g of geo)g.dispose();for(const m of materials)m.dispose();footMask.dispose();shadowTex.dispose();mask.dispose();leaf.dispose();grove.dispose();ao.dispose();delete scene.userData.campusLandscape}};scene.userData.campusLandscape=out;return out;
}
