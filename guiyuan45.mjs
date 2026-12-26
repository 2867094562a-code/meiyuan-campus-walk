// C01 only. Photo 011, DJI_0117 3s. The legacy door, door leaves and floor
// masks are the anchors. Dimensions below are fitted game dimensions.
import {guiSlope45,drawGuiSlope45} from './guiSlope45.mjs';
const memo=new WeakMap();
const count=12,first=11.8,last=26.45,toe=-5.7,run=.37;
const height=i=>-.225+.16*i;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function layout(h){
 if(memo.has(h))return memo.get(h);
 const {p:[x,z],n:[a,b],w}=h.door,L=Math.hypot(a,b),c=-b/L,s=a/L;
 const uv=([X,Z])=>[(X-x)*c+(Z-z)*s,(X-x)*s-(Z-z)*c];
 const world=(u,v)=>[x+c*u+s*v,z+s*u-c*v];
 // The public portal in entries24 has three 1.48 m fixed lites per side.
 const end=w/2+.14+3*1.48+.077;
 const drum=[];
 for(let i=0;i<=72;i++){
  const t=-.468+i*(Math.PI+.936)/72;
  const u=-20.9-24.4*Math.sin(t);
  let v=25.52-25.2*Math.cos(t);
  // The end jamb turns into the plinth at the same datum as the door wall.
  if(t<0)v-=(25.52-25.2*Math.cos(.468))*(t/.468)**2;
  drum.push([u,v])
 }
 const wing=[[drum[0][0],0],[27.1,0]];
 for(let i=1;i<=20;i++){
  const t=i*Math.PI/40;wing.push([27.1+11.1*Math.sin(t),15.8*(1-Math.cos(t))])
 }
 wing.push([38.2,43],[35.1,51.5],[0,52],[drum.at(-1)[0],drum.at(-1)[1]]);
 const edges=[];
 function edge(A,B){const [u,v]=A,dx=B[0]-u,dz=B[1]-v,len=Math.hypot(dx,dz);edges.push([u,v,dx/len,dz/len,len])}
 for(const path of [drum,wing])for(let i=1;i<path.length;i++){
  if(path===wing&&i===1)continue;edge(path[i-1],path[i])
 }
 edge(wing[0],[-w/2,0]);edge([w/2,0],wing[1]);
 const data={x,z,c,s,uv,world,drum,wing,edges,end};memo.set(h,data);return data
}

export function guiyuanCollision45(S){
 const h=S.layout.find(t=>t.id==='C01');if(!h)return null;
 const {uv,edges,x,z}=layout(h),grade=S.grade22;
 const side=guiSlope45(S,layout(h));
 const delta=([X,Z])=>grade?.at?(grade.pads.C01-grade.at(X,Z)):0;
 function surface(p){
  const rise=side?.surface(p);if(rise)return rise;
  if(Math.abs(p[0]-x)>36||Math.abs(p[1]-z)>20)return 0;
  const [u,v]=uv(p);
  if(u<first||u>last||v<toe||v>0)return 0;
  const k=Math.min(count-1,Math.floor((v-toe)/run));
  return Math.max(0,height(k)+delta(p))
 }
 function blocked(p,y,H=1.72,r=.30){
  if(side?.blocked(p,y,H,r))return true;
  if(Math.abs(p[0]-x)>75||Math.abs(p[1]-z)>74||y>=4.17)return false;
  const [u,v]=uv(p);
  if(v>54||v<toe-r||u< -47||u>40)return false;
  if(v>=toe-r&&v<.05){
   if(Math.abs(u-first)<r+.10||(v<toe+count*run+r&&Math.abs(u-last)<r+.10)){
    const k=Math.max(0,Math.min(count-1,(v-toe+r)/run));
    if(y<height(k)+delta(p)+.997)return true
   }
   if(surface(p)>y+.241)return true
  }
  // The legacy perimeter already blocks the stone and door returns. Test
  // each exposed arc as well so the interior cannot cross visible glazing.
  for(const [a,b,tx,tv,len]of edges){
   const d=Math.max(0,Math.min(len,(u-a)*tx+(v-b)*tv));
   if((u-a-d*tx)**2+(v-b-d*tv)**2<(r+.105)**2)return true
  }
  return false
 }
 return {surface,blocked,uv,world:layout(h).world}
}

