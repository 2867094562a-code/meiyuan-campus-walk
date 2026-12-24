import {cornerTrace25} from './facades25.mjs';
// Original game exterior. Shape cues: 校门_010, _014, _020 and DJI_0277.
// The footprints remain registered. All sections below are unmeasured game proportions.
export const isWing25=id=>id==='X04'||id==='X05';
export function wingProfile(h){
 const west=h.id==='X04',side=west?1:-1,x0=west?h.bb[0]:h.bb[2],z0=h.bb[1],W=h.bb[2]-h.bb[0];
 const uv=(u,z)=>[x0+side*u*W,z0+z];
 // A crease in the eave and a swept-back inner corner, contained by the old plan.
 const apex=west?.515:.49;
 const front=u=>{
  const outer=west?9.06:7.56,mid=west?9.79:8.73,inner=west?8.69:7.84;
  return u<apex?outer+(mid-outer)*u/apex:mid+(inner-mid)*(u-apex)/(1-apex)
 };
 const edge=(u,setback=.0)=>uv(u,front(u)-setback);
 const rim=[uv(.009,.156),uv(.991,.156),edge(.991),edge(apex),edge(.009)];
 const rear=4.48;
 const backA=uv(.132,rear),backB=uv(.925,rear),b0=edge(.926,.50),b1=edge(apex,.50),b2=edge(.132,.55);
 // Keep a continuous, open concourse on the game side. It has no equipment or operation model.
 const base=[backA,backB,b0,b1,b2];
 const outerPlinth=[uv(.082,.6),uv(.097,.6),edge(.097,.27),edge(apex-.148,.27),edge(apex-.133,.137),edge(.082,.137)];
 const outerFascia=[uv(.012,.6),uv(.027,.6),edge(.027,.26),edge(apex-.057,.26),edge(apex-.043,.124),edge(.012,.124)];
 const post=[uv(.849,1.02),uv(.862,1.02),uv(.862,1.27),uv(.849,1.27)];
 // Wrapping tilted glazing is visible in 校园整体航拍图_003 and 新区校门_010.
 // The two projected offsets are illustrative. Neither the gate nor its scenery moves.
 const rake=(p,y)=>{
  const q=Math.max(0,Math.min(1,(y-.17)/2.84)),u=(p[0]-x0)*side/W;
  return [p[0]+q*.77*side*Math.max(0,Math.min(1,(u-apex)/(.925-apex))),p[1]+.295*q*Math.max(0,Math.min(1,(p[1]-z0-rear)/3.45))]
 };
 return {west,z0,W,apex,uv,edge,rim,base,outerPlinth,outerFascia,post,rake}
}
const lerp=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t);
export function profileCollision25(S){
 const entries=S.layout.filter(h=>isWing25(h.id)).map(h=>({h,pr:wingProfile(h)}));
 function hits(p,poly,r2){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const a=poly[i],b=poly[j],dx=b[0]-a[0],dz=b[1]-a[1],u=p[0]-a[0],v=p[1]-a[1];
   if((a[1]>p[1])!==(b[1]>p[1])&&u<dx*v/dz)inside=!inside;
   const q=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)));
   if((u-q*dx)**2+(v-q*dz)**2<=r2)return true
  }
  return inside
 }
 return (p,y,H,R)=>{
  if(p[1]>319&&p[1]<347&&(p[0]>69&&p[0]<83||p[0]>163&&p[0]<167)&&y<22.4&&y+H>-.52){
   for(const shape of cornerTrace25)if(hits(p,shape,(R+.112)**2))return true
  }
  for(const {h,pr} of entries){
   if(p[0]<h.bb[0]-R||p[0]>h.bb[2]+R||p[1]<h.bb[1]-R||p[1]>h.bb[3]+R||y>4.1||y+H<0)continue;
   if(y+H>2.953&&hits(p,pr.rim,R*R))return true;
   if(hits(p,pr.post,(R+.032)**2))return true;
   if(hits(p,pr.base.map(a=>pr.rake(a,y+H)),(R+.146)**2))return true;;
   for(const t of [Math.max(0,y/3.04),Math.min(1,(y+H)/3.04)])
    if(hits(p,pr.outerPlinth.map((a,i)=>lerp(a,pr.outerFascia[i],t)),(R+.025)**2))return true
  }
  return false
 }
}
export function makeWing25(T,h){
 const root=new T.Group();root.position.set(h.c[0],0,h.c[1]);root.name=h.id;
 const pr=wingProfile(h),{rim,base,outerPlinth,outerFascia,post,uv,edge,apex}=pr;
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
  if(!(t>b&&n>=3&&signed(B)>0))throw Error('section '+tag);
  const curtain=/^(smoky return|mullion|transom|brushed upper edge|brushed side|sill|spandrel|diffuse screen)$/.test(tag);
  const proj=(p,h)=>xyz(curtain?pr.rake(p,h):p,h);
  const pos=A.map(p=>proj(p,b)),up=B.map(p=>proj(p,t));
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
 const dapple=[0xe76340,0xe85e3b,0xe65833,0xe35c36,0xe05a35],rimDir=signed(rim)>0?1:-1;
 // One continuous five-sided folded plate. No secondary hip or masked old support cage.
 slab('structural roof','body',rim,3.016,4.046,0x9a4636,0xb87462,0x765847);
 const join=(a,b,skip)=>lerp(a,b,skip/Math.hypot(b[0]-a[0],b[1]-a[1]));
 const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 for(let e=0;e<rim.length;e++){
  const a=rim[e],b=rim[(e+1)%rim.length],L=length(a,b),n=Math.max(2,Math.round(L/1.305));
  for(let i=0;i<n;i++){
   const A=lerp(a,b,(i+.004)/n),B=lerp(a,b,(i+.996)/n);
   for(const j of [0,1])beam('folded fascia','metal',A,B,3.032+.491*j,.479,.031,dapple[(i*11+e*7+j*2)%5],.024*rimDir)
  }
  beam('sheet drip','metal',a,b,4.012,.053,.093,0xd7bbae,.008*rimDir);
  beam('reveal','metal',a,b,2.99,.035,.074,0x422b25,.005*rimDir);
 }
 for(let j=1;j<=16;j++){
  const u=.014+j*.0572;
  beam('roof standing joint','metal',uv(u,.224),edge(u,.094),4.044,.015,.026,0xc18a78)
 }
 // Upper and lower returns of the sloping red folded wall, stepped into the stone plinth.
 prism('swept red corner','metal',outerPlinth,outerFascia,-.067,3.013,0xdf5734,0xb15035,0x7e3424);
 // The crease is a single casting. Two inlaid returns sit off the outward skin.
 for(let i=1;i<=5;i++){
  const t=i/6,a=lerp(outerPlinth[4],outerFascia[4],t),b=lerp(outerPlinth[5],outerFascia[5],t);
  beam('recess trim','metal',join(a,b,.041),join(b,a,.041),.021+2.992*t-.008,.016,.013,0xf2895e,pr.west?.013:-.013)
 }
 slab('dark pier','metal',post,.018,3.008,0x433c37);
 slab('stone curb','body',base,-.12,.166,0x776f65,0xada396);
 // Vertical return seams follow the sloping public cladding. No extra barrier or moving part.
 const stripA=outerPlinth[5],stripB=outerPlinth[4],stripC=outerFascia[5],stripD=outerFascia[4];
 for(let j=1;j<6;j++){
  const u=j/6;
  const slit=(a,b)=>{let dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);
   const px=(q,d)=>[a[0]+q*dx-dz/l*d*(pr.west?1:-1),a[1]+q*dz+dx/l*d*(pr.west?1:-1)];
   return [px(u-.007/l,-.006),px(u+.007/l,-.006),px(u+.007/l,.012),px(u-.007/l,.012)]};
  prism('return joint','metal',slit(stripA,stripB),slit(stripC,stripD),-.023,2.993,0x9f4230)
 };
 const frame=0x354240,Ds=signed(base)>0?1:-1;
 for(let e=0;e<base.length;e++){
  const a=base[e],b=base[(e+1)%base.length],L=length(a,b),n=Math.max(1,Math.round(L/1.84));
  const cols=[.167,.827,1.539,2.241,2.975];
  for(let i=0;i<n;i++){
   const A=lerp(a,b,(i+.011)/n),B=lerp(a,b,(i+.989)/n);
   beam('spandrel','body',A,B,.171,.641,.048,[0x938d7d,0x9f9b8c,0x8c897e][(e+i)%3],.007*Ds);
   beam('smoky return','glass',A,B,.823,2.173,.026,[0x758780,0x6e817f,0x6b7b78,0x697977][(i+e*9)%4],0);
   const c=lerp(a,b,i/n),p=lerp(a,b,i/n+.057/L);
   beam('mullion','metal',c,p,.171,2.834,.116,frame,.029*Ds);
   beam('brushed side','metal',c,lerp(c,p,.31),.175,2.813,.017,0x687270,.092*Ds)
  }
  for(const z of cols){
    beam('transom','metal',join(a,b,.017),join(b,a,.017),z-.024,.048,.088,frame,.081*Ds);
    beam('brushed upper edge','metal',join(a,b,.022),join(b,a,.022),z+.004,.018,.016,0xb2b7ad,.132*Ds);
  }
  beam('basalt toe','body',join(a,b,.012),join(b,a,.012),-.09,.205,.066,0x615a51,.026*Ds);
  beam('sill','metal',join(a,b,.019),join(b,a,.019),.125,.068,.077,0x495054,.041*Ds);
 }
 const middle=base.reduce((r,p)=>[r[0]+p[0]/base.length,r[1]+p[1]/base.length],[0,0]);
 const inset=k=>base.map(p=>lerp(p,middle,k));
 slab('diffuse screen','body',inset(.164),.174,2.964,0x4b4e4c,0x717777,0x525f61);
 // Dark soffit strips kept below the plate, clear of the trims and pier.
 for(let i=0;i<12;i++){
  const ux=.104+.073*i;
  beam('soffit','metal',uv(ux,.273),uv(ux,4.30),2.992,.018,.077,0x594a40)
 }
 for(const [k,batch]of groups){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(batch.p,3));g.setAttribute('color',new T.Float32BufferAttribute(batch.c,3));g.computeVertexNormals();g.computeBoundingSphere();
  const glass=k==='glass',metal=k==='metal';
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.FrontSide,roughness:glass?.162:metal?.52:.83,metalness:glass?.105:metal?.23:.017,transparent:glass,opacity:glass?.71:1,depthWrite:!glass});
  if(glass||metal){
    // View-dependent sky and tree-line component, evaluated in world space. No external images.
    const prev=m.onBeforeCompile; m.customProgramCacheKey=()=>glass?'recess44/g':'recess44/m';
    m.onBeforeCompile=(s,renderer)=>{prev.call(m,s,renderer);
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',(glass?`
       vec3 gr44=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       vec2 fp44=sitePos.xz+gr44.xz*(12.+min(16.,length(vViewPosition)*.1));
       float rim44=.043*sin(fp44.x*.76+fp44.y*.42)+.024*sin(dot(fp44,vec2(1.9,-.67)))+.013*sin(fp44.y*4.3);
       float tg44=smoothstep(-.06,.06,gr44.y-rim44-.041);
       float gl44=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.);
       vec3 rg44=mix(vec3(.045,.069,.034),vec3(.219,.295,.359),tg44);
       outgoingLight=outgoingLight*.76+campusDay*(.55+gl44*.32)*rg44*mix(.39,1.,vVisibility);
      `:`
       float red44=smoothstep(.069,.31,diffuseColor.r-diffuseColor.g);
       outgoingLight+=diffuseColor.rgb*red44*campusDay*(.11+.16*vVisibility);
      `)+'\n#include <opaque_fragment>');};
   }
   if(glass){m.userData.v9ClearGlass=true;m.name='Return glazing · smoke';}
  const o=new T.Mesh(g,m);o.name=h.id+'-wing25-'+k;o.castShadow=!glass;o.receiveShadow=true;
  o.userData.closedVolume25=true;
  if(glass)o.userData.v9Glazing=true;
  root.add(o);
 }
 root.userData.preclosed25=true;
 root.userData.source='Public architectural massing, estimated';
 root.userData.solidSchedule25=solids;
 return root
}
