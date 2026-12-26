// Evidence: 学术礼堂 001,003 and DJI 0270. Curved west lobby, brick fly tower,
// second glazed drum. The unmeasured lobby spans are fitted to the saved playable opening.
import {hallDoors45} from '../../hallDoors45.mjs';
import {sections26}from '../../sections26.mjs';
import {lobby27}from '../../porches27.mjs';
import {buildHallSteps45} from '../../hallSteps45.mjs';
export function build(T,h){
 const b=sections26(T,h),{root,slab,beam,prism}=b;
 root.userData.centralShell45=true;
 const a=hallDoors45(h,b,lobby27),{ticks,outer,P,L,soff,bar,continuous,row}=a;
 const metal=0xb9bcb7,white=0xe4e2d9,rail=0x47565c,blue=0x4c6670,brown=0x9e4c35;
 const lip=19.53;
 const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
 const dim=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
 // The frame returns sit in front of individual insulated panes, with no repeated flat door kit.
 row(ticks,(x,X,m,j)=>{
  bar('clerestoryPane','glass',x+.048,X-.048,-.008,.056,soff+.31,lip-1.04,[blue,0x4e646e,0x4b636b,0x48606b][(j*7)%4]);
  if(Math.abs(m)>9.22){
    bar('facetAtEave','metal',x+.04,X-.04,-.035,.071,soff-.04,soff+.298,rail);
  }
  bar('deepTint','body',x+.013,X-.013,.239,.348,8.33,lip-1.08,j%3===0?0x304852:0x374e57);
 });
 continuous('outerRing',ticks,-.12,.376,lip-1.029,lip-.914,0x647076);
 continuous('flutedCap',ticks,-.164,.343,lip-.902,lip-.105,metal,white);
 continuous('capHood',ticks,-.251,.427,lip-.1,lip+.094,white);
 for(let y of [6.49,10.77,14.56,18.02])continuous('floorRebate',ticks,-.131,-.051,y,y+.077,0x909e9e,0xb6bcb9,rail,'metal');
 for(let x of [...ticks,-.614,.614]){
  bar('upright','metal',x-.041,x+.041,-.076,.111,soff+.264,lip-1.06,rail);
  for(let [k,y,z] of [[0,soff+.36,10.54],[1,10.84,14.34],[2,14.65,lip-1.18]]){
   if(Math.abs(x)>19.7&&k===2)continue;
   const d=.463+.184*Math.cos(.405*x+.38*k);
   bar('silverLouver','metal',x-.085,x+.087,-d,-.142,y,z,Math.round(x)%2?0xd0d1cc:0xc4c7c1,white);
   bar('slatNose','metal',x-.091,x+.097,-d-.036,-d-.007,y+.009,z-.004,white);
  }
 }
 // Plan follows the two original curved wings and the taller cross-stage block above.
 const A=outer(ticks[0],.438),B=outer(ticks.at(-1),.438),C=P(28.53,10.21),D=P(36.07,24.55),E=P(35.12,42.85);
 const F=P(26.69,51.85),G=P(3.21,51.85),H=P(-13.31,45.37),I=P(-24.72,29.62),J=P(-22.88,13.38);
 const cross1=P(3.41,44.06),cross2=P(21.71,13.05);
 const rear=[D,E,F,G,cross1,cross2];
 const middle=[C,D,cross2,cross1,G,H,I,J];
 const apron=[...ticks.map(x=>outer(x,.448)),C,J];
 slab('foredeck','body',apron,lip-.487,lip-.116,0x8d8b87,0xb4b0a8);
 slab('stageRoof','body',middle,22.239,22.68,0x855342,0x908d85);
 slab('waterRoof','body',rear,17.98,18.37,0x9f573e,0xb5694c);
 function edge(tag,c,p,q,lo,hi,depth,off){
  beam(tag,'body',p,q,lo,hi-lo,depth,c,off)
 }
 const wall=(p,q,lo,hi)=>{
  const size=dim(p,q);
  edge('redWall',brown,lerp(p,q,.164/size),lerp(p,q,1-.164/size),lo,hi,.265,.0);
  edge('cornice',0xa35437,lerp(p,q,.015),lerp(p,q,.985),hi+.014,hi+.175,.359,.032);
  if(size<6)return;
  const num=Math.max(4,Math.floor(size/1.343));
  for(let j=0;j<num;j++){
   let v=(j+.475)/num;
   if(j%3===2||j%7===0){
    let x=lerp(p,q,v-.01),z=lerp(p,q,v+.01);
    edge('shadowJoint',0x713b32,x,z,lo+.152,hi-.09,.026,.16);
   }
   if(j>1&&j<num-1&&j%6!==0){
    let k=lerp(p,q,v-.103/size),l=lerp(p,q,v+.103/size);
    edge('reveal',0x55332b,k,l,hi-3.09,hi-1.36,.064,.211);
    edge('revealFoot',0xb56b4f,k,l,hi-3.215,hi-3.115,.122,.235)
   }
  }
 };
 for(let [p,q]of [[B,C],[C,D],[G,H],[H,I],[I,J],[J,A]])wall(p,q,.04,p===B||q===A?19.36:22.184);
 for(let [p,q,z]of [[C,J,19.424],[D,cross2,18.407],[cross2,cross1,18.407],[cross1,G,18.407]])wall(p,q,z,22.206);
 // Back curve vertically divided glazing and the terracotta strip below the eaves.
 const coarse=[D,E,F,G];
 for(let j=0;j+1<coarse.length;j++){
  const p=coarse[j],q=coarse[j+1],n=Math.max(2,Math.round(dim(p,q)/1.77));
  beam('rearCurtain','glass',lerp(p,q,.003),lerp(p,q,.997),.046,17.899,.072,0x49616c);
  for(let k=0;k<n;k++){
   let a=lerp(p,q,(k+.047)/n),b=lerp(p,q,(k+.146)/n);
   beam('rearFrame','metal',a,b,.083,17.808,.362,0xb7bab3,.213);
  }
  for(let y of [4.7,9.26,13.68,17.73])beam('rearTrim','metal',lerp(p,q,.009),lerp(p,q,.991),y,.176,.127,0x8f9b9e,.481);
 }
 for(let i=-2;i<=2;i++){
  const r0=lerp(C,J,.32+.071*i),r1=lerp(G,H,.23+.063*i);
  beam('roofFillet','metal',lerp(r0,r1,.21),lerp(r0,r1,.75),22.715,.111,.26,0x9f9b94);
 }
 root.userData.visualLandmarks={entrance:'public curved approach',basis:'DJI0270, auditorium 001/003',uncertain:'Opening position follows existing game footprint'};
 const body=b.finish();buildHallSteps45(T,h,a,body);return body;
}
