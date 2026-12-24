// Indirect pools use instancing. Two fixed-budget lights follow the nearest active source.
export function campusLights(T,scene,camera,S){
 const poolGeo=new T.PlaneGeometry(1,1);poolGeo.rotateX(-Math.PI/2);
 const c=document.createElement('canvas');c.width=c.height=96;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(48,48,1,48,48,48);
 for(const [k,v] of [[0,1],[.34,.64],[.76,.14],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+v+')');
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
 const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color:0xffd59a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const points=S.gameLampLayout.map(([x,z,a])=>[x+Math.cos(a)*1.6,6.76,z-Math.sin(a)*1.6,11]);
 for(const w of S.plazaWells)points.push([w.x+.93,.5,w.z+.93,4.1]);
 const obj=new T.Object3D(),mesh=new T.InstancedMesh(poolGeo,mat,points.length);mesh.frustumCulled=false;mesh.name='Pools of light';mesh.renderOrder=3;scene.add(mesh);
 const lamps=[0,1].map(()=>{const l=new T.PointLight(0xffe7bf,0,11,2);l.castShadow=false;scene.add(l);return l});
 const report=scene.userData.lightStudy={budget:lamps.length,shadowMaps:0};let prior=-1,next=0;
 return function update(state,elapsed){
  const n=T.MathUtils.smoothstep(state.night,.025,.82),c=camera.position;
  if(elapsed<next&&Math.abs(prior-n)<.016)return;
  if(prior===0&&n===0){next=elapsed+.2;return}
  prior=n;next=elapsed+.18;scene.userData.updateMasonry?.(n);
  const candidates=[];let count=0,indoor=0;
  scene.traverseVisible(o=>{
   const m=o.material,k=m?.userData?.lighting;if(!k)return;
   if(k==='indoor'){
    m.color.setRGB(1+.15*n,1+.15*n,1+.18*n);indoor++;
    if(n>0&&o.geometry.boundingSphere){obj.position.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);
     const {x,y,z}=obj.position;const d=c.distanceToSquared(obj.position);
     if(d<105)candidates.push({x,y:y-.2,z,d,interior:true})}
   }else m.emissiveIntensity=.04+n*(k==='street'?2.8:2.1);
  });
  if(n>0)for(const [x,y,z,r] of points){
   const d=(x-c.x)**2+(z-c.z)**2+(y-c.y)**2;if(d>195**2)continue;
   obj.position.set(x,.038+(S.grade22?.at(x,z)||0),z);// Rain stretches and softens each pool along the viewing direction.
   const wet=state.rain,az=Math.atan2(c.x-x,c.z-z);
   obj.rotation.y=az;obj.scale.set(r*(1-.17*wet),1,r*(1+.42*wet));obj.updateMatrix();
   S.grade22?.alignLightPool?.(obj.matrix.elements,0);mesh.setMatrixAt(count++,obj.matrix);if(d<225)candidates.push({x,y,z,d});
  }
  mesh.count=count;mesh.instanceMatrix.needsUpdate=true;mesh.visible=count>0;mat.opacity=n*(.29+.088*state.rain);
  candidates.sort((a,b)=>a.d-b.d);
  lamps.forEach((l,i)=>{
   l.visible=n>.008;
   const b=candidates[i];l.intensity=0;if(!b)return;
   l.color.set(b.interior?0xfff6e9:0xffdcab);
   l.position.set(b.x,b.y,b.z);l.intensity=n*(b.interior?6.5:b.y>3?36:1.05)*(1-T.MathUtils.smoothstep(b.d,55,225));
  });
  Object.assign(report,{factor:n,pools:count,indoor,active:lamps.filter(l=>l.intensity>0).length});
 };
}
export // Compact only dynamic instance buffers. The source matrices stay immutable for subsequent views.
function campusVisibility(T,scene,cam,frustum){
 const cache=new WeakMap(),p=new T.Vector3(),d=new T.Vector3(),f=new T.Frustum(),s=new T.Sphere(),lastDir=new T.Vector3();
 const lastPos=new T.Vector3(Infinity,0,Infinity);let lastSize=0,lastBudget32=-1;
 const room=()=>cam.position.x>2400&&cam.position.z>2400;
 return function(){
  cam.getWorldDirection(d);
  const bd=scene.userData.qualityBudget32,sig=(bd?.step||0)*1024+Math.round(cam.fov*2);
  if(lastBudget32===sig&&lastPos.distanceToSquared(cam.position)<5&&lastDir.dot(d)>.9995&&lastSize===cam.aspect)return;
  lastBudget32=sig;lastSize=cam.aspect;lastPos.copy(cam.position);lastDir.copy(d);
  f.copy(frustum);scene.traverse(m=>{
   if(!m.isInstancedMesh||!m.instanceMatrix)return;
   const name=m.name,lake=name.startsWith('Lake18 / '),landmark=lake||/^V11 \/ public landscape |^问渠|^风化石砌/.test(name),tree=/^(Tree trunks|Campus evergreen|Outer woodland|Garden22 |Leaf canopy)/.test(name),lamp=name.startsWith('Street /');
   if(!tree&&!lamp&&!landmark)return;
   let src=cache.get(m);
   if(!src){src={mm:m.instanceMatrix.array.slice(),rgb:m.instanceColor?.array.slice(),n:m.count};cache.set(m,src);m.frustumCulled=false}
   const a=src.mm,b=m.instanceMatrix.array,rgb=m.instanceColor?.array;let count=0;
   const shadow=name.startsWith('Leaf'),far=name.startsWith('Outer'),branch=name.startsWith('Tree');
   for(let i=0;i<src.n&&!room();i++){
    let j=i*16;s.center.set(a[j+12],a[j+13],a[j+14]);s.radius=landmark?Math.max(12,Math.hypot(...a.subarray(j,j+12))):far?27:11;
    if(!f.intersectsSphere(s))continue;
    const sq=s.center.distanceToSquared(cam.position);
    if(bd){
      const range=bd.activeFoliage||bd.foliage;
      if(shadow&&sq>(bd.activeShadow||bd.shadow)**2)continue;
      if(!far&&tree&&sq>range*range)continue;
      if((lamp||landmark)&&sq>Math.min(bd.limit,range*1.54)**2)continue;
    }
    if(m.userData.distanceLimit&&sq>m.userData.distanceLimit**2)continue;
    if(cam.position.y<42){
     if(lake){
      if((name.endsWith('clips')||name.endsWith('hubs'))&&sq>68*68)continue;
      if((name.endsWith('lily')||name.endsWith('sedge'))&&sq>134*134)continue;
      if((name.endsWith('stone')||name.endsWith('grove'))&&sq>186*186&&i%3)continue;
      if(!name.endsWith('grove')&&sq>295*295)continue;
     }
     if(landmark&&sq>180*180&&Math.hypot(...a.subarray(j,j+12))<.55)continue;
     if(shadow&&sq>170*170)continue;
     if(lamp&&sq>425*425)continue;
     if(branch&&sq>120*120&&m.userData.forked&&i%3!==0)continue;
     if(name.startsWith('Campus')&&sq>170*170&&i%(m.userData.lobes||4)!==0)continue;
    }
    for(let k=0;k<16;k++)b[count*16+k]=a[j+k];
    if(rgb)for(let k=0;k<3;k++)rgb[count*3+k]=src.rgb[i*3+k];
    count++;
   }
   m.count=count;m.instanceMatrix.needsUpdate=true;if(rgb)m.instanceColor.needsUpdate=true;
  });
 };
}
