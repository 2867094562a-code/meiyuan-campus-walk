import {publicYard45} from './publicWings45.mjs';
// Lake-side academic wings. Edge s runs with the surveyed ring, d outwards.
// A01/A02 wells follow existing slab cutouts. Arcade pitch, thermal plant,
// planted walk, rail spacing and projection depths are fitted, not surveyed.
import {plans} from './v7b/teaching/plans.js';
import {landscape45} from './trees45.mjs';
const ivory=0xe9e6da,lime=0xcac7bb,brick=0xb36248,dark=0x824137,iron=0x474f54,
      stone=0xc6bab1,light=0xe7e1d3,steel=0xbfc7c4,amber=0xaf7155,glass=0x7094a1;
function edge(a,b){
 const x=b[0]-a[0],z=b[1]-a[1],L=Math.hypot(x,z),c=x/L,s=z/L;
 const at=(u,d)=>[a[0]+c*u+s*d,a[1]+s*u-c*d];
 const uv=([X,Z])=>[(X-a[0])*c+(Z-a[1])*s,(X-a[0])*s-(Z-a[1])*c];
 return {c,s,L,at,uv};
}
function plan(h,G){
 const ring=h.ring,id=h.id,E=ring.map((a,i)=>edge(a,ring[(i+1)%ring.length]));
 const q=plans[id],B=G.pads[id],H=q.H,blocks=[],walk=[];
 const box=[],panes=[],faces=[],rails=[],shrubs=[];
 const post=(e,u,v,d,f,y,Y,col,solid=false,clear=false)=>{
  if(v-u<.002||f-d<.002||Y-y<.002)return;
  (clear?panes:box).push([e,(u+v)/2,(d+f)/2,B+(y+Y)/2,v-u,f-d,Y-y,col]);
  if(solid)blocks.push([e,u,v,d,f,y,Y]);
 };
 const vertex=(e,u,d,y)=>{const [x,z]=e.at(u,d);return [x,y+B,z]};
 const panel=(e,u,v,d,f,y,Y,g,top,col)=>faces.push([vertex(e,u,d,y),vertex(e,v,d,Y),vertex(e,v,f,top),vertex(e,u,f,g),col]);
 const pillar=(e,u,d,w,t,top,col=ivory,bottom=-.43)=>{
  post(e,u-w/2,u+w/2,d-t/2,d+t/2,bottom,top,col,true);
  if(bottom<0)post(e,u-w/2-.025,u+w/2+.025,d-t/2-.025,d+t/2+.025,bottom,.19,0x99968b);
 };
 const canopy=(e,u,v,d,y,Y,col=ivory)=>{
  post(e,u,v,-.21,d,y,Y,col,true);
  post(e,u+.018,v-.018,d-.30,d-.18,y-.074,y,iron);
 };
 // Head and side returns stay above the existing bridge guardrail, including
 // the oblique A04 abutment. Existing arm tips remain closed, not new doors.
 function head(e,u,v,y,d,end){
  post(e,u,v,-.23,d,end-.53,end-.13,ivory,true);
  post(e,u,v,-.29,d,y,y+.40,ivory,true);
  post(e,u+.13,v-.13,d-.36,d-.04,y-.09,y,iron);
  for(const [l,r]of [[u,u+.41],[v-.41,v]])post(e,l,r,-.26,d,end-.13,y,ivory,true);
 }
 function roofPlant(e,u,d,count){
  for(let j=0;j<count;j++){
   const a=u+j*1.72;
   post(e,a,a+1.41,d,d+1.23,H,H+.19,iron);
   post(e,a+.03,a+1.38,d+.02,d+1.21,H+.19,H+1.58,0xc7cbc7);
   for(const i of [0,1]){
    const x=a+.10+i*.64;
    post(e,x,x+.56,d+.11,d+1.11,H+1.58,H+1.63,0x60676a);
    for(let k=0;k<3;k++)post(e,x,x+.56,d+.28+k*.26,d+.32+k*.26,H+1.63,H+1.65,steel);
   }
   for(let i=0;i<5;i++)post(e,a+.16,a+1.24,d-.03,d+.02,H+.38+i*.20,H+.46+i*.20,0x757f82);
  }
  post(e,u-.66,u+count*1.72,d+1.51,d+1.77,H,H+.48,lime);
 }
 function well(){
  const hole=q.f.find(t=>t.type==='well').r[0].o.map(v=>[v[0]+h.c[0],v[1]+h.c[1]]);
  for(let i=0;i<hole.length;i++){
   const e=edge(hole[i],hole[(i+1)%hole.length]);
   const n=Math.max(1,Math.round(e.L/3.65));
   post(e,0,e.L,-.24,.12,H+.14,H+.32,ivory);
   for(const y of [4.5,8.05,11.6]){
    post(e,0,e.L,.013,.15,y+.05,y+.31,ivory);
    for(let j=0;j<n;j++){
     const x=e.L*j/n+.29,X=e.L*(j+1)/n-.29;
     post(e,x,X,.009,.047,y+.58,y+2.92,0x435b69);
     post(e,(x+X)/2-.046,(x+X)/2+.046,.047,.12,y+.58,y+2.92,steel);
     post(e,x,X,.047,.12,y+2.14,y+2.21,steel);
    }
   }
  }
 }
 // Project the upper volume independently of the existing door and interior
 // shell. Thin terracotta fins alternate with real tinted openings.
 function screen(e,u,v,d,style,lo=4.5,hi=H){
  const isTerra=style==='terra',isDark=style==='curtain';
  const bays=Math.max(1,Math.round((v-u)/(isTerra?2.0:isDark?2.36:2.02)));
  const pitch=(v-u)/bays,bg=isDark?iron:ivory;
  canopy(e,u,v,d,lo-.41,lo+.20,bg);
  post(e,u,v,-.2,d,hi-.23,hi+.34,bg);
  post(e,u,v,.23,d-.18,hi+.34,hi+.39,0xb96755);
  post(e,u,u+.24,-.20,d,lo+.20,hi-.23,bg);
  post(e,v-.24,v,-.20,d,lo+.20,hi-.23,bg);
  for(let y=lo;y<hi-.25;y+=3.55){
   if(y>lo+.1)post(e,u,v,.04,d,y-.24,y+.20,bg);
   const z=y+.2,Z=Math.min(y+3.31,hi-.23);
   const back=d-(isDark?.24:.39);
   post(e,u+.24,v-.24,back-.045,back,z,Z,isDark?0x304454:0x526c7c,false,true);
   post(e,u+.24,v-.24,back,back+.08,z+1.99,z+2.06,isDark?0x839292:0xb0bbba);
   for(let k=0;k<bays;k++){
    const x=u+k*pitch;
    if(k>0){
     const w=isTerra?.062:isDark?.055:(k%3===0?.33:.17);
     post(e,x-w,x+w,back-.13,d,z,Z,bg);
    }
    if(isTerra){
     const a=x+.25;
     post(e,a,a+.53,back+.06,d-.025,z+.04,Z-.06,[0xa75d49,0xbd785d,0x995744][(k+Math.floor(y))%3]);
     post(e,a+.53,a+.57,back+.05,d,z+.04,Z-.06,0x804635);
     post(e,x+pitch*.68,x+pitch*.68+.058,back,back+.11,z,Z,iron);
    }
   }
  }
 }
 function arcade(e,u,v,count,off){
  const pitch=(v-u)/count,t=.64,d=off-.57;
  canopy(e,u,v,off+.34,3.94,4.17,brick);
  for(let i=0;i<=count;i++){
   const x=u+pitch*i;
   pillar(e,x,(off+d)/2,t,off-d,3.94,brick);
   for(const j of [-1,1])post(e,x+j*.244-.036,x+j*.244+.036,off,off+.065,.16,2.36,0xc47a5c);
  }
  for(let i=0;i<count;i++){
   const x=u+(i+.5)*pitch,r=(pitch-t)/2;
   const p=a=>[x-r*Math.cos(a),2.36+1.21*Math.sin(a)];
   for(let j=0;j<16;j++){
    const [l,y]=p(j*Math.PI/16),[b,Y]=p((j+1)*Math.PI/16);
    panel(e,l,b,off,off,y,Y,3.94,3.94,brick);
    panel(e,l,b,d,d,y,Y,3.94,3.94,0x924b38);
    panel(e,l,b,d,off,y,Y,y,Y,dark);
    panel(e,l,b,off+.033,off+.033,y,Y,y+.104,Y+.104,0xca8062);
   }
   // Conservative proxy for the elevated spandrel. The lowest edge is
   // above standing height along the whole dry walkway.
   blocks.push([e,x-r,x+r,d,off,2.36,3.94]);
  }
 }
 function plantedWalk(e){
  const l=14.38,near=2.64,far=5.01,outer=6.02;
  const bottom=G.at(...e.at(l,(near+far)/2))-B,top=4.47,step=(top-bottom)/27;
  const run=(a,b,y,Y)=>{
   for(const d of [near+.05,far-.05]){
    rails.push([vertex(e,a,d,y+1.10),vertex(e,b,d,Y+1.10),.068]);
    const n=Math.ceil((b-a)/1.04);
    for(let j=0;j<n;j++){
     const u=a+(b-a)*j/n,z=y+(Y-y)*j/n;
     post(e,u-.027,u+.027,d-.024,d+.024,z-.06,z+1.09,steel);
    }
    const m=Math.max(1,Math.round((b-a)/.52));
    for(let i=0;i<m;i++){
     const u=a+(b-a)*(i+.5)/m,z=y+(Y-y)*(i+.5)/m;
     post(e,u-(b-a)/m*.49,u+(b-a)/m*.49,d-.017,d+.017,z+.14,z+1.025,0x90b0b8,false,true);
    }
    blocks.push([e,a,b,d-.04,d+.04,-.36,Math.max(y,Y)+1.12]);
   }
  };
  const surface=(u,v,y,j)=>{
   walk.push([e,u,v,near,far,y]);
   post(e,u,v,near,far,-.42,y-.09,brick);
   post(e,u,v,near,far,y-.09,y,j%2?0xb0998c:0xb6a295);
   post(e,u,u+.051,near+.02,far-.02,y,y+.0025,light);
  };
  let u=l,y=bottom;
  for(let j=0;j<3;j++){
   const a=u,start=y;
   for(let i=0;i<9;i++){
    y+=step;surface(u,u+.326,y,i);u+=.326;
   }
   run(a,u,start,y);
   const landing=j===2?29.93:u+1.34;
   surface(u,landing,y,0);run(u,landing,y,y);u=landing;
  }
  post(e,u-.09,u,near,far,-.32,y+1.11,brick,true);
  post(e,u-.14,u+.025,near,far,y+1.11,y+1.18,lime);
  // A low brick screen and recessed vents finish the stepped wall at
  // the basin. The far-side glass stair has a different datum and guard.
  for(const x of [22.7,25.55,28.4]){
   post(e,x-.45,x+.45,outer,outer+.06,.91,1.99,0x603f38);
   post(e,x-.38,x+.38,outer+.06,outer+.079,.99,1.91,0x323f41);
   for(let j=0;j<4;j++)post(e,x-.35,x+.35,outer+.08,outer+.106,1.11+.20*j,1.16+.20*j,0x70645c);
  }
  let seed=17;
  const next=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<12;i++){
   const a=l+(u-l)*i/12,b=l+(u-l)*(i+1)/12;
   const z=walk.find(t=>t[1]<=a&&t[2]>a)?.[5]??top;
   post(e,a,b,far,outer,-.42,z+.45,brick,true);
   post(e,a,b,far,outer,z+.45,z+.54,stone);
   post(e,a+.085,b-.085,far+.08,outer-.08,z+.54,z+.57,0x6e5542);
   for(let j=0;j<7;j++)shrubs.push([vertex(e,a+.20+next()*(b-a-.40),far+.26+next()*.48,z+.68),.155+.13*next(),[0x6c8248,0x687740,0x87974e][j%3]]);
  }
 }

 function courtyard(){
  const [a,b,c,d]=ring.slice(4,8),n=48,m=28;
  const p=(u,v)=>{
   const x=.008+.984*u/n,z=.01+.98*v/m;
   const point=a.map((_,k)=>((1-x)*a[k]+x*b[k])*(1-z)+((1-x)*d[k]+x*c[k])*z);
   return [point[0],G.at(...point)+.027,point[1]];
  };
  const near=landscape45.trees.filter(([x,z])=>x>310&&x<365&&z> -43&&z<1);
  const grid=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>p(i,j)));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const [x,,z]=p(i+.5,j+.5);
   if(near.some(t=>(x-t[0])**2+(z-t[1])**2<1.15**2))continue;
   const rim=i<2||j<2||j>m-3||i>n-3;
   const tint=rim?0xb9b4a7:i%6===0?0xd1c9ba:[0xa86555,0xae6958,0xaa6353][(i*2+j)%3];
   faces.push([grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1],tint]);
  }
 }
 if(id==='A01'){
  well();
  const e=E[0],f=E[1],g=E[2];
  roofPlant(e,8,-7.7,4);roofPlant(e,8,-11.3,4);
  post(e,26.2,48.75,-36.0,-29.52,H,H+3.38,brick);
  post(e,26.03,48.92,-36.11,-29.41,H+3.38,H+3.56,dark);
  post(e,26.37,48.58,-35.9,-29.62,H+3.56,H+3.61,0xb56c59);
  for(const x of [27.58,32.2,45.8]){
   const w=x===32.2?10.26:1.4;
   post(e,x,x+w,-36.053,-36,H+.93,H+2.43,0x545a59);
   for(let k=0;k<6;k++)post(e,x,x+w,-36.12,-36.05,H+.98+k*.23,H+1.06+k*.23,amber);
  }
  screen(e,4,29.6,1.15,'white');
  screen(e,29.7,50.2,1.7,'curtain');
  screen(e,50.3,104.0,2.24,'terra');
  for(const x of [53,66,78,90,101])pillar(e,x,1.72,.49,.53,4.09,x===53?brick:ivory);
  screen(f,1.44,24.2,1.65,'terra');
  screen(f,24.32,36.0,1.57,'curtain');
  screen(f,36.12,57.55,1.72,'white');
  for(const x of [2.12,12,23.75,36.4,46,56.94])pillar(f,x,1.22,.51,.48,4.09,x<25?brick:ivory);
  screen(g,.95,17.96,1.79,'white');
  // 42, 航拍湄园_016. The broad red podium turns along the west edge.
  // Keep a clear opening below it at the diagonal public walk (u 88..98).
  const corner=g.L,w=edge(g.at(corner,0),g.at(corner,-57));
  const deck=3.33,under=2.846,outer=113.14,depth=8.91,back=38.91;
  function bal(e,l,r,d){
   const n=Math.ceil((r-l)/1.53);
   post(e,l,r,d-.04,d+.04,deck+1.037,deck+1.105,steel);
   post(e,l,r,d-.04,d+.04,deck+.096,deck+.149,iron);
   for(let j=0;j<n;j++){
    const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n;
    post(e,a+.034,b-.034,d-.018,d+.018,deck+.15,deck+1.032,0x9daeb1,false,true);
    post(e,a-.023,a+.023,d-.027,d+.027,deck,deck+1.045,iron)
   }
  }
  function deckBand(a,b,t,r){
   post(g,a,b,t,r,under,deck-.084,ivory);
   // Keep physical proxies wholly outside the occupied original building.
   if(t< -1)blocks.push([g,105.29,b,t,r,under,deck]);
   else blocks.push([g,a,b,.005,r,under,deck]);
   const N=Math.ceil((b-a)/3.91),M=Math.ceil((r-t)/2.31);
   for(let i=0;i<N;i++)for(let j=0;j<M;j++){
    const u=a+i*(b-a)/N,d=t+j*(r-t)/M;
    post(g,u,u+(b-a)/N,d,d+(r-t)/M,deck-.084,deck,
     [0x995749,0x9b5a4e,0x975449,0x9e594b,0x99594c][(11*i+3*j*j)%5])
   }
  }
  deckBand(18.17,outer,-.171,depth);deckBand(104.23,outer,-back,-.171);
  bal(g,18.19,outer-.117,depth-.12);
  bal(w,-depth+.12,back-.12,outer-corner-.117);
  bal(edge(g.at(18.19,depth-.12),g.at(18.19,0)),0,depth-.12,0);
  bal(edge(g.at(outer-.12,-back+.12),g.at(corner,-back+.12)),0,outer-corner-.1,0);
  post(g,18.17,outer,depth-.077,depth+.015,deck-.104,deck+.02,ivory);
  post(g,outer-.077,outer+.015,-back,depth-.079,deck-.104,deck+.02,ivory);
  // Dark lower glass and mullions. These are solid exterior returns, no new entrance.
  function baseCurtain(e,l,r,d){
   const n=Math.max(2,Math.round((r-l)/1.345));
   post(e,l,r,e===w?.045:.003,d,-1.05,under,0x31383a);
   blocks.push([e,l,r,e===w?.49:.003,d+.08,-1.05,under]);
   post(e,l,r,d,d+.046,-1.04,.51,0x41474a);
   post(e,l,r,d,d+.05,1.96,2.031,0x25282a);
   post(e,l,r,d,d+.05,2.58,under,0x242c31);
   for(let j=0;j<n;j++){
    const a=l+j*(r-l)/n,b=l+(j+1)*(r-l)/n;
    post(e,a,a+.052,d,d+.08,-.87,under,0x252a2c);
    post(e,a+.052,b,d+.005,d+.017,.521,1.953,j%3?0x628293:0x788c90,false,true);
    post(e,a+.052,b,d+.006,d+.018,2.038,2.55,0x889ca2,false,true)
   }
  }
  baseCurtain(g,18.61,84.21,4.813);
  baseCurtain(g,98.85,corner,4.813);
  baseCurtain(w,-4.889,38.53,4.26);
  // The datum rises westward. Fit the front walk to the original grade triangles.
  function strip(a,b,t,r){
   const corners=[[a,t],[a,r],[b,r],[b,t]].map(q=>g.at(...q));
   const X=corners.map(p=>p[0]),Z=corners.map(p=>p[1]);
   const triangles=G.facets25(Math.min(...X),Math.min(...Z),Math.max(...X),Math.max(...Z));
   for(const tri of triangles){
    let poly=tri.map(([x,y,z])=>[...g.uv([x,z]),y]);
    for(const [i,edge,s]of [[0,a,1],[0,b,-1],[1,t,1],[1,r,-1]]){
     const out=[];
     for(let k=0;k<poly.length;k++){
      const A=poly[k],B=poly[(k+1)%poly.length],u=s*(A[i]-edge),v=s*(B[i]-edge);
      if(u>=0)out.push(A);
      if((u<0)!==(v<0))out.push(A.map((x,j)=>x+(B[j]-x)*u/(u-v)))
     }
     poly=out
    }
    if(poly.length<3)continue;
    const pts=poly.map(([u,d,y])=>{const [x,z]=g.at(u,d);return [x,y+.021,z]});
    for(let k=1;k+1<pts.length;k++){
     const A=pts[0],B=pts[k],C=pts[k+1];
     if(Math.abs((B[0]-A[0])*(C[2]-A[2])-(C[0]-A[0])*(B[2]-A[2]))>.000002)
      faces.push([A,B,C,null,0xb9afa4])
    }
   }
  }
  strip(18.7,86.13,4.913,8.36);
  strip(99.37,112.91,4.913,8.36);
  strip(corner+4.36,112.91,-38.53,4.913);
  // A shaded setback between the low glass plinth and the upper window ribbons.
  post(g,18.21,104.67,.018,.27,deck,6.071,0x37424b);
  for(let u=18.5;u<104.1;u+=1.45)post(g,u,u+.059,.28,.39,deck,6.071,iron);
  post(w,.012,38.83,-.68,.444,deck,6.071,0x713d35);
  for(const u of [20,29,38,47,56,65,74,83,92,101.5])pillar(g,u,2.749,.483,.484,6.083,ivory,deck);
  for(const u of [-2.42,5.72,14.44,23.16,32.02])pillar(w,u,3.077,.518,.517,6.083,ivory,deck);
  // Keep the three upper storeys and split each terracotta opening horizontally.
  function twin(e,l,r,d,n){
   const low=6.07,band=(H+.25-low)/3,pitch=(r-l)/n;
   post(e,l,r,-.19,d,low,low+.33,ivory,true);
   post(e,l,r,-.19,d,H-.15,H+.334,ivory);
   post(e,l,l+.275,-.19,d,low+.33,H-.15,ivory);
   post(e,r-.267,r,-.19,d,low+.33,H-.15,ivory);
   for(let i=0;i<3;i++){
    const bottom=low+i*band,base=bottom+.330,z=i===2?H-.15:bottom+band;
    if(i)post(e,l+.275,r-.267,-.18,d,bottom,base,ivory);
    post(e,l+.275,r-.267,d-.394,d-.361,base,z,0x415563,false,true);
    post(e,l+.276,r-.268,d-.343,d-.066,(base+z)/2-.033,(base+z)/2+.033,steel);
    for(let j=0;j<n;j++){
     const a=l+j*pitch;
     if(j)post(e,a-.061,a+.061,d-.413,d,base,z,ivory);
     for(const k of [0,1]){
      const y=base+(z-base)*k/2;
      const x=a+(j?.129:.315);
      post(e,x,x+pitch*.374,d-.313,d-.024,y+.03,y+(z-base)/2-.038,
       [0xab614f,0xb96950,0xbf775e,0x9c5245][(j+7*i+2*k)%4]);
      post(e,x+pitch*.374,x+pitch*.396,d-.311,d,y+.036,y+(z-base)/2-.039,dark)
     }
     post(e,a+.718*pitch,a+.718*pitch+.057,d-.338,d-.238,base,z,iron)
    }
   }
  }
  twin(g,18.12,corner+3.929,3.446,46);
  twin(w,.192,back,3.922,20);
  screen(E[4],14.25,E[4].L-.37,2.22,'terra');
 }else if(id==='A02'){
  well();roofPlant(E[0],13.32,-37.12,3);roofPlant(E[0],19.6,-14.28,3);
  const e=E[3];
  // The second western arch is centred near the existing door.
  // Keep the undercroft unobstructed behind the piers.
  arcade(e,.93,28.61,4,2.25);
  arcade(E[4],.89,23.48,4,2.24);
  arcade(E[0],4.31,37.56,6,1.83);
  screen(e,.37,e.L-.12,2.54,'white');
  screen(E[4],.14,E[4].L-.41,2.49,'white');
  screen(E[0],.3,E[0].L-.22,2.15,'white');
  screen(E[2],1.35,E[2].L-2.4,1.16,'white');
  plantedWalk(e);
 }else if(id==='A03'){
  courtyard();
  const e=E[1],f=E[2],y=6.51-B;
  head(f,3.11,11.82,y+3.87,2.09,y);
  for(const [a,b]of [[.45,3.04],[11.91,29.52]]){
   canopy(f,a,b,2.04,y-.42,y,ivory);
   post(f,a,b,.21,2.00,y,y+.024,stone);
   post(f,a,b,1.93,1.994,y+.91,y+1.01,steel);
   post(f,a,b,1.91,1.94,y+.077,y+.91,glass,false,true);
   for(let u=a+.12;u<b;u+=1.52)post(f,u-.026,u+.026,1.90,1.96,y,y+.92,steel);
  }
  for(const x of [1.1,13.28,20.74,28.44])pillar(f,x,1.58,.54,.55,y-.42);
  screen(e,1.25,15.2,1.71,'curtain');
  screen(e,15.28,30.0,1.64,'white');
  canopy(e,34.28,43.29,2.17,H-.65,H+.25);
  for(const x of [34.68,42.89])pillar(e,x,1.71,.8,.72,H-.65);
  post(e,35.14,42.45,.72,1.65,7.86,8.26,ivory,true);
  for(const [u,v]of [[1.1,5.68],[7.95,11.6],[14,17.54],[20.38,24.10]])post(E[5],u,v,.02,.26,4.47,4.72,brick);
  // The gallery at the brick end is recessed from the open frame.
  for(const k of [E[4],E[6]]){
   post(k,.6,k.L-.48,-.26,.78,4.19,4.49,ivory,true);
   post(k,.6,k.L-.48,-.26,.77,7.79,8.08,ivory,true);
   for(let j=3.62;j<k.L-1;j+=5.57)post(k,j,j+.32,-.20,.61,4.49,7.79,ivory);
  }
 }else if(id==='A04'){
  const e=E[0],f=E[3];
  screen(e,.6,13.4,1.64,'curtain');
  screen(e,13.6,29.44,1.13,'white');
  screen(e,29.64,56.47,1.41,'white');
  for(const x of [15.1,25.67])pillar(e,x,1.25,.75,.72,4.09,brick);
  canopy(e,14.54,26.23,2.95,3.68,4.06,brick);
  screen(f,.35,9.28,1.77,'curtain',8.05);
  screen(f,9.43,20.08,1.47,'white');
  screen(E[2],54.7,63.24,1.27,'curtain',8.05);
  const y=6.51-B;
  post(E[2],58.85,64.78,-.22,1.44,y-.52,y-.135,ivory,true);
  post(E[2],58.85,59.38,-.22,1.42,y-.13,7.64,ivory,true);
  post(E[2],59.43,63.4,.05,.15,y+.18,7.63,0x4d6577,false,true);
  screen(E[7],.42,18.76,1.55,'curtain');
  for(const e of [E[4],E[6]]){
   const begin=e===E[4]?1.2:16.68;
   for(let i=0;i<5;i++){
    const x=begin+3.02*i;
    post(e,x,x+.44,-.16,.69,4.2,H+.19,brick);
    post(e,x+.44,x+.52,.08,.63,4.2,H+.19,dark);
   }
   post(e,begin,begin+12.63,-.18,.75,4.03,4.28,ivory,true);
   post(e,begin,begin+12.63,-.18,.74,H+.18,H+.36,ivory);
  }
 }else if(id==='A05'){
  const e=E[1],f=E[0],y=6.51-B;
  // The upper arm is above the second-floor slab. Respect its original
  // rail end, with a separate entrance and full-height portico below.
  // DJI_0281 6/12/17 s. Short deep-set landing on the SW arm.
  // The bridge has its own slab and rails. The wall at its end stays closed.
  const left=38.21,right=45.53,reveal=3.805;
  post(f,left,right,-.13,reveal,y-.706,y-.557,ivory,true);
  for(const [l,r] of [[left,left+.49],[right-.49,right]]){
   post(f,l,r,-.17,reveal,y-.559,y+3.442,ivory,true);
   post(f,l-.011,r+.011,reveal-.044,reveal+.016,y+.034,y+3.448,lime)
  }
  post(f,left,right,-.19,reveal,y+3.443,H+.186,ivory,true);
  post(f,left+.507,right-.507,.064,reveal-.082,y+3.402,y+3.443,0x9b958a);
  for(const d of [1.13,2.53,3.64])post(f,left+.602,right-.602,d,d+.068,y+3.364,y+3.402,steel);
  post(f,left+.493,44.93,.021,.117,y-.153,y+3.441,0x283742,true);
  for(let i=0;i<5;i++){
   const l=left+.5+i*1.234;
   post(f,l,l+1.219,.119,.131,y+.012,y+3.351,0x628593,false,true);
   post(f,l,l+.049,.133,.175,y-.08,y+3.442,iron)
  }
  post(f,left+.493,44.93,.132,.178,y+2.535,y+2.588,iron);
  // The oblique arm stops 0.17..0.37 m short of the exterior wall.
  // Cover that sliver up to the fixed screen. Leave the stop collider in place.
  faces.push([vertex(f,39.200527,.118,y),vertex(f,43.91609,.118,y),
              vertex(f,43.91609,.166446,y),vertex(f,39.200527,.371183,y),0xb7b6ad]);
  for(let j=0;j<4;j++){
   const l=left+1.871+j*.986;
   post(f,l,l+.453,reveal,reveal+.041,y+3.916,H-.191,0x37464a);
   post(f,l-.017,l+.47,reveal+.002,reveal+.061,y+3.881,y+3.922,light)
  }
  screen(f,4.42,25.42,1.43,'white');
  screen(e,.7,8.68,1.51,'curtain');
  canopy(e,12.58,26.19,3.51,H-.77,H+.32);
  for(const x of [13.10,25.67]){
   pillar(e,x,2.87,1.04,1.12,H-.77);
   post(e,x-.42,x+.42,-.15,2.35,H-1.33,H-.77,ivory);
  }
  post(e,13.57,25.19,.017,.71,7.82,8.22,ivory,true);
  post(e,13.65,25.14,.25,.34,4.22,7.82,0x4b6572,false,true);
  for(let i=0;i<=6;i++)post(e,13.6+i*1.92,13.74+i*1.92,.27,.47,4.22,7.82,steel);
  post(e,12.84,25.92,-.15,.88,3.93,4.22,ivory,true);
  for(const x of [14.18,22.39])pillar(e,x,.48,.65,.65,3.93,brick);
 }
 const xx=ring.map(p=>p[0]),zz=ring.map(p=>p[1]);
 return {id,E,B,blocks,walk,box,faces,panes,rails,shrubs,minX:Math.min(...xx)-(id==='A01'?15:7),maxX:Math.max(...xx)+7,minZ:Math.min(...zz)-7,maxZ:Math.max(...zz)+(id==='A01'?12:7)};
}
export function installLakeHall45(S){
 const G=S.grade22;
 const groups=S.layout.filter(t=>/^A0[1-5]$/.test(t.id)).map(h=>plan(h,G));
 const publicCourts=S.layout.filter(q=>/^A0[678]$/.test(q.id)).map(h=>publicYard45(h,G));
 groups.push(...publicCourts);
 const entry=publicCourts.find(t=>t.id==='A06');
 const near=(h,x,z)=>x>=h.minX&&x<=h.maxX&&z>=h.minZ&&z<=h.maxZ;
 const stairs=groups.find(t=>t.id==='A02');
 function level(p){
  if(entry&&near(entry,...p)){
   const [u,v]=entry.E[0].uv(p);
   for(const [,l,r,a,b,z]of entry.walk)if(u>=l&&u<=r&&v>=a&&v<=b)return Math.max(0,entry.B+z-G.at(...p));
  }
  if(!stairs||p[0]<441||p[0]>472||p[1]<-71||p[1]>-33)return 0;
  const [u,d]=stairs.E[3].uv(p);
  if(u<14.38||u>29.93||d<2.64||d>5.01)return 0;
  for(const t of stairs.walk)if(u<t[2])return stairs.B+t[5]-G.at(...p);
  return 0;
 }
 function blocked(p,y,H,R){
  if(p[0]<232||p[0]>520||p[1]<-149||p[1]>214)return false;
  for(const h of groups){
   if(!near(h,...p))continue;
   const feet=y+G.at(...p)-h.B;
   let last=null,u,d;
   for(const [e,l,r,a,b,z,Z] of h.blocks){
    if(feet>=Z-.015||feet+H<=z+.008)continue;
    if(e!==last){[u,d]=e.uv(p);last=e}
    if(u>=l-R&&u<=r+R&&d>=a-R&&d<=b+R)return true;
   }
  }
  return false;
 }
 const result={groups,blocked,level};
 Object.defineProperty(S,'lakeHall45',{value:result,configurable:true});
 return result;
}

