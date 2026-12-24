// L01 • view fit from 0278 12.496 / 0274 27.995, alternate frame 0283 24.992.
// Original geometric abstraction. Heights, panel counts & details are illustrative.
import {sections26}from '../../sections26.mjs';
export function build(T,h){
 const {slab,prism,beam,sweep,finish,root}=sections26(T,h),R=h.ring;
 const mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t),P=(u,v)=>mix(mix(R[0],R[1],u),mix(R[3],R[2],u),v);
 const plan=(...a)=>a.map(([u,v])=>P(u,v));
 const rect=(x,z,u,v)=>plan([x,z],[u,z],[u,v],[x,v]);
 const pivot=(i,u,v)=>[[u,v],[v,1-u],[1-u,1-v],[1-v,u]][i];
 const uv=(i,t,d)=>pivot(i,t,1-d/56),edge=(i,t,d)=>P(...uv(i,t,d));
 const roof=(u,v)=>45.196-3.50*(1-u)-4.202*(1-v);
 const low=(u,v)=>5.142+11.564*Math.max(0,1-(1-u)/.359-(1-v)/.336);
 const tY=(i,t)=>roof(...uv(i,t,0)),bY=(i,t)=>low(...uv(i,t,0));
 const line=(i,t0,t1,d,y,y2)=>[edge(i,t0,d),edge(i,t1,d)].map(([x,z],j)=>[x,j?y2:y,z]);
 function web(i,a,b,off,thick,bottom,top,k,tag,c){
  let run=(f)=>[...line(i,a,b,off,f(a),f(b)), ...line(i,a,b,off+thick,f(a),f(b)).reverse()];
  sweep(tag,k,[run(bottom),run(top)],c);
 }
 const t0=5.142,muted=0x839093,al=0xd4d6d2,silver=0xe3e3dc,lintel=0x70797b;
 // The lower storey is set back. Leave the playable north entrance clear.
 let ground=plan([.068,.0036],[.93,.0036],[.93,.616],[.603,.93],[.068,.93]);
 function glazedRun(a,b,y0,y1,span,tag){
  const trim=.04/Math.hypot(a[0]-b[0],a[1]-b[1]);beam(tag,'glass',mix(a,b,trim),mix(a,b,1-trim),y0,y1-y0,.068,0x47616c);
  let n=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/span));
  for(let j=0;j<n;j++)beam('lobbyRebate','metal',mix(a,b,j/n),mix(a,b,(j+.038)/n),y0,y1-y0,.091,0x465457,.088);
  beam('lobbyTransom','metal',a,b,3.36,.104,.067,0x526166,.179);
 }
 for(let i=1;i<5;i++)glazedRun(ground[i],ground[(i+1)%5],.045,t0-.32,2.25,'setback');
 for(let [a,b]of [[.068,.545],[.755,.93]])glazedRun(P(a,.0036),P(b,.0036),.044,t0-.32,2.21,'recess');
 for(let t of [.5446,.7554])beam('portalFlank','metal',P(t,-.002),P(t,.005),.05,4.75,.296,0x5f6f72);
 beam('deepLintel','metal',P(.54,.002),P(.76,.002),3.492,1.288,.264,0x646f72);
 // White tilted soffit and a plan-cut floor edge. No flat underside in front of the diagonal.
 let base=plan([.012,.012],[.988,.012],[.988,.662],[.639,.988],[.012,.988]);
 slab('thresholdSoffit','body',base,t0-.31,t0-.018,0xc1c2bc,0x7a8486,0xd7d6ce);
 const foot=(u,v)=>rect(u-.00375,v-.00375,u+.00375,v+.00375);
 for(const [u,v]of [[.657,.947],[.863,.741],[.943,.638],[.143,.951],[.389,.952],[.955,.381],[.954,.136],[.05,.23],[.05,.735]]){
  for(const dir of [-1,1]){
   let dx=(u<.8?.0135:.0035)*dir,dz=(u<.8?.002:.0135)*dir;
   prism('forkedPier','body',foot(u+dx*.305,v+dz*.305),foot(u+dx,v+dz),.024,4.83,al);
  }
 }
 const A=P(.641,1),B=P(1,1),C=P(1,.664),g=([x,z])=>{let a=(B[0]-A[0]),b=(B[1]-A[1]),c=C[0]-A[0],d=C[1]-A[1];return ((x-A[0])*d-(z-A[1])*c)/(a*d-b*c)};
 const rake=p=>5.11+11.564*g(p);
 slab('angledApron','body',[A,B,C],p=>rake(p)-.325,p=>rake(p)-.008,0xb3b4b1,muted,0xdbd8ce);
 for(let j=1;j<11;j++){
  let p=j/11,a=p-.0007,b=p+.0007;
  slab('soffitReveal','metal',[mix(A,B,a),mix(A,B,b),mix(C,B,b),mix(C,B,a)],p=>rake(p)-.352,p=>rake(p)-.332,0x949895)
 }
 const RY=35.72;
 // A genuine cavity below the roof, two storeys of inward glazing, dropped gridded lantern.
 function box(name,k,x,z,u,v,b,t,c,top=c){slab(name,k,rect(x,z,u,v),b,t,c,top)}
 let left=.243,right=.76,back=.241,front=.752,outer=.023;
 for(let [a,b,c,d]of [[outer,outer,1-outer,back],[outer,front,1-outer,1-outer],[outer,back,left,front],[right,back,1-outer,front]]){
  box('terracottaDeck','body',a,b,c,d,RY-.394,RY,0x908581,0x99685e)
 }
 box('well','body',left,back,right,front,28.26,28.62,0x71645b,0x73675f);
 for(let j=0;j<7;j++)for(let l=0;l<6;l++){
  const a=.26+.069*j,b=.258+.079*l;
  box('skylight','glass',a,b,a+.067,b+.077,28.76,28.85,(l+j)%3?0x76929b:0x92a4a7)
 }
 for(let i=0;i<8;i++)box('skylightRafter','metal',.258+.069*i,.255,.26+.069*i,.733,28.62,28.902,0x4b5d61);
 for(let i=0;i<7;i++)box('skylightCap','metal',.26,.255+.079*i,.741,.258+.079*i,28.91,28.99,0x627372);
 for(let [a,b] of [[[left,back],[right,back]],[[right,back],[right,front]],[[right,front],[left,front]],[[left,front],[left,back]]]){
  let m=t=>P(...mix(a,b,t));
  beam('wellGlass','glass',m(.003),m(.997),28.7,6.62,.104,0x46595d);
  for(let y of [28.69,32.08,35.38])beam('wellBand','body',m(.00635),m(.99365),y,.26,.34,al);
  for(let i=0;i<5;i++)beam('wellPier','body',m(.009+i/5),m((i+.048)/5),28.72,6.63,.221,silver);
  for(let j=1;j<20;j++)if(j%4)beam('wellMullion','metal',m(j/20),m((j+.03)/20),28.82,6.46,.14,0x768082);
  beam('clerestory','body',m(.0048),m(.9952),RY+.006,.49,.24,0xd6d7ce);
  beam('clerestoryCap','metal',m(.00624),m(.99376),RY+.51,.082,.32,0x90969a)
 }
 // Low, stepped, non-functional service volumes. No equipment details.
 for(let [a,b,c,d,y]of [[.112,.109,.327,.235,2.15],[.34,.112,.406,.229,1.91],[.687,.118,.801,.235,2.41],[.811,.125,.902,.21,1.93],[.819,.287,.918,.343,1.26],[.814,.52,.927,.601,1.66]]){
  box('roofReturn','body',a,b,c,d,RY+.002,RY+y,0xc8c5bc,0x838a88);
  box('returnRim','body',a-.003,b-.003,c+.003,d+.003,RY+y+.005,RY+y+.117,0xe7e5de);
  box('returnInset','metal',a+.014,b+.014,c-.014,d-.014,RY+y+.122,RY+y+.16,0x8c8783)
 }
 for(let row of [.089,.151])for(let j=0;j<9;j++)box('lowLouver','metal',row,.276+j*.057,row+.051,.326+j*.057,RY+.018,RY+.88,0x9da4a4,0xaeb3b2);

 // Deeply recessed curtain wall and daylight visible between cap rails.
 for(let i=0;i<4;i++){
  const z=t=>bY(i,t),cap=t=>tY(i,t),g0=.025,g1=.975;
  for(const [a,b] of i===0?[[g0,.641],[.641,g1]]:i===1?[[g0,.336],[.336,g1]]:[[g0,g1]]){
    web(i,Math.max(a,.029),Math.min(b,.971),1.455,.125,t=>z(t)+.148,t=>35.31,'body','blindReturn',0x3e5058);
    web(i,a,b,1.315,.063,t=>z(t)+.11,t=>35.43,'glass','pinkSky',0x485e68);
    web(i,a,b,.14,1.105,t=>z(t)-.018,t=>z(t)+.084,'metal','soffitEdge',0xafb3ae)
  }
  for(let j=0;j<=24;j++){
   let s=.027+j*.946/24;
   web(i,s-.00092,s+.00092,1.163,.126,t=>z(t)+.122,()=>35.397,'metal','windowBead',0x777f7b);
   if(j%2===0)web(i,s-.00136,s+.00136,.667,.125,t=>35.61,t=>cap(t)-.269,'metal','capStay',al)
  }
  for(let j=1;j<=8;j++){
   let y=t0+j*3.792;
   let a=.021,b=.979;
   const cut=.14;
   if(y<16.9&&i===0)b=.641+(y-t0-cut)*.359/11.564;
   if(y<16.9&&i===1)a=.336-(y-t0-cut)*.336/11.564;
   a=Math.max(a,.021);b=Math.min(b,.979);
   if(y<35.68)web(i,a,b,.934,.186,()=>y-.111,()=>y+.121,'body','floorEdge',0x9a9fa0);
   web(i,Math.max(.014,a===.021?.014:a),Math.min(.986,b===.979?.986:b),.569,.179,()=>y+.081,()=>y+.156,'metal','finBracing',0xb1b6b5)
  }
  for(let j of [.0,1.27]){
   web(i,.002,.998,.018,.655,t=>cap(t)-j-.208,t=>cap(t)-j-.031,'metal','crownBar',silver);
  }
  // Three depths keep the sweeping runs separated where their projections cross.
  const count=56;
  const template=[0,.05,.10,.19,.24,.32,.392,.45,.51,.595,.668,.721,.79,.852,.918,1];
  for(let j=0;j<count;j++){
   let t=(j+.5)/count,phase=(j%4)*1.57+i*.49,group=Math.floor(j/4),key=j%4;
   let height0=z(t)+.026,height1=cap(t),offset=.033+(j%2)*.268+(group%2)*.01,profile=[],lit=[];
   const waved=(a,k,off,d,w,y)=>[...line(i,a-w,a+w,off,y,y),...line(i,a-w,a+w,off+d,y,y).reverse()];
   let traced=i<2&&[2,5,10,13,17,20,24,29,31,35,39,41,46,50,53].includes(j);
   for(let k=0;k<template.length;k++){
    let p=template[k],q=2*Math.PI*(p*(1.07+(group%3)*.033)+group*.293+.21*i);
    let f=Math.sin(q+phase),osc=.51*f+.099*Math.sin(2*q+group-.42);
    let w=(.19+.123*(1+Math.sin(q*1.017+phase+1.9))+(key===0?.087:0))*.5/56;
    let a=t+osc/56*(j===0||j===55?.12:1)*Math.min(1,p*17);
    let y=height0+(height1-height0)*p;
    profile.push(waved(a,k,offset,.194,w,y));
    if(traced&&k>=((j*7)%4)&&k<=15-(j%3))lit.push(waved(a-.17*w,k,offset-.046,.032,.079/56,y+.004));
   }
   sweep('interlace','metal',profile,j%7===2?0xced1ce:0xe5e5df,0xa5afae);
   if(lit.length>1)sweep('finLight','filament',lit,0xe6e3da,0xd2cbbd)
  }
  // Ends of screen, separate return to the backing facade.
  web(i,.0038,.0099,.73,.529,t=>z(t)+.025,t=>cap(t)-.32,'metal','perimeterReturn',0xb8bdc0);
 }
 // Personal interpretation of a traditional 圖 seal, extruded white strokes on charcoal.
 const x0=.118,w=.132,top=35.56,H=8.8;
 function badge(tag,x,y,X,Y,off,dep,col){
  beam(tag,'metal',edge(0,x0+w*x,off),edge(0,x0+w*X,off),top-Y*H,(Y-y)*H,dep,col)
 }
 badge('insetSign',0,0,1,1,-.241,.269,0x242928);
 function ink(x,y,X,Y){badge('sealStroke',x,y,X,Y,-.433,.093,0xf6f3e9)}
 function ring(x,y,X,Y,t){
  ink(x,y,X,y+t);ink(x,Y-t,X,Y);
  ink(x,y+t,x+t,Y-t);ink(X-t,y+t,X,Y-t)
 }
 ring(.045,.038,.955,.962,.071);ring(.237,.147,.763,.31,.053);
 ink(.446,.31,.554,.354);ink(.181,.354,.819,.413);ink(.45,.413,.55,.458);
 ring(.197,.458,.803,.853,.068);ring(.321,.562,.679,.76,.066);
 root.userData.reconstruction26={type:'perforated skywell, sloping beams',screenHeight:[37.494,45.196],well:[28.62,35.72],finCount:224};
 return finish()
}

