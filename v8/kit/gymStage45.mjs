// W01. 体育馆_003 (054), upper-seat view towards the wood-lined stage.
// Local x faces the court. The shallow return, heights and step spacing fit
// the frozen shell, the basket and both existing gallery approaches.
export function gymStage45(K,api,tools){
 const {B,R,level,wall}=tools(K,api);
 const floor=.024,rise=.17,H=floor+4*rise,back=-20.74,lip=-18.56,half=6.21;
 const pitch=.292,lane=4.65,w=1.72,side=lane+w*.5,inner=lane-w*.5;
 const oak=['#d7ae7b','#d5a672','#cb9f70','#dcae79','#d6ae80','#cf9d69'];
 const trim='#945b36',grain='#9e6f48',frame='#443e38',warm='#ffefd1',alloy='#a8ada9';
 const solid=(id,x,z,w,d,a,b,c)=>wall('stage-'+id,x,(a+b)/2,z,w,b-a,d,c);
 const X=(back+lip)/2,depth=lip-back;
 // The full volume supports standing on the deck. Actual closed vertical
 // edges stop the capsule from clipping the fascia, leaving two stair gaps.
 level('stage-deck',X,0,depth,half*2,H,'#c89b68',floor);
 function fascia(name,z,d){
  B(lip-.027,(floor+H)/2,z,.068,H-floor,d,oak[2]);
  api?.box('stage-apron-'+name,lip-.0165,z,.103,d,floor,H);
  const n=Math.ceil(d/.39);
  for(let j=0;j<n;j++)B(lip+.009,(H+floor)/2,z+d*((j+.5)/n-.5),.011,H-floor-.051,d/n-.006,oak[(3*j+2)%5]);
  B(lip+.016,H-.017,z,.038,.034,d,trim);
 }
 fascia('middle',0,inner*2);
 // Thin parquet boards over the load-bearing volume.
 for(let j=0;j<13;j++)B(back+depth*(j+.5)/13,H+.0018,0,depth/13-.003,.0036,2*half-.008,oak[(3*j+1)%5]);
 for(const s of [-1,1]){
  fascia(s,s*(half+side)/2,half-side);
  solid('cheek-'+s,X,s*(half-.024),depth,.056,floor,H,oak[1]);
  for(let j=0;j<4;j++){
   const x=lip+(3.5-j)*pitch,y=floor+(j+1)*rise;
   level('stage-tread-'+s+'-'+j,x,s*lane,pitch,w,y,oak[(j+1)%5],floor);
   B(x+pitch/2-.012,y+.002,s*lane,.026,.004,w-.006,trim);
   B(x+pitch/2+.003,y-.065,s*lane,.006,.105,w-.013,oak[2]);
   for(const t of [-1,1]){
    // Side cheeks share the height of each tread, leaving a clear centre.
    solid('riser-'+s+'-'+j+'-'+t,x,s*lane+t*(w/2-.012),pitch-.003,.024,floor,y,grain)
   }
  }
 }
 // Recessed wood wings, closed dark glazing and low service windows.
 // No passage is invented through the bright rear of the photographed stage.
 solid('back',-20.749,0,.162,12.39,H,9.09,oak[2]);
 for(let i=-5;i<=5;i++){
  const z=.59*i;
  B(-20.679,2.31,z,.044,3.144,.579,i%2?'#f9efdb':'#fbf3e3','light');
  B(-20.679,6.814,z,.044,2.937,.58,i%3?'#fff5e6':'#fff1dc','light');
 }
 B(-20.603,4.612,0,.193,1.49,6.659,grain);
 for(let i=-24;i<=24;i++)B(-20.48,4.612,i*.134,.07,1.477,.121,oak[(i+26)%6]);
 for(const s of [-1,1]){
  solid('slat-column-'+s,-20.476,s*2.365,.443,.642,H,8.42,'#9e7146');
  api?.box('stage-column-edge-'+s,-20.251,s*2.365,.018,.642,H,8.42);
  for(let j=0;j<6;j++)B(-20.283,4.546,s*(2.099+j*.106),.079,7.679,.079,oak[(j+3)%5]);
  for(let j=0;j<5;j++)B(-20.39,4.552,s*(2.837+j*.099),.063,7.678,.065,oak[(j+2)%5]);
  // A shallow sill at the base of the recess and an actual mesh for its glass.
  solid('bay-'+s,-20.444,s*4.671,.535,2.943,H,3.376,oak[2]);
  for(let i=0;i<15;i++)B(-20.164,1.203,s*(3.303+.195*i),.037,.973,.185,oak[i%5]);
  for(const z of [3.326,5.974]){
   solid('jamb-'+s+'-'+z,-20.064,s*z,.369,.267,H,3.354,grain);
   for(let j=-1;j<=1;j++)B(-19.874,2.016,s*z+j*.083,.031,2.62,.071,oak[j+2])
  }
  const pane=(x,y,z,h,d,light)=>{
   B(x,y,z,.037,h,d,frame,'metal');
   B(x+.024,y,z,.016,h-.088,d-.063,light?'#71919c':'#43474c','metal');
   B(x+.041,y,z,.016,h-.108,d-.095,'#738693','glass');
   for(const t of [-1,0,1])B(x+.056,y,z+t*(d-.05)/2,.039,h,.028,frame,'metal');
   for(const t of [-1,1])B(x+.056,y+t*(h-.05)/2,z,.039,.036,d,frame,'metal')
  };
  for(const z of [3.97,4.794,5.486])pane(-20.146,2.388,s*z,1.337,z===3.97?.912:z===4.794?.686:.634,z===3.97);
  solid('sill-'+s,-20.063,s*4.65,.231,2.36,1.615,1.712,grain);
  solid('bay-lintel-'+s,-20.038,s*4.65,.273,2.52,3.045,3.363,oak[3]);
  // The side walls turn towards the court above the recessed service bays.
  // The normal, dimensions and yaw are shared by the fascia and its solid.
  const angle=s*.449,z=s*4.714,mid=-19.661;
  api?.box('stage-upper-wing-'+s,mid,z,.322,3.105,3.36,8.721,angle);
  K?.at(mid,0,z,angle,()=>{
   B(0,6.0405,0,.322,5.361,3.105,oak[1]);
   for(let j=-8;j<=8;j++)B(.162,6.039,.181*j,.014,5.34,.176,oak[(j+11)%6]);
   for(const t of [-1,1]){
    const a=.596*t;
    pane(.182,6.053,a,3.652,.981,false);
    for(let i=-1;i<=1;i++)B(.249,6.053+i*.918,a,.034,.026,.969,'#6c7172','metal');
    for(let i=0;i<3;i++)R([.253,4.26+i*1.214,a-.445],[.253,5.403+i*1.214,a+.444],.011,'#727578')
   }
  });
  B(-19.589,6.038,s*6.026,2.15,5.365,.236,oak[3]);
  B(-20.469,6.046,s*3.273,.51,5.336,.108,oak[4]);
  B(-20.518,8.744,s*2.26,.617,.472,4.514,grain);
 }
 // Slatted soffit, inset translucent strip, beam and suspended dark fixtures.
 B(-19.772,8.794,0,1.667,.276,12.059,oak[2]);
 for(let j=-17;j<=17;j++){
  B(-19.672,8.615,j*.332,1.286,.068,.311,j%2?'#eee5cc':'#f6f0e1','light');
  if(j%2===0)R([-20.318,8.55,j*.332],[-19.023,8.55,(j+.9)*.332],.015,'#a49e90')
 }
 B(-18.752,8.713,0,.677,.644,12.274,oak[2]);
 B(-18.394,8.771,0,.049,.385,12.275,oak[4]);
 B(-18.411,8.401,0,.074,.062,12.295,trim);
 for(let i=-6;i<=6;i++){
  const z=i*.937;
  R([-18.701,8.397,z],[-18.701,8.19,z],.023,frame);
  R([-18.701,8.218,z],[-18.796,8.042,z],.109,'#303338');
  R([-18.796,8.042,z],[-18.808,8.019,z],.082,i%3?'#a39578':warm)
 }
}
