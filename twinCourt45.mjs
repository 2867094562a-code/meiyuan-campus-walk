// Court-facing ends of Orchid and Chrysanthemum. Inventory 282 & 283.
// Names, colors and offsets correspond to the photographed side only.
// No added apartment or shop interior. The central pair of flights is retained.
import {courtSections45} from './terraces45.mjs';
import {landscape45} from './trees45.mjs';
const white=0xece9e2,warm=0xdcd7ce,shade=0xbdb3a7,iron=0x44484b,black=0x323a40,
      steel=0x878e90,brick=0xa05a42,gold=0xbc976b,grey=0xb8b7b1;
function axis(a,b,sign){
 const x=b[0]-a[0],z=b[1]-a[1],L=Math.hypot(x,z),c=x/L,s=z/L;
 const at=(u,d)=>[a[0]+u*c-sign*d*s,a[1]+u*s+sign*d*c];
 const uv=([x,z])=>[(x-a[0])*c+(z-a[1])*s,((z-a[1])*c-(x-a[0])*s)*sign];
 return {c,s,L,at,uv,sign};
}
function plan(S,h,court){
 const id=h.id,ju=id==='N11'||id==='N12',west=id===court.id,sign=west?-1:1;
 const [nw,ne,se,sw]=h.ring,a=west?se:sw,front=axis(a,west?sw:se,sign),end=axis(a,west?ne:nw,sign);
 const G=S.grade22,B=G.pads[id],L=front.L,boxes=[],faces=[],posts=[],labels=[],lamps=[],cylinders=[];
 const door=h.door.edge===2?front.uv(h.door.p)[0]:null;
 const portal=door===null?null:[door-h.door.w*.5-.64,door+h.door.w*.5+.64];
 const add=(e,u,U,d,D,y,Y,color)=>{
  if(U-u<.004||D-d<.004||Y-y<.004)return;
  boxes.push([e,(u+U)*.5,(d+D)*.5,B+(y+Y)*.5,U-u,D-d,Y-y,color]);
 };
 const z=(...args)=>add(front,...args);
 const side=(...args)=>add(end,...args);
 const vertex=(e,u,d,y)=>{const [x,t]=e.at(u,d);return [x,B+y,t]};
 // The side of each number wall is open at five gallery landings.
 // These external returns follow the existing six-storey floor heights.
 // No independent stair or extra passage is inferred.
 const pale=west?0xf0eee7:0xeceae3,t=ju?4.88:4.39;
 for(let i=1;i<=5;i++){
  const y=i*3.25;
  side(.38,t,.035,1.987,y-.158,y+.087,pale);
  side(.42,t-.05,.025,1.886,y+.087,y+.119,shade);
  side(.43,t-.04,.082,.137,y+.119,y+.192,black);
  side(.39,t,.063,.143,y+1.087,y+1.151,black);
  side(.44,t-.055,.064,.11,y+.915,y+.948,iron);
  const count=Math.ceil((t-.46)/.212);
  for(let k=0;k<=count;k++){
   const x=.43+(t-.49)*k/count;
   side(x-.014,x+.014,.081,.116,y+.182,y+1.095,k%5?iron:black);
  }
  for(const x of [.41,t-.055]){
   side(x-.045,x+.043,.084,1.898,y+1.078,y+1.15,black);
   for(let k=0;k<9;k++)side(x-.025,x+.025,.096+k*.195,.125+k*.195,y+.122,y+1.088,iron);
  }
  side(1.64,2.82,1.233,1.397,y+.14,y+2.81,0x646564);
  side(1.77,2.7,1.201,1.24,y+.15,y+2.65,0x444a4a);
  side(1.74,2.73,1.191,1.206,y+2.12,y+2.16,black);
  side(1.94,2.53,1.182,1.2,y+2.21,y+2.56,0x718187);
 }
 side(.36,t+.22,.06,1.99,19.39,19.61,white);
 side(t,t+.21,.055,1.97,.036,19.42,warm);
 side(t+.23,t+.33,.167,.278,.12,19.52,brick);
 // Recessed glass, mullions, fascia, forward soffit and deep jambs.
 // All fixed storefronts stay behind the collision ring.
 function shop(a,b,paint,options={}){
  const width=b-a,m=(a+b)*.5;
  if(width<2.1)return;
  const iris=options.deep ? .25 : 0;
  const plane=-.64-iris;
  const base=options.sill ? .44 : .09;
  z(a,b,-1.08,-.229,-.08,.116,shade);
  z(a+.04,b-.04,-1.063,-.216,.116,.148,grey);
  z(a,b,-1.34,.06,2.87,3.073,white);
  z(a+.015,b-.015,-.102,.116,2.266,2.894,paint);
  z(a+.073,b-.073,.039,.127,2.236,2.269,shade);
  z(a+.04,b-.04,-.74,-.104,2.22,2.276,0x969085);
  for(const x of [a+.138,b-.138]){
   z(x-.138,x+.138,-1.38,-.121,.039,2.891,warm);
   z(x-.141,x+.141,-.26,-.103,.015,.219,shade);
  }
  const left=a+.296,right=b-.296,span=right-left;
  const panels=Math.max(3,Math.round(span/1.22));
  z(left,right,plane-.09,plane,base,2.236,0x343d40);
  for(let n=0;n<panels;n++){
   const x=left+n*span/panels,X=x+span/panels;
   z(x+.038,X-.038,plane,plane+.02,base+.075,1.919,n%2?0x4a5a5f:0x526069);
   z(x+.038,X-.038,plane,plane+.027,1.965,2.211,n%2?0x59727b:0x617983);
   z(x+.065,X-.069,plane+.022,plane+.033,base+.084,base+.353,0x454f52);
   z(x-.027,x+.027,plane+.012,plane+.108,base,2.238,black);
  }
  z(right-.024,right+.024,plane+.012,plane+.106,base,2.231,black);
  for(const y of [base+.026,1.934,2.19])z(left,right,plane+.06,plane+.133,y-.026,y+.022,black);
  z(left,right,plane+.118,plane+.149,1.23,1.273,iron);
  const pivot=left+Math.floor(panels/2)*span/panels;
  for(const dir of [-1,1]){
   const x=pivot+.128*dir;
   z(x-.02,x+.02,plane+.132,plane+.189,.733,1.315,steel);
  }
  if(options.awning){
   const burgundy=0x8f444b,cap=Math.min(a+3.04,b);
   z(a-.063,cap+.063,.127,.948,2.238,2.397,burgundy);
   z(a-.077,cap+.077,.908,.996,2.115,2.339,0x793944);
   for(let x=a+.046;x<cap-.021;x+=.282){
    z(x,x+.069,.143,.937,2.397,2.434,0xb57976);
    z(x,x+.109,.922,.994,2.052,2.137,0x854345);
   }
   for(const y of [2.161,2.288])z(a-.075,cap+.072,.995,1.002,y,y+.018,0xdbb7b1);
  }
  if(options.sill){
   z(left,right,-.374,-.162,.04,.47,white);
   z(left,right,-.372,-.134,.47,.529,shade);
   z(left,right,-.207,-.14,.971,1.036,iron);
   const n=Math.ceil((right-left)/.25);
   for(let i=0;i<=n;i++){
    const x=left+(right-left)*i/n;z(x-.018,x+.018,-.197,-.159,.524,.973,iron)
   }
  }
  if(options.label){
   const logo=options.label==='中国电信';
   if(logo)z(a+.04,a+width*.223,.116,.145,2.268,2.892,white);
   labels.push({text:options.label,u:logo?m+.101*width:m,y:2.582,width:Math.min(width*.69,3.72),dark:!logo});
   if(logo)labels.push({text:'5G',u:a+.112*width,y:2.579,width:1.036,dark:true});
  }
  // Student Street 001. A low striated planter and the condenser sit
  // within each recess. Leave the continuous pedestrian strip untouched.
  if(id==='N05'){
   const l=b-1.584,h=b-.048;
   z(l,h,-.49,-.027,.019,.236,0x9e7261);
   z(l-.028,h+.028,-.515,-.009,.236,.265,0xd0bfb3);
   for(let k=0;k<3;k++){
    const a=.056+k*.059;
    z(l,h,-.031,-.022,a,a+.011,0xc8957f);
   }
   for(let k=0;k<9;k++){
    const c=l+.13+.159*k;
    z(c-.099,c+.094,-.38-.019*(k%3),-.054,.265,.34+.04*((k*7)%4),b<29&&b>22?0x724446:k%2?0x768545:0x536935)
   }
  }
  if(options.ac){
   const x=west?a+1.16:b-.99,y=id==='N05'?.42:0;
   z(x-.46,x+.46,-.464,-.053,y+.166,y+.786,0xd0c9bb);
   z(x-.354,x+.069,-.054,-.028,y+.255,y+.69,0x646862);
   for(let k=-2;k<=2;k++)z(x-.358,x+.077,-.028,-.019,y+.452+k*.078,y+.477+k*.078,0xa9a9a3);
   if(id==='N05')for(const u of [x-.34,x+.34])z(u-.027,u+.027,plane,-.058,y+.124,y+.166,iron)
  }
 }
 function corner(a,b){
  z(a,b,-1.15,-.045,2.59,3.142,white);
  z(a+.097,b-.097,-.25,-.063,2.506,2.587,shade);
  for(const u of [a+.12,b-.12])z(u-.117,u+.117,-1.063,-.092,.08,2.607,warm);
  z(a+.204,b-.204,-.905,-.844,.057,2.504,0x343e42);
  z(a+.308,b-.308,-.844,-.831,.21,2.283,0x465559);
  const m=(a+b)*.5;
  z(m-.034,m+.034,-.844,-.794,.142,2.373,black);
  z(a+.065,b-.065,-.84,-.176,.021,.117,shade);
 }
 const colors=[0xd7d5c8,0xf1efe9,0xd8d6ce,0xebe9e0];
 if(!ju){
  corner(4.39,7.27);
  if(west){
   shop(7.32,15.94,0x155698,{label:'中国电信'});
   shop(16.01,23.11,white,{ac:true});
  }else{
   shop(7.32,16.01,white,{label:'GREENWEI',ac:true});
   shop(16.08,22.92,0xece9e1,{ac:true});
  }
  const n=4,x=23.16,w=(L-7.15-x)/n;
  // Stop only the last return at the red jamb beside the fixed stair light.
  for(let i=0;i<n;i++)shop(x+i*w,x+(i+1)*w-.045-(id==='N04'&&i===n-1?1.365:0),west?colors[(i+1)%4]:[0x72a74c,0xefece6,0x246299,0x225994][i],{deep:i%2===0,ac:!west&&(i===0||i===2)});
 }else{
  // Both original southern door reveals and their opening arcs remain clear.
  const runs=[[4.41,portal[0]],[portal[1],L-7.82]];
  for(const [a,b]of runs){
   const n=Math.max(1,Math.round((b-a)/6.92));
   for(let i=0;i<n;i++){
    const first=a<5&&i===0;
    shop(a+i*(b-a)/n,a+(i+1)*(b-a)/n-.064,first&&west?0x8f444b:colors[i%4],
     {deep:true,awning:first&&west,sill:first});
   }
  }
  z(...portal,-.68,.27,2.934,3.126,white);
 }
 const limit=court.outer+2.3;
 const x0=court.x+sign*limit;
 const lo=0,hi=L-(ju?6.31:7.38),width=7.6;
 const wells=[];
 for(const t of landscape45.trees){
  const [u,d]=front.uv(t);
  if(u>lo&&u<hi&&d>.6&&d<width+.15)wells.push({u,d,r:.79});
 }
 // Thin paving follows exactly the same terrain facets as both approaches.
 // Trim the inner edge against the original rectangular stair apron.
 const apron=(x,t)=>{
  if(sign*(x-x0)<0)return false;
  const [u,d]=front.uv([x,t]);
  if(u<lo||u>hi||d<.013||d>width)return false;
  return !wells.some(w=>Math.abs(w.u-u)<w.r&&Math.abs(w.d-d)<w.r);
 };
 const paved=(x,t)=>apron(x,t) ? .04 : 0;
 const axisCorners=[[lo,.013],[hi,.013],[hi,width],[lo,width]].map(p=>front.at(...p));
 const bounds=[Math.min(...axisCorners.map(o=>o[0])),Math.min(...axisCorners.map(o=>o[1])),
               Math.max(...axisCorners.map(o=>o[0])),Math.max(...axisCorners.map(o=>o[1]))];
 function mark(){
  // Partition each terrain polygon by the red paver runs, tree wells and
  // central apron, so no coplanar patches mask the existing stair paving.
  const cut=(pts,axis,line,k)=>{
   if(!pts.length)return [];
   const out=[];let a=pts.at(-1),f=(a[axis]-line)*k;
   for(const b of pts){
    const g=(b[axis]-line)*k;
    if((g<0)!==(f<0))out.push(a.map((v,i)=>v+(b[i]-v)*f/(f-g)));
    if(g>=0)out.push(b);
    a=b;f=g;
   }
   return out;
  };
  const U=[lo,hi],D=[.013,.24,1.16,1.37,5.99,6.24,width-.29,width];
  for(let u=5.12;u<hi-.4;u+=6.77)U.push(u,u+.22);
  for(const w of wells){U.push(w.u-w.r,w.u+w.r);D.push(w.d-w.r,w.d+w.r)}
  const sorted=(arr,A,B)=>[...new Set(arr)].filter(v=>v>=A&&v<=B).sort((a,b)=>a-b);
  const X=sorted(U,lo,hi),Z=sorted(D,.013,width);
  for(const face of G.facets25(...bounds)){
   let poly=face.map(([x,y,z])=>[x,y+.04,z,...front.uv([x,z])]);
   poly=cut(poly,0,x0,sign);if(poly.length<3)continue;
   const u0=Math.min(...poly.map(p=>p[3])),u1=Math.max(...poly.map(p=>p[3]));
   for(let i=1;i<X.length;i++){
    if(u1<=X[i-1]||u0>=X[i])continue;
    const column=cut(cut(poly,3,X[i-1],1),3,X[i],-1);
    if(column.length<3)continue;
    for(let j=1;j<Z.length;j++){
     if(column.every(p=>p[4]<=Z[j-1])||column.every(p=>p[4]>=Z[j]))continue;
     const band=cut(cut(column,4,Z[j-1],1),4,Z[j],-1);
     if(band.length<3)continue;
     const u=(X[i]+X[i-1])/2,d=(Z[j]+Z[j-1])/2;
     if(wells.some(w=>Math.abs(w.u-u)<w.r&&Math.abs(w.d-d)<w.r))continue;
     const rust=d<.24||d>width-.29||(d>1.16&&d<1.37)||(d>5.99&&d<6.24)||(u>=5.12&&(u-5.12)%6.77<.22);
     const greyTile=ju?0xb9b6af:0xbebbb3;
     for(let k=1;k<band.length-1;k++)faces.push([band[0],band[k+1],band[k],rust?0x9f766b:greyTile]);
    }
   }
  }
 }
 mark();
 // The courtyard photographs show angled dark lamp posts flanking the
 // chrysanthemum steps. Model as non-emitting posts; no new ground light.
 if(ju){
  const u=2.807,d=2.413,point=front.at(u,d),y=G.at(...point)+.04-B;
  posts.push([point[0],point[1],B+y,.183,3.91]);
  z(u-.157,u+.157,d-.157,d+.157,y-.15,y+.20,iron);
  z(u-.07,u+.07,d-.062,d+.062,y+.20,y+3.88,black);
  z(u-.09,u+.09,d+.063,d+.076,y+2.19,y+2.78,0x993d33);
  for(let i=0;i<3;i++)z(u-.04,u+.04,d+.077,d+.086,y+2.26+i*.18,y+2.32+i*.18,gold);
  lamps.push([vertex(front,u,d,y+3.84),vertex(front,u-.861,d,y+4.22),.166,black]);
  lamps.push([vertex(front,u-.09,d,y+3.79),vertex(front,u-.789,d,y+4.098),.058,0xe9dfc3]);
 }
 if(id==='N11'){
  // Dark green pillar and slot beside the small folding canopy in #283.
  const u=5.58,d=.615,[x,t]=front.at(u,d),y=G.at(x,t)+.04-B;
  posts.push([x,t,B+y,.292,1.49]);
  const green=0x225849;
  for(const [v,V,r,c]of [[-.05,.107,.29,0x214c43],[.107,1.35,.249,green],[1.35,1.41,.29,0x294e47],[1.41,1.48,.272,green]]){
   cylinders.push([x,B+y+(v+V)/2,t,r,V-v,c]);
  }
  z(u-.176,u+.176,d+.18,d+.257,y+1.123,y+1.196,0x172e2b);
  z(u-.176,u+.176,d+.18,d+.302,y+1.196,y+1.232,green);
  z(u-.134,u+.134,d+.216,d+.256,y+.83,y+.867,gold);
  z(u-.11,u+.11,d+.216,d+.256,y+.706,y+.731,gold);
 }
 for(const w of wells){
  const {u,d,r}=w;
  for(const side of [-1,1]){
   for(const [a,b,e,f]of [[u-r,u+r,d+r*side-.042,d+r*side+.042],[u+r*side-.042,u+r*side+.042,d-r,d+r]]){
    const y=G.at(...front.at((a+b)/2,(e+f)/2))-B;
    z(a,b,e,f,y-.057,y+.072,0x91816f);
   }
  }
 }
 return {id,front,end,portal,door,court,boxes,faces,posts,labels,lamps,cylinders,wells,G,B,bounds,paved};
}
export function installTwinCourt45(S){
 const groups=[];
 for(const q of courtSections45(S))for(const id of [q.id,q.other]){
  const h=S.layout.find(t=>t.id===id);if(h)groups.push(plan(S,h,q));
 }
 function level(p){
  const x=p[0],z=p[1];if(x< -13||x>270||z< -106||z> -8)return 0;
  for(const h of groups){
   const a=h.bounds;
   if(x>=a[0]&&x<=a[2]&&z>=a[1]&&z<=a[3]&&h.paved(x,z))return .04;
  }
  return 0;
 }
 function blocked(p,y,H,R){
  const x=p[0],z=p[1];if(x<33||x>58||z< -23||z> -13)return false;
  for(const h of groups)for(const [X,Z,B,r,top] of h.posts){
   if((x-X)**2+(z-Z)**2>(r+R)**2)continue;
   const surface=h.G.at(x,z)+y;
   if(surface+H>B-.08&&surface<B+top)return true;
  }
  return false;
 }
 const result={groups,level,blocked};
 Object.defineProperty(S,'twinCourt45',{value:result,configurable:true});
 return result;
}
export function drawTwinCourt45(T,scene,S){
 const groups=(S.twinCourt45??installTwinCourt45(S)).groups,meshes=[];
 if(!groups.length)return meshes;
 const geometry=new T.BoxGeometry(1,1,1),matrix=new T.Matrix4(),tone=new T.Color(),mat=new T.MeshStandardMaterial({roughness:.77});
 const tmp=new T.Object3D(),delta=new T.Vector3(),X=new T.Vector3(1,0,0);
 const pos=[],col=[];
 function add(m,tag,shadow){
  m.name=tag;m.userData.absolute22=true;m.castShadow=shadow;m.receiveShadow=true;
  m.computeBoundingSphere?.();scene.add(m);meshes.push(m)
 }
 for(const h of groups){
  const m=new T.InstancedMesh(geometry,mat,h.boxes.length+h.lamps.length);
  let i=0;
  for(const [e,u,d,y,w,t,r,c]of h.boxes){
   const [x,z]=e.at(u,d);
   matrix.set(e.c*w,0,-e.s*t,x,0,r,0,y,e.s*w,0,e.c*t,z,0,0,0,1);
   m.setMatrixAt(i,matrix);m.setColorAt(i++,tone.setHex(c));
  }
  for(const [a,b,size,tint]of h.lamps){
   const A=new T.Vector3(...a),B=new T.Vector3(...b);
   delta.subVectors(B,A);tmp.position.addVectors(A,B).multiplyScalar(.5);
   tmp.scale.set(delta.length(),size,size);
   tmp.quaternion.setFromUnitVectors(X,delta.normalize());tmp.updateMatrix();
   m.setMatrixAt(i,tmp.matrix);m.setColorAt(i++,tone.setHex(tint))
  }
  add(m,h.id+' / 沿街凹廊与端栏',true);
  if(h.cylinders.length){
   const post=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,18),mat,h.cylinders.length);
   let j=0;
   for(const [x,y,z,r,l,c]of h.cylinders){
    matrix.makeScale(r,l,r).setPosition(x,y,z);post.setMatrixAt(j,matrix);post.setColorAt(j++,tone.setHex(c))
   }
   add(post,'N11 / 棚下绿色柱柜',true);
  }
  for(const [a,b,c,color]of h.faces){
   tone.setHex(color);for(const p of [a,b,c]){
    pos.push(p[0],p[1],p[2]);col.push(tone.r,tone.g,tone.b)
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('nominalY',new T.BufferAttribute(new Float32Array(pos.length/3).fill(.04),1));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
 add(new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.89,vertexColors:true,side:T.DoubleSide})),'兰苑、菊苑 / terrace 铺地',false);
 // Plain typesetting from the legible signboards in 学生社区_008. No
 // photographs, logos, pictorial marks or advertising images are loaded.
 if(typeof document!=='undefined'){
  const items=groups.flatMap(h=>h.labels.map(label=>({h,...label})));
  if(items.length){
   const atlas=document.createElement('canvas');atlas.width=768;atlas.height=128*items.length;
   const ctx=atlas.getContext('2d');ctx.font='600 84px "Microsoft YaHei", Arial, sans-serif';
   ctx.textAlign='center';ctx.textBaseline='middle';
   const points=[],uv=[];
   for(let i=0;i<items.length;i++){
    const {h,u,y,text,width,dark}=items[i];ctx.fillStyle=dark?'#263949':'#f3f2ea';
    ctx.fillText(text,384,128*i+65,749);
    const left=-h.front.sign*width/2;
    for(const [x,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
     const [X,Z]=h.front.at(u+(1-2*x)*left,.155);
     points.push(X,h.B+y+(v-.5)*.473,Z);
     uv.push(x,1-(i+1-v)/items.length);
    }
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
   const map=new T.CanvasTexture(atlas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
   add(new T.Mesh(g,new T.MeshStandardMaterial({map,alphaTest:.36,side:T.DoubleSide,roughness:.8})),'兰苑 / 店面文字',false);
  }
 }
 return meshes;
}
