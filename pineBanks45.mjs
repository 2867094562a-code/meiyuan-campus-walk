// 松苑 7、6、5、4 号之间。DJI_0117 10 / 15 / 20 / 23s.
// Heights and paving fitted to the game's TIN. The upper courtyard, lower
// walk and the solid beds share their actual XZ vertices with collision.
const cache=new WeakMap();
const mix=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.min(1,Math.max(0,t));
const bed=[
 [241.77,-345.40],[243.54,-345.40],[243.54,-344.55],[253.97,-340.452],[261.90,-340.452],
 [261.90,-334.63],[259.10,-334.63],[241.77,-343.63]
];
const deckY=x=>mix(14.12,14.72,(x-241.77)/(261.90-241.77));
const smallBeds=[
 [[252.21,-334.61],[253.84,-334.61],[254.38,-330.02],[253.5,-328.48],[252.21,-328.74]],
 [[259.70,-351.58],[265.93,-351.58],[265.93,-349.8],[261.77,-349.09],[259.70,-349.71]],
 [[259.08,-321.45],[260.01,-321.45],[260.01,-313.8],[261.25,-310.13],[261.25,-309.63],[258.52,-309.63],[258.52,-310.55]],
 [[273.04,-282.26],[279.18,-282.26],[279.18,-279.23],[276.91,-278.34],[273.04,-278.34]],
 [[273.41,-276.95],[274.04,-276.95],[274.04,-270.77],[273.41,-270.77]]
];
// The eastern return has two narrow windows, a red coping and a recessed
// stone terrace. Only a perimeter mass is visible in the aerial.
const end=[[330.30,-284.40],[338.45,-284.40],[338.45,-297.66],[333.69,-297.66],[334.64,-286.39],[330.30,-286.23]];
// Local rock bank below 4. Stop short of both original connecting paths.
const strip=[[293.55,-271.94,.41],[295.68,-271.41,.74],[298.9,-270.92,.80],
 [302.8,-270.55,.70],[305.47,-270.60,.54],[308.78,-270.89,.81],[312.68,-271.83,.69],
 [316.23,-272.83,.75],[318.50,-272.91,.57],[322.16,-272.74,.69],[325.40,-272.83,.87],[327.62,-273.50,.36]];
