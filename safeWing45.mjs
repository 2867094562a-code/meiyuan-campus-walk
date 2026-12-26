// W03: track north, 航拍湄园_024 and 0270. W05: beyond the west stands, 0270, 0967, 0968.
// The silhouettes above the two existing playable levels are facade studies, not occupied levels.
// Basis is the registered footprint. All heights, mullions and parapet widths are visual fits.
export function buildSafeWing45(T,h){
 const safe=h.id==='W03', [ox,oz]=h.c,groups=new Map(),K=h.ring.map(([x,z])=>[x-ox,z-oz]);
 const ivory='#f1f0e8',stone='#b7b5a9',ash='#8e908d',umber='#995840',dark='#343b42',
       rust='#814337',terra='#934937',steel='#53626d',ink='#263741',ledge='#d2d4d0',shadow='#575c61';
 const group=new T.Group();group.position.set(ox,0,oz);group.name=h.id+' / west track frontage';
 const colors=new Map();
 function tri(k,c,a,b,d){
  if(!groups.has(k))groups.set(k,{p:[],rgb:[]});
  const buf=groups.get(k);
  if(!colors.has(c))colors.set(c,new T.Color(c));
  const col=colors.get(c);buf.p.push(...a,...b,...d);
  for(let i=0;i<3;i++)buf.rgb.push(col.r,col.g,col.b)
 }
 function quad(k,c,a,b,d,e){tri(k,c,a,b,d);tri(k,c,a,d,e)}
 // Closed cap, with explicit thickness and both windings on the perimeter.
 function cap(r,y,Y,c,k='body'){
  const p=(i,b)=>[r[i][0],b,r[i][1]],ids=T.ShapeUtils.triangulateShape(r.map(q=>new T.Vector2(...q)),[]);
  for(const [i,j,l] of ids){tri(k,c,p(i,y),p(j,y),p(l,y));tri(k,c,p(l,Y),p(j,Y),p(i,Y))}
  for(let i=0;i<r.length;i++){const j=(i+1)%r.length;quad(k,c,p(i,y),p(i,Y),p(j,Y),p(j,y))}
 }
 function sides(r){
  const count=r.length,e=r.map(([x,z],i)=>{
   const [X,Z]=r[(i+1)%count],L=Math.hypot(X-x,Z-z);
   return {x,z,c:(X-x)/L,s:(Z-z)/L,L,i}
  });
  for(const a of e){
   const {x,z,c,s,L,i}=a;
   const join=b=>(b.c*s-b.s*c)/(1+c*b.c+s*b.s),lo=join(e[(i+count-1)%count]),hi=join(e[(i+1)%count]);
   const pos=(u,y,d)=>{const t=u-d*(u<.001?lo:u>L-.001?hi:0);return [x+t*c+d*s,y,z+t*s-d*c]};
   // Positive depth points away from the building. Mitre complete runs to avoid corner cracks.
   a.bar=(u,U,y,Y,d,D,col,k='body',slope=0,topSlope=slope)=>{
    if(U-u<.002||Y-y<.002||D-d<.002)return;
    const a0=pos(u,y,d),b=pos(U,y+slope,d),v=pos(U,y+slope,D),w=pos(u,y,D),
          A=pos(u,Y,d),B=pos(U,Y+topSlope,d),V=pos(U,Y+topSlope,D),W=pos(u,Y,D);
    quad(k,col,a0,b,v,w);quad(k,col,A,W,V,B);quad(k,col,a0,A,B,b);
    quad(k,col,b,B,V,v);quad(k,col,v,V,W,w);quad(k,col,w,W,A,a0)
   }
  }
  return e
 }
 // Windows are clear volumes at the two playable levels. The attic bands have dark recesses.
 function ribbon(e,u,U,y,Y,cl,attic=false,pitch=1.42){
  const {bar}=e,fw=.072,dx=U-u;
  if(dx<1.12){bar(u,U,y,Y,-.22,0,cl);return}
  const n=Math.max(1,Math.round(dx/pitch)),span=(dx-fw)/n;
  if(attic)bar(u,U,y,Y,-.355,-.292,ink);
  bar(u,U,y,y+.095,-.218,.038,steel);bar(u,U,Y-.085,Y,-.218,.025,dark);
  const b=y+.095,t=Y-.085;
  for(let i=0;i<=n;i++){
   const x=u+i*span;
   bar(x,x+fw,b,t,-.212,-.033,dark);
   if(i<n)bar(x+fw,x+span,b,t,-.142,-.117,['#56717e','#65808c','#587787','#62808b'][i%4],'glass')
  }
  if(t-b>1.81)bar(u,U,b+(t-b)*.715,b+(t-b)*.715+.05,-.105,-.032,dark)
 }
 function bay(e,u,U,y,Y,lo,hi,cl,opts={}){
  if(U-u<1.72||hi-lo<.32){e.bar(u,U,y,Y,-.225,.0,cl);return}
  const gap=Math.min((U-u)*.16,opts.jamb??.74);
  e.bar(u,U,y,lo,-.225,0,cl);e.bar(u,U,hi,Y,-.225,0,cl);
  e.bar(u,u+gap,lo,hi,-.225,0,cl);e.bar(U-gap,U,lo,hi,-.225,0,cl);
  ribbon(e,u+gap,U-gap,lo,hi,cl,opts.attic,opts.pitch)
 }
 const H=safe?7.95:7.50,F=safe?5.40:4.55;
 const edges=sides(K);
 for(const e of edges){
  const {bar,L,i,c,s,x,z}=e,entry=i===h.door.edge,
    door=entry?(h.door.p[0]-ox-x)*c+(h.door.p[1]-oz-z)*s:0,gap=entry?h.door.w/2:0;
  const paint=safe?ivory:(i===1||i===6?terra:rust);
  const first=(a,b)=>{
   bar(a,b,-.23,.36,-.24,.003,safe?ash:'#67433c');
   // Group the narrow openings into long and short runs. The end wall at the bend is solid.
   const n=Math.max(1,Math.round((b-a)/(safe?18:21)));
   for(let j=0;j<n;j++){
    const l=a+(b-a)*j/n,r=a+(b-a)*(j+1)/n;
    const blank=safe?i===4&&j===0||i===3&&j===1:i===5||i===6&&j===1||i===4&&j===1;
    bay(e,l,r,.36,F,blank?0:safe?1.18:.84,blank?0:safe?(i===3?4.87:3.64):3.96,blank&&!safe?rust:paint,{jamb:safe?1.66:1.12,pitch:safe?1.57:1.28})
   }
  };
  if(entry){
   first(0,door-gap);first(door+gap,L);
   bar(door-gap,door+gap,2.64,F,-.225,0,paint);
   bar(door-gap-.48,door+gap+.48,2.87,3.05,-.012,.94,ivory);
   bar(door-gap-.4,door+gap+.4,2.824,2.87,.01,.87,shadow)
  }else first(0,L);
  const n=safe?Math.max(1,Math.round(L/16.5)):Math.max(1,Math.round(L/28));
  for(let j=0;j<n;j++){
   const blank=safe?i===4&&j===1:i===6&&j===1;
   bay(e,L*j/n,L*(j+1)/n,F,H-.16,blank?0:safe?6.16:4.88,blank?0:safe?7.23:7.03,paint,{jamb:safe?1.5:.47,pitch:safe?1.34:1.23})
  }
  const lip=safe?.32:.62;
  if(!safe&&(i===4||i===5||i===6)){
   const lo=i===4?L*.35:i===5?.8:L*.47,hi=i===4?L*.60:i===5?L-.55:L*.74;
   // The dark infill interrupts the lower white trim facing the stand.
   bar(lo,hi,F-.63,6.79,.024,.096,rust);
   bar(lo,hi,6.79,6.91,.024,.45,ivory)
  }
  const molding=(u,U)=>{
   bar(u,U,F-.235,F-.082,.001,lip,ivory);bar(u,U,F-.288,F-.235,.001,lip-.05,shadow)
  };
  if(safe&&i===3)molding(33.78,L);
  else if(!safe&&i===4){molding(0,L*.35);molding(L*.60,L)}
  else if(!safe&&i===6){molding(0,L*.47);molding(L*.74,L)}
  else if(safe||i!==5)molding(0,L);
  if(!safe)bar(0,L,H-.175,H+.038,.002,.74,ledge);
  if(safe&&i===3){
   // The diagonal on the track side lies above the existing pedestrian envelope.
   bar(.39,30.68,3.37,3.395,.04,.119,ink,'body',-.47,3.249);
   bar(.39,30.68,3.20,3.37,.12,.81,ivory,'body',-.47);
   for(let j=0;j<19;j++){
    const u=3.57+j*1.482;
    bar(u,u+.082,3.37-(u-.39)*.01552,3.39+(u-.39)*.1072,.119,.187,j>12?umber:steel)
   }
   bar(0,32.8,3.21,3.84,.12,1.14,ivory,'body',3.51);
   bar(0,32.8,3.104,3.21,.10,1.06,shadow,'body',3.51);
   bar(30.68,33.78,3.22,6.84,.01,.116,umber);
   for(let j=0;j<11;j++)bar(30.77+j*.272,30.85+j*.272,3.22,6.84,.115,.215,terra);
   for(const u of [4.8,10.6,16.4,22.2,28])bar(u,u+.09,3.39+u*.107,3.60+u*.107,-.005,.21,steel,'body',.0097)
  }
  if(safe&&i===2){
   bar(0,L,3.12,3.38,.001,.87,ivory);
   for(let j=0;j<15;j++)bar(L-4.43+j*.254,L-4.33+j*.254,3.38,7.49,.001,.208,umber)
  }
 }
 cap(K,H-.16,H,ledge);
 // Projecting, broken white edges and end returns are above pedestrian clearance.
 const P=(u,v)=>[K[0][0]+u*edges[0].c-v*edges[0].s,K[0][1]+u*edges[0].s+v*edges[0].c],
       rect=(x,z,X,Z)=>[P(x,z),P(X,z),P(X,Z),P(x,Z)],
       world=pts=>pts.map(([x,z])=>[x-ox,z-oz]);
 function wing(r,y,Y,opt={}){
  const sides0=sides(r),lip=opt.lip??.29,p=opt.cl??ivory,b=Y-.24,roof=b+.19;
  for(const e of sides0){
   const {bar,L,i}=e,front=opt.front?.includes(i),end=opt.end?.includes(i),blank=opt.blank?.includes(i);
   const j=opt.jamb??(front?.35:1.8),a=front?y+.25:Y-2.59,t=front?Y-.48:Y-1.39;
   if(blank||Y-y<2.86)bar(0,L,y,b,-.24,0,p);
   else bay(e,0,L,y,b,a,t,p,{attic:true,jamb:j,pitch:front?1.37:1.75});
   bar(0,L,b-.14,b+.125,.001,lip,ivory);
   bar(0,L,roof,roof+(opt.rim??.52),-.246,.0,p);
   if(end){
    const start=i===2?0:L-4.18;
    bar(start,start+4.18,y+.02,b-.14,.002,.058,umber);
    for(let k=0;k<17;k++)bar(start+.051+k*.242,start+.128+k*.242,y+.02,b-.14,.058,.125,terra)
   }
  }
  cap(r,b,roof,opt.roof??stone)
 }
 if(safe){
  for(const {bar,L}of edges)bar(0,L,H,H+.25,-.222,0,ivory);
  wing(rect(3.02,16.65,28.14,61.48),H,13.63,{front:[2],end:[2],rim:.64,lip:.47});
  wing(rect(48.16,1.22,91.36,21.64),H,12.85,{front:[2],rim:1.04,roof:'#999b99'});
  wing(rect(4.11,2.51,47.65,16.0),H,10.92,{jamb:3.82,blank:[1,3],rim:.41,lip:.22});
  wing(rect(41.2,33.62,90.76,49.21),H,9.07,{rim:.37,lip:.18});
  wing(rect(54.32,38.69,68.2,44.14),9.02,10.21,{rim:.21,cl:'#c5c5be',roof:ash,lip:.08});
  // Roof edge of the southern folded canopy.
  const e=edges[3];
  e.bar(0,32.82,H+.25,H+.48,-.24,.92,ivory);
  e.bar(41.72,65.94,H+.25,H+.63,-.24,.38,ivory)
 }else{
  for(const {bar,L}of edges)bar(0,L,H,H+.32,-.222,0,stone);
  // A taller north-east end, a low central court and the angular southern projection.
  const north=world([[-486.62,-5.32],[-457.56,-1.39],[-456.42,31.91],[-487.03,25.36]]);
  const prow=world([[-487.03,26.23],[-456.36,32.86],[-455.27,57.73],[-476.92,77.06],[-496.8,66.46]]);
  const west=world([[-553.86,6.15],[-522.75,14.12],[-529.56,36.35],[-557.79,28.17]]);
  const court=world([[-521.94,15.36],[-495.58,28.44],[-503.08,44.96],[-528.64,36.83]]);
  wing(north,H,12.31,{front:[0,1,2,3],rim:.21,cl:rust,lip:.78});
  wing(north,12.47,15.6,{front:[0,1,2,3],rim:.23,cl:dark,lip:.14,roof:'#797b79'});
  wing(prow,H,12.37,{front:[0,1,2,3,4],rim:.28,cl:rust,lip:.84});
  wing(west,H,12.03,{front:[0,1,2],rim:.48,cl:rust,lip:.35});
  wing(court,H,9.23,{cl:ash,rim:.43,roof:'#838684',lip:.18});
  wing(world([[-481.7,38.93],[-474.21,40.58],[-475.21,47.92],[-483.17,46.21]]),12.32,14.43,{rim:.15,lip:.10});
  wing(world([[-479.34,8.29],[-470.97,9.61],[-471.95,17.66],[-480.16,16.35]]),15.55,16.43,{rim:.20,lip:.11});
  for(let j=0;j<3;j++){
   const {bar,L}=sides(court)[2];
   bar(1.74,L-1.74,9.18,9.34,-4.1-j*4.6,-3.8-j*4.6,stone)
  }
 }
 for(const [kind,{p,rgb}] of groups){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox();
  const glass=kind==='glass';
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:glass?.27:.855,metalness:glass?.15:.025});
  if(glass){material.userData.v9ClearGlass=true;material.transparent=true;material.opacity=safe?.49:.56;material.depthWrite=false}
  const m=new T.Mesh(geo,material);m.name=h.id+' / '+kind;m.userData.closedVolume25=true;m.receiveShadow=true;m.castShadow=!glass;group.add(m)
 }
 group.userData={safeWing45:true,preclosed25:true,nativeEntry25:true,solidSchedule25:group.children.map(m=>({k:m.material.userData.v9ClearGlass?'glass':'body',count:m.geometry.attributes.position.count/3})),study45:{id:h.id,estimated:true,occupiedLevels:2}};
 return group
}
