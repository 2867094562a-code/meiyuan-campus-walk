// Chair exits are local to this room. Resolve a side exit against furniture
// only after every item and wall is present. The live controller still checks
// doors, other occupants, headroom and floor height when the player stands.
export function fitChairExits45(seats,cols){
 for(const s of seats){
  if(!s.exits?.length)continue;
  const y=s.floorY??0,x=s.x,z=s.z;
  const near=cols.filter(k=>k.y0<y+1.72-.008&&k.y1>y+.012&&
   Math.hypot(k.x-x,k.z-z)<1.96+(k.r??Math.hypot(k.w,k.d)/2));
  const axes=near.map(k=>[k,Math.cos(k.yaw||0),Math.sin(k.yaw||0)]);
  const clear=(a,b,leaving=false)=>{
   for(const [k,c,d] of axes){
    if(leaving&&(k.id===(s.colliderId??s.id)||k.y0>=y+1.10))continue;
    const u=a-k.x,v=b-k.z;
    const gap=k.shape==='circle'?Math.hypot(u,v)-k.r:
      Math.hypot(Math.max(0,Math.abs(u*c-v*d)-k.w/2),Math.max(0,Math.abs(u*d+v*c)-k.d/2));
    if(gap<(leaving?.304:.306))return false;
   }
   return true;
  };
  for(let i=0;i<s.exits.length;i++){
   const [a,b]=s.exits[i];
   if(clear(a,b)&&Array.from({length:13},(_,j)=>(j+1)/14).every(t=>clear(x+(a-x)*t,z+(b-z)*t,true)))continue;
   const theta=Math.atan2(b-z,a-x);
   let best=null,cost=Infinity;
   for(let j=0;j<48;j++){
    const angle=theta+Math.PI/24*(j%2?(j+1)/2:-j/2);
    for(const r of [.81,.92,.73,1.06,1.2,1.34]){
     const u=x+r*Math.cos(angle),v=z+r*Math.sin(angle);
     const score=Math.hypot(a-u,b-v)+.14*Math.abs(r-.86);
     if(score>=cost||!clear(u,v)||s.exits.some(([X,Z],n)=>n!==i&&Math.hypot(u-X,v-Z)<.205))continue;
     let free=true;
     for(let k=1;k<14;k++)if(!clear(x+(u-x)*k/14,z+(v-z)*k/14,true)){free=false;break}
     if(free){cost=score;best=[u,v]}
    }
   }
   if(best)s.exits[i]=best;
  }
 }
}
