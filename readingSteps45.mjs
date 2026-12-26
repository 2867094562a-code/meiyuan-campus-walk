// Layout from 图文中心_014, 018, 034 and 2025年学院宣传片 170.0 s.
// Looking INTO the court (+v), the left-hand flight is +u. The 18/10
// visible edges meet on a common landing. The bookcase rises to gallery 2.
const W=5.85,S=1.17,A=.38,P=3.215,Q=4.735,B=7.57,end=10.6;
const Y=3.24,turn=7.91,edge=10.18;
const N=12,outer=-10.41;
function run(x0,x1,a,b,n,lo,hi){
 return Array.from({length:n},(_,j)=>({x0,x1,a:a+(b-a)*j/n,b:a+(b-a)*(j+1)/n,y:lo+(hi-lo)*(j+1)/n}))
}
const stages=[[A,P,0,Y*.5],[Q,B,Y*.5,Y]];
const fine=stages.flatMap(([a,b,y,t])=>run(S,W,a,b,9,y,t));
const seats=stages.flatMap(([a,b,y,t])=>run(-W,S,a,b,5,y,t));
const lerp=(a,b,u)=>a+(b-a)*u;
export function readingSteps45(toWorld,top,angle){
 const side=run(turn,edge,W,end,N,Y,top);
 function height(x,z){
  if(z<A||z>=end||x<outer||x>=end)return 0;
  if(x>=W)return z>=turn&&z<=edge?side.find(t=>x<t.b)?.y??top:0;
  if(z>=B)return Y;
  if(z>=P&&z<Q)return Y*.5;
  return (x>=-W&&x<S?seats:fine).find(t=>z<t.b)?.y??0
 }
 function blocked(x,z,y,H,r){
  if(z<A-r-.14||z>end+.38+r||x<outer-.25-r||x>end+r||y>=top+1.1)return false;
  const dx=Math.abs(x-S);
  if(z<=B+r&&dx<r+.038){
   for(const [a,b,lo,hi] of stages)if(z>=a-r&&z<=b+r&&y<lerp(lo,hi,(z-a)/(b-a))+1.18)return true
  }
  if(y<top-.015){
   if(z>A-.09-r&&z<turn+r&&Math.abs(x+W)<r+.115)return true;
   if(Math.abs(x-outer)<r+.076&&z>A-r-.06&&z<end&&y<height(outer,z)+1.09)return true;
   if(z>A-.09-r&&z<turn&&Math.abs(x-W)<r+.09)return true;
   if(Math.abs(z-10.43)<r+.18&&x>=outer-r)return true;
   if(x>W-r&&x<end&&Math.abs(z-turn)<r+.077)return true;
   if(height(x,z)>y+.24)return true
  }
  if(x<outer+.16+r&&x>outer-.15-r&&z>turn-.24-r&&y<top-.01)return true;
  if(y<top+1.08&&x>=W-r&&x<=end&&Math.abs(z-turn)<r+.071)return true;
  return false
 }
 const places=[];
 for(const [j,t] of seats.entries())for(let i=0;i<8;i++){
  const x=-W+.74+i*.78,k='court-'+j+'-'+i,[px,pz]=toWorld(x,t.a-.012);
  const key='L01/0/seat-'+k;
  // The sitting pivot is just in front of the riser. The approach, feet
  // and standing exit all belong to the lower tread.
  places.push({id:key,key,localId:k,building:'L01',floor:0,mode:'seat',label:'中庭坐阶',x:px,z:pz,
   y:t.y+.012,floorY:t.y-Y/10,angle,exits:[0,-.08,.08].map(a=>toWorld(x+a,t.a-.37))})
 }
 return {height,blocked,places,fine,seats,side,mezz:Y,opening:[turn,edge]}
}
export function makeReadingSteps45(q,box){
 const {fine,seats,side}=q.reading;
 const iron=0xe0e3df,metal=0x83888a,oak=0xbc8a57,birch=0xd2a16c,ash=0x966541;
 function plate(x0,x1,z0,z1,y,color,trim=true){
  const w=x1-x0,x=(x0+x1)/2;
  box(x,y/2,(z0+z1)/2,w,y,z1-z0,color,0,0,'stone');
  if(trim){
   box(x,y-.012,z0+.009,w,.024,.027,0xd0d0cc);
   box(x,y-.043,z0+.001,w,.034,.008,0x696e73)
  }
 }
 for(const t of fine){
  plate(t.x0,t.x1,t.a,t.b,t.y,0x929599);
  plate(outer,-W,t.a,t.b,t.y,0xa5a8ac);
  box(outer,t.y*.5,(t.a+t.b)/2,.133,t.y,t.b-t.a,oak)
 }
 // Opposite the dogleg ramp, photo 034 shows a further stair behind the seat rail.
 plate(outer,-W,P,Q,Y*.5,0xa3a6ab,false);
 plate(outer,-W,B,10.55,Y,0xa4a9ac,false);
 for(const [a,b,y,h] of [[A,P,0,Y/2],[P,Q,Y/2,Y/2],[Q,B,Y/2,Y],[B,10.46,Y,Y]]){
  const r=h-y,L=Math.hypot(b-a,r),n=Math.ceil((b-a)/.14);
  for(const m of [.15,1.055])box(outer,(y+h)/2+m,(a+b)/2,.071,.052,L,iron,0,-Math.atan2(r,b-a));
  for(let j=0;j<=n;j++)box(outer,y+r*j/n+.598,a+(b-a)*j/n,j%8?.022:.046,.909,.039,iron);
  if(!r)box(outer,h/2,(a+b)/2,.132,h,b-a,oak)
 }
 for(const t of seats){
  plate(t.x0,t.x1,t.a,t.b,t.y,0xa5a8ab);
  box((S-W)*.5,t.y-.302,t.a-.003,S+W,.036,.018,0x777b81)
 }
 plate(-W,W,P,Q,Y*.5,0xa9abae,false);
 plate(-W,W,B,10.55,Y,0xa4a9ac,false);
 // A small side flight makes up the remaining game height to the second
 // gallery without raising the measured number of steps on the front.
 for(const t of side){
  const x=(t.a+t.b)/2;
  box(x,t.y/2,(turn+edge)*.5,t.b-t.a,t.y,edge-turn,0x9b9d9e,0,0,'stone');
  box(t.a+.012,t.y-.013,(turn+edge)*.5,.038,.027,edge-turn,iron);
  box(x,t.y/2,turn,t.b-t.a,t.y,.15,oak);
  box(x,t.y+.478,turn,.041,.991,.043,iron)
 }
 const rise=q.top-Y;
 box((W+end)*.5,Y+rise*.5+.953,turn,Math.hypot(end-W,rise),.059,.053,iron,0,0,'solid',Math.atan2(rise,end-W));
 for(const [a,b,lo,hi] of stages){
  const h=hi-lo,L=Math.hypot(b-a,h),slope=-Math.atan2(h,b-a);
  for(const y of [.19,1.084])box(S,(lo+hi)/2+y,(a+b)/2,.075,.056,L+.015,iron,0,slope);
  for(let j=0;j<=18;j++)box(S,lo+h*j/18+.632,a+(b-a)*j/18,j%9?.024:.059,.917,.043,iron)
 }
 // Timber on the returns follows the gallery datum, with recessed joints.
 for(const s of [-1,1]){
  const far=turn;
  const x=s*(W+.081),mid=(far+A)/2,w=far-A;
  const wallTop=s<0?Y+.12:q.top;
  box(x,wallTop*.5,mid,.159,wallTop,w,oak);
  for(let j=1;j<(s<0?5:7);j++)box(s*(W-.002),.704*j,mid,.012,.014,w,ash);
  for(let j=0;j<4;j++)box(s*(W-.003),wallTop*.5,A+j*w/4,.013,wallTop,.012,ash);
  box(x,wallTop-.14,mid,.196,.21,w,birch);
  box(x,wallTop+1,mid,.058,.062,w,iron);
  const n=Math.ceil(w/.156);
  for(let j=0;j<=n;j++)box(x,wallTop+.5,A+w*j/n,.036,1,.027,iron)
 }
 const last=.5*(end-10.38)+10.38;
 // Three pieces of skirting bound a recessed panel under the bookcase.
 const left=-5.13,right=-1.86;
 box((outer+W)/2,Y*.5,last,W-outer,Y,.20,oak);
 box((outer+W)/2,(q.top+Y+.57)/2,last,W-outer,q.top-Y-.57,.20,oak);
 for(const [a,b] of [[outer,left],[right,W]])box((a+b)/2,Y+.285,last,b-a,.57,.20,oak);
 box((left+right)/2,Y+.285,10.57,right-left,.57,.042,0x86583a);
 box((outer-W)/2,q.top-.077,10.234,-W-outer,.151,.44,birch);
 box((outer-W)/2,Y+.27,10.343,-W-outer,.48,.05,oak);
 box((W+end)/2,q.top*.5,last,end-W,q.top,.20,oak);
 for(let j=0;j<3;j++)box((right+W)/2,Y+j*.235,10.384,W-right,.013,.016,ash);
 for(let j=-1;j<6;j++)box(j*1.08,Y+.31,10.381,.014,.614,.013,ash);
 // Shelf tiers are backed by a book atlas in gallery45. Top niche stays
 // sparse, in agreement with 014 and 018. The letters at the event were temporary.
 const bookY=Y+.582;
 for(let i=0;i<4;i++){
  const y=bookY+.352*i;
  box((outer-W)/2,y+.157,10.367,-W-outer,.326,.049,0x815a3c);
  box((outer-W)/2,y,10.278,-W-outer,.038,.299,birch);
  for(let j=0;j<=4;j++)box(outer+j*(-W-outer)/4,y+.17,10.264,.032,.332,.271,oak);
  box(0,y+.157,10.367,W*2,.326,.049,0x513722);
  box(0,y,10.278,2*W,.038,.299,birch);
  for(let j=-5;j<=5;j++)box(j*1.078,y+.17,10.264,.031,.332,.271,oak);
 }
 box(0,q.top-.059,10.246,2*W,.116,.36,birch);
 for(const x of [-4.45,1.95,4.7]){
  box(x,bookY+1.154,10.231,.34,.161,.114,0xb09357);
  box(x,bookY+1.153,10.163,.288,.121,.032,0xeadcb9)
 }
 box(outer-.01,(q.top+Y)*.5,(turn+end)*.5,.13,q.top-Y,end-turn,oak);
 for(const x of [-3.9,-1.34]){
  box(x,Y+.193,9.8,.147,.386,.147,metal,0,0,'column');
  box(x,Y+.399,9.8,.147,.038,.147,0x393e3f,0,0,'column')
 }
}
