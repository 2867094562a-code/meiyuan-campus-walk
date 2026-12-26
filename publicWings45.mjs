// Public classroom wings and east laboratory. Projection follows the game survey.
// DJI_0284 0/4/8/16 s and local aerials 37/49/50. The upper verandas are
// exterior silhouette, not extra occupied floors. U eastward along the north wall.
import {sections26} from './sections26.mjs';
import {plans} from './v7b/teaching/plans.js';
const white=0xeeeae1,chalk=0xd9d7cd,grey=0xbebcb2,sand=0xc8b9a9,brick=0xad5947,
 rust=0x8b4136,wine=0x91413e,slate=0x424e54,iron=0x303c40,silver=0xb4bfc1,
 mist=0x93acb1,ink=0x334955,body='body',metal='metal',glass='glass';
function basis(h){
 const E=h.ring.map(([x,z],i)=>{
  const [X,Z]=h.ring[(i+1)%8],L=Math.hypot(X-x,Z-z),c=(X-x)/L,s=(Z-z)/L;
  const at=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
  const uv=([X,Z])=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
  return {at,uv,c,s,L,i}
 });
 for(const e of E){
  const {at,c,s,L,i}=e,join=b=>(b.c*s-b.s*c)/(1+c*b.c+s*b.s);
  const lo=join(E[(i+7)%8]),hi=join(E[(i+1)%8]);
  e.xy=(u,d)=>at(u-d*(u<.0001?lo:u>L-.0001?hi:0),-d)
 }
 return E
}
function kit(h,slab){
 const E=basis(h),{at,uv}=E[0],Q=h.ring.map(uv),id=h.id,H=plans[id].H;
 const poly=(a,b,t,r)=>[at(a,t),at(b,t),at(b,r),at(a,r)];
 const xLine=(a,b,u)=>Q[a][1]+(u-Q[a][0])*(Q[b][1]-Q[a][1])/(Q[b][0]-Q[a][0]);
 const rect=(tag,a,b,t,r,y,Y,c,k=body,top=c)=>slab(tag,k,poly(a,b,t,r),y,Y,c,top);
 const circle=(u,v,w,n=12)=>Array.from({length:n},(_,j)=>at(u+w*Math.cos(2*Math.PI*j/n),v+w*Math.sin(2*Math.PI*j/n)));
 const tube=(tag,u,v,w,y,Y,c,k=body,n)=>slab(tag,k,circle(u,v,w,n),y,Y,c);
 function rail(A,B,y,clear=true){
  if(!slab)return;
  const [x,z]=A,X=B[0]-x,Z=B[1]-z,len=Math.hypot(X,Z),n=Math.ceil(len/1.65);
  const p=(t,w)=>[x+X*t-Z*w/len,z+Z*t+X*w/len];
  const bar=(l,r,d,a,b,c,k)=>slab('rail',k,[p(l,-d),p(r,-d),p(r,d),p(l,d)],y+a,y+b,c);
  bar(0,1,.037,.983,1.049,silver,metal);
  if(clear)bar(0,1,.013,.124,.979,mist,glass);
  for(let i=0;i<=n;i++)bar(i/n-.024/len,i/n+.024/len,.029,0,.984,slate,metal)
 }
 return {E,H,at,uv,poly,rect,tube,circle,xLine,Q,rail,id}
}
// The wall joint is cut once per bay at the same width as the operable doors.
// Positive d faces out. Opaque piers, glass and metal are separate closed volumes.
function facade(h,b,k){
 const {E,H,id}=k,{slab}=b,lab=id==='A08',wing=id==='A07';
 slab('roof',body,h.ring,H-.19,H+.046,chalk,lab?0xa64e41:0xcfc7b9);
 for(const e of E){
  const {L,i,xy}=e,door=h.door.edge===i?h.door.t*L:null,w=h.door.w/2;
  const wall=(a,b,d,D,y,Y,c,g=body,tag='wall')=>{
   if(b-a<.002||Y-y<.002)return;
   slab(tag,g,[xy(a,d),xy(b,d),xy(b,D),xy(a,D)],y,Y,c)
  };
  const edgeWall=(a,b,y,Y,c,d=.21)=>wall(a,b,-.125,d,y,Y,c);
  const inner=i===5&&!lab,side=i===3||i===7;
  const slots=(i===1||i===6&&!lab||i===4&&wing);
  const glazing=(lab&&[5,7].includes(i))||inner;
  const spread=glazing?2.34:side?2.18:lab?1.92:2.08;
  const split=(l,r,y,Y,level)=>{
   if(r-l<1.56){edgeWall(l,r,y,Y,white);return}
   const ground=!level,last=level===plans[id].levels.length-1;
   const masonry=!lab&&ground&&[1,4,6].includes(i);
   const col=inner?brick:masonry?0x995b47:!lab&&ground?0xa4a39a:white;
   const a=y+(ground?.03:.08),b=Y-(last?.19:0);
   const bottom=a+(ground?.41:glazing?.27:.33),top=b-(ground?.54:glazing?.21:.26);
   const bands=masonry,windows=Math.max(1,Math.round((r-l)/(bands?3.6:spread)));
   const stride=(r-l)/windows;
   edgeWall(l,r,ground?-.63:y,bottom,col);edgeWall(l,r,top,b,col);
   let lastPier=l;
   for(let j=0;j<windows;j++){
    const u=l+j*stride,U=u+stride;
    // Taller solid stair-end with sets of narrow vertical lights.
    const narrow=!ground&&slots&&((i===6&&u<10.1)||(i===1&&(j<4||j>=windows-4))||(i===4&&U>L-8.4));
    const half=(masonry?.286:narrow?.301:glazing?.063:lab?.115:.138)*stride;
    const s=u+(j?half:Math.max(.52,half)),t=U-(j===windows-1?Math.max(.52,half):half);
    if(t-s<.39)continue;
    edgeWall(lastPier,s,bottom,top,col);lastPier=t;
    const blind=(!ground&&!narrow&&!glazing);
    const y0=bottom+(blind?.57:0),hi=top-(lab&&last&&!glazing?.474:0);
    if(blind)wall(s,t,-.122,-.012,bottom,y0,(i+j)%3?0x964c41:0x9c5d4e);
    if(hi<top){
     wall(s,t,-.115,-.044,hi,top,rust);
     for(let p=0;p<3;p++)wall(s,t,-.045,.015,hi+.106+p*.142,hi+.142+p*.142,0xc38d78,metal,'vent')
    }
    wall(s,t,-.089,-.053,y0,hi,[ink,0x44616c,0x526674,0x486472][(i+j+level)%4],glass,'light');
    wall(s,t,-.052,.029,y0+.68*(hi-y0),y0+.68*(hi-y0)+.055,iron,metal,'transom');
    if(t-s>1.19&&!narrow)wall((s+t)/2-.027,(s+t)/2+.027,-.052,.032,y0,hi,slate,metal,'mullion');
    if(blind)wall(s,t,-.014,.052,y0-.042,y0+.021,slate,metal,'sill')
   }
   edgeWall(lastPier,r,bottom,top,col);
  };
  let y=0;
  for(const [j,dy] of plans[id].levels.entries()){
   if(door!==null&&!j){
    split(0,door-w,0,dy,0);split(door+w,L,0,dy,0);
    edgeWall(door-w,door+w,2.64,dy,white);
    wall(door-w,door+w,.216,.329,2.735,2.829,slate,metal)
   }else split(0,L,y,y+dy,j);
   y+=dy
  }
  wall(0,L,-.112,.235,H-.19,H+.177,white);
  wall(0,L,-.15,.241,H+.177,H+.238,grey,metal);
  // Terra-cotta spine facing the rectangular hard court.
  if(inner){
   const n=id==='A07'?5:4;
   for(let j=0;j<=n;j++){
    const u=.46+j*(L-.92)/n;
    wall(u-.194,u+.194,.199,.65,-.28,H+.238,brick);
    wall(u-.174,u-.121,.651,.691,.19,H+.177,0xc27c62)
   }
   for(const y of [4.50,8.05])wall(.34,L-.34,.211,.332,y-.48,y+.21,white)
  }
  if(side&&!lab){
   const u=.93,U=Math.min(L-.71,7.42);
   wall(u,U,.192,1.03,7.837,8.055,chalk);
   k.rail(xy(u,.948),xy(U,.948),8.055);for(const x of [u,U])k.rail(xy(x,.233),xy(x,.948),8.055)
  }
 }
}

