import {upper45} from './libraryBase45.mjs';
// L01 exterior only. DJI_0116 (14–17 s), DJI_0271 (6 s), DJI_0272 (18 s),
// 图书馆_002 and 图文中心_002 establish the locations, not metric heights.
// Fit the sections above the original campus TIN. Never move the L01 shell,
// entrance, roads, gates, shore rail or any indoor circulation.
export function installLibraryGrounds45(S){
 const source=S.terrain22,grade=S.grade22;
 if(!source||!grade||!S.layout.some(h=>h.id==='L01')||source.library45)return;
 const old=source.gardens.filter(g=>g.area==='2');
 // The old four planters had separate physics records.
 S.propBlocks=(S.propBlocks||[]).filter(b=>!(b.role==='plantedRiser'&&old.some(g=>{
  const [x,z,X,Z]=g.bb;return Math.abs(b.x-(x+X)*.5)<.001&&Math.abs(b.z-(z+Z)*.5)<.001
 })));
 const keep=a=>a.filter(e=>e.area!=='2');
 const data=S.terrain22={...source,library45:true,bands:keep(source.bands),rails:keep(source.rails),gardens:keep(source.gardens),
  areas:{...source.areas,'2':'图文中心东、西及湖侧外阶，标高拟合'}};
 const at=grade.at;
 let name='east';
 function band(w,n,e,s,plane,style='tile'){
  const bb=[w,n,e,s],p=typeof plane==='number'?[0,0,plane]:plane;
  const kind=style==='step'?'tread':style==='link'?'ramp':'landing';
  const lo=Math.min(0,at(w,n),at(w,s),at(e,n),at(e,s))-.18;
  data.bands.push({area:'2',kind,bb,parts:[{o:[[w,n],[e,n],[e,s],[w,s]],h:[]}],plane:p,lo,ramp:kind==='ramp',library45:{name,style}});
 }
 function slope(w,n,e,s,y0,y1,east=false){
  const a=(y1-y0)/(east?e-w:s-n);
  band(w,n,e,s,east?[a,0,y0-a*w]:[0,a,y0-a*n],'link')
 }
 function rail(points,mode='rail'){
  data.rails.push({area:'2',mode,p:points,local:points.map(([x,z,y])=>[x,z,y-at(x,z)])})
 }
 function flight(w,e,z,h,count,rise,step=.36){
  for(let j=0;j<count;j++)band(w,z-(j+1)*step,e,z-j*step,h+(j+1)*rise,'step')
 }
 // The east apron in the flight footage has two same-direction flights and
 // a broad intermediate landing facing the tree row, not a raised central dais.
 const eLow=.63,eHigh=upper45,rise=(eHigh-eLow)/25,mid=eHigh-13*rise;
 band(146.35,50.4,158.40,60.5,eHigh);
 // The original oblique frame shows 13 and 12 repeated tread edges.
 // Preserve a walkable landing and fit both flights to the local height field.
 for(let i=0;i<13;i++){
  band(158.40+i*(3.96/13),50.4,158.40+(i+1)*(3.96/13),60.5,eHigh-rise*i,'step');
  if(i<12)band(164.2+i*.33,50.4,164.2+(i+1)*.33,60.5,mid-rise*i,'step')
 }
 band(162.36,50.4,164.2,60.5,mid);
 band(168.16,50.4,170.26,60.5,eLow);
 // Crossfall at the east return matches the parking-side grade. Use narrow
 // strips so the edge meets the existing TIN rather than burying a corner.
 for(let j=0;j<22;j++){
  const n=50.4+j*10.1/22,s=50.4+(j+1)*10.1/22;
  slope(170.26,n,175.76,s,eLow,at(175.76,(n+s)*.5)+.056,true)
 }
 // The full upper forecourt connects the door to the first east flight.
 rail([[146.27,106.88,eHigh],[146.27,60.38,eHigh],[158.4,60.38,eHigh]],'glass');
 rail([[158.28,21.68,at(158.28,21.68)],[158.28,39.8,eHigh],[158.28,50.51,eHigh]]);
 rail([[85.34,113.4,eHigh],[85.34,98.21,eHigh],[61.85,98.21,eHigh],[36.25,98.21,2.761]],'glass');
 rail([[85.34,113.4,eHigh],[90.24,113.78,eHigh],[106,111.89,eHigh],[116.3,110.66,eHigh],[146.23,107.06,eHigh]],'glass');
 for(const z of [50.53,60.37]){
  rail([[158.25,z,eHigh],[158.38,z,eHigh],[162.36,z,mid],[164.2,z,mid],[168.16,z,eLow],[170.26,z,eLow],[175.57,z,at(175.76,z)+.059]],'stair45')
 }
 // From the motto stone, the route turns north across the west bridge.
 // 0277 32.9–35.3 s: 15 and 8 visible riser edges. 0116 22.72 s: two side runs, a gridded landing and the joint at the lawn.
 const a=23.35,b=36.31,l=18.39;
 const low=.055,midWest=2.66,landing=2.842;
 const bridge=133.42,first=125.32,tileEnd=76.4,upperStart=66.06,upperEnd=62.22;
 const yWest=z=>midWest+(landing-midWest)*(first-z)/(first-tileEnd);
 const sideStart=92.08,sideLow=.208,sideHalf=1.525,sideN=87.96,sideS=80.52;
 name='west-bridge';
 slope(a,bridge,b,134.56,low,.049);
 flight(a,b,bridge,low,15,(midWest-low)/15,(bridge-first)/15);
 // The bridge inlays continue on the elevated path. No fall after the last riser.
 const lanePlane=[0,(midWest-landing)/(first-tileEnd),yWest(0)];
 name='west-promenade';
 let start=first;
 for(let j=0;j<9;j++){
  const c=124.51-j*5.34;
  if(start-c>.83)band(a,c+.81,b,start,lanePlane);
  band(a,c-.81,b,Math.min(c+.81,start),lanePlane,'ribbon');start=c-.81
 }
 band(a,tileEnd,b,start,lanePlane);
 // The lateral western terrace is served by a narrower stair with its own long half landing.
 name='west-side';
 slope(l,sideStart,a,93.86,sideLow,.149);
 flight(l,a,sideStart,sideLow,8,(sideHalf-sideLow)/8,(sideStart-sideN)/8);
 band(l,sideS,a,sideN,sideHalf);
 flight(l,a,sideS,sideHalf,8,(landing-sideHalf)/8,(sideS-tileEnd)/8);
 name='west-square';
 band(l,upperStart,b,tileEnd,landing,'checker');
 flight(l,b,upperStart,landing,8,(eHigh-landing)/8,(upperStart-upperEnd)/8);
 name='west-plaza';
 band(l,39.8,b,upperEnd,eHigh);
 // Blend north into the existing pavement, leaving the building and its baseline untouched.
 for(let i=0;i<24;i++){
  const w=l+(b-l)*i/24,e=l+(b-l)*(i+1)/24;
  slope(w,21.68,e,39.8,at((w+e)*.5,21.68)+.029,eHigh)
 }
 rail([[a+.11,bridge,low],[a+.11,first,midWest],[a+.11,92.08,yWest(92.08)],[a+.11,tileEnd,landing]],'stair45');
 rail([[b-.11,bridge,low],[b-.11,first,midWest],[b-.11,98.29,yWest(98.29)]],'stair45');
 rail([[l+.12,sideStart,sideLow],[l+.12,sideN,sideHalf],[l+.12,sideS,sideHalf],[l+.12,tileEnd,landing],[l+.12,upperStart,landing],[l+.12,upperEnd,eHigh],[l+.12,39.8,eHigh],[l+.12,21.68,at(l,21.68)]],'stair45');
 rail([[b-.12,92.6,yWest(92.6)],[b-.12,tileEnd,landing],[b-.12,upperStart,landing],[b-.12,upperEnd,eHigh]],'stair45');
 // Low cheek walls with a planted strip at both ends of each wide run.
 function edge(w,e,n,s,Y,H){
  for(const x of [w+.56,e-.56]){
   const N=6;
   for(let i=0;i<N;i++){
    const z=n+(s-n)*i/N,Z=n+(s-n)*(i+1)/N;
    const t=Y+(H-Y)*(i+.16)/N,h=t+.44;
    data.gardens.push({bb:[x-.48,z,x+.48,Z],area:'2',y:t-.89,ht:1.33});
    S.propBlocks.push({role:'westPlanter45',x,z:(z+Z)*.5,y:-.38,w:.96,d:Z-z,H:h-at(x,(z+Z)*.5)+.38})
   }
  }
 }
 edge(a,b,first,bridge,midWest,low);
 edge(l,b,upperEnd,upperStart,eHigh,landing);
 // South observation apron in front of the angled columns. Width is limited
 // by the original diagonal lake rail. Keep an uninterrupted through lane.
 name='south';
 flight(129.2,132.64,112.86,0,3,.145,.29);
 band(124.19,110.84,134.01,111.99,.435);
 slope(117.68,110.84,124.19,111.99,.045,.435,true);
 for(const [w,e] of [[124.19,129.2],[132.64,134.01]]){
  for(let i=0;i<3;i++)band(w,111.99+.29*i,e,111.99+.29*(i+1),.435-i*.145,'green')
 }
 rail([[117.7,110.91,.045],[124.19,110.91,.435],[133.92,110.91,.435],[133.92,111.99,.435],[133.92,112.68,.085]],'glass');
 rail([[117.7,111.9,.045],[124.19,111.9,.435],[129.12,111.9,.435],[129.12,112.82,.03]]);
}

