import {meiLinkBlocked45,drawMeiLink45} from './meiLink45.mjs';
import {drawPlumEnds45,plumEndsBlocked45} from './plumEntrance45.mjs';
// 梅苑 1. Aerial 018 and DJI_0124 at 21 s show a shop row BELOW the red
// roof walk, not a seventh dorm floor. The three flights and pads are fitted
// to the retained D18 door, 桂园 plaza and eastern service road.
const x=401.6,z=-181.58,c=.9418441497662651,s=.33604999263660357;
export const plumPoint45=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
export const plumUV45=(X,Z)=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
const left=-6.92,right=61.34,back=2.30,front=26.65;
const high=8.27,half=7.77,west=7.17,low=5.07;
const mix=(a,b,f)=>a+(b-a)*Math.max(0,Math.min(1,f));
const near=(X,Z)=>X>385&&X<462&&Z> -182&&Z< -134;
const lines=[
 // Axis, horizontal limits, height at upper edge, count, rise.
 ['u',-2.50,-.80,4.10,6.40,high,5,.10,1],
 ['v',-4.70,-2.50,6.40,8.50,half,6,.10,-1],
 ['u',-5.38,-.80,13.35,21.70,west,14,.15,-1]
];
const stairs=lines.map(([axis,a,b,t,d,H,n,dy,sign])=>{
 const along=axis==='u',pitch=(along?b-a:d-t)/n;
 const rect=j=>{
  const k=sign<0?j:n-1-j;
  return along?[a+k*pitch,a+(k+1)*pitch,t,d,H-j*dy]:[a,b,t+k*pitch,t+(k+1)*pitch,H-j*dy]
 };
 return {axis,a,b,t,d,H,n,dy,pitch,sign,rect};
});
function target(u,v,g){
 const l=mix(west,low,(u+5.38)/4.58);
 const H=u<-.80?mix(mix(half,west,(v-6.40)/2.10),high,(u+2.5)/1.7)
              :mix(high,g,Math.min(1,(7.96-v)/5.66)*Math.min(1,(u+.80)/2.4));
 let k=u<-.8?mix(H,l,(v-10.55)/1.09):mix(H,l,(v-11.42)/.22);
 const exit=mix(21.7,18.5,(u+.8)/5.2);
 k=mix(k,g,(v-exit)/(front-exit));
 k=mix(k,g,(u-52.5)/(right-52.5));
 k=mix(k,g,(-4.7-u)/(-4.7-left)*Math.max(0,Math.min(1,(10.55-v)/2)) +
  (-5.38-u)/(-5.38-left)*Math.max(0,Math.min(1,(v-8.55)/2)));
 if(v<4.1&&u<1.6)k=mix(k,g,(4.1-v)/(4.1-back));
 if(u<=left||u>=right||v<=back||v>=front)return g;
 return k;
}
const within=(u,v)=>u>=left&&u<=right&&v>=back&&v<=front;
const knobs=(a,b,step,bars)=>[...new Set([a,b,...bars,...Array.from({length:Math.floor((b-a)/step)},(_,j)=>a+step*j)].map(v=>+v.toFixed(5)))].sort((a,b)=>a-b);
export function installPlum45(S){
 const G=S.grade22;
 if(!G||!S.layout.some(t=>t.id==='D18'))return;
 const [eu,ev]=knots45(G);
 const U=knobs(left,right,1.02,[-5.38,-4.7,-2.5,-.80,1.6,4.4,52.50,56.1,59.35,...eu]),V=knobs(back,front,.74,[4.1,6.4,7.96,8.5,8.55,10.55,11.42,11.64,13.35,18.5,21.7,22.5,24,25.4,...ev]);
 // This grid is built before the local override is enabled. The game and
 // the drawn triangles share both vertex heights and interpolation diagonals.
 const heights=V.map(v=>U.map(u=>target(u,v,G.at(...plumPoint45(u,v)))));
 function index(A,t){
  let l=0,r=A.length-1;while(r-l>1){let k=(l+r)>>1;if(A[k]<=t)l=k;else r=k}return l;
 }
 function at(u,v){
  const i=index(U,u),j=index(V,v),k=(u-U[i])/(U[i+1]-U[i]),l=(v-V[j])/(V[j+1]-V[j]);
  const a=heights[j][i],b=heights[j][i+1],d=heights[j+1][i+1],e=heights[j+1][i];
  return k>=l?a+(b-a)*k+(d-b)*l:a+(e-a)*l+(d-e)*k;
 }
 function grade(X,Z){
  if(!near(X,Z))return;
  const [u,v]=plumUV45(X,Z);
  if(within(u,v))return at(u,v)
 }
 function level([X,Z]){
  if(!near(X,Z))return 0;
  const [u,v]=plumUV45(X,Z);
  for(const f of stairs){
   if(u<f.a||u>f.b||v<f.t||v>f.d)continue;
   const a=f.axis==='u'?u-f.a:v-f.t;
   const j=Math.min(f.n-1,Math.floor(a/f.pitch));
   return Math.max(0,f.H-(f.sign<0?j:f.n-1-j)*f.dy-at(u,v))
  }
  return 0
 }
 // Same local extents as the solid parapet, planted returns and stair cheeks.
 const blocks=[];
 const add=(a,b,t,d,high,fixed=false)=>blocks.push({a,b,t,d,high,fixed});
 add(-.87,52.5,11.34,11.735,high+.63,true);
 add(52.5,61.32,11.36,11.69,.61);
 add(-.91,-.69,6.39,11.52,high+.62,true);
 add(-4.78,-.79,3.84,4.08,half+.72,true);
 add(-4.91,-4.70,4,8.49,half+.69,true);
 add(-2.49,-.8,6.41,10.55,high+.16,true);
 add(-5.38,-.80,10.57,13.34,west+.61,true);
 add(-5.38,-.8,21.71,22.5,.52);
 function blocked([X,Z],y,H,R){
  if(meiLinkBlocked45(plumUV45,G.at,X,Z,y,H,R))return true;
  if(plumEndsBlocked45(plumUV45,G.at,X,Z,y,H,R))return true;
  if(!near(X,Z))return false;
  const [u,v]=plumUV45(X,Z);
  if(!within(u,v))return false;
  for(const b of blocks){
   const a=Math.max(b.a-u,u-b.b,0),d=Math.max(b.t-v,v-b.d,0);
   if(a*a+d*d>=R*R)continue;
   if(y+at(u,v)<(b.fixed?b.high:at(Math.min(b.b,Math.max(b.a,u)),b.t)+b.high)-.002&&y+H>-.15)return true
  }
  return false
 }
 fitLight45(G,U,V);
 const api={grade,at,level,blocked,heights,U,V,stairs,blocks};
 Object.defineProperty(S,'plum45',{value:api,enumerable:false,configurable:true});
 return api;
}

