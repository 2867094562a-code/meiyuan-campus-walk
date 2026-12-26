// Preserve the marked interactive station. In DJI_0124 17 s the dark roof
// meets the southern wing. Match both it and the counters to the same grade.
export function fitParcelRoof45(T,S,station){
 const H=S.grade22,house=S.layout.find(h=>h.id==='D21');
 if(!H?.at||!house)return null;
 const {width:W,depth:D,local,world,group}=station;
 const p=local(...house.ring[6]),q=local(...house.ring[7]),back=-D/2;
 const edge=x=>p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]);
 if(Math.abs(edge(0)-back+4.78)>.25)return null;
 // These positions were previously shifted as rigid objects, creating
 // six tenths of a metre of relief across a single horizontal floor.
 for(const m of group.children){
  if(!m.isMesh)continue;
  const {width:w,height:h,depth:d}=m.geometry.parameters;
  if(d&&(w>4||d>4)){
   m.geometry.dispose();
   m.geometry=new T.BoxGeometry(w,h,d,Math.ceil(w/.60),1,Math.ceil(d/.47))
  }
  if(m.name==='平顶')m.material.color.setHex(0x424f60);
  const a=m.geometry.attributes.position;
  for(let j=0;j<a.count;j++){
   const x=m.position.x+a.getX(j),z=m.position.z+a.getZ(j);
   a.setY(j,a.getY(j)+H.at(...world(x,z)))
  }
  m.geometry.computeVertexNormals();m.geometry.computeBoundingSphere();
  m.userData.absolute22=true;m.receiveShadow=true
 }
 const verts=[],rgb=[];
 const quad=(a,b,c,d,hex)=>{
  const clr=new T.Color(hex);
  for(const p of [a,b,c,a,c,d]){verts.push(...p);rgb.push(clr.r,clr.g,clr.b)}
 };
 const v=(x,t,y)=>[x,H.at(...world(x,t))+y,t];
 // Long runs projected onto the station's local frame. The rear return
 // follows the existing wall. Raised seams have no separate floor footprint.
 const span=W/94;
 for(let i=0;i<94;i++){
  const x=-W/2+span*i,X=x+span,lo=edge(x)-.12,hi=edge(X)-.12;
  for(let j=0;j<12;j++){
   const t=lo+(back-lo)*j/12,u=lo+(back-lo)*(j+1)/12,r=hi+(back-hi)*j/12,s=hi+(back-hi)*(j+1)/12;
   quad(v(x,t,3.49),v(x,u,3.49),v(X,s,3.49),v(X,r,3.49),0x424f60);
   quad(v(x,t,3.31),v(X,r,3.31),v(X,s,3.31),v(x,u,3.31),0x515e67);
   if(i===0)quad(v(x,t,3.31),v(x,u,3.31),v(x,u,3.49),v(x,t,3.49),0x405265);
   if(i===93)quad(v(X,r,3.31),v(X,s,3.31),v(X,s,3.49),v(X,r,3.49),0x405265)
  }
  for(let j=0;j<16;j++){
   const t=lo+(D/2-lo)*j/16,u=lo+(D/2-lo)*(j+1)/16,m=x+span*.5;
   quad(v(m-.034,t,3.489),v(m-.034,u,3.489),v(m,u,3.527),v(m,t,3.527),0x8494a0);
   quad(v(m,t,3.527),v(m,u,3.527),v(m+.034,u,3.489),v(m+.034,t,3.489),0x5c6f83)
  }
 }
 const m=new T.BufferGeometry();
 m.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 m.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 m.computeVertexNormals();m.computeBoundingSphere();
 const roof=new T.Mesh(m,new T.MeshStandardMaterial({roughness:.69,metalness:.19,side:T.DoubleSide,vertexColors:true}));
 roof.userData.absolute22=true;roof.name='D21 / 临街棚顶及压条';roof.receiveShadow=true;
 group.add(roof);
 // Continue the stone paving below the rear canopy to the sides and
 // front. Stop outside the service floor and short of the carriageway.
 const pos=[],uv=[],colors=[],a=-W/2,b=W/2;
 const pavement=(l,r,lo,hi)=>{
  const C=[[l,lo],[r,lo],[r,hi],[l,hi]].map(p=>world(...p)),X=C.map(p=>p[0]),Z=C.map(p=>p[1]);
  for(const f of H.facets25(Math.min(...X),Math.min(...Z),Math.max(...X),Math.max(...Z))){
   let pts=f.map(([x,y,z])=>[...local(x,z),y]);
   for(const [i,cut,sign]of [[0,l,1],[0,r,-1],[1,lo,1],[1,hi,-1]]){
    if(!pts.length)break;
    const clipped=[];let u=pts.at(-1),A=(u[i]-cut)*sign;
    for(const p of pts){
     const B=(p[i]-cut)*sign;
     if((A<0)!==(B<0))clipped.push(p.map((t,k)=>u[k]+(t-u[k])*A/(A-B)));
     if(B>=0)clipped.push(p);u=p;A=B
    }
    pts=clipped
   }
   for(let j=2;j<pts.length;j++)for(const [x,z,y]of [pts[0],pts[j],pts[j-1]]){
    pos.push(x,y+.025,z);uv.push(x/3.6,z/2.4);
    const k=.68+.32*Math.min(1,Math.abs(z-back)/.8,(z-edge(x)+.15)*.92);
    colors.push(k,k,k)
   }
  }
 };
 pavement(a,b,edge(0)-.06,back);
 pavement(a,b,D/2,D/2+.62);
 pavement(a-3.42,a,edge(0)-.06,D/2+.62);
 pavement(b,b+3.42,edge(0)-.06,D/2+.62);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();g.computeBoundingSphere();
 let map=null;
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=768;c.height=512;const ctx=c.getContext('2d');
  ctx.fillStyle='#717278';ctx.fillRect(0,0,768,512);
  for(let i=0;i<6;i++)for(let j=0;j<8;j++){
   const k=i===0?195:150+Math.round(8*Math.sin(i*35.1+j*48.7));
   ctx.fillStyle='rgb('+k+','+k+','+(k+2)+')';ctx.fillRect(i*128+.65,j*64+.65,126.7,62.7)
  }
  map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapT=map.wrapS=T.RepeatWrapping;map.anisotropy=4
 }
 const deck=new T.Mesh(g,new T.MeshStandardMaterial({map,vertexColors:true,roughness:.88}));
 deck.name='D21 / 顺坡铺地';deck.userData.absolute22=true;deck.receiveShadow=true;
 group.add(deck);return {deck,roof,back,edge}
}