export function buildGuiyuan45(T,h){
 if(h.id!=='C01')throw Error('Guiyuan requires C01');
 const {x,z,s,c,drum,wing,end}=layout(h);
 const root=new T.Group();root.name='V7/C01';root.position.set(x,0,z);root.rotation.y=-Math.atan2(s,c);
 Object.assign(root.userData,{v7Sample:'C01',publicExterior:true,nativeEntry25:true,preclosed25:true,solidSchedule25:[],
  guiyuan45:{evidence:['学生餐厅_011','学生餐厅_015','DJI_0117@3'],entrance:h.door.p.slice(),portalEnds:[-end,end],estimated:true}});
 const batches=new Map(),palette=new Map();
 const dark=0x354044,metal=0x9ca3a7,ivory=0xe1e2df,base=0x989594;
 const panes=[0x3d525a,0x40525c,0x5b7177,0x42535a,0x52666e];
 function tri(a,b,c,t,k,shade=1){
  if(!batches.has(k))batches.set(k,{p:[],rgb:[]});
  const {p,rgb}=batches.get(k);let col=palette.get(t);if(!col){col=new T.Color(t);palette.set(t,col)}
  for(const [u,v,y] of [a,b,c]){p.push(u,y,-v);rgb.push(col.r*shade,col.g*shade,col.b*shade)}
 }
 function face(A,B,C,D,t,k,shade=1){tri(A,B,C,t,k,shade);tri(A,C,D,t,k,shade)}
 function body(low,high,t,k='stone'){
  // Both footprints are counterclockwise in (u,v). Widths can vary with height.
  face(...high,t,k);face(...low.slice().reverse(),t,k,.63);
  for(let j=0;j<4;j++){const j1=(j+1)%4;face(low[j],low[j1],high[j1],high[j],t,k,j%2?.90:1)}
 }
 function box(a,A,b,B,y,Y,t,k){
  const path=h=>[[a,b,h],[A,b,h],[A,B,h],[a,B,h]];body(path(y),path(Y),t,k)
 }
 function strip(A,B,lo,hi,wide,offset,t,k='trim',C=A,D=B){
  function edge([x,z],[X,Z],Y){
   const len=Math.hypot(X-x,Z-z),nx=(Z-z)/len,nz=(x-X)/len;
   const side=(a,b,w)=>[a+w*nx,b+w*nz,Y],l=offset-wide/2,r=offset+wide/2;
   return [side(x,z,r),side(X,Z,r),side(X,Z,l),side(x,z,l)]
  }
  body(edge(A,B,lo),edge(C,D,hi),t,k)
 }
 function post(A,B,y,Y,w,d,t,k='trim'){
  const slab=([u,v],h)=>[[u-w/2,v-d/2,h],[u+w/2,v-d/2,h],[u+w/2,v+d/2,h],[u-w/2,v+d/2,h]];
  body(slab(A,y),slab(B,Y),t,k)
 }
 function each(path,fn){for(let i=0;i<path.length-1;i++)fn(path[i],path[i+1],i)}
 // Return a swept elliptical facade with a fixed spring line at the wing.
 const ring=d=>drum.map(([u,v],i)=>{
  const theta=-.468+i*(Math.PI+.936)/72;
  const t=Math.min(1,i/8,(drum.length-1-i)/8);
  // The front of the ground-floor drum meets the fixed jamb. As the
  // arc flares out above it, the head of the curve becomes fully round.
  const flare=25.52-(25.2+d)*Math.cos(theta);
  return [u+(u+20.9)*d/24.4*t,theta<0?flare-Math.max(0,25.52-(25.2+d)*Math.cos(.468))*(theta/.468)**2:flare]
 });
 for(let f=0;f<4;f++){
  const y=f*4.18,Y=y+4.18,top=[.78,1.96,3.19,4.42][f],low=ring([0,.79,1.97,3.20][f]),high=ring(top);
  each(low,(A,B,i)=>{
   const C=high[i],D=high[i+1];
   strip(A,B,f?y-.01:-.18,Y-.38,.061,0,panes[(i+f*3)%5],'glass',C,D);
   post(A,C,f?y:-.18,Y-.37,.086,.086,dark);
   for(const t of [.31,.68]){
    const point=Y-.38,at=y+(point-y)*t,a=mix(A,C,t),b=mix(B,D,t);
    strip(a,b,at-.034,at+.034,.112,0,dark);
    if(t>.6&&f)strip(a,b,at-.324,at-.037,.104,.058,0xd0c6c1)
   }
   // Top-hung vents in the middle lights. Both edges follow the actual slant.
   // Irregular open positions are fitted to the two photos, not animated.
   if(f&&i>1&&i<68&&((i*7+f*9)%19<4)){
    const l=mix(A,C,.319),r=mix(B,D,.319),L=mix(A,C,.581),R=mix(B,D,.581);
    const len=Math.hypot(r[0]-l[0],r[1]-l[1]),out=[(r[1]-l[1])/len,(l[0]-r[0])/len];
    const shift=(p,d)=>p.map((a,j)=>a+out[j]*d);
    const a=shift(mix(l,r,.046),.448),b=shift(mix(l,r,.954),.448),c=shift(mix(L,R,.046),.086),d=shift(mix(L,R,.954),.086);
    const v=y+1.221,w=y+2.181;
    strip(a,b,v,w,.026,0,0x729195,'glass',c,d);
    strip(a,b,v-.022,v+.029,.061,0,dark);strip(c,d,w-.018,w+.021,.055,0,dark);
    for(const [p,q] of [[a,c],[b,d]])post(p,q,v,w,.048,.046,dark);
   }
   if(!f&&i%7===0)post(mix(A,C,.04),C,-.2,Y-.4,.23,.23,0x757978,'stone')
  });
  const rim=ring(top+.48);
  each(rim,(a,b,i)=>{
   strip(a,b,Y-.52,Y+.014,1.26,.13,0xb9b5b1);
   strip(a,b,Y-.536,Y-.273,.22,.66,0xc8c4c0);
   if(i%2===0)post(a,a,Y-.511,Y-.01,.018,.018,0x827e7b);
   if(f)strip(a,b,Y-.907,Y-.518,.73,.071,0x363433);
   if(f)for(let j=0;j<3;j++)strip(a,b,Y-.616-j*.149,Y-.55-j*.149,.842,.262-j*.057,j?0xc7bdb9:ivory);
   if(f===3){strip(a,b,Y+.77,Y+.825,.052,.005,metal);if(i%2===0)post(a,a,Y,Y+.79,.04,.04,metal)}
  });
 }
 const curve=wing.slice(1);
 // Stone and trim close against the 12.514 m existing portal; leave the moving
 // center and its swept door clear from the plaza through to the room.
 function tile(a,b){
  if(a>=b)return;
  box(a,b,-.068,.179,-.34,3.69,0x807e7c);
  for(let j=0;j<6;j++){
   const y=j*.615;
   for(let u=a-(j%2)*.61;u<b;u+=1.22){
    const lo=Math.max(a,u),hi=Math.min(b,u+1.22);if(hi-lo<.018)continue;
    box(lo+.006,hi-.006,-.114,-.065,y+.008,y+.608,[0xbbb9b7,0xb6b4b1,0xbcbab7][(Math.round((u-a)*2)+j+12)%3])
   }
  }
 }
 tile(wing[0][0],-end);tile(end,7.22);tile(10.92,27.1);
 box(7.22,10.92,-.07,.18,-.31,.21,base);
 box(7.22,10.92,-.07,.18,3.34,3.69,base);
 box(7.22,10.92,.015,.073,.21,3.34,0x41585e,'glass');
 for(let i=0;i<=4;i++){const u=7.22+.925*i;box(u-.041,u+.041,-.109,.09,.21,3.34,dark,'trim')}
 for(let y of [.21,1.15,2.62,3.32])box(7.2,10.94,-.105,.08,y-.036,y+.036,dark,'trim');
 box(wing[0][0],27.1,-.143,.32,3.686,4.02,0xb4b2b0);
 each(curve,(a,b)=>{strip(a,b,-.49,4.02,.26,0,base,'stone');for(let j=1;j<7;j++)strip(a,b,j*.583,j*.583+.019,.035,.133,0x817e7d)});
 // The four visible round-storey ribbons and two screened wing bands are
 // exterior divisions only. No playable level or door is inferred here.
 for(let j=0;j<2;j++){
  const y=4.02+j*5.12,Y=y+5.12+(j===1?1:0);
  each(wing,(a,b,i)=>{
   const n=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/(i===0?.694:i<21?.55:1.7)));
   for(let k=0;k<n;k++){
    const A=mix(a,b,k/n),B=mix(a,b,(k+1)/n);
    strip(A,B,y+.04,Y-.22,.057,-.098,panes[(i+k+j)%5],'glass');
    if(k%3===0||i!==0)strip(A,mix(A,B,.075),y,Y-.15,.135,.016,dark);
    if(i<21&&(i>0||k<4||(k+(j?2:0))%9>=2)){
     // Blades have depth and two different exposed faces at the return.
     const a=i? .184:.158;
     strip(A,mix(A,B,a),y+.051,Y-.115,.813,.317,0xb7b8be);
     strip(A,mix(A,B,a),y+.051,Y-.115,.038,.738,0xf1f1eb)
    }
    if(i===0&&k%3===1)strip(A,mix(A,B,.061),y+.05,Y-.16,.104,.009,dark);
   }
   strip(a,b,y+3.26,y+3.34,.168,.021,dark);
   strip(a,b,Y-.299,Y+.095,1.025,.289,ivory);
   strip(a,b,Y-.389,Y-.298,.965,.281,0x6a7479);
   if(!j)strip(a,b,y-.22,y+.13,1.027,.28,ivory)
  })
 }
 // Continuous roof plates and a shallow glazed lantern on the drum, from DJI_0117.
 function cap(path,y,t,color){
  const shape=path.map(([x,z])=>new T.Vector2(x,z));
  if(T.ShapeUtils.isClockWise(shape))shape.reverse();
  const V=(i,Y)=>[shape[i].x,shape[i].y,Y];
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(shape,[])){
   tri(V(a,y),V(b,y),V(c,y),color,'stone');tri(V(c,y-t),V(b,y-t),V(a,y-t),0xa7a5a1,'stone')
  }
  for(let i=0;i<shape.length;i++){
   const j=(i+1)%shape.length;
   face(V(i,y-t),V(j,y-t),V(j,y),V(i,y),color,'stone')
  }
 }
 // Extend the raised deck over the wing to close the circular roof in plan.
 const returnArc=d=>{
  const row=ring(d),radius=24.4+d,beta=Math.asin((row[0][0]+20.9)/radius);
  const a=Array.from({length:42},(_,i)=>{
   const t=Math.PI+beta+i*(Math.PI-2*beta)/41;
   return [-20.9-radius*Math.sin(t),25.52-(25.2+d)*Math.cos(t)]
  });
  a[0]=row.at(-1);a[41]=row[0];return a
 };
 const skirt=returnArc(4.42),lip=returnArc(4.90);
 each(skirt,(a,b,i)=>{
  strip(a,b,14.33,16.44,.083,0,panes[i%5],'glass');
  post(a,a,14.32,16.43,.089,.089,dark);
  strip(a,b,15.25,15.35,.131,0,metal)
 });
 each(lip,(a,b,i)=>{
  strip(a,b,16.23,16.736,.8,.31,0xbcbab9);
  strip(a,b,17.49,17.545,.047,.019,metal);
  if(i%2===0)post(a,a,16.72,17.53,.041,.041,metal)
 });
 // Keep 2.60 m above the 12.54 m fitted floor, including the full return landing.
 cap(wing,15.36,.22,0xb88177);
 cap([...ring(4.90),...lip.slice(1,-1)],16.78,.22,0xb77b72);
 const circle=r=>Array.from({length:65},(_,i)=>[-24+r*Math.cos(i*Math.PI/32),25+r*Math.sin(i*Math.PI/32)]);
 const light=circle(11.28),upper=circle(9.43);
 each(light,(a,b,i)=>{
  const c=upper[i],d=upper[i+1];
  strip(a,b,16.79,19.23,.065,0,0xa4b4b8,'glass',c,d);
  post(a,c,16.78,19.26,.09,.09,0x576167);
  strip(c,d,19.21,19.43,.19,0,ivory)
 });
 // The aerial shows a recessed centre under crossed girders, not a flush lid.
 cap(circle(10.65).slice(0,-1),17.23,.22,0x475860);
 for(let j=-1;j<=1;j++){
  const u=6.12*j,d=Math.sqrt(9.43**2-u*u);
  box(-24+u-.17,-24+u+.17,25-d,25+d,19.02,19.46,ivory,'trim');
  box(-24-d,-24+d,25+u-.17,25+u+.17,19.03,19.43,ivory,'trim');
 }
 for(let j=-3;j<=3;j++){
  const u=j*2.8,d=Math.sqrt(10.45**2-u*u);
  box(-24+u-.04,-24+u+.04,25-d,25+d,17.23,17.32,metal,'trim')
 }
 // Broken-up rear roof screen and opaque wing-to-drum abutment.
 box(wing[0][0]-.12,wing[0][0]+.11,-.92,.16,12.36,15.39,0xc1c0bb);
 // DJI_0117 at 3 s. Raised semicircular screen, parallel rafters with
 // end bracing. All beam ends intersect a crossbar or the curved parapet.
 const rear=Array.from({length:65},(_,i)=>[-20.9-27.78*Math.cos(i*Math.PI/64),25.52+28.58*Math.sin(i*Math.PI/64)]);
 each(rear,(a,b)=>{
  strip(a,b,16.73,19.56,.46,0,0xd1cdca);
  strip(a,b,19.46,19.64,.54,0,ivory);
 });
 const xAt=v=>27.78*Math.sqrt(1-((v-25.52)/28.58)**2);
 for(const v of [25.52,31.12,37,43]){
  const a=xAt(v);
  if(v<36){
   const r=Math.sqrt(9.43**2-(v-25)**2);
   box(-20.9-a,-24-r+.08,v-.14,v+.14,19.11,19.5,ivory,'trim');
   box(-24+r-.08,-20.9+a,v-.14,v+.14,19.11,19.5,ivory,'trim');
  }else box(-20.9-a,-20.9+a,v-.14,v+.14,19.12,19.48,ivory,'trim')
 }
 for(let i=-6;i<=6;i++){
  const u=-20.9+i*3.23,t=(u+24);
  const v=Math.abs(t)<9.43?25+Math.sqrt(9.43**2-t*t):25.52;
  box(u-.14,u+.14,v-.06,25.52+28.58*Math.sqrt(1-(i*3.23/27.78)**2),19.12,19.54,ivory,'trim')
 }
 for(const s of [-1,1]){
  const u=-20.9+s*19.38;
  strip([u,25.52],[-20.9+s*xAt(36),36],19.15,19.51,.24,0,ivory);
  strip([u,31.12],[-20.9+s*xAt(41),41],19.15,19.51,.24,0,ivory);
  box(Math.min(u,-20.9+27.78*s),Math.max(u,-20.9+27.78*s),25.37,25.67,16.72,19.5,0xc9c7c3)
 }
 // The roof rim and plant enclosure face are set back from the curved fascia.
 each(curve,(a,b)=>strip(a,b,15.34,15.68,.15,-.12,0xd6d3cd));
 strip(wing[0],wing[1],15.34,15.68,.15,-.12,0xd6d3cd);
 for(const u of [10,13,16,19,22,25,28]){
  box(u-1.21,u+1.21,34,36.2,15.36,16.52,0xcdcbc3);
  box(u-1.12,u+1.12,33.93,34.015,15.47,16.42,0x727b7d,'trim');
  for(let j=0;j<6;j++)box(u-1.11,u+1.11,33.88,33.99,15.54+j*.15,15.58+j*.15,0xb7b9b6,'trim')
 }
 // Retire only the three horizontal end returns and landing curb.
 // Draw ranges preserve all original corner indices used by the AO pass.
 const omit=new Map();
 function landingReturn(side,kind,draw){
  if(side!==last)return draw();
  const batch=batches.get(kind),start=batch.p.length/3;draw();
  if(!omit.has(kind))omit.set(kind,[]);
  omit.get(kind).push([start,batch.p.length/3])
 }
 const R=height(count-1),e=toe+count*run;
 for(let j=0;j<count;j++){
  const a=toe+j*run,b=a+run,y=height(j);
  box(first,last,a,b,-.63,y,0xc5c1b7);
  box(first,last,a-.018,a+.057,y-.037,y+.005,0xe0ddd2);
  for(const side of [first,last])box(side-.108,side+.108,a,b,-.69,y+.16,0xb5b2ac);
 }
 box(first,last,e,-.108,-.42,R,0xcac6bf);
 for(const side of [first,last]){
  landingReturn(side,'stone',()=>box(side-.108,side+.108,e,-.108,-.55,R+.16,0xb5b2ac));
  // Stainless rails have a sloped top and narrow vertical pickets.
  const railY=v=>height(0)+.935+Math.min((v-toe)/run,count-1)*.16;
  for(let j=0;j<=32;j++){
   const v=toe+(e-run-toe)*j/32,W=j%4?.023:.041;
   box(side-W,side+W,v-W,v+W,-.24,railY(v),metal,'trim')
  }
  for(const h of [0,.74]){
   const profile=dy=>[[side-.04,toe,railY(toe)-h+dy],[side+.04,toe,railY(toe)-h+dy],
    [side+.04,e-run,railY(e-run)-h+dy],[side-.04,e-run,railY(e-run)-h+dy]];
   body(profile(-.031),profile(.031),ivory,'trim');
   landingReturn(side,'trim',()=>box(side-.04,side+.04,e-run,-.13,R+.9-h,R+.97-h,ivory,'trim'))
  }
  landingReturn(side,'trim',()=>box(side-.04,side+.04,-.23,-.15,R,R+.94,metal,'trim'))
 }
 // Name is a game wayfinding aid. Photo 011 does not settle lettering.
 box(-3.03,3.03,-1.268,-.144,3.022,3.608,0x3f4544,'trim');
 box(-3.10,3.10,-1.301,-.137,3.59,3.661,metal,'trim');
 if(typeof document!=='undefined'){
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=112;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#373e40';ctx.fillRect(0,0,1024,112);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 82px "Microsoft YaHei", sans-serif';
  ctx.fillStyle='#f3e3c3';[...(h.n||'桂园餐厅')].forEach((x,i)=>ctx.fillText(x,512+(i-1.5)*179,57));
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const sign=new T.Mesh(new T.BoxGeometry(5.5,.524,.028),new T.MeshStandardMaterial({map,roughness:.77}));
  sign.position.set(0,3.31,1.278);sign.name='C01 / 桂园餐厅 · 游戏导引';
  sign.userData={localSign:true,closedVolume25:true,artReturn:true};root.add(sign)
 }
 for(const [k,b]of batches){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3));g.computeVertexNormals();g.computeBoundingSphere();
  const glass=k==='glass';
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.FrontSide,roughness:glass?.17:k==='trim'?.48:.82,metalness:glass?.16:k==='trim'?.19:.02,
   transparent:glass,opacity:glass?.78:1,depthWrite:!glass});
  if(glass)m.userData.v9ClearGlass=true;
  const ranges=omit.get(k);
  if(ranges){
   let start=0;
   for(const [from,to] of ranges){if(from>start)g.addGroup(start,from-start,0);start=to}
   if(start<g.attributes.position.count)g.addGroup(start,g.attributes.position.count-start,0)
  }
  const obj=new T.Mesh(g,ranges?[m]:m);obj.name='C01 / fitted '+k;
  obj.userData={closedVolume25:true};if(glass){obj.userData.v9Glazing=true;obj.renderOrder=2}
  root.userData.solidSchedule25.push({tag:k,k:k==='stone'?'body':k,count:b.p.length/9});root.add(obj)
 }
 return root
}

