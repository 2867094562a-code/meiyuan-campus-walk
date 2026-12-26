// X02. The long and short wings face the pools. The gap and rooftop silhouettes
// follow the sports aerial _018. Wall courses and high windows use pool _003/005.
// The existing north entrance and game-only display are retained. No room use inferred.
// Rectified against 运动场所_018 at 0 / 3 / 9 / 10.5 seconds and 游泳池_003 / 005.
// Relative spans survive the oblique view. Dimensions below are local game fits.
const eave=4.53,roof=4.08;
function shoreParts45({west:L,east:R,wings}){
 const short=wings[0],long=wings[1],gap0=short[1],gap1=long[0];
 const row=(i,t)=>wings[i][0]+t*(wings[i][1]-wings[i][0]);
 const rails=[.507,.66].map(t=>row(0,t)),ladderX=R-1.12;
 const columns=[L+.34,-4.31,-.105,R-.42],front=short[0]-2.84;
 const pipes=[[.04,.964],[.064,.477]].flatMap((a,i)=>a.map(t=>row(i,t)));
 const schedule=[];
 const block=(x,z,w,d,b,t)=>schedule.push({x,z,w:w/2,d:d/2,b,t});
 // Two waist-high steel barriers in front of the paired poolside recesses.
 for(const z of rails){
  const stop=L-1.47;
  block(stop,z,.061,1.887,0,.943);
  for(const s of [-1,1])block((stop+L)*.5,z+s*.913,L-stop,.057,0,.944)
 }
 for(const x of columns)block(x,front,.386,.365,0,3.59);
 block(0,front+1.27,R-L+.34,3.14,3.56,3.89);
 for(const [z,s] of [[gap0,1],[gap1,-1]]){
  block(ladderX,z+s*.133,.659,.304,.162,eave+.875)
 }
 block(-3.66,(gap0+gap1)/2,1.24,gap1-gap0,4.19,5.50);
 return {row,rails,ladderX,columns,front,pipes,schedule}
}
function shoreDetail45(plan,box,solid,drum){
 const {west:L,east:R,wings}=plan;
 const {row,rails,ladderX,columns,front,pipes}=shoreParts45(plan);
 const white=0xe5e7e1,frame=0xbfc4c6,silver=0x969e9d,iron=0x646a69,earth=0xa9482b;
 const b=(...arg)=>box('metal',...arg);
 const z0=wings[0][1],z1=wings[1][0],zc=(z0+z1)*.5;
 // Short wing, west. Fitted rail bars sit above the unmodified pool deck.
 for(const z of rails){
  for(const side of [-1,1]){
   for(const x of [L-1.47,L-.15]){
    drum(x,.006,z+side*.913,.024,.905,frame,10);
    drum(x,.007,z+side*.913,.053,.049,iron,10)
   }
   for(const y of [.335,.691,.919])b(y<.9?silver:white,L-.81,y,z+side*.913,1.36,.048,.048)
  }
  for(const y of [.335,.691,.919])b(y<.9?silver:white,L-1.47,y,z,.052,.05,1.869)
 }
 // Roof overhang in the footage reaches the pool enclosure to the west.
 // Here it ends at the short block, leaving the existing deck and pool fence clear.
 const north=wings[0][0],w=R-L;
 b(0x818484,0,3.715,front+1.27,w+.34,.274,3.14);
 b(white,0,3.737,front-.32,w+.41,.297,.057);
 for(const t of [-1,1])b(white,t*(w/2+.178),3.736,front+1.26,.043,.294,3.19);
 for(const x of columns){
  box('brick',earth,x,1.843,front,.376,3.47,.36);
  box('base',0x847e78,x,.067,front,.385,.134,.364);
  b(white,x+.164,1.872,front-.183,.031,3.396,.014)
 }
 // Discontinuous white boards and red brick returns. No label text inferred.
 for(const [i,t,y,h,len] of [[0,.162,1.25,.886,2.18],[0,.282,1.20,1.11,.82],[0,.353,1.20,1.11,1.13],[0,.855,1.24,1.06,1.24],[1,.15,.953,.584,2.02],[1,.299,1.22,1.12,1.16],[1,.52,1.31,.971,.88],[1,.584,1.31,.971,.88],[1,.835,1.30,1.025,2.35]]){
  const z=row(i,t);
  b(0x9d9e92,L-.016,y,z,.032,h+.055,len+.045);b(0xeceadf,L-.037,y,z,.016,h,len)
 }
 for(const z of pipes){
  drum(L-.086,.044,z,.046,eave-.605,white,12);
  for(const y of [.28,1.45,3.61,eave-.60])drum(L-.086,y,z,.057,.076,frame,12);
  b(white,L-.043,eave-.548,z,.156,.082,.081);
  b(0xc9c8bb,L-.122,.092,z,.133,.093,.084)
 }
 // Paired roof access ladders flank the rear of the slot. No walkable upper deck.
 for(const [z,s] of [[z0,1],[z1,-1]]){
  const zz=z+s*.245;
  for(const d of [-1,1]){
   const x=ladderX+d*.287;
   drum(x,.171,zz,.026,eave+.653,silver,10);
   drum(x,eave-.005,z-s*.195,.026,.844,frame,10);
   b(frame,x,eave+.838,z+s*.025,.055,.051,.487);
   for(const y of [.52,1.96,3.53])b(iron,x,y,z+s*.125,.052,.056,.258)
  }
  for(let j=0;j<15;j++)b(silver,ladderX,.276+.294*j,zz,.575,.033,.049)
 }
 // Narrow service run over the gap. Both roof returns meet the parapet cap.
 const X=-3.66,dist=z1-z0;
 b(0x909995,X,eave+.089,zc,1.24,.164,dist+.39);
 for(const s of [-1,1]){
  const x=X+s*.58;
  for(let j=0;j<4;j++)b(frame,x,eave+.50,z0+dist*j/3,.038,.749,.039);
  for(let y of [.395,.637,.87])b(white,x,eave+y,zc,.041,.035,dist+.027);
  b(frame,x,4.292,zc,.12,.115,dist);for(let j=0;j<=4;j++)b(silver,x,4.451,z0+dist*j*.25,.086,.226,.085)
 }
 // A close-packed 3 x 3 group of grilles is visible behind the two silver drums.
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=2.85+.985*i,z=north+3.51+j*.99;
  b(0xbfc5c2,x,roof+.513,z,.876,1.023,.866);
  b(0x5f6668,x-.44,roof+.544,z,.019,.812,.66);
  drum(x,roof+1.025,z,.328,.031,0x535b5d,12);
  for(let t=-2;t<=2;t++)b(silver,x+t*.109,roof+1.062,z,.022,.022,Math.sqrt(.106-t*t*.01188)*2)
 }
}


