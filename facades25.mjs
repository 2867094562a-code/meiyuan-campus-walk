import {sections25} from './sections25.mjs';
// User DJI 0277 03.504 / 08.075, campus gate images 002 / 010 / 014 and Z18.
// Roof projections and openings are a local, revisable study, not a survey.
const clay=0xbb5338,red=0xc35338,skin=0xbf4c38,light=0xf2f1e8,stone=0xcccbc1,
      steel=0x354048,lip=0xa5a8a3,sill=0xb5b4ad,smoke=0x4e6571,shade=0x525655;
const between=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const cornerTrace25=[
 [[72.23,341.18],[75.08,341.55],[81.91,342.82],[81.22,335.79],[80.11,321.07],[70.55,321.41]],
 [[164.82,342.23],[166.13,345.8],[164.07,328.06]]
];
export const corners25=k=>k==='G03'||k==='G05';
export function cornerBody25(T,h){
 const west=h.id==='G03',pitch=west?3.93:4.025,main=west?17.33:17.97;
 const {slab,beam,finish,root}=sections25(T,h);
 const door=h.door,ring=h.ring,ind=door.edge;
 const frac=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
 // Seen from the street: u follows the facade to the right. g is positive towards pavement.
 function plane(a,b){
  const L=frac(a,b),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;
  const P=(i,g=0)=>[a[0]+u*i-v*g,a[1]+v*i+u*g];
  function panel(tag,k,l,r,y,z,inset,ex,tint,cap=tint,under=tint){
   if(r-l<.006||z-y<.006)return;
   slab(tag,k,[P(l,inset),P(r,inset),P(r,ex),P(l,ex)],y,z,tint,cap,under)
  }
  const sheet=(...p)=>panel('masonry','body',...p),bar=(...p)=>panel('detail','metal',...p),pane=(l,r,y,z,off=-.015,tint=smoke)=>panel('window','glass',l,r,y,z,off-.027,off,tint);
  return {L,P,sheet,bar,pane,panel}
 }
 // Reset rhythm only on real building joints, not on each floor. Dark mullions are
 // offset back from white ceramic surrounds. Door clearances follow game pivots.
 function arcade(a,b,{front=false,style='ivory',interval=4.95,levels=4,cornice=main}={}){
  const {L,P,sheet,bar,pane}=plane(a,b),white=style==='ivory',c=white?light:clay;
  const j=front?frac(a,door.p):0,open=door.w/2+.197;
  const rows=front?[[.13,j-open],[j+open,L-.13]]:[[.13,L-.13]];
  const frontBand=front?(west?.61:1.38):.18,head=levels*pitch;
  sheet(.02,L-.02,head,cornice-.136,-.216,.188,front&&!west?light:clay);
  bar(.0,L,cornice-.135,cornice,-.33,.216,lip);
  if(front){
   sheet(j-open,j+open,2.77,pitch-.19,-.3,.11,light);
   bar(j-open-.13,j+open+.13,2.88,3.018,.13,.876,lip);
   for(const s of [-1,1]){
    const u=j+s*(open+.126);
    sheet(u-.138,u+.138,.024,3.06,-.075,.481,light)
   }
  }
  for(let f=0;f<levels;f++){
   const lo=f*pitch,hi=(f+1)*pitch,base=lo+(front?(f?(west?.75:.85):.85):(f?.53:.74));
   const upper=hi-(front?.614:.43);
   const runs=f||!front?[[.05,L-.05]]:rows;
   for(const [p,q]of runs){
    const a=p+(front&&!f?.18:.0),b=q-(front&&!f?.18:.0),width=b-a;
    const n=Math.max(1,Math.round(width/interval)),span=width/n;
    sheet(p,q,lo+.014,base,-.241,.102,white?0xd7d8d0:0xa84a38);
    sheet(p,q,upper,hi-.02,-.241,.103,c);
    bar(p,q,base,base+.049,-.112,.206,lip);
    for(let i=0;i<n;i++){
     const l=a+i*span,r=l+span,L0=l+.12,R0=r-.12;
     const tone=[0x596e78,0x465c68,0x3c545e,0x4c646e,0x485c64][(i*13+7*f+Math.floor(width))%5];
     pane(L0,R0,base+.05,upper,-.022,tone);
     for(let m=1;m<3;m++){
      const x=l+span*m/3;bar(x-.026,x+.026,base+.051,upper,-.015,.063,steel)
     }
     bar(L0,R0,upper-.643,upper-.583,.064,.102,steel);
     sheet(l-.104,l+.116,base+.043,upper,-.22,.118,c);
     if(i===n-1)sheet(r-.116,r+.104,base+.043,upper,-.22,.118,c);
     if(!white){
      bar(L0,R0,upper-.083,upper,.115,.211,0x6a4338)
     }
    }
   }
   if(white||front){
    const y=hi-.226;
    sheet(.041,L-.041,y-(front?(west?.18:.302):0),hi-.017,.139,frontBand+.186,white?light:stone,lip,0x8f928e);
    if(front&&west)bar(.04,L-.04,y-.084,y-.002,.169,frontBand+.104,steel)
   }
  }
  if(front||white){
   for(const [p,q] of rows){
    const n=Math.max(1,Math.round((q-p)/interval));
    for(let i=0;i<=n;i++){
     const x=p+.161+(q-p-.322)*i/n;
     const half=front?(west?.183:.272):.13;
     sheet(x-half,x+half,.021,head-.041,frontBand+.193,frontBand+.493,light);
     if(front&&west&&i<n){
      const xx=x+(q-p-.322)*.5/n;
      sheet(xx-.109,xx+.109,.042,head-.031,frontBand+.212,frontBand+.464,light)
     }
     if(front&&i<n){
      const x1=x+half+.022,x2=x+(q-p-.322)/n-half-.022;
      for(let f=1;f<levels;f++){
       const y=f*pitch+.073;
       bar(x1,x2,y+.85,y+.919,frontBand+.085,frontBand+.18,0x686d6c);
       bar(x1,x2,y+.128,y+.181,frontBand+.075,frontBand+.173,steel);
       if(!west){
        for(let k=1;k<5;k++){
         const z=x1+(x2-x1)*k/5;
         bar(z-.024,z+.024,y+.182,y+.849,frontBand+.089,frontBand+.142,steel)
        }
        for(let k=0;k<3;k++)bar(x1,x2,y+2.344+k*.138,y+2.401+k*.138,frontBand-.478,frontBand+.158,0xb1b3ad)
       }
      }
     }
     if(front&&west&&i>0&&i<n){
      bar(x-.021,x+.021,.045,head-.058,frontBand+.496,frontBand+.513,0xb5b9b5)
     }
    }
   }
  }
  for(const s of [.036,L-.036])sheet(s-.115,s+.115,.019,cornice-.141,-.278,.143,c);
 }
 // A recessed glass cut, not merely a painted blue stripe.
 function lantern(a,b,H,n=6,edge=.33,white=false){
  const {L,sheet,pane,bar}=plane(a,b);const c=white?light:clay;
  sheet(0,edge,.013,H,-.48,.045,c);
  sheet(L-edge,L,.013,H,-.48,.045,c);
  sheet(edge,L-edge,H-.59,H,-.547,.046,c,0xbd846e,west?0xeff0eb:shade);
  if(west){
   sheet(edge+.008,L-edge-.008,H-.68,H-.595,-1.867,.031,light,light,0xebebe4);
   sheet(edge+.001,edge+.086,H-3.05,H-.684,-1.92,-.008,light);
   sheet(L-edge-.086,L-edge-.002,H-3.05,H-.681,-1.93,-.008,light);
   sheet(edge+.09,L-edge-.09,H-3.027,H-.68,-1.9,-1.85,0xb9c0bf)
  }
  sheet(edge,L-edge,-.52,.27,-.5,.044,0x706c68);
  const step=(L-edge*2)/n;
  for(let i=0;i<n;i++){
   const x=edge+i*step;
   pane(x+.024,x+step-.024,.265,west?H-3.084:H-.596,-.361,i%3===1?0x344451:0x435461);
   if(west)pane(x+.024,x+step-.024,H-3.021,H-.686,-1.21,0x99a6a2);
   bar(x-.025,x+.025,.273,west?H-3.081:H-.595,-.371,-.238,steel);
  }
  for(const y of [pitch,2*pitch,3*pitch,4*pitch,4.87*pitch]){
   if(y+.22>H-(west?2.75:.5))continue;
   bar(edge,L-edge,y-.16,y+.126,-.23,-.072,steel);
   sheet(edge,L-edge,y-.18,y+.091,-1.066,-.412,sill);
   if(west)bar(edge,L-edge,y+.132,y+.217,-.271,.045,0xb2b8b4)
  }
 }
 function ribs(a,b,H,n,cream=false,porcelain=false){
  const {L,pane,bar,sheet}=plane(a,b),accent=cream?light:clay;
  sheet(.0,L,-.44,.46,-.38,.06,0x78736b);
  sheet(.0,L,H-.59,H,-.46,.12,accent);
  pane(.24,L-.24,.44,H-.581,-.174,0x3b4f57);
  for(const x of [.18,L-.18])sheet(x-.18,x+.18,.454,H-.58,-.351,.11,accent);
  const stride=porcelain?.151:.199;
  const span=(L-.74)/n;
  for(let i=0;i<n;i++){
   const x=.37+span*(i+.5);
   sheet(x-stride*span,x+stride*span,.692,H-.606,-.147,.215,porcelain?light:accent)
  }
  for(let i=1;i<=5;i++)if(pitch*i<H-.57)bar(.04,L-.04,pitch*i-.071,pitch*i+.016,.218,.258,steel);
 }
 function tier(a,b,H,tint,depth=.086){
  const {L,sheet,bar}=plane(a,b);
  sheet(.0,L,-.541,H,-.347,depth,tint);bar(.0,L,H,H+.093,-.353,depth+.041,lip)
 }
 const L=ring.length;
 const frontA=ring[(ind+1)%L],frontB=ring[ind],u=frac(frontA,frontB);
 const at=(s)=>between(frontA,frontB,s/u);

 const westH=22.13,eastH=22.52;

 const left=west?8.15:6.45, right=west?5.13:26.04;
 const end=at(u-right);
 arcade(at(left),end,{front:true,interval:west?5.52:7.93});
 if(west)ribs(frontA,at(left),main+.24,11,false,true);
 if(west)ribs(end,frontB,main+.154,7,false,true);
 else{
  const face=plane(end,frontB);
  face.sheet(.0,face.L,.035,1.26,-.22,.24,stone);
  for(let i=0;i<4;i++){
   const low=i?i*pitch+.66:1.265;
   face.pane(.06,face.L-.06,low,(i+1)*pitch-.401,-.122,0x41525d);
   for(let j=0;j<22;j++){
    const u=.18+j*(face.L-.36)/21;
    face.sheet(u-(j%7===0?.395:.174),u+(j%7===0?.395:.174),low+.006,(i+1)*pitch-.413,-.109,.428,light)
   }
   face.sheet(.01,face.L-.01,(i+1)*pitch-.396,(i+1)*pitch+.647,-.235,.451,light)
  }
  face.sheet(.02,face.L-.02,4*pitch+.652,main-.116,-.242,.237,stone);
  face.bar(.02,face.L-.02,main-.112,main,-.24,.277,lip)
 }
 // Locked plan, original room/index and stair elevations remain unchanged.
 for(let e=0;e<L;e++){
  if(e===ind)continue;
  if(!west&&(e===2||e===3)){
   const {L,sheet,pane,bar}=plane(ring[(e+1)%ring.length],ring[e]);
   sheet(.017,L-.013,0,12.668,-.17,.01,0x987467);
   for(let i=0;i<3;i++)pane(.2,L-.2,.43+i*pitch,3.6+i*pitch,.046,0x50606a);
   if(e===3)tier([236.15,308.82],ring[4],main-.81,clay);
   continue
  }
  const a=ring[(e+1)%L],b=ring[e];
  const southEnd=west&&e===1,studyEnd=!west&&e===5;
  if(southEnd){tier(a,b,main-.42,clay);continue}
  if(studyEnd){
   const U=frac(a,b);
   const start=between(a,b,.49);
   arcade(a,start,{style:'brick',interval:5.64,cornice:main-.38});
   ribs(start,[164.07,328.06],main+.06,15,true);
  }else arcade(a,b,{style:'brick',interval:5.83,cornice:main-.47});
 }
 // DJI 0266 00:00.250 and 0277 00:03.504 show the cut back of the
 // right-hand roof and the tall, dark central service volume. No floor labels.
 const roof=west?ring:[
  ring[0],ring[1],ring[2],[181.2,293.72],[182.35,311.06],[236.15,308.82],ring[4],at(6.52),[171.60,327.61],[164.97,327.73]
 ];
 slab('roof deck','body',roof,main-.753,main-.493,0x805246,0xaf7364,0x777879);
 for(let e=0;e<roof.length;e++){
  const a=roof[e],b=roof[(e+1)%roof.length],len=frac(a,b);
  beam('parapet coping','metal',between(a,b,.34/len),between(a,b,1-.34/len),main-.491,.462,.225,0xcabbb0,-.372);
 }
 if(!west){
  const court=[roof[2],roof[3],roof[4],roof[5],[235.32,290.05]];
  slab('recessed inset slab','body',court,12.416,12.643,0x524d4a,0x605e54);
  for(let i=0;i<3;i++){
   const {L,sheet,pane,bar}=plane(court[i],court[i+1]);
   sheet(.016,L-.019,12.65,13.36,-.23,.03,0x999899);
   pane(.02,L-.02,13.363,16.76,-.11,0x404748);
   sheet(.023,L-.03,16.761,main-.765,-.236,.019,0xc8c6bf);
   const n=Math.max(1,Math.floor(L/2.1));
   for(let j=0;j<n;j++)bar(L*j/n,L*j/n+.16,13.368,16.757,-.076,.038,0xb5b7ba)
  }
  const podium=[[190.07,291],[205.2,290.44],[205.55,299.01],[190.46,299.54]];
  slab('roof red core','body',podium,12.76,21.29,0x98402e,0xbe7b68);
  const {L,bar}=plane(podium[3],podium[2]);
  for(let i=0;i<6;i++)bar(.45+i*(L-.9)/5,.701+i*(L-.9)/5,13.23,21.38,.014,.159,0x58332a);
  for(let e=0;e<4;e++)beam('roof red core cap','body',between(podium[e],podium[(e+1)%4],.021),between(podium[e],podium[(e+1)%4],.979),21.293,.22,.22,0xccc5b8,-.143);
  const stack=[[163.06,278.71],[178.31,277.99],[179.11,290.92],[163.72,291.61]];
  slab('white cap','body',stack,17.84,18.97,0xdfdbd6,0xe0ddda);
  for(let i=1;i<6;i++)beam('drainage joint','metal',between(stack[0],stack[3],i/6),between(stack[1],stack[2],i/6),18.973,.028,.069,lip);
 }
 // Low rooftop silhouettes seen against the red roof. Dense grille detail stays
 // as a procedural pattern. These neutral blocks carry no service-room information.
 const A0=west?[25.06,323.06]:[218.4,334.11];
 for(let i=0;i<(west?9:4);i++){
  const row=west?(i>5?1:0):0,x=A0[0]+(i%6)*1.34,z=A0[1]+row*1.73-.043*i;
  const shape=[[x,z],[x+1.232,z-.073],[x+1.311,z+1.222],[x+.073,z+1.3]];
  slab('rooftop box','metal',shape,main-.486,main+.737,0x818e91,0xc0bfba);
  beam('upper lip','metal',shape[3],shape[2],main+.572,.088,.052,0xb9b9b5,-.034)
 }
 if(west){
  const stair=[[16.96,322.26],[21.21,322.02],[21.94,332.86],[17.74,333.19]];
  slab('secondary upper well','body',stair,main-.487,19.47,0x9c432f,0xb78879);
  for(let i=0;i<4;i++)beam('secondary well coping','metal',between(stair[i],stair[(i+1)%4],.033),between(stair[i],stair[(i+1)%4],.967),19.475,.12,.176,stone,-.081)
 } if(west){
  // The small return beyond the game outline is visible in Z18 as well as in both flight frames.
  const [A,B,C,D,E,F]=cornerTrace25[0];
  const h0=main+.12;
  slab('stone footing','body',[A,B,C,D,E,F],-.63,.372,0x746f65,0x949088);
  slab('terracotta roof','body',[A,B,C,D,E,F],h0-.523,h0-.31,clay,0xab6451);
  tier(A,B,h0,red);
  ribs(B,between(B,C,.21),westH,2);ribs(between(B,C,.21),between(B,C,.76),westH,6,false,true);ribs(between(B,C,.76),C,westH,2);
  lantern(C,D,westH,5,.64);
  ribs(D,between(D,E,.61),h0,10,true);
  tier(between(D,E,.61),E,h0,red);
  tier(E,F,h0,clay);
  const G=[74.18,336.08];
  tier(D,G,westH-.057,skin);tier(G,B,westH-.029,clay);
  slab('stair well hood','body',[B,C,D,G],westH-.209,westH-.012,clay,0x8f7165);
  root.userData.corner25=[...C,westH]
 }else{
  // Silver blades flank the high red screen visible in the right-hand return.
  const A=cornerTrace25[1][0],B=at(left),C=[171.47,327.73],D=cornerTrace25[1][2];
  lantern(A,B,eastH,5,.77);
  ribs(D,A,eastH,15);
  tier(B,C,eastH-.116,red);
  tier(C,D,eastH-.13,red);
  slab('clerestory crown','body',[A,B,C,D],eastH-.28,eastH-.069,clay,0x986b5d);
  root.userData.corner25=[...A,eastH]
 }
 const o=finish();o.userData.frontRegistration25={entry:[...door.p],clearWidth:door.w,protected:door.w+.394,levels:4,study:'Z18 / 0277 / 002 010 014'};
 return o
}