// Preserve the authored TIN, inlays beyond the forecourt, verge and carriageway.
// This pass samples only the existing blue-grey plaza material. Run immediately
// after placeSurface() and before the grade distance controller starts culling.
export function addGuiyuanApron45(T,S,scene){
 const h=S.layout.find(x=>x.id==='C01'),terrain=S.grade22?.layers?.[0]?.geometry;
 if(!h)return null;
 if(!terrain||typeof document==='undefined'){drawGuiSlope45(T,S,scene,layout(h));return null}
 const side=guiSlope45(S,layout(h)),join=-12.3,eps=1e-7;
 const pieces=[],rows=[],cols=[34];
 const {uv}=layout(h),{position:p,color:c}=terrain.attributes,color=new T.Color(0x92a1b0),coords=[],tex=[];
 function clip(face,k,limit,sign){
  if(!face.length)return face;
  let a=face.at(-1),s=sign*(a[k]-limit);const out=[];
  for(const b of face){
   const t=sign*(b[k]-limit);
   if((s<0)!==(t<0))out.push(mix(a,b,s/(s-t)));
   if(t>=0)out.push(b);s=t;a=b
  }
  return out
 }
 for(let i=0;i<p.count;i+=3){
  if(Math.abs(c.getX(i)-color.r)+Math.abs(c.getY(i)-color.g)+Math.abs(c.getZ(i)-color.b)>.001)continue;
  let face=[];
  for(let j=i;j<i+3;j++){
   const x=p.getX(j),z=p.getZ(j);
   face.push([x,p.getY(j),z,...uv([x,z])])
  }
  face=clip(clip(clip(clip(face,3,-31,1),3,34,-1),4,-24.65,1),4,-.22,-1);
  if(face.length<3)continue;
  // Remove the old paving below both the approach and its stone steps.
  // Retain the actual TIN cuts for a watertight edge on both meshes.
  for(const part of [clip(face,3,last,-1),clip(clip(face,3,last,1),4,join,-1)]){
   if(part.length<3)continue;
   pieces.push(part);
   for(const [,,,u,v] of part){
    if(Math.abs(u-last)<eps&&v>=join&&v<=toe)rows.push(v);
    if(Math.abs(v-join)<eps&&u>=last&&u<=34)cols.push(u)
   }
  }
 }
 const grid=side?.joint(cols,rows);
 const apron45=drawGuiSlope45(T,S,scene,layout(h));
 function triangle(a,b,d){
  // Reject sub-pixel slivers which collapse at the actual GPU precision.
  const f=Math.fround;
  const cross=(f(b[0])-f(a[0]))*(f(d[2])-f(a[2]))-(f(b[2])-f(a[2]))*(f(d[0])-f(a[0]));
  if(Math.abs(cross)<1e-8)return;
  for(const [x,y,z,u,v]of cross>0?[a,d,b]:[a,b,d]){
   coords.push(x,y+.014,z);tex.push(u/5.04+.5,-v/5.04)
  }
 }
 for(const part of pieces){
  const face=[];
  for(let i=0;i<part.length;i++){
   const a=part[i],b=part[(i+1)%part.length];
   face.push(a);
   if(!grid)continue;
   const seam=(k,s)=>Math.abs(a[k]-s)<eps&&Math.abs(b[k]-s)<eps;
   const k=seam(3,last)?4:seam(4,join)?3:0;
   if(!k)continue;
   let cuts=(k===3?grid.u:grid.v).filter(t=>t>Math.min(a[k],b[k])+eps&&t<Math.max(a[k],b[k])-eps);
   if(a[k]>b[k])cuts.reverse();
   for(const t of cuts)face.push(mix(a,b,(t-a[k])/(b[k]-a[k])))
  }
  // Canonical world-space positions, UVs and heights survive Float32 conversion.
  if(grid)for(let i=0;i<face.length;i++){
   let [,,,u,v]=face[i];
   if(!(Math.abs(u-last)<eps&&v>=join-eps&&v<=toe+eps||
    Math.abs(v-join)<eps&&u>=last-eps&&u<=34+eps))continue;
   u=+u.toFixed(8);v=+v.toFixed(8);
   const [x,z]=side.frame.world(u,v);
   face[i]=[x,side.H+side.approach(u,v)-.014,z,u,v]
  }
  if(face.length===part.length){
   for(let j=1;j<face.length-1;j++)triangle(face[0],face[j],face[j+1]);
  }else{
   const center=face[0].map((_,j)=>face.reduce((s,p)=>s+p[j],0)/face.length);
   for(let j=0;j<face.length;j++)triangle(center,face[j],face[(j+1)%face.length])
  }
 }
 if(!coords.length)return null;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1008;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#946962';ctx.fillRect(0,0,1008,1008);
 const colors=['#b96754','#bc6a58','#bf6e60','#b96958','#b26352','#b35f50','#c5745e'];
 for(let k=0;k<42;k++)for(let j=-1;j<21;j++){
  const x=48*j+(k%2)*24,z=24*k;
  ctx.fillStyle=colors[Math.abs((k+1)*193+j*47+k*j*31)%colors.length];
  ctx.fillRect(x+1,z+1,46.7,22.6);
  ctx.fillStyle='#f1ad8838';ctx.fillRect(x+1,z+1,46.7,1.6)
 }
 for(let i=0;i<21;i++){ctx.fillStyle=i%2?'#d2c2aa':'#d9cbb6';ctx.fillRect(0,i*48,43,46)}
 // Keep the herringbone-free running bond aligned with the broad entrance edge.
 const map=new T.CanvasTexture(canvas);map.wrapS=map.wrapT=T.RepeatWrapping;
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.computeVertexNormals();g.computeBoundingSphere();
 g.setAttribute('nominalY',new T.Float32BufferAttribute(new Float32Array(coords.length/3).fill(.014),1));
 const surface=new T.Mesh(g,new T.MeshLambertMaterial({map,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 surface.name='C01 / brick ribbon paving';surface.userData.absolute22=true;surface.receiveShadow=true;
 if(apron45)apron45.material=surface.material;
 scene.add(surface);return surface
}
