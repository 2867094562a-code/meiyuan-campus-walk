// Screen-space simplification for distant facades, while open channels retain a closed section.
let spans=null;
export async function prepareScreen(){
 const res=await fetch(new URL('./data/screen21.json',import.meta.url));if(!res.ok)throw Error('格栅分组索引不可用');spans=await res.json()
}
function reduceScreen(indices,allowed,keep,stride){
 const I=k=>indices?indices[k]:k;
 const ring=(j,end=false)=>(end?[5,2,8,17]:[0,1,7,12]).map(a=>I(j*3+a));
 const quad=(a,b,c,d)=>keep.push(a,b,c,a,c,d);
 let made=0;
 for(const [first,n] of spans){
  for(let i=first;i<first+n*6;i++)allowed[i]=0;
  let A=ring(first);
  quad(...A);
  for(let i=0;i<n;i+=stride){
   const B=ring(first+6*(Math.min(n,i+stride)-1),true);
   for(let f=0;f<4;f++)quad(A[f],A[(f+1)%4],B[(f+1)%4],B[f]);
   A=B;made++
  }
  quad(A[3],A[2],A[1],A[0])
 }
 return made
}
export function detailLevels(T,samples,camera,renderer,scene){
 const byRoot=new WeakMap(),prior32=new WeakMap(),meter=new T.Vector2();
 const stats=scene.userData.distanceDetails={objects:0,omitted:0,profiles:0};
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3(),cross=new T.Vector3();
 function reduced(m,tier){
  const g=m.geometry,v=g.getAttribute('position'),ix=g.index?.array,n=ix?.length??v.count;
  if(n<960||g.groups.length||g.drawRange.start||Number.isFinite(g.drawRange.count))return;
  const keep=[],allow=new Uint8Array(n/3).fill(1);
  const known=spans&&m.name==='L01_screen_glass_soffit_roof';
  const profiles=known?reduceScreen(ix,allow,keep,tier===2?6:4):0;
  const width=tier===2?.224:.119;
  for(let j=0;j<n;j+=3){
   if(!allow[j/3])continue;
   const ia=ix?ix[j]:j,ib=ix?ix[j+1]:j+1,ic=ix?ix[j+2]:j+2;
   a.fromBufferAttribute(v,ia);b.fromBufferAttribute(v,ib);c.fromBufferAttribute(v,ic);
   ab.subVectors(b,a);ac.subVectors(c,a);cross.crossVectors(ab,ac);
   const longest=Math.max(ab.lengthSq(),ac.lengthSq(),b.distanceToSquared(c));
   if(longest>108||cross.lengthSq()>width*width*longest)keep.push(ia,ib,ic)
  }
  if(keep.length>n*.95||!keep.length)return;
  const t=new T.BufferGeometry();for(const name of Object.keys(g.attributes))t.setAttribute(name,g.attributes[name]);
  t.setIndex(keep);t.boundingSphere=g.boundingSphere;t.boundingBox=g.boundingBox;
  return {t,saved:(n-keep.length)/3,profiles}
 }
 return function(root,bounds){
  const pixels=renderer.getDrawingBufferSize(meter).y*.5/Math.tan(camera.fov*Math.PI/360);
  const dist=bounds.distanceToPoint(camera.position),B=scene.userData.qualityBudget32;
  const prev=prior32.get(root),idx=B?.tier??2;
  const interior=B?.blend||0,rate=(B?.lodScale||1)*(1-.676*interior);
  let a1=Math.max(144,pixels*.245)*rate,a2=Math.max(272,pixels*.49)*rate;
  if(prev===2)a2*=.89;if(prev===1||prev===2)a1*=.86;
  const tier=dist<18?0:dist>a2?2:dist>a1?1:0;prior32.set(root,tier);
  if(B)B.lod[tier]++;

  let cache=byRoot.get(root);
  if(!cache&&tier){
   cache=[];
   root.traverse(m=>{
    if(m.userData.closedVolume25||m.userData.artReturn||!m.isMesh||m.isInstancedMesh||!m.geometry||m.userData.v9Glazing||m.material.transparent||m.material.map||m.isSkinnedMesh)return;
    cache.push({m,full:m.geometry,levels:[]})
   });
   byRoot.set(root,cache)
  }
  if(cache)for(const {m,full,levels} of cache){
   m.geometry=full;if(!tier)continue;
   if(levels[tier]===undefined)levels[tier]=reduced(m,tier)||null;
   const r=levels[tier];
   if(r){m.geometry=r.t;stats.objects++;stats.omitted+=r.saved;stats.profiles+=r.profiles}
  }
 }
}