export function drawPlum45(T,scene,S){
 const p=S.plum45;if(!p)return;
 const {U,V,heights,at,stairs}=p;
 const out=[],rgb=[],items=[],mat=new T.Matrix4(),cache=new Map();
 const red=0xac5743,terra=0xad6651,brick=0xbe7961,cream=0xe3d8c5,gray=0xb9b6af,stone=0xa8a29b,shade=0x393a39,iron=0x494746;
 function vertex(a,hue){
  if(!cache.has(hue))cache.set(hue,new T.Color(hue));
  const col=cache.get(hue);out.push(...a);rgb.push(col.r,col.g,col.b)
 }
 function tri(a,b,d,col){vertex(a,col);vertex(b,col);vertex(d,col)}
 const v=(u,w,y)=>{const [X,Z]=plumPoint45(u,w);return [X,y,Z]};
 function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
 function deck(a,b,t,d,y,col){quad(v(a,t,y),v(a,d,y),v(b,d,y),v(b,t,y),col)}
 function face(a,t,b,d,lo,hi,col){quad(v(a,t,lo),v(b,d,lo),v(b,d,hi),v(a,t,hi),col)}
 const hue=(u,v)=>{
  if(u<-.8&&v>10.55&&v<13.35&&u>-5.38||u<-0.8&&u>-2.5&&v>6.4&&v<10.55||u<-.8&&v>21.70&&v<22.5&&u>-5.38)return 0x849758;
  if(v>11.56&&u>=-.8)return v<24.08?0xafa39a:v>25.48?0xadb497:0xb3a59c;
  if(u<0||v>=7.94)return terra;
  return u>17&&u<37?0xb6b4ab:0xa7b685;
 };
 for(let i=0;i<U.length-1;i++)for(let j=0;j<V.length-1;j++){
  const u=(U[i]+U[i+1])*.5,w=(V[j]+V[j+1])*.5;
  if(stairs.some(h=>u>=h.a&&u<=h.b&&w>=h.t&&w<=h.d))continue;
  const pt=(k,l)=>v(U[i+k],V[j+l],heights[j+l][i+k]);
  quad(pt(0,0),pt(0,1),pt(1,1),pt(1,0),hue(u,w));
 }
 // Retain the slightly bevelled seam of the packed lawn along its TIN cuts.
 function skirt(A,f){
  for(let i=1;i<A.length;i++){
   const [a,t]=f(A[i-1]),[b,d]=f(A[i]),y=at(a,t),Y=at(b,d);
   quad(v(a,t,y-.132),v(b,d,Y-.132),v(b,d,Y+.002),v(a,t,y+.002),stone);
  }
 }
 skirt(U,u=>[u,back]);skirt(U,u=>[u,front]);skirt(V,w=>[left,w]);skirt(V,w=>[right,w]);
 for(const f of stairs)for(let j=0;j<f.n;j++){
  const [a,b,t,d,y]=f.rect(j);
  deck(a,b,t,d,y,j%2?0xc6c2b9:0xccc7bf);
  if(f.axis==='u'){
   const k=f.sign>0?a:b;
   face(k,t,k,d,y-f.dy,y,stone);
   deck(k+(f.sign>0?.016:-.047),k+(f.sign>0?.047:-.016),t+.046,d-.046,y+.002,0x827b72);
   for(const z of [t,d])face(a,z,b,z,y-f.dy-.008,y,gray)
  }else{
   face(a,d,b,d,y-f.dy,y,stone);deck(a+.046,b-.046,d-.047,d-.016,y+.002,0x827b72);
   for(const u of [a,b])face(u,t,u,d,y-f.dy-.008,y,gray)
  }
 }
 // The two long edges may slope independently. Interpolate only over a
 // single grid interval, including the painted bands on the forecourt.
 function strip(a,b,t,d,hue,dy=.005){
  const us=[a,...U.filter(u=>u>a&&u<b),b],vs=[t,...V.filter(v=>v>t&&v<d),d];
  const pt=(u,w)=>v(u,w,at(u,w)+dy);
  for(let i=1;i<us.length;i++)for(let j=1;j<vs.length;j++){
   const a=us[i-1],b=us[i],t=vs[j-1],d=vs[j];
   quad(pt(a,t),pt(a,d),pt(b,d),pt(b,t),hue);
  }
 }
 function box(a,b,t,d,y,Y,col){
  const [X,Z]=plumPoint45((a+b)*.5,(t+d)*.5),w=b-a,h=Y-y,l=d-t;
  if(w<=0||h<=0||l<=0)throw Error('Invalid plum return');
  items.push([mat.set(c*w,0,-s*l,X,0,h,0,(y+Y)*.5,s*w,0,c*l,Z,0,0,0,1).clone(),col])
 }
 // Light bands continue from the shop thresholds onto the lower forecourt.
 for(let j=0;j<=9;j++){
  const u=-.57+j*5.87;
  strip(u,u+.265,12.13,23.51,cream,.008)
 }
 strip(-.80,52.53,11.78,12.13,0xd1c8bb);
 strip(4.6,14.3,23.50,26.65,0xc4c1b9);
 strip(39.42,44.7,23.50,26.65,0xc4c1b9);
 strip(-.55,52.53,7.88,8.012,cream);
 strip(-.55,52.53,10.98,11.075,0xdb9f79);
 for(let u=.75;u<52;u+=1.33)strip(u,u+.015,8.035,10.94,0x955641);
 for(let w=8.20;w<10.86;w+=.255)strip(-.54,52.45,w,w+.012,0x925144);
 // One continuous retaining face. Glazing lies behind recessed metallic
 // frames, with service vents and changes in fascia width. No shop interiors
 // or text are inferred.
 box(-.8,52.50,11.36,11.647,low-.06,high+.48,0x934633);
 box(-.80,52.5,11.305,11.678,high+.477,high+.582,0xb5654b);
 box(-.79,52.46,11.649,11.735,low+.002,low+.118,gray);
 const bays=[-.72,3.91,7.05,17.66,23.08,28.23,33.46,40.76,43.43,46.11,52.44];
 const signs=[0xcc415d,null,0xd47631,0x707878,0x433732,0xe6d7c1,0x493938,0x5a5149,null,0xd4e3e3];
 for(let i=0;i<bays.length-1;i++){
  const a=bays[i]+.097,b=bays[i+1]-.097,w=b-a,Y=low+2.375;
  const louver=i===1||i===8;
  const t=11.657,fascia=[.843,.38,.882,.896,.89,.895,.893,.894,.37,1.014][i];
  box(a,b,t,11.68,low+.118,Y,shade);
  if(louver){
   for(let j=0;j<24;j++)box(a+.03,b-.03,11.68,11.72,low+.174+j*.09,low+.24+j*.09,j%2?0x736f65:0x807e73)
  }else{
   const n=Math.max(3,Math.round(w/1.08)),pitch=w/n;
   for(let j=0;j<n;j++){
    const l=a+j*pitch+.038,r=l+pitch-.076;
    box(l,r,11.681,11.704,low+.155,Y-.333,[0x65787a,0x64767d,0x53676e,0x788889][(j+2*i)%4]);
    box(l,r,11.681,11.705,Y-.291,Y-.037,0x879397);
    box(l-.042,l-.001,11.68,11.735,low+.121,Y,0x2e3435);
    if(j===Math.floor(n/2))for(const u of [l-.117,l+.062])box(u,u+.024,11.711,11.764,low+.75,low+1.35,0xb8b8ae)
   }
   // Untitled fascias. The longer orange and dark bands share a pale rain cap.
   box(a-.064,b+.061,11.663,12.00,Y,Y+fascia,signs[i]);
   if(i===2){
    for(const x of [a+.08,a+1.68,b-1.77,b-.51])box(x,x+.451,11.713,11.76,low+.155,Y-.073,0xac522b)
   }
   if(i===9)for(const x of [a+.18,b-.30])box(x,x+.121,11.695,11.751,low+.146,Y-.074,0x899ba0);
   // Aluminium threshold, reveal, air grille and drip edge. Fascias have
   // individual widths and colours without invented business names.
   box(a,b,11.702,11.746,low+.12,low+.149,0xbebeb7);
   box(a-.065,b+.062,11.993,12.024,Y+fascia-.045,Y+fascia+.004,0xd1cabe);
   box(a-.042,b+.033,11.995,12.009,Y+.016,Y+.038,0xaba599);
   for(let j=0;j<=n;j++){
    const l=a+j*pitch;
    box(l-.025,l+.018,11.72,11.748,low+.155,Y-.01,0x566366)
   }
   if(i===2||i===4||i===6){
    box(a+.05,a+.71,11.704,11.948,Y-.421,Y-.02,0xbbb8b0);
    for(let j=0;j<6;j++)box(a+.09,a+.65,11.945,11.966,Y-.376+j*.053,Y-.351+j*.053,0x666863)
   }
   box(a-.055,b+.04,11.668,11.997,Y-.033,Y,0x756e65)
  }
  box(a-.091,b+.08,11.675,12.174,Y+fascia,Y+fascia+.074,louver?0x817b73:0xc5bfb4);
  if(i>0&&!louver){
   const l=a+.01;
   box(l,l+.362,11.707,11.752,low+.067,Y-.114,0x75695e);
   for(let j=0;j<19;j++)box(l,l+.362,11.751,11.764,low+.157+j*.106,low+.179+j*.106,0xaea697)
  }
 }
 // Side copings enclose only the drop. The main route turns back west
 // along the raised walk; its 2.2 m returns stay free of the planters.
 box(-.90,-.695,6.43,11.55,west-.7,high+.5,red);
 box(-.925,-.678,6.4,11.56,high+.49,high+.607,0xbd7158);
 function curve(a,b,t,d,base,up,clr){
  const n=Math.max(2,Math.ceil((b-a)/.36)),dv=Math.max(2,Math.ceil((d-t)/.36));
  for(let i=0;i<n;i++)for(let j=0;j<dv;j++){
   const x=a+(b-a)*i/n,z=t+(d-t)*j/dv,X=a+(b-a)*(i+1)/n,Z=t+(d-t)*(j+1)/dv;
   const v0=(u,w)=>v(u,w,base(u,w)+up);
   const lo=(u,w)=>v(u,w,Math.min(at(u,w)-.092,base(u,w)-.12));
   quad(v0(x,z),v0(x,Z),v0(X,Z),v0(X,z),clr);
   if(i===0)quad(v0(x,z),lo(x,z),lo(x,Z),v0(x,Z),gray);
   if(i===n-1)quad(v0(X,z),lo(X,z),lo(X,Z),v0(X,Z),gray);
   if(j===0)quad(v0(x,z),lo(x,z),lo(X,z),v0(X,z),gray);
   if(j===dv-1)quad(v0(x,Z),lo(x,Z),lo(X,Z),v0(X,Z),gray);
  }
 }
 curve(52.5,61.31,11.36,11.69,(u)=>at(u,11.36),.61,red);
 curve(-4.8,-.805,3.84,4.08,()=>half,.695,red);
 curve(-4.91,-4.70,4.08,8.49,()=>half,.685,red);
 curve(-2.49,-.8,6.41,10.55,()=>high,.091,0x74904d);
 curve(-5.38,-.80,10.57,13.34,(u,w)=>mix(west+.16,at(u,w)+.09,(w-10.57)/2.77),.08,0x789454);
 curve(-5.38,-.80,21.71,22.50,(u)=>at(u,21.71),.42,0x7a8f55);
 // Trim the long planters with a light retaining edge. Numbered facade,
 // occupied floors, lamps and original canopy remain outside this mesh.
 for(const [a,b,t,d]of [[-2.49,-2.32,6.41,10.55],[-2.49,-.8,6.41,6.59]])
  curve(a,b,t,d,()=>high,.16,cream);
 curve(-5.38,-.80,13.24,13.34,(u)=>at(u,13.35),.27,cream);
 curve(-5.38,-.80,21.71,21.82,(u)=>at(u,21.71),.49,cream);
 // Low open metal return beside the upper landing.
 for(let i=0;i<=13;i++){
  const x=-4.70+i*.153;
  box(x,x+.036,3.919,3.953,half+.697,half+1.063,iron)
 }
 box(-4.73,-2.67,3.91,3.966,half+1.052,half+1.102,iron);
 const surf=new T.BufferGeometry();
 surf.setAttribute('position',new T.Float32BufferAttribute(out,3));
 surf.setAttribute('color',new T.Float32BufferAttribute(rgb,3));surf.computeVertexNormals();surf.computeBoundingSphere();
 // Absolute terrain heights are already included here. Use the nominal
 // walk surface channel so the solar field and lamp spill conform to this mesh.
 surf.setAttribute('nominalY',new T.BufferAttribute(new Float32Array(out.length/3),1));
 const ground=new T.Mesh(surf,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}));
 ground.userData.plumGround45=true;ground.name='梅苑1 / 分层前场与三跑外阶';
 const shops=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.76}),items.length);
 items.forEach(([m,hue],i)=>{shops.setMatrixAt(i,m);shops.setColorAt(i,new T.Color(hue))});
 shops.name='梅苑1 / 步道下方铺面';shops.computeBoundingSphere();
 for(const item of [ground,shops]){
  item.userData.absolute22=true;item.receiveShadow=item.castShadow=true;scene.add(item)
 }
 const ends=drawPlumEnds45(T,scene,plumPoint45);
 const meiLink=drawMeiLink45(T,scene,plumPoint45,S.grade22);
 return {ground,shops,ends,meiLink}
}

