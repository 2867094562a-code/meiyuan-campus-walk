import {lots45} from './parkingLots45.mjs';
// Original silhouettes. No make, license, decals, occupancy service or source images.
// Dimensions are half-width, half-length, half-wheelbase, wheel radius, roof height.
const shapes={
 saloon:[.899,2.222,1.301,.316,1.429],fastback:[.912,2.252,1.325,.329,1.493],
 hatch:[.875,2.061,1.243,.309,1.485],crossover:[.922,2.205,1.314,.345,1.663]
};
const pearl=0xebece6,white=0xf1f1ed,silver=0xb1bbc0,pewter=0x667078,graphite=0x393e41,black=0x252a2f;
// [lot,row,index,style,paint,orientation,lateral offset,near-stop axle depth]
const front=[
 ['L01',1,0,'saloon',graphite,1,.02,3.711],['L01',1,2,'fastback',white,1,-.035,3.728],
 ['L01',1,3,'saloon',black,1,.034,3.70],['L01',1,4,'crossover',pearl,1,.014,3.71],
 ['L01',1,5,'hatch',pewter,1,-.034,3.675],['L01',0,0,'crossover',black,-1,.03,3.72],
 ['L01',0,3,'fastback',pearl,-1,.02,3.7],['L01',0,5,'saloon',silver,1,-.04,3.69]
];
// Optional sparse occupancy. Only the parking strips are supported by the survey here.
const sparse=[['G06',2,3,'hatch',silver,1,.03,3.68],['A08',0,11,'saloon',white,-1,0,3.71]];
function pose(g,key,idx,kind,paint,u,v,face,w,t,k,f,base){
 const [a,l,b,r,h]=shapes[kind],[x,z]=f(u,v),[X,Z]=f(u+1,v);
 const c=(X-x)*face,d=(Z-z)*face;
 const world=(s,t)=>[x+c*s-d*t,z+d*s+c*t];
 const road=(s,t)=>g.at(...world(s,t))+base;
 const track=a-.124,patches=[];
 for(const side of [-1,1])for(const end of [-1,1]){
  const i=side*track,j=end*b;
  patches.push({side,end,i,j,y:road(i,j),p:world(i,j)})
 }
 const avg=patches.reduce((n,q)=>n+q.y*.25,0);
 const slopeX=patches.reduce((n,q)=>n+q.y*q.side/(4*track),0),slopeZ=patches.reduce((n,q)=>n+q.y*q.end/(4*b),0);
 const deck=(i,j)=>avg+slopeX*i+slopeZ*j;
 const point=(i,y,j)=>{const [x,z]=world(i,j);return [x,deck(i,j)+y,z]};
 function blocked(X,Z,Y,H,R){
  const dx=X-x,dz=Z-z,ix=dx*c+dz*d,jz=dz*c-dx*d,xi=Math.abs(ix);
  if(xi>a+.21+R||Math.abs(jz)>l+R)return false;
  if(Y+H<.11||Y>h+.03)return false;
  const sep=Math.max(0,xi-a),cap=Math.max(0,Math.abs(jz)-l);
  if(sep*sep+cap*cap<R*R||xi<=a&&Math.abs(jz)<=l)return true;
  // Short independent wing mirror collision, leaving the rest of the door clear.
  return Y<1.12&&Y+H>.9&&Math.hypot(Math.max(0,xi-a-.153),Math.max(0,Math.abs(jz+.9)-.082))<R
 }
 return {key,idx,kind,paint,u,v,x,z,a,l,b,r,h,w,t,k,c,d,world,road,patches,deck,point,blocked,base}
}
export function installLotCars45(S,{addSparse=true,track=true}={}){
 if(!S.grade22||!S.parkingLevel45||S.lotCars45)return S.lotCars45;
 const cars=[];
 for(const [key,row,i,style,color,dir,off,near] of addSparse?[...front,...sparse]:front){
  const {rows,f}=lots45.find(l=>l.id===key),[start,t,k,n,w]=rows[row];
  if(i>=n)throw Error('Parking layout changed: '+key);
  const u=start+(i+.5)*w+off,v=t+k*(near-shapes[style][2]);
  cars.push(pose(S.grade22,key,[row,i],style,color,u,v,dir*k,w,t,k,f,.009))
 }
 if(track&&S.field23&&S.cover36){
  const {center:[X,Z],rotation}=S.field23,C=Math.cos(rotation),D=Math.sin(rotation);
  // Same lot basis as parking45. Local t increases towards the field. The
  // second axis uses -t here to keep the car frame right handed.
  const p=(s,negT)=>{
   const u=-41.38+Math.cos(.601)*s-Math.sin(.601)*negT;
   const v=112.65+Math.sin(.601)*s+Math.cos(.601)*negT;
   return [X+C*u+D*v,Z+C*v-D*u]
  };
  cars.push(pose(S.grade22,'W02',[0,0],'crossover',white,.12,-16.05,-1,2.67,-13.55,-1,p,0));
  cars.push(pose(S.grade22,'W02',[0,1],'saloon',0x773537,-5.11,-16.05,1,2.67,-13.55,-1,p,0))
 }
 const bins=new Map(),key=(x,z)=>Math.floor(x/8)*1024+Math.floor(z/8);
 for(const car of cars)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  const k=key(car.x+8*i,car.z+8*j);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(car)
 }
 const state={cars,blocked([x,z],y,H=1.72,R=.30){
  const group=bins.get(key(x,z));
  if(!group)return false;
  for(const a of group)if(a.blocked(x,z,y,H,R))return true;
  return false
 }};
 Object.defineProperty(S,'lotCars45',{configurable:true,value:state});
 return state
}
export function drawLotCars45(T,scene,S){
 if(!S.lotCars45||scene.userData.lotCars45)return;
 const meta=scene.userData.lotCars45=[],tint=new T.Color(),n=18,tau=Math.PI*2;
 for(const key of new Set(S.lotCars45.cars.map(q=>q.key))){
  const cars=S.lotCars45.cars.filter(q=>q.key===key),verts=[],rgb=[],shade=[],rgba=[];
  function tri(p,q,s,t){
   verts.push(...p,...q,...s);tint.setHex(t);
   for(let j=0;j<3;j++)rgb.push(tint.r,tint.g,tint.b)
  }
  const quad=(p,q,r,s,c)=>{tri(p,q,r,c);tri(p,r,s,c)};
  function shadow(x,z,w,l,car,power){
   const pt=(i,k)=>{
    const t=i*tau/24;
    const term=a=>Math.sign(a)*Math.pow(Math.abs(a),.53)*k;
    const u=x+w*term(Math.cos(t)),v=z+l*term(Math.sin(t));
    const [X,Z]=car.world(u,v);
    return [X,car.road(u,v)+.004,Z]
   };
   for(let j=0;j<24;j++){
    const a=pt(j,.74),b=pt(j+1,.74),c=pt(j,1),d=pt(j+1,1);
    shade.push(...pt(0,0),...a,...b,...a,...c,...d,...a,...d,...b);
    for(const alpha of [power,power,power,power,0,0,power,0,power])rgba.push(.009,.012,.017,alpha)
   }
  }
  for(const car of cars){
   const {a,l,b,r,h,kind,paint,point:P}=car;
   const raised=kind==='crossover',wagon=raised||kind==='hatch',belt=raised?.976:.877;
   const trim=0x282b2e,rubber=0x232529,rim=0xbec3c5,glass=0x394b56;
   const dark=tint.setHex(paint).multiplyScalar(.76).getHex(),light=tint.setHex(paint).multiplyScalar(1.08).getHex();
   const panel=(v,c)=>quad(...v.map(q=>P(...q)),c);
   function box(x,y,z,w,H,L,c){
    const p=(i,j,k)=>P(x+i*w/2,y+j*H/2,z+k*L/2);
    for(const s of [-1,1]){
     quad(p(-1,s,-1),p(1,s,-1),p(1,s,1),p(-1,s,1),c);
     quad(p(-1,-1,s),p(1,-1,s),p(1,1,s),p(-1,1,s),c);
     quad(p(s,-1,-1),p(s,1,-1),p(s,1,1),p(s,-1,1),c)
    }
   }
   shadow(0,0,a+.225,l+.12,car,.53);
   // Wheel-centre heights are independent. Flat chord at the patch follows
   // the local crossfall; the body rides on the four-contact best-fit plane.
   for(const {i,j,side,y} of car.patches){
    const wheel=(t,off,rad=r)=>{
     const x=i+side*off,z=j+rad*Math.sin(t),[X,Z]=car.world(x,z);
     const q=y+r-rad*Math.cos(t)+car.deck(x,z)-car.deck(i,j);
     return [X,rad===r?Math.max(q,car.road(x,z)):q,Z]
    };
    shadow(i,j,.185,.348,car,.70);
    const band=(t,u,v)=>wheel(t,u,v*r);
    for(let s=0;s<n;s++){
     const t=tau*s/n,u=tau*(s+1)/n;
     quad(wheel(t,-.1),wheel(u,-.1),wheel(u,.086),wheel(t,.086),rubber);
     quad(wheel(t,.086),wheel(u,.086),band(u,.105,.91),band(t,.105,.91),0x333436);
     quad(band(t,.105,.91),band(u,.105,.91),band(u,.105,.651),band(t,.105,.651),rubber);
     quad(band(t,.105,.651),band(u,.105,.651),band(u,.108,.585),band(t,.108,.585),rim);
     tri(band(t,.108,.585),band(u,.108,.585),band(0,.108,0),0x43464a);
     tri(band(t,.115,.185),band(u,.115,.185),band(0,.115,0),0x979da1);
     tri(wheel(t,-.1),wheel(u,-.1),band(0,-.1,0),rubber);
    }
    for(let k=0;k<6;k++){
     const t=k*tau/6;
     quad(band(t-.24,.113,.16),band(t+.24,.113,.16),band(t+.245,.111,.60),band(t+.045,.111,.60),rim)
    }
   }
   // Swept shoulder with real arched openings and a dark reveal.
   const curve=[[-l,.284,.824],[-l+.16,.213,.955]];
   for(const az of [-b,b]){
    for(let k=0;k<=10;k++){
     const theta=Math.PI*(k/10-.5);
     curve.push([az+(r+.051)*Math.sin(theta),r+.011+(r+.051)*Math.cos(theta),1])
    }
   }
   curve.push([l-.155,.238,.96],[l,.31,.851]);
   const shoulder=z=>belt-.083*Math.max(0,(-z-1.27)/(l-1.27))+.025*Math.max(0,(z-1.46)/(l-1.46));
   const skin=([z,y,w],s)=>[P(s*(a*w-.047),y,z),P(s*a*w,shoulder(z)-.133,z),P(s*(a*w-.057),shoulder(z),z),P(0,shoulder(z)+.022,z),P(s*(a*w-.18),y+.015,z)];
   for(const s of [-1,1]){
    for(let j=1;j<curve.length;j++){
     const v=skin(curve[j-1],s),q=skin(curve[j],s);
     for(const [m,o,c] of [[0,1,paint],[1,2,light],[2,3,paint],[0,4,trim]])quad(v[m],q[m],q[o],v[o],c)
    }
    const pts=s<0?curve[0]:curve.at(-1),A=skin(pts,-1),B=skin(pts,1);
    quad(A[0],B[0],B[1],A[1],dark);quad(A[1],B[1],B[2],A[2],paint);tri(A[2],B[2],A[3],paint);
    const top=s<0?0xd0e0e3:0xb72727,edge=shoulder(s*l);
    box(0,edge-.136,s*(l+.002),.729,.026,.011,s<0?0x55595a:0x4a3333);
    for(const d of [-1,1]){
     const q=(x,y,depth=.008)=>P(x*d,y,s*(l+depth));
     quad(q(.302,edge-.173,.004),q(.69,edge-.164,.004),q(.679,edge-.041,.004),q(.342,edge-.062,.004),0x383c40);
     quad(q(.339,edge-.153),q(.669,edge-.148),q(.654,edge-.055),q(.362,edge-.076),top);
     quad(q(.604,edge-.143,.011),q(.663,edge-.136,.011),q(.65,edge-.063,.011),q(.625,edge-.064,.011),s<0?0xdca864:0xe7ac72);
     quad(q(.392,edge-.109,.012),q(.601,edge-.09,.012),q(.601,edge-.072,.012),q(.388,edge-.087,.012),s<0?0xf5f2e9:0xf57356);
     quad(q(.495,.382),q(.685,.387),q(.667,.434),q(.515,.438),s<0?trim:0xb33232)
    }
    box(0,.357,s*l,a*1.49,.059,.018,trim);
    box(0,.322,s*l,a*1.42,.018,.013,0x999c9e);
    if(s<0){
     panel([[-.41,.425,-l-.011],[.41,.425,-l-.011],[.36,.581,-l-.011],[-.36,.581,-l-.011]],0x25292c);
     for(let j=0;j<3;j++)box(0,.456+j*.041,-l-.014,.654,.009,.007,0x595e60)
    }else box(0,belt-.19,l+.008,.775,.024,.015,light)
   }
   box(0,.235,0,1.31,.085,2*l-.55,trim);
   // Opaque tinted glazing, roof rails, window frames and side mirrors.
   const frontBase=-1.235,frontTop=raised?-.605:-.51,tailTop=wagon?1.433:.812,tailBase=wagon?1.873:1.609;
   const bottom=a-.098,roof=raised?.69:.656;
   function pane(base,top,s){
    const Q=(u,v)=>P((bottom+(roof-bottom)*v)*u,belt+.017+(h-.093-belt)*v,base+(top-base)*v);
    quad(Q(-1,0),Q(1,0),Q(1,.064),Q(-1,.064),trim);
    quad(Q(-1,.064),Q(1,.064),Q(1,1),Q(-1,1),s<0?0x445965:glass);
    quad(Q(-1,1),Q(1,1),P(roof-.039,h-.015,top-s*.11),P(-roof+.039,h-.015,top-s*.11),paint)
   }
   pane(frontBase,frontTop,-1);pane(tailBase,tailTop,1);
   const F=frontTop+.11,B=tailTop-.11;
   for(const z of [F,B])tri(P(-roof+.039,h-.015,z),P(roof-.039,h-.015,z),P(0,h,z),light);
   for(const side of [-1,1]){
    const v=(x,y,z)=>P(x*side,y,z);
    const a0=v(bottom,belt+.017,frontBase),a1=v(roof,h-.076,frontTop),b1=v(roof,h-.076,tailTop),b0=v(bottom,belt+.017,tailBase);
    quad(a0,b0,b1,a1,glass);
    const p=(k,z)=>v(bottom+(roof-bottom)*k+.005,belt+.017+(h-.093-belt)*k,z);
    for(const [low,high,width,color] of [[frontBase,frontTop,.084,paint],[.045,.105,.10,trim],[tailBase-.147,tailTop-.147,.147,paint]]){
     quad(p(0,low),p(0,low+width),p(1,high+width),p(1,high),color)
    }
    quad(a1,b1,v(roof-.039,h-.015,B),v(roof-.039,h-.015,F),light);
    quad(v(roof-.039,h-.015,F),v(roof-.039,h-.015,B),v(0,h,B),v(0,h,F),light);
    quad(a0,b0,v(a-.061,belt-.003,tailBase),v(a-.061,belt-.003,frontBase),trim);
    for(const z of [-.111,.804]){
     box(side*(a-.006),belt-.214,z,.022,.038,.173,dark);
     box(side*(a+.006),belt-.208,z,.008,.013,.151,0xb7b8b8)
    }
    for(const z of [-.862,.064,.828]){
     const door=(x,y,d)=>v(a-x,y,z+d);
     quad(door(.042,.304,-.006),door(.042,.304,.006),door(-.002,belt-.133,.006),door(-.002,belt-.133,-.006),dark)
    }
    quad(v(a-.039,.34,-.895),v(a-.039,.34,.895),v(a-.035,.365,.882),v(a-.035,.365,-.885),light);
    box(side*(a+.018),belt+.101,-.877,.092,.047,.073,trim);
    box(side*(a+.098),belt+.15,-.89,.134,.092,.153,paint);
    box(side*(a+.098),belt+.114,-.89,.148,.022,.159,trim);
    box(side*(a+.098),belt+.15,-.809,.108,.066,.01,glass);
    box(side*(a-.016),.246,0,.054,.069,2*(b-r-.052),trim)
   }
   for(const [z,d] of [[frontBase,-1],[tailBase,1]])tri(P(-bottom,belt+.017,z),P(bottom,belt+.017,z),P(0,belt+.045,z-d*.03),trim);
   if(raised||kind==='fastback')box(0,h+.004,.186,.835,.019,.728,0x40505a)
  }
  function upload(p,c,alpha){
   const geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));geometry.setAttribute('color',new T.Float32BufferAttribute(c,alpha?4:3));geometry.computeBoundingSphere();
   if(!alpha)geometry.computeVertexNormals();
   const opts={vertexColors:true,side:T.DoubleSide};
   const mat=alpha?new T.MeshBasicMaterial({...opts,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}):new T.MeshStandardMaterial({...opts,roughness:.48,metalness:.16});
   if(alpha)mat.forceSinglePass=true;
   const obj=new T.Mesh(geometry,mat);obj.name='停车场 / '+key+(alpha?' 轮下接触阴影':' 静态车辆');obj.userData.absolute22=true;obj.userData.artReturn=true;obj.receiveShadow=!alpha;
   if(alpha)obj.renderOrder=1;scene.add(obj)
  }
  upload(verts,rgb,false);upload(shade,rgba,true);
  meta.push({key,count:cars.length,triangles:verts.length/9,contact:shade.length/9})
 }
}
