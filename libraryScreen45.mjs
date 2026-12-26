// Projected bands on DJI_0116 at 0 s and DJI_0115 at 13 s.
// A repeating narrow pair and broader tapered blades bend at the horizontal ties.
// Eight bays and widths here are visual fits to the photographed east elevation.
export function wovenLibrary45({i,z,cap,line,sweep,web,t0,RY}){
 const marks=[.49,1.48,2.08,2.86,3.55,4.62,5.62,6.45];
 const drift=[.091,.166,.166,-.086,.094,.074,-.06,-.088];
 const size=[.625,.277,.277,.386,.533,.668,.56,.34];
 const change=[.195,.012,.012,.082,.157,-.155,-.085,-.093];
 const ring=(u,b,d,w,y)=>[...line(i,u-w,u+w,b,y,y),...line(i,u-w,u+w,b+d,y,y).reverse()];
 for(let j=0;j<64;j++){
  const k=j%8,bay=Math.floor(j/8),x=7*bay+marks[k],u=x/56;
  const start=z(u)+.025,stop=cap(u),seam=.064+(j%2)*.184;
  const ys=[start],blade=[],light=[];
  for(let r=0;r<11;r++){
   const Y=t0+r*3.792;
   if(Y>start+.11&&Y<stop-.14)ys.push(Y)
  }
  ys.push(stop);
  const traced=i<2&&(k===0||k===5);
  for(let n=0;n<ys.length;n++){
   const y=ys[n],v=(y-t0)/3.792,idx=Math.floor(v);
   const t=(idx%2?1:-1)*(1-2*(v-idx));
   const a=(x+t*drift[k])/56,w=(size[k]+t*change[k])/112;
   const Y=n===0?z(a)+.024:n===ys.length-1?cap(a):y;
   blade.push(ring(a,seam,.156,w,Y));
   if(traced&&n>=(j%3)&&n<ys.length-(bay%3))light.push(ring(a-w*.16,seam-.04,.031,.070/56,Y+.003))
  }
  sweep('interlace','metal',blade,0xf5f5f2,0xd4dcdf);
  if(light.length>1)sweep('finLight','filament',light,0xf2f1eb,0xd2cbbd)
 }
 // A longitudinal, horizontal bracing grid behind the high part of each screen.
 for(let j=1;j<=16;j++){
  const u=(j-.5)/16,v=cap(u),a=u-.00127,b=u+.00127;
  web(i,a,b,.94,.16,()=>RY+.02,()=>v-.29,'metal','upperPost',0x82898a);
  const bottom=ring(u,3.26,.21,.00138,RY+.124),top=ring(u,1.08,.16,.00138,v-1.64);
  sweep('inclinedTie','metal',[bottom,top],0x959c9d);
  web(i,u-.0035,u+.0035,3.08,.54,()=>RY,()=>RY+.144,'metal','braceShoe',0xacb1b1)
 }
 for(const y of [RY+.35,RY+1.98,RY+3.54]){
  web(i,.009,.991,.93,.15,()=>y,()=>y+.139,'metal','railBehindScreen',0x818a8d)
 }
}
export function libraryTerrace45({box,RY}){
 // White rail around the rooflight and two parallel pale service rows, 0278 18 s.
 for(let i=0;i<4;i++){
  const along=(a,b,c,d,y,Y,col)=>i<2?box('wellRail','metal',a,c,b,d,y,Y,col):box('wellRail','metal',c,a,d,b,y,Y,col);
  const x=[.236,.757,.238,.765][i];
  along(.247,.75,x,x+.0015,RY+.90,RY+.964,0xe9e9e4);
  for(let j=0;j<=120;j++){
   const u=.247+j*(.503-.0007)/120;
   along(u,u+.0007,x+.0004,x+.0011,RY+.018,RY+.90,0xe2e4e1)
  }
 }
 for(const x of [.089,.155])for(let j=0;j<17;j++){
  const z=.275+j*.0303;
  box('servicePlinth','body',x-.002,z-.001,x+.052,z+.027,RY+.006,RY+.226,0x676e70);
  box('serviceReturn','body',x,z,x+.047,z+.026,RY+.226,RY+1.32,0xd8dad5,0xe5e6e1);
  box('serviceGrille','metal',x+.047,z+.004,x+.048,z+.022,RY+.39,RY+1.22,0x868d8f);
  for(let n=0;n<2;n++)box('recessedVent','metal',x+.005+n*.021,z+.004,x+.021+n*.021,z+.022,RY+1.32,RY+1.345,0xb2b7b6);
 }
}

// Low bookcases by the reading steps are three occupied tiers and a spare niche.
// Back and side runs use the fitted post positions of readingSteps45 and gallery45.
export function fillLibraryCases45(box){
 const palette=[0x5c3d37,0x915954,0x716053,0xa59c8e,0xcebedc,0x798490,0xcac5bc,0x703830,0x527084,0xe7e9e0,0x827556,0xa2a79b];
 let seed=8241;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function run(side,posts){
  for(let j=0;j<3;j++)for(let b=1;b<posts.length;b++){
   const lower=3.841+.352*j,end=posts[b]-.027;
   for(let x=posts[b-1]+.026;x<end-.055;){
    const w=Math.min(end-x,.042+.046*rnd()),h=.198+.099*rnd();
    if(rnd()>.085){
     const p=x+w*.5,col=palette[Math.floor(palette.length*rnd())];
     const depth=(side?.132:.197)-.033*rnd();
     function book(start,width,base,height,c){
      if(side)box((side<0?-10.346:5.808)-side*(start+width*.5),base+height*.5,p,width,height,w,c);
      else box(p,base+height*.5,10.334-start-width*.5,w,height,width,c)
     }
     book(0,depth,lower,h,col);
     if(rnd()>.225)book(depth,.003,lower+.036,.033,0xf3ebcf)
    }
    x+=w+.007
   }
  }
 }
 const ticks=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
 run(0,[-5.85,...ticks(-5.39,5.39,10),5.85]);
 run(0,ticks(-10.41,-5.85,4));
 run(1,ticks(.49,7.77,7));
 run(-1,[7.73,8.57,9.41,10.127])
}
