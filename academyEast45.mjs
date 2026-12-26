// East teaching pair. DJI_0284 at 0, 2.5 and 6 seconds, 教学实训楼_006.
// Preserve each game footprint, level schedule and ground doorway. The red
// landmark towers, their short links and the west-facing G block are separate.
const ivory=0xf1f0ea,porcelain=0xf8f6ef,ash=0xe1dfda,parapet=0xd8d6d0,
 sill=0xb9b7ae,steel=0x56636a,rail=0x3c464d,ink=0x26363c,
 brick=0xae4e38,clay=0x994331,earth=0x864332,oxide=0x993e2e,
 roofRed=0x93504b,roofTile=0x9c5550,roofGrey=0x96958e;
const tints=[0x566f7c,0x617883,0x435660,0x49646f,0x536670,0x415867];
const bridgeA=[322.357257529,234.466013486],bridgeB=[308.038500648,265.312379259];
const span=Math.hypot(bridgeB[0]-bridgeA[0],bridgeB[1]-bridgeA[1]),
 ca=(bridgeB[0]-bridgeA[0])/span,sa=(bridgeB[1]-bridgeA[1])/span;
const tangent=(x,z)=>(x*ca+z*sa)/(-x*sa+z*ca);
const leanA=tangent(-62.5,-22.30),leanB=tangent(-44.64,-15.6);
const deckHalf=1.46,drop=2.456;
function limits(v){return [leanA*v,span+leanB*v]}
function bridgeHeight(u,v){
 // Interpolate the exact deck diagonal, including the asymmetric abutment cuts.
 const t=(v+deckHalf)/(2*deckHalf),[a,b]=limits(-deckHalf),[A,B]=limits(deckHalf);
 return 4.5-drop*(u>a+t*(B-a)?(u-a-t*(B-b))/(b-a):(u-a-t*(A-a))/(B-A))
}
function bridgePoint(S,[x,z],R){
 if(x<305||x>325||z<232||z>268||!S.grade22?.at)return null;
 const X=x-bridgeA[0],Z=z-bridgeA[1],u=ca*X+sa*Z,v=ca*Z-sa*X;
 if(Math.abs(v)>deckHalf+R)return null;
 const [a,b]=limits(v);
 if(u<a-R||u>b+R)return null;
 return {y:S.grade22.pads.A09+bridgeHeight(u,v)-S.grade22.at(x,z),v:Math.abs(v),u,a,b}
}
export function academyBridgeLevel45(S,p,y){
 const a=bridgePoint(S,p,0);
 return a&&y>=a.y-.224?a.y:0
}
export function academyBridgeBlocked45(S,p,y,height=1.72,R=.3){
 const a=bridgePoint(S,p,R);if(!a)return false;
 const feet=y-a.y;
 if(feet+height<=-.547||feet>=1.124)return false;
 return feet<-.028||a.v>deckHalf-.147-R
}
export function buildAcademyEast45(T,h,q){
 const a9=h.id==='A09',group=new T.Group(),[ox,oz]=h.c;
 group.name=h.id+' / east teaching wing';group.position.set(ox,0,oz);
 const K=h.ring.map(([x,z])=>[x-ox,z-oz]),H=q.H,Y=[0];
 for(const val of q.levels)Y.push(Y.at(-1)+val);
 const colors=new Map(),batches={body:{p:[],rgb:[]},metal:{p:[],rgb:[]},glass:{p:[],rgb:[]}};
 function tri(kind,c,a,b,d){
  const out=batches[kind];
  if(!colors.has(c))colors.set(c,new T.Color(c).toArray());
  const col=colors.get(c);
  out.p.push(...a,...b,...d);out.rgb.push(...col,...col,...col)
 }
 function quad(k,c,a,b,d,e){tri(k,c,a,b,d);tri(k,c,a,d,e)}
 function prism(c,k,low,high){
  quad(k,c,...low);quad(k,c,...[...high].reverse());
  for(let i=0;i<4;i++){
   const j=(i+1)%4;
   quad(k,c,low[i],high[i],high[j],low[j])
  }
 }
 function side(a,b){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L;
  const place=(u,y,d)=>[a[0]+u*c+d*s,y,a[1]+u*s-d*c];
  function bar(l,r,y,t,d,D,col,k='body'){
   if(r-l<.003||t-y<.003||D-d<.003)throw Error(h.id+' invalid section '+[l,r,y,t,d,D]);
   const ring=v=>[place(l,v,d),place(r,v,d),place(r,v,D),place(l,v,D)];
   prism(col,k,ring(y),ring(t))
  }
  return {L,c,s,bar,place}
 }
 const E=K.map((a,i)=>side(a,K[(i+1)%K.length]));
 function rim(){
  const rings=T.ShapeUtils.triangulateShape(K.map(p=>new T.Vector2(...p)),[]);
  const top=i=>[K[i][0],H,K[i][1]],bottom=i=>[K[i][0],H-.184,K[i][1]];
  for(const [a,b,c]of rings){
   tri('body',roofRed,top(c),top(b),top(a));tri('body',ash,bottom(a),bottom(b),bottom(c))
  }
  for(const [i,{L,bar}]of E.entries()){
   const j=(i+1)%K.length;
   quad('body',ash,bottom(i),top(i),top(j),bottom(j));
   bar(0,L,H-.21,H+.24,-.165,.037,ivory);
   bar(0,L,H+.24,H+.295,-.18,.052,parapet,'metal')
  }
 }
 const metal='metal',glass='glass';
 const tint=(k,j)=>tints[(7*k+j*3+Math.floor(j/3))%6];
 // Slim dark glazing bars stand proud of the recessed panes. Recesses are
 // real depth, without an opaque face over the windows on the playable floors.
 function curtain(edge,l,r,y,t,count,d=-.032,white=false){
  const {bar}=edge,a=(r-l)/count;
  for(let j=0;j<count;j++){
   const u=l+a*j;
   bar(u,u+a,y,t,d-.042,d,tint(j,count),glass)
  }
  for(let j=0;j<=count;j++){
   const u=l+.051+(r-l-.102)*j/count;
   bar(u-.05,u+.05,y,t,d,d+.079,white?ash:steel,metal)
  }
  for(const z of [y+.074,t-.071,y+(t-y)*.68])bar(l,r,z-.034,z+.034,d+.002,d+.055,white?parapet:rail,metal)
 }
 function run(edge,l,r,j,n,style='slit'){
  const {bar}=edge,y=Y[j],t=Y[j+1],start=j?y:-.49,end=t;
  if(r-l<2.03){bar(l,r,start,end,-.119,.064,ivory);return}
  const inner=style==='court',broad=style==='wide',red=style==='red',ground=!j;
  const step=(r-l)/n,open=step*(inner?.49:broad?.784:red?.576:.632);
  const low=y+(ground?1.066:inner?.83:.608),high=t-(inner?.60:.534);
  const frame=red?brick:ivory;
  bar(l,r,start,low,-.139,.064,ground&&red?clay:frame);
  bar(l,r,high,end,-.139,.058,frame);
  bar(l,r,low-.068,low,-.02,.152,ground?sill:parapet,metal);
  for(let i=0;i<=n;i++){
   const u=l+i*step,d=(step-open)*.5;
   bar(Math.max(l,u-d),Math.min(r,u+d),low,high,-.14,.068,frame);
   if(i===n)continue;
   const a=u+d,b=a+open;
   bar(a,b,low,high,-.092,-.049,tint(j,i),glass);
   if(!inner&&!red&&j!==Y.length-2)bar(a,b,low+.005,low+.433,-.043,.018,i%2?brick:0xb6533d);
   if(broad||inner)bar((a+b)*.5-.029,(a+b)*.5+.029,low,high,-.044,.033,steel,metal);
   bar(a,b,high-.584,high-.525,-.046,.006,rail,metal)
  }
  if(!ground)bar(l,r,y+.016,y+.073,.064,.119,red?earth:ash,metal)
 }
 // Frame the actual entrance on the north wall. Neither a vertical strip
 // nor a low window sill crosses the existing physical door opening.
 function entry(edge){
  const {bar,L}=edge,d=h.door,p=d.p;
  const u=Math.hypot(p[0]-h.ring[0][0],p[1]-h.ring[0][1]);
  const a=u-d.w/2-.165,b=u+d.w/2+.165;
  const pitch=a9?2.6:2.38;
  run(edge,0,a-.43,0,Math.round((a-.43)/pitch),a9?'slit':'red');
  run(edge,b+.43,L,0,Math.round((L-b-.43)/pitch),a9?'slit':'red');
  for(const x of [a-.43,b])bar(x,x+.43,-.496,4.50,-.158,.196,a9?brick:ash);
  bar(a,b,2.81,4.5,-.135,.171,a9?brick:ash);
  bar(a-.51,b+.51,3.12,3.31,.171,1.06,a9?clay:porcelain);
  bar(a,b,2.733,2.81,-.154,.167,steel,metal);
  bar(a,b,3.34,4.116,.171,.212,steel,metal)
 }
 function west(edge,n,flip=false){
  const {bar,L}=edge;
  const offset=flip?4.82:1.17,a=offset,b=flip?L-1.08:L-4.82,m=(a+b)/2;
  // The two upper light strips turn down into the glazed vertical bay.
  for(let j=0;j<Y.length-1;j++){
   const y=Y[j],t=Y[j+1];
   if(j<3){
    run(edge,0,L,j,n);
    if(j){
     bar(.005,L-.005,t-.224,t+.044,.055,.731,ivory);
     for(let k=0;k<=n;k++){
      const u=.079+(L-.158)*k/n;
      bar(u-.062,u+.062,y+.018,t-.224,.054,.682,porcelain)
     }
    }
   }else{
    bar(0,a,y,t,-.112,.063,ivory);bar(b,L,y,t,-.112,.063,ivory);
    bar(a,b,t-.394,t,-.112,.063,ivory);
    curtain(edge,a,m-.159,y,t-.394,4);
    curtain(edge,m+.159,b,y,t-.394,4);
    bar(m-.159,m+.159,y,t-.394,-.112,.099,porcelain)
   }
  }
  const y=Y[3];
  bar(.12,L-.12,y+.045,y+.92,.552,.596,0x91a4ac,glass);
  bar(.12,L-.12,y+.92,y+.976,.541,.621,steel,metal);
  for(let i=0;i<=n;i++){
   const u=.16+(L-.32)*i/n;bar(u-.024,u+.024,y+.045,y+.92,.551,.611,steel,metal)
  }
 }
 function portico(){
  // Four vertical white ribs in the west-side opening of the U. Bearings are
  // carried by the horizontal returns, keeping the walkway underneath open.
  const {bar}=side(K[4],K[7]);
  const y=Y[1],t=Y[3],l=-6.10,r=14.55;
  bar(l,r,y-.414,y,.649,5.32,ash);
  bar(l,r,t-.452,t+.012,.186,5.33,roofGrey);
  bar(l,r,t-.724,t+.176,5.316,5.50,porcelain);
  bar(l,r,t+.008,t+.171,.164,.319,parapet,metal);
  for(const [a,b]of [[l,-2.52],[9.52,r]]){
   bar(a,b,y,t-.44,5.044,5.476,ivory);
   bar(a,a+.203,t,t+.176,.183,5.32,parapet)
  }
  for(let k=0;k<4;k++){
   const u=-.096+k*2.39;
   bar(u-.193,u+.193,y,t-.461,4.42,5.455,porcelain)
  }
  bar(l,l+.413,y,t-.451,.289,5.044,ivory);
  bar(r-.43,r,y,t-.451,.288,5.044,ivory);
  bar(r-1.91,r-.43,y+.105,y+1.044,.48,.522,0x8aa2ad,glass);
  // Cantilevered canopy turns onto the low western gallery.
  bar(-3.86,14.54,t-.294,t+.012,-1.202,.185,roofGrey);
  bar(-3.82,6.17,y-.351,y,-1.228,.65,ash);
  // Recess the deck edge at the planted gap, then meet the north wing.
  bar(r,25.19,y-.344,y,-1.042,.916,ash);
  bar(r,25.07,y+.002,y+1.052,.854,.907,0x8199a4,glass);
  bar(r,25.07,y+1.052,y+1.109,.845,.917,steel,metal);
  bar(r,25.07,y+.002,y+1.052,-1.034,-.985,0x8199a4,glass);
  bar(r,25.07,y+1.052,y+1.109,-1.042,-.972,steel,metal);
  for(let j=0;j<8;j++){
   const u=r+.061+j*1.474;
   for(const d of [-1.034,.855])bar(u,u+.036,y,y+1.052,d,d+.071,steel,metal)
  }
  bar(14.34,14.54,t-.46,t+.14,-1.203,.186,parapet);
  bar(1.41,14.13,y+.04,y+.947,.68,.728,0x7f9aa3,glass);
  bar(1.38,14.16,y+.947,y+.986,.66,.746,steel,metal)
 }
 function cross(){
  // The span terminates on the two nonparallel wall planes. Its deck
  // interpolates between real level-one heights at each end. No fake exit.
  function bar(l,r,v,w,y,t,c,k='body'){
   const point=(u,x,h)=>{
    const [a,b]=limits(x),s=u===0?a:u===span?b:u;
    return [bridgeA[0]+ca*s-sa*x-ox,bridgeHeight(s,x)+h,bridgeA[1]+sa*s+ca*x-oz]
   };
   const ring=h=>[point(l,v,h),point(r,v,h),point(r,w,h),point(l,w,h)];
   prism(c,k,ring(y),ring(t))
  }
  bar(0,span,-deckHalf,deckHalf,-.547,-.072,ivory);
  bar(0,span,-deckHalf,deckHalf,-.072,0,sill);
  for(const d of [-1,1]){
   const v=d*1.39;
   bar(0,span,v-.069,v+.069,0,.125,ash);
   bar(0,span,v-.021,v+.021,.125,1.06,0x8ea5ac,glass);
   bar(0,span,v-.044,v+.044,1.06,1.124,steel,metal);
   for(let i=1;i<22;i++){
    const u=span*i/22;
    bar(u-.022,u+.022,v-.033,v+.033,.125,1.06,steel,metal)
   }
  }
 }
 function equipment(e,u,d,n=1){
  const {bar}=e;
  for(let i=0;i<n;i++){
   const a=u+i*1.177;
   bar(a,a+.964,H,H+.174,d,d+.886,sill);
   bar(a+.036,a+.932,H+.174,H+1.131,d+.018,d+.869,parapet);
   bar(a+.125,a+.853,H+.296,H+.993,d+.866,d+.89,steel,metal);
   for(let j=0;j<4;j++)bar(a+.132,a+.851,H+.383+j*.151,H+.42+j*.151,d+.89,d+.928,ash,metal)
  }
 }
 function manufacturing(){
  for(const [i,e]of E.entries()){
   if(i===3||i===7){west(e,i===7?11:10,i===3);continue}
   if(i===0)entry(e);
   const inner=i>3,n=inner?[0,0,0,0,13,7,14][i]:Math.round(e.L/2.47);
   for(let j=i?0:1;j<Y.length-1;j++){
    const y=Y[j],t=Y[j+1],{L,bar}=e;
    if(i===2&&j===1){
     // Short blind bearing over the low link. Keep glazing beyond the seam.
     const end=L-7.1;
     run(e,0,end-1.85,j,Math.round((end-1.85)/2.53));
     bar(end-1.85,end+1.85,y,t,-.135,.085,ivory);
     curtain(e,end-1.54,end+1.54,y+.27,t-.49,4,.093);
     run(e,end+1.85,L,j,2)
    }else run(e,0,L,j,n,inner?'court':j===0?'wide':'slit')
   }
  }
  portico();cross();
  for(const i of [0,2]){
   const {bar,L}=E[i];
   for(let j=1;j<4;j++){
    const u=(L-3)*j/4;
    bar(u,u+.131,H,H+.043,-15.28,-.20,roofTile)
   }
   bar(.376,L-.376,H,H+.038,-9.16,-9.05,roofTile)
  }
  equipment(E[0],35.92,-9.03,2);equipment(E[0],13.24,-16.72);
  equipment(E[2],18.64,-7.3,2);equipment(E[2],59.66,-6.56);
  const {bar}=E[1];
  bar(28.5,37.53,H,H+.491,-4.02,-.51,parapet);
  bar(28.7,37.31,H+.491,H+.551,-3.77,-.71,roofGrey)
 }
 // A10 turns around the south edge of the clock court. The deep red
 // grille stands outside a continuous glazed wall, well above the street.
 function school(){
  const facade=E[6],{bar,L}=facade;
  entry(E[0]);
  for(let i=0;i<5;i++){
   const e=E[i],n=Math.round(e.L/(i===4?2.30:2.18));
   for(let j=i?0:1;j<Y.length-1;j++){
    if(i===4&&j<3){
     const a=6.43,b=e.L-6.34,y=Y[j],t=Y[j+1];
     e.bar(0,a,j?y:-.44,t,-.151,.103,ivory);
     e.bar(b,e.L,j?y:-.44,t,-.151,.103,ivory);
     e.bar(a,b,j?y:-.44,y+.313,-.15,.097,steel);
     curtain(e,a,b,y+.313,t,9)
    }else if(i===0&&j===1){
     e.bar(0,8.26,Y[j],Y[j+1],-.13,.067,ash);
     curtain(e,4.65,7.55,Y[j]+.201,Y[j+1]-.511,4,.082);
     run(e,8.26,e.L,j,n-4)
    }else run(e,0,e.L,j,n,j?j===3?'slit':'wide':'red')
   }
  }
  for(let j=0;j<4;j++){
   const y=Y[j],t=Y[j+1],e=E[5],b=e.bar,w=e.L;
   if(j===0){
    run(e,0,w,j,18,'red');
    run(facade,10.63,L,j,20,'red');
    bar(0,10.63,-.504,.179,-.132,.144,sill);
    curtain(facade,0,10.63,.179,4.484,7);
    bar(0,10.63,4.484,4.50,-.144,.147,steel,metal);
    for(let k=0;k<=7;k++){
     const u=.106+k*1.486;
     bar(u-.081,u+.081,.18,4.489,.045,.211,ash,metal)
    }
    continue
   }
   // Three horizontal ribbons on the long courtyard edge. The end
   // elevation is broken into short groups with deep white returns.
   if(j===3){
    for(const f of [e,facade]){
     const num=f===e?5:6,d=f.L/num;
     for(let k=0;k<num;k++)run(f,k*d,(k+1)*d,j,4,'slit')
    }
   }else{
    b(0,1.56,y,t,-.142,.13,ivory);
    b(1.56,w,y,y+.326,-.133,.171,parapet);
    b(1.56,w,t-.37,t,-.16,.21,ivory);
    curtain(e,1.56,w,y+.326,t-.37,23,-.032,true);
    bar(0,L,y,y+.352,-.124,.166,porcelain);
    bar(0,L,t-.328,t,-.122,.162,porcelain);
    curtain(facade,0,L,y+.352,t-.328,33,-.032,true);
    for(const m of [e,facade]){
     const n=m===e?23:33,l=m===e?1.56:0;
     for(let k=0;k<=n;k++){
      const u=l+.132+(m.L-l-.264)*k/n;
      m.bar(u-.111,u+.111,y+.312,t-.287,.028,.536,porcelain)
     }
     m.bar(l,m.L,t-.368,t+.062,.156,.623,ivory)
    }
   }
  }
  const edge=E[5],b=edge.bar;
  for(const u of [1.72,3.23,4.74,6.25,7.76]){
   b(u-.128,u+.128,4.57,11.84,.48,1.627,earth);
   b(u-.111,u+.111,11.84,12.03,.48,1.627,oxide)
  }
  b(1.591,7.888,4.34,4.674,.438,1.658,earth);
  b(1.591,7.888,12.03,12.251,.46,1.66,clay);
  for(let j=0;j<13;j++)b(1.73,7.77,4.827+j*.535,4.904+j*.535,1.298,1.368,clay,metal);
  for(let j=0;j<10;j++){
   const u=1.86+j*.612;
   b(u,u+.084,4.675,11.998,1.169,1.23,rail,metal)
  }
  // Upper corner gallery inset above the north-wing brick base.
  for(let k=0;k<=7;k++){
   const u=.106+k*1.486;
   bar(u-.074,u+.074,4.55,11.64,.512,1.175,porcelain,metal)
  }
  bar(L-18.82,L-.12,4.04,4.514,.014,.894,ivory);
  bar(L-18.82,L-.12,11.422,11.704,.047,.893,porcelain);
  for(const u of [L-18.82,L-.32])bar(u,u+.199,4.51,11.43,.058,.891,ash);
  bar(L-18.80,L-.17,11.705,12.59,.84,.883,0x758993,glass);
  bar(L-18.815,L-.16,12.59,12.644,.817,.906,steel,metal);
  bar(.93,10.46,4.303,4.562,.16,1.25,parapet);
  bar(.93,10.46,11.408,11.676,.171,1.254,ivory);
  // South skylight, segmented membrane and paired service strips.
  b(6.51,25.91,H,H+.397,-16.7,-13.24,sill);
  b(6.57,25.83,H+.397,H+.478,-16.64,-13.297,0x5f777c,metal);
  for(let i=0;i<=12;i++)b(6.562+i*1.599,6.63+i*1.599,H+.478,H+.527,-16.648,-13.29,steel,metal);
  for(const d of [-16.65,-14.956,-13.309])b(6.531,25.89,H+.486,H+.537,d,d+.046,steel,metal);
  equipment(E[5],30.05,-9.63,6);
  equipment(E[6],28,-8.39,2);equipment(E[6],44.04,-15.14);
  // Raised east roof room with glass ribs and four small shed forms.
  const f=E[0],p=f.bar,l=30.14,z=45.34;
  for(const d of [-14.64,-2.08]){
   p(l,z,H,H+3.20,d,d+.092,0x647980,metal);
   p(l,z,H+3.20,H+3.44,d-.044,d+.146,porcelain);
   for(let i=0;i<17;i++){
    const u=l+.093+(z-l-.186)*i/16;
    p(u-.061,u+.061,H,H+3.27,d+.089,d+.233,ash)
   }
  }
  for(const u of [l,z-.264])p(u,u+.264,H,H+3.44,-14.62,-2.02,ivory);
  for(let i=0;i<4;i++){
   const u=l+1.07+i*3.48;
   const ring=(a,c)=>[[u,-11.79],[u+2.13,-11.79],[u+2.13,-6.18],[u,-6.18]].map(([x,d],k)=>f.place(x,k<2?a:c,d));
   prism(ash,'body',ring(H,H),ring(H+2.57,H+.69));
   prism(roofRed,'body',ring(H+2.57,H+.69),ring(H+2.66,H+.78))
  }
 }
 rim();if(a9)manufacturing();else school();
 for(const [kind,{p,rgb}]of Object.entries(batches)){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox();
  const clear=kind==='glass';
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:clear?.23:kind==='metal'?.59:.847,metalness:clear?.10:kind==='metal'?.16:.035});
  if(clear){mat.userData.v9ClearGlass=true;mat.transparent=true;mat.opacity=.54;mat.depthWrite=false}
  const mesh=new T.Mesh(geo,mat);mesh.name=h.id+' / '+kind;
  mesh.userData.closedVolume25=true;mesh.castShadow=!clear;mesh.receiveShadow=true;group.add(mesh)
 }
 group.userData={id:h.id,academyEast45:true,preclosed25:true,nativeEntry25:true,
  solidSchedule25:group.children.map(m=>({k:m.material.userData.v9ClearGlass?'glass':'body',count:m.geometry.attributes.position.count/3})),
  study45:{id:h.id,estimated:true,occupiedLevels:q.levels.length}};
 return group
}
