// D21: 航拍湄园_020 (44), DJI_0124 (327) at 18.4 s.
// Only street elevation and massing are observed. Keep the fitted four
// playable floors, shortening only the top footprint ahead of the game room.
const cut=24.45;
export function kaiTop45(P){
 const [a,b]=P,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(a[1]-b[1])/L,(b[0]-a[0])/L];
 const z=p=>(p[0]-a[0])*n[0]+(p[1]-a[1])*n[1];
 function at(i,j){const s=P[i],e=P[j],t=(cut-z(s))/(z(e)-z(s));return s.map((v,k)=>v+t*(e[k]-v))}
 return [...P.slice(0,4),at(3,4),at(0,7)]
}
export function kaiWalls45(h,walls){
 const R=kaiTop45(h.ring),cap=h.levelYs[3];
 return [...walls.map(([a,b,y,Y])=>[a,b,y,Math.min(cap,Y)]),...R.map((a,i)=>[a,R[(i+1)%R.length],cap,h.height])]
}
export function buildKaiSouth45(T,h){
 const root=new T.Group(),step=3.35,roof=3*step,H=4*step,B=5*step;
 root.name='V7_DORM_D21';root.position.set(h.c[0],0,h.c[1]);
 const P=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]),U=kaiTop45(P),front=[U[4],...P.slice(4),U[5]];
 function edge(a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),c=dx/L,s=dz/L;
  return {L,p:(x,d)=>[a[0]+x*c-d*s,a[1]+x*s+d*c],u:q=>(q[0]-a[0])*c+(q[1]-a[1])*s}
 }
 const {p}=edge(P[0],P[1]);
 const stone=0xe5d6bf,ash=0xd8c7af,ivory=0xf4f1e9,cutEdge=0xcabbaa,metal=0x828d96,alu=0xb3bcc2,slate=0x465566;
 const pools={body:[[],[]],metal:[[],[]],glass:[[],[]]},colors=new Map();
 const point=([x,z],y)=>[x,y,z];
 function triangle(type,c,a,b,d){
  if(!colors.has(c))colors.set(c,new T.Color(c));
  const [pos,cl]=pools[type],color=colors.get(c);
  pos.push(...a,...b,...d);for(let k=0;k<3;k++)cl.push(color.r,color.g,color.b)
 }
 function volume(path,lo,hi,c,type='body',lid=c){
  if(!(hi-lo>.0001))throw Error('D21 zero height');
  const bottom=path.map(q=>point(q,lo)),top=path.map(q=>point(q,hi));
  const tri=T.ShapeUtils.triangulateShape(path.map(q=>new T.Vector2(...q)),[]);
  if(!tri.length)throw Error('D21 invalid outline');
  for(const [i,j,k]of tri){triangle(type,lid,top[k],top[j],top[i]);triangle(type,c,bottom[i],bottom[j],bottom[k])}
  for(let i=0;i<path.length;i++){
   const j=(i+1)%path.length;
   triangle(type,c,bottom[i],top[i],top[j]);triangle(type,c,bottom[i],top[j],bottom[j])
  }
 }
 function box(e,l,r,d,D,y,Y,c,type){
  if(r-l<.001||D-d<.001||Y-y<.001)return;
  volume([e.p(l,d),e.p(r,d),e.p(r,D),e.p(l,D)],y,Y,c,type)
 }
 const pinset=new Set();
 function railway(path,y,h=.965,closed=false){
  for(let k=0;k<path.length-(closed?0:1);k++){
   const a=path[k],b=path[(k+1)%path.length],e=edge(a,b),L=e.L;
   if(L<.015)continue;
   box(e,-.014,L+.014,-.042,.042,y+h-.043,y+h+.024,metal,'metal');
   box(e,0,L,-.032,.032,y+.032,y+.097,alu,'metal');
   box(e,.01,L-.01,-.014,.014,y+.084,y+h-.045,0xa7b7bb,'glass');
   const n=Math.ceil(L/1.79);
   for(let i=0;i<=n;i++){
    const x=i*L/n,key=[...e.p(x,0),y].map(a=>Math.round(a*100)).join('/');
    if(!pinset.has(key)){pinset.add(key);box(e,x-.024,x+.024,-.027,.027,y,y+h,metal,'metal')}
   }
  }
 }
 // Western return follows the rounded corner in the aerial. Split at the
 // tangent points to give the back wall, trim and roof rail the same radius.
 function round(R,idx,r=.82){
  const result=[];
  for(let j=0;j<R.length;j++){
   if(!idx.includes(j)){result.push(R[j]);continue}
   const A=R[j],pre=edge(A,R[(j+R.length-1)%R.length]),next=edge(A,R[(j+1)%R.length]);
   for(let i=0;i<=8;i++){
    const a=Math.PI/2*i/8,b=pre.p(r*(1-Math.sin(a)),0),c=next.p(r*(1-Math.cos(a)),0);
    result.push([b[0]+c[0]-A[0],b[1]+c[1]-A[1]])
   }
  }
  return result
 }
 function shell(R,k){
  const y=k*step,upper=k===3;
  const rounded=upper?[0]:[0,7];
  for(let i=0;i<R.length;i++){
   const j=(i+1)%R.length,e=edge(R[i],R[j]),{L}=e;
   const street=!upper&&i===6,inner=i===2||(!upper&&i===4),rear=i===0;
   const fold=street||inner,west=i===R.length-1;
   const a=rounded.includes(i)?.82:0,b=L-(rounded.includes(j)?.82:0);
   const door=k===0&&i===3;
   const center=door?e.u([h.door.p[0]-h.c[0],h.door.p[1]-h.c[1]]):-99;
   const gap=Math.max(1.81,.5*h.door.w+.20),left=center-gap,right=center+gap;
   // Structural floor stops at the inner slab edge. Keep a solid sill course
   // to close the 46 cm inset used by the original support polygon.
   if(k>0)box(e,a,b,.136,.465,y-.135,y,ash);
   const body=(l,r,lo,hi)=>box(e,l,r,-.095,.145,lo,hi,stone);
   const wall=(l,r)=>body(l,r,y,y+step);
   if(door){
    body(left,right,2.67,step);
    box(e,left-.13,right+.13,-.23,-.092,2.72,2.96,cutEdge);
    for(const z of [left-.073,right+.073])box(e,z-.073,z+.073,-.15,-.093,.02,2.73,ash);
   }
   const spans=door?[[a,left],[right,b]]:[[a,b]];
   for(const [l,r] of spans){
    const n=Math.max(1,Math.round((r-l-.79)/(west?3.83:4.35))),pitch=(r-l-.79)/n;
    const margin=fold?.48:.56,gl=fold?.66:.87,gh=fold?2.71:2.58;
    if(pitch<1.63){wall(l,r);continue}
    body(l,r,y,y+gl);body(l,r,y+gh,y+step);
    let last=l;
    for(let t=0;t<n;t++){
     const x=l+.395+(t+.5)*pitch,m=x-pitch/2+margin,M=x+pitch/2-margin;
     wall(last,m);last=M;
     for(const a of [m+.038,x,M-.038])box(e,a-.038,a+.038,-.044,.079,y+gl,y+gh,metal,'metal');
     for(const a of [gl+.029,gh-.029,2.1])box(e,m,M,-.049,.061,y+a-.029,y+a+.029,alu,'metal');
     box(e,m+.047,M-.047,.004,.026,y+gl+.023,y+gh-.023,(t+k)%4?0x647b8a:0x758e99,'glass');
     if(!fold)continue;
     // Alternating outer screens stand proud of the window. No projection
     // onto the passage below the parcel roof or across its game entrance.
     if(k>0){
      box(e,m-.12,M+.12,-.48,-.068,y+.13,y+.406,stone);
      box(e,m-.16,M+.16,-.493,-.408,y+1.43,y+1.5,alu,'metal');
      box(e,m-.12,M+.12,-.45,-.417,y+.397,y+1.44,0x637787,'glass');
      box(e,x-.026,x+.026,-.501,-.417,y+.385,y+1.438,metal,'metal');
     }
     if(t+1<n&&k>0){
      const v=x+pitch/2+(t%2?.16:-.16),white=(t+k)%2;
      box(e,v-.59,v+.59,-.562,-.092,y+.36,y+3,white?0xe6e5e2:0xb6bac1);
      for(const z of [.424,1.704,2.937])box(e,v-.577,v+.577,-.577,-.56,y+z,y+z+.03,white?0xc9cbce:0x979ea8,'metal')
     }
    }
    wall(last,r);
   }
   if(fold||rear){
    box(e,a,b,-.211,-.093,y+step-.28,y+step-.023,stone);
    box(e,a,b,-.221,-.157,y+step-.298,y+step-.272,cutEdge)
   }
  }
  for(const j of rounded){
   const arc=round([R[(j+R.length-1)%R.length],R[j],R[(j+1)%R.length]],[1]).slice(1,-1);
   for(let i=1;i<arc.length;i++){
    const e=edge(arc[i-1],arc[i]);box(e,-.021,e.L+.021,-.095,.145,y,y+step,stone);
    if(k>0)box(e,-.035,e.L+.035,.123,.47,y-.135,y,ash)
   }
  }
 }
 for(let k=0;k<3;k++)shell(P,k);
 shell(U,3);
 const low=round(front,[4]),high=round(U,[0]);
 volume(low,roof-.139,roof+.119,stone,'body',ivory);
 volume(high,H-.139,H+.119,stone,'body',ivory);
 // Lower angular bridge over the unbuilt courtyard, below the chamfered crown.
 const ix=52.66,bx=60.56,N=10.19,S=27.16,D=37.725;
 const deck=roof+.119,lip=roof+1.57;
 // At the north end stop the bridge at the outer wall. Do not extend it
 // across the retained fourth-floor windows.
 const bridge=[p(ix,N+.13),p(bx,N+.13),p(bx,S-.13),p(ix,S-.13)];
 volume(bridge,step*2-.23,step*2,ash,'body',stone);
 volume(bridge,deck-.28,deck,ash,'body',ivory);
 for(const x of [ix+.17,bx-.17]){
  railway([p(x,N+.17),p(x,S-.17)],step*2);
  for(const z of [N+.42,S-.42])volume([p(x-.18,z-.21),p(x+.18,z-.21),p(x+.18,z+.21),p(x-.18,z+.21)],step*2,deck,stone)
 }
 const a0=48.65,b0=bx-.40;
 const chamfer=[[ix+1.8,N+.17],[b0,N+.17],[b0,S+.84],[a0,D-.24],[a0,S+.03],[ix+1.8,S-1.36]].map(t=>p(...t));
 volume(chamfer,lip-.34,lip,stone,'body',ivory);
 railway(chamfer,lip,.94,true);
 const q=edge(chamfer[2],chamfer[3]);
 for(const x of [.24,q.L/2,q.L-.24])box(q,x-.14,x+.14,.01,.32,deck,lip-.34,ash);
 for(const x of [ix+2.14,b0-.20])for(const z of [N+1.67,S-1.62]){
  volume([p(x-.16,z-.16),p(x+.16,z-.16),p(x+.16,z+.16),p(x-.16,z+.16)],deck,lip-.34,stone)
 }
 railway([p(ix+.12,N+.19),p(ix+.12,S-.13)],deck);
 railway([p(48.9,D-.38),p(bx-.08,D-.38),p(bx-.08,S+.79)],deck);
 railway([p(ix-.17,S+.11),front[1],front[0]],deck);
 railway([p(48.51,D-.15),...low.slice(4)],deck);
 // The high rear wing and the western room return sit entirely behind the
 // three-row street wing. The additional band is exterior only.
 const left=16.31,right=61.42,back=[p(left,.31),p(right,.31),p(right,9.96),p(left,9.96)];
 volume(back,H+.118,B-.08,ash);
 volume([p(left-.14,.17),p(right+.14,.17),p(right+.14,10.1),p(left-.14,10.1)],B-.09,B+.126,stone,'body',ivory);
 for(const i of [0,2]){
  const e=edge(back[i],back[i+1]),n=10;
  for(let j=0;j<n;j++){
   const v=.88+(j+.5)*(e.L-1.76)/n,w=1.57;
   box(e,v-w,v+w,-.054,.001,H+.81,H+2.653,slate,'metal');
   box(e,v-.03,v+.03,-.107,-.034,H+.81,H+2.653,alu,'metal');
   box(e,v-w,v+w,-.108,-.039,H+2.15,H+2.2,alu,'metal');
   if(i===2){
    box(e,v-w-.09,v+w+.09,-.265,-.034,H+.52,H+.832,stone);
    box(e,v-w,v+w,-.24,-.21,H+.835,H+1.48,0x687e8a,'glass');
    box(e,v-w,v+w,-.26,-.198,H+1.477,H+1.533,alu,'metal')
   }
  }
 }
 railway(back,B+.126,.842,true);
 railway([p(left-.18,N-.16),...high.slice(-3),...high.slice(0,9),p(left-.17,.14)],H+.119);
 function vents(e,from,to,d,y,n){
  for(let i=0;i<n;i++){
   const x=from+(to-from)*i/(n-1);
   box(e,x-.19,x+.19,d-.197,d+.197,y,y+.51,ivory);
   box(e,x-.073,x+.073,d-.092,d+.092,y+.50,y+.635,metal,'metal');
   box(e,x-.18,x+.18,d-.17,d+.17,y+.63,y+.746,alu,'metal')
  }
 }
 vents(edge(P[4],P[5]),2.38,35.5,1.39,deck,9);
 vents(edge(P[0],P[1]),18.1,59.38,1.56,B+.126,11);
 vents(edge(P[7],P[0]),3.69,11.27,7.21,deck,3);
 vents(edge(P[7],P[0]),14.2,33.11,7.21,H+.119,5);
 for(const [type,[pos,clr]]of Object.entries(pools)){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(clr,3));
  g.computeVertexNormals();g.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide});
  if(type==='glass'){
   mat.userData.v9ClearGlass=true;mat.transparent=true;mat.opacity=.61;mat.depthWrite=false
  }
  if(type==='body')addCoursing(mat,false);
  const m=new T.Mesh(g,mat);m.name='D21 / '+type;
  m.userData.closedVolume25=true;m.castShadow=type!=='glass';m.receiveShadow=true;root.add(m)
 }
 root.userData={id:'D21',type:'court',nativeEntry25:true,preclosed25:true,kaiSouth45:true,
  solidSchedule25:root.children.map(m=>({k:m.material.userData.v9ClearGlass?'glass':'body',count:m.geometry.attributes.position.count/3})),
  study45:{frontRows:3,rearRows:5,playable:4,cut,roof,H,B,bridgeClear:step*2-.23,estimated:true}};
 return root
}
// Staggered buff tiles, with mip-independent derivative filtering on the reveals.
// Skip glass, shade fins and horizontal lights and cap faces.
function addCoursing(mat,instances){
 const key=mat.customProgramCacheKey();
 mat.customProgramCacheKey=()=>key+(instances?'/court-slips-45':'/court-returns-45');
 mat.onBeforeCompile=function(sh){
  const v=instances?`
   vec3 q45=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 axis45=abs(normal.x)>.5?instanceMatrix[2].xz:instanceMatrix[0].xz;
   buff45=vec3(dot(q45.xz,normalize(axis45)),q45.y,
      step(.065,instanceColor.r-instanceColor.g)*step(.52,instanceColor.r)*(1.-abs(normal.y)));
  `:`
   vec2 tangent45=vec2(normal.z,-normal.x);
   buff45=vec3(dot(position.xz,tangent45),position.y,1.-abs(normal.y));
  `;
  sh.vertexShader='varying vec3 buff45;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+v);
  sh.fragmentShader='varying vec3 buff45;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 tiles45=buff45.xy/vec2(.575,.198);
   vec2 fp45=max(fwidth(tiles45),vec2(.0002));
   tiles45.x+=.5*mod(floor(tiles45.y),2.);
   vec2 seam45=.5-abs(fract(tiles45)-.5);
   vec2 tile45=smoothstep(vec2(.009,.026)-.45*fp45,vec2(.009,.026)+.45*fp45,seam45);
   float attenuation45=buff45.z*(1.-smoothstep(.32,.88,max(fp45.x,fp45.y)));
   diffuseColor.rgb*=1.+attenuation45*(.021-.31*(1.-tile45.x*tile45.y));`);
 }
}
