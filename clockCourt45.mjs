// Exterior survey 348 / 教学实训楼 006 / 395 / 396.
// Two different brick towers. The stair rise is fitted to the adjacent first elevated slab.
// No inference of a doorway through either existing teaching wing.
const memo=new WeakMap(),W=3.91,B=3.56,half=1.61;
const specs=[
 {x:319,z:170,tip:[326.03,176.81],side:[2.23,-20.07],id:'A09',top:31.8,clock:false},
 {x:280,z:281,tip:[300.2,271.95],side:[13.39,-55.74],id:'A10',top:30.2,clock:true}
];
function compose(S,options){
 const {x,z,tip:[ex,ez],side:[dx,dz],id,top,clock}=options;
 const G=S.grade22,d=Math.hypot(ex-x,ez-z),c=(ex-x)/d,s=(ez-z)/d;
 const toWorld=(u,v)=>[x+c*u-s*v,z+s*u+c*v],local=([X,Z])=>[c*(X-x)+s*(Z-z),c*(Z-z)-s*(X-x)];
 const base=G.at(x,z),end=G.pads[id]+4.5,rise=end-base;
 const limit=v=>d+v*(c*dx+s*dz)/(c*dz-s*dx);
 // Match the projecting jambs on west edges 7 (A09) and 6 (A10).
 // The two original second-storey walls stay closed. The centres and
 // depths are the same ones used in academyEast45.mjs.
 const [ox,oz,n,m,lip,projection,halfJamb]=clock?
  [288.89,319.04,33,.132,.166,.536,.111]:[324.60,189.71,11,.079,.116,.682,.062];
 const len=Math.hypot(dx,dz),pitchJ=(len-2*m)/n;
 function wingHit(p,r){
  const X=p[0]-ox,Z=p[1]-oz,l=(X*dx+Z*dz)/len,w=(X*dz-Z*dx)/len;
  if(w<-.15||w>projection+r)return false;
  const off=Math.max(0,Math.abs(l-m-pitchJ*Math.round((l-m)/pitchJ))-halfJamb);
  return w<lip+r||Math.hypot(off,Math.max(0,w-projection))<r
 }
 const steps=Math.ceil(rise/.359),pitch=half*2/steps,dy=rise/(steps*2);
 const run=[{v:-2.61,dir:1},{v:-1.12,dir:-1}];
 const tread=(lane,u)=>Math.min(steps,Math.max(1,1+Math.floor((half+run[lane].dir*u)/pitch)))+steps*lane;
 const rails=[];
 // Balustrade edges in the same frame as the stair flights. The foot of the lower run is open.
 for(const [j,r]of run.entries()){
  const y1=dy*(tread(j,-half)),y2=dy*(tread(j,half));
  for(const sign of [-1,1])rails.push({u:-half,v:r.v+sign*.696,X:half,Z:r.v+sign*.696,y:y1,Y:y2});
 }
 for(const [u,X,v,y]of [[half,B,-.4,rise/2],[-B,-half,-1.83,rise],[-half,B,-.4,rise],[-B,B,1.63,rise]])rails.push({u,v,X,Z:v,y,Y:y});
 // Close the short side facing the half landing beside the exit.
 rails.push({u:B+.032,v:-1.345,X:B+.032,Z:-.4,y:rise,Y:rise});
 for(const v of [-1.35,1.35]){
  // The rail stops at its first solid frame. The slab continues to its bearing.
  let end=limit(v)-1.15;
  while(end<limit(v)&&!wingHit(toWorld(end,v),.014))end+=.012;
  rails.push({u:W,v,X:Math.min(end+.014,limit(v)),Z:v,y:rise,Y:rise})
 }
 const bounds=[x-Math.abs(s)*W-Math.abs(c)*W-2,Math.min(z,ez)-7,ex+7,Math.max(z,ez)+7];
 function surface(u,v){
  if(Math.abs(u)<=B&&v>=-3.35&&v<=1.73){
   if(u< -half)return v>=-1.865?rise:0;
   if(u>half)return v>=-.385?rise:rise/2;
   if(v<-.385)return dy*tread(v< -1.865?0:1,u);
   return rise
  }
  if(u>B&&u<=limit(v)+.04&&Math.abs(v)<1.46)return rise;
  return 0
 }
 function height(p,y){
  const [u,v]=local(p),deck=surface(u,v);if(!deck)return 0;
  const h=base+deck-G.at(...p);return y>=h-.248?h:0
 }
 function blocks(p,y,h=1.72,r=.30){
  const [u,v]=local(p),a=Math.abs(u),b=Math.abs(v),bottom=y+G.at(...p)-base,head=bottom+h;
  if(bottom>top+.02||head<-.32)return false;
  if(u>d-3.3&&b<1.46+r&&bottom>rise-.24&&bottom<rise+2.87&&wingHit(p,r))return true;
  // The upper brick shaft narrows above the low portal ring.
  if(a<W+r&&b<W+r&&head>rise+1.07&&(a>2.91-r||b>2.91-r)&&
     !(u>2.91-r&&head<rise+2.79&&b<1.34-r&&bottom>=rise-.04))return true;
  if(a<=W+r&&b<=W+r&&(a>B-r||b>B-r)){
   const door=head<3.01&&((b<1.181-r&&a>B-r)||(a<1.181-r&&v>B-r));
   const link=u>B-r&&bottom>=rise-.04&&head<rise+2.79&&b<1.34-r;
   if(!door&&!link)return true
  }
  const deck=surface(u,v);
  if(deck&&bottom<deck-.035&&head>deck-(deck===rise?.36:.27))return true;
  if(a<B&&b<B&&bottom<top-.21&&head>rise+3.12)return true;
  for(const {u:x,v:z,X,Z,y,Y}of rails){
   const du=X-x,dv=Z-z,t=Math.min(1,Math.max(0,((u-x)*du+(v-z)*dv)/(du*du+dv*dv)));
   if((u-x-du*t)**2+(v-z-dv*t)**2>(r+.043)**2)continue;
   const foot=y+t*(Y-y);if(bottom<foot+1.07&&head>foot-.028)return true
  }
  return false
 }
 return {...options,d,c,s,base,rise,steps,pitch,dy,run,rails,limit,tread,bounds,local,toWorld,surface,height,blocks}
}
export function clockCourt45(S){
 if(memo.has(S))return memo.get(S);
 const list=S.grade22?.pads&&S.layout?.some(o=>o.id==='A10')?specs.map(o=>compose(S,o)):[];
 const find=([x,z])=>{
  if(x<272||x>334||z<162||z>289)return;
  for(const t of list){
   const [a,b,c,d]=t.bounds;
   if(x>a&&x<c&&z>b&&z<d)return t
  }
 };
 const group={list,level:(p,y)=>find(p)?.height(p,y)||0,blocked:(p,y,h,r)=>find(p)?.blocks(p,y,h,r)||false};
 memo.set(S,group);return group
}

