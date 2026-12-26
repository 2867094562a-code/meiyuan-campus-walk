// East lower forecourt only. DJI_0115 13/20 s, DJI_0116 15 s, elevation 019.
// The existing 25 tread planes and door thresholds are the sole height datum.
export function finishLibraryEast45(S,face,put,trim) {
 const at=S.grade22.at;
 const east=S.terrain22.bands.filter(t=>t.library45?.name==='east');
 const steps=east.filter(t=>t.kind==='tread').sort((a,b)=>a.bb[0]-b.bb[0]);
 if(steps.length!==25)return;
 const box=(x,y,z,w,h,d,col)=>put(trim,x,y,z,w,h,d,0,col);
 const high=steps[0].plane[2],low=east.find(t=>t.bb[0]===168.16).plane[2];
 const shades=[0xd5d4cc,0xd7d6ce,0xd6d5cd,0xd4d3ca,0xd7d5cc];
 const cream=0xd9d8d0,stone=0xb5b5ad,edge=0x95968e;
 // Clad the retaining return in aligned stone panels. The upper fascia turns
 // the corner above the recessed lower portals. Leave the openings unobstructed.
 function panels(x,z,end,parallelZ,height,start=0,offset=0,depth=.038,pitch=1.368){
  const p=parallelZ?z:x,n=Math.ceil((end-p)/pitch);
  for(let i=0;i<n;i++){
   const w=(end-p)/n,u=p+(i+.5)*w;
   const t=typeof height==='function'?height(u):height;
   for(let j=0;j<7;j++){
    const a=Math.max(start,high-(j+1)*.70),b=Math.min(t,high-j*.70);
    if(b-a<.022)continue;
    const X=parallelZ?x+offset+depth/2:u,Z=parallelZ?u:z+offset+depth/2;
    box(X,(a+b)/2,Z,parallelZ?depth:w-.01,b-a-.012,parallelZ?w-.01:depth,shades[(i+2*j)%5])
   }
  }
 }
 panels(146.355,60.5,158.4,false,high,-.11,0,.053);
 panels(146.35,60.5,107.14,true,high,2.735,.003,.099);
 panels(146.35,87.88,107.14,true,2.735,-.11,.003,.099);
 box(146.41,2.704,74.19,.104,.048,27.38,0x838984);
 box(146.40,high+.036,83.82,.216,.072,46.64,cream);
 box(152.43,high+.036,60.508,11.94,.072,.179,cream);
 box(152.43,.152,60.542,11.95,.307,.061,stone);
 // The two dark portals have a metal reveal beneath narrow projecting hoods.
 for(const z of [63.52,81.62]){
  box(146.448,2.563,z,.165,.033,2.155,0x465053);
  box(146.93,2.699,z,1.249,.029,2.565,0xabb3ae);
  for(const j of [-1,1]){
   box(146.937,2.625,z+j*1.257,1.264,.145,.042,0x636e6b);
   box(146.465,1.308,z+j*1.090,.073,2.455,.063,0x677271)
  }
  box(147.513,2.629,z,.031,.146,2.505,0x6e7774)
 }
 // Outward-facing pale risers and a lipped nosing with a narrow shadow reveal.
 for(let i=0;i<steps.length;i++){
  const {bb:[w,n,e,s],plane:[,,y]}=steps[i],Y=steps[i+1]?.plane[2]??low;
  const d=s-n,z=(n+s)/2;
  box(e+.006,(y+Y)/2,z,.014,y-Y-.009,d-.033,shades[i%5]);
  box(e+.013,y-.021,z,.029,.034,d-.026,0xe5e3da);
  box(e+.015,y-.045,z,.005,.009,d-.044,edge)
 }
 // Narrow dark cross strip immediately before the upper flight.
 box(158.317,high+.006,55.45,.149,.009,9.853,0x4d5050);
 // Horizontal and sloping coping. Follow the existing handrail datum on
 // both sides of each flight. Top stays within the post-foot collision band.
 const runs=[[158.4,high],[162.36,steps[13].plane[2]],[164.2,steps[13].plane[2]],[168.16,low],[170.26,low]];
 for(const dir of [-1,1]){
  const north=dir===-1,z=north?50.4:60.5;
  for(let i=1;i<runs.length;i++){
   const [w,H]=runs[i-1],[e,Y]=runs[i],d=e-w;
   // The steep return conceals the raw full-depth faces between adjacent treads.
   const ts=[w,...steps.map(t=>t.bb[2]).filter(u=>u>w+.001&&u<e-.001),e];
   const prof=x=>H+(x-w)*(Y-H)/d;
   for(let k=1;k<ts.length;k++){
    const x=ts[k-1],u=ts[k],a=prof(x),b=prof(u);
    const q=z+dir*.026;
    const outer=(dx,y)=>[dx,y,q];
    const pts=[outer(x,-.089),outer(u,-.089),outer(u,b+.195),outer(x,a+.195)];
    face(...(north?pts.reverse():pts),0xcac9bf);
    // Hide the former dark stair edge with honed stone in the trim batch.
    const cap=Math.min(a,b)+.149;
    box((x+u)/2,(cap-.045)/2,z+dir*.041,u-x-.004,cap+.045,.045,shades[(i+k)%5])
   }
   const cap=(x,t,h)=>[x,prof(x)+h,z+dir*t];
   face(cap(w,-.084,.207),cap(w,.092,.207),cap(e,.092,.207),cap(e,-.084,.207),cream);
   for(const side of [-.084,.092]){
    face(cap(w,side,.134),cap(e,side,.134),cap(e,side,.207),cap(w,side,.207),0xd0cfc6);
    if(side<0)face(cap(w,side,-.024),cap(e,side,-.024),cap(e,side,.135),cap(w,side,.135),stone)
   }
  }
  for(const [x,y] of [runs[0],runs.at(-1)])box(x,y+.092,z+dir*.004,.021,.226,.176,cream)
 }
 // Use clipped paving fields rather than repeating transverse lines through
 // both door aprons. The small dark rectangle is visible by the red T on 0116.
 const red=0x976961;
 const X=[146.351,147.995,148.265,151.175,151.462,166.51,166.795,171.34,171.64,174.06];
 const Z=[60.52,61.12,61.41,74.83,75.11,78.61,78.91,97.10,97.40,102.78,103.08,106.86];
 function grid(values){
  const xs=[];
  for(let i=1;i<values.length;i++){
   const x=values[i-1],n=Math.ceil((values[i]-x)/.895);
   for(let j=0;j<n;j++)xs.push(x+(values[i]-x)*j/n)
  }
  return [...xs,values.at(-1)]
 }
 const xs=grid(X),zs=grid(Z);
 const paving=[0xcfcdc4,0xceccc3,0xcdcbc2,0xcfcec4,0xcfcdc3];
 // Old baked grass kerbs project 34 mm above grade. Keep the original
 // 24 mm apron clear of both former planters without editing the campus TIN.
 const underlay=(x,z)=>Math.min(1,Math.max(0,Math.min(x-153.3,169.72-x,68.64-z,z-59)));
 const pt=(x,z,a=.024)=>[x,at(x,z)+a+Math.min(.014,.045-a)*underlay(x,z),z];
 const plane=(w,n,e,s,c,a=.024)=>face(pt(w,n,a),pt(w,s,a),pt(e,s,a),pt(e,n,a),c);
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
  const w=xs[i-1],e=xs[i],n=zs[j-1],s=zs[j],x=(w+e)/2,z=(n+s)/2;
  const band=x>X[1]&&x<X[2]||
   (z>Z[1]&&z<Z[2]||z>Z[3]&&z<Z[4])&&x>X[2]&&x<X[6]||
   x>X[5]&&x<X[6]&&z>Z[2]&&z<Z[3]||
   (x>X[3]&&x<X[4]||x>X[7]&&x<X[8])&&z>Z[5]&&z<Z[8]||
   (z>Z[5]&&z<Z[6]||z>Z[7]&&z<Z[8])&&x>X[3]&&x<X[8]||
   z>Z[9]&&z<Z[10]&&x<X[8];
  plane(w,n,e,s,band?red:paving[(29*i+17*j+i*j)%5])
 }
 plane(150.536,74.78,151.532,76.18,0x535455,.032);
 for(const z of [74.84,75.5])plane(150.608,z,151.461,z+.609,0x363c3d,.038);
 // Aerial frame 0116 shows thin ochre outlines inside the lower red perimeter.
 const amber=0xc6ac75;
 for(const x of [151.372,153.696,160.25,162.62])for(let z=62.37;z<78.55;z+=.817){
  plane(x,z,x+.054,Math.min(78.55,z+.817),amber,.039)
 }
 for(const x of [151.372,160.25])plane(x,62.37,x+2.39,62.426,amber,.039)
 // The approach is still walked on the original 22 cross-slope strips.
 // Share their edge elevations on screen instead of exposing dark vertical
 // faces between strips that differ in height by just a few millimetres.
 const ramp=east.filter(t=>t.kind==='ramp').sort((a,b)=>a.bb[1]-b.bb[1]);
 const value=(t,x)=>t.plane[0]*x+t.plane[2];
 for(let k=0;k<ramp.length;k++){
  const seg=ramp[k], [w,n,e,s]=seg.bb;
  function r(x,j){
   const z=j?s:n,near=ramp[k+(j?1:-1)]||seg;
   return [x,(value(near,x)+value(seg,x))/2,z]
  }
  for(let i=0;i<6;i++){
   const a=w+(e-w)*i/6,b=w+(e-w)*(i+1)/6;
   // Keep the walked plane underfoot except for narrow bevels along the seams.
   const stoneTint=((i+(k>>1))%2)?0xc9c7bf:0xc7c5bd;
   const inner=(x,j)=>[x,value(seg,x),j?s-.065:n+.065];
   face(r(a,0),inner(a,0),inner(b,0),r(b,0),stoneTint);
   face(inner(a,0),inner(a,1),inner(b,1),inner(b,0),stoneTint);
   face(inner(a,1),r(a,1),r(b,1),inner(b,1),stoneTint)
  }
  const c=r(e,1),d=r(e,0);
  face(c,d,[e,d[1]-.18,n],[e,c[1]-.18,s],stone);
  for(const j of [0,1])if(j?k===ramp.length-1:k===0){
   const z=j?s:n;
   face(r(w,j),r(e,j),[e,seg.lo,z],[w,seg.lo,z],stone);
   for(let l=0;l<23;l++){
    const x=w+(l+.5)*(e-w)/23,h=value(seg,x);
    box(x,(h-.108)/2,z+(j?.022:-.022),(e-w)/23-.002,h+.092,.053,shades[l%5])
   }
  }
 }
 // One narrow strip of bays is entirely inside the existing paved apron.
 // The opposite row is outside this footprint. No parked cars or site signs.
 const bay=2.464,origin=165.12;
 const fore=39.784,back=44.57;
 for(let i=0;i<5;i++){
  const a=origin+i*bay;
  for(let j=0;j<8;j++){
   const x=a+j*bay/8;
   for(let k=0;k<12;k++){
    const z=fore+(back-fore)*k/12;
    plane(x,z,x+bay/8,z+(back-fore)/12,[0x969690,0x969791,0x9a9992,0x999994,0x9c9b94][(j*3+i+2*k)%5],.030)
   }
  }
  plane(a,fore,a+bay,fore+.048,0xb4a68c,.041);
  plane(a,back-.115,a+bay,back,0xaca99c,.041)
 }
 for(let i=0;i<=5;i++){
  const x=origin+i*bay;
  plane(x-.031,fore+.048,x+.031,back-.115,0xbcae92,.041)
 }
 // Return of the north-facing flight wall. Stop on the existing grade break.
 panels(158.401,39.8,50.4,true,high,.45,.001,.052);
 box(158.402,high+.037,45.1,.157,.071,10.6,cream);

}
