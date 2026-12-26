// West bank of the aqueduct, between the A01 and A04 footprints.
// DJI_0124 11–15 s: three pale flights separated by brick. The number of
// treads and width fit this playable terrain; no surveyed levels are known.
const X=433.97,Z=-51.13,a=Math.atan2(33.45,99.33),c=Math.cos(a),s=Math.sin(a);
const left=-7.6,right=1.18,start=1.8,pitch=1.41,count=18,end=start+pitch*count;
const world=(u,v)=>[X+c*u-s*v,Z+s*u+c*v];
const apronEnd=12.82;
const apronOffset=u=>Math.max(0,u-right)*.00165;
const memo=new WeakMap();
function levels(S){
 let ys=memo.get(S);
 if(!ys){
  ys=Array.from({length:count},(_,i)=>S.grade22.at(...world(-3,start+i*pitch))+.068);
  memo.set(S,ys)
 }
 return ys
}
export function westWalkLevel45(S,x,z){
 if(x<417||x>448||z< -53||z> -20)return 0;
 const u=c*(x-X)+s*(z-Z),v=c*(z-Z)-s*(x-X);
 if(u<left||u>(v>=end-2*pitch?apronEnd:right)||v<start||v>=end)return 0;
 return Math.max(0,levels(S)[Math.min(count-1,Math.floor((v-start)/pitch))]-apronOffset(u)-S.grade22.at(x,z))
}
export function drawWestWalk45(S,face){
 const ys=levels(S);
 function p(u,v,y){const [x,z]=world(u,v);return [x,y-apronOffset(u),z]}
 function slab(u,w,v,t,y,col){
  face(p(u,v,y),p(u,t,y),p(w,t,y),p(w,v,y),col)
 }
 function wall(u,v,w,t,y,b,col){
  face(p(u,v,y),p(w,t,y),p(w,t,b),p(u,v,b),col)
 }
 for(let i=0;i<count;i++){
  const v=start+i*pitch,t=v+pitch,y=ys[i],b=y-.55,brick=i%6===0;
  wall(left,t,right,t,y,ys[i+1]??b,brick?0x92584c:0x958d84);
  wall(left,v,left,t,y,b,0xab9487);
  if(i>=count-2){
   // Two wide lower courses return to the A04 entrance sidewalk. Keep
   // the route off the water, clear of the vestibule and its door leaves.
   if(i===count-2)wall(apronEnd,v,right,v,y,b,0x965747);
   wall(right,t,apronEnd,t,y,ys[i+1]??b,0x924f43);
   wall(apronEnd,t,apronEnd,v,y,b,0xab9487);
   for(let j=0;j<4;j++){
    const u=right+j*2.91;
    for(let l=0;l<9;l++)for(let k=0;k<7;k++){
     const x=u+k*.31,z=v+l*pitch/9;
     slab(x,x+.31,z,z+pitch/9,y,[0x96594c,0x9b5d4e,0x905244,0xa15c4e][(l+3*k+i)%4])
    }
    slab(u+2.17,u+2.91,v,t,y,0xc8c4bc);
   }
   slab(right,apronEnd,t-.071,t-.042,y+.003,0x825348)
  }else wall(right,t,right,v,y,b,0xab9487);
  if(!i)wall(right,v,left,v,y,b,0x92584c);
  if(!i){
   // Lengthwise bands on the north approach.
   const pattern=[1.43,.53,1.44,.53,1.43,.53,1.43,.53,.93];
   let u=left;
   for(const [j,d] of pattern.entries()){
    slab(u,u+d,v,t,y,j%2?0xcac6c0:0x955a4d);u+=d
   }
  }else{
   const n=brick?28:9,m=brick?9:2;
   for(let r=0;r<m;r++){
    const offset=brick&&r%2?.5:0;
    for(let j=0;j<n+offset;j++){
     const u=left+(right-left)*Math.max(0,j-offset)/n,w=left+(right-left)*Math.min(n,j+1-offset)/n;
     const k=(j*7+i*5+r*3)%4;
     slab(u,w,v+pitch*r/m,v+pitch*(r+1)/m,y,brick?[0x99594a,0xa36250,0x995849,0x925344][k]:[0xc5c1bb,0xc8c5c0,0xc3c0bb,0xcac7c2][k]);
     if(!brick&&j)slab(u-.008,u+.008,v+pitch*r/m,v+pitch*(r+1)/m,y+.002,0xaca8a2)
    }
   }
  }
  slab(left,right,t-.071,t-.042,y+.003,brick?0x72453d:0x898782);
 }
}