// Integrate terrace breaks into the light receiver supplied by grade22. Keep
// the existing TIN outside the cut. Inside, cut the same two triangles per
// cell as the plaza. Walkable stair noses are well outside the lamp patches.
function split45(poly,k,t,sign){
 const outer=[],inner=[];
 if(poly.length){
  let a=poly.at(-1),u=(a[k]-t)*sign;
  for(const b of poly){
   const v=(b[k]-t)*sign;
   if((u<0)!==(v<0)){
    const p=a.map((x,i)=>x+(b[i]-x)*u/(u-v));p[k]=t;outer.push(p);inner.push(p)
   }
   (v<0?outer:inner).push(b);a=b;u=v;
  }
 }
 return [inner,outer]
}
function knots45(G){
 const extra=[[],[]];
 for(const loop of G.facets25(385,-182,462,-134)){
  let a=plumUV45(loop.at(-1)[0],loop.at(-1)[2]);
  for(const q of loop){
   const b=plumUV45(q[0],q[2]);
   for(const [k,t]of [[1,front],[0,left],[0,right]]){
    if((a[k]<t)===(b[k]<t))continue;
    const i=1-k,d=a[i]+(b[i]-a[i])*(t-a[k])/(b[k]-a[k]);
    if(i===0?d>left&&d<right:d>20&&d<front)extra[i].push(+d.toFixed(4));
   }
   a=b
  }
 }
 return extra
}
function fitLight45(G,U,V){
 const source=G.facets25;
 G.facets25=(x0,z0,x1,z1)=>{
  const old=source(x0,z0,x1,z1);
  if(x1<385||x0>462||z1< -182||z0> -134)return old;
  const box=[plumUV45(x0,z0),plumUV45(x1,z0),plumUV45(x0,z1),plumUV45(x1,z1)];
  const u0=Math.min(...box.map(v=>v[0])),u1=Math.max(...box.map(v=>v[0])),v0=Math.min(...box.map(v=>v[1])),v1=Math.max(...box.map(v=>v[1]));
  if(u1<left||u0>right||v1<back||v0>front)return old;
  const out=[];
  function put(poly){
   const arr=[];
   for(const [X,Z] of poly){
    const x=Math.fround(X),z=Math.fround(Z),last=arr.at(-1);
    if(!last||last[0]!==x||last[2]!==z)arr.push([x,G.at(x,z),z])
   }
   if(arr.length>=3)out.push(arr)
  }
  for(const polygon of old){
   let rest=polygon.map(([X,,Z])=>plumUV45(X,Z));
   for(const [i,d,s] of [[0,left,1],[0,right,-1],[1,back,1],[1,front,-1]]){
    const [inside,outside]=split45(rest,i,d,s);
    if(outside.length>=3)put(outside.map(a=>plumPoint45(...a)));rest=inside;
    if(rest.length<3)break;
   }
  }
  for(let i=1;i<U.length;i++)if(U[i]>=u0&&U[i-1]<=u1){
   for(let j=1;j<V.length;j++)if(V[j]>=v0&&V[j-1]<=v1){
    const A=plumPoint45(U[i-1],V[j-1]),B=plumPoint45(U[i],V[j-1]),D=plumPoint45(U[i],V[j]),E=plumPoint45(U[i-1],V[j]);
    for(let poly of [[A,B,D],[A,D,E]]){
     for(const [k,d,s] of [[0,x0,1],[0,x1,-1],[1,z0,1],[1,z1,-1]])poly=split45(poly,k,d,s)[0];
     if(poly.length>=3)put(poly);
    }
   }
  }
  return out;
 }
}
