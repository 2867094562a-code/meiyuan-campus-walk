// G04: 034 north-east and DJI_0277 23 s. G05: 002, 004 and
// DJI_0277 4/10/14 s. Distances are estimates at registered wall planes.
const red=0xb4543d,brick=0xa94936,light=0xedeae3,cap=0xd3d1c8,white=0xf3f1e9,
      tint=0xd8dcda,steel=0x475159,lip=0x979e9b,dark=0x25343e,stone=0xbfbeb6;
const hues=[0x405664,0x506370,0x506a75,0x485861,0x354755];
const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const posts=[[160.72,267.43],[160.946,271.64],[161.174,275.87]];
export function infoPostBlocked45(S,[x,z],y,H=1.72,r=.30){
 if(x<160-r||x>162+r||z<267-r||z>276.3+r||!S.grade22)return false;
 for(const [a,b]of posts){
  if(Math.max(Math.abs(x-a)-.329,0)**2+Math.max(Math.abs(z-b)-.335,0)**2>=r*r)continue;
  const h=y+S.grade22.at(x,z)-S.grade22.pads.G04;
  if(h<4.12&&h+H> -1.74)return true
 }
 return false
}
function side({slab},a,b){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;
 const P=(x,d)=>[a[0]+x*u-d*v,a[1]+x*v+d*u];
 const rect=(l,r,d,D)=>[P(l,d),P(r,d),P(r,D),P(l,D)];
 const box=(l,r,y,Y,d,D,c,k='body')=>{
  if(!(l<r&&y<Y&&d<D))throw Error('info edge '+[l,r,y,Y,d,D]);
  slab('info '+k,k,rect(l,r,d,D),y,Y,c)
 };
 return {L,rect,box,bar:(...p)=>box(...p,'metal'),pane:(...p)=>box(...p,'glass')}
}
export function infoEdge45(b,h,k){
 const a=h.ring[k+1],e=h.ring[k],{L,box,bar,pane,rect}=side(b,a,e);
 const p=3.695,H=4*p,capY=16.56;
 const m=k?-99:Math.hypot(h.door.p[0]-a[0],h.door.p[1]-a[1]);
 const l=m-h.door.w/2,r=m+h.door.w/2;
 const tower=(a,c,n)=>{
  for(const x of [a,c-.53])box(x,x+.53,-.55,18.418,-.204,.166,red);
  box(a+.53,c-.53,-.58,.31,-.211,.082,stone);
  box(a+.53,c-.53,H,18.418,-.233,.166,red);
  box(a+.022,c-.022,16.22,18.413,-2.761,-2.579,brick);
  for(const x of [a+.022,c-.214])box(x,x+.192,16.22,18.41,-2.588,-.201,red);
  box(a,c,18.258,18.437,-2.657,-.23,brick);
  bar(a-.022,c+.022,18.421,18.544,-2.792,.238,cap);
  for(let j=0;j<4;j++){
   const y=j?p*j:.31,Y=p*(j+1);
   box(a+.53,c-.53,Y-.329,Y,-.274,.157,red);
   pane(a+.53,c-.53,y,Y-.328,-.145,-.108,hues[(j+4)%5]);
   for(let i=0;i<=n;i++){
    const x=a+.549+i*(c-a-1.098)/n;
    bar(x-.034,x+.034,y,Y-.323,-.104,.067,steel)
   }
   bar(a+.53,c-.53,Y-1.014,Y-.947,.074,.125,steel);
   bar(a,c,Y-.098,Y-.031,.171,.231,dark)
  }
 };
 if(!k){
  // Photograph 034. Broad glazed ground band below three storeys of
  // white reveals, terracotta spandrels and narrow air grilles.
  const stop=L-7.386;
  for(const [a,c]of [[0,l],[r,stop]]){
   const n=Math.round((c-a)/1.37);
   box(a,c,-.505,.371,-.225,.121,brick);
   box(a,c,p-.374,p,-.243,.132,light);
   pane(a,c,.371,p-.374,-.141,-.11,hues[4]);
   for(let i=0;i<=n;i++){
    const x=a+.083+i*(c-a-.166)/n,wide=i%7===0;
    box(x-(wide?.076:.029),x+(wide?.076:.029),.368,p-.371,-.103,wide?.149:.016,wide?light:dark)
   }
   for(const t of [1.52,2.672])bar(a,c,t,t+.067,.021,.073,steel)
  }
  box(l,r,2.64,p,-.228,.178,light);
  for(const x of [l-.127,r+.127])box(x-.127,x+.127,-.26,2.64,-.138,.182,red);
  box(l-.447,r+.447,2.831,3.143,.148,1.351,red);
  bar(l-.431,r+.431,3.143,3.208,.102,1.376,stone);
  const breakAt=10.236;
  for(let j=1;j<4;j++){
   const y=j*p,Y=y+p,lo=y+.697,hi=Y-.306;
   for(const [a,c,n,slot]of [[0,breakAt,6,true],[breakAt,stop,20,false]]){
    const width=(c-a)/n;
    for(let i=0;i<n;i++){
     const x=a+width*i,X=x+width,pad=slot?.317:i%4===0?.162:.089;
     box(x,X,y,lo,-.216,.107,slot?light:brick);
     box(x,X,hi,Y,-.229,.12,light);
     box(x,x+pad,lo,hi,-.226,.117,light);
     box(X-pad,X,lo,hi,-.225,.116,light);
     if(!slot&&i%4===1){
      box(x+pad,X-pad,lo,hi,-.206,.044,light);
      for(let k=0;k<7;k++)bar(x+pad+.036,X-pad-.036,hi-.789+k*.096,hi-.732+k*.096,.05,.103,0x896451)
     }else{
      pane(x+pad,X-pad,lo,hi,-.121,-.087,hues[(5*i+3*j+(i%3))%5]);
      bar(x+pad,X-pad,hi-.851,hi-.783,-.082,.047,steel);
      if((i+j*3)%8===0){
       const plan=(d)=>rect(x+pad+.053,X-pad-.053,d,d+.035);
       b.prism('inset sash','glass',plan(.257),plan(.012),hi-.731,hi-.061,0x68858d);
       bar(x+pad+.042,X-pad-.042,hi-.773,hi-.698,.219,.304,dark)
      }
     }
    }
   }
   bar(0,stop,y-.041,y+.037,.128,.198,dark)
  }
  box(0,stop,H,capY,-.213,.128,light);
  bar(0,stop,capY,capY+.081,-.241,.183,cap);
  tower(stop,L,4)
 }else{
  const l=4.041,r=12.066;
  for(const [a,c]of [[0,l],[r,L]]){
   box(a,c,-.52,capY,-.243,.077,light);
   for(let j=1;j<=4;j++)bar(a,c,j*p-.057,j*p+.046,.081,.117,cap);
   bar(a,c,capY,capY+.08,-.278,.142,cap)
  }
  tower(l,r,5);
  for(let j=0;j<4;j++){
   const x=r+.042+j*.389;
   box(x,x+.233,.184,H,.086,.169,red)
  }
 }
 b.root.userData.infoWings45=true
}
// The span follows the real G04 and G05 receiving planes. There are
// three pale roof strips across its width and eight cross seams.
export function infoGrid45(b,h){
 const {slab,beam,root}=b,p=h.ring;
 const A=lerp(p[3],p[2],.012),B=lerp(p[3],p[2],.459),
       D=[161.81,278.958],C=[186.468,277.846];
 const at=(u,v)=>lerp(lerp(A,B,u),lerp(D,C,u),v);
 const panel=(u,U,v,V,y,Y,c,k='body')=>slab('grid',k,[at(u,v),at(U,v),at(U,V),at(u,V)],y,Y,c);
 for(const [x,z]of posts){
  slab('terracotta column','body',[[x-.329,z-.335],[x+.329,z-.335],[x+.329,z+.335],[x-.329,z+.335]],-1.74,4.12,red);
  slab('column cap','body',[[x-.48,z-.42],[x+.48,z-.42],[x+.48,z+.42],[x-.48,z+.42]],3.609,4.085,brick)
 }
 panel(0,1,0,1,3.97,4.24,stone);
 panel(-.001,.028,.005,.996,3.616,4.549,red);
 for(let i=0;i<=8;i++){
  const v=.006+i*.988/8;
  beam('bottom frame','metal',at(.018,v),at(.997,v),3.718,.255,.164,cap)
 }
 const roof=18.136;
 panel(0,1,0,1,roof-.406,roof-.11,lip);
 for(let i=0;i<3;i++){
  const a=(i+.014)/3,c=(i+.986)/3;
  for(let j=0;j<8;j++){
   const v=(j+.006)/8,V=(j+.994)/8;
   panel(a,c,v,V,roof-.116,roof+.043,(i+j)%3?white:0xe9ebe8);
   for(let k=1;k<7;k++){
    const x=a+(c-a)*k/7;
    panel(x-.0005,x+.0005,v,V,roof+.043,roof+.059,tint,'metal')
   }
  }
 }
 for(let j=0;j<=8;j++){
  const v=.004+j*.992/8;
  beam('silver roof bar','metal',at(.002,v),at(.998,v),roof+.062,.048,.089,silverTone(j))
 }
 function silverTone(i){return i%2?lip:0xbabdb9}
 for(let i=1;i<3;i++){
  const u=i/3;
  beam('dark seam','metal',at(u,.001),at(u,.999),roof-.021,.121,.185,steel)
 }
 for(const [a,c,east]of [[A,D,false],[C,B,true]]){
  const {box,bar,L}=side(b,a,c);
  // Interior side of each long wall is the positive offset.
  box(0,L,4.238,roof,-.043,.156,east?tint:white);
  for(let j=0;j<=8;j++){
   const t=.053+(L-.106)*j/8;
   bar(t-.039,t+.039,4.251,roof+.113,-.118,-.047,lip)
  }
  for(let j=1;j<9;j++){
   const y=4.243+(roof-4.243)*j/9;
   bar(0,L,y-.018,y+.018,-.079,-.046,cap)
  }
  if(east){
   box(.26,L-.26,13.97,15.042,-.13,-.089,dark);
   for(let i=0;i<5;i++)bar(.238,L-.238,14.018+i*.209,14.096+i*.209,-.227,-.134,light)
  }
 }
 for(const v of [0,.991]){
  panel(0,1,v,v+.009,4.211,roof,tint);
  for(let j=0;j<=18;j++){
   const u=.004+j*.992/18;
   panel(u-.001,u+.001,v-.002,v+.011,roof-2.726,roof+.041,cap,'metal')
  }
 }
 root.userData.study45={grid:[A,B,C,D],roof,posts,low:3.609}
}
// The recessed court follows the current playable floor contours.
// Keep the east low wing over F3 and the central floor over F1 only.
export function infoCourt45(b,h){
 const {root,slab,beam}=b,r=h.ring,high=17.97;
 const NW=[180.836,293.718],SW=[182.186,319.605],SE=[236.481,316.754],
  E=[218.023,294.968],F=lerp(SW,SE,.6745);
 const outline=[r[0],r[1],r[2],NW,SW,SE,r[4],lerp(r[5],r[4],.09112),[171.6,327.73],[164.97,327.73]];
 const fore=[NW,r[2],E,F,SW],low=[E,r[3],SE,F];
 slab('deep court low return','body',fore,3.844,4.004,0x938982,0x8e8c83,cap);
 slab('east low wing','body',low,11.959,12.144,red,0xab705d,stone);
 slab('red roof','body',outline,high-.753,high-.493,brick,0xb87261,stone);
 const trim=(ring,y,h)=>{
  for(let j=0;j<ring.length;j++){
   const a=ring[j],c=ring[(j+1)%ring.length];
   beam('parapet','body',a,c,y,h,.188,light);
   beam('coping','metal',a,c,y+h,.079,.236,cap)
  }
 };
 trim(outline,high-.493,.407);
 trim(low,12.144,.433);
 const reveal=(a,c,rows,mode)=>{
  const {L,box,pane,bar}=side(b,a,c),n=Math.round(L/(mode===2?1.642:2.69));
  const top=rows===3?17.261:11.99;
  box(0,L,4.025*(rows+1)-.264,top,-.151,.143,red);
  for(let j=0;j<rows;j++){
   const y=4.025*(j+1),Y=j===rows-1?4.025*(j+2)-.263:y+4.025;
   box(0,L,j?y:3.942,y+.651,-.162,.157,mode===1?red:stone);
   box(0,L,Y-.432,Y,-.166,.151,mode===1?brick:light);
   pane(0,L,y+.651,Y-.432,-.043,-.011,hues[(j+mode)%5]);
   for(let i=0;i<=n;i++){
    const x=.093+i*(L-.186)/n;
    box(x-.097,x+.097,y+.651,Y-.432,-.143,.136,mode===2?brick:light);
    if(i<n)bar(x+.469*(L-.186)/n,x+.469*(L-.186)/n+.052,y+.65,Y-.432,-.119,-.051,dark)
   }
   bar(0,L,Y-.984,Y-.913,-.149,-.121,steel);
   bar(0,L,y-.008,y+.172,-.232,-.167,cap)
  }
 };
 reveal(r[2],NW,3,1);reveal(NW,SW,3,0);reveal(SW,F,3,0);reveal(F,E,2,2);
 const {L,box,pane,bar}=side(b,F,SE);
 box(0,L,12.064,12.774,-.224,.172,red);
 box(0,L,15.811,17.242,-.204,.179,red);
 pane(0,L,12.774,15.811,-.131,-.09,0x455767);
 for(let i=0;i<=7;i++){
  const x=.106+i*(L-.212)/7;
  bar(x-.085,x+.085,12.77,15.812,-.159,.063,ironShade(i))
 }
 function ironShade(i){return i===0||i===7?dark:light}
 // The dark ventilated return belongs to the rear red roof rather
 // than the middle of the open court. Its footprint has no game room.
 const rear=[[189.43,278.966],[209.13,278.07],[210.59,292.204],[190.18,293.062]];
 slab('vent return','body',rear,17.429,20.864,red,0xb66e59);
 trim(rear,20.864,.171);
 const end=side(b,rear[3],rear[2]);
 end.box(0,end.L,9.738,17.919,-.307,.584,brick);
 for(let j=0;j<6;j++){
  const x=.177+j*end.L/6;
  end.box(x,x+2.886,10.071,18.418,.591,.624,dark);
  for(let i=0;i<39;i++){
   const y=10.072+i*.211;
   end.bar(x,x+2.886,y,y+.096,.631,.734,0x754035)
  }
  end.box(x-.119,x+.113,9.804,20.873,.593,.89,red)
 }
 // Pair dark vertical glazed reveals at the south-west return, behind
 // the red end frame. Keep the existing solid corner trace unchanged.
 const corner=side(b,r[5],lerp(r[0],r[5],(328.06-r[0][1])/(r[5][1]-r[0][1])));
 corner.box(0,corner.L,-.57,.421,-.084,.189,stone);
 corner.pane(0,corner.L,.421,18.626,.077,.12,0x344851);
 for(let i=1;i<18;i++){
  const x=corner.L*i/18;
  corner.bar(x-.052,x+.052,1.332,18.631,.121,.206,steel)
 }
 for(let i=1;i<5;i++)
  corner.bar(.061,corner.L-.044,4.025*i-.142,4.025*i+.038,.21,.254,brick);
 root.userData.infoWings45=true;
 root.userData.study45={outline,low,fore,high,rear,upperRoof:high-.493,courtRoof:4.004,eastRoof:12.144}
}
