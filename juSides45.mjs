// Ju court, east frontage. Survey 046, DJI_0278 26.99 / 30.00,
// DJI_0119 42.01. Horizontal axes are campus x and distance away from
// the gates. Screened vestibules and lower shopfronts remain closed.
const designs=[
 {id:'N08',far:'N06',z:-90.59,s:-1,L:46.86,x:105.56,hall:97.81,back:96.174,
  stair:[96.39,99.74],backs:[96.02,97.81,99.293]},
 {id:'N10',far:'N12',z:-68.48,s:1,L:46.78,x:108.84,hall:100.46,back:97.392,
  stair:[100.96,102.98],backs:[100.503,100.46,102.66]}
];
const white=0xf1eee7,trim=0xd4d2c9,cream=0xe4dfd4,brick=0xba624b,
 floor=0xc9c6bd,stone=0x989890,slate=0x747a79,dark=0x28333d,
 iron=0x536069,glass=0x456273,light=0x8da6ae;
const lut=new WeakMap();
function make(S){
 const grade=S.grade22.at,models=[],solids=[],pads=[],wings=[];
 const ground=(x,X,t,T)=>Math.min(grade(x,t),grade(x,T),grade(X,t),grade(X,T))-.29;
 for(const w of designs){
  const {id,x:X,z,s,L,hall:H,back:B,stair,backs}=w;
  const Z=t=>z+s*t;
  const y=grade(X-.4,Z(L/2))+3.189;
  const record={id,z,s,L,X,H,B,y,stairs:[]};wings.push(record);
  // Positive geometry scales for both sides. Raked cheeks and rails
  // use exact planes and a positive-determinant shear.
  function box(a,b,t,T,l,h,c,body='',dx=0,dt=0){
   if(!(b>a&&T>t&&h>l))throw Error('ju side span '+[a,b,t,T,l,h]);
   const lo=Math.min(Z(t),Z(T)),hi=Math.max(Z(t),Z(T));
   const m={a,b,lo,hi,l,h,c,dx,dz:s*dt,body};models.push(m);
   if(body==='pad')pads.push(m);
   if(body==='wall'||body==='post')solids.push(m);
  }
  const base=(a,b,t,T,h,c,body='wall')=>box(a,b,t,T,ground(a,b,Z(t),Z(T)),h,c,body);
  const wall=(a,b,t,T,l,h,c)=>box(a,b,t,T,l,h,c,'wall');
  const pane=(a,b,t,T,l,h,c=glass)=>box(a,b,t,T,l,h,c,'glass');
  const run=5.178,W=2.458,U=2.344;
  for(const end of [0,1]){
   const sign=end?-1:1,t0=end?L:0,side=stair[end],land=side+W;
   function part(a,b,t,T,l,h,c,body='',dx=0,dt=0){
    const p=t0+sign*t,q=t0+sign*T;
    box(a,b,Math.min(p,q),Math.max(p,q),l,h,c,body,dx,dt*sign)
   }
   const Y0=grade(X,Z(t0+sign*U/2)),rise=y-Y0,lower=X-land,upper=run-U;
   const count=Math.ceil(rise/.165),n=Math.round(count*lower/(lower+upper)),m=count-n;
   const pitch=rise/count,mid=Y0+n*pitch;
   const ix=lower/n,it=upper/m,foot=Y0-1.147;
   record.stairs.push({side,land,n,m,pitch,mid,ix,it,run,U,W,end,
    start:[X+1.06,Z(t0+sign*U/2)],turn:[side+W/2,Z(t0+sign*U/2)],
    top:[side+W/2,Z(t0+sign*(run+1.08))]});
   // Lower flight runs west off the street. The upper flight turns
   // parallel to the dorm face, away from the paired central gates.
   for(let j=0;j<n;j++){
    const x=X-j*ix,h=Y0+(j+1)*pitch;
    part(x-ix,x,0,U,foot,h,j%2?trim:floor,'pad');
    part(x-.054,x-.012,.085,U-.085,h,h+.003,slate)
   }
   part(side,land,0,U,foot,mid,trim,'pad');
   for(let j=0;j<m;j++){
    const t=U+j*it,h=mid+(j+1)*pitch;
    part(side,land,t,t+it,foot,h,j%2?trim:floor,'pad');
    part(side+.084,land-.084,t+.018,t+.057,h,h+.003,slate)
   }
   // Continuous stucco cheeks. The bottom edge of a raked concrete
   // rail is carried by each tread's separate vertical return.
   const cap=(a,b,t,T,l,dx=0,dt=0)=>{
    part(a,b,t,T,l-.319,l+.852,white,'wall',dx,dt);
    part(a-.009,b+.009,t-.006,T+.006,l+.852,l+.926,trim,'',dx,dt)
   };
   for(const t of [-.152,U-.008]){
    cap(land,X,t,t+.16,(Y0+mid)*.5,-n*pitch);
    for(let j=0;j<n;j++){
     const x=X-j*ix;
     part(x-ix,x,t,t+.16,foot,Y0+(j+.7)*pitch,cream,'wall')
    }
   }
   cap(side-.143,land,-.15,.008,mid);
   part(side-.143,land,-.15,.008,foot,mid,cream,'wall');
   cap(side-.143,side+.009,0,U,mid);
   part(side-.143,side+.009,0,U,foot,mid,cream,'wall');
   for(const a of [side-.143,land-.008]){
    cap(a,a+.151,U,run,(mid+y)*.5,0,m*pitch);
    for(let j=0;j<m;j++)
     part(a,a+.151,U+j*it,U+(j+1)*it,foot,mid+(j+.71)*pitch,cream,'wall')
   }
   // White end wall at the exposed terrace return.
   part(land+.018,X,run,run+.177,foot,y+.892,white,'wall');
   part(land+.012,X+.032,run-.013,run+.194,y+.892,y+.972,trim);
   part(side-.181,side,run,run+.77,y-.21,y+.897,white,'wall')
  }
  // Meet the two building ends. The high street slab is solid to grade
  // and has a separate leading edge, preventing air moves into its mass.
  for(const [i,t,T]of [[0,run,11.76],[1,11.76,L-11.82],[2,L-11.82,L-run]]){
   const a=backs[i];
   base(a,X,t,T,y,floor,'pad');
   if(i!==1){
    wall(a,a+.148,t,T,y,y+.946,white);
    box(a-.009,a+.163,t,T,y+.946,y+1.018,trim)
   }
  }
  for(const [x,side,t,T] of [[backs[0],stair[0],run,run+.164],[backs[2],stair[1],L-run-.164,L-run]]){
   if(side>x)wall(x,side,t,T,y-.216,y+.944,white)
  }
  for(const [x,t,side]of [[backs[0],11.76,1],[backs[2],L-11.82,-1]]){
   const a=Math.min(x,H),b=Math.max(x,H);
   if(b-a>.05)wall(a,b,t-.083,t+.083,y-.241,y+.953,white)
  }
  // Fine joints in the walking surface.
  for(let t=run+.828;t<L-run;t+=.832)
   box(Math.max(...backs)+.206,X-.111,t,t+.012,y,y+.003,0x9f9d95);
  for(let x=Math.max(...backs)+.706;x<X-.11;x+=.828)
   box(x,x+.012,run+.22,L-run-.22,y,y+.002,0xa9a89e);
  // Street-facing glazed bays under the terrace. No inferred brands
  // or signs. Formation and colour strips are legible in photo 046.
  const a=run+.164,b=L-run-.164,span=b-a;
  const palette=id==='N10'?[0x587b8a,0x7496aa,0x899eaf,0xbf4639,0x99acb4,0x628d9d]:[0x708393,0x60869e,0x9badb6,0x668898,0xa3aaad,0x849fa4];
  for(const [i,c]of palette.entries()){
   const t=a+i*span/6,T=t+span/6,A=t+.171,D=T-.171;
   const low=ground(X,X+.27,Z(t),Z(T));
   wall(X,X+.148,t,A,low,y+.018,white);
   wall(X,X+.148,D,T,low,y+.018,white);
   box(X+.003,X+.057,A,D,low,y-.624,dark);
   for(let j=0;j<5;j++){
    const q=A+(D-A)*j/5,r=A+(D-A)*(j+1)/5;
    pane(X+.063,X+.106,q,r,low,y-.655,j%3?glass:light);
    box(X+.112,X+.138,q,q+.047,low,y-.615,iron);
    box(X+.114,X+.147,q,r,y-1.33,y-1.267,iron)
   }
   box(X+.042,X+.153,A,D,y-.652,y-.221,c);
   box(X+.027,X+.198,A,D,y-.229,y-.167,trim)
  }
  wall(X-.156,X+.191,a,b,y-.166,y+.225,white);
  wall(X-.138,X+.077,a,b,y+.225,y+1.032,light);
  pane(X+.078,X+.102,a,b,y+.245,y+1.034,0xb4c3c5);
  for(let i=0;i<=24;i++){
   const t=a+.042+i*(span-.084)/24;
   box(X+.034,X+.143,t-.029,t+.029,y+.221,y+1.072,iron)
  }
  box(X-.044,X+.145,a,b,y+1.033,y+1.107,trim);
  // Raised white link between the two red end towers. Deep metal
  // sash, grey horizontal transom and a separate two-post overhang.
  const t=11.743,T=L-11.809,M=(t+T)/2,top=y+6.138;
  base(B,H-.216,t,T,top,white);
  base(H-.216,H,t,T,y,cream);
  for(const [q,r]of [[t,M-6.65],[M+6.65,T]])wall(H-.216,H,q,r,y,top,white);
  wall(H-.216,H,M-6.65,M+6.65,top-.666,top,white);
  // Shadow backing is recessed. The screen is exterior only, with no
  // fabricated access route beyond the existing building entrances.
  wall(H-.215,H-.184,M-6.65,M+6.65,y,top-.666,dark);
  function sash(q,r,l,h,n){
   for(let i=0;i<n;i++){
    const p=q+i*(r-q)/n;
    pane(H-.165,H-.112,p,p+(r-q)/n,l,h,i%2?glass:0x647e8a);
    box(H-.111,H-.034,p-.033,p+.033,l,h,iron)
   }
   for(const k of [q,r])box(H-.111,H-.01,k-.047,k+.047,l,h,iron)
  }
  for(const [q,r]of [[M-6.65,M-3.51],[M+3.51,M+6.65]]){
   sash(q,r,y+.182,top-.666,4);
   box(H-.106,H-.014,q,r,y+.11,y+.196,iron);
   box(H-.091,H-.025,q,r,y+3.061,y+3.143,iron);
   for(let j=0;j<4;j++){
    const l=y+.24+.622*j,p=id==='N10'?[0xeb9748,0x5c9b7a,0x4485a0,0xb6483e]:[stone,trim,stone,trim];
    box(H-.026,H-.009,q+.068,r-.084,l,l+.591,p[j])
   }
  }
  sash(M-3.51,M+3.51,y,top-.666,8);
  for(const q of [M-3.51,M+3.51])wall(H-.147,H+.082,q-.165,q+.165,y,top-.665,white);
  for(const l of [y+1.03,y+2.612,y+3.39])box(H-.105,H-.014,M-3.361,M+3.361,l,l+.099,iron);
  // Door-width dark glazing is a closed frontage. Retain the white
  // columns clear of the circulation strip on the outer side.
  for(const q of [M-3.421,M+3.421]){
   wall(H+2.03,H+2.318,q-.133,q+.133,y,y+3.521,white);
   box(H+2.017,H+2.334,q-.146,q+.146,y,y+.231,slate)
  }
  wall(H-.065,H+2.477,M-3.678,M+3.678,y+3.424,y+3.68,white);
  box(H+.035,H+2.369,M-3.566,M+3.566,y+3.682,y+3.719,slate);
  for(let j=0;j<9;j++){
   const q=M-3.449+.862*j;
   box(H+.056,H+2.35,q,q+.041,y+3.72,y+3.775,iron)
  }
  box(B-.058,H+.077,t-.036,T+.036,top,top+.169,trim);
  box(B+.088,H-.118,t+.074,T-.074,top+.168,top+.222,brick);
  for(const x of [B-.012,H-.14])box(x,x+.146,t,T,top+.169,top+.36,white);
  // Short opaque closures to the end walls, outside the door lines.
  if(id==='N08'){
   base(94.827,H,11.912,12.269,top+.11,white);
   base(B,98.881,T-.14,T+.243,top+.122,white)
  }else{
   base(B,H,t-.18,t+.184,top+.119,white);
   base(B,101.56,T-.184,T+.302,top+.119,white)
  }
 }
 function level([x,z]){
  if(x<94||x>109||z< -138||z> -21||z> -90&&z< -69)return 0;
  let h=0;
  for(const m of pads)if(x>=m.a-1e-8&&x<=m.b+1e-8&&z>=m.lo-1e-8&&z<=m.hi+1e-8)
   h=Math.max(h,m.h-grade(x,z));
  return h
 }
 function blocked([x,z],y,H=1.72,r=.30){
  if(x<94-r||x>109.2+r||z< -138-r||z> -21+r||z> -90+r&&z< -69-r)return false;
  if(level([x,z])>y+.243)return true;
  const feet=grade(x,z)+y;
  for(const q of solids){
   const a=Math.max(q.a,Math.min(x,q.b)),b=Math.max(q.lo,Math.min(z,q.hi));
   if((a-x)**2+(b-z)**2>=r*r)continue;
   const adjust=q.dx*((a-q.a)/(q.b-q.a)-.5)+q.dz*((b-q.lo)/(q.hi-q.lo)-.5);
   if(feet<q.h+adjust-.01&&feet+H>q.l+adjust+.013)return true
  }
  return false
 }
 return {wings,models,pads,solids,level,blocked}
}
export function juSides45(S){
 if(!S?.grade22||!S.layout?.some(h=>h.id==='N08'))return null;
 if(!lut.has(S))lut.set(S,make(S));
 return lut.get(S)
}
export function drawJuSides45(T,S,scene){
 const api=juSides45(S);if(!api)return [];
 const parts=[];
 for(const clear of [false,true]){
  const list=api.models.filter(q=>(q.body==='glass')===clear);
  const material=new T.MeshStandardMaterial({roughness:clear?.154:.851,metalness:clear?.091:.022,
   transparent:clear,opacity:clear?.759:1,depthWrite:!clear});
  if(clear)material.userData.v9ClearGlass=true;
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),material,list.length),mat=new T.Matrix4(),color=new T.Color();
  for(const [i,{a,b,lo,hi,l,h,c,dx,dz}]of list.entries()){
   mat.set(b-a,0,0,(a+b)/2,dx,h-l,dz,(l+h)/2,0,0,hi-lo,(lo+hi)/2,0,0,0,1);
   mesh.setMatrixAt(i,mat);mesh.setColorAt(i,color.set(c))
  }
  mesh.name='菊苑 / 白色门厅与临街高台 / '+(clear?'横窗':'双跑梯');
  mesh.userData.absolute22=true;
  if(clear)mesh.userData.v9Glazing={role:'pane',kind:'external'};
  mesh.castShadow=!clear;mesh.receiveShadow=true;mesh.computeBoundingSphere();
  parts.push(mesh);scene.add(mesh)
 }
 return parts
}
