// Curved academic forecourt and recessed dining arcade. The centre of the game door
// is fixed. The same piecewise curve drives the floor, steps and physical queries.
import {hallSteps45} from './hallSteps45.mjs';
export function entry27(h){
 const hall=h.id==='L02',dining=h.id==='N13';
 if(!hall&&!dining)return null;
 const {p,n}=h.door,N=Math.hypot(...n),u=n[0]/N,v=n[1]/N;
 const P=(x,z)=>[p[0]+v*x+u*z,p[1]-u*x+v*z];
 const L=([x,z])=>[(x-p[0])*v-(z-p[1])*u,(x-p[0])*u+(z-p[1])*v];
 const height=hall?.436:.348,pitch=hall?.352:.362,landing=hall?1.26:1.36;
 const start=1.78,full=hall?14.1:11.45;
 const t=hall?[1.78,3.01,4.24,5.47,6.7,7.93,9.16,10.39,11.62,12.85,14.1,15.35,16.6,17.85,19.1,20.35,21.6]:[1.78,3.17,4.56,5.95,7.34,8.73,10.1,11.45,12.84,14.23,15.62];
 const ticks=[...t.map(x=>-x).reverse(),...t],nodes=ticks.map(x=>[x,hall?(x*x-start*start)*(x<0?.0229:.0143):0]);
 function arc(x){
  if(x<=nodes[0][0])return nodes[0][1];
  for(let j=1;j<nodes.length;j++)if(x<=nodes[j][0]){
   const [a,b]=nodes[j-1],[c,d]=nodes[j];return b+(d-b)*(x-a)/(c-a)
  }
  return nodes.at(-1)[1]
 }
 const span=ticks.filter(x=>Math.abs(x)<=full+.001);
 const outer=(x,t)=>P(x,arc(x)+t),outerRun=landing+3*pitch;
 const toe=1.35,stop=5.02;
 const a={id:h.id,p,n,P,L,height,pitch,landing,start,full,ticks,span,arc,outer,outerRun,toe,stop,hall,dining};
 if(hall)a.returns45=hallSteps45(a);
 return a
}
export function step27(S){
 const decks=S.layout.filter(h=>h.id==='L02'||h.id==='N13').map(h=>entry27(h));
 function around(p){
  for(const a of decks){
   if(Math.abs(p[0]-a.p[0])>31||Math.abs(p[1]-a.p[1])>31)continue;
   let [x,z]=a.L(p);if(Math.abs(x)>a.ticks.at(-1)+.5)continue;
   return {a,x,z,v:z-a.arc(x)}
  }return null
 }
 function surface(p){
  const m=around(p);if(!m)return 0;
  const {a,x,z,v}=m,dx=Math.abs(x);
  if(a.hall&&dx>a.full){
   const rise=a.returns45.level(x,z);if(!rise)return 0;
   return Math.max(0,(S.grade22?.pads?.[a.id]||0)+rise-(S.grade22?.at(...p)||0))
  }
  if(dx>a.full+.00001||v< -a.outerRun-.00001)return 0;
  let y=a.height;
  if(v< -a.landing)y-=Math.ceil((-a.landing-v)/a.pitch-.000002)*a.height/4;
  if(v>.32){
   if(dx>a.start||z>a.stop)return 0;
   if(z>a.toe)y+=(.037-a.height)*(z-a.toe)/(a.stop-a.toe);
  }
  const here=S.grade22?.at(...p)||0;
  return Math.max(0,(S.grade22?.pads?.[a.id]||0)+y-here)
 }
 function blocks(p,y,H,R){
  if(y>3.8)return false;let m=around(p);if(!m)return false;
  const{x,z,a,v}=m;if(Math.abs(x)<a.start-R)return false;
  if(a.hall&&a.returns45.planter(x,z,y,R))return true;
  const depth=a.hall&&Math.abs(x)>7.31&&v<0?.418:.132;
  if(Math.abs(v)<R+depth&&Math.abs(x)<a.ticks.at(-1)+.04)return true;
  return false
 }
 // The old straight footprint crosses the curved stairs. Outside the
 // glazing keep the real facade collision and omit only that straight edge.
 function outsideHall(p){
  const m=around(p);if(!m?.a.hall||m.v>=0||m.v< -2.94)return false;
  const dx=Math.abs(m.x);return dx>=m.a.start&&dx<=m.a.ticks.at(-1)-.03
 }
 return {decks,surface,blocks,outsideHall}
}
export function lobby27(h,art){
 const a=entry27(h),{P,L,height:H,pitch,landing,start,full,ticks,span,arc,outer,toe,stop,hall}=a;
 const {slab,beam}=art;
 const steel=hall?0x697477:0x414449,gray=0xa4a6a1,white=0xdfdfd8,stone=0xb8b6b0,ink=0x353f41;
 const cell=(x,X,z,Z)=>[outer(x,z),outer(X,z),outer(X,Z),outer(x,Z)];
 const bar=(tag,k,x,X,z,Z,y,Y,c,top=c,b=c)=>slab(tag,k,cell(x,X,z,Z),y,Y,c,top,b);
 const row=(series,f)=>series.slice(1).forEach((x,i)=>f(series[i],x,(series[i]+x)/2,i));
 const transom=H+2.675,soff=hall?5.59:4.41;
 const glassTint=hall?0x536c75:0x45555b;
 // Independent closed treads, no step polygon continues through the central opening.
 function continuous(name,ts,out,into,y,Y,c,top=c,under=c,k='body'){
  let chain=[...ts.map(x=>outer(x,out)),...ts.slice().reverse().map(x=>outer(x,into))];
  if(!hall)chain=cell(ts[0],ts.at(-1),out,into);
  slab(name,k,chain,y,Y,c,top,under)
 }
 for(let j=0;j<4;j++){
  let y=H*(1-j/4),far=-landing-pitch*j,near=j?far+pitch:.322;
  continuous('entryTread',span,far,near,-.287+j*.037,y-.031,0x8a8b85,stone);
  continuous('treadPaver',span,far+(hall?.032:.030),near,y-.027,y,0xaaa9a4,j%2?0xb4b3ac:0xbab8b1);
  continuous('treadNosing',span,far,far+.031,y-.029,y+.001,0x9a9a98,0xcbc9c2);
 }
 const t=(p)=>L(p)[1];
 bar('dryLanding','body',-start,start,.322,toe,-.035,H,0x969998,stone);
 slab('innerTransition','body',cell(-start,start,toe,stop),-.016,p=>H+(.037-H)*(t(p)-toe)/(stop-toe),0x818579,0xbebdb6);
 row(ticks,(x,X,m,j)=>{
  const fl=Math.abs(m)<full,base=fl?H:.015,center=Math.abs(m)<1.76,door=Math.abs(m)<7.31;
  const top=soff-.051,z=0;
  if(!center){
   bar('vestibuleGlass','glass',x+.056,X-.056,z-.026,z+.026,base+.134,transom-.057,glassTint);
   bar('bottomRail','metal',x+.039,X-.039,z-.049,z+.054,base+.027,base+.13,ink);
   if(door){
    for(let side of [-1,1]){let q=(side<0?x+.101:X-.101);bar('leafReturn','metal',q-.032,q+.032,-.067,.052,base+.14,transom-.065,steel)}
    let q=x+.224;
    bar('pull','metal',q-.017,q+.017,-.163,-.129,base+.741,base+1.59,gray);
    for(let y of [.82,1.51])bar('pullBrace','metal',q-.019,q+.019,-.128,-.033,base+y,base+y+.026,steel);
   }
  }
  bar('aboveDoor','glass',x+.052,X-.052,-.021,.029,transom+.073,top,glassTint);
  bar('aboveRail','metal',x+.031,X-.031,-.064,.082,transom-.045,transom+.063,ink);
  if(!center&&Math.abs(m)>7.55&&hall){
   bar('perimeterBlade','metal',x+.1,x+.278,-.408,-.13,base+.008,top-.01,gray,white)
  }
 });
 for(let x of ticks){
  let y0=Math.abs(x)<=full?H:.02;
  bar('portalMullion','metal',x-.043,x+.043,-.106,.094,y0+.006,soff-.028,steel)
 }
 const canopy=ticks.filter(x=>Math.abs(x)<(hall?9.18:14.25));
 const depth=hall?3.03:3.36;
 continuous('angledRainLip',canopy,-depth,.293,soff,soff+.236,0x9a9d99,0x818980,0x8d8e85);
 continuous('eaveBand',canopy,-depth-.044,-depth+.145,soff+.248,soff+.493,white);
 continuous('shadowJoint',canopy,-depth-.052,-depth+.125,soff+.502,soff+.567,0x464b4e);
 continuous('topLip',canopy,-depth-.041,-depth+.128,soff+.571,soff+.725,0xd1d3ce);
 row(canopy,(x,X,m,j)=>{
  let t=x+.108;
  bar('eaveRib','metal',t-.048,t+.048,-depth+.105,-.149,soff-.121,soff-.006,0x686b66);
  if(!(j%2))bar('downlight','metal',m-.145,m+.145,-depth*.55,-depth*.55+.146,soff-.046,soff-.011,0xe5deca);
 })
 if(hall){
  for(let x of [-.607,.607])bar('shortClerestoryFrame','metal',x-.042,x+.042,-.127,-.034,transom+.066,soff-.024,steel);
  for(let x of canopy)bar('upstand','metal',x-.031,x+.031,-depth+.134,-depth+.209,soff+.63,soff+1.68,steel);
  row(canopy,(x,X)=>bar('rainGlass','glass',x+.049,X-.049,-depth+.165,-depth+.192,soff+.68,soff+1.64,0x7da3ae));
  continuous('upstandCap',canopy,-depth+.107,-depth+.24,soff+1.686,soff+1.744,0x98a2a4)
 }
 return {...a,bar,row,continuous,soff}
}
