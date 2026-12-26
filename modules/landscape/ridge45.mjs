import {outline44} from '../../data/edge44.mjs';
// Beyond the perimeter only. Stand margins sketched in scene metres against
// the campus plan, aerial 312 and the Z18 survey. Heights and spacing are fitted.
// Neither satellite pixels nor drone images are used as rendering resources.
const woods=[
 [[-756,-547],[81,-547],[75,-338],[56,-196],[58,-112],[-69,-23],[-188,-52],[-325,-106],[-402,-147],[-420,-71],[-457,-29],[-510,9],[-557,19],[-581,1],[-616,-8],[-663,-39],[-717,-86],[-756,-135]],
 [[44,-561],[777,-561],[777,2],[721,31],[698,165],[622,223],[526,229],[516,131],[569,-63],[596,-180],[565,-233],[471,-292],[370,-336],[320,-339],[268,-352],[119,-316],[70,-321]]
];
const boundary=outline44.flat();
const segments=ring=>ring.map(([x,z],i)=>{
 const [u,v]=ring[(i+1)%ring.length],dx=u-x,dz=v-z;
 return [x,z,dx,dz,1/(dx*dx+dz*dz||1)]
});
const campus=segments(boundary),edges=woods.map(segments);
function sd(x,z,list){
 let d=1e9,inside=false;
 for(let i=0;i<list.length;i++){
  const v=list[i],a=x-v[0],b=z-v[1],dx=v[2],dz=v[3];
  if((b<0)!==(b<dz)&&a<dx*b/dz)inside=!inside;
  const t=Math.min(1,Math.max(0,(a*dx+b*dz)*v[4]));
  const p=a-t*dx,q=b-t*dz;
  d=Math.min(d,p*p+q*q)
 }
 return (inside?1:-1)*Math.sqrt(d)
}
const sat=t=>Math.max(0,Math.min(1,t)),ease=t=>(t=sat(t),t*t*(3-2*t));
function noise(i,j,s=0){
 let n=Math.imul(i,1274126177)^Math.imul(j,145621333)^Math.imul(s,333253441);
 n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296
}
function field(x,z,t){
 const u=x/t,v=z/t,i=Math.floor(u),j=Math.floor(v),a=ease(u-i),b=ease(v-j);
 return (1-b)*((1-a)*noise(i,j)+a*noise(i+1,j))+b*((1-a)*noise(i,j+1)+a*noise(i+1,j+1))
}
export function ridge45(S,G,mob){
 const pitch=5,n=310,m=158;
 const cells=new Int32Array((n+1)*(m+1)).fill(-1);
 const positions=[],tones=[],triangles=[],trees=[],distance=[],rawTop=new Float32Array(cells.length);
 const spot=(i,j)=>j*(n+1)+i;
 // Match the relief already on the horizon. Rasterise its height over our grid.
 const gx=x=>(x+760)/pitch,gz=z=>(z+560)/pitch;
 const P=S.reliefPosition,I=S.reliefIndex;
 for(let k=0;k<I.length;k+=3){
  const [x,y,z]=P[I[k]],[u,v,w]=P[I[k+1]],[a,b,c]=P[I[k+2]];
  const det=(u-x)*(c-z)-(w-z)*(a-x);if(Math.abs(det)<1e-5)continue;
  for(let j=Math.max(0,Math.ceil(gz(Math.min(z,w,c))));j<=Math.min(m,gz(Math.max(z,w,c)));j++){
   for(let i=Math.max(0,Math.ceil(gx(Math.min(x,u,a))));i<=Math.min(n,gx(Math.max(x,u,a)));i++){
    const dx=i*pitch-760-x,dz=j*pitch-560-z;
    const r=(dx*(c-z)-dz*(a-x))/det,t=(dz*(u-x)-dx*(w-z))/det;
    if(r>=-.0001&&t>=-.0001&&r+t<=1.0001)rawTop[spot(i,j)]=y+(v-y)*r+(b-y)*t
   }
  }
 }
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const x=i*pitch-760,z=j*pitch-560;
  const wood=Math.max(sd(x,z,edges[0]),sd(x,z,edges[1]));
  if(wood<0)continue;
  const gap=-sd(x,z,campus);
  if(gap<1||Math.hypot(x+294.138329,z-195.2308352)<110||Math.hypot(x-119.9,z-379.7)<110)continue;
  const id=spot(i,j),base=G.at(x,z),band=ease((gap-2)/22)*ease(wood/25);
  const fall=ease(gap/107),broad=field(x,z,107),small=field(x,z,23);
  const lift=band*(1.8+6.5*small+fall*(7+18*broad)+field(x,z,11)*1.3);
  const y=Math.max(base+lift-.52*(1-ease((gap-2)/10)*ease(wood/11)),rawTop[id]+.1);
  const u=positions.length/3;
  cells[id]=u;distance[u]=Math.min(gap,wood);
  positions.push(x,y,z);
  const shade=.91+.39*field(x,z,15)+.19*small;
  const hem=.22*(1-ease((distance[u]-5)/20));
  tones.push((.098+.054*broad+.126*hem)*shade,(.161+.114*small+.145*hem)*shade,(.057+.046*broad+.074*hem)*shade)
 }
 function ground(x,z){
  const i=Math.floor(gx(x)),j=Math.floor(gz(z));
  if(i<0||j<0||i>=n||j>=m)return;
  const id=spot(i,j),a=cells[id],b=cells[id+1],c=cells[id+n+1],d=cells[id+n+2];
  if(Math.min(a,b,c,d)<0)return;
  const u=gx(x)-i,v=gz(z)-j,at=k=>positions[k*3+1];
  return u+v<=1?at(a)*(1-u-v)+at(b)*u+at(c)*v:at(b)*(1-v)+at(c)*(1-u)+at(d)*(u+v-1)
 }
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const p=spot(i,j),a=cells[p],b=cells[p+1],c=cells[p+n+1],d=cells[p+n+2];
  if(Math.min(a,b,c,d)<0)continue;
  triangles.push(a,c,b,b,c,d);
  const x=(i+.14+.72*noise(i,j,10))*pitch-760,z=(j+.14+.72*noise(i,j,11))*pitch-560;
  const shoulder=Math.min(distance[a],distance[b],distance[c],distance[d]);
  if(shoulder<1.5)continue;
  const grove=field(x,z,31),density=shoulder<16?.51:grove>.68?.5:grove>.27?.235:.064;
  if(noise(i,j,3)>density*(mob?.61:1))continue;
  const h=Math.min(shoulder*1.21,5.3+grove*4.58+noise(i,j,4)*5.19),rad=h*(.305+.102*noise(i,j,5));
  if(shoulder<1.81*rad+.3)continue;
  const k=noise(i,j,6)<.34?2:noise(i,j,7)<.27?1:0;
  const y=ground(x,z),a0=noise(i,j,8)*Math.PI*2;
  trees.push([x,y,z,h,rad,k,a0]);
  for(const ix of [a,b,c,d]){
   const d2=(positions[3*ix]-x)**2+(positions[3*ix+2]-z)**2;
   const shade=1-.43*Math.exp(-d2/(1.71*rad*rad));
   for(let u=ix*3;u<ix*3+3;u++)tones[u]*=shade
  }
  if(shoulder<23&&noise(i,j,15)>.28){
   const p=x+2.8*Math.cos(a0),q=z+2.8*Math.sin(a0),H=2.62+noise(i,j,9)*2.91;
   const level=ground(p,q);
   if(level!==undefined&&sd(p,q,campus)<-H*.85-1)trees.push([p,level,q,H,H*.41,noise(i,j,18)>.32?0:2,a0+2.4])
  }
 }
 // Give every exposed edge zero opacity, including the short returns
 // where cells end on a diagonal. The base terrain remains continuous.
 const rgba=new Float32Array(distance.length*4);
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const p=spot(i,j),u=cells[p];if(u<0)continue;
  let contact=i===0||j===0||i===n||j===m;
  for(let a=-1;a<=1&&!contact;a++)for(let b=-1;b<=1;b++)if(cells[spot(i+a,j+b)]<0)contact=true;
  const x=positions[3*u],z=positions[3*u+2];
  const alpha=contact?0:ease((distance[u]-3.7)/(11+8*field(x,z,14)));
  for(let k=0;k<3;k++)rgba[u*4+k]=tones[u*3+k];
  rgba[u*4+3]=alpha;
 }
 return {positions,tones:rgba,triangles,trees,ground}
}
