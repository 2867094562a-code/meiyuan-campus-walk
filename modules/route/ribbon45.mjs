// Keep route dashes on the same terrain facets as the coloured pavement.
// Grade22.putGround applies Y once, after scene construction.
export function ribbon45(out,grade,x,z,X,Z,nx,nz){
 const emit=(a,b,c)=>out.push(a[0],.032,a[1],b[0],.032,b[1],c[0],.032,c[1]);
 const corners=[[x+nx,z+nz],[X+nx,Z+nz],[X-nx,Z-nz],[x-nx,z-nz]];
 const face=grade?.find(x,z);
 if(!grade||corners.every(p=>grade.find(...p)===face)){
  emit(corners[0],corners[1],corners[2]);emit(corners[0],corners[2],corners[3]);return
 }
 const rx=Math.abs(nx),rz=Math.abs(nz);
 const rings=grade.facets25(Math.min(x,X)-rx,Math.min(z,Z)-rz,Math.max(x,X)+rx,Math.max(z,Z)+rz);
 for(const ring of rings){
  let q=ring.map(([u,,v])=>[u,v]);
  for(let j=0;j<4&&q.length;j++){
   const [a,b]=corners[j],[c,d]=corners[(j+1)%4];
   const side=([u,v])=>(d-b)*(u-a)-(c-a)*(v-b);
   const cut=[];let p=q.at(-1),f=side(p);
   for(const t of q){
    const g=side(t);
    if(f*g<0){const k=f/(f-g);cut.push([p[0]+k*(t[0]-p[0]),p[1]+k*(t[1]-p[1])])}
    if(g>=0)cut.push(t);p=t;f=g
   }
   q=cut
  }
  for(let j=1;j<q.length-1;j++)emit(q[0],q[j+1],q[j])
 }
}
