// Generic public-flight handrails. Built only over the game's existing stair strips.
const cache=new WeakMap();
export function flightStudy(h){
 if(cache.has(h))return cache.get(h);
 const lines=[],steps=h.flights||[];
 const geometry=(s,u,v,y)=>{
  const c=Math.cos(s.a),d=Math.sin(s.a);
  return [s.c[0]+c*u-d*v,y,s.c[1]+d*u+c*v]
 };
 function run(s,l0,w0,y0,l1,w1,y1,k){
  const a=geometry(s,l0,w0,y0),b=geometry(s,l1,w1,y1),dx=b[0]-a[0],dz=b[2]-a[2],d2=dx*dx+dz*dz;
  lines.push({a,b,dx,dz,d2,k});
 }
 for(const s of steps){
  const half=s.run*.5,dy=s.rise/s.steps;
  for(const side of [-1,1]){
   const w=side*(s.width/2-.022),v=side*(s.width/2+.087);
   run(s,-half+.085,w,s.start+dy*.8,half-.085,w,s.end,'stair');
   // Horizontal edge protection for the upper slab opening. No bar across the landing.
   run(s,-half,v,s.end,half-.065,v,s.end,'apron');
  }
  if(s===steps.at(-1))run(s,-half-.034,-s.width*.5-.089,s.end,-half-.034,s.width*.5+.089,s.end,'apron')
 }
 cache.set(h,lines);return lines;
}
export function hitsFlightGuard(h,point,y,H,r){
 if(!h.stair||Math.abs(point[0]-h.stair.c[0])>h.stair.run/2+1.4||Math.abs(point[1]-h.stair.c[1])>h.stair.run/2+1.4)return false;
 for(const L of flightStudy(h)){
  const x=point[0]-L.a[0],z=point[1]-L.a[2],t=Math.max(0,Math.min(1,(x*L.dx+z*L.dz)/L.d2));
  if((x-t*L.dx)**2+(z-t*L.dz)**2>(r+.032)**2)continue;
  const low=L.a[1]+(L.b[1]-L.a[1])*t;
  if(y<low+(L.k==='stair'?1.02:1.117)&&y+H>low-.026)return true
 }
 return false
}
export function drawFlightGuard(h,quad){
 function beam(a,b,w,height,offset,color){
  const dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz)||1,x=dz*w/(2*d),z=-dx*w/(2*d);
  const v=(pt,s,y)=>[pt[0]+x*s,pt[1]+offset+y,pt[2]+z*s],ring=p=>[v(p,1,0),v(p,-1,0),v(p,-1,height),v(p,1,height)],u=ring(a),v2=ring(b);
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(u[i],u[j],v2[j],v2[i],color)}
  quad(...u,color);quad(...v2,color)
 }
 // Step cap and contrast nosing meet the rendered front riser.
 for(const s of h.flights){
  const c=Math.cos(s.a),d=Math.sin(s.a),w=s.width*.485;
  const pt=(u,y,v)=>[s.c[0]+c*u-d*v,y,s.c[1]+d*u+c*v];
  for(let j=0;j<s.steps;j++){
   const u=-s.run/2+j*s.run/s.steps-.002,y=s.start+(j+1)*s.rise/s.steps+.0025;
   quad(pt(u,y,w),pt(u,y,-w),pt(u+.043,y,-w),pt(u+.043,y,w),0x717169);
   quad(pt(u,y,w),pt(u,y,-w),pt(u,y-.026,-w),pt(u,y-.026,w),0xcebd9a)
  }
 }
 for(const {a,b,k,d2}of flightStudy(h)){
  const n=Math.ceil(Math.sqrt(d2)/1.42),H=k==='stair'?.966:1.063;
  beam(a,b,.063,.051,H,k==='stair'?0x845e3e:0x616f70);
  beam(a,b,.026,.023,.196,0x9ba6a6);
  beam(a,b,.022,.02,H-.231,0xa6adab);
  for(let i=0;i<=n;i++){
   const pt=a.map((v,j)=>v+(b[j]-v)*i/n);
   beam([pt[0]-.023,pt[1],pt[2]],[pt[0]+.023,pt[1],pt[2]],.046,H+(k==='stair'?.164:.02),k==='stair'?-.165:-.023,0x929e9b)
  }
 }
}

