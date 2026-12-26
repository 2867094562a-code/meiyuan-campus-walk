// Northwest of 学为成人. DJI_0116 3.87, 8.40 s and DJI_0115 15.48 s.
// The short pale return descends into the lake spur, NOT across the through walk.
// World-space fit of the existing V18-DK bends. The V22 base curbs reach 34 mm.
const X=91.66584184,Z=192.26351240,C=.8277808988,D=.5610514982;
const half=2.40,first=.32,pitch=.44,rise=.106,low=.044,reach=6.40;
const wingSlope=.204571042665,depth=4.286982838193,westDepth=6.271058610804;
const deck=i=>low+(4-i)*rise;
const world=([u,v,y])=>[X+C*u+D*v,y,Z+D*u-C*v];
const smooth=t=>t*t*(3-2*t);
const joins=[0,.12,.28,.45,.62,.78,.9,1];
const courses=[0,.13,.27,.41,.56,.71,.86,1];
const granite=[0xc7c6be,0xcac8c1,0xc5c4bd,0xc8c7c0];
const ramp=[0xb8bcba,0xbabdbb,0xbac0bc,0xb9bfbb];
const side=0x9c9b92;
const west=(j,t)=>{
 const w=j/8;
 return [half*(2*w-1),-(westDepth+(depth-westDepth)*w)*(1-t),low+4*rise*smooth(t)]
};
const east=(w,t)=>[half+w*reach,wingSlope*w*reach-depth*(1-t),low+4*rise*smooth(t)*(1-smooth(w))];
const faces=[],support=[];
function panel(a,b,c,d,color,walk=true){
 faces.push([world(a),world(b),world(c),world(d),color]);
 if(!walk)return;
 // Identical diagonal to landings22.face(). Calculate collision from these exact
 // triangles, including the splayed joint where the two approach slopes meet.
 for(const [p,q,r] of [[a,b,c],[a,c,d]]){
  const u=q[0]-p[0],v=q[1]-p[1],m=r[0]-p[0],n=r[1]-p[1];
  const f=1/(u*n-m*v);
  support.push({x:p[0],z:p[1],y:p[2],au:n*f,av:-m*f,bu:-v*f,bv:u*f,
   ya:q[2]-p[2],yb:r[2]-p[2],l:Math.min(p[0],q[0],r[0]),h:Math.max(p[0],q[0],r[0]),
   a:Math.min(p[1],q[1],r[1]),b:Math.max(p[1],q[1],r[1])})
 }
}
function edge(a,b,color=side){
 panel(b,a,[a[0],a[1],-.05],[b[0],b[1],-.05],color,false)
}
// Keep the two original grey paths connected, with no steps across the red walk.
for(let j=1;j<joins.length;j++){
 const a=joins[j-1],b=joins[j];
 for(let i=0;i<8;i++){
  panel(west(i,a),west(i+1,a),west(i+1,b),west(i,b),ramp[(i*3+j)%4]);
  if(j===1)edge(west(i,a),west(i+1,a))
 }
 edge(west(0,b),west(0,a));
 for(let i=1;i<courses.length;i++){
  const u=courses[i-1],v=courses[i];
  panel(east(u,a),east(v,a),east(v,b),east(u,b),ramp[(i+j*3)%4]);
  if(j===1)edge(east(u,a),east(v,a));
  if(j===joins.length-1)edge(east(v,b),east(u,b))
 }
 edge(east(1,a),east(1,b))
}
for(let i=0;i<=4;i++){
 const y=deck(i),v=i?first+(i-1)*pitch:0,w=first+i*pitch;
 const lines=i===4?[v,w]:[v,w-.065,w-.043,w];
 for(let k=1;k<lines.length;k++){
  const a=lines[k-1],b=lines[k];
  for(let j=0;j<8;j++){
   const l=half*(j/4-1),r=half*((j+1)/4-1);
   const color=k===2?0x928e85:k===3?0xdddcd5:granite[(j+3*i)%4];
   panel([l,a,y],[r,a,y],[r,b,y],[l,b,y],color)
  }
  edge([-half,b,y],[-half,a,y]);edge([half,a,y],[half,b,y])
 }
 for(let j=0;j<8;j++){
  const l=half*(j/4-1),r=half*((j+1)/4-1);
  if(i<4)panel([l,w,y],[r,w,y],[r,w,deck(i+1)],[l,w,deck(i+1)],0x98978f,false);
  else edge([r,w,y],[l,w,y])
 }
}
export function stoneDockLevel45(S,x,z){
 if(x<86.13||x>99.84||z<189.09||z>199.73)return 0;
 const u=(x-X)*C+(z-Z)*D,v=(x-X)*D-(z-Z)*C;
 for(const t of support){
  if(u<t.l-1e-7||u>t.h+1e-7||v<t.a-1e-7||v>t.b+1e-7)continue;
  const dx=u-t.x,dz=v-t.z,a=t.au*dx+t.av*dz,b=t.bu*dx+t.bv*dz;
  if(a>=-1e-7&&b>=-1e-7&&a+b<=1+1e-7)return Math.max(0,t.y+t.ya*a+t.yb*b-S.grade22.at(x,z))
 }
 return 0
}
export function drawStoneDock45(S,face){
 for(const [a,b,c,d,tint] of faces)face(a,b,c,d,tint)
}
