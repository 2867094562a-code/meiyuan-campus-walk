// Split hard terrace boundaries before triangulating a footprint. The west
// stair and B1 have different datums on opposite sides of the same riser.
// Use the adjacent representable coordinates to avoid bridging the riser.
function stampGround54(grade,x,z,r,xyz){
 const U=x-r,V=x+r,A=z-r,B=z+r;
 const terrace=U<158.4&&V>36.31&&B>21.68&&A<115;
 function span(low,high,steps){
  const edges=[low,...steps.filter(k=>k>low&&k<high),high];
  return edges.slice(1).map((v,j)=>[edges[j]+(j?.00002:0),v-(j<edges.length-2?.00002:0)])
 }
 const xs=terrace?span(U,V,[36.31,61.85,85.22,146.35,158.4]):[[U,V]];
 const zs=terrace?span(A,B,[21.68,39.8,60.5,62.22,66.06,76.4,98.38,115]):[[A,B]];
 function midpoint(a,b){
  const u=Math.fround((a[0]+b[0])*.5),v=Math.fround((a[2]+b[2])*.5);
  return [u,grade.at(u,v),v]
 }
 const error=(a,b,m)=>Math.abs((a[1]+b[1])*.5-m[1]);
 function tri(a,b,c,fit,level=0){
  if(fit){
   const ab=midpoint(a,b),bc=midpoint(b,c),ca=midpoint(c,a);
   const gap=Math.max(error(a,b,ab),error(b,c,bc),error(c,a,ca));
   if(gap>.00072&&level<8){
    tri(a,ab,ca,true,level+1);tri(ab,b,bc,true,level+1);
    tri(ca,bc,c,true,level+1);tri(ab,bc,ca,true,level+1);
    return
   }
  }
  for(const p of [a,b,c])xyz.push(p[0],p[1]+.038,p[2])
 }
 for(const [l,h] of xs)for(const [n,s] of zs){
  const fit=terrace&&l>36.31&&s>21.68;
  for(const ring of grade.facets25(l,n,h,s))
   for(let k=1;k<ring.length-1;k++)tri(ring[0],ring[k+1],ring[k],fit)
 }
}
// Each patch is cut by the same TIN edges as the walkable ground. The
// footprint stretches in UV space only, so rain cannot bend it off a ridge.
export function lightPools45(T,scene,grade,points,material){
 const xyz=[],patches=[];
 for(const [x,,z,size] of points){
  const radius=size*.71,start=xyz.length/3;
  stampGround54(grade,x,z,radius,xyz);
  patches.push({x,z,size,start,end:xyz.length/3})
 }
 const geo=new T.BufferGeometry(),uv=new T.BufferAttribute(new Float32Array(xyz.length/3*2),2);
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 geo.setAttribute('uv',uv.setUsage(T.DynamicDrawUsage));
 const index=new T.BufferAttribute(new Uint32Array(xyz.length/3),1).setUsage(T.DynamicDrawUsage);
 geo.setIndex(index);geo.setDrawRange(0,0);
 const mesh=new T.Mesh(geo,material);
 mesh.name='Pools of light';mesh.renderOrder=3;mesh.userData.absolute22=true;
 mesh.userData.patches45=patches;mesh.visible=false;scene.add(mesh);
 // Cache the active index order and update only UV spans that can
 // contribute to this frame. Positions and grade-cut triangles never change.
 const order=new Int32Array(patches.length).fill(-1);
 let previous=0,count=0,slot=0,indexDirty=false,uvDirty=false;
 function begin(){count=slot=0;indexDirty=uvDirty=false}
 function include(i,c,wet){
  const patch=patches[i],{x,z,size,start,end}=patch;
  if(order[slot]!==i||patch.offset!==count){
   order[slot]=i;patch.offset=count;indexDirty=true;
   for(let j=start;j<end;j++)index.array[count+j-start]=j
  }
  slot++;count+=end-start;
  if(patch.cx===c.x&&patch.cz===c.z&&patch.wet===wet)return;
  patch.cx=c.x;patch.cz=c.z;patch.wet=wet;
  const dx=c.x-x,dz=c.z-z,a=Math.atan2(dx,dz),co=Math.cos(a),si=Math.sin(a);
  const w=size*(1-.17*wet),d=size*(1+.42*wet);
  for(let j=start;j<end;j++){
   const u=xyz[3*j]-x,v=xyz[3*j+2]-z;
   uv.setXY(j,.5+(u*co-v*si)/w,.5-(u*si+v*co)/d);
  }
  uvDirty=true;
  uv.addUpdateRange(start*2,2*(end-start))
 }
 function finish(){
  if(slot<previous)order.fill(-1,slot,previous);
  previous=slot;
  mesh.visible=count>0;geo.setDrawRange(0,count);
  if(uvDirty)uv.needsUpdate=true;
  if(indexDirty){
   index.clearUpdateRanges();index.addUpdateRange(0,count);index.needsUpdate=true
  }
 }
 return {begin,include,finish}
}
