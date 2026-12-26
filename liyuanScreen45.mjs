import {sections26} from './sections26.mjs';

// N13 only. The photo's seven large bays and seven horizontal lights are
// curtain-wall divisions; the four game floors have their own floor plan.
export function liyuanScreen45(T,h,root,rect,P){
 const b=sections26(T,h),{slab,beam}=b;
 const white=0xe6e4de,frame=0x303c43,metal=0x53606a;
 const strip=(name,k,a,A,z,Z,y,Y,c)=>slab(name,k,rect(a,z,A,Z),y,Y,c);
 // South-west side, narrower alternating horizontal lights. The two outermost
 // strips of glass are intentionally narrower than the seven internal bays.
 for(const y of [7.22,9.29,11.35])
  strip('gridRail45','body',.122,.523,.873,.8838,y-.04,y+.174,white);
 for(let i=0;i<7;i++){
  const x=.13135+i*.0547;
  strip('splitSash45','metal',x+.0269,x+.0277,.8721,.875,6.26,14.31,frame);
  for(const s of [.008,.046]){
   strip('topSash45','metal',x+s,x+s+.0008,.8721,.875,12.61,14.32,frame);
  }
 }
 // Recessed east bay. Narrow louvres stop at different jambs. A deep return
 // connects the curtain wall to the cast corner instead of floating on it.
 for(const [a,A,y,n]of [[.609,.865,13.71,2],[.609,.911,12.04,4],[.641,.854,10.39,3],[.817,.908,9.18,2]]){
  for(let j=0;j<n;j++){
   const t=y+j*.171;
   strip('sunBlade45','metal',a,A,.856,.868,t,t+.078,j%2?metal:frame);
  }
 }
 for(const x of [.606,.915])strip('jamb45','body',x-.003,x+.002,.851,.877,8.76,14.47,0x9b9c98);
 for(const y of [8.765,14.405])strip('reveal45','body',.605,.918,.852,.878,y,y+.047,0x8a8b86);
 // East photograph 025. Group the offset white wings in pairs over
 // the much finer dark transoms. The lower glazing sits inside the overhang.
 for(const [z,Z,y]of [[.125,.396,10.38],[.125,.18,11.02],[.252,.609,11.02],[.657,.781,11.02],
                       [.125,.433,12.69],[.426,.741,12.69],[.715,.793,13.26]]){
  strip('endFlash45','body',.959,.976,z,Z,y,y+.312,white);
 }
 for(const y of [8.71,9.16,9.57,10.19,10.96,11.47,12.03,12.58,13.18,13.8])
  strip('endSpandrel45','metal',.959,.965,.125,.836,y,y+.085,frame);
 for(const [z,Z,y]of [[.126,.712,9.64],[.396,.832,10.38],[.396,.662,12.13],[.125,.412,13.26]])
  strip('endFascia45','body',.959,.977,z,Z,y+.157,y+.392,white);
 strip('eastReturn45','glass',.946,.949,.103,.493,.12,5.24,0x344450);
 for(let i=0;i<=10;i++){
  const z=.103+i*.0386;
  strip('endUpright45','metal',.949,.952,z,z+.002,.087,5.24,frame);
 }
 for(const y of [.46,1.16,1.73,2.56,3.43,4.14,4.84])
  strip('endTransom45','metal',.949,.958,.103,.491,y,y+.105,frame);
 for(const [z,Z,y] of [[.107,.423,.72],[.119,.376,2.11],[.106,.424,3.63],[.107,.207,4.93],[.308,.48,4.93]]){
  strip('lowerShade45','body',.949,.972,z,Z,y,y+.294,y>4?0xdadad6:0xc9ccc9);
 }
 strip('eastJamb45','body',.935,.962,.102,.122,.025,5.24,white);
 b.prism('eastKnee45','body',rect(.929,.453,.962,.517),rect(.929,.468,.962,.553),.018,5.244,white);
 const wood=[0xbb7148,0xa55934,0xb7683c,0xbc7248,0xc8814f,0x9d5431];
 // The two timber-clad piers taper up to the soffit. Boards turn the corner.
 for(const [x,X,lo,hi]of [[-22.53,-15.89,-21.87,-16.82],[26.12,36.50,27.62,35.16]]){
  const pier=y=>{
   const f=(y-.018)/5.224;
   return [lo+(x-lo)*f,hi+(X-hi)*f,2.78-1.97*f,16.61+1.27*f];
  };
  for(let j=0;j<30;j++){
   const y=.032+j*.173,Y=y+.163;
   const [a,A,z,Z]=pier((y+Y)/2),c=wood[(j*7+Math.floor(j/5))%6];
   beam('board45','body',P(a-.052,z-.044),P(A+.052,z-.044),y,Y-y,.067,c);
   for(const edge of [a-.043,A+.043])beam('return45','body',P(edge,z-.045),P(edge,Z),y,Y-y,.056,c);
  }
 }
 // Rooftop skylight, set back from the south edge. DJI_0276 frame 13 s.
 strip('lightwell45','glass',.70,.836,.512,.692,15.203,15.258,0x344046);
 for(const [a,A,z,Z]of [[.692,.70,.508,.696],[.836,.844,.508,.696],[.692,.844,.504,.513],[.692,.844,.691,.70]])
  strip('wellCoping45','body',a,A,z,Z,15.195,15.66,white);
 b.finish();
 // These new closed returns have no corresponding vertices in the baked V21
 // AO table. Keep them separately shaded, just as the other added trim is.
 for(const m of b.root.children.slice()){
  m.name='N13 / V45 '+m.name;m.userData.artReturn=true;
  root.add(m);
 }
 root.userData.liyuan45={grid:[7,7],openings:[[.122,.524,6.37,14.23],[.609,.912,8.98,14.25]],details:b.root.userData.solidSchedule25};
}