function border(p){
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);
 return {p,left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...zs),bottom:Math.max(...zs)}
}
function collides(b,x,z,r){
 if(x<b.left-r||x>b.right+r||z<b.top-r||z>b.bottom+r)return false;
 let inside=false;
 for(let i=0;i<b.p.length;i++){
  const [X,Z]=b.p[i],[U,W]=b.p[(i+1)%b.p.length],u=U-X,w=W-Z;
  const t=clamp(((x-X)*u+(z-Z)*w)/(u*u+w*w));
  if((x-X-u*t)**2+(z-Z-w*t)**2<r*r)return true;
  if((z<Z)!==(z<W)&&x<X+(z-Z)*u/w)inside=!inside
 }
 return inside
}
export function banks45(S,plans){
 const G=S.grade22;if(cache.has(G))return cache.get(G);
 const at=G.at,rows=[],ropes=[],triangles=[],north=plans.find(p=>p.id==='D12');
 function ground(a,b,c){
  if((b[0]-a[0])*(c[2]-a[2])>(c[0]-a[0])*(b[2]-a[2]))triangles.push([a,c,b]);else triangles.push([a,b,c])
 }
 function band(keys,parts,point){
  const ts=Array.isArray(parts)?parts:Array.from({length:parts+1},(_,k)=>k/parts);
  let last;
  for(let i=1;i<keys.length;i++){
   const a=keys[i-1],b=keys[i],n=Math.ceil((b[0]-a[0])/.64);
   for(let j=i===1?0:1;j<=n;j++){
    const p=a.map((v,k)=>mix(v,b[k],j/n)),row=ts.map(t=>point(p,t));
    if(last)for(let k=0;k<ts.length-1;k++){
     ground(last[k],last[k+1],row[k+1]);ground(last[k],row[k+1],row[k])
    }
    last=row
   }
  }
 }
 // The north terrace rises along the inner diagonal to the high stair
 // landing, then eases back to the original court at the doorway.
 const seam=north.z-bed[4][1];
 const knots=[0,...north.rows.filter(r=>r.h>seam).map(r=>(r.h-seam)/(north.end-seam))];
 band(bed.slice(2,5),knots,([x,Z],t)=>{
  const z=mix(Z,-347.80,t),y=at(x,z)+.067;
  const weight=clamp((x-243.54)/4)*(1-t);
  const h=mix(y,Math.max(y,deckY(x)),weight),tie=north.height(-north.w,mix(seam,north.end,t));
  return [x,mix(h,tie,clamp((x-257.90)/4)),z]
 });
 const deckN=triangles.length;
 // Paving beside the low bank, with a return into the old lower path.
 const walk=[[291.38,-268.47,-266.982],[292.54,-270.04,-268.552],
  ...strip.map(([x,z,r])=>[x,z+r+.86,z+r+2.348]),
  [329.21,-270.49,-268.99],[330.98,-269.54,-268.052],[331.41,-269.15,-267.662]];
 band(walk,3,([x,Z,B],t)=>{const z=mix(Z,B,t);return [x,at(x,z)+.062,z]});
 const walkN=triangles.length;
 // The upper earth meets the rock edge. Taper the ends back to grade so
 // the player can reach the terrace from either direction without a jump.
 const back=strip.map(([x,z,r])=>[x,z-r-.83]);
 band(back,8,([x,z],t)=>{
  const X=x,Z=z-4.83*(1-t);
  const lift=.029+.751*t*clamp(Math.min((x-293.55)/3.4,(327.62-x)/3.4));
  return [X,at(X,Z)+lift,Z]
 });
 for(let j=0;j<strip.length;j++){
  const [x,z,r]=strip[j];rows.push([x,z-r-.83]);ropes.unshift([x,z+r+.86])
 }
 const solids=[bed,...smallBeds,end,rows.concat(ropes)].map(border);
 // A two-metre local grid narrows walking queries to neighbouring faces.
 const index=new Map(),cell=x=>Math.floor(x*.5);
 for(const q of triangles){
  const [a,b,c]=q;
  const l=cell(Math.min(a[0],b[0],c[0])),r=cell(Math.max(a[0],b[0],c[0]));
  const t=cell(Math.min(a[2],b[2],c[2])),d=cell(Math.max(a[2],b[2],c[2]));
  for(let i=l;i<=r;i++)for(let j=t;j<=d;j++){
   const key=i*1024+j;
   if(!index.has(key))index.set(key,[]);
   index.get(key).push(q)
  }
 }
 function support(x,z){
  const deck=x>=243.54&&x<=261.90&&z>=-347.80&&z<=-340.452;
  if(!deck&&(x<291.38||x>331.41||z< -281||z> -266))return;
  const hits=index.get(cell(x)*1024+cell(z));if(!hits)return;
  for(const [a,b,c] of hits){
   if(x<Math.min(a[0],b[0],c[0])||x>Math.max(a[0],b[0],c[0]))continue;
   const u=b[0]-a[0],w=b[2]-a[2],U=c[0]-a[0],W=c[2]-a[2],det=u*W-w*U;
   const s=((x-a[0])*W-(z-a[2])*U)/det,t=((z-a[2])*u-(x-a[0])*w)/det;
   if(s>=-1e-7&&t>=-1e-7&&s+t<=1.0000001)return a[1]+s*(b[1]-a[1])+t*(c[1]-a[1])-at(x,z)
  }
 }
 const res={triangles,deckN,walkN,solids,support,blocked:(x,z,r)=>solids.some(o=>collides(o,x,z,r))};
 cache.set(G,res);return res
}
export function drawBanks45(T,S,{tri,face,box,plans,brick,trim,sapling}){
 const at=S.grade22.at,{triangles,walkN}=banks45(S,plans);
 for(const [i,[a,b,c]]of triangles.entries())tri(a,b,c,i<walkN?0xcac5bb:0x82904b);
 // Use the same grade for both triangles at a shared installation edge.
 const high=([x,z],y)=>[x,y,z];
 const top=(a,b,c,col)=>{
  if((b[0]-a[0])*(c[2]-a[2])>(c[0]-a[0])*(b[2]-a[2]))tri(a,c,b,col);else tri(a,b,c,col)
 };
 const quad=(a,b,c,d,col)=>{top(a,b,c,col);top(a,c,d,col)};
 const wall=(a,b,col,cut=.12)=>{
  const c=[b[0],at(b[0],b[2])-cut,b[2]],d=[a[0],at(a[0],a[2])-cut,a[2]];
  face(a,b,c,d,col);face(b,a,d,c,col)
 };
 function surface(p,Y,col){
  const corners=p.map(([x,z])=>new T.Vector2(x,z));
  for(const ids of T.ShapeUtils.triangulateShape(corners,[])){
   const [a,b,c]=ids.map(i=>high(p[i],Y(...p[i])));top(a,b,c,col)
  }
 }
 // Pale stone cap with true mitres over an exposed reddish brick face.
 function garden(p,Y,w){
  const n=p.length,sign=Math.sign(p.reduce((s,[x,z],i)=>s+x*p[(i+1)%n][1]-z*p[(i+1)%n][0],0));
  const normal=([x,z],[u,v])=>{const s=sign/Math.hypot(u-x,v-z);return [(z-v)*s,(u-x)*s]};
  const inside=p.map(([x,z],i)=>{
   const [a,b]=normal(p[(i+n-1)%n],p[i]),[c,d]=normal(p[i],p[(i+1)%n]);
   const m=w/(1+a*c+b*d);return [x+(a+c)*m,z+(b+d)*m]
  });
  surface(p,(x,z)=>Y(x,z)-.069,0x85904b);
  for(let i=0;i<n;i++){
   const j=(i+1)%n,a=high(p[i],Y(...p[i])),b=high(p[j],Y(...p[j]));
   const c=high(inside[j],b[1]),d=high(inside[i],a[1]);
   const lo=q=>[q[0],q[1]-.094,q[2]];
   wall(lo(a),lo(b),brick);quad(a,b,c,d,trim);
   for(const [u,v] of [[a,b],[c,d]]){
    face(u,v,lo(v),lo(u),trim);face(v,u,lo(u),lo(v),trim)
   }
  }
 }
 garden(bed,x=>deckY(x)+.131,.189);
 for(const [i,p]of smallBeds.entries())garden(p,(x,z)=>at(x,z)+(i===2?.524:.292),.117);
 // End-wall return, the low roof is set back below a red perimeter cap.
 const B=13.985,r=0x913e31,wallColor=0xe9e4da;
 surface(end,()=>B,0x999990);
 for(let i=0;i<end.length;i++){
  if(i===3||i===4)continue; // backing faces are already the dorm facade
  const a=high(end[i],B),b=high(end[(i+1)%end.length],B);wall(a,b,wallColor)
 }
 for(const [x,z,w,d] of [[334.375,-284.49,8.15,.18],[338.36,-291.12,.18,12.90],[336.07,-297.56,4.76,.2],[330.39,-285.42,.18,1.68]]){
  box(x,B+.213,z,w,.428,d,wallColor);box(x,B+.458,z,w+.036,.108,d+.04,r);
 }
 for(const x of [331.77,332.61]){
  box(x,B-1.26,-284.381,.57,1.66,.044,0x43515b);
  box(x,B-1.26,-284.35,.448,1.536,.027,0x79919c);
  box(x,B-1.403,-284.328,.562,.054,.025,0x38424b);
  box(x,B-2.109,-284.297,.689,.091,.236,trim)
 }
 // Pale path and rock toe occupy the strip north of the existing Guiyuan
 // connection. No modification to the original road, grade file or drainage.
 let seed=774887;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const palette=[0x87715f,0x796451,0x958270,0x716457,0x806b61,0x887766];
 function stone(x,z,y,w,d,h){
  const tone=palette[Math.floor(rand()*palette.length)],hi=[],low=[],N=6,t=rand()*.7;
  for(let i=0;i<N;i++){
   const a=i*2*Math.PI/N+t+.18*rand(),p=w*Math.cos(a),q=d*Math.sin(a);
   hi.push([x+p*.76,y+h*(.7+rand()*.28),z+q*.74]);low.push([x+p,y-.08,z+q])
  }
  for(let i=0;i<N;i++){
   const j=(i+1)%N;
   top(hi[i],hi[j],[x,y+h,z],tone);face(low[i],hi[i],hi[j],low[j],tone)
  }
 }
 function pool(u,v,y,rock){
  const row=([x,z,d])=>{
   const a=at(x,z-d-.83)+.78,b=at(x,z+d+.86)+.493;
   return [[x,a,z-d-.83],[x,a-.14,z-d-.31],[x,y+.03,z-d],[x,y,z-d],
           [x,y,z+d],[x,y+.031,z+d],[x,b,z+d+.24],[x,b,z+d+.86]]
  };
  const A=row(u),B=row(v);
  for(const k of [0,1,3,5,6])quad(A[k],B[k],B[k+1],A[k+1],k===3?0x46584d:k===1?0x735f50:0x817365);
  for(const k of [0,2,5,7])wall(A[k],B[k],k===7?0x937e6b:0x735f50);
  if(rock){
   for(let k=0;k<7;k++)if(k!==2&&k!==4)wall(A[k],A[k+1],0x776454);
  }
  if(v===strip.at(-1)){
   for(let k=0;k<7;k++)if(k!==2&&k!==4)wall(B[k],B[k+1],0x776454)
  }
  for(const s of [-1,1]){
   const n=Math.ceil((v[0]-u[0])/.546);
   for(let i=0;i<n;i++){
    const t=(i+.5)/n,x=mix(u[0],v[0],t),z=mix(u[1],v[1],t),d=mix(u[2],v[2],t),r=mix(A[s===1?6:1][1],B[s===1?6:1][1],t);
    stone(x,z+s*(d+.282+.12*rand()),r-.128,.246+.223*rand(),.278+rand()*.18,.185+.267*rand());
    if(s>0&&i%2===0)stone(x+.076,z+d+.655,r-.277,.257+.145*rand(),.194,.324+.173*rand());
    if(rand()>.27)sapling(x+.16,r+.031,z+s*(d+.603));
    if(s<0)stone(x-.125,z-d-.052,y-.045,.366,.276,.235+rand()*.157)
   }
  }
 }
 const level=i=>i<2?10.715:i<4?10.596:10.522;
 for(let i=0;i<strip.length-1;i++)pool(strip[i],strip[i+1],level(i),i===0||i===2||i===4);
 for(const i of [0,2,4,strip.length-1]){
  const [x,z,r]=strip[i];
  for(let j=0;j<4;j++)stone(x,z+r*(j-1.5)/1.84,level(Math.max(0,i-1))-.041,.292,r*.42,.201+.12*rand())
 }
 return {paverVertices:walkN*3}
}
