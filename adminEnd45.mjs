// Administrative group, surveyed public exteriors. 013 north, 039 axis,
// 004 / 051 south, 0277 at 4s and 14s. The entry cut follows the live door.
// No routing, room registration or elevator coordinates are derived here.
const red=0xbe553e,red2=0xb14c37,grout=0x944939,brick=0xb44d37,
      light=0xeeeae0,cap=0xd5d4ca,stone=0xa7a7a1,silver=0xa9afab,
      dark=0x26343c,steel=0x46555e,slate=0x68747b,shade=0x485567;
const panes=[0x425866,0x526a77,0x435763,0x536575,0x43525c,0x405565];
export function adminEnd45({slab,prism,root},h,k){
 const r=h.ring,a=r[(k+1)%r.length],b=r[k],L=Math.hypot(a[0]-b[0],a[1]-b[1]);
 const u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;
 const P=(x,d)=>[a[0]+u*x-v*d,a[1]+v*x+u*d];
 const rect=(x,X,d,D)=>[P(x,d),P(X,d),P(X,D),P(x,D)];
 const entry=k===h.door.edge,M=entry?Math.hypot(h.door.p[0]-a[0],h.door.p[1]-a[1]):-90,
    A=M-h.door.w/2-.201,B=M+h.door.w/2+.201;
 const south=h.id==='G03',north=h.id==='G01',Y=south?3.93:north?3.7375:3.825,H=Y*4;
 const top=south?17.33:north?16.623:16.373;
 const box=(x,X,y,z,d,D,c,kind='body')=>{
  if(!(X>x&&z>y&&D>d))throw Error(h.id+' section '+[x,X,y,z,d,D]);
  slab(kind,kind,rect(x,X,d,D),y,z,c)
 };
 const bar=(...p)=>box(...p,'metal'),glass=(...p)=>box(...p,'glass');
 const joint=(l,r,y,Y,d,c=grout)=>{
  const n=Math.max(1,Math.round((r-l)/1.324));
  for(let i=1;i<n;i++){
   const x=l+i*(r-l)/n;
   bar(x-.006,x+.006,y,Y,d+.002,d+.008,c)
  }
  for(let t=y+.716;t<Y-.14;t+=.723)
   bar(l,r,t-.006,t+.006,d+.009,d+.016,c)
 };
 function pier(l,r,height=top,c=red,d=.084){
  box(l,r,-.549,height,-.231,d,c);
  bar(l,r,-.406,.229,d+.001,d+.028,stone);
  joint(l,r,.247,height-.082,d);
  for(let i=1;i<=4;i++){
   const y=Y*i;
   if(y<height-.17)bar(l,r,y-.066,y-.019,d+.018,d+.046,steel)
  }
  bar(l,r,height,height+.084,-.274,d+.068,cap)
 }
 function beam(l,r,y,z,d,D,c=red2){
  box(l,r,y,z,d,D,c);joint(l,r,y,z,D)
 }
 // Floor-height windows remain clear, with the structural glass behind
 // the stone returns. The core screens use narrower paired mullions.
 function curtain(l,r,n,opt={}){
  const {lightBand=false,fins=false,base=.156}=opt;
  const w=(r-l)/n;
  for(let j=0;j<4;j++){
   const y=Y*j,h=Y*(j+1);
   box(l,r,j?y:-.491,y+base,-.215,.025,j?steel:stone);
   for(let i=0;i<n;i++){
    const a=l+i*w,b=a+w;
    glass(a,b,y+base,h,-.13,-.087,panes[(3*i+5*j+2)%6]);
    bar(a+.003,a+.059,y+base,h,-.085,-.006,dark);
   }
   bar(l,r,h-.823,h-.75,-.002,.043,dark);
   bar(l,r,h-.099,h,.044,.097,steel);
   if(lightBand)box(l,r,h-.545,h-.079,-.022,.118,cap)
  }
  if(fins){
   for(let i=0;i<=n;i++){
    const x=l+.097+i*(r-l-.194)/n;
    box(x-.069,x+.069,.279,H,-.043,.23,light)
   }
   for(let i=1;i<=4;i++)
    bar(l,r,Y*i-.124,Y*i-.041,.233,.267,dark)
  }
 }
 // White ribbons over half-bays: alternating wide casements and tall
 // side lights. A clear transom straddles the exact opening on F1.
 function ribbon(l,r,n){
  const bay=(r-l)/n;
  for(let j=0;j<4;j++){
   const y=j*Y,h=y+Y,lo=y+(j?.498:.455),hi=h-.531;
   for(const [p,q]of entry&&!j?[[l,A],[B,r]]:[[l,r]]){
    box(p,q,j?y:-.524,lo,-.222,.109,j?cap:stone);
    box(p,q,hi,h,-.238,.137,light);
    bar(p,q,lo-.092,lo-.036,.114,.221,stone);
    bar(p,q,hi-.048,hi+.051,.148,.242,steel);
    for(let i=0;i<n;i++){
     const x=l+i*bay,X=x+bay,m=x+bay*.661;
     const aa=Math.max(x,p),bb=Math.min(q,X);if(bb-aa<.01)continue;
     glass(aa,bb,lo,hi,-.118,-.079,panes[(i*7+j*11)%6]);
     for(const t of [x,x+bay*.334,m,X]){
      if(t>aa+.026&&t<bb-.026)bar(t-.026,t+.026,lo,hi,-.075,.026,dark)
     }
     bar(aa,bb,hi-.737,hi-.672,.029,.078,dark);
     for(const [mid,w,s]of [[x+.06,.115,.253],[m,.146,.22],[X-.065,.068,.201]]){
      const t=Math.max(p,mid-w),T=Math.min(q,mid+w);
      if(T-t>.018)box(t,T,y+.018,h-.015,.083,s,light)
     }
     if(j&&(i+3*j)%7===1&&m<bb-.121){
      const t=x+.238,T=m-.177;
      prism('tilted transom','glass',rect(t,T,.348,.381),rect(t,T,.082,.115),hi-.718,hi-.061,0x657986);
      bar(t,T,hi-.749,hi-.683,.329,.394,dark)
     }
    }
   }
   box(l,r,h-.315,h-.186,.26,.347,light)
  }
  for(const x of [l,r])box(x-.124,x+.124,-.328,H+.346,-.074,.289,light);
  box(l,r,H,H+.331,-.247,.272,light);
  beam(l,r,H+.331,top,-.292,.144)
 }
 function doorway(projecting){
  box(A,B,2.64,Y,-.206,.133,light);
  bar(A-.041,B+.041,2.826,2.987,.134,.552,silver);
  for(const x of [A,B])box(x-.201,x+.201,-.27,2.64,-.174,.237,light);
  if(!projecting)return;
  const l=M-3.752,r=M+3.752;
  box(l,r,3.015,3.178,.09,2.59,cap);
  bar(l-.038,r+.038,2.959,3.224,2.538,2.678,silver);
  bar(l,r,2.956,3.049,.241,.329,steel);
  for(let i=0;i<5;i++){
   const x=l+.103+(r-l-.206)*i/4;
   bar(x-.058,x+.058,2.919,3.069,.155,2.574,steel);
   const p=d=>rect(x-.043,x+.043,d,d+.092);
   prism('canopy outer arm','metal',p(2.349),p(1.21),3.214,4.138,steel);
   prism('canopy inner arm','metal',p(.236),p(1.21),3.214,4.138,steel);
   bar(x-.043,x+.043,4.076,4.146,.151,1.304,steel);
   bar(x-.074,x+.074,4.032,4.193,.118,.343,steel)
  }
  for(const x of [l+.141,r-.141]){
   box(x-.147,x+.147,-.219,3.018,.078,.261,light);
   box(x-.156,x+.156,-.273,.517,.264,.291,stone)
  }
 }
 function tower(l,r,n,height){
  pier(l,l+.497,height,red2,.162);pier(r-.504,r,height,red,.161);
  curtain(l+.497,r-.504,n);
  box(l+.497,r-.504,H,height-.618,-.114,-.048,slate);
  glass(l+.527,r-.528,H,height-.619,-.033,.003,0x7d939a);
  for(let i=0;i<=n;i++){
   const x=l+.54+(r-l-1.08)*i/n;
   bar(x-.038,x+.038,H,height-.613,.004,.056,steel)
  }
  beam(l+.497,r-.504,height-.618,height,-.275,.174);
  bar(l,r,height+.003,height+.094,-.332,.21,cap)
  if(height>top+.5){
   box(l+.031,r-.029,top-.588,height,-2.616,-2.391,red2);
   for(const x of [l+.041,r-.237])
    box(x,x+.184,top-.58,height,-2.391,-.215,brick);
   box(l+.04,r-.041,height-.212,height-.023,-2.394,-.239,brick);
   bar(l+.02,r-.02,height,height+.087,-2.674,-2.32,cap)
  }
 }
 if(north&&k===0){
  // North return in 013, east (left in photo) to west.
  tower(0,8.206,4,top);
  curtain(8.206,11.457,2,{lightBand:true});
  ribbon(11.457,L-8.391,10);
  tower(L-8.391,L,4,top+1.546);
  beam(8.206,11.457,H,top,-.315,.156)
 }else if(north){
  tower(0,5.759,4,top+1.312);
  pier(5.759,7.133);
  for(const [x,X]of [[7.133,A],[B,L-2.636]]){
   if(X-x>.15){curtain(x,X,Math.max(1,Math.round((X-x)/.973)),{fins:true});beam(x,X,H,top,-.26,.156)}
  }
  for(let j=1;j<4;j++){
   const lo=j*Y,hi=lo+Y;
   box(A,B,lo,lo+.269,-.139,.063,cap);
   glass(A,B,lo+.269,hi,-.121,-.087,panes[j]);
   for(let i=0;i<=3;i++){
    const x=A+(B-A)*i/3;
    box(x-.064,x+.064,lo+.269,hi,-.074,.216,light)
   }
   bar(A,B,hi-.832,hi-.728,.031,.111,dark)
  }
  beam(A,B,H,top,-.26,.157);
  pier(L-2.636,L);
  doorway(true)
 }else if(south){
  // 004 / 051: solid end cheek, narrow sun screen, paired white wall
  // and a deep red return standing in front of the taller corner core.
  pier(0,2.19,top+.246);
  curtain(2.19,9.24,12,{fins:true});
  beam(2.19,9.24,H,top+.246,-.31,.076);
  pier(9.24,12.273);
  ribbon(12.273,L-7.638,10);
  pier(L-7.638,L);
  doorway(false)
 }else{
  // Central glazed volume and the fine, pale floor divisions of 039.
  const l=3.225,r=L-3.214;
  pier(0,l,top+.914);pier(r,L,top+.914);
  curtain(l,r,9,{lightBand:true});
  beam(l,r,H,top+.914,-.327,.103);
  bar(l,r,top+.916,top+1.023,-.39,.184,cap)
 }
 root.userData.adminEnd45=true;
 root.userData.endEdges45??=[];root.userData.endEdges45.push(k)
}
