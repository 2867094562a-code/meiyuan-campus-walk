// Virtual multi-storey circulation. Anchors are fitted to the common playable
// floor masks, foyer cells and lift clearances. They are not surveyed positions.
// [x,z,yaw,clear lane before rails,going] in local game metres and radians.
const anchors={
 D01:[114.67185, -314.37171, 1.52919257, 1.44, 0.296],
 D02:[109.05398, -279.78273, 1.52088262, 1.44, 0.296],
 D03:[110.20571, -245.25463, 1.53003618, 1.44, 0.296],
 // End return by the number wall. Side from imagery, offset fitted to the playable shell.
 D04:[116.93471, -210.70645, 1.53635915, 1.44, 0.296],
 D05:[146.37047, -305.61889, 4.66801351, 1.44, 0.296],
 D06:[141.99422, -269.88295, 4.66989789, 1.44, 0.296],
 D07:[161.9078, -235.9722, 6.24157379, 1.44, 0.296],
 D08:[210.13492, -329.05707, 6.23675069, 1.44, 0.296],
 D09:[257.52945, -289.85746, 1.53085342, 1.44, 0.296],
 D10:[255.29185, -254.17171, 1.52919257, 1.44, 0.296],
 // End return by the number wall. Side from imagery, offset fitted to the playable shell.
 D11:[254.15463, -219.58859, 1.52541923, 1.44, 0.296],
 D12:[277.3567, -361.9622, 3.11086067, 1.44, 0.296],
 D13:[306.8667, -326.7778, 6.24687022, 1.44, 0.296],
 D14:[287.7711, -292.8322, 3.10390337, 1.44, 0.296],
 D15:[411.66105, -292.3631, 0.36369501, 1.44, 0.296],
 D16:[400.3994, -266.88, 0.37345803, 1.44, 0.296],
 D17:[466.4544, -203.1367, 0.35115515, 1.44, 0.296],
 D18:[436.3922, -177.12, 0.35272813, 1.44, 0.296],
 D19:[549.4122, -228.41, 0.35628426, 1.61, 0.296],
 D20:[533.7867, -206.6056, 0.32711705, 1.61, 0.296],
 D21:[514.8167, -151.6, 0.3100403, 1.61, 0.296],
 // SW and SE stair openings face south. Entrances to the flights are on the south landings.
 N01:[143.301604, -173.874384, -1.606461197, 1.46, 0.296],
 N02:[141.051707, -140.446019, -1.609960968, 1.46, 0.296],
 N03:[254.399213, -145.535394, -1.608479241, 1.46, 0.296],
 N04:[143.294083, -105.872581, -1.607785754, 1.46, 0.296],
 N05:[251.0656, -110.47, 3.10592778, 1.46, 0.296],
 N06:[41.8789, -130.0444, -0.03120924, 1.46, 0.296],
 N07:[-4.42351, -93.74539, 9.38040249, 1.46, 0.296],
 N08:[57.32473, -94.92623, 3.09621555, 1.46, 0.296],
 N09:[-4.52325, -58.62375, 6.24069421, 1.46, 0.296],
 N10:[54.83127, -60.88369, -0.04076015, 1.46, 0.296],
 N11:[17.31354, -24.99451, 3.09721718, 1.46, 0.296],
 N12:[58.95202, -25.18804, -0.04249109, 1.46, 0.296],
 N13:[229.02073, -34.09119, 3.11345772, 1.86, 0.287],
 A01:[441.46812, -91.36684, -2.81350467, 1.76, 0.287],
 A02:[468.1944, -37.6211, -1.26163348, 1.76, 0.287],
 A03:[332.53672, -40.91966, 0.29112793, 1.76, 0.287],
 L01:[131.84804, 64.40674, 4.63263022, 1.76, 0.287],
 A04:[439.37684, -8.16242, 1.88023915, 1.76, 0.287],
 A05:[307.2378, 100.51, 0.30567568, 1.76, 0.287],
 A06:[306.75832, 139.83414, 3.47602727, 1.76, 0.287],
 A07:[254.34817, 188.17893, -2.83377527, 1.76, 0.287],
 A08:[394.29, 101.9967, 3.45338138, 1.76, 0.287],
 A09:[353.3678, 188.4711, 0.32146543, 1.76, 0.287],
 A10:[315.01547, 282.47237, 2.3363453, 1.76, 0.287],
 G01:[56.54997, 240.49809, -0.0399429, 1.65, 0.296],
 G02:[42.25132, 289.20711, -0.09065989, 1.65, 0.296],
 G03:[33.6933, 333.9067, 6.2447758, 1.65, 0.296],
 G04:[184.04982, 244.63974, 3.06183389, 1.65, 0.296],
 G05:[203.8211, 338.1189, -0.06236651, 1.65, 0.296],
 G06:[-101.53555, 273.46139, 0.42381489, 1.65, 0.296],
 G07:[-24.5177, 303.1277, -3.14159266, 1.65, 0.296],
 W03:[-373.2789, -145.5333, 2.79723761, 1.68, 0.287],
 W05:[-478.1789, 2.8856, 0.14180742, 1.68, 0.287],
 C01:[349.26035, -230.07494, 1.10692465, 1.72, 0.296]
};
const GAP=.18,WAIST=.176,railGap=.055;
const clamp=(t,lo,hi)=>Math.max(lo,Math.min(hi,t));
function frame(s,u,v) {
 return [s.c[0]+s.ca*u-s.sa*v,s.c[1]+s.sa*u+s.ca*v]
}
const nHalf=r=>Math.ceil(r/.35-1e-7);
// The outside of the half-turn in world coordinates, for the open end walls.
// Project against the same anchor, lane width and centre gap as the physics mesh.
export function outerFlight45(id){
 const [x,z,a,lane]=anchors[id],W=lane+GAP/2,sa=Math.sin(a),ca=Math.cos(a);
 return ([X,Z])=>W-sa*(X-x)+ca*(Z-z)
}
export function fitReturns45(h,floorContains,maskContains){
 const ys=h.levelYs,anchor=anchors[h.id];
 if(!anchor)throw Error('Missing virtual stair anchor '+h.id);
 const [x,z,a,lane,pitch]=anchor,c=[x,z],width=2*lane+GAP,W=width/2;
 const runs=ys.slice(1).map((v,i)=>nHalf(v-ys[i]));
 const run=Math.max(...runs)*pitch+lane+.21,U=run/2;
 const st=h.stair={...h.stair,c,a,ca:Math.cos(a),sa:Math.sin(a),width,run,steps:runs[0]*2};
 const pt=(u,v)=>frame(st,u,v);
 const cut=[pt(-U,-W),pt(-U,W),pt(U,W),pt(U,-W)];
 // Rebuild the shaft from the facade footprint, including atrium voids where present.
 // Every shaft lies wholly in a single connected component of each floor plate.
 for(let i=1;i<ys.length;i++){
  let pieces=0;
  h.levelSlabs[i]=h.levelMasks[i].map(mask=>{
   const b=mask.bb;
   if(cut.some(([u,v])=>u<b[0]||u>b[2]||v<b[1]||v>b[3]))return mask;
   let hit=false;
   const r=mask.o;
   for(let j=0,k=r.length-1;j<r.length;k=j++){
    if((r[j][1]>z)!==(r[k][1]>z)&&x<(r[k][0]-r[j][0])*(z-r[j][1])/(r[k][1]-r[j][1])+r[j][0])hit=!hit
   }
   if(!hit)return mask;
   pieces++;
   return {...mask,h:[...mask.h,cut]}
  });
  if(pieces!==1)throw Error('Stair shaft outside floor component '+h.id+' / '+i);
 }
 const v=(W+GAP/2)/2;
 return runs.map((n,i)=>{
  const start=ys[i],end=ys[i+1],rise=end-start,mid=(start+end)/2;
  const startU=-U,endU=startU+n*pitch,midU=endU+Math.min(.92,(U-endU)/2);
  const entry=pt(-U-.89,-v),exit=pt(-U-.89,v);
  const route=[entry,pt(midU,-v),pt(midU,v),exit];
  let maskFit=true;
  for(let k=i;k<=i+1;k++)for(const u of [-U-.96,-U,0,U])for(const t of [-W,0,W])
   if(!maskContains(h,k,pt(u,t)))maskFit=false;
  const turn45={startU,endU,midU,treadV:v,lane,n,pitch,mid,dy:rise/(2*n),W,U};
  return {...st,start,end,rise,steps:2*n,entry,exit,route,turn45,maskFit,
   lowerLanding:floorContains(h,i,entry),upperLanding:floorContains(h,i+1,exit)}
 })
}
function local(s,[x,z]){
 x-=s.c[0];z-=s.c[1];
 return [x*s.ca+z*s.sa,z*s.ca-x*s.sa]
}
// One coordinate system for support, head clearance, guard centres and visible tread edges.
function height(s,u,v){
 const {endU,U,pitch,n,mid,dy}=s.turn45;
 if(u>=endU)return mid;
 const push=(v<0?u+U:endU-u);
 return (v<0?s.start:mid)+dy*clamp(Math.ceil(push/pitch-1e-7),0,n)
}
export function stairSupport45(h,p,y){
 if(!h.stair)return 0;
 const [u,v]=local(h.stair,p),w=h.stair.width*.5;
 if(Math.abs(v)>w||Math.abs(u)>h.stair.run*.5)return 0;
 let highest=0;
 for(const s of h.flights){
  if(s.start>y+.24)break;
  if(u<s.turn45.endU&&Math.abs(v)<GAP*.5)continue;
  const t=height(s,u,v);
  if(t<=y+.24)highest=Math.max(highest,t)
 }
 return highest
}
const stock=new WeakMap();
export function flightStudy(h){
 if(stock.has(h))return stock.get(h);
 const segments=[];
 const make=(s,u,v,t)=>{const [x,z]=frame(s,u,v);return [x,t,z]};
 function rail(s,u,v,t,U,V,T,kind){
  const a=make(s,u,v,t),b=make(s,U,V,T),dx=b[0]-a[0],dz=b[2]-a[2],d2=dx*dx+dz*dz;
  segments.push({a,b,dx,dz,d2,k:kind,s})
 }
 for(const s of h.flights){
  const {U,W,mid,dy,pitch,n,endU}=s.turn45;
  const xo=W-railGap,xi=GAP*.5+railGap;
  for(const side of [-1,1]){
   for(const width of [xo,xi]){
    const w=side*width;
    const y=side<0?s.start+dy*.5:s.end+dy*.5;
    const m=mid+dy*.5;
    rail(s,-U,w,y,endU,w,m,'run')
   }
   rail(s,endU,side*xo,mid+dy*.5,U-.05,side*xo,mid+dy*.5,'turn');
   // Guard the exposed edge of the actual opening, with the entry kept clear.
   rail(s,-U,side*(W+.067),s.end,U+.07,side*(W+.067),s.end,'slab');
  }
  rail(s,endU,-xi,mid+dy*.5,endU,xi,mid+dy*.5,'newel');
  if(s!==h.flights.at(-1))rail(s,-U,-xi,s.end+dy*.5,-U,xi,s.end+dy*.5,'newel');
  rail(s,U-.05,-xo,mid+dy*.5,U-.05,xo,mid+dy*.5,'turn');
  rail(s,U+.07,-W-.067,s.end,U+.07,W+.067,s.end,'slab');
  if(s===h.flights.at(-1))rail(s,-U-.064,-W-.067,s.end,-U-.064,0,s.end,'slab')
 }
 stock.set(h,segments);
 return segments
}
export function hitsFlightGuard(h,p,y,H,r){
 const st=h.stair;
 if(!st||Math.abs(p[0]-st.c[0])>st.run+1||Math.abs(p[1]-st.c[1])>st.run+1)return false;
 const [u,v]=local(st,p),hw=st.width*.5;
 if(h.id==='N01'||h.id==='N02'||h.id==='N03'||h.id==='N04'){
  // Side walls above the turn and the outer return. Keep the inner side open
  // between the facade guard and the stair foot on every landing.
  const U=st.run*.5,V=h.id==='N03'?-v:v;
  if(u<U+.15+r&&((u> -U-r&&V>1.696-r&&V<1.925+r)||(u> -5.26-r&&V< -1.696+r&&V> -1.925-r)))return true;
  if(u>U+.08-r&&u<U+.34+r&&Math.abs(v)<1.925+r)return true
 }
 if(Math.abs(u)>st.run*.5+r+.15||Math.abs(v)>hw+r+.15)return false;
 for(const s of h.flights){
  const {U,W,endU,mid,dy,pitch}=s.turn45;
  if(s.start>y+H+.28)break;
  if(y>s.end+.02)continue;
  if(Math.abs(u-U+.125)<r+.108&&Math.abs(Math.abs(v)-W+.128)<r+.106&&y<h.flights.at(-1).turn45.mid-.15)return true;
  if(u>=endU-r&&u<=U+r&&Math.abs(v)<W+r&&y<mid-.24&&y+H>mid-WAIST-.01)return true;
  if(u> -U-r&&u<endU+r&&Math.abs(v)<W+r){
   for(const lane of [-1,1]){
    if(v*lane<GAP*.5-r)continue;
    const a=clamp(u,-U,endU),top=height(s,a,lane);
    if(y>=top-.24)continue;
    const b=clamp(u+lane*r,-U,endU);
    const soffit=(lane<0?s.start:mid)+(lane<0?b+U:endU-b)*dy/pitch-WAIST;
    if(y+H>soffit-.01)return true;
   }
  }
 }
 for(const l of flightStudy(h)){
  const dx=p[0]-l.a[0],dz=p[1]-l.a[2];
  const t=clamp((dx*l.dx+dz*l.dz)/l.d2,0,1);
  if((dx-t*l.dx)**2+(dz-t*l.dz)**2>(r+.036)**2)continue;
  const low=l.a[1]+t*(l.b[1]-l.a[1]);
  if(y<low+(l.k==='slab'?1.09:1.0)&&y+H>low-(l.k==='run'?.13:.018))return true
 }
 return false
}
export {frame,WAIST,GAP};
