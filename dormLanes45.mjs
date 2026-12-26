// Dormitory courts only. Coordinates are on the playable terrain. A lane has
// two swinging panels and shares its cabinet with the neighbouring lane.
const rows=[
 // court, anchor building, centre X,Z, axis angle, pedestrian lanes
 ['松苑西','D11',261.00,-215.86,0,2],
 ['松苑东','D11',270.33,-215.86,0,2],
 ['竹苑西','D04',121.655,-209.33,0,1],
 ['竹苑东','D04',128.85,-209.33,0,1],
 ['梅苑西','D17',428.753857,-247.700225,Math.atan2(.336049992637,.941844149766),1],
 ['梅苑东','D17',437.597773,-244.544715,Math.atan2(.336049992637,.941844149766),1],
 ['菊苑北','N10',98.11,-81.55,-Math.PI/2,2],
 ['菊苑南','N10',98.11,-78.02,-Math.PI/2,2],
 ['兰苑西','N01',138.40,-159.12,Math.PI/2,4],
];
const memory=new WeakMap();
export const pitch45=1.15,half45=.106,hinge45=.444,arm45=.433;
const limit=1.557,th=.012;
function panelGap(u,v,a,r){
 const c=Math.cos(a),s=Math.sin(a);
 for(const i of [-1,1]){
  const x=hinge45-i*u;
  const p=x*c+v*s,q=v*c-x*s;
  if(Math.hypot(Math.max(0,-p,p-arm45),Math.max(0,Math.abs(q)-th))<r)return true;
 }
 return false;
}
export function dormLanes45(S){
 if(!S?.grade22?.at)return null;
 if(memory.has(S))return memory.get(S);
 const banks=[],lanes=[],grade=S.grade22.at;
 for(const [name,id,x,z,angle,n] of rows){
  if(!S.layout.some(h=>h.id===id))continue;
  const c=Math.cos(angle),s=Math.sin(angle);
  const point=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
  const local=(X,Z)=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
  const bodies=[],bank={name,id,x,z,angle,point,local,bodies,lanes:[],reach:n*pitch45/2+1.1};
  for(let j=0;j<=n;j++){
   const u=(j-n/2)*pitch45;
   bodies.push({u,xz:point(u,0),y:0});
   if(j===n)continue;
   const a=u+pitch45/2;
   const l={bank,key:name+'-'+(j+1),u:a,y:0,a:0,hold:0,dir:0,openings:0,xz:point(a,0)};
   lanes.push(l);bank.lanes.push(l)
  }
  banks.push(bank)
 }
 if(!banks.length)return null;
 // Support is resolved once at assembly. Physics uses height relative to
 // the terrain and rendering uses the same surface in world space.
 function fit(support){
  for(const b of banks)for(const k of [...b.bodies,...b.lanes])k.y=grade(...k.xz)+support(k.xz,0)
 }
 fit(()=>0);
 function blocked([x,z],y,H=1.72,r=.30){
  for(const b of banks){
   if(Math.abs(x-b.x)>b.reach||Math.abs(z-b.z)>b.reach)continue;
   const [u,v]=b.local(x,z);
   if(Math.abs(v)>.64+r)continue;
   const Y=y+grade(x,z);
   for(const k of b.bodies){
    const h=Y-k.y,du=Math.abs(u-k.u);
    if(h+H<=-.10||du>half45+r)continue;
    if(h<1.01&&Math.hypot(Math.max(0,du-.023),Math.max(0,Math.abs(v)-.542))<r+.083)return true;
    if(h<1.51&&h+H>1.00&&Math.hypot(Math.max(0,du-.076),Math.max(0,Math.abs(Math.abs(v)-.309)-.079))<r)return true;
   }
   for(const k of b.lanes)if(Math.abs(u-k.u)<.84&&Y<k.y+.886&&Y+H>k.y+.155&&panelGap(u-k.u,v,k.a,r))return true
  }
  return false
 }
 function advance(me,dt,other=[],mark=()=>{}){
  if(!(dt>0))return;
  dt=Math.min(dt,.2);
  const actors=other.length?[me,...other]:[me];
  for(const b of banks){
   if(!b.busy&&!actors.some(p=>p&&Math.abs(p.x-b.x)<b.reach+2&&Math.abs(p.z-b.z)<b.reach+2))continue;
   b.busy=false;
   const near=[];
   for(const p of actors){
    if(!p||!Number.isFinite(p.y))continue;
    const [u,v]=b.local(p.x,p.z);
    if(Math.abs(u)>b.reach||Math.abs(v)>2.4)continue;
    near.push({u,v,y:grade(p.x,p.z)+p.y,h:p.bodyHeight??1.72,r:p.radius??.30})
   }
   for(const k of b.lanes){
    const inWay=near.filter(p=>Math.abs(p.u-k.u)<.88&&p.y<k.y+.90&&p.y+p.h>k.y+.14);
    const approaching=inWay.find(p=>Math.abs(p.u-k.u)<.53&&Math.abs(p.v)<2.24);
    if(approaching){
     if(!k.dir){k.dir=approaching.v<0?1:-1;k.openings++}
     k.hold=.58;
    }else k.hold=Math.max(0,k.hold-dt);
    if(!k.dir)continue;
    const goal=k.hold>0?limit*k.dir:0;
    const old=k.a;
    // A tip travels less than 1 cm per substep, including at a slow frame rate.
    const speed=goal?6.1:3.1,n=Math.ceil(dt*speed/.02);
    for(let j=0;j<n&&goal!==k.a;j++){
     const a=k.a+Math.sign(goal-k.a)*Math.min(Math.abs(goal-k.a),dt*speed/n);
     if(inWay.some(p=>panelGap(p.u-k.u,p.v,a,p.r+.006))){
      if(!goal)k.hold=.58;
      break
     }
     k.a=a
    }
    if(k.a===0&&!k.hold)k.dir=0;
    if(k.dir)b.busy=true;
    if(old!==k.a)mark(k)
   }
  }
 }
 const value={banks,lanes,fit,advance,blocked};memory.set(S,value);return value
}