// A pair of batches per building, with fitted dark reveals and small cast shadows under the sill courses.
const red=0xab4c37,red2=0x9f402e,red3=0x8f382a,stone=0xece6db,concrete=0xb8b4ac,metal=0x43474c,dark=0x242e33,brass=0x736452;
export function addClockCourt45(T,scene,S){
 const work=clockCourt45(S),clocks=[],bodies=[];
 for(const t of work.list){
  const {base,c,s,clock,top,rise,limit,steps,dy,run,pitch}=t,root=new T.Group();
  root.name=t.id+' / '+(clock?'方钟塔':'玻璃冠砖塔');root.position.set(t.x,base,t.z);root.rotation.y=-Math.atan2(s,c);
  const batches=[[],[]],tint=new T.Color(),rgb=[[],[]];
  function quad(a,b,d,e,col,brick=false){
   const n=brick?1:0;
   tint.setHex(col);
   for(const p of [a,b,d,a,d,e]){batches[n].push(...p);rgb[n].push(tint.r,tint.g,tint.b)}
  }
  function solid(col,a,b,d,e,A,D,F,G,brick=false){
   quad(a,b,d,e,col,brick);quad(A,G,F,D,col,brick);
   quad(a,A,D,b,col,brick);quad(b,D,F,d,col,brick);quad(d,F,G,e,col,brick);quad(e,G,A,a,col,brick)
  }
  function box(col,x,y,z,w,h,depth,brick=false,turn=0){
   const p=(a,b,k)=>{
    const u=x+a*w*.5,v=z+k*depth*.5;
    return [u*Math.cos(turn)-v*Math.sin(turn),y+b*h*.5,v*Math.cos(turn)+u*Math.sin(turn)]
   };
   solid(col,p(-1,-1,-1),p(1,-1,-1),p(1,-1,1),p(-1,-1,1),p(-1,1,-1),p(1,1,-1),p(1,1,1),p(-1,1,1),brick)
  }
  function rod(col,x,y,z,X,Y,Z,w,depth=w){
   const angle=Math.atan2(Z-z,X-x),a=-Math.sin(angle)*w/2,b=Math.cos(angle)*w/2,k=depth/2;
   solid(col,[x-a,y-k,z-b],[X-a,Y-k,Z-b],[X+a,Y-k,Z+b],[x+a,y-k,z+b],
    [x-a,y+k,z-b],[X-a,Y+k,Z-b],[X+a,Y+k,Z+b],[x+a,y+k,z+b])
  }
  const band=rise+1.07;
  for(let j=0;j<4;j++){
   const turn=Math.PI*.5*j;
   // Face zero points to the west court, face two meets the short elevated walkway.
   const face=(col,x,y,z,w,h,l,brick=false)=>box(col,-x,y,z,w,h,l,brick,turn);
   const panel=(col,z,w,y,Y,out=W,depth=.35)=>face(col,out-depth/2,(y+Y)/2,z,depth,Y-y,w,true);
   const bay=3.735,portal=j!==1,link=j===2;
   if(portal){
    for(const a of [-1,1])panel(red,a*(bay+1.21)/2,bay-1.21,-.27,link?rise:band);
    panel(red,0,2.42,3.04,link?rise:band);
    face(stone,W+.006,3.1,0,.093,.18,2.89);
    for(const a of [-1,1])face(clock?stone:concrete,W-.22,1.48,a*1.211,.29,3.12,.06);
    for(let i=0;i<6;i++)face(stone,W+.016,3.735,(i-2.5)*.496,.07,.226,.225)
   }else panel(red,0,bay*2,-.27,band);
   if(link)for(const a of [-1,1])panel(red,a*(bay+1.34)/2,bay-1.34,rise,band);
   if(link){
    // The moulding turns onto each pier, never across the upper passage.
    for(const a of [-1,1])face(red3,W+.009,band-.075,a*(bay+1.34)/2,.056,.11,bay-1.34,true)
   }else face(red3,W+.009,band-.075,0,.056,.11,2*bay,true);
   const bottom=link?rise+2.79:band,upper=top-(clock?1.31:2.18);
   // Set back the shaft at its four corners. The slit has a deep, dark back and pale horizontal returns.
   const edge=3.29,slot=.19,square=1.30,sill=top-(clock?6.12:5.82),head=top-3.04;
   for(const a of [-1,1]){
    panel(red2,a*2.733,1.07,band,upper,3.34,.44);
    panel(red,a*1.21,2.04,bottom,sill,3.64,.73);
    panel(red,a*(square+2.23)*.5,2.23-square,sill,head,3.64,.73);
    face(red3,3.656,(upper+bottom)*.5,a*2.198,.058,upper-bottom,.072,true)
   }
   panel(red,0,.384,bottom,band+3.04,3.64,.72);
   panel(red,0,4.46,head,top-.17,3.64,.7);
   face(clock?0xbfbdb3:dark,3.035,(band+3.04+sill)/2,0,.117,sill-band-3.04,.402);
   for(let i=0;i<3;i++)face(metal,3.18,sill-2.4-i*4.86,0,.2,.14,.4);
   face(dark,2.99,(head+sill)/2,0,.16,head-sill,square*2+.02);
   face(metal,3.36,sill+.06,0,.69,.098,2.64);
   if(!clock){
    for(const a of [-1,1])for(let i=0;i<5;i++){
     face(0x87a2ac,3.51,top-.69-i*1.25,2.78*a,.115,1.20,1.023);
     face(metal,3.515,top-.695-i*1.25,a*3.311,.17,1.24,.056)
    }
    for(let i=0;i<5;i++)face(0x94aebc,3.695,top-.657,(i-2)*.867,.124,1.146,.829);
    face(metal,3.69,top-.032,0,.148,.11,6.63)
   }else{
    for(const a of [-1,1])panel(red2,a*2.66,.86,upper,top-.17,3.34,.44);
    face(red3,3.53,top-.086,0,.247,.172,4.5,true)
   }
   if(j===0&&clock){
    const center=top-4.27;
    face(metal,3.67,center,0,.19,4.17,4.17);
    face(0xf6f6ef,3.79,center,0,.12,4.04,4.04);
    const dash=(z,y,Z,Y,thick)=>{
     const a=Math.atan2(Y-y,Z-z),dz=Math.sin(a)*thick*.5,dh=-Math.cos(a)*thick*.5;
     const P=(x,h,l,b)=>[-x,center+h+b*dh,l+b*dz];
     solid(dark,P(3.85,y,z,-1),P(3.85,Y,Z,-1),P(3.85,Y,Z,1),P(3.85,y,z,1),P(3.921,y,z,-1),P(3.921,Y,Z,-1),P(3.921,Y,Z,1),P(3.921,y,z,1))
    };
    for(let i=0;i<12;i++){
     if(i%3===0)continue;
     const angle=Math.PI*i/6;
     dash(Math.sin(angle)*1.25,Math.cos(angle)*1.25,Math.sin(angle)*1.77,Math.cos(angle)*1.77,.164)
    }
    const digit=(n,x,y)=>{
     const grid=[[-1,2,1,2],[1,2,1,0],[1,0,1,-2],[-1,-2,1,-2],[-1,0,-1,-2],[-1,2,-1,0],[-1,0,1,0]];
     const digits={1:'12',2:'01643',3:'01236',6:'056432',9:'501623'};
     for(const i of digits[n]){
      const [a,b,c,d]=grid[i];
      dash(x+a*.13,y+b*.131,x+c*.13,y+d*.131,.093)
     }
    };
    digit(1,-.364,1.51);digit(2,.19,1.51);digit(3,1.58,0);digit(6,0,-1.52);digit(9,-1.58,0);
    const hands=[];
    for(const [i,length]of [1.02,1.42].entries()){
     const pivot=new T.Group();pivot.position.set(-3.97-i*.068,center,0);
     const needle=new T.Mesh(new T.BoxGeometry(.064,length+.214,i?.088:.138),new T.MeshStandardMaterial({color:i?0x303339:0x14191b}));
     needle.userData.absolute22=true;needle.position.y=length*.5-.107;
     pivot.add(needle);root.add(pivot);hands.push(pivot)
    }
    face(brass,4.064,center,0,.098,.166,.166);clocks.push(hands)
   }
  }
  // Corner returns around the entrance and the stepped shaft, with a recessed roof.
  for(const a of [-1,1])for(const b of [-1,1]){
   box(red2,a*3.816,(band-.27)/2,b*3.816,.188,band+.27,.188,true);
   box(red3,a*3.106,(band+top-.87)/2,b*3.106,.413,top-band-.87,.413,true)
  }
  box(0x66483e,0,top-.29,0,6.52,.16,6.52);
  box(0x989288,0,rise+3.212,0,B*2,.184,B*2);
  // A return stair and its upper landing, open to the low exterior link.
  for(const [i,lane]of run.entries()){
   for(let j=0;j<steps;j++){
    const x=lane.dir*(-half+(j+.5)*pitch),y=(i*steps+j+1)*dy;
    box(concrete,x,y-.117,lane.v,pitch+.002,.234,1.46);
    box(stone,x,y-.015,lane.v,pitch+.016,.03,1.465);
    box(0x776e5d,x-lane.dir*pitch*.326,y+.002,lane.v,.022,.005,1.42)
   }
  }
  box(concrete,(half+B)/2,rise*.5-.14,-1.87,B-half,.28,2.97);
  box(concrete,-(half+B)/2,rise-.18,-1.125,B-half,.36,1.48);
  box(stone,0,rise-.18,.672,B*2,.36,2.115);
  const slab=(color,x,farSide,v,V,y,h)=>{
   const f=z=>farSide?limit(z)+.004:W+.003;
   const corners=a=>[[x,a,v],[f(v),a,v],[f(V),a,V],[x,a,V]];
   solid(color,...corners(y-h),...corners(y))
  };
  slab(stone,B,false,-1.38,1.38,rise,.36);
  slab(concrete,W,true,-1.445,1.445,rise,.36);
  for(const sign of [-1,1]){
   const v=sign*1.409;
   slab(stone,W,true,v-.053,v+.053,rise+.084,.416)
  }
  for(const {u,v,X,Z,y,Y}of t.rails){
   rod(metal,u,y+1.057,v,X,Y+1.057,Z,.066,.066);
   rod(0x626664,u,y+.173,v,X,Y+.173,Z,.037,.04);
   const count=Math.ceil(Math.hypot(X-u,Z-v)/.173);
   for(let j=0;j<=count;j++){
    const f=j/count,foot=y+(Y-y)*f,w=j%6===0?.048:.021;
    box(metal,u+(X-u)*f,foot+.518,v+(Z-v)*f,w,1.062,w)
   }
  }
  for(let k=0;k<2;k++){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(batches[k],3));g.setAttribute('color',new T.Float32BufferAttribute(rgb[k],3));g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:k?.88:.71,metalness:k?.01:.07,side:T.DoubleSide});
   if(k){
    m.customProgramCacheKey=()=>'fired-tile45';
    m.onBeforeCompile=sh=>{
     sh.vertexShader='varying vec2 tile45;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      tile45=vec2(abs(normal.x)>.5?position.z:position.x,position.y)*vec2(4.67,12.8);`);
     sh.fragmentShader='varying vec2 tile45;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 av45=fwidth(tile45);
      vec2 uv45=tile45+vec2(.5*mod(floor(tile45.y),2.),0.);
      vec2 grid45=abs(fract(uv45)-.5);
      float vari45=fract(sin(dot(floor(uv45),vec2(15.8,23.41)))*13218.08);
      vec2 fill45=1.-smoothstep(vec2(.487,.466)-.44*av45,vec2(.488,.467)+.44*av45,grid45);
      float weight45=1.-smoothstep(.37,1.57,max(av45.x,av45.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.24,.118,.076),diffuseColor.rgb*(.82+.32*vari45),fill45.x*fill45.y),weight45);`)
    }
   }
   const body=new T.Mesh(g,m);body.name=t.id+(k?' / 闽红砖塔体':' / 台阶、表盘、扶栏与侧连桥');body.castShadow=true;body.receiveShadow=true;root.add(body);bodies.push(body)
  }
  root.traverse(o=>o.userData.absolute22=true);scene.add(root)
 }
 const setHour=hour=>{
  if(!Number.isFinite(hour))return;
  for(const [short,long]of clocks){
   short.rotation.x=2*Math.PI*hour/12;long.rotation.x=2*Math.PI*(hour%1)
  }
 };
 setHour(10.15);scene.userData.teachingClock45=setHour;
 return {bodies,clocks,setHour}
}
