import {attachWindows44} from './window44.mjs';
export function streamRooms36(T,S,scene,renderer,cells,cache,load,st){
 const windows44=attachWindows44(T,S,scene,cells),running=new Set(),preload=new WeakSet(),trace=[];
 const ui=scene.userData;let tick=-1000,prior=0,lastX=0,lastZ=0,active=null,focus=null,primeCount=0,begun=false;
 const stats=()=>({prefetched:primeCount,cache:cache.size,visible:active?.id||null,windows:windows44.rows.filter(o=>o.u.x>.01).length,built:windows44.rows.length,panes:windows44.stats(),trace:trace.slice(-10)});
 const add=(x)=>{trace.push(x);if(trace.length>16)trace.shift()};
 const schedule=cb=>typeof requestIdleCallback==='function'?requestIdleCallback(cb,{timeout:100}):setTimeout(cb,5);
 const primed=(id,ix,cam)=>{
  const key=id+'/'+ix;if(running.has(key)||(cache.has(key)&&preload.has(cache.get(key).group)))return;
  running.add(key);const begin=performance.now();
  schedule(()=>{
   try{
    if(focus!==id||S.aerial45||(!S.shown44&&(cam.position.y<-.25||cam.position.y>=4.3)))return;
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
 function step(cam,rec,playing){
  const now=performance.now(),x=cam.position.x,z=cam.position.z;
  if(!renderer||typeof document==='undefined')return;
  if(playing)begun=true;if(!begun)return;
  const delta=Math.max(.002,(now-prior)/1000),speed=Math.min(8,Math.hypot(x-lastX,z-lastZ)/delta);
  lastX=x;lastZ=z;prior=now;
  // Invalidate pending idle work and previously visible cached rooms on the
  // first airborne frame, including a vertical move within the 110 ms throttle.
  if(S.aerial45||(!rec&&(cam.position.y<-.25||cam.position.y>=4.3))){
   focus=null;tick=-1000;
   if(active?.group)active.group.visible=false;
   active=null;S.approach44=null;
   windows44.update(cam,null,null,delta,playing);
   return
  }
  if(now-tick>110||rec&&rec.id!==focus){
   tick=now;let best=Infinity,pick=null;
   for(const {h,exteriorOnly44}of cells.values()){
    if(exteriorOnly44)continue;
    if(!h.door||h.v9OutdoorOpenSky)continue;
    const dist=Math.hypot(x-h.door.p[0],z-h.door.p[1]);
    if(dist<best){best=dist;pick=h}
   }
   focus=rec?.id||((best<19+speed*2.4)?pick?.id:null);
   if(focus&&cells.has(focus))primed(focus,rec?.index||0,cam);
  }
  const cb=cells.get(focus),near=cb?.h?.door,distance=near?Math.hypot(x-near.p[0],z-near.p[1]):1e5;
  const nextRoom=rec||((near&&distance<(focus==='A01'?22:13))?(cb.publicGround?load(focus,0):cache.get(focus+'/0')):null);
  if(active&&active.group!==nextRoom?.group&&!active.public)active.group.visible=false;
  if(nextRoom?.group)nextRoom.group.visible=true;
  active=nextRoom;S.approach44=nextRoom;
  windows44.update(cam,rec,active,delta,playing)
 }
 return {step,stats,segments:id=>windows44.stats().find(k=>k.id===id)}
}
