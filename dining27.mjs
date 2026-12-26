// Dining exterior. Preserve the original filleted RC2 envelope and actual upper slab returns.
import {liyuanScreen45,projectLiyuan45} from './liyuanScreen45.mjs';
import {liyuanRoof45} from './liyuanRoof45.mjs';
import {sections26}from './sections26.mjs';
import {lobby27}from './porches27.mjs';
export function dining27(T,h,cast,slabs){
 const b=sections26(T,h),{slab,prism,beam,root}=b;
 const {P,L,ticks,bar,row,continuous,soff}=lobby27(h,b);
 const dark=0x3c4850,blue=0x495c68,alu=0x56616a,ice=0xd9dbd6,cream=0xe6e4de;
 const lin=(a,b,f)=>a.map((c,i)=>c+(b[i]-c)*f);
 const R=h.ring,uv=(u,v)=>lin(lin(R[0],R[1],u),lin(R[3],R[2],u),v);
 const rect=(x,z,U,V)=>[uv(x,z),uv(U,z),uv(U,V),uv(x,V)];
 // Deep reveal. The stage already supplies glazing all the way to both corners.
 continuous('lowerReturn',ticks,-.214,5.628,soff+.736,5.221,0xdddcd6,ice,0x999b98);
 for(let sign of [-1,1]){
  let x=sign*15.62;
  beam('flank','glass',P(x,.113),P(x,6.53),.071,4.337,.062,0x485960);
  for(let i=0;i<5;i++){
   let z=.235+i*1.46;
   beam('flankBead','metal',P(x,z),P(x,z+.106),.062,4.357,.151,alu);
  }
 }
 // The wood-clad angled cheeks stay beyond the anonymous room and connecting landing.
 for(let [x,X,lo,hi] of [[-22.53,-15.89,-21.87,-16.82],[26.12,36.50,27.62,35.16]]){
  const rise=(x,X,z,Z)=>[P(x,z),P(X,z),P(X,Z),P(x,Z)];
  prism('woodShoulder','body',rise(lo,hi,2.78,16.61),rise(x,X,.81,17.88),.018,5.242,0x704130);
  for(let j=1;j<=9;j++){
   let y=.519*j,s=(y-.018)/5.224;
   let z=2.78+(.81-2.78)*s;
   beam('boardBreak','metal',P(lo+(x-lo)*s,z-.023),P(hi+(X-hi)*s,z-.023),y,.033,.018,0xb58058);
  }
 }
 for(let [x,X]of [[-16.96,-15.675],[15.66,19.45],[19.45,39.95]]){
  beam('shadeGlass','glass',P(x,3.03),P(X,3.03),.097,5.023,.059,blue);
  let n=Math.max(1,Math.round((X-x)/1.585));
  for(let i=0;i<n;i++){let a=x+.052+(X-x-.106)*i/n;beam('shadeFin','metal',P(a,3.03),P(a+.094,3.03),.068,5.054,.15,alu)}
 }
 const strip=(tag,k,a,b,z,Z,y,Y,c)=>slab(tag,k,rect(a,z,b,Z),y,Y,c);
 // Recessed upper glazing behind the cast south and north openings.
 for(let [a,A,z,Z,bot,top,n,f] of [[.117,.529,.871,.872,6.157,14.48,8,1],[.605,.917,.853,.854,8.74,14.47,17,2],[.051,.937,.102,.103,6.416,14.24,17,0]]){
  strip('ribbonGlass','glass',a,A,z,Z,bot,top,blue);
  for(let i=0;i<n;i++){
   let x=f===1?.128+i*.0547:a+i*(A-a)/n,w=f===1?.0067:.001;
   strip('ribbonBar',f===1?'body':'metal',x,x+w,f===1?.873:f===2?.854:.098,f===1?.884:f===2?.857:.101,bot+.022,top-.037,f===1?cream:dark)
  }
  for(let k=1;k<=3;k++){
   const y=f===1?[0,8.26,10.32,12.39][k]:bot+k*(top-bot)/4;
   strip('windowBeam','body',a+.005,A-.006,f===1?.873:f===2?.854:.093,f===1?.8838:f===2?.858:.096,y-.043,y+(f===1?.278:.034),f===1?cream:dark);
  }
 }
 for(let side of [0,1]){
  const x=side?.958:.042;
  strip('endGlass','glass',x,x+.001,.119,.843,side?8.14:6.225,14.417,0x44535f);
  for(let j=0;j<15;j++){let z=.131+j*.048;strip('endRib','metal',x+(side?.002:-.003),x+(side?.005:-.001),z,z+.0026,side?8.27:6.44,14.18,alu)}
  for(let [lo,z,Z]of (side?[[9.64,.126,.712],[10.38,.396,.832],[12.13,.396,.662],[13.26,.125,.412]]:[[7.61,.195,.736],[9.52,.292,.793],[11.36,.14,.717],[13.16,.29,.796]])){
   strip('brow','body',x+(side?.006:-.016),x+(side?.016:-.006),z,Z,lo,lo+.211,ice)
  }
 }
 strip('innerRoof','body',.046,.954,.104,.865,15.051,15.193,0x92948f);
 for(let i=0;i<5;i++){
  const x=.10+i*.171;
  strip('roofBlock','body',x,x+.069,.179,.272,15.198,15.834,0xbbbeb6);
  strip('roofLid','metal',x-.004,x+.073,.176,.275,15.849,15.929,0x868b87);
 }
 b.finish();
 delete root.userData.preclosed25;root.userData.retainedEnds27=true;
 root.add(slabs,cast);
 liyuanScreen45(T,h,root,rect,P);
 projectLiyuan45(T,h,root,slabs,cast,rect);
 liyuanRoof45(T,h,root,uv);
 root.userData.source='学生餐厅 002、019、025，荔园食堂及附近 1–6，DJI_0276 00:13。开间按图估算，保留游戏楼板与入口坐标。';
 return root;
}