export function drawLakeHall45(T,scene,S){
 const groups=(S.lakeHall45??installLakeHall45(S)).groups,meshes=[];
 const cube=new T.BoxGeometry(1,1,1),frame=new T.Matrix4(),colour=new T.Color();
 const stoneMat=new T.MeshStandardMaterial({roughness:.85});
 const glazing=new T.MeshStandardMaterial({roughness:.32,transparent:true,opacity:.44,depthWrite:false});
 const A=new T.Vector3(),B=new T.Vector3(),D=new T.Vector3(),X=new T.Vector3(1,0,0),tmp=new T.Object3D();
 function add(mesh,id,name,shadow=true){
  mesh.name=id+' / '+name;mesh.userData.absolute22=true;
  mesh.castShadow=shadow;mesh.receiveShadow=true;
  mesh.computeBoundingSphere?.();scene.add(mesh);meshes.push(mesh);
 }
 for(const h of groups){
  for(const [parts,mat,isGlass] of [[h.box,stoneMat,false],[h.panes,glazing,true]]){
   if(!parts.length)continue;
   const m=new T.InstancedMesh(cube,mat,parts.length+(isGlass?0:h.rails.length));
   let i=0;
   for(const [e,u,d,y,w,t,l,c] of parts){
    const [x,z]=e.at(u,d);
    frame.set(e.c*w,0,-e.s*t,x,0,l,0,y,e.s*w,0,e.c*t,z,0,0,0,1);
    m.setMatrixAt(i,frame);m.setColorAt(i++,colour.setHex(c));
   }
   if(!isGlass)for(const [a,b,w]of h.rails){
    A.fromArray(a);B.fromArray(b);D.subVectors(B,A);
    tmp.position.addVectors(A,B).multiplyScalar(.5);
    tmp.scale.set(D.length(),w,w);
    tmp.quaternion.setFromUnitVectors(X,D.normalize());tmp.updateMatrix();
    m.setMatrixAt(i,tmp.matrix);m.setColorAt(i++,colour.setHex(steel));
   }
   add(m,h.id,isGlass?'门廊与扶栏玻璃':'架空廊、屋顶与外沿',!isGlass);
  }
  if(h.faces.length){
   const pos=[],rgb=[];
   for(const [a,b,c,d,col] of h.faces){
    colour.setHex(col);
    for(const p of (d?[a,b,c,a,c,d]:[a,b,c])){pos.push(...p);rgb.push(colour.r,colour.g,colour.b)}
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
   const m=new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.87,vertexColors:true,side:T.DoubleSide}));
   add(m,h.id,h.id==='A02'?'红砖连拱':'院落条石与砖地',h.id==='A02');
  }
  if(h.shrubs.length){
   const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),stoneMat,h.shrubs.length);
   let j=0;
   for(const [[x,y,z],r,c] of h.shrubs){
    frame.makeScale(r*1.12,r,r*.93).setPosition(x,y,z);
    m.setMatrixAt(j,frame);m.setColorAt(j++,colour.setHex(c));
   }
   add(m,h.id,'临水分层绿化');
  }
 }
 return meshes;
}
