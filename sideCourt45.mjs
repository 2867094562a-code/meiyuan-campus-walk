// G06, aerial 002/003/038 and DJI_0270 7.8–10.2 s. The footprint and
// playable interior are fixed. The elevated link terminates at closed walls.
export function buildSideCourt45(T,h){
 const root=new T.Group(),step=3.73,Y=step*3,H=step*4;
 root.name='V7_G06';root.position.set(h.c[0],0,h.c[1]);
 const rel=([x,z])=>[x-h.c[0],z-h.c[1]],P=h.ring.map(rel);
 const brick=0xb75a42,base=0x92736b,dark=0x783d31,cream=0xe9e6dd,stone=0xd0cdc5,cap=0xf2efea;
 const alu=0xc8c9c6,metal=0x77808a,steel=0x5a6168,red=0xa96049;
 function edge(a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),c=dx/L,s=dz/L;
  return {L,p:(x,d)=>[a[0]+x*c-d*s,a[1]+x*s+d*c],u:q=>(q[0]-a[0])*c+(q[1]-a[1])*s}
 }
 const front=edge(P[7],P[6]),{p}=front;
 const pools={body:[[],[]],metal:[[],[]],glass:[[],[]]},colors=new Map();
 const point=([x,z],y)=>[x,y,z];
 function triangle(type,c,a,b,d){
  if(!colors.has(c))colors.set(c,new T.Color(c));
  const [pos,cl]=pools[type],color=colors.get(c);
  pos.push(...a,...b,...d);for(let k=0;k<3;k++)cl.push(color.r,color.g,color.b)
 }
 function volume(path,lo,hi,c,type='body',lid=c){
  if(!(hi-lo>.0001))throw Error('G06 zero height');
  const bottom=path.map(q=>point(q,lo)),top=path.map(q=>point(q,hi));
  const tri=T.ShapeUtils.triangulateShape(path.map(q=>new T.Vector2(...q)),[]);
  if(!tri.length)throw Error('G06 invalid outline');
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
 const q=edge(P[7],P[0]).p(14.92,0),top=[P[4],P[5],P[6],P[7],q];
 const back=[P[0],P[1],P[2],P[3],P[4],q];
 // Overhangs are outside the collision perimeter only at high level. Keep
 // the lower reveals inside the 25 cm wall band, including the original gap.
 function wing(e,i,k){
  const {L}=e,y=k*step,U=y+step;
  const main=i===6,loggia=i===3,court=i===2||i===4,ent=main&&!k;
  const center=ent?e.u(rel(h.door.p)):0,gap=h.door.w*.5;
  const left=center-gap,right=center+gap;
  const col=main?(k?cream:base):brick;
  const body=(l,r,lo,hi,c=col)=>box(e,l,r,-.095,.145,lo,hi,c);
  if(ent){
   body(left,right,2.64,step,stone);
   box(e,left-.214,right+.214,-.219,-.093,2.647,2.865,cap);
   box(e,left-.243,right+.243,-.315,-.092,2.867,2.942,metal,'metal');
   for(const x of [left-.083,right+.083]){
    box(e,x-.083,x+.083,-.155,-.093,.019,2.654,stone);
    box(e,x-.048,x+.048,-.165,-.142,.021,2.653,alu,'metal')
   }
  }
  const lower=y+(loggia?.275:main&&k?.466:main?.782:.786),upper=U-(loggia?.368:main&&k?.469:.723);
  function windows(l,r,n,wide=false){
   const pitch=(r-l)/n,margin=wide?.166:court?.55:main?.262:.762;
   body(l,r,y,lower);body(l,r,upper,U);
   for(let j=0;j<n;j++){
    const x=l+(j+.5)*pitch,m=x-pitch*.5+margin,M=x+pitch*.5-margin;
    body(j===0?l:m-2*margin,m,lower,upper);
    if(j===n-1)body(M,r,lower,upper);
    const profile=wide?metal:main&&k?alu:steel;
    const bars=main&&k?[m+.038,m+(M-m)*.344,M-.038]:[m+.038,x,M-.038];
    for(const a of bars)box(e,a-.038,a+.038,-.037,.077,lower,upper,profile,'metal');
    for(const a of [lower+.035,upper-.035,upper-.617])box(e,m,M,-.046,.046,a-.035,a+.035,profile,'metal');
    box(e,m+.051,M-.051,.001,.024,lower+.034,upper-.034,[0x687985,0x778991,0x566c79,0x82929a][(j*5+k)%4],'glass');
    if(main&&k){
     box(e,m-.184,m-.026,-.452,-.09,lower-.135,upper+.125,cap);
     box(e,M+.026,M+.117,-.312,-.09,lower-.135,upper+.125,stone);
     box(e,m-.201,M+.186,-.32,-.092,lower-.133,lower+.015,cap)
    }else if(!wide)box(e,m-.066,M+.066,k?-.26:-.118,-.094,lower-.092,lower+.014,stone)
   }
  }
  const wall=(l,r,c=col)=>body(l,r,y,U,c);
  if(main){
   // Red end frames, a recess to the east, three white bands above the
   // retained public entrance floor. Avoid the ground room's near corner.
   wall(0,2.04,brick);wall(12.49,16.02,brick);wall(L-5.55,L,brick);
   windows(2.04,12.49,3);
   if(ent){
    windows(16.02,left-.43,6);wall(left-.43,left);
    wall(right,right+.43);windows(right+.43,L-5.55,9);
   }else windows(16.02,L-5.55,16);
   for(const [l,r]of [[2.04,12.49],[16.02,L-5.55]]){
    if(k){
     box(e,l,r,-.419,-.094,y-.176,y+.194,stone);
     box(e,l,r,-.445,-.397,y+.197,y+.265,cap);
     box(e,l,r,-.461,-.404,y+.266,y+.315,metal,'metal')
    }
    box(e,l,r,k?-.388:-.207,-.093,U-.383,U-.259,cap);
    box(e,l,r,k?-.392:-.219,-.093,U-.25,U-.194,steel,'metal')
   }
   for(const [l,r]of [[0,2.04],[12.49,16.02],[L-5.55,L]]){
    box(e,l,r,k?-.553:-.124,-.094,y+.013,U,brick);
    if(k)box(e,r-.42,r-.223,-.568,-.54,y+.167,U-.06,dark)
   }
  }else if(i===1){
   // Closed receiver, no extra door or teleport across the high link.
   wall(0,L);if(k)for(const x of [L*.32,L*.68])box(e,x-.22,x+.22,-.245,-.093,y+.046,U-.047,dark)
  }else if(i===7){
   wall(0,6.36,cream);wall(6.36,8.34,brick);
   windows(8.34,L-2,Math.ceil((L-10.34)/4.9));wall(L-2,L)
  }else{
   const l=i===0?4.32:loggia?.57:1.11,r=L-(i===0?3.81:loggia?.57:1.11);
   wall(0,l);wall(r,L);
   windows(l,r,Math.max(2,Math.round((r-l)/(loggia?3.201:court?4.18:3.465))),loggia);
  }
  if(!main){
   if(k)box(e,.017,L-.02,-.191,-.093,y-.039,y+.078,stone);
   else box(e,.008,L-.01,-.117,-.094,.02,.269,dark)
  }
 }
 for(let k=0;k<3;k++)for(let i=0;i<P.length;i++)wing(edge(P[i],P[(i+1)%P.length]),i,k);
 for(let i=0;i<top.length;i++)wing(edge(top[i],top[(i+1)%top.length]),[4,5,6,7,8][i],3);
 // Concealed ring beams meet the pre-existing game slabs without closing
 // the stairwell. The upper edge of each beam stays below the floor finish.
 const masks=[[41.746,-48.948],[41.794,-39.215],[19.93,-39.108],[20.052,-14.478],[72.661,-14.738],[72.719,-2.9],[2.867,-2.555],[2.808,-14.393],[4.099,-14.399],[3.977,-39.029],[3.569,-39.027],[4.345,-48.763]].map(v=>p(...v));
 for(const [i,j]of [[0,11],[1,0],[2,1],[3,2],[4,3],[5,4],[6,5],[7,6]]){
  const v=[P[i],P[(i+1)%8]];
  if(i===7)v.push(...[11,10,9,8,7,6].map(n=>masks[n]));
  else v.push(masks[(j+1)%12],masks[j]);
  for(let k=1;k<=(i>=4&&i<=6?3:2);k++)volume(v,k*step-.216,k*step-.008,base,'body',stone)
 }
 volume([P[7],q,masks[7],masks[6]],Y-.216,Y-.008,base,'body',stone);
 volume([q,P[4],masks[3],masks[7]],Y-.216,Y-.008,base,'body',stone);
 volume(back,Y-.21,Y+.092,brick,'body',red);
 volume(top,H-.209,H+.092,brick,'body',red);
 function rim(R,height,omit=-1){
  for(let j=0;j<R.length;j++){
   if(j===omit)continue;
   const e=edge(R[j],R[(j+1)%R.length]);
   box(e,-.052,e.L+.05,-.117,.134,height-.073,height+.427,brick);
   box(e,-.127,e.L+.127,-.185,.196,height+.418,height+.552,cap);
   box(e,-.108,e.L+.106,-.189,-.149,height+.334,height+.391,metal,'metal')
  }
 }
 rim(back,Y,4);rim(top,H);
 // At the exposed western end a white reveal folds around a raised brick cap.
 for(const [d,D,y]of [[-8.38,-.084,H],[-49.39,-43.58,Y]]){
  const x=d< -30?4.37:.757;
  box(front,x,x+5.23,d,D,y+.087,y+2.531,brick);
  box(front,x-.138,x+5.369,d-.143,D+.148,y+2.517,y+2.689,cap);
  box(front,x+.418,x+4.811,D,D+.026,y+.167,y+1.903,stone);
  box(front,x+3.365,x+4.4,D+.021,D+.065,y+.194,y+1.821,steel,'metal')
 }
 // Short gallery between the two inside corners. Thin vertical posts and
 // the soffit are supported from the building. The ground arcade stays free.
 function rail(e,l,r,d,y,span=1.41){
  const n=Math.max(1,Math.ceil((r-l)/span));
  for(let k=0;k<=n;k++){
   const x=l+k*(r-l)/n;
   box(e,x-.029,x+.029,d-.027,d+.027,y,y+1.098,metal,'metal')
  }
  for(const h of [.112,.413,.718,1.072]){
   const w=h>1?.032:.015;
   box(e,l-.023,r+.023,d-w,d+w,y+h-w,y+h+w,h>1?alu:metal,'metal')
  }
 }
 const path=edge(P[3],P[4]);
 for(const k of [1,2,3]){
  const y=k*step;
  box(path,-.06,path.L+.08,-1.934,-.091,y-.269,y-.007,stone);
  box(path,-.063,path.L+.079,-1.98,-1.89,y-.28,y-.172,cream);
  if(k===3)continue;
  rail(path,.27,path.L-.195,-1.79,y);
  for(let i=0;i<5;i++){
   const x=.485+i*(path.L-1.034)/4;
   box(path,x-.081,x+.081,-1.701,-1.532,y-.03,y+step-.259,cream);
   box(path,x-.072,x+.072,-1.557,-.074,y+step-.443,y+step-.26,stone)
  }
 }
 // The aerial shows a kink east of the red wing and a pale, narrow
 // connection to L02. Fit the real two wall planes, leave both ends closed.
 // Coordinates below are in campus space. L02 is 1.436 m higher than G06.
 const k0=rel([-48.87,238.77]),k1=rel([-48.87,249.87]),k2=edge(P[1],P[2]).p(11.72,0);
 const ret=[P[1],k0,k1,k2],deck=2*step;
 volume(ret,step-.518,step,base,'body',stone);
 volume(ret,Y-.262,Y+.124,brick,'body',red);
 rim(ret,Y,3);
 const width=1.44,cx=-52.126;
 const link=edge(rel([cx,238.77]),rel([cx,199.27]));
 for(let i=0;i<3;i++){
  const e=edge(ret[i],ret[i+1]),n=Math.round(e.L/3.01);
  for(const y of [step,deck]){
   box(e,0,e.L,-.091,.13,y-.098,y+.681,brick);
   box(e,0,e.L,-.091,.13,y+step-.563,y+step,brick);
   for(let j=0;j<n;j++){
    const m=e.L*j/n,M=e.L*(j+1)/n;
    if((i===0&&M>e.L-5.094)||i===1&&j+1===n){
     box(e,m,M,-.091,.13,y+.681,y+step-.563,brick);
    }else{
     for(const x of [m,M])box(e,Math.max(0,x-.417),Math.min(e.L,x+.417),-.091,.13,y+.681,y+step-.563,brick);
     box(e,m+.39,M-.39,.012,.042,y+.644,y+step-.533,0x657984,'glass');
     box(e,(m+M)*.5-.038,(m+M)*.5+.038,-.048,.048,y+.679,y+step-.563,steel,'metal');
     box(e,m+.392,M-.392,-.051,.051,y+2.51,y+2.585,alu,'metal')
    }
   }
  }
 }
 volume(ret,deck-.203,deck,base,'body',stone);
 box(link,-.013,link.L+.069,-width,width,deck-.322,deck,stone);
 for(const s of [-1,1]){
  const d=s*(width-.131);
  box(link,.011,link.L+.074,d-.092,d+.092,deck-.68,deck-.316,metal,'metal');
  box(link,.011,link.L+.074,d-.137,d+.137,deck-.682,deck-.622,steel,'metal');
  rail(link,.056,link.L-.07,d,deck,1.67)
 }
 for(let j=0;j<13;j++){
  const a=.472+j*(link.L-.944)/12;
  box(link,a-.065,a+.065,-width+.162,width-.162,deck-.577,deck-.314,steel,'metal')
 }
 for(const [type,[pos,clr]]of Object.entries(pools)){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(clr,3));
  g.computeVertexNormals();g.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide});
  if(type==='glass'){
   mat.userData.v9ClearGlass=true;mat.transparent=true;mat.opacity=.61;mat.depthWrite=false
  }
  if(type==='body')addCoursing(mat);
  const m=new T.Mesh(g,mat);m.name='G06 / '+type;
  m.userData.closedVolume25=true;m.castShadow=type!=='glass';m.receiveShadow=true;root.add(m)
 }
 root.userData={id:'G06',type:'court',nativeEntry25:true,preclosed25:true,sideCourt45:true,
  solidSchedule25:root.children.map(m=>({k:m.material.userData.v9ClearGlass?'glass':'body',count:m.geometry.attributes.position.count/3})),
  study45:{litRows:3,playable:4,wingRows:3,Y,H,deck,underside:deck-.68,width:2*width,span:link.L,estimated:true}};
 return root
}
// Mortar only on the upright, warm terracotta faces.
function addCoursing(mat){
 const key=mat.customProgramCacheKey();
 mat.customProgramCacheKey=()=>key+'/g06-brick45';
 mat.onBeforeCompile=function(sh){
  const v=`
   vec2 tangent45=vec2(normal.z,-normal.x);
   buff45=vec3(dot(position.xz,tangent45),position.y,step(.13,color.r-color.g)*(1.-abs(normal.y)));
  `;
  sh.vertexShader='varying vec3 buff45;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+v);
  sh.fragmentShader='varying vec3 buff45;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 tiles45=buff45.xy/vec2(.338,.139);
   vec2 fp45=max(fwidth(tiles45),vec2(.0002));
   tiles45.x+=.5*mod(floor(tiles45.y),2.);
   vec2 seam45=.5-abs(fract(tiles45)-.5);
   vec2 tile45=smoothstep(vec2(.009,.026)-.45*fp45,vec2(.009,.026)+.45*fp45,seam45);
   float attenuation45=buff45.z*(1.-smoothstep(.32,.88,max(fp45.x,fp45.y)));
   diffuseColor.rgb*=1.+attenuation45*(-.008+.168*(1.-tile45.x*tile45.y));`);
 }
}
