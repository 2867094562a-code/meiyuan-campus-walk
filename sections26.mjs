// Indexed by tag for solid audit and unmodified per-corner AO order.
export function sections26(T,h){
 const root=new T.Group();root.position.set(h.c[0],0,h.c[1]);root.name=h.id;
 const groups=new Map(),solids=[];let color=new T.Color();
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const xyz=(a,y)=>[a[0]-h.c[0],y,a[1]-h.c[1]];
 const signed=r=>r.reduce((v,p,i)=>v+p[0]*r[(i+1)%r.length][1]-p[1]*r[(i+1)%r.length][0],0);
 function ensure(k){
  if(!groups.has(k))groups.set(k,{p:[],c:[],ids:[]});
  return groups.get(k)
 }
 // All walls, glass leaves, slab, cap, trims and piers are closed convex sweeps.
 function prism(tag,k,low,high,b,t,c,top=c,under=c){
  const g=ensure(k),n=low.length;
  let A=low.slice(),B=high.slice();
  if(signed(A)<0){A.reverse();B.reverse()}
  if(!((typeof t==="function"||typeof b==="function"||t>b)&&n>=3&&signed(B)>0))throw Error('section '+tag);
  const value=(v,p)=>typeof v==='function'?v(p):v;
  const pos=A.map(p=>xyz(p,value(b,p))),up=B.map(p=>xyz(p,value(t,p)));
  const start=g.p.length/9,cc=solids.length;
  const tri=(a,b,c,shade)=>{
   const N=cross(sub(b,a),sub(c,a));if(dot(N,N)<1e-16)throw Error('degenerate '+tag);
   g.p.push(...a,...b,...c);color.set(shade);
   for(let i=0;i<3;i++)g.c.push(color.r,color.g,color.b);
   g.ids.push(cc)
  };
  const ts=T.ShapeUtils.triangulateShape(A.map(a=>new T.Vector2(a[0],a[1])),[]);
  const ts2=T.ShapeUtils.triangulateShape(B.map(a=>new T.Vector2(a[0],a[1])),[]);
  for(const [i,j,k]of ts)tri(pos[i],pos[j],pos[k],under);
  for(const [i,j,k]of ts2)tri(up[i],up[k],up[j],top);
  for(let i=0;i<n;i++){const j=(i+1)%n;tri(pos[i],up[i],up[j],c);tri(pos[i],up[j],pos[j],c)}
  solids.push({tag,k,start,count:g.p.length/9-start})
 }
 const slab=(name,k,plan,b,t,c,co=c,under=c)=>prism(name,k,plan,plan,b,t,c,co,under);
 const beam=(name,k,a,b,y,h,d,c,off=0)=>{
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),N=[(b[1]-a[1])/L,-(b[0]-a[0])/L];
  const P=(a,u)=>[a[0]+N[0]*u,a[1]+N[1]*u];
  slab(name,k,[P(a,off-d/2),P(b,off-d/2),P(b,off+d/2),P(a,off+d/2)],y,y+h,c)
 };
 // One gently waving fin = one closed shell with caps only at extremities.
 function sweep(tag,k,rings,c,side=c,top=c){
  const g=ensure(k),start=g.p.length/9,cc=solids.length;
  const lines=rings.map(r=>r.map(p=>[p[0]-h.c[0],p[1],p[2]-h.c[1]]));
  const u=lines[0];
  if(dot(sub(lines[1][0],u[0]),cross(sub(u[1],u[0]),sub(u[3],u[0])))>0)for(const r of lines)r.reverse();
  function face(a,b,c,d,col){
   color.set(col);
   for(const p of [a,b,c,a,c,d]){g.p.push(...p);g.c.push(color.r,color.g,color.b)}
   g.ids.push(cc,cc)
  }
  face(...u,side);
  for(let j=1;j<lines.length;j++){
   const a=lines[j-1],b=lines[j];
   for(let i=0;i<4;i++){let e=(i+1)%4;face(a[i],b[i],b[e],a[e],(i%2)?side:c)}
  }
  face(...lines.at(-1).slice().reverse(),top);
  solids.push({tag,k,start,count:g.p.length/9-start});
 }
 function finish(){
 for(const [k,batch]of groups){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(batch.p,3));g.setAttribute('color',new T.Float32BufferAttribute(batch.c,3));g.computeVertexNormals();g.computeBoundingSphere();
  const glass=k==='glass',metal=k==='metal'||k==='filament';
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.FrontSide,roughness:glass?.162:metal?.52:.83,metalness:glass?.105:metal?.23:.017,transparent:glass,opacity:glass?.74:1,depthWrite:!glass});
  if(k==='filament')m.userData.lightLine26=true;
  if(glass){m.userData.v9ClearGlass=true;m.name='Recessed grey blue glass';}
  const o=new T.Mesh(g,m);o.name=h.id+'-corner25-'+k;o.castShadow=!glass;o.receiveShadow=true;
  o.userData.closedVolume25=true;
  if(glass)o.userData.v9Glazing={role:'pane',kind:'external'};
  root.add(o);
 }
 root.userData.preclosed25=true;
 root.userData.source='Public architectural massing, estimated';
 root.userData.solidSchedule25=solids;
 root.userData.nativeEntry25=true;return root
 }
 return {slab,prism,beam,sweep,finish,root};
}

