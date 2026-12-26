// DJI_0278 / DJI_0119: Lan 3, 2, 4 and 1. SW and SE stairs have a separate,
// taller bay beside the narrow red return. Dimensions are game-space fits.
import {condenser45} from './balconyDetails45.mjs';
export const orchidBay45=id=>id==='N01'||id==='N02'||id==='N03'||id==='N04';
export const orchidStart45=9.84;
export function orchidAxis45(id,grid,R){
 if(!orchidBay45(id))return null;
 const [x,z]=R[3],dx=R[2][0]-x,dz=R[2][1]-z,L=Math.hypot(dx,dz);
 const term=4.39/L,main=orchidStart45/L,join=.237;
 const map=(u,west=u<grid)=>{
  if(u<=.022||u>=join)return u;
  if(west)return .022+(u-.022)*(term-.022)/(grid-.022);
  return main+(u-grid)*(join-main)/(join-grid)
 };
 // The legacy glass data contains separately clipped, absolute vertices.
 // Invert the original quadrilateral, then move them with their own source
 // wall. Only the south and north red terminal faces share the split line.
 const ex=R[0][0]-x,ez=R[0][1]-z;
 const sx=R[1][0]-R[0][0]-dx,sz=R[1][1]-R[0][1]-dz;
 function patch(position,index){
  for(let i=0;i<position.length;i+=3){
   const X=position[i]-x,Z=position[i+2]-z;
   let u=0,v=0;
   for(let j=0;j<4;j++){
    const C=dx+v*sx,D=dz+v*sz,E=ex+u*sx,F=ez+u*sz;
    const A=X-u*C-v*ex,B=Z-u*D-v*ez,J=C*F-D*E;
    u+=(A*F-B*E)/J;v+=(B*C-A*D)/J
   }
   if(u<=.022||u>=join)continue;
   const source=index[10*Math.floor(i/9)];
   const west=Math.abs(u-grid)<.0001?source>=18&&source<=25:u<grid;
   const shift=map(u,west)-u;
   position[i]+=shift*(dx+v*sx);position[i+2]+=shift*(dz+v*sz)
  }
 }
 return {map,patch}
}
export function orchidEnd45(part,id){
 const red=0xae523b,clay=0x9a4935,brick=0x803e30,band=0xecebe3,light=0xdcded9,
  inner=0xa7aba8,shadow=0x868988,metal=0x454b4e,edge=0x69716f,brown=0x6b342b;
 const one=id==='N04',X=6.39,west=X-1.696,east=X+1.696;
 const box=(a,b,d,D,y,Y,col,near=false)=>part((a+b)*.5,(d+D)*.5,(y+Y)*.5,b-a,Y-y,D-d,col,near);
 const rail=(a,b,d,y,n)=>{
  const len=b-a;
  part((a+b)*.5,d,y+.994,len,.064,.064,metal);
  part((a+b)*.5,d,y+.109,len,.046,.043,edge,true);
  part((a+b)*.5,d,y+.84,len,.028,.033,edge,true);
  for(let i=0;i<=n;i++)part(a+(i+.5)*len/(n+1),d,y+.531,i%5?.029:.044,.932,.032,metal,true)
 };
 // The open end of the real, collision-tested stair faces south. Its foot
 // and top landing centreline is d=2.245. Keep this side open toward the main bar.
 box(X-1.925,west,.19,7.845,.006,22.48,light);
 box(east,X+1.925,3.135,7.845,.006,22.48,inner);
 box(X-1.925,X+1.925,7.845,8.105,0,22.48,shadow);
 box(east,X+1.925,.19,1.037,0,22.48,band);
 box(4.285,4.496,.104,1.16,.02,22.48,clay);
 box(8.30,8.526,.103,1.163,.02,22.48,one?clay:light);
 box(8.513,orchidStart45,.196,.978,one?3.093:.003,19.65,one?red:band);
 box(4.457,west,.133,.238,.024,22.61,band);
 box(east,8.323,.132,.235,.021,22.61,band);
 box(X-1.925,X+1.925,8.106,10.93,19.245,19.53,inner);
 box(3.06,9.01,10.72,11.35,.02,19.58,clay);
 for(let k=0;k<6;k++){
  const y=3.25*k;
  // Slab from the parapet to the cut, short dark reveal at the nosing.
  // The visible stair itself is the same triangle range used indoors.
  if(k){
   box(west,east,.154,3.135,y-.403,y-.025,light);
   box(west,east,.139,.275,y-.531,y-.014,band);
   box(west,east,.29,1.37,y-.024,y-.001,inner);
   rail(west,east,.615,y,21);
   for(const u of [west+.046,east-.046])part(u,.934,y+.994,.063,.064,.674,metal,true);
   for(const v of [west+.023,east-.023])part(v,3.9,y-.155,.045,1.01,7.16,shadow,true)
  }
  // Return beams connect each opening to the host floor, leaving all
  // landing approaches free. Neutral returns carry the tower beyond L6.
  box(east,orchidStart45,1.03,3.14,y+2.82,y+3.234,inner);
  box(west-.045,west+.012,3.11,7.82,y+.16,y+.32,shadow,true);
  box(east-.012,east+.045,3.19,7.82,y+.16,y+.32,shadow,true)
 }
 // The green-grey panel is visible directly above the shop forecourt.
 // It is a fixed light, with no new ground-level entry.
 if(one){
 box(west,east,.554,.712,.011,.39,light);
 box(west,east,.669,.744,.39,2.729,0x48716f);
 for(let k=0;k<=4;k++)part(west+(east-west)*k/4,.635,1.535,.061,2.398,.072,metal);
 for(const y of [.379,1.063,2.04,2.70])part(X,.633,y,east-west,.058,.078,metal);
 }else box(west,east,.312,.785,.011,2.722,red);
 box(west,east,6.53,6.628,19.345,22.42,shadow);
 box(west,east,.18,1.205,19.17,19.492,band);
 box(west,east,.204,1.215,19.49,19.55,edge);
 // Recessed, unoccupied headroom under a higher roof. No invented
 // stair to the roof or door through the parapet.
 box(west,east,2.67,2.81,19.57,22.38,0x495052);
 box(west,east,.67,2.81,19.483,19.624,inner);
 rail(west,east,.62,19.61,21);
 box(X-2.115,X+2.136,.106,8.29,22.379,22.608,light);
 box(X-2.106,X+2.123,.092,8.278,22.608,22.644,0x9d998c);
 for(const u of [4.347,8.439])part(u,4.189,22.727,.146,.173,8.211,0x666665);
 for(const d of [.151,8.203])part(X,d,22.727,3.974,.173,.128,0x636263);
 for(const d of [3.03,5.65])part(X,d,22.652,3.921,.014,.047,0x87847d,true);
 // Short adjacent balcony, red returns and AC cages. The lower part of
 // Lan 2 & 3 adjoins the two existing low links. Keep their abutments clear.
 const a=one?2.775:1.394,b=4.251;
 if(one){
  box(1.318,a,.112,.929,0,20.845,red);
  box(a,b,.155,.903,0,3.276,red)
 }
 for(let k=one?1:3;k<6;k++){
  const y=3.25*k;
  box(a,b,.685,.823,y+.04,y+3.22,one?brick:brown);
  box(a+.085,b-.063,.622,.689,y+.24,y+2.52,one?0x313535:0x58342f);
  box(one?a+.13:b-.876,b-.122,.553,.627,y+.23,y+2.321,0x333a3c);
  part(b-.477,.54,y+1.332,.041,2.013,.024,metal,true);
  box(a,b,.152,.828,y+.011,y+.207,one?inner:band);
  box(a-.038,a+.066,.132,.83,y+.163,y+3.264,one?clay:band);
  if(!one)box(a,b,.14,.812,y+3.067,y+3.25,band);
  rail(a+.052,b-.061,.127,y+.183,one?7:14);
  condenser45(part,one?(a+b)/2:a+.664,y+.221,1);
  if(one)part(a-.12,.058,y+1.652,.038,3.253,.031,0xc5b29c,true)
 }
 if(!one)box(1.379,4.29,.22,.807,.002,9.778,red);
 box(one?a:1.311,4.288,.136,.861,19.483,20.766,red);
 box(1.311,4.283,.126,.994,20.766,20.898,band)
}
