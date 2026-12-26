// L01 atrium. The photographs show long stairs with two flat intermediate
// landings, pale balusters, timber stringers and a continuous gallery edge.
// Their exact orientation, storey assignment and rise count are estimated.
const width=2.48, extent=10.6, inner=extent-width, mids=3.31;
const run=(2*inner-2*mids)/3, steps=8;
const frames=[
 {to:(s,r)=>[r-extent,-s],from:(x,z)=>[-z,x+extent],angle:Math.PI/2},
 {to:(s,r)=>[s,r-extent],from:(x,z)=>[x,z+extent],angle:0},
 {to:(s,r)=>[extent-r,s],from:(x,z)=>[z,extent-x],angle:-Math.PI/2}
];
// Square corners are shared. Side k is measured in the rotated gallery frame.
const openings=[[1,0,-1],[2,3,-1],[2,2,1],[3,2,-1],[3,1,1],[4,1,-1]];
export function highStairs45(levels){
 const wings=frames.map((frame,i)=>{
  const a=levels[i+1],b=levels[i+2],dy=(b-a)/3,parts=[];
  for(let j=0;j<3;j++){
   const start=-inner+j*(run+mids),end=start+run,y=a+j*dy;
   parts.push({start,end,y,delta:dy});
   if(j<2)parts.push({start:end,end:end+mids,y:y+dy,delta:0})
  }
  function level(s){
   if(s<=-inner)return a;
   for(const p of parts)if(s<=p.end){
    if(!p.delta)return p.y;
    return p.y+p.delta*Math.ceil((s-p.start)*steps/run-1e-8)/steps
   }
   return b
  }
  return {...frame,a,b,level,parts}
 });
 function support(x,z,y){
  if(Math.max(Math.abs(x),Math.abs(z))>extent+1e-5)return 0;
  for(const w of wings){
   if(y<w.a-.241)continue;
   const [s,r]=w.from(x,z);
   if(r<0||r>width)continue;
   const h=w.level(s);
   if(h<=y+.24)return h
  }
  return 0
 }
 function blocked(x,z,y,H,r){
  if(y+H<wings[0].a-.49||y>wings[2].b+1.15)return false;
  const pad=r+.064;
  for(const [i,w] of wings.entries()){
   const [s,t]=w.from(x,z);
   if(t< -pad||t>width+pad||Math.abs(s)>extent+pad)continue;
   const h=w.level(s);
   // Match the shallower trim over the occupied reading landing.
   const thin=i===0&&s<=w.parts[0].end;
   if(y+H<=h-(thin?.206:.50)||y>=h+1.15)continue;
   const start=i===0?-extent:-inner,end=i===2?extent:inner;
   // Keep headroom on the reading mezzanine below the first landing.
   if(y<h-.244&&t>=0&&t<=width&&Math.abs(s)<=extent&&y+H>h-.206)return true;
   if(Math.abs(t-width)<pad&&s>=start-pad&&s<=end+pad)return true;
   if(Math.abs(t)<pad&&Math.abs(s)<inner+pad)return true
  }
  return false
 }
 function spans(i,side,base){
  for(const [floor,wall,d] of openings)if(i===floor&&wall===side)
   return base.map(([a,b])=>d>0?[a,Math.min(b,inner)]:[Math.max(a,-inner),b]).filter(([a,b])=>b>a);
  return base
 }
 return {wings,support,blocked,spans,width,inner}
}

export function buildHighStairs45(q,box){
 const ash=0xa77547,oak=0xc48a53,tip=0xe4b17a,white=0xe5e6e2,stone=0xb4b5ae;
 const wings=q.high.wings;
 for(const [i,w] of wings.entries()){
  function place(u,v,h,L,W,H,color,tilt=0){
   const [x,z]=w.to(u,v);
   box(x,h,z,L,H,W,color,w.angle,0,'solid',tilt)
  }
  function edge(left,right,y,delta,v,thin=false){
   const a=Math.atan2(delta,right-left),len=Math.hypot(right-left,delta),u=(left+right)/2,h=y+delta/2;
   const beam=(offset,b,d,c)=>place(u,v,h+offset,len+.012,b,d,c,a);
   beam(thin?-.08:-.208,.123,thin?.238:.50,oak);
   beam(.048,.141,.062,tip);
   if(!thin)beam(-.441,.153,.041,ash);
   beam(.163,.05,.042,white);
   beam(1.076,.079,.067,white);
   const n=Math.ceil((right-left)/.137);
   for(let j=0;j<n;j++){
    const f=j/n;
    place(left+(right-left)*f,v,y+delta*f+.57,j%8?.022:.047,.045,1.005,white)
   }
  }
  // A thin slab over the existing bookcase instead of a deep beam over the reader.
  for(const sign of i===0?[-1,1]:[1]){
   const y=sign<0?w.a:w.b;
   place(sign*(inner+width*.5),width*.5,y-.09,width,width,.18,stone);
   if(i===0&&sign===-1)edge(-extent,-inner,y,0,width,true);
   if(i===2)edge(inner,extent,y,0,width)
  }
  for(const {start:a,end:b,y,delta:d} of w.parts){
   const len=b-a,mid=(a+b)/2;
   if(d){
    const angle=Math.atan2(d,len),slope=Math.hypot(d,len);
    place(mid,width/2,y+d/2-.096/Math.cos(angle),slope,width-.046,.192,0xe3e0d6,angle);
    for(let j=0;j<steps;j++){
     const x=a+j*len/steps,height=y+(j+1)*d/steps;
     place(x+len/(2*steps),width/2,height-.092,len/steps,width-.09,.184,stone);
     place(x+.011,width/2,height-.013,.035,width-.1,.025,0xd6d9d7);
     place(x+.051,width/2,height+.001,.023,width-.112,.003,0x666c70)
    }
   }else{
    place(mid,width/2,y-.104,len,width,.208,stone);
    for(let j=1;j<5;j++)place(a+j*len/5,width/2,y,.009,width-.11,.002,0x92908a)
   }
   for(const v of [0,width])edge(a,b,y,d,v,i===0&&a< -inner+.01)
  }
 }
}
