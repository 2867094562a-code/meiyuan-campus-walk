// Slice already-triangulated indoor slabs in local lift space, retaining colour and winding.
// Only the aperture intersects a shaft. Terrain, plan data and circulation masks stay intact.
export function fitShaft36(T,scene,c){
 const target=scene?.getObjectByName?.('V7/interior/'+c.id);
 if(!target?.geometry||target.userData.shaft36)return;
 const g=target.geometry,p=g.attributes.position.array,k=g.attributes.color.array;
 const P=[],C=[],u=(x,z)=>(x-c.center[0])*c.fz-(z-c.center[1])*c.fx,v=(x,z)=>(x-c.center[0])*c.fx+(z-c.center[1])*c.fz;
 let sliced=0,covered=0;
 const out=poly=>{for(let j=1;j+1<poly.length;j++){
  const a=poly[0],b=poly[j],d=poly[j+1];
  if(Math.abs((b[0]-a[0])*(d[2]-a[2])-(b[2]-a[2])*(d[0]-a[0]))<1e-9)continue;
  for(const q of [a,b,d]){P.push(q[0],q[1],q[2]);C.push(q[3],q[4],q[5])}
 }};
 const bounds=[[6,1,.925],[6,-1,.925],[7,1,.891],[7,-1,.895]];
 for(let i=0;i<p.length;i+=9){
  // The only affected faces are the two horizontal sides of each floor.
  if(Math.abs(p[i+1]-p[i+4])+Math.abs(p[i+1]-p[i+7])>.0001||!c.floors.slice(1).some(y=>Math.abs(y-p[i+1])<.001||Math.abs(y-p[i+1]-.16)<.001)){
   for(let j=i;j<i+9;j++){P.push(p[j]);C.push(k[j])}
   continue
  }
  let poly=[i,i+3,i+6].map(j=>[p[j],p[j+1],p[j+2],k[j],k[j+1],k[j+2],u(p[j],p[j+2]),v(p[j],p[j+2])]);
  if(bounds.some(([i,s,h])=>poly.every(q=>s*q[i]>=h))){out(poly);continue}
  const pending=[];
  for(const [m,s,h]of bounds){
   const keep=[],tail=[];
   for(let j=0;j<poly.length;j++){
    const a=poly[j],b=poly[(j+1)%poly.length],ea=s*a[m]-h,eb=s*b[m]-h;
    (ea<=0?keep:tail).push(a);
    if((ea<=0)!==(eb<=0)){const mid=a.map((v,k)=>v+(b[k]-v)*ea/(ea-eb));keep.push(mid);tail.push(mid)}
   }
   pending.push(tail);poly=keep
  }
  for(const a of pending)out(a);
  if(poly.length>=3){
   sliced++;
   covered+=Math.abs(poly.reduce((sum,a,i)=>{const b=poly[(i+1)%poly.length];return sum+a[6]*b[7]-a[7]*b[6]},0))/2;
  }
 }
 const cut={id:c.id,sliced,before:p.length/9,after:P.length/9,cutArea:+covered.toFixed(4),storeys:c.floors.length};
 if(P.length&&sliced){
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.deleteAttribute('normal');g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
 }
 target.userData.shaft36=cut;return cut
}