// Recessed red upper corridor with a turned white fascia and narrow end lights.
// Wings retain the two different terrace depths visible across the lake.
function veranda(h,b,k,south=false){
 const {id,E,H,Q,xLine,at,rect,rail,tube}=k,{slab}=b;
 const x=6.1,X=south?43.04:E[0].L-1.14,near=south?(u=>xLine(3,2,u)):(u=>0);
 const dir=south?-1:1,depth=south?8.6:id==='A06'?6.96:7.19;
 const y=H+.246,Y=y+3.041;
 const pos=(u,t)=>at(u,near(u)+dir*t);
 const block=(l,r,a,q,y,Y,c,d=body,top=c)=>slab('terrace',d,[pos(l,a),pos(r,a),pos(r,q),pos(l,q)],y,Y,c,top);
 block(x,X,.24,depth-.18,H+.041,y,grey,body,sand);
 block(x-.33,X+.293,-.18,depth+.21,Y,Y+.397,white,body,wine);
 for(const a of [-.18,depth+.065])block(x-.33,X+.293,a,a+.145,Y+.397,Y+.535,white,body,grey);
 for(const a of [x-.33,X+.149])block(a,a+.144,-.035,depth+.065,Y+.397,Y+.54,white,body,grey);
 const wallA=1.725,wallB=depth-1.927,solid=X-7.202;
 block(x,solid,wallA,wallB,y,Y,rust);
 block(solid,X,.24,depth-.18,y,Y,white);
 for(const a of [x-.11,solid-.086])block(a,a+.191,.20,depth-.194,y,Y,white);
 for(const side of [0,1]){
  const dim=side?-1:1,v=side?wallB:wallA,q=side?depth-.32:.38;
  const veneer=(a,b,y,Y,D,d,c)=>block(a,b,Math.min(v-dim*D,v-dim*d),Math.max(v-dim*D,v-dim*d),y,Y,c);
  const n=5,pitch=(solid-x)/n;
  for(let i=0;i<n;i++){
   const l=x+i*pitch;
   if(i)tube('veranda-post',l,near(l)+q*dir,.193,y,Y,white);
   for(const t of [.232,.515]){
    const a=l+t*pitch,w=pitch*.17;
    veneer(a,a+w,y+.813,y+2.47,.01,.105,iron);
    veneer(a+.053,a+w-.053,y+.879,y+2.397,.109,.145,ink);
    veneer(a+w/2-.024,a+w/2+.024,y+.88,y+2.4,.149,.163,slate)
   }
   if(side===1)veneer(l+pitch*.758,l+pitch*.917,y+.025,y+2.49,.006,.109,0xc2ac91)
  }
  rail(pos(x+.118,q),pos(solid-.135,q),y,false);
  for(let j=0;j<4;j++){
   const u=solid+1.13+1.386*j;
   const d=side?depth-.18:.24;
   block(u,u+.683,d-(side?0:.092),d+(side?.092:0),y+.545,y+2.683,ink);
   block(u,u+.683,d-(side?0:.098),d+(side?.099:0),y+1.829,y+1.893,slate,metal)
  }
 }
 const edge=south?E[3]:E[7];rail(edge.xy(.33,.105),edge.xy(edge.L-.33,.105),H+.238);
 const u=south?E[2].L-10.2:0;
 rail((south?E[2]:E[0]).xy(u,.07),(south?E[2]:E[0]).xy(u+(south?10.04:5.98),.07),H+.238);
 if(id==='A06'||south){
  const u=2.184,v=near(u)+dir*3.4;
  tube('terrace-inlay',u,v,.91,H+.046,H+.053,0xa18473,body,24);
  tube('terrace-inlay',u,v,.74,H+.053,H+.056,0xb2937c,body,24)
 }
}
function equipment(b,k){
 const {rect,tube,circle,rail,at,H}=k,{prism}=b,y=H+.046,v=10.94;
 for(const side of [-1,1]){
  const x=32.2,r=(a,z,f,t,u,h,c,g)=>rect('duct',Math.min(x+side*a,x+side*z),Math.max(x+side*a,x+side*z),v+f,v+t,y+u,y+h,c,g);
  r(9.33,11.27,-1.35,1.32,0,1.55,white);
  for(const q of [1.3,3.2,6.81,8.73]){
   r(q,q+.192,-.67,.67,0,.497,slate,metal)
  }
  r(1.23,9.33,-.65,.65,.497,1.372,silver,metal);
  for(const q of [2.6,4.22,5.85,7.69,8.87])r(q,q+.043,-.688,.688,.448,1.436,grey,metal);
  r(3.48,6.72,-1.027,1.027,.324,1.814,0xcad2ce,metal);
  for(const q of [1.15,7.15]){
   const u=x+side*q,s=q===1.15?1:.66;
   const pipe=(w,a,b,c)=>tube('exhaust',u,v,w*s,y+a*s,y+b*s,c,metal,12);
   pipe(.765,0,.23,slate);pipe(.63,.23,2.23,silver);pipe(.675,1.51,1.62,grey);
   pipe(.728,2.23,2.43,grey);pipe(.61,2.43,2.84,slate);
   prism('hood',metal,circle(u,v,.943*s),circle(u,v,.17*s),y+2.84*s,y+3.11*s,white)
  }
 }
 for(const [u,p,w,t]of [[60.212,19.16,3.1,2.94],[22.427,55.28,2.7,1.63],[46.86,53.484,2.9,1.68],[48.9,45.94,1.43,1.39]]){
  rect('roof-vent',u,u+w,p,p+t,y,y+1.124,chalk);
  rect('roof-vent',u-.072,u+w+.072,p-.042,p+t+.037,y+1.124,y+1.219,white);
  rect('roof-vent',u+.14,u+w-.14,p-.041,p,y+.188,y+1.019,slate,metal);
  for(let j=0;j<4;j++)rect('louvre',u+.145,u+w-.145,p-.091,p-.042,y+.246+j*.192,y+.313+j*.192,grey,metal)
 }
 // Separate high bridge abutment. No change to the playable bridge end or the lower door.
 rect('bridge-head',.713,6.872,-.357,-.165,5.003,5.481,white);
 for(const u of [.75,6.38])rect('bridge-reveal',u,u+.387,-.367,-.165,5.481,8.638,white);
 rect('bridge-head',.713,6.872,-.397,-.165,8.638,8.914,white)
}
// Standing proxies, walks and rendered solids use this same schedule. The bridge
// floors here are architectural links without an extra cut through the indoor shell.
function outside(h,slab){
 const k=kit(h,slab),{at,uv,rect,tube,rail,id,H,Q,xLine,E}=k,blocks=[],walk=[];
 const block=(a,b,t,r,y,Y)=>blocks.push([E[0],a,b,t,r,y,Y]);
 const solid=(a,b,t,r,y,Y,c,tag='support',top=c)=>{
  block(a,b,t,r,y,Y);if(slab)rect(tag,a,b,t,r,y,Y,c,body,top)
 };
 const round=(u,v,d,y,Y)=>{
  block(u-d,u+d,v-d,v+d,y,Y);
  if(slab)tube('pier',u,v,d,y,Y,white,body,16)
 };
 if(id==='A06'){
  // One storey of glazing over a genuine open undercroft, at the west of the court.
  const l=-2.821,r=2.967,y=4.493,Y=8.112;
  for(const u of [l+.48,r-.481])for(const v of [13.09,22.48])solid(u-.263,u+.263,v-.246,v+.246,-.39,y-.39,grey);
  block(l,r,8.827,27.265,y-.39,Y+.56);
  if(slab){
   const v0=u=>xLine(7,6,u)+.148,v1=u=>xLine(4,5,u)-.148;
   const deck=(a,b,z,Z,c,top=c)=>slab('window-bridge',body,[at(a,v0(a)),at(b,v0(b)),at(b,v1(b)),at(a,v1(a))],z,Z,c,top);
   deck(l,r,y-.39,y,white);
   deck(l,r,Y-.147,Y+.352,white,0xd4cec1);
   deck(.881,1.072,Y+.352,Y+.381,0x696660);
   for(const side of [-1,1]){
    const u=side<0?l:r,U=u-.317*side;
    const arr=(v,V,z,Z,c,material=body,depth=.317)=>{
     const mid=u-.159*side;
     rect('bridge-light',mid-depth*.5,mid+depth*.5,v,V,z,Z,c,material)
    };
    deck(Math.min(u,U),Math.max(u,U),y,y+.187,white);
    deck(Math.min(u,U),Math.max(u,U),Y-.348,Y-.147,white);
    const a=v0(u)-.037,b=v1(u)+.031,p=(b-a)/10;
    for(let j=0;j<10;j++){
     const v=a+j*p,V=a+(j+1)*p,s=v+.269,t=V-.273;
     arr(v,s,y+.187,Y-.348,white);arr(t,V,y+.187,Y-.348,white);
     arr(s,t,y+.187,y+.893,rust,body,.116);
     arr(s,t,y+.893,Y-.348,ink,glass,.043);
     arr(s,t,y+2.462,y+2.52,slate,metal,.116)
    }
    rail(at(u-.09*side,a+.13),at(u-.09*side,b-.13),Y+.352)
   }
  }
  // Short raised return between the white cheeks and the courtyard path.
  // Fitted game rise, no unverified basement cut, route continues at the west.
  const y0=.439,x=23.506,X=26.637,s=7.966,endV=12.956;
  const pad=(a,b,t,r,z,tag='tread')=>{
   walk.push([E[0],a,b,t,r,z]);
   if(slab)rect(tag,a,b,t,r,-.17,z,0xadaba1,body,tag==='tread'?0xb5b2a8:0xc4bdae)
  };
  pad(19.11,X,6.151,s,y0,'landing');
  pad(x,X,s,9.934,y0,'landing');
  for(let i=0;i<3;i++){
   const z=y0-i*.143;
   pad(x,X,9.934+i*.351,10.285+i*.351,z);
   pad(18.765-i*.345,19.11-i*.345,6.151,s,z);
   if(slab){
    rect('tread-edge',x+.234,X-.234,10.194+i*.351,10.248+i*.351,z,z+.002,chalk);
    rect('tread-edge',18.801-i*.345,18.854-i*.345,6.188,s-.035,z,z+.002,chalk)
   }
  }
  for(const u of [x,X-.21]){
   solid(u,u+.21,s,endV,-.18,.964,white,'cheek');
   if(slab)rect('coping',u-.033,u+.245,s-.016,endV+.016,.964,1.017,grey)
  }
  solid(19.118,X,6.071,6.227,-.17,.745,chalk,'return');
  solid(X-.21,X,6.227,s,-.17,.942,white,'cheek');
  solid(19.118,x,s-.174,s,-.17,.715,chalk,'return');
  if(slab)rect('coping',19.103,x,s-.187,s+.026,.715,.774,sand)
 }
 if(id==='A07'){
  // Planter offset to keep the west passage and the brick arcade separate.
  for(const [a,b,t,r]of [[16.19,26.156,16.314,18.184],[24.68,26.156,11.08,16.314]]){
   solid(a,b,t,r,-.223,.483,0x93533f,'bed');
   if(slab){
    rect('edge',a-.043,b+.043,t-.036,r+.037,.483,.561,grey);
    rect('soil',a+.115,b-.115,t+.12,r-.12,.561,.587,0x685443)
   }
  }
 }
 if(id==='A08'){
  // High white hall, five tall open lights west, round columns toward the court.
  const l=-5.553,t=5.96,r=11.94,v=31.63,y=5.502,Y=15.032;
  const sx=p=>Q[7][0]*p/Q[7][1],q=p=>xLine(7,6,p);
  const deck=(z,Z,c,top=c)=>{
   if(slab)slab('porch',body,[at(l,t),at(sx(t)-.134,t),at(Q[7][0]-.157,Q[7][1]+.155),at(r,q(r)+.154),at(r,v),at(l,v)],z,Z,c,top)
  };
  deck(y-.509,y,white,sand);deck(Y,Y+.479,white,0xd3cec4);
  for(const z of [y,Y]){block(l,.382,t,v,z===y?z-.509:z,z===y?z:z+.479);block(.382,r,22.884,v,z===y?z-.509:z,z===y?z:z+.479)}
  for(const [a,b]of [[t,11.72],[25.744,v]])solid(l,l+.578,a,b,-.74,Y,white,'endwall');
  for(let j=0;j<6;j++){
   const z=11.72+j*2.664;
   solid(l,l+.555,z,z+.672,-.744,Y,white,'opening')
  }
  solid(l+.578,l+1.626,t,t+.548,-.735,Y,white,'return');
  solid(r-.567,r,23.113,v,-.817,Y,white,'return');
  solid(l+.578,l+4.056,v-.546,v,-.729,Y,white,'return');
  for(const u of [1.522,7.606]){
   round(u,29.817,.324,-.697,y-.509);
   round(u,29.817,.324,y,Y)
  }
  if(slab){
   rail(at(l+.743,6.441),at(.382,6.441),y);
   rail(at(l+.643,30.733),at(r-.66,30.733),y);
   for(const [a,b]of [[[l,t],[l,v]],[[l,t],[sx(t)-.15,t]],[[l,v],[r,v]],[[r,v],[r,23.039]]]){
    const [u,w]=a,[U,W]=b;
    if(u===U)rect('rim',u,u+.118,Math.min(w,W),Math.max(w,W),Y+.479,Y+.618,grey);
    else rect('rim',u,U,w,w+.112,Y+.479,Y+.618,grey)
   }
   // Short rooftop service ladder and ventilated condenser at the wall.
   const u=5.073,z=q(u)+.46,h=Y+.479;
   for(const x of [u,u+.513])tube('maintenance',x,z,.038,h,H+.682,silver,metal,8);
   for(let j=0;j<12;j++)rect('maintenance',u,u+.51,z-.029,z+.029,h+.23+.269*j,h+.279+.269*j,silver,metal);
   rect('service',u+1.125,u+2.426,z-.112,z+.511,h,h+1.268,chalk);
   for(let j=0;j<9;j++)rect('service',u+1.203,u+2.34,z+.512,z+.542,h+.138+j*.117,h+.224+j*.117,slate,metal)
  }
 }
 return {...k,blocks,walk}
}
export function buildPublic45(T,h){
 const b=sections26(T,h),k=kit(h,b.slab);
 facade(h,b,k);
 if(h.id!=='A08')veranda(h,b,k);
 if(h.id==='A07')veranda(h,b,k,true);
 if(h.id==='A08')equipment(b,k);
 outside(h,b.slab);
 b.finish();b.root.userData.publicWings45=true;
 return b.root
}
// Clip each strip to the original ground triangles, including the small change
// of grade under the lab colonnade. Walk support stays on the same TIN.
export function publicYard45(h,G){
 const k=outside(h,null),{id,at,uv,Q,E,xLine,blocks,walk}=k,faces=[],shrubs=[],B=G.pads[id];
 const V=id==='A06'?[-19.71,32.7,3.11,28.41]:id==='A07'?[-13.8,29,4.9,24.1]:[-5.61,12.03,3.13,33.64];
 const corners=k.poly(...V),X=corners.map(p=>p[0]),Z=corners.map(p=>p[1]);
 const grid=G.facets25(Math.min(...X),Math.min(...Z),Math.max(...X),Math.max(...Z)).map(tri=>{
  const points=tri.map(([x,y,z])=>[...uv([x,z]),y]),u=points.map(p=>p[0]),v=points.map(p=>p[1]);
  return [points,Math.min(...u),Math.max(...u),Math.min(...v),Math.max(...v)]
 });
 const area=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const clip=(p,f)=>{
  const r=[];
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],m=f(a),n=f(b);
   if(m>=0)r.push(a);
   if((m<0)!==(n<0))r.push(a.map((v,j)=>v+(b[j]-v)*m/(m-n)))
  }
  return r
 };
 const court=Q.slice(4);
 function pave(poly,c,lift=.018){
  const u=poly.map(p=>p[0]),v=poly.map(p=>p[1]),a=Math.min(...u),b=Math.max(...u),t=Math.min(...v),r=Math.max(...v);
  for(const [tri,l,h,d,w]of grid){
   if(a>=h||b<=l||t>=w||r<=d)continue;
   let p=tri;
   if(id!=='A08')for(let j=0;j<3&&p.length;j++)p=clip(p,x=>-area(court[j],court[j+1],x));
   for(let j=0;j<poly.length&&p.length;j++)p=clip(p,x=>area(poly[j],poly[(j+1)%poly.length],x));
   if(p.length<3)continue;
   const P=p.map(([u,v,y])=>{const [x,z]=at(u,v);return [x,y+lift,z]});
   for(let j=1;j+1<P.length;j++)if(Math.abs(area(p[0],p[j],p[j+1]))>.000003)faces.push([P[0],P[j],P[j+1],null,c])
  }
 }
 const strip=(a,b,t,r,c)=>pave([[a,t],[b,t],[b,r],[a,r]],c);
 if(id==='A06'){
  // Interlocking pale paths seen in the lawn, keeping trees and the centre open.
  // The original grey spur crossed the two lawn paths. Resurface only the
  // courtyard section, leaving the road and its kerb untouched.
  pave([[4.47,8.393],[31.596,8.393],[31.596,15.775],[4.47,16.316]],0xa2b67b,.0035);
  strip(-3.78,4.47,7.32,28.21,0xb8b4a9);
  pave([[-18.876,14.369],[-3.78,12.321],[-3.78,14.873],[-17.898,16.891]],0xb8b4a9);
  strip(4.47,32.65,20.381,22.092,0xb7b6aa);
  strip(4.47,20.147,10.051,11.543,0xc2bfb3);
  strip(16.632,18.072,6.111,7.966,0xbab7ac);
  strip(16.632,20.147,7.966,10.051,0xbab7ac);
  strip(23.514,26.62,10.959,15.057,0xb9b5aa);
  pave([[23.514,15.057],[26.62,15.057],[16.87,20.381],[13.26,20.381]],0xb9b6ab);
  pave([[12.136,11.543],[15.525,11.543],[8.55,20.381],[5.453,20.381]],0xb9b6ab);
  strip(29.717,32.714,4.406,20.381,0xa9aaa0)
 }else if(id==='A07'){
  // Curved lawn opening. Offset stripe centres as the two ends taper.
  strip(-12.727,-5.84,14.396,17.71,0xc2beb6);
  const tip=9.526,end=21.227,n=26;
  const lawn=t=>{
   const a=t/n,d=4.025*Math.sqrt(Math.max(0,1-(2*a-1)**2));
   const m=10.126+2.562*Math.sin(Math.PI*a)+.955*Math.cos(Math.PI*a);
   return [tip+(end-tip)*a,m-d,m+d]
  };
  const tile=(a,b,t,r,q)=>{if(b-a>.001)strip(a,b,t,r,q)};
  // Reserve a square open tree grate at the north edge.
  for(const [t,r]of [[5.07,7.816],[7.816,9.398],[9.398,tip],[end,23.915]]){
   const gap=t===7.816;
   for(let i=0;i<22;i++){
    const a=-5.84+i*1.602,b=a+1.602,c=[0xc3beb4,0xbfbcb3,0xc2beb7,0xc4beb3][i%4];
    tile(a,Math.min(b,gap?21.821:29.60),t,r,c);
    if(gap)tile(Math.max(a,23.49),b,t,r,c)
   }
  }
  for(let i=0;i<n;i++){
   const [t,a,b]=lawn(i),[r,l,h]=lawn(i+1);
   const tone=i%7===2?0xb8b6ae:[0xc6c2b8,0xc3c0b5,0xc5c3ba][i%3];
   pave([[-5.84,t],[a-.186,t],[l-.186,r],[-5.84,r]],tone);
   pave([[a-.186,t],[a,t],[l,r],[l-.186,r]],grey);
   pave([[b,t],[b+.185,t],[h+.185,r],[h,r]],grey);
   pave([[b+.185,t],[29.4,t],[29.4,r],[h+.185,r]],tone)
  }
  let seed=109;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(const [x,X,z,Z]of [[16.48,25.82,16.64,17.86],[24.921,25.827,11.326,16.281]]){
   const n=Math.ceil((X-x)*(Z-z)*6.42);
   for(let i=0;i<n;i++){
    const [u,v]=at(x+(X-x)*rand(),z+(Z-z)*rand());
    shrubs.push([[u,B+.693+.196*rand(),v],.245+.178*rand(),[0x718244,0x637a3f,0x75894a,0x617a44][i%4]])
   }
  }
 }else{
  const edge=v=>v*Q[7][0]/Q[7][1];
  for(let i=0;i<8;i++){
   const v=5.973+i*(22.57-5.973)/8,w=5.973+(i+1)*(22.57-5.973)/8;
   pave([[-5.514,v],[edge(v),v],[edge(w),w],[-5.514,w]],i%3?0xbcb9ae:0xb5b1a6)
  }
  for(let j=0;j<11;j++)strip(-5.514+j*1.586,-5.514+(j+1)*1.586,22.57,32.66,j%3?0xbebab2:0xbab5af)
 }
 const xx=h.ring.map(p=>p[0]),zz=h.ring.map(p=>p[1]);
 return {id,B,E,blocks,walk,faces,shrubs,box:[],panes:[],rails:[],
  minX:Math.min(...xx)-8,maxX:Math.max(...xx)+8,minZ:Math.min(...zz)-8,maxZ:Math.max(...zz)+8}
}
