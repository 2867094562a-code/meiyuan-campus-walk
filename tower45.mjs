import {sections25} from './sections25.mjs';
// Measurements in registered campus x,z and building-local y. The upper
// window runs are facade patterns, never elevator stops or playable levels.
const red=0xb34e38,brick=0xa44936,pale=0xedeae0,stone=0xbdbfb8,
      steel=0x37444c,tin=0x879297,shadow=0x232f3a,blue=0x455d6d;
function edge([x,z],[X,Z]){
 const L=Math.hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L;
 return {L,p:(l,d)=>[x+u*l-v*d,z+v*l+u*d],along:q=>(q[0]-x)*u+(q[1]-z)*v}
}
function kit({slab}){
 function box(e,x,X,d,D,y,Y,c,k='body',name=k){
  if(X<=x||D<=d||Y<=y)throw Error('bad limits '+[x,X,d,D,y,Y]);
  slab(name,k,[e.p(x,d),e.p(X,d),e.p(X,D),e.p(x,D)],y,Y,c)
 }
 function rail(e,x,X,d,y){
  box(e,x,X,d-.042,d+.042,y+1.087,y+1.153,steel,'metal');
  box(e,x,X,d-.012,d+.012,y+.107,y+1.085,0x93a4ab,'glass');
  const n=Math.ceil((X-x)/1.56);
  for(let i=0;i<=n;i++){
   const p=x+.037+i*(X-x-.074)/n;
   box(e,p-.027,p+.027,d-.039,d+.039,y,y+1.087,tin,'metal')
  }
 }
 function span(a,b,w,decks,roof,mode){
  const e=edge(a,b),L=e.L;
  for(const y of decks){
   box(e,0,L,-w,w,y-.364,y,stone,'body','link deck');
   for(const s of [-1,1]){
    const d=s*(w-.178);
    box(e,.004,L-.005,d-.12,d+.12,y-.512,y-.364,mode==='west'?steel:red);
    box(e,.014,L-.014,d-.105,d+.105,y,y+.551,mode==='east'?pale:brick);
    rail(e,.032,L-.032,d,y+.551)
   }
  }
  box(e,0,L,-w-.076,w+.076,roof-.273,roof,stone,'body','link roof');
  for(const s of [-1,1]){
   const d=s*(w-.115),n=Math.min(7,Math.ceil(L/3.12));
   box(e,.005,L-.005,d-.174,d+.174,roof-.498,roof+.306,mode==='west'?pale:brick);
   box(e,.002,L-.002,d-.192,d+.192,roof+.306,roof+.376,stone,'metal');
   for(let i=0;i<=n;i++){
    const p=.194+i*(L-.388)/n;
    box(e,p-.108,p+.108,d-.112,d+.112,decks[0],roof-.498,mode==='west'?tin:pale)
   }
   if(mode==='east'&&s<0){
    for(let j=0;j<n;j++){
     const a=.194+j*(L-.388)/n,b=.194+(j+1)*(L-.388)/n;
     box(e,a+.104,b-.104,d+.134,d+.174,decks[0],roof-.492,blue,'glass');
     box(e,a-.174,a+.176,d-.501,d-.116,decks[0]-.19,roof-.501,pale)
    }
    box(e,L-.37,L-.012,d-.501,d-.116,decks[0]-.19,roof-.501,pale)
   }
  }
  for(const [u,v]of [[.066,.202],[L-.202,L-.066]])
   box(e,u,v,-w+.21,w-.21,decks[0]+.02,roof-.279,shadow)
 }
 return {box,rail,span}
}
// Four elevated east/west links from the middle administrative wing.
// Keep the existing ground clear, including the off-axis playable entrance.
export function addAdminLinks45(b){
 const {span}=kit(b);
 for(const [x,w,mode]of [[22.4,1.38,'west'],[67.6,2.48,'east']]){
  const east=mode==='east',roof=east?14.56:11.89;
  span([x,258.84-(x-18.81)*2.23/53.57-.07],[x,276.67-(x-16.58)*4.46/55.8+.083],
       w,east?[4.81,8.08,11.35]:[4.88,8.38],roof,mode);
  span([x,301.2-(x-18.81)*6.69/55.8-.062],[x,319.04-(x-16.58)*4.46/53.57+.08],
       w,east?[4.56,7.78,11.11]:[4.64,8.13],roof-.17,mode)
 }
 b.root.userData.adminLinks45=true;
 b.root.userData.study45={links:4,minimumLocalY:4.048,estimated:true}
}
export function buildTower45(T,h){
 const b=sections25(T,h),{root,slab,prism,finish}=b,{box,rail,span}=kit(b);
 const r=h.ring,H=10.85,s=H/3,p=3.28,top=H+14*p+1.86;
 const hues=[0x475b67,0x506675,0x445666,0x556774,0x405661,0x516472];
 // Positive depth is toward the building. Use a physical reveal, a glass
 // volume, and a separate backing only above the playable podium.
 function row(e,l,z,d,y,Y,slots,c,mode,j){
  const slit=mode==='slot',small=y<H-.01,thick=small?.244:.394;
  const lo=y+(slit?.701:.548),hi=Y-(slit?.304:.369);
  const n=Array.isArray(slots)?slots.reduce((a,b)=>a+b):slots,gap=(z-l)/n;
  const post=slit?gap*.523:mode==='shaft'?.105:.363;
  const run=(x,X,a,A)=>box(e,x,X,d,d+thick,a,A,c);
  run(l,z,j||!small?y:-.43,lo);run(l,z,hi,Y);
  if(!small)box(e,l,z,d+thick+.044,d+thick+.114,lo-.051,hi+.041,shadow);
  if(!slit)box(e,l,z,d-.113,d-.003,lo-.126,lo-.046,stone,'metal');
  let x=l;
  for(let i=0;i<(Array.isArray(slots)?slots.length:n);i++){
   const m=Array.isArray(slots)?slots[i]:1;
   const a=x+post/2,b=x+m*gap-post/2;
   run(i?x-post/2:l,a,lo,hi);
   box(e,a,b,d+.139,d+.173,lo,hi,hues[(j*5+i*7+n)%6],'glass');
   const divisions=slit?1:Array.isArray(slots)?m:Math.ceil((b-a)/1.31);
   for(let k=1;k<divisions;k++){
    const t=a+k*(b-a)/divisions;
    box(e,t-.036,t+.036,d+.046,d+.133,lo,hi,steel,'metal')
   }
   if(!slit||j%4===1)box(e,a,b,d+.014,d+.044,hi-.621,hi-.554,steel,'metal');
   x+=m*gap
  }
  run(z-post/2,z,lo,hi)
 }
 function seam(e,x,X,d,y,Y,num){
  box(e,x,X,d+.209,d+.288,y,Y,shadow);
  for(let i=0;i<num;i++){
   const a=y+(Y-y)*i/num,b=y+(Y-y)*(i+1)/num;
   box(e,x,X,d+.088,d+.119,a,b,hues[i%6],'glass');
   box(e,x,X,d-.05,d+.061,a,a+.101,steel,'metal')
  }
  for(const t of [x,(x+X)/2,X])box(e,t-.031,t+.031,d-.113,d-.056,y,Y,steel,'metal')
 }
 const R=r.map((q,i)=>edge(q,r[(i+1)%r.length]));
 for(const [i,e]of R.entries()){
  const {L}=e;
  for(let j=0;j<3;j++){
   const y=s*j,Y=s*(j+1);
   if(i===h.door.edge&&!j){
    const m=e.along(h.door.p),a=m-h.door.w/2,b=m+h.door.w/2;
    row(e,0,a,-.064,y,Y,2,brick,'slot',j);row(e,b,L,-.064,y,Y,4,brick,'slot',j);
    box(e,a,b,-.064,.18,2.64,Y,brick);
    box(e,a-.374,b+.374,-1.21,-.054,2.807,2.968,stone,'metal')
   }else if(i===0){
    row(e,0,29.12,-.042,y,Y,8,brick,'shaft',j);
    row(e,29.12,35.04,-.179,y,Y,3,steel,'shaft',j);
    row(e,35.04,L,-.042,y,Y,4,brick,'slot',j)
   }else if(i===2&&!j){
    row(e,0,11.85,-.076,y,Y,7,red,'slot',j);
    row(e,11.85,26.41,-.076,y,Y,6,steel,'shaft',j);
    row(e,26.41,L,-.076,y,Y,9,red,'slot',j);
    box(e,11.54,26.71,-3.24,-.059,3.063,3.34,stone);
    box(e,11.48,26.78,-3.315,-3.241,2.983,3.385,tin,'metal')
   }else{
    const slit=i===2||i===3||i===7;
    row(e,0,L,-.069,y,Y,Math.round(L/(slit?1.77:3.61)),i===4||i===6?pale:brick,slit?'slot':'normal',j)
   }
   if(!j&&i!==h.door.edge)box(e,0,L,-.131,-.06,-.39,.29,0x887f75);
  }
  if([0,1,5,6,7].includes(i)){
   box(e,0,L,-.108,.126,H,H+.643,brick);
   box(e,0,L,-.138,.183,H+.646,H+.762,stone,'metal')
  }
 }
 for(const x of [29.12,35.04])box(R[0],x-.229,x+.229,-.577,-.012,0,H+1.121,pale);
 box(R[0],28.89,35.27,-.58,.08,H+.772,H+1.232,pale);
 box(R[0],29.35,34.81,-.258,-.184,H,H+.771,blue,'glass');
 // Only the collar outside each actual walkable floor; no slab over a stair opening.
 const m=[[-39.7814,242.2524],[2.8609,242.2524],[2.8609,253.482],[2.7202,253.482],[2.7202,299.868],
 [3.2358,299.868],[3.2358,310.946],[-35.9849,310.946],[-35.9849,299.868],[-5.7538,299.868],[-5.7538,253.482],[-39.7814,253.482]];
 const chains=[[1,0],[6,5,4,3,2,1],[7,6],[8,7],[9,8],[10,9],[11,10],[0,11]];
 for(const y of [s,2*s])for(const [i,seq]of chains.entries())
  slab('edge return','body',[r[i],r[(i+1)%8],...seq.map(j=>m[j])],y-.189,y-.009,stone);
 slab('podium roof','body',r,H-.186,H,0x9d6958,0xb06d5a,stone);
 box(R[0],38.28,44.88,1.35,6.93,H,H+2.224,brick);
 box(R[0],38.16,45.02,1.23,7.05,H+2.224,H+2.36,stone);
 for(let i=0;i<6;i++){
  const z=1.36+i*2.17;
  for(let j=0;j<8;j++){
   const x=1.68+j*4.181;
   box(R[0],x,x+4.12,z,z+1.93,H+.244,H+.329,0x3f536a,'metal');
   for(const t of [x+.35,x+3.69])box(R[0],t,t+.066,z+.15,z+1.79,H,H+.244,tin,'metal')
  }
 }
 // Photographic correspondences: 013 north, 038 south, 039 east,
 // 0270 at 6 s for the roof. The white and red fields return separately.
 const D=[-38.32,290.46],C=[-.054,288.01],B=[1.44,311.28],A=[-36.82,313.73];
 const [N,E,S,W]=[edge(D,C),edge(C,B),edge(B,A),edge(A,D)];
 const crown=H+14*p,belt=H+9*p,ledge=H+12*p+.42;
 slab('upper soffit','body',[D,C,B,A],H-.16,H+.018,brick,shadow,stone);
 // North: five red horizontal rows spanning the whole white inset.
 const cut=25.72;
 for(let j=0;j<14;j++){
  const y=H+j*p,Y=y+p;
  if(j>=9)row(N,0,N.L,-.101,y,Y,25,red,'slot',j);
  else{
   row(N,cut+1.89,N.L,-.101,y,Y,7,red,'slot',j);
   row(N,0,cut,.186,y-.002,Y-.142,[2,1,2,1,2,1,2,1,2,1],pale,'wide',j);
   box(N,0,cut,.114,.614,Y-.142,Y,pale)
  }
  // Eastern white elevation alternates a wide sash and a narrow slit.
  row(E,0,9.53,-.061,y,Y,6,red,'slot',j);
  row(E,11.65,E.L,-.69,y,Y,j%2?[1,2,1,2,1]:[1,1,2,1,2],pale,'wide',j);
  row(S,S.L-9.34,S.L,-.083,y,Y,7,red,'slot',j);
  if(j<12)row(S,0,S.L-11.23,-.67,y+.53,Y+.53,[2,1,2,1,2,1,2,1,2,1],pale,'wide',j);
  // West is less legible in the survey. Retain plain recessed bays.
  row(W,0,W.L,-.052,y,Y,11,brick,'slot',j)
 }
 seam(N,cut,cut+1.89,.552,H,belt,9);
 seam(E,9.53,11.65,.165,H,top-.298,15);
 seam(S,S.L-11.23,S.L-9.34,.34,H,top-.31,15);
 box(N,0,cut,.014,.683,belt-.491,belt,shadow);
 box(S,0,S.L-11.23,-.68,.43,H,H+.529,shadow);
 for(const e of [N,W])box(e,0,e.L,-.098,.369,crown,top,red);
 box(E,0,9.53,-.081,.372,crown,top,red);
 box(S,S.L-9.34,S.L,-.109,.38,crown,top,red);
 // Solid inner returns at the change in depth, not coplanar tinted planes.
 for(const [e,x,X,d,D]of [[N,cut-.164,cut,.086,.81],[N,cut+1.89,cut+2.05,-.121,.83],
    [E,9.39,9.53,-.088,.51],[E,11.65,11.85,-.71,.51],[E,E.L-.164,E.L+.669,-.691,.13],
    [S,S.L-11.41,S.L-11.23,-.684,.732],[S,S.L-9.34,S.L-9.17,-.086,.709]]){
  box(e,x,X,d,D,H,e===N?belt:top,d<-.5||d>0?pale:red)
 }
 box(E,11.65,E.L,-.687,.39,crown,top,pale);
 box(S,0,S.L-11.23,-.801,.842,ledge,ledge+.332,pale);
 box(S,0,S.L-11.23,-.789,.929,top-.683,top,pale);
 box(S,.05,.806,-.746,5.65,ledge+.333,top-.683,pale);
 box(S,S.L-12.087,S.L-11.23,-.747,5.65,ledge+.333,top-.683,pale);
 rail(S,.809,S.L-12.091,-.438,ledge+.34);
 for(let i=1;i<8;i++){
  const x=.818+(S.L-12.93)*i/8;
  box(S,x-.097,x+.097,-.524,-.313,ledge+.331,top-.681,steel,'metal')
 }
 for(const y of [ledge+2.81,ledge+4.023,ledge+5.292])
  box(S,.805,S.L-12.084,-.591,-.537,y,y+.097,tin,'metal');
 // A recessed roof platform and an open screen stand behind the south rail.
 const deck=ledge+.327;
 slab('roof platform','body',[D,C,B,A],deck-.221,deck,stone,0xd2caba);
 for(const e of [N,W])box(e,.339,e.L-.348,.649,.791,deck,top-.144,pale);
 box(E,.34,11.68,.681,.843,deck,top-.17,pale);
 box(S,S.L-9.39,S.L-.284,.791,.936,deck,top-.17,pale);
 for(const [e,x,X]of [[N,0,N.L],[S,0,S.L],[W,0,W.L],[E,0,E.L]])
  box(e,x,X,e===S||e===E?-.819:-.173,.958,top,top+.113,stone,'metal');
 box(S,1.024,26.727,5.683,5.841,deck,deck+.682,pale);
 for(let i=0;i<=17;i++){
  const x=1.11+i*1.499;
  box(S,x-.043,x+.043,5.823,5.917,deck+.58,top+.713,tin,'metal')
 }
 for(let i=0;i<9;i++){
  const y=deck+1.11+i*.621;
  box(S,1.03,26.718,5.759,5.839,y,y+.119,tin,'metal')
 }
 for(let i=0;i<=8;i++){
  const x=.978+3.234*i,plan=(u,d)=>[S.p(u-.063,d),S.p(u+.063,d),S.p(u+.063,d+.178),S.p(u-.063,d+.178)];
  prism('canopy rib','metal',plan(x,.183),plan(x,5.735),top-.331,top+.802,stone)
 }
 box(S,.921,26.915,5.726,5.966,top+.713,top+.856,tin,'metal');
 for(const x of [4.52,21.81]){
  box(N,x,x+4.32,3.47,6.84,deck,deck+2.129,0xb8b6af);
  box(N,x-.082,x+4.402,3.39,6.92,deck+2.13,deck+2.258,stone);
  for(let i=0;i<9;i++){
   const t=x+.19+i*.47;
   box(N,t,t+.208,3.655,6.655,deck+2.259,deck+2.326,tin,'metal')
  }
 }
 // Surveyed approach links, kept over the clear. No new through-doors.
 span([-48.93,244.73],[-41.392,244.73],1.724,[4.895,8.625],12.296,'west');
 box(R[7],8.823,14.994,-.018,3.644,H,12.827,brick);
 box(R[7],8.751,15.094,-.11,3.735,12.827,12.942,stone);
 span([5.35,245.44],[17.531,245.44],1.826,[4.26,7.643],10.791,'west');
 span([5.36,289.19],[17.805,289.19],1.41,[4.39,7.791],10.931,'west');
 root.userData.tower45=true;
 root.userData.study45={playable:3,H,top,deck,links:3,estimated:true};
 root.userData.corner25=[...B,top];
 root.userData.frontRegistration25={entry:[...h.door.p],clearWidth:h.door.w,levels:3,estimate:'013, 038, 039, 0270 06s. Upper massing only.'};
 return finish()
}
