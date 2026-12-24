// Fixture families, based on the public photo index, not a measured reflected ceiling plan.
export function fitLight(K,id,kind,x,H,w,D,t){
 const frame='#677574',white='#fafbf6',oak='#a27e5a',dark='#424947',y=H-.114;
 const box=(u,z,a,d,c=frame,k='metal',v=0,h=.052)=>K.box(x+u,y-v,z,a,h,d,c,k);
 const strip=(u,z,a,d)=>{box(u,z,a,d);box(u,z,a-.029,d-.026,white,'light',.034,.017)};
 const spot=(u,z)=>{K.cone(x+u,y-.06,z,.076,.062,.115,dark,'metal',10);K.cone(x+u,y-.12,z,.06,.06,.01,white,'light',10)};
 if(id==='L02'){
  for(let j=-4;j<=4;j++)box(j*w*.093,0,.088,D*.79,oak,'matte');
  for(let j of [-3,0,3])strip(j*w*.093,0,.115,D*.73);return 'oak-lit';
 }
 if(id==='L01'||kind==='reading'){
  for(let j of [-1,1]){box(j*w*.218,0,.31,D*.73,t%2?dark:'#c3c6bd');strip(j*w*.218,0,.105,D*.69)}
  return 'reading';
 }
 if(kind==='display'){
  for(let s of [-1,1]){box(s*w*.29,0,.047,D*.77,dark);for(let j of [-1,0,1])spot(s*w*.29,j*D*.252)}
  return 'gallery';
 }
 if(/^A|^G0[45]/.test(id)&&H>2.45){
  const circular=t%4===0;
  if(circular){const r=Math.min(w*.23,D*.2,.92);K.cone(x,y,0,r,r,.061,frame,'metal',24);K.cone(x,y-.039,0,r-.04,r-.04,.02,white,'light',24)}
  else{strip(0,0,w*.31,D*.56);for(let s of [-1,1])for(let j=0;j<5;j++)box(s*w*(.247+j*.03),0,w*.022,D*.64,dark)}
  for(let s of [-1,1])for(let j of [-1,1])spot(s*w*.31,j*D*.36);
  return circular?'disc':'grille';
 }
 for(let z of [-D*.21,D*.19])strip(0,z,Math.min(w*.44,2.13),kind==='dorm'?.17:.31);
 return 'batten';
}
