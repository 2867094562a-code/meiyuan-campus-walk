// V1.2 SURF-E01, only the portion beyond the W05 roof. Street video 00:00.933–00:15.996.
// Original scenery for a passing player. Breaks, bay count and heights are estimates.
export function stripFrame40(S){
 const e=S.land.find(o=>o.id==='SURF-E01').parts[0].o,[x,z]=e[3],a=x-e[0][0],b=z-e[0][1],l=Math.hypot(a,b),c=a/l,s=b/l;
 const xy=(u,v)=>[x+c*u-s*v,z+s*u+c*v],uv=([X,Z])=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
 return {xy,uv,yaw:-Math.atan2(b,a),H:(u,v)=>S.grade22?.at(...xy(u,v))||0}
}
export function promenade40(S){
 if(S.street40)return S.street40;
 if(!S.land?.some(o=>o.id==='SURF-E01'))return null;
 const {xy,uv,yaw,H}=stripFrame40(S),parts=[],obstacles=[],steps=[],trees=[];
 const add=(type,tint,x,y,z,w,h,d,style=0)=>parts.push([type,tint,x,y,z,w,h,d,style]);
 const block=(u,v,w,d,y,m)=>obstacles.push([u,v,w*.5,d*.5,y,m]);
 // x limits, setback, raised walk, upper floor, number of shop windows
 const spans=[[-23,-7,4.9,0,0,4],[-47,-26,5.52,1,1,5],[-68,-49,5.66,1,1,4],[-87,-70,4.86,0,1,4],[-106,-89,5.52,1,1,4],[-126,-108,5.45,1,1,4],[-144,-128,5.01,0,1,3]];
 const pale=0xdcd7ca,clay=0x9d4937,coal=0x334044,zinc=0x949f9f,limestone=0xc7c3b9;
 const tin=(x,v)=>H(x,v)+.081;
 function flight(u0,u1,z,datum){
  const u=(u0+u1)/2,w=u1-u0,lip=z-2.36,q=6,origin=2.60,run=(lip-origin)/q;
  const y0=tin(u,origin),rise=(datum-y0)/q;
  function floor(a,b,height){
   const h=height-(H(u,b)-.34);
   add('landing',limestone,u,height-h/2,(a+b)/2,w,h,b-a-.0004);
   steps.push([u0,u1,a,b,height])
  }
  for(let i=0;i<q;i++){
   const a=origin+i*run,b=a+run,y=y0+(i+1)*rise;floor(a,b,y);
   add('nosing',0x786e5e,u,y+.002,a+.059,w-.033,.004,.028,1)
  }
  floor(lip,z,datum);

  for(const side of [-1,1]){
   const edge=u+side*(w/2-.048);
   block(edge,(lip+origin)/2,.046,lip-origin,0,datum+1);
   for(let p=0;p<=4;p++){
    const v=origin+.055+(lip-origin-.10)*p/4,top=y0+.935+(datum-y0)*p/4;
    const low=y0+Math.ceil((v-origin)/run)*rise;
    add('post',zinc,edge,(top+low)/2,v,.043,top-low+.014,.043,2)
   }
   const incline=Math.atan2(datum-y0,lip-origin-.10);
   const n=parts.length;
   add('handrail',0xbdc7c6,edge,(y0+datum)/2+.935,(lip+origin)/2+.005,.052,.06,Math.hypot(lip-origin-.10,datum-y0)+.035,2);
   parts[n].push(-incline);
  }
 }
 for(const [idx,[a,b,raw,up,two,n]]of spans.entries()){
  const f=raw+(up?2.09:0);spans[idx][2]=f;
  const m=(a+b)/2,w=b-a,start=f-2.36,back=16.32-(idx%3)*.29;
  const y=up?H(m,4.9)+.991:H(m,4.25)+.115;
  const plus=two?3.40:0,hi=y+3.92+plus;
  const base=H(b,back)-.49;
  const box=(tag,c,u,h,v,W,D,L,m=0)=>add(tag,c,u,y+h,v,W,D,L,m);
  // Closed masonry return, deep reveals, visible lining behind the dark shop glass.
  add('return',idx%3===0?clay:pale,m,(base+hi)/2,(back+f+1.23)/2,w,hi-base,back-f-1.23);
  add('base',0x8b8176,m,(base+y)/2,f+.615,w,y-base,1.23);
  block(m,(f+back)/2,w,back-f,base,hi+.1);
  box('recess',0x302e28,m,1.696,f+1.164,w-.101,3.322,.066);
  box('light',0xead5a8,m,2.91,f+.668,w-.6,.046,.067,1);
  box('lintel',idx%2?0xe2ded3:clay,m,3.557,f+.4475,w-.084,.674,1.565);
  box('soffit',coal,m,3.11,f-.027,w-.07,.20,1.99);
  box('trim',0x87908d,m,3.14,f-1.026,w-.15,.019,.012,2);
  box('roof',0xc0bcb1,m,3.984+plus,(f+back-.34)/2,w+.094,.128,back-f+.68);
  box('upstand',0xbbb6aa,m,4.20+plus,back-.26,w,.30,.20);
  if(two){
   box('ribbon',0x273339,m,5.59,f+.52,w-.58,3.32,.25,3);
   box('cap',pale,m,7.07,f+.455,w-.064,.482,1.29);
   box('sill',0x444748,m,4.235,f+.18,w-.22,.614,.595);
  }else{
   box('windbreak',0x89afb7,m,4.59,f+.055,w-.1,1.08,.048,4);
   box('handrail',zinc,m,5.14,f+.054,w,.044,.064,2);
   for(let j=0;j<=n*2;j++)box('post',coal,a+.083+(w-.166)*j/(n*2),4.59,f+.054,.046,1.10,.075,2)
  }
  const pitch=(w-.64)/n;
  for(let j=0;j<=n;j++){
   const X=a+.32+j*pitch,end=j===0||j===n,red=(idx+j)%3===0&&end;
   if(end||j%2===0)box('pier',red?clay:pale,X,(3.92+plus)/2,f+.403,end?.617:.36,3.92+plus,1.65);
   else box('jamb',coal,X,1.498,f+.041,.11,3,.17,2);
   if(j===n)continue;
   const center=X+pitch/2,pw=pitch-.045;
   box('glass',j%3?0x44616d:0x526972,center,1.5415,f+.085,pw,2.931,.042,4);
   box('transom',coal,center,2.48,f-.048,pw,.074,.048,2);
   box('threshold',0x4a4a47,center,.036,f-.016,pw,.070,.22);
   for(const delta of [-.965,0,.965])box('jamb',coal,center+delta,1.514,f+.008,.065,2.98,.081,2);
   for(const delta of [-.123,.123])box('handle',0xb2bab8,center+delta,1.242,f-.075,.031,.893,.043,2);
   for(const h of [.83,1.64])for(const delta of [-.123,.123])box('socket',zinc,center+delta,h,f+.0055,.023,.035,.120,2);
   if(j%2===0){
    box('display',j%4===0?0xc5b993:0xb7c5c5,center-pitch*.356,1.21,f+.19,.755,1.67,.055,1);
    box('counter',0x827665,center, .475,f+.79,pitch-.76,.95,.564)
   }
   if(two){
    box('upperglass',j%3===1?0x50606a:0x415968,center,5.671,f+.123,pw,2.268,.061,3);
    for(const dx of [-.25,0,.25])box('window',coal,center+pitch*dx,5.67,f+.054,.057,2.252,.097,2);
    box('rail',coal,center,6.24,f+.033,pw,.052,.069,2)
   }
  }
  if(two&&(idx===2||idx===3||idx===5)){
   // Wall condenser visible at 00:10.347. Plain, unbranded shell.
   for(const x of [a+.37,b-.37]){
    box('case',0xc8c8bc,x,4.575,f-.661,.741,.647,.445);
    box('vent',0x394443,x,4.575,f-.891,.504,.505,.022,2);
    for(let k=0;k<8;k++)box('slat',0xabb4b0,x,4.365+k*.061,f-.912,.521,.014,.027,2);
    for(const dx of [-.236,.236])box('bracket',zinc,x+dx,4.219,f-.46,.039,.067,.952,2)
   }
  }
  if(up){
   const stepWidth=1.72;
   for(const [l,h]of [[a,a+stepWidth],[b-stepWidth,b]])flight(l,h,f,y);
   const len=w-stepWidth*2,bottom=H(b,start)-.28;
   add('walk',0xcac5bb,m,(bottom+y)/2,(start+f)/2,len-.001,y-bottom,f-start);
   steps.push([a+stepWidth,b-stepWidth,start,f,y]);
   for(let k=0;k<2;k++)box('handrail',zinc,m,.112+k*.894,start+.084,len,.055,.057,2);
   const N=Math.ceil(len/.147);
   for(let k=0;k<=N;k++)box('baluster',zinc,m+(k/N-.5)*(len-.083),.524,start+.084,k%9?.018:.043,k%9?.889:1.033,.032,2);
   block(m,start+.06,len,.088,H(m,start)-.18,y+1.03)
  }
 }
 for(const u of [-8.7,-15,-21,-31,-38,-44,-54,-62,-72,-79,-86,-94,-101,-113,-121,-130,-139]){
   const v=.74; trees.push([u,v,...xy(u,v)]);block(u,v,.385,.385,H(u,v),H(u,v)+3)
 }
 const site=(p)=>p[0]>-325||p[0]<-483||p[1]<59||p[1]>177?null:uv(p);
 function level(p){
  const c=site(p);if(!c)return 0;
  const [u,v]=c;if(u< -148||u> -4||v<0||v>17.34)return 0;
  for(const [a,b,c,d,y]of steps)if(u>=a&&u<=b&&v>=c&&v<=d)return y-H(u,v);
  return v<.002?0:v<=.175?.114:v<.185?.114-(v-.175)*3.3:.081
 }
 function blocked(p,y,h,r){
  const c=site(p);if(!c)return false;const [u,v]=c,f=H(u,v)+y;
  if(level(p)>y+.242)return true;
  for(const [x,z,w,d,y0,y1]of obstacles)if(f<y1-.012&&f+h>y0+.012&&Math.max(0,Math.abs(x-u)-w)**2+Math.max(0,Math.abs(v-z)-d)**2<r*r)return true;
  return false
 }
 return S.street40={parts,xy,uv,H,yaw,trees,steps,obstacles,spans,level,blocked}
}