function plan(h){
 const [cx,cz]=h.c,xs=h.ring.map(p=>p[0]-cx),zs=h.ring.map(p=>p[1]-cz);
 const west=Math.min(...xs),east=Math.max(...xs),north=Math.min(...zs),south=Math.max(...zs);
 const length=south-north,door=h.door.p[0]-cx;
 const wings=[[north,north+.299*length],[north+.369*length,south]];
 return {west,east,north,south,wings,entry:[door-h.door.w/2,door+h.door.w/2]}
}
export function poolHouseCollision45(S){
 const h=S.layout.find(p=>p.id==='X02');
 if(!h)return null;
 const {west:L,east:R,wings,entry:[p,q]}=plan(h),[cx,cz]=h.c;
 const {schedule}=shoreParts45(plan(h));
 return function(point,y,H,r){
  const x=point[0]-cx,z=point[1]-cz;
  if(x<L-r-1.51||x>R+r+.24||z<wings[0][0]-r-3.2||z>wings[1][1]+r||y>5.51||y+H<.01)return false;
  for(const a of schedule){
   if(y>=a.t||y+H<=a.b)continue;
   const dx=Math.max(0,Math.abs(a.x-x)-a.w),dz=Math.max(0,Math.abs(a.z-z)-a.d);
   if(dx*dx+dz*dz<r*r)return true
  }
  if(x<L-r-.189||x>R+r||z<wings[0][0]-r||z>wings[1][1]+r||y>eave+.04)return false;
  for(const [i,[a,b]] of wings.entries()){
   if(z<a-r||z>b+r)continue;
   if(x<L+.25+r||x>R-.25-r||z>b-.25-r)return true;
   if(z<a+.25+r&&(i||x<p+r||x>q-r||y+H>2.64))return true
  }
  return false
 }
}
export function buildPoolHouse45(T,h){
 const {west:L,east:R,wings,entry}=plan(h),base=.438,ceiling=3.49,H=eave,d=.24;
 const g=new T.Group(),groups=new Map();
 g.position.set(h.c[0],0,h.c[1]);
 const wall=0xab4932,stone=0x837a79,sill=0x993c2a,black=0x3a4047,frame=0xc2c6c2,glass=0x354958;
 function tri(kind,c,a,b,v){
  if(!groups.has(kind))groups.set(kind,{p:[],rgb:[]});
  const group=groups.get(kind),color=new T.Color(c);
  group.p.push(...a,...b,...v);
  for(let i=0;i<3;i++)group.rgb.push(color.r,color.g,color.b)
 }
 const quad=(k,c,a,b,t,u)=>{tri(k,c,a,b,t);tri(k,c,a,t,u)};
 function box(kind,c,x,y,z,w,h,l,slope=0){
  const v=(a,b,k)=>[x+a*w/2,y+(b*h+a*w*slope)/2,z+k*l/2],f=(...args)=>quad(kind,c,...args);
  const p=v(-1,-1,-1),q=v(1,-1,-1),r=v(1,-1,1),s=v(-1,-1,1);
  const P=v(-1,1,-1),Q=v(1,1,-1),U=v(1,1,1),V=v(-1,1,1);
  f(p,q,r,s);f(P,V,U,Q);f(p,P,Q,q);f(q,Q,U,r);f(r,U,V,s);f(s,V,P,p);
 }
 function solid(kind,c,x,X,y,Y,z,Z){
  if(X-x>.0001&&Y-y>.0001&&Z-z>.0001)box(kind,c,(x+X)/2,(y+Y)/2,(z+Z)/2,X-x,Y-y,Z-z)
 }
 function drum(x,y,z,r,t,c,n=16){
  const p=(a,b)=>[x+r*Math.cos(a),y+b*t,z+r*Math.sin(a)];
  for(let j=0;j<n;j++){
   const a=j*Math.PI*2/n,b=(j+1)*Math.PI*2/n;
   quad('metal',c,p(a,0),p(a,1),p(b,1),p(b,0));
   tri('metal',c,[x,y+t,z],p(b,1),p(a,1));tri('metal',c,[x,y,z],p(a,0),p(b,0))
  }
 }
 function westBay(z,Z,y,Y){
  solid('base',stone,L,L+d,y,Math.min(Y,base),z,Z);
  solid('brick',wall,L,L+d,Math.max(base,y),Y,z,Z)
 }
 function frameOpening(z,Z,y,Y,isDoor){
  const w=Z-z;
  for(const k of [z+.021,Z-.021])solid('metal',black,L+.068,L+.14,y,Y,k-.021,k+.021);
  for(const k of [y+.022,Y-.022])solid('metal',black,L+.068,L+.14,k-.022,k+.022,z+.042,Z-.042);
  if(isDoor&&Y>2.6){
   // Shadowed recesses are closed at their rear plane. Real access was not established.
   solid('metal',0x5a554c,L+.216,L+.243,y+.015,Y-.044,z+.04,Z-.04);
   for(let j=0;j<7;j++)solid('metal',0x676356,L+.209,L+.216,y+.023,Y-.052,z+.041+j*(w-.081)/7,z+.033+(j+1)*(w-.081)/7);
   solid('trim',0x968c7e,L-.049,L+.221,y,y+.037,z+.038,Z-.038)
  }else if(isDoor){
   solid('metal',0xd7d9d1,L+.107,L+.157,y+.044,Y-.044,z+.042,Z-.042);
   solid('brick',wall,L-.435,L+.022,Y+.198,Y+.358,z-.087,Z+.087);
   solid('trim',0xdcd6c8,L-.439,L+.017,Y+.358,Y+.38,z-.090,Z+.090);
   solid('trim',0x655752,L-.425,L+.017,Y+.16,Y+.199,z-.062,Z+.062);
   solid('metal',black,L+.07,L+.112,y+.042,Y-.043,z+w*.49,z+w*.51);
   box('metal',black,L+.072,1.02,z+.197,.07,.233,.025)
  }else{
   const mid=z+w/2;
   for(const [a,b] of [[z+.042,mid-.017],[mid+.017,Z-.042]])
    solid('glass',glass,L+.112,L+.13,y+.044,Y-.044,a,b);
   solid('metal',black,L+.083,L+.136,y+.044,Y-.044,mid-.017,mid+.017);
   solid('trim',sill,L-.167,L+.115,y-.128,y,z-.046,Z+.046);
   solid('trim',0xd6c3a6,L-.155,L+.078,y-.007,y+.013,z-.038,Z+.038)
  }
 }
 for(const [i,[a,b]] of wings.entries()){
  const span=b-a;
  const cuts=(i?[.087,.15,.213,.299,.365,.429,.521,.584,.652]:[.287,.862]).map(t=>[a+t*span,.954,2.12,3.225,false]);
  for(const t of i?[.037,.704]:[.507,.66])cuts.push([a+t*span,i?1.42:1.62,0,i?2.015:2.95,true]);
  cuts.sort((a,b)=>a[0]-b[0]);
  let cursor=a;
  for(const [z,w,y,Y,door] of cuts){
   const lo=z-w/2,hi=z+w/2;
   if(lo<cursor)throw Error('X02 overlapping west openings');
   westBay(cursor,lo,0,H);westBay(lo,hi,0,y);westBay(lo,hi,Y,H);
   frameOpening(lo,hi,y,Y,door);cursor=hi
  }
  westBay(cursor,b,0,H);
  solid('base',stone,R-d,R,0,base,a,b);solid('brick',wall,R-d,R,base,H,a,b);
  for(const [z,Z,door] of [[a,a+d,!i],[b-d,b,false]]){
   for(const [x,X] of door?[[L+d,entry[0]],[entry[1],R-d]]:[[L+d,R-d]]){
    solid('base',stone,x,X,0,base,z,Z);solid('brick',wall,x,X,base,H,z,Z)
   }
   if(door)solid('brick',wall,entry[0],entry[1],2.64,H,z,Z)
  }
  solid('trim',0xafa99b,L+d,R-d,ceiling,roof,a+d,b-d);
  for(const x of [L+d/2,R-d/2])box('metal',frame,x,H+.014,(a+b)/2,d+.028,.028,span);
  for(const z of [a+d/2,b-d/2])box('metal',frame,0,H+.014,z,R-L-d*2,.028,d);
 }
 shoreDetail45(plan(h),box,solid,drum);
 // Two utility cylinders and compact vent housings. Reported only as visible exterior forms.
 const n=wings[0][0];
 for(const [z,r,height] of [[n+7.25,1.06,2.31],[n+9.53,.679,1.91]]){
  drum(3.32,roof,z,r,height,0xbfc6ca,22);
  for(const t of [0,.25,.5,.75,1])drum(3.32,roof+t*(height-.041),z,r+.024,.041,0x909da3,22)
 }
 // Five distinct pitched groups. The panels, supports and rims share a plane.
 const slope=.158,X=-1.33,Z=wings[1][0]+6.28;
 for(let g=0;g<5;g++){
  const z=Z+3.53*g,y=roof+1.166;
  for(const x of [X-4.095,X+4.095])for(const v of [-1.42,1.42]){
   const t=y+slope*(x-X)-.082;
   box('metal',frame,x,(t+roof)/2,z+v,.069,t-roof,.068)
  }
  box('metal',0x9ba6ac,X,y-.032,z,9.66,.11,3.19,slope);
  for(let j=0;j<4;j++)for(const side of [-1,1]){
   const x=X+(j-1.5)*2.396;
   box('metal',0x477690,x,y+.037+slope*(x-X),z+side*.773,2.326,.034,1.514,slope)
  }
 }
 for(const [kind,{p,rgb}] of groups){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide});
  if(kind==='glass'){mat.userData.v9ClearGlass=true;mat.transparent=true;mat.opacity=.78;mat.depthWrite=false}
  if(kind==='brick'||kind==='base'){
   const scale=kind==='brick'?'vec2(4.0,13.)':'vec2(3.9,9.2)';
   mat.onBeforeCompile=sh=>{
    sh.vertexShader='varying vec3 wall45;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwall45=position;');
    sh.fragmentShader='varying vec3 wall45;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 courses45=vec2(wall45.x+wall45.z,wall45.y)*${scale};
     courses45.x+=mod(floor(courses45.y),2.)*.5;
     vec2 dd45=max(fwidth(courses45),vec2(.0003));
     vec2 edge45=abs(fract(courses45)-.5);
     vec2 k45=smoothstep(vec2(.47)-dd45,vec2(.47)+dd45,edge45);
     float id45=fract(sin(dot(floor(courses45),vec2(13.77,51.21)))*351.317);
     float near45=1.-smoothstep(.29,.94,max(dd45.x,dd45.y));
     diffuseColor.rgb*=1.+near45*(${kind==='brick'?'0.13':'0.39'}*(id45-.5)-.22*max(k45.x,k45.y));
    `)
   };
   mat.customProgramCacheKey=()=>'poolhouse45/'+kind
  }
  const m=new T.Mesh(geo,mat);m.name='X02 / '+kind;m.userData.closedVolume25=true;m.castShadow=true;m.receiveShadow=true;g.add(m)
 }
 g.userData={poolHouse45:true,preclosed25:true,nativeEntry25:true,solidSchedule25:g.children.map(m=>({k:m.material.userData.v9ClearGlass?'glass':'body',count:m.geometry.attributes.position.count/3})),study45:{wings:2,highWindows:[2,9],entryBarriers:2,serviceLadders:2,rooftopArrays:5,estimated:true}};
 return g
}
