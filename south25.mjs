import {infoEdge45,infoGrid45} from './infoWings45.mjs';
import {adminEnd45} from './adminEnd45.mjs';
import {buildTower45,addAdminLinks45} from './tower45.mjs';
import {sections25} from './sections25.mjs';
export const frameCampus25=id=>['G01','G02','G04','G07'].includes(id);
export function southCourt25(T,h){
 if(h.id==='G07')return buildTower45(T,h);
 const {slab,beam,prism,finish,root}=sections25(T,h),r=h.ring,it=h.id==='G04',north=h.id==='G01';
 const ivory=0xe8e5da,brick=0xab4b36,ochre=0xbb563b,lint=0xa19f96,lip=0xd5d2ca,frame=0x26353d;
 const p=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function side(a,b,previous,next){
  const len=Math.hypot(a[0]-b[0],a[1]-b[1]),u=(b[0]-a[0])/len,v=(b[1]-a[1])/len;
  function joint(start,stop){
   if(!start||!stop)return 0;
   const X=stop[0]-start[0],Z=stop[1]-start[1],L=Math.hypot(X,Z);
   return (v*X-u*Z)/(L+u*X+v*Z)
  }
  const m=joint(previous,a),n=joint(b,next);
  // Each layer is mitred on the angle bisector at both ends. Interior and
  // exterior vertices share that cut, so successive return caps do not overlap.
  const on=(x,d)=>{
   const B=x+d*(m*Math.max(0,1-x/3.5)+n*Math.max(0,1-(len-x)/3.5));
   return [a[0]+B*u-d*v,a[1]+B*v+d*u]
  };
  // Directed anti-clockwise exterior. z1,z2 are signed projections along the exterior normal.
  function part(name,m,l,r,y0,y1,z1,z2,c,cap=c,under=c){
   if(r-l<.005||y1-y0<.005||z2-z1<.005)return;
   slab(name,m,[on(l,z1),on(r,z1),on(r,z2),on(l,z2)],y0,y1,c,cap,under)
  }
  const panel=(...args)=>part('pier','body',...args);
  const pane=(...args)=>part('window','glass',...args);
  const bar=(...args)=>part('mullion','metal',...args);
  const curtain=(x0,x1,y0,y1,num,offset,red,slender=false,story=0)=>{
   const c=red?brick:ivory,width=(x1-x0)/num,b=width*(red?(slender?.267:.203):.118);
   for(let i=0;i<num;i++){
    const l=x0+i*width,x=l+b,z=l+width-b,cap=offset-.148;
    const shade=[0x4e6168,0x374753,0x495d66,0x3d515b,0x3d4d51,0x46545d][(7*i+5*story+num)%6];
    panel(i===0?x0:l-b,x,y0,y1,offset-.23,offset,c);
    pane(x+.002,z-.002,y0,y1,cap-.023,cap,shade);
    if(!slender&&z-x>1.2){
     bar((x+z)/2-.026,(x+z)/2+.026,y0+.002,y1-.002,cap+.006,cap+.091,frame);
     bar(x,z,y1-.542,y1-.491,cap+.097,cap+.134,red?lint:frame)
    }
   }
   panel(x1-b,x1,y0,y1,offset-.23,offset,c)
  };
  return {len,on,part,panel,pane,bar,curtain}
 }
 const levels=4,H=(it?15.83:north?15.93:15.68),Y=H/levels;
 const roof=r;
 for(let k=0;k<r.length;k++){
  const a=r[(k+1)%r.length],b=r[k],front=k===h.door.edge,{len,on,panel,pane,bar,curtain}=side(a,b,r[(k+2)%r.length],r[(k+r.length-1)%r.length]);
  if(it&&k<2){infoEdge45({root,slab,prism},h,k);continue}
  if((north&&k===0)||(!it&&k===1)){
   adminEnd45({slab,prism,root},h,k);continue
  }
  const mid=front?Math.hypot(h.door.p[0]-a[0],h.door.p[1]-a[1]):0,margin=h.door.w*.5+.192;
  const runs=front?[[.0006,mid-margin],[mid+margin,len-.0006]]:[[.0006,len-.0006]];
  const long=len>32,inside=long&&k===0;
  const reel=long&&!inside;
  const red=!long||inside;
  const step=it?4.42:north?3.98:4.21;
  for(let j=0;j<levels;j++){
   const B=j*Y,lo=B+(j?.645:.764),hi=B+Y-.64;
   for(let [l,t] of front&&j>0?[[.0006,len-.0006]]:runs){
    if(t-l<.19)continue;
    const c=red?brick:ivory,d=red?.012:-.049;
    panel(l,t,j?B:-.43,lo,-.321,d,c);
    panel(l,t,hi,B+Y,-.317,d,c);
    bar(l+.007,t-.009,lo-.1,lo-.031,d+.004,d+.112,lip);
    const left=reel&&l===.0006?Math.min(north?4.85:5.42,(t-l)*.36):0;
    const right=reel&&t===len-.0006?Math.min(it?11.81:5.68,(t-l)*.32):0;
    if(left>0)curtain(l,l+left,lo,hi,3,.063,true,true,j);
    if(right>0)curtain(t-right,t,lo,hi,it?7:3,.066,true,true,j);
    const L=l+left,R=t-right,num=Math.max(1,Math.round((R-L)/step));
    curtain(L,R,lo,hi,num,d,red,false,j);
    if(long){
     const dep=inside?.206:.464;
     bar(l+.03,t-.03,B+Y-.343,B+Y-.191,d+.005,dep,lip);
     if(!red)for(let s=0;s<=num;s++){
      const x=L+.156+(R-L-.312)*s/num;
      panel(x-.145,x+.145,B+.018,B+Y-.014,dep+.014,dep+.23,ivory);
      if(it&&s<num){
       const X=x+(R-L-.312)*.5/num;
       panel(X-.064,X+.064,B+.021,B+Y-.019,dep+.016,dep+.253,0xc8c7bf)
      }
     }
    }
   }
  }
  if(front){
   panel(mid-margin,mid+margin,2.793,Y,-.274,.057,red?brick:ivory);
   bar(mid-margin-.061,mid+margin+.061,2.872,3.03,.065,.591,lip)
  }
  panel(.0006,len-.0006,H,H+.555,-.203,.109,long&&it?0xe2dfd3:brick);
  bar(.00,len,H+.561,H+.693,-.224,.166,lip)
 }
 slab('court roof','body',roof,H-.336,H-.063,0x8d5141,0xb47565,0xb4b3ad);
 {
  const [a,b,c,z]=r;
  function box(x1,z1,x2,z2){
   const A=t=>p(p(a,b,t),p(z,c,t),z1),B=t=>p(p(a,b,t),p(z,c,t),z2);
   return[A(x1),A(x2),B(x2),B(x1)]
  }
  const xs=it?[.79,.962]:north?[.026,.151]:[.043,.132];
  const core=box(xs[0],.031,xs[1],.574),gap=it?1.71:1.21;
  slab('brick rooftop core','body',core,H-.084,H+gap,brick,0x9d867d);
  for(let i=0;i<4;i++){
   const x=core[i],y=core[(i+1)%4];
   beam('stone coping','metal',p(x,y,.015),p(x,y,.985),H+gap+.002,.113,.239,lip,-.036)
  }
  slab('roof well','body',box(.431,.051,.673,.161),H-.087,H+.286,0x958c84,0xc6c2b9);
  for(let j=0;j<3;j++){
   const x=.439+j*.08;
   slab('short oblong','metal',box(x,.078,x+.063,.128),H+.294,H+.445,frame,lint)
  }
 }
 if(it)infoGrid45({root,slab,beam},h);
 if(h.id==='G02')addAdminLinks45({root,slab,beam});
 const o=finish();
 o.userData.frontRegistration25={entry:[...h.door.p],clearWidth:h.door.w,levels,estimate:'0266 00.250 / 0277 03.504 / 0268 09.009, public exterior only'};
 return o
}
