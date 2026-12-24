// The campus shells and the furnished rooms were built with different floor anchors.
// Subtract only the usable volume of the occupied game room. Keep the complete exterior,
// all door and stair solids, and every other floor. Generated attributes incl. AO are
// barycentrically interpolated at cuts. No depth override and no material/alpha changes.
export function zone44(T,h,rec){
 if(!h||!rec||rec.public||h.id!==rec.id||['X02','W02','X03','X04','X05'].includes(h.id))return null;
 const p=rec.placement,bd=rec.features?.bounds||p.bounds;
 if(!p?.center||!Array.isArray(bd)||!Number.isFinite(p.yaw))return null;
 const entry=h.levelYs[rec.index],top=Math.min(h.levelYs[rec.index+1]??h.height,entry+3.14)-.012;
 if(!Number.isFinite(entry)||top-entry<1.88)return null;
 return {key:h.id+'/'+rec.index,h,frame:new T.Matrix4().makeRotationY(p.yaw).setPosition(p.center[0],0,p.center[1]).invert(),
  limits:[bd[0]-.024,bd[2]+.024,entry+.014,top,bd[1]-.024,bd[3]+.024]}
}
export function intersect44(T,g,matrix,zone) {
 if(!g?.attributes?.position||!zone)return null;
 const A=zone.limits,X=new T.Matrix4().multiplyMatrices(zone.frame,matrix).elements;
 const attr=g.attributes.position,N=attr.count,index=g.index?.array,n=index?.length??N;
 const xyz=new Float32Array(N*3),bits=new Uint8Array(N);
 let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity,zmin=Infinity,zmax=-Infinity;
 for(let i=0,j=0;i<N;i++,j+=3){
  const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
  const u=xyz[j]=X[0]*x+X[4]*y+X[8]*z+X[12],v=xyz[j+1]=X[1]*x+X[5]*y+X[9]*z+X[13],w=xyz[j+2]=X[2]*x+X[6]*y+X[10]*z+X[14];
  bits[i]=(u<=A[0]?1:u>=A[1]?2:0)|(v<=A[2]?4:v>=A[3]?8:0)|(w<=A[4]?16:w>=A[5]?32:0);
  xmin=Math.min(u,xmin);xmax=Math.max(u,xmax);ymin=Math.min(v,ymin);ymax=Math.max(v,ymax);zmin=Math.min(w,zmin);zmax=Math.max(w,zmax)
 }
 if(xmin>=A[1]||xmax<=A[0]||ymin>=A[3]||ymax<=A[2]||zmin>=A[5]||zmax<=A[4])return null;
 const keep=[],extra=[],groups=[],clip=[];
 const add=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t,p[3]+(q[3]-p[3])*t,p[4]+(q[4]-p[4])*t];
 const src=(i,a,b)=>[xyz[i*3],xyz[i*3+1],xyz[i*3+2],a,b];
 const nonzero=(p,q,t)=>{
   const u=q[0]-p[0],v=q[1]-p[1],w=q[2]-p[2],a=t[0]-p[0],b=t[1]-p[1],c=t[2]-p[2];
   return (v*c-w*b)**2+(w*a-u*c)**2+(u*b-v*a)**2>2e-17
 };
 let start=0,gi=0;
 const stop=group=>{if(keep.length>start)groups.push({start,count:keep.length-start,materialIndex:group.materialIndex});start=keep.length};
 for(let i=0;i<n;i+=3){
  while(gi<g.groups.length&&g.groups[gi].start+g.groups[gi].count<=i)stop(g.groups[gi++]);
  const a=index?index[i]:i,b=index?index[i+1]:i+1,c=index?index[i+2]:i+2;
  if(bits[a]&bits[b]&bits[c]){keep.push(a,b,c);continue}
  if(!(bits[a]|bits[b]|bits[c])){clip.push(i/3);continue}
  let q=[src(a,1,0),src(b,0,1),src(c,0,0)],parts=[];
  for(let k=0;k<6&&q.length>=3;k++){
   const ax=k>>1,m=(k&1)?-1:1,h=A[k],left=[],right=[];
   let p=q[q.length-1],d=(p[ax]-h)*m;
   for(const pt of q){
    const dx=(pt[ax]-h)*m;
    if((d>0)!==(dx>0)){
     const edge=add(p,pt,d/(d-dx));edge[ax]=h;left.push(edge);right.push(edge)
    }
    (dx>0?left:right).push(pt);p=pt;d=dx
   }
   if(right.length>=3)parts.push(right);q=left
  }
  if(q.length<3||!q.slice(2).some((t,j)=>nonzero(q[0],q[j+1],t))){keep.push(a,b,c);continue}
  clip.push(i/3);
  const map=new Map(),id=p=>{
   if(p[3]===1)return a;if(p[4]===1)return b;if(p[3]===0&&p[4]===0)return c;
   if(map.has(p))return map.get(p);
   const k=N+extra.length;extra.push([a,b,c,p[3],p[4]]);map.set(p,k);return k
  };
  for(const poly of parts)for(let z=2;z<poly.length;z++)if(nonzero(poly[0],poly[z-1],poly[z]))keep.push(id(poly[0]),id(poly[z-1]),id(poly[z]));
 }
 if(!clip.length)return null;
 if(gi<g.groups.length)stop(g.groups[gi]);
 const geo=new T.BufferGeometry();
 for(const [k,a]of Object.entries(g.attributes)){
  const size=a.itemSize;
  const output=new a.array.constructor((N+extra.length)*size);output.set(a.array);
  let j=N*size;const integer=!(output instanceof Float32Array||output instanceof Float64Array);
  for(const [ia,ib,ic,u,v] of extra)for(let d=0;d<size;d++){
    const val=a.array[ia*size+d]*u+a.array[ib*size+d]*v+a.array[ic*size+d]*(1-u-v);output[j++]=integer?Math.round(val):val
  }
  geo.setAttribute(k,new T.BufferAttribute(output,size,a.normalized))
 }
 geo.setIndex(keep);geo.groups=groups;
 geo.boundingBox=g.boundingBox?.clone()??null;geo.boundingSphere=g.boundingSphere?.clone()??null;
 geo.userData.cut44={key:zone.key,changed:clip.length,added:extra.length,original:n/3,result:keep.length/3};
 return geo
}
export function clearance44(T,S,scene){
 let key='',zone=null,prepared=new Map(),swaps=[];
 const stats=scene.userData.roomFit44={room:'',meshes:0,cut:0,build:0,perObject:{}};
 const clear=()=>{for(const e of prepared.values())e?.dispose();prepared.clear();stats.meshes=stats.cut=stats.build=0;stats.perObject={}};
 function before(rec,ctl,live=true){
  // Spread rectangle tests across approach frames. Keep the original shell until the camera is inside.
  let quota=1;
  const k=rec&&!rec.public&&ctl?rec.id+'/'+rec.index:'';
  if(key!==k){clear();key=k;stats.room=key;zone=k?zone44(T,ctl.h,rec):null}
  if(!zone||!ctl||ctl.h.id!==rec.id)return;
  function visit(o){
   if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position)return;
   const g=o.geometry;
   if(!prepared.has(g)){
    if(!live&&quota--<=0)return;
    const start=performance.now(),p=intersect44(T,g,o.matrixWorld,zone);
    prepared.set(g,p);stats.build+=performance.now()-start;
    if(p){stats.meshes++;stats.cut+=p.userData.cut44.changed;stats.perObject[o.name||g.uuid]=p.userData.cut44.changed}
   }
   const cooked=prepared.get(g);
   if(cooked&&live){swaps.push([o,g]);o.geometry=cooked}
  }
  for(const root of [ctl.exterior44,ctl.resource?.group]){
   if(!root||(live&&!root.visible))continue;
   root.updateWorldMatrix(true,true);live?root.traverseVisible(visit):root.traverse(visit)
  }
 }
 function after(){for(const [o,g] of swaps)o.geometry=g;swaps.length=0}
 return {before,after}
}
