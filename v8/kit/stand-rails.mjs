// Public typology estimates. V17 seating and envelopes remain the authoritative game layouts.
export function standRails(kind,draw,collide){
 if(kind==='hall'||kind==='gym')return;
 const segments=[];
 function add(id,x,z,h,X,Z,H){
  segments.push([id,x,z,h,X,Z,H])
 }
 if(kind==='gym'){
  add('north-back',-11.82,-9.683,1.24,11.82,-9.683,1.24);
  for(const x of [-11.82,-5.22,3.14,11.82])add('rake-'+x,x,-6.04,.14,x,-9.68,1.24);
  for(const s of [-1,1]){
   add('south-back-'+s,s*1.98,10.966,.35,s*12.58,10.966,.35);
   for(const x of [1.956,12.602])add('south-'+s+'-'+x,s*x,8.67,.17,s*x,10.965,.35);
  }
 }else if(kind==='hall'){
  for(const s of [-1,1]){
   add('outer-'+s,s*7.862,-2.26,.046,s*7.862,7.17,1.586);
   add('inner-'+s,s*.663,-.472,.354,s*.663,7.18,1.586);
   add('stage-step-'+s,-5.42+s*1.219,-2.57,.21,-5.42+s*1.219,-3.51,.80);
  }
 }
 for(const [id,x,z,h,X,Z,H]of segments){
  const len=Math.hypot(X-x,Z-z),n=Math.ceil(len/1.38);
  if(draw){
   for(const dy of [.255,.714,.995])draw.rod([x,h+dy,z],[X,H+dy,Z],dy===.995?.032:.014,dy===.995&&kind==='hall'?'#875831':'#80959a','metal',8);
   for(let j=0;j<=n;j++){
    const xx=x+(X-x)*j/n,zz=z+(Z-z)*j/n,yy=h+(H-h)*j/n;
    draw.rod([xx,Math.max(0,yy-.19),zz],[xx,yy+.996,zz],.025,'#8b989b','metal',7)
   }
  }
  if(collide)collide('edge-guard-'+id,(x+X)/2,(z+Z)/2,Math.abs(X-x)+.064,Math.abs(Z-z)+.064,0,Math.max(h,H)+1.03);
 }
}
