// Some reference shells include their own continuous floor skin, separate from
// the playable slab. Open just the internal well and its approach for the active
// interior. Discard temporary geometry on exit; preserve exterior and baked AO.
import {intersect44} from './fitted44.mjs';
export function shaftClearance45(T){
 let current=null,zone=null;
 const swapped=[],cache=new Map();
 function before(ctl){
  const h=ctl?.h;
  if(ctl!==current){
   for(const slot of cache.values())slot.cooked?.dispose();
   cache.clear();current=ctl;zone=null;
   if(h?.flights?.length&&(/^N\d\d$/.test(h.id)||h.id==='L01')){
    const {U,W}=h.flights[0].turn45,{c,a}=h.stair;
    zone={key:h.id+'/shaft',h,
     frame:new T.Matrix4().makeRotationY(-a).setPosition(c[0],0,c[1]).invert(),
     limits:[-U-1.62,U+.145,.018,h.levelYs.at(-1)+1.97,-W-.145,W+.145]}
   }
  }
  if(!zone)return;
  function visit(mesh){
   if(!mesh.isMesh||mesh.isInstancedMesh||!mesh.geometry?.attributes?.position)return;
   const g=mesh.geometry;
   let slot=cache.get(mesh);
   if(!slot||slot.source!==g){
    slot?.cooked?.dispose();
    const cooked=intersect44(T,g,mesh.matrixWorld,zone);
    cache.set(mesh,slot={source:g,cooked})
   }
   if(slot.cooked){swapped.push([mesh,g]);mesh.geometry=slot.cooked}
  }
  for(const root of [ctl.exterior44,ctl.resource?.group]){
   if(!root?.visible)continue;
   root.updateWorldMatrix(true,true);root.traverseVisible(visit)
  }
 }
 function after(){
  for(const [mesh,g] of swapped)mesh.geometry=g;
  swapped.length=0
 }
 return {before,after}
}
