// Return next to the book wall (014, 034, 芒种 16.32s).
// The measured information is the visible shape only, not the slope.
const left=6.09,mid=8.28,right=10.49,start=-8.32,turn=5.41,back=7.73,front=-10.6;
export function ramp45(top){
 const dy=top*.5,slope=dy/(turn-start);
 function level(x,z){
  if(x<left||x>right||z<front||z>back)return 0;
  if(z>turn)return dy;
  const y=Math.max(0,(z-start)*slope);
  return x>=mid?y:top-y
 }
 // The return is open underneath only where a standing person fits.
 function support(x,z,y){
  const h=level(x,z);return h-y>2.02?0:h
 }
 function blocked(x,z,y,H,r){
  const touch=.063+r;
  if(x<left-touch||x>right+touch||z<front-touch||z>back+touch||y>top+1.17)return false;
  const height=level(x,z);
  if(height>y+.245&&y+H>height-.31)return true;
  if(Math.abs(z-back)<touch&&y<dy+1.065)return true;
  if(Math.abs(x-mid)<touch&&z<turn+touch){
   const local=Math.min(dy,Math.max(0,z-start)*slope);
   if((z>=start-touch&&y<local+1.07&&y+H>local-.28)||(y<top-local+1.07&&y+H>top-local-.28))return true
  }
  for(const u of [left,right])if(Math.abs(x-u)<touch&&z<=back&&z>=((u===right)?start:front)){
   const h=level(u,z);
   if(y<h+1.06&&y+H>h-.31)return true
  }
  return false
 }
 return {support,blocked,opening:[left,mid]}
}
export function buildRamp45(q,box){
 const top=q.top,iron=0xe0e5e8,oak=0xbd8853;
 const parts=[
  [mid,right,start,turn,0,top*.5],
  [left,mid,start,turn,top,top*.5],
  [left,right,turn,back,top*.5,top*.5],
  [left,mid,front,start,top,top]
 ];
 for(const [x1,x2,a,b,y,Y] of parts){
  const t=-Math.atan2(Y-y,b-a),L=Math.hypot(b-a,Y-y),z=(a+b)*.5,H=(y+Y)*.5;
  box((x1+x2)*.5,H-.095/Math.cos(t),z,x2-x1,.19,L,0xaaaeb0,0,t);
  for(const x of [x1,x2]){
   box(x,H-.069,z,.117,.351,L,oak,0,t);
   for(const h of [.16,1.061])box(x,H+h,z,.065,.057,L,iron,0,t);
   const n=Math.ceil((b-a)/.152);
   for(let j=0;j<n;j++){
    const f=(j+.5)/n;
    box(x,y+(Y-y)*f+.55,a+(b-a)*f,.032,1.002,j%8?.022:.047,iron)
   }
  }
 }
 box((left+right)*.5,top*.25,back,right-left,top*.5,.14,oak);
 for(const h of [.15,1.05])box((left+right)*.5,top*.5+h,back,right-left,.049,.062,iron);
 for(let j=0;j<30;j++)box(left+(j+.5)*(right-left)/30,top*.5+.55,back,.033,1,.033,iron)
}
