// 学术礼堂_003. Follow the curved jambs around the four unchanged treads.
// The wall side ends before the raised shore walk. The opposite return
// reaches the red stage wall. End radii are fitted to the playable forecourt.
import {sections26} from './sections26.mjs';
export function hallSteps45(a){
 const wings=[];
 for(const sign of [-1,1]){
  const center=sign<0?19.10:a.full;
  const straight=a.ticks.filter(x=>x>=a.full&&x<center);
  function edge(r){
   const angles=Array.from({length:19},(_,j)=>j*Math.PI/36);
   for(const x of a.ticks)if(x>center&&x<center+r)angles.push(Math.asin((x-center)/r));
   angles.sort((a,b)=>a-b);
   const point=(x,s)=>[x,a.arc(sign*x)-s];
   const path=straight.map(x=>point(x,r));
   for(const t of angles)path.push(point(center+r*Math.sin(t),r*Math.cos(t)));
   return path
  }
  const levels=Array.from({length:4},(_,j)=>{
   const r=a.landing+j*a.pitch,h=a.height*(1-j/4),front=edge(r);
   const back=a.ticks.filter(x=>x>=a.full&&x<center+r).reverse().map(x=>[x,a.arc(sign*x)]);
   const world=pts=>pts.map(([x,z])=>a.P(sign*x,z));
   const strip=edge(r-.032);
   return {front,h,bed:world([...front,...back]),cap:world([...strip,...back]),nose:world([...front,...strip.reverse()])}
  });
  wings.push({sign,levels})
 }
 function level(x,z){
  const v=Math.abs(x),w=wings[x<0?0:1];
  if(v<=a.full||v>w.levels[3].front.at(-1)[0]||z>a.arc(x)+.00001)return 0;
  for(const {front,h} of w.levels){
   if(v>front.at(-1)[0])continue;
   for(let k=1;k<front.length;k++){
    const [X,Z]=front[k];if(v>X)continue;
    const [xx,zz]=front[k-1];
    if(z>=zz+(Z-zz)*(v-xx)/(X-xx)-1e-6)return h;
    break
   }
  }
  return 0
 }
 // A low red planter terminates the steps on the sign-wall side. Its
 // back closes the junction between the curved glazing and the straight pier.
 const box=(l,r,d,D)=>[a.outer(l,d),a.outer(r,d),a.outer(r,D),a.outer(l,D)];
 const planter=(x,z,y,R)=>{
  if(x<18.22-R||x>21.65+R)return false;
  const v=z-a.arc(x);
  const cheek=x>21.59-R&&v<.20&&v> -2.22-R;
  return cheek||(y<1.012&&v> -2.22-R*1.18&&v<-.08+R*1.18)
 };
 return {wings,level,box,planter}
}
export function buildHallSteps45(T,h,a,body){
 const art=sections26(T,h);
 for(const w of a.returns45.wings)w.levels.forEach(({bed,cap,nose,h:y},j)=>{
  art.slab('wingStone','body',bed,j===3?-.036:y-a.height/4,y-.031,0x858681,0xb8b6b0);
  art.slab('wingCap','body',cap,y-.031,y,0xa8a9a4,j%2?0xb4b3ac:0xbab8b1);
  art.slab('wingLip','body',nose,y-.031,y+.001,0x979795,0xcbc9c2)
 });
 const {box}=a.returns45;
 const unit=(tag,l,r,d,D,y,Y,c,t)=>art.slab(tag,'body',box(l,r,d,D),y,Y,c,t);
 unit('brickEnd',18.25,21.63,-2.19,-.11,-.05,.716,0xa15d48,0x8d493a);
 for(let k=0;k<5;k++)unit('brickReveal',18.247,21.633,-2.193,-.107,.29+k*.09,.298+k*.09,0x895445,0x895445);
 unit('brickCap',18.22,21.65,-2.22,-.08,.716,.782,0xae7056,0xc68263);
 unit('gardenBed',18.39,21.5,-2.02,-.26,.781,.815,0x6c5540,0x634c39);
 for(let k=0;k<14;k++){
  const x=18.44+(k%7)*.425,d=-1.97+.83*Math.floor(k/7);
  unit('clippedHedge',x,x+.438,d,d+.845,.812,.992+.049*Math.cos(k*3.11),0x4e6335,k%3?0x7b9046:0x899d54)
 }
 const extra=art.finish();
 for(const mesh of extra.children.slice()){
  // Match the original end stones' occlusion profile and share the same
  // daylight/night shader, without changing the original AO vertex indices.
  const host=body.children.find(o=>o.name==='L02-corner25-body');
  const {position,normal}=mesh.geometry.attributes,ao=new Uint8Array(position.count);
  ao.fill(191);
  for(let j=0;j<24;j++){
   const rec=extra.userData.solidSchedule25[j],k=Math.floor(j/3)%4,d=j<12?19.10:a.full;
   for(let i=rec.start*3;i<(rec.start+rec.count)*3;i++){
    const [x,z]=a.L([position.getX(i)+h.c[0],position.getZ(i)+h.c[1]]);
    const dist=Math.hypot(Math.max(0,Math.abs(x)-d),a.arc(x)-z);
    const lip=dist>a.landing+k*a.pitch-.08;
    ao[i]=normal.getY(i)<.5?139:rec.tag==='wingLip'?205:lip?(j<12?[150,178,157,195]:[191,183,191,223])[k]:134;
   }
  }
  mesh.geometry.setAttribute('campusAO',new T.BufferAttribute(ao,1,true));
  mesh.material=host.material;
  mesh.name='L02 / 弧阶两翼';mesh.userData.artReturn=true;
  mesh.userData.hallSteps45=extra.userData.solidSchedule25;
  body.add(mesh)
 }
}
