// Local game scenery only. Proxy geometry is visual; occupancy and navigation use authoritative room data.
export function streamRooms36(T,S,scene,renderer,cells,cache,load,st){
 const halls=[],queue=[],running=new Set(),preload=new WeakSet(),built=new Map(),trace=[];
 const ui=scene.userData;let tick=-1000,prior=0,lastX=0,lastZ=0,active=null,focus=null,primeCount=0,held=null,job=false;
 const stats=()=>({prefetched:primeCount,cache:cache.size,visible:active?.id||null,windows:halls.reduce((v,o)=>v+Number(!!o.mesh.visible),0),built:built.size,trace:trace.slice(-10)});
 const add=(x)=>{trace.push(x);if(trace.length>16)trace.shift()};
 const schedule=cb=>typeof requestIdleCallback==='function'?requestIdleCallback(cb,{timeout:100}):setTimeout(cb,5);
 const primed=(id,ix,cam)=>{
  const key=id+'/'+ix;if(running.has(key)||(cache.has(key)&&preload.has(cache.get(key).group)))return;
  running.add(key);const begin=performance.now();
  schedule(()=>{
   try{
    if(focus!==id)return;
    const rec=load(id,ix),o=rec?.group;if(!o||preload.has(o))return;
    preload.add(o);primeCount++;
    add({id,ix,stage:'room',ms:+(performance.now()-begin).toFixed(2)});
    const bake=o.prime34?.();
    if(renderer) {
     try{
      const ready=renderer.compileAsync?.(o,cam,scene);
      ready?.then(()=>add({id,ix,stage:'program',ms:+(performance.now()-begin).toFixed(2)})).catch(()=>add({id,ix,stage:'compile deferred'}))
     }catch{add({id,ix,stage:'compile deferred'})}
    }
    bake?.then(()=>add({id,ix,stage:o.zone34?.status,ms:+(performance.now()-begin).toFixed(2)}))
   }finally{running.delete(key)}
  })
 };
 // Render three real depth layers behind window bands. No external images or private room data.
 function facade(h){
  if(built.has(h.id)||h.v9OutdoorOpenSky)return;
  built.set(h.id,true);
  const ring=h.ring,N=h.levels;if(!ring||!N||N<2||h.height<5)return;
  const bays=[],pos=[],colors=[],indices=[],c=new T.Color(),pad=S.grade22.pads[h.id]??0;
  const inside=(x,z)=>{let on=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const a=ring[i],b=ring[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])on=!on
  }return on};
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length];
   const L=Math.hypot(u-x,v-z);if(L<4)continue;
   const tx=(u-x)/L,tz=(v-z)/L,side=inside((u+x)/2-tz*.15,(v+z)/2+tx*.15)?1:-1,nx=-tz*side,nz=tx*side;
   const step=L/Math.max(1,Math.round(L/4.8));
   for(let j=0;j<Math.floor(L/step+.01);j++){
    const cx=x+tx*(j+.5)*step,cz=z+tz*(j+.5)*step,W=Math.min(2.6,step*.46);
    if(![-W,W].every(f=>inside(cx+tx*f+nx*2.82,cz+tz*f+nz*2.82)&&inside(cx+tx*f+nx*.65,cz+tz*f+nz*.65)))continue;
    function quad(ax,bx,y1,y2,f1,f2,color,lum){
     const b=pos.length/3;c.set(color).multiplyScalar(lum);
     for(const [l,y,k]of [[ax,y1,f1],[bx,y1,f2],[bx,y2,f2],[ax,y2,f1]]){
      pos.push(cx+tx*l+nx*k,pad+y,cz+tz*l+nz*k);colors.push(c.r,c.g,c.b,1)
     }indices.push(b,b+1,b+2,b,b+2,b+3)
    }
    const dy=h.height/N;
    const entry=h.door,front=entry?.n,rx=entry?cx-entry.p[0]:0,rz=entry?cz-entry.p[1]:0;
    const jamb=entry?Math.abs(rx*front[1]-rz*front[0]):Infinity;
    const onFace=entry&&Math.abs(rx*front[0]+rz*front[1])<1.8&&Math.abs(tx*front[0]+tz*front[1])<.15;
    for(let level=0;level<N;level++){
     if(!level&&onFace&&jamb<W+Math.max(1.88,entry.w*.5+.24))continue;
     const start=colors.length;
     const px=cx+nx*1.85,pz=cz+nz*1.85;
     const y=h.id==='A01'?(h.levelYs?.[level]??level*dy):level*dy,t=((j*47+i*11+level*41+h.id.charCodeAt(2))%13),b=.48+.044*t;
     const pitch=h.id==='A01'?((h.levelYs?.[level+1]??h.height)-y):dy;
     const high=y+Math.min(pitch-.24,3.05);
     // The fixed lobby provides its own depth. Do not put a fake shelf in front of it.
     const side=entry?rx*front[1]-rz*front[0]:0;
     if(!level&&onFace&&h.id==='A01'&&side>-9.50&&side<.84)continue;
     quad(-W,W,y+.2,high,2.76,2.76,t%3===1?0x9d9c8a:0x858b83,b);
     quad(-W,-W+.03,y+.2,high,.78,2.76,0x4f605d,b);
     quad(-W,W,y+.70,y+.85,1.26,1.26,0x8a7358,b);
     if(t%3!==0)quad(-W*.55,W*.18,y+.83,y+1.36,1.61,1.61,0x314650,b);
     if(t%2===0)quad(.65*W,W,y+.2,high-.55,2.03,2.03,0x554f46,b);
     if(t%4===0)quad(-.63*W,.6*W,high-.41,high-.33,2.05,2.05,0xffe4ae,.85);
     // Jamb return, reveal shadow, shelf and room ceiling. Farthest layer is
     // occluded when a real room is visible. The side layers carry depth.
     quad(W-.027,W,y+.195,high,2.75,.84,0x686e65,b*.91);
     quad(-W,W,high-.26,high,2.728,2.728,0x5e655a,b);
     if(t%3!==1){
      quad(-.87*W,-.59*W,y+.29,y+1.75,1.96,1.96,0x85694e,b);
      for(let k=0;k<3;k++)quad(-.83*W,-.63*W,y+.45+k*.41,y+.74+k*.41,1.94,1.94,0x454b45,b)
     }
     bays.push({start,end:colors.length,level,px,pz,alpha:1,coverage:null,owns:false,
       offset:Math.min(1,jamb/17),right:onFace&&rx*front[1]-rz*front[0]>0});
    }
   }
  }
  if(!indices.length)return;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,4).setUsage(T.DynamicDrawUsage));g.setIndex(indices);g.computeBoundingSphere();
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false});mat.forceSinglePass=true;
  const mesh=new T.Mesh(g,mat);mesh.userData.absolute22=true;mesh.name='V36 / window depth / '+h.id;mesh.renderOrder=-4;mesh.visible=false;scene.add(mesh);const daily={id:h.id,counts:Array(N).fill(0),right:0,mask:0,kept:0,coverage:0};
  for(const b of bays){daily.counts[b.level]++;if(b.right&&b.level===0)daily.right++}
  halls.push({h,mesh,bays,daily});
 }
 function next(){if(job||!queue.length)return;job=true;schedule(()=>{job=false;facade(queue.shift());if(queue.length)next()})}
 function step(cam,rec,playing){
  const now=performance.now(),x=cam.position.x,z=cam.position.z;
  if(!renderer||typeof document==='undefined'||!playing)return;
  const delta=Math.max(.002,(now-prior)/1000),speed=Math.min(8,Math.hypot(x-lastX,z-lastZ)/delta);
  lastX=x;lastZ=z;prior=now;
  if(now-tick>110){
   tick=now;let best=Infinity,pick=null;
   for(const {h}of cells.values()){
    if(!h.door||h.v9OutdoorOpenSky)continue;
    const dist=Math.hypot(x-h.door.p[0],z-h.door.p[1]);
    if(dist<best){best=dist;pick=h}
   }
   focus=rec?.id||((best<19+speed*2.4)?pick?.id:null);
   if(focus&&cells.has(focus))primed(focus,rec?.index||0,cam);
   if(!built.size&&!queue.length){
    queue.push(...[...cells.values()].map(c=>c.h).sort((a,b)=>Math.hypot(a.c[0]-x,a.c[1]-z)-Math.hypot(b.c[0]-x,b.c[1]-z)));next()
   }
  }
  const cb=cells.get(focus),near=cb?.h?.door,distance=near?Math.hypot(x-near.p[0],z-near.p[1]):1e5;
  const nextRoom=rec||((near&&distance<(focus==='A01'?22:13))?(cb.publicGround?load(focus,0):cache.get(focus+'/0')):null);
  if(active&&active.group!==nextRoom?.group&&!active.public)active.group.visible=false;
  if(nextRoom?.group)nextRoom.group.visible=true;
  active=nextRoom;
  for(const {h,mesh,bays,daily}of halls){
   const ds=Math.hypot(h.c[0]-x,h.c[1]-z),lim=ui.qualityBudget32?.tier===0?96:174;
   const a=cam.position.y>h.height+2?0:Math.min(1,Math.max(0,(lim-ds)/25));
   mesh.material.opacity+=Math.min(1,delta*8)*(a-mesh.material.opacity);
   mesh.visible=mesh.material.opacity>.013;
   if(!mesh.visible)continue;
   const loaded=active?.id===h.id&&active.group?.visible&&active.group?.zone34?.status!=='pending'?active:null;
   if(!loaded&&!daily.coverage)continue;
   const attr=mesh.geometry.attributes.color,rgba=attr.array;
   let dirty=false,mask=0,kept=0,coverage=0;
   for(const b of bays){
     let target=1;
     if(loaded&&loaded.index===b.level){
       if(b.coverage!==loaded.placement){
         b.coverage=loaded.placement;
         b.owns=!!loaded.placement?.containsWorld?.(b.px,b.pz,1.43);
       }
       // Clear the interior sightline only while the player is inside.
       // Exterior bays outside the loaded room and all other floors persist.
       if(h.id==='A01'){
         // Fade only the window span that the already displayed room is replacing.
         // Spans outside it keep their background depth until approached in person.
         const d=Math.hypot(x-b.px,z-b.pz);
         target=b.owns?T.MathUtils.smoothstep(d,6.6,13.8):T.MathUtils.smoothstep(d,3.9,8.4);
       }else if(rec?.id===h.id)target=0;
       else if(b.owns)target=T.MathUtils.smoothstep(distance,4.5+3*b.offset,10.1+2.52*b.offset);
     }
     if(target<.995)mask++;else kept++;
     const diff=target-b.alpha;
     if(Math.abs(diff)>.00001){
       b.alpha=((h.id!=='A01'&&rec?.id===h.id)||Math.abs(diff)<.009)?target:b.alpha+diff*Math.min(h.id==='A01'?.34:1,delta*12);
       for(let k=b.start+3;k<b.end;k+=4)rgba[k]=b.alpha;
       dirty=true
     }
     if(b.alpha<.99999)coverage++;
   }
   if(dirty)attr.needsUpdate=true;
   daily.coverage=coverage;daily.mask=mask;daily.kept=kept;
   daily.detail=loaded?.index??-1;
  }
 }
 return {step,stats,segments:id=>halls.find(k=>k.h.id===id)?.daily}
}
