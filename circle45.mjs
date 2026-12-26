// Local u follows the road to the east, v points across it to the grey plaza.
// Inventory 359–364, DJI_0281 6/23 s, DJI_0124 8 s, DJI_0284 25 s.
// Lengths are fitted to the existing court and the terrain, not surveyed values.
const memo=new WeakMap();
export function circle45(S){
 if(memo.has(S))return memo.get(S);
 const q=S.court22,G=S.grade22;if(!q||!G)return null;
 const {center:[x,z],angle,aperture:[rx,rz],deck:top}=q;
 const H=G.at(x,z),c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
 const world=(u,v)=>[x+c*u-s*v,z+s*u+c*v],uv=([X,Z])=>[c*(X-x)+s*(Z-z),c*(Z-z)-s*(X-x)];
 const ground=(u,v)=>G.at(...world(u,v))-H;
 const sides=[-1,1],deckX=22,deckZ=21.14,inner=15.5,outer=17.7,toe=36.6,bed=9.8;
 // Two straight staircases. The upper two runs appear longer in DJI_0124.
 // Shared 0.30 m treads and a pair of full-width 1.60 m rest landings.
 const flights=sides.map(k=>{
  const v=k*(inner+outer)/2,base=ground(toe,v)+.025,rise=(top-base)/38;
  const runs=[],steps=[];
  let u=toe,y=base;
  for(const n of [10,14,14]){
   const start=u,Y=y;
   for(let i=0;i<n;i++){
    const lo=u-.30;
    y+=rise;steps.push({a:lo,b:u,y});u=lo
   }
   runs.push({a:u,b:start,y,Y:Y+rise});
   if(runs.length!==3){steps.push({a:u-1.60,b:u,y,rest:true});u-=1.60}
  }
  steps.at(-1).a=deckX;
  const level=u=>steps.find(t=>u>=t.a-1e-8)?.y??top;
  return {k,v,base,rise,runs,steps,level}
 });
 // Keep the four existing abutments. The ends refer to exterior wall lines,
 // without inferring a new interior path or floor in adjacent buildings.
 const arms=[];
 for(const k of sides)for(const d of sides){
  const [X,Z]=k<0?(d<0?[-15.1,-39.14]:[29.44,-27.45]):d<0?[-21.35,38.93]:[21,25.75];
  const a=18.55*d,b=deckZ*k,h=2.36;
  arms.push({a,b,X,Z,h,k,d,at:v=>a+(X-a)*(v-b)/(Z-b)})
 }
 // DJI_0281 6/12/17 s: the straight SW bridge has a short west branch.
 const spur={arm:arms.find(a=>a.k>0&&a.d<0),start:-32.12,v0:30.59,v1:35.21,
  west:-38.13,north:29.87,south:35.92};
 const branch=(u,v)=>v>=spur.v0&&v<=spur.v1&&u>=spur.start&&u<=spur.arm.at(v)-spur.arm.h;
 const room=[[5.35,14.14],[7.98,11.87],[10.82,10.15],[17.72,10.15],[17.72,19.64],[5.35,19.64]];
 function inside(u,v,r){
  if(u<5.35-r||u>17.72+r||v<10.15-r||v>19.64+r)return false;
  for(let i=0;i<2;i++){
   const [a,b]=room[i],[d,e]=room[i+1];
   if((d-a)*(v-b)-(e-b)*(u-a)<-r*Math.hypot(d-a,e-b))return false
  }
  return true
 }
 const posts=Array.from({length:24},(_,i)=>{
  const t=i*Math.PI/12;return [(rx+1.71)*Math.cos(t),(rz+1.71)*Math.sin(t)]
 });
 const near=([a,b])=>Math.abs(a-x)<54&&Math.abs(b-z)<54;
 const onDeck=(u,v)=>branch(u,v)||Math.abs(u)<=deckX&&Math.abs(v)<=deckZ||
  arms.some(a=>a.k*v>=deckZ&&a.k*v<=a.k*a.Z&&Math.abs(u-a.at(v))<=a.h);
 const hole=(u,v,r=0)=>(u/(rx+r))**2+(v/(rz+r))**2<1;
 function surface(p,y){
  if(!near(p))return 0;
  const [u,v]=uv(p),w=Math.abs(v),g=G.at(...p)-H;
  if(u>=deckX&&u<=toe&&w>=inner&&w<=outer)
   return Math.max(0,flights[+(v>0)].level(u)-g);
  // Ground traffic must never be raised to the deck.
  if(y+g<top-.245||!onDeck(u,v)||hole(u,v))return 0;
  return top-g
 }
 function blocked(p,y,h=1.72,r=.3){
  if(!near(p))return false;
  const [u,v]=uv(p),a=Math.abs(u),w=Math.abs(v),Y=y+G.at(...p)-H;
  const upper=Y>top-.5;
  if(u<spur.start+r+.081&&u>spur.west-r&&v>spur.north-r&&v<spur.south+r&&Y<top+3.85)return true;
  if(u>=deckX-r&&u<=toe+r&&w>=bed-r&&w<=outer+r){
   if(w<=inner+r+.048||w>=outer-r-.075)return true;
   if(u>=deckX&&u<=toe&&flights[+(v>0)].level(u)>Y+.24)return true
  }
  if(!upper){
   if(Y<top-.62&&inside(a,w,r+.045))return true;
   if(Y+h>top-.63&&Y<top-.5&&onDeck(u,v)&&!hole(u,v))return true;
   return false
  }
  if(Y>top+4.2)return false;
  const edge=r+.064;
  if(a<=deckX+.4&&w<=deckZ+.4){
   if(hole(u,v,edge+.08)&&!hole(u,v,-edge))return true;
   if(posts.some(([a,b])=>(u-a)**2+(v-b)**2<(r+.135)**2))return true;
   if(a>=deckX-edge&&!(u>0&&w>inner+edge&&w<outer-edge))return true;
   if(w>=deckZ-edge&&!arms.some(t=>t.k*v>0&&Math.abs(u-t.a)<t.h-edge))return true
  }
  if(v>spur.v0-edge&&v<spur.v1+edge&&u>=spur.start-edge&&u<=spur.arm.at(v)-spur.arm.h+edge){
   if(v<spur.v0+edge||v>spur.v1-edge||u<spur.start+edge+.077)return true;
  }
  if(w>deckZ){
   for(const t of arms){
    if(t.k*v<0||t.d*u<0||w>Math.abs(t.Z)+.4)continue;
    if(t===spur.arm&&u<t.at(v)&&v>=spur.v0+edge&&v<=spur.v1-edge)continue;
    const gap=Math.abs(u-t.at(v));
    if(gap<=t.h+.6&&(gap>t.h-edge||w>Math.abs(t.Z)-edge))return true
   }
  }
  return false
 }
 const plan={q,H,world,uv,ground,inner,outer,toe,bed,deckX,deckZ,flights,arms,spur,posts,room,surface,blocked};
 memo.set(S,plan);return plan
}