// Finish details on the same absolute height planes consumed by stepSurface.
export function finishLibraryGround45(seg,span,face){
 const {name,style}=seg.library45,[w,n,e,s]=seg.bb,[a,b,y]=seg.plane;
 const top=(x,z)=>a*x+b*z+y;
 const east=name==='east',step=style==='step',plant=style==='green';
 // Draw the east approach with shared strip edges in finishLibraryEast45.
 if(east&&style==='link')return;
 const tint=style==='ribbon'?0x99645e:plant?0x739340:step&&name.startsWith('west')?0xd6d4cd:step?0xcac8c1:0xc6c3bc;
 span(w,e,n,s,top,seg.lo,tint,plant?0x985846:name.startsWith('west')&&step?0xd6d2c6:0x96938d);
 const paint=(l,r,f,h,color,offset=.004)=>{
  if(r-l<.001||h-f<.001)return;
  const p=(x,z)=>[x,top(x,z)+offset,z];
  face(p(l,f),p(l,h),p(r,h),p(r,f),color,1)
 };
 if(style==='green'){
  paint(w,e,s-.046,s,0x996654);
  paint(w,e,n,n+.059,0x55824c);
 }
 if(name.startsWith('west')&&step){
  // An exposed pale, bevelled nosing remains legible looking up from the bridge.
  const front=(x,z,h)=>[x,top(x,s)-h,s+z];
  face(front(w,.001,0),front(w,.029,.016),front(e,.029,.016),front(e,.001,0),0xefece1);
  face(front(w,.029,.016),front(w,.029,.042),front(e,.029,.042),front(e,.029,.016),0xe4dfd6);
  face(front(w,.029,.042),front(w,0,.047),front(e,0,.047),front(e,.029,.042),0x878379);
  for(let x=w+1;x<e;x+=1.15){
   face(front(x-.005,.002,.045),front(x-.005,.002,.159),front(x+.005,.002,.159),front(x+.005,.002,.045),0x797972)
  }
 }
 if(step){
  if(east){
   paint(e-.071,e-.043,n,s,0x898681);
   for(let z=n+1;z<s;z+=1.15)paint(w,e,z-.006,z+.006,0x908e87)
  }else{
   paint(w,e,s-.071,s-.043,0x898681);
   for(let x=w+1;x<e;x+=1.15)paint(x-.006,x+.006,n,s,0x908e87)
  }
 }else if(plant)paint(w,e,s-.031,s,0xc3b298,.008);
 else{
  for(let x=Math.ceil(w/.985)*.985;x<e;x+=.985)paint(x-.004,x+.004,n,s,0xaca89f);
  for(let z=Math.ceil(n/.985)*.985;z<s;z+=.985)paint(w,e,z-.004,z+.004,0xaca89f);
  if(name==='east'&&n===50.4&&w===146.35){
   paint(w+.23,w+.47,n,s,0x92645b,.008);
   for(const q of [n+.26,s-.51])paint(w+.23,e,q,q+.24,0x92645b,.008)
  }
  if(style==='checker'){
   for(let i=0;i<20;i++)for(let j=0;j<13;j++){
    const x=w+5.22+i*.575,z=n+1.32+j*.574;
    paint(x,x+.506,z,z+.509,(i+j)%2?0xd7d6cb:0xcecdc4,.007)
   }
   paint(w,e,s-.162,s,0x423a35,.009);
  }
  if(name==='west-plaza'&&n===39.8){
   paint(w,e,s-.2,s,0x4c403b,.008);
   paint(w,e,s-.59,s-.29,0x935e56,.008);
   paint(w+1.17,w+1.47,n,s-.59,0x975b51,.008)
  }
  if(name==='east'&&n===33.6){
   paint(w+.23,w+.47,n,s,0x92645b,.008);
   paint(e-.47,e-.23,n,s,0x92645b,.008);
   for(const q of [n+.26,n+5.74,n+11.22])paint(w+.47,e-.47,q,q+.24,0x92645b,.008)
  }
  if(name==='east'&&n===21.96){
   paint(w,e,n+.15,n+.335,0x935e55,.008);
   paint(w,154.47,s-.335,s-.15,0x935e55,.008)
  }
  if(name==='east'&&n===25.58)for(const x of [w+.25,e-.44])paint(x,x+.19,n,s,0x935e55,.008)
 }
}

export const eastRows=[[161,47.74],[165.94,47.58],[170.69,47.55],[175.42,47.41],
 [179.7,47.42],[180,42.62],[179.72,37.58],[179.57,32.82],
 [179.92,52.5],[179.96,57.66],[179.92,62.74],[179.88,67.87],[179.82,73.01]];

// Flush planting cutouts around the trees. Stay on the walking grade.
export function eastSquares45(grade,face){
 for(const [x,z] of eastRows){
  const pt=(u,v)=>[x+u,grade.at(x+u,z+v)+.017,z+v];
  const edges=[-1,-.89,-.44,0,.44,.89,1];
  for(let i=1;i<edges.length;i++)for(let j=1;j<edges.length;j++){
   const a=edges[i-1],b=edges[i],c=edges[j-1],d=edges[j];
   face(pt(a,c),pt(a,d),pt(b,d),pt(b,c),i===1||i===6||j===1||j===6?0xab9990:0x697844)
  }
 }
}