// The upper cantilever extends past the doorway. Map its depth about the
// north curtain wall, leaving lobby steps, door, slab masks and stairs fixed.
export function projectLiyuan45(T,h,root,slabs,cast,facePlan){
 const [nx,nz]=h.door.n,[x,z]=h.door.p,[cx,cz]=h.c;

 const M=new T.Matrix4(),N=new T.Matrix3(),n=new T.Vector3();
 const d=.302; // 9.6 game metres at the south face
 M.makeScale(1,1,1);
 M.elements[0]+=d*nx*nx;M.elements[8]+=d*nx*nz;
 M.elements[2]+=d*nx*nz;M.elements[10]+=d*nz*nz;
 const base=d*((cx-x)*nx+(cz-z)*nz-37.2);
 M.setPosition(nx*base,0,nz*base);N.getNormalMatrix(M);
 for(const m of [...root.children,...cast.children]){
  if(!m.isMesh||m===slabs)continue;
  const g=m.geometry,p=g.attributes.position,a=g.attributes.normal;
  for(let i=0;i<p.count;i++){
   if(p.getY(i)<5.25)continue;
   n.fromBufferAttribute(p,i).applyMatrix4(M);p.setXYZ(i,n.x,n.y,n.z);
   n.fromBufferAttribute(a,i).applyMatrix3(N).normalize();a.setXYZ(i,n.x,n.y,n.z);
  }
  g.computeBoundingSphere();
 }
 // Continue the eastern timber pier up to the cantilever.
 const lid=sections26(T,h);
 const at=(a,b)=>[x+nz*a+nx*b,z-nx*a+nz*b];
 const rect=(a,A,b,B)=>[at(a,b),at(A,b),at(A,B),at(a,B)];
 const top=([X,Z])=>7.044-.0453*((X-x)*nx+(Z-z)*nz);
 const wood=[0xbb7148,0xa55934,0xb7683c,0xbc7248,0xc8814f,0x9d5431];
 lid.slab('woodCap45','body',rect(-22.53,-15.89,.81,5.9),5.219,top,0x915133);
 lid.slab('timberReveal45','body',rect(-22.53,-22.36,5.88,17.88),5.218,top,0x91492d);
 for(let j=0;j<10;j++){
  const y=5.231+j*.173,Y=y+.163,c=wood[(j+1)%6];
  const stop=Math.min(17.88,(7.044-y-.016)/.0453);
  const cap=p=>Math.min(Y,top(p));
  lid.slab('endBoard45','body',rect(-22.592,-22.518,.76,stop),y,cap,c);
  lid.slab('frontBoard45','body',rect(-22.588,-15.832,.748,.811),y,cap,c);
 }
 // Solid white web joins the lower jamb to the raised east soffit.
 lid.slab('eastWeb45','body',facePlan(.929,.468,.962,.553),5.243,p=>top(p)+.38,0xe6e4de);
 lid.slab('recess45','metal',rect(-20.78,-20.68,16.51,21.13),.018,p=>top(p)+.082,0x384650);
 for(const d of [16.95,17.85,18.75,19.65,20.55])
  lid.slab('recessRib45','metal',rect(-20.91,-20.73,d,d+.049),.018,p=>top(p)+.056,0x25323b);
 lid.finish();
 for(const m of lid.root.children.slice()){
  m.name='N13 / 挑檐木饰面';m.userData.artReturn=true;root.add(m);
 }
 for(const row of cast.userData.fillets.checks){
  row.samples=row.samples.map(p=>n.fromArray(p).applyMatrix4(M).toArray());
  row.normals=row.normals.map(q=>n.fromArray(q).applyMatrix3(N).normalize().toArray());
 }
}
