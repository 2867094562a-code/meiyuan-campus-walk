// W02. Positions are in game metres. Match the existing V7 chord grid.
// The central frame transfers the middle roof post above the walk-through.
export const passage45={left:-1.12,right:8.7,front:.61,back:.44,y:2.765,t:.568,head:9.08};
// The public stand has no door leaf. The old polygon midpoint on the
// short north chamfer leads straight into the stepped seating. Anchor the
// approach to the real centre passage, facing in from the pitch.
export function centralPass45(h){
 const edge=2,[x,z]=h.ring[edge],[X,Z]=h.ring[edge+1];
 const dx=X-x,dz=Z-z,length=Math.hypot(dx,dz);
 const u=3.9,t=(h.c[1]+u-z)/dz;
 if(!(t>0&&t<1&&u>passage45.left&&u<passage45.right))throw Error('W02 passage does not meet pitch edge');
 return {...h.door,edge,t,p:[x+t*dx,h.c[1]+u],n:[-dz/length,dx/length]}
}
export function chairColor45(r,j,k){
 // Approximate colour bands from 运动场所_006. Fixed per game seat ID.
 const band=[1,.986,.925,.808,.66,.486,.302,.17,.074,.037,.013,.004,0];
 const center=j>=34&&j<=43;
 const threshold=center&&r>=6&&r<=9?[.39,.27,.21,.17][r-6]:band[r];
 let n=Math.imul((j*2+k+1)^Math.imul(r+19,383),0x45d9f3b);
 n=Math.imul(n^(n>>>16),0x45d9f3b);n=(n^(n>>>16))>>>0;
 return n/4294967296<threshold?((n&1)?0xf0b13b:0xf4bb46):((n&1)?0x188cca:0x2183bf)
}
const memo=new WeakMap();
export function passSchedule45(h){
 if(memo.has(h))return memo.get(h);
 const [cx,cz]=h.c,ring=h.ring;
 function point(u,t){
  const z=cz+u,edges=[];
  for(let i=0;i<ring.length;i++){
   const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length];
   if((b<=z)!==(d<=z))edges.push(a+(z-b)*(c-a)/(d-b))
  }
  const l=Math.min(...edges)+.08,r=Math.max(...edges)-.08;
  return [l+(r-l)*t,z]
 }
 const group=[],{left,right,y,t,head}=passage45;
 function part(u,t,low,high,depth,width,color,legacy=false,solid=true){
  const [x,z]=point(u,t);group.push({x,z,low,high,depth,width,color,legacy,solid})
 }
 for(const u of [left,right])part(u,t,-.07,y,.42,.42,0x556067,true);
 for(let i=0;i<=56;i+=4){
  const u=-69.8+i*147.8/56,s=i/56;
  const high=12.75+6.15*Math.exp(-Math.pow((s-.505)/.184,2))+2*Math.abs((s-.505)*2)**3+3.9*.13+.48*Math.sin(Math.PI*.13)-.27;
  part(u,.13,i===28?head:0,high,.39,.39,0xa7b0b5,true)
 }
 // Intermediate uprights land at the rear rail between the existing
 // posts. At the central transfer wall they start above the passage.
 for(let i=2;i<56;i+=4){
  const u=-69.8+i*147.8/56,s=i/56;
  const high=12.75+6.15*Math.exp(-Math.pow((s-.505)/.184,2))+2*Math.abs((s-.505)*2)**3+3.9*.13+.48*Math.sin(Math.PI*.13)-.27;
  const central=Math.abs(i-28)<4;
  part(u,.13,central?head:0,high,.305,.305,0xdee4e4);
  if(!central)part(u,.13,-.025,.44,.393,.393,0xafb7b7);
  part(u,.13,high-.42,high+.09,.414,.397,0xc9d2d2)
 }
 // Raised back panel with continuous low rail and open space below it.
 const mid=4.1;
 for(const u of [mid-4.85,mid+4.85])part(u,.13,-.06,6.03,.57,.58,0xcbcecc);
 part(mid,.13,5.64,6.16,1.62,15.84,0xa4aeb0);
 part(mid,.13,6.12,head+.095,.52,15.82,0xd3d8d6);
 for(const u of [mid-7.72,mid-3.3,mid+3.3,mid+7.72])part(u,.145,6.14,head+.15,.22,.24,0xb0bcbc);
 for(let i=0;i<=10;i++)part(mid-7.8+i*1.56,.13,head+.1,head+.88,.064,.064,0x425059,false,false);
 part(mid,.13,head+.84,head+.91,.085,15.69,0x425059,false,false);
 // The deck is supported by the two portal posts. The former apron at
 // y=4.22 crossed the bodies on rows 7 and 8. Leave the upper aisle clear.
 const [x0,z0]=point(left,.44),[x1,z1]=point(right,.617);
 group.push({x:(x0+x1)/2,z:(z0+z1)/2,depth:Math.abs(x1-x0)+.265,width:right-left+.54,
  low:y-.021,high:2.839,color:0x9ca6a7,legacy:false,solid:true});
 for(const u of [left,right]){
  // Stepped cheek walls close the exposed ends below the six lowest tiers.
  const span=point(u,1)[0]-point(u,0)[0];
  for(let r=0;r<6;r++){
   const at=.932-.0555*(r+.5),height=.46+.475*r,depth=.0555*span;
   part(u,at,-.09,height-.04,depth+.015,.36,0xb9c3c7);
   part(u,at,height-.04,height+.083,depth+.017,.43,0xe1e5e5);
  }
  part(u,.588,-.09,2.823,.96,.39,0x849499);
  part(u,.411,-.08,2.726,span*.302,.36,0x86939a);
  part(u,t,-.04,.32,.55,.57,0xaeb4b0);
  part(u,t,y-.26,y,.68,.68,0xb8c0bc);
 }
 part((left+right)/2,.608,2.48,2.841,.37,right-left+.82,0xc2cacb);
 // A single warm strip visible inside the portal on 运动场所_006.
 // Housing sits against the bottom of the existing deck. No point light.
 part(3.79,.518,2.666,y-.017,.226,2.47,0x48555a);
 part(3.79,.518,2.632,2.668,.155,2.26,0xffeaba);
 group[group.length-1].diffuser=true;
 // Keep the inlay 5 mm above the +.012 structural slab.
 // Floor strips under the cover. A darker middle simulates indirect light.
 for(let i=0;i<17;i++){
  const at=.222+i*.04,span=point(3.79,1)[0]-point(3.79,0)[0];
  const y=i<4||i>12?0x989892:i<6||i>10?0x818683:0x737d7b;
  part(3.79,at,-.065,.017,span*.04-.009,right-left-.37,y,false,false);
 }

 // W02 centre. Only the existing low cheek walls carry the inclined rails.
 // Stop in front of the seventh row. Its standing aisle crosses the portal.
 const rail=0x344552,cap=0xd0d5d2;
 for(const u of [left,right]){
  const toe=point(u,.932)[0],end=point(u,.634)[0],length=toe-end;
  const crest=x=>.837+(toe-x)*2.31/length;
  const run=(width,low,high,color)=>{
   group.push({x:(toe+end)/2,z:cz+u,depth:length,width,
    low:crest((toe+end)/2)+low,high:crest((toe+end)/2)+high,
    slope:-2.31/length,color,solid:true})
  };
  run(.438,-.842,0,0xacb8bd);
  run(.461,-.036,.041,cap);
  run(.074,.472,.54,rail);
  for(let n=0;n<=6;n++){
   const x=end+.046+(length-.092)*n/6,y=crest(x);
   group.push({x,z:cz+u,depth:.057,width:.06,low:y+.013,high:y+.493,color:rail,solid:true});
   group.push({x,z:cz+u,depth:.11,width:.116,low:y+.036,high:y+.082,color:0x586769,solid:true})
  }
  // Recessed wall finish within the existing footprint at the lower opening.
  const sign=u===left?1:-1;
  for(let i=0;i<4;i++){
   const z=cz+u+sign*.182,x=point(u,.335+i*.061)[0];
   group.push({x,z,depth:.054,width:.023,low:.049,high:2.701,color:0x536370,solid:true})
  }
 }
 // Keep the V9 stair and tier heights. Edge strips follow the actual chord,
 // even at the narrower ends. No raised lips across transverse exits.
 const step=139.3/80;
 const laneX=(u,r)=>{
  const t=.932-.0555*r;
  return point(u,t)[0]+.28*Math.hypot(1,(point(u+.018,t)[0]-point(u-.018,t)[0])/.036)
 };
 for(let j=0;j<=77;j+=11){
  const a=-66.4+j*step+.044,b=a+step-.088;
  for(let i=1;i<=39;i++){
   const r=-1+i/3,Y=i<=3?i*.46/3:.46+(i-3)*.475/3,A=laneX(a,r),B=laneX(b,r);
   const dark=i>17&&i<27&&j>0&&j<77;
   group.push({x:(A+B)/2-.035,z:cz+(a+b)/2,depth:.058,width:b-a,
    low:Y+.003,high:Y+.011,skew:B-A,color:dark?0x687985:0x8c9695,solid:false});
   const h=(i<=3?.46:.475)/3;
   group.push({x:(A+B)/2+.002,z:cz+(a+b)/2,depth:.009,width:b-a,
    low:Y-h+.005,high:Y+.004,skew:B-A,color:dark?0x5b6a78:0x9ca6a7,solid:false});
  }
 }
 // At each side of the upper stair, short cheek segments terminate at
 // every row mouth. No continuous wall can cross these standing aisles.
 // Omit cheeks at j=11 where the adjacent transverse lanes are too narrow.
 for(const j of [22,33,44,55,66]){
  for(const dir of [-1,1]){
   const u=-66.4+(j+(dir>0?1:0))*step+dir*.035;
   for(let r=6;r<=9;r++){
    const x=point(u,.932-r*.0555)[0]-.278,y=.46+r*.475,z=cz+u;
    group.push({x,z,depth:.354,width:.094,low:y-.027,high:y+.596,color:0x9cabae,solid:true});
    group.push({x,z,depth:.382,width:.116,low:y+.556,high:y+.636,slope:-.265,color:cap,solid:true});
    for(const s of [-.14,.14])group.push({x:x+s,z,depth:.042,width:.049,low:y+.536,high:y+.887-.265*s,color:rail,solid:true});
    group.push({x,z,depth:.382,width:.062,low:y+.845,high:y+.901,slope:-.265,color:rail,solid:true})
   }
  }
 }
 memo.set(h,group);return group
}
export function standBarrier45(S){
 const h=S.layout.find(a=>a.id==='W02');if(!h)return null;
 const [l,b,r,d]=h.bb,parts=passSchedule45(h).filter(v=>v.solid);
 return ([x,z],y,H,R)=>{
  if(x<l-1||x>r+1||z<b-1||z>d+1)return false;
  for(const q of parts){
   const delta=q.slope?Math.max(-q.depth/2,Math.min(q.depth/2,x-q.x))*q.slope:0;
   if(y>=q.high+delta-.001||y+H<q.low+delta+.001)continue;
   const du=Math.max(0,Math.abs(x-q.x)-q.depth/2),dv=Math.max(0,Math.abs(z-q.z)-q.width/2);
   if(du*du+dv*dv<R*R)return true
  }
  return false
 }
}
export function standPanels45(T,h){
 const parts=passSchedule45(h).filter(p=>!p.legacy),positions=[],colors=[];
 const box=new T.BoxGeometry().toNonIndexed(),v=box.attributes.position;
 for(const a of parts){
  if(a.diffuser)continue;
  const color=new T.Color(a.color);
  for(let i=0;i<v.count;i++){
   positions.push(a.x-h.c[0]+a.depth*v.getX(i)+(a.skew||0)*v.getZ(i),(a.low+a.high)/2+(a.high-a.low)*v.getY(i)+(a.slope||0)*a.depth*v.getX(i),a.z-h.c[1]+a.width*v.getZ(i));
   colors.push(color.r,color.g,color.b)
  }
 }
 box.dispose();const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();g.computeBoundingSphere();
 const panel=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.82}));
 panel.name='W02 / 中央背墙与下穿梁';panel.userData.artReturn=true;
 const a=parts.find(p=>p.diffuser);
 const lens=new T.Mesh(new T.BoxGeometry(a.depth,a.high-a.low,a.width),
  new T.MeshBasicMaterial({color:a.color,toneMapped:false}));
 lens.name='W02 / 下穿口灯罩';
 lens.position.set(a.x-h.c[0],(a.low+a.high)/2,a.z-h.c[1]);
 lens.userData.artReturn=true;panel.add(lens);
 g.addEventListener('dispose',()=>{lens.geometry.dispose();lens.material.dispose()});
 panel.castShadow=true;panel.receiveShadow=true;return panel
}
