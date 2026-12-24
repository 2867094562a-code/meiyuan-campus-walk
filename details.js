// Whitebox silhouette overlays from campus image-reference evidence.
// All new facade panels are coplanar paint/finish on existing collision walls,
// roof profiles are strictly inside locked XY footprint; no extra colliders or doors.
export function addArchitecture(h, api) {
 const {quad,tri,plates} = api;
 const ring=h.ring, H=h.height, d=h.door;
 const edge=(a,b)=>{let dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);return {L,dx:dx/L,dz:dz/L,nx:dz/L,nz:-dx/L}};
 const f=(a,e,s,y,offset=.091)=>[a[0]+s*e.dx+offset*e.nx,y,a[1]+s*e.dz+offset*e.nz];
 const panel=(a,e,u,v,y,Y,c,offset=.091)=>{if(v-u<.015||Y-y<.015)return;quad(f(a,e,u,y,offset),f(a,e,v,y,offset),f(a,e,v,Y,offset),f(a,e,u,Y,offset),c);};
 function everyWall(func){
 ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length],e=edge(a,b);let segments=[[0,e.L]];
 if(i===d.edge){const k=(d.p[0]-a[0])*e.dx+(d.p[1]-a[1])*e.dz;segments=[[0,k-d.w/2],[k+d.w/2,e.L]];if(H>2.71)func(a,e,k-d.w/2,k+d.w/2,2.71,true,i);}
 for(const [u,v] of segments) if(v-u>.1)func(a,e,u,v,0,false,i);
 });
 }
 function roof(scale1,scale2,height,color,sideColor) {
   const c=h.c, lerp=(p,s)=>[c[0]+(p[0]-c[0])*s,c[1]+(p[1]-c[1])*s];
   const layer1=ring.map(p=>lerp(p,scale1)), layer2=ring.map(p=>lerp(p,scale2));
   if(scale1===1 && scale2===1){plates([{o:ring,h:[]}],H+.007,color);return;}
   for(let i=0;i<ring.length;i++){const j=(i+1)%ring.length,a=layer1[i],b=layer1[j],cc=layer2[j],dd=layer2[i];quad([a[0],H+.006,a[1]],[b[0],H+.006,b[1]],[cc[0],H+height,cc[1]],[dd[0],H+height,dd[1]],sideColor)}
   plates([{o:layer2,h:[]}],H+height,color);
 }
 if(h.id==='L01'){
   // Photos reveal a standing silver glazed block, dense vertical fins, ochre low side wedge/underbuild.
   // Facade finish suggests recessed underside but does not alter approved opening/volume.
   everyWall((a,e,u,v,base,upper,i)=>{
    const plinth=Math.max(3.1,H*.15), Y=Math.max(base,plinth);
    panel(a,e,u,v,base,Math.min(plinth,H), i%2?0x8f9a98:0xaaa99b);
    if(upper)panel(a,e,u,v,base,Math.min(H,base+.6),0x8e9d9d,.093);
    panel(a,e,u,v,Y,H,0x99aaab,.094);
    const n=Math.max(1,Math.ceil((v-u)/1.42)),step=(v-u)/n;
    for(let k=0;k<n;k++){const q=u+k*step; panel(a,e,q,q+step*.17,Y,H,0xdce3de,.096); panel(a,e,q+step*.23,q+step*.33,Y,H,0xbccbc9,.095);}
    for(let y=3.6;y<H-.01;y+=3.6) panel(a,e,u,v,Math.max(Y,y-.045),y+.045,0xc1cfcc,.097);
    panel(a,e,u,v,Math.max(Y,H-.38),H,0xc9d5d1,.098);
   });
   roof(1,1,0,0xbcc6bd,0xbcc6bd);
 } else if(h.id==='L02'){
   // Oval/circular-segment auditorium plan is retained. Curved glazing fronts the reddish masonry rear.
   const arcSide=2; // orientation estimate, not a surveyed front.
   everyWall((a,e,u,v,base,upper,i)=>{
      const glazed=i!==7&&i!==8&&i!==9;
      panel(a,e,u,v,base,H,glazed?0x91a7a8:0xb87857);
      if(glazed){
        const n=Math.max(1,Math.ceil((v-u)/2.05)),step=(v-u)/n;
        for(let k=0;k<n;k++){let p=u+k*step;panel(a,e,p,p+step*.075,base,H,0xe0dfd2,.093);}
        for(let y=3.2;y<H-.2;y+=3.15)panel(a,e,u,v,Math.max(y,base),y+.17,0xd2d5c9,.095);
        panel(a,e,u,v,Math.max(base,H-.48),H,0xdddcd0,.096);
      }else{
       for(let y=3.25;y<H-.1;y+=3.2)panel(a,e,u,v,Math.max(y,base),y+.085,0xb16c48,.094);
      }
   });
   roof(1,.83,.28,0xd3d1c4,0xc8c9be);
 } else if(h.id==='W01'){
   // Orange-red gym facade, broad perimeter blades and a light shallow dome.
   everyWall((a,e,u,v,base,upper,i)=>{
      panel(a,e,u,v,base,Math.min(H,2.95),0xa59582);
      const low=Math.max(base,Math.min(H,2.95));
      panel(a,e,u,v,low,H,0xb96e4b,.093);
      const n=Math.max(1,Math.ceil((v-u)/3.65)),step=(v-u)/n;
      for(let k=0;k<n;k++){
        const p=u+k*step;panel(a,e,p,p+step*.24,low,H,0xd39363,.096);panel(a,e,p+step*.25,p+step*.29,low,H,0x9d593d,.098);
      }
      panel(a,e,u,v,Math.max(base,H-.64),H,0xc3b0a0,.099);
   });
   roof(1,.63,Math.max(.65,H*.11),0xd4d4cb,0xc4c9c3);
 } else if(h.id==='W02'){
   // Lightweight undulating roof profile from public grandstand photography.
   const rz=h.bb[3]-h.bb[1],mid=(h.bb[1]+h.bb[3])/2,rh=p=>H+.22+Math.max(.65,H*.21)*(1+.5*Math.cos((p[1]-mid)/rz*2*Math.PI));
   const c=h.c;
   for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length];quad([a[0],H+.003,a[1]],[b[0],H+.003,b[1]],[b[0],rh(b),b[1]],[a[0],rh(a),a[1]],0xadbdbc);tri([a[0],rh(a),a[1]],[b[0],rh(b),b[1]],[c[0],H+.9,c[1]],0xb9c9c6);}
 } else if('A'.includes(h.id[0])) {
   // Generic teaching-group public facade: bright frame field, terracotta ends.
   // Individual teaching-block identities not established by photo correspondence.
   everyWall((a,e,u,v,base,upper,i)=>{
      if(v-u<.8)return;
      const blank=e.L<Math.min(23,(h.bb[2]-h.bb[0])*.53) && (i===0||i===3||i===5);
      if(blank){panel(a,e,u,v,base,H,0xbc7e5f);return;}
      for(let y=0;y<H-.01;y+=3.6){
        const lo=Math.max(base,y),top=Math.min(H,y+3.6);if(top<=lo)continue;
        panel(a,e,u,v,lo,Math.min(top,y+.94),0xd9dbd0);
        panel(a,e,u,v,Math.max(lo,y+2.66),top,0xd6dad1);
        let n=Math.max(1,Math.ceil((v-u)/3.3)),step=(v-u)/n;
        for(let k=0;k<=n;k++){const x=u+k*step;panel(a,e,Math.max(u,x-.115),Math.min(v,x+.115),Math.max(lo,y+.94),Math.min(top,y+2.66),0xdadcd4,.093);}
      }
   });
 }
}
