import {hedge45} from './hedge45.mjs';
import {circle45} from './circle45.mjs';
// 匠心圆. All text and surfaces are authored geometry or locally painted type.
export function addCourt22(T,scene,S){
 const plan=circle45(S);if(!plan)return;
 const {q,H,deckX,deckZ,room,flights,inner,outer,toe,bed,posts,arms,spur,ground}=plan;
 const [cx,cz]=q.center,top=q.deck,[rx,rz]=q.aperture;
 const group=new T.Group();group.name='教学区 · 椭圆天井';group.rotation.y=-q.angle*Math.PI/180;group.position.set(cx,H,cz);
 group.userData.absolute22=true;scene.add(group);
 const cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,20),hedges=[];
 const tmp=new T.Object3D(),buckets={},TW=Math.PI*2,N=96;
 const metal=0xaebbb9,cap=0x737f7f,cream=0xe0ded3,beam=0xc2c1bb,reflect=0x94b9c4,black=0x384348;
 function add(o,name,limit=0){
  o.name='Atrium22 / '+name;o.userData.absolute22=true;
  if(limit)o.userData.distanceLimit=limit;
  o.castShadow=!o.material.transparent;o.receiveShadow=true;group.add(o);return o
 }
 function put(id,tone,x,y,z,w,h,d,theta=0,g=cube,pitch=0){
  tmp.scale.set(w,h,d);tmp.position.set(x,y,z);tmp.rotation.set(0,theta,pitch,'YXZ');tmp.updateMatrix();
  (buckets[id]??={g,o:[]}).o.push([tmp.matrix.clone(),new T.Color(tone)])
 }
 function bar(k,c,b,e,y,h,d,over=.006){
  const dx=e[0]-b[0],dz=e[1]-b[1];
  put(k,c,(b[0]+e[0])*.5,y,(b[1]+e[1])*.5,Math.hypot(dx,dz)+over,h,d,-Math.atan2(dz,dx))
 }
 function disk(t,p=0){return [(rx+p)*Math.cos(t),(rz+p)*Math.sin(t)]}
 const solid={p:[],c:[]},glass={p:[],c:[]};
 function quad(batch,a,b,c,d,t,u=t){
  const C=new T.Color(t),D=new T.Color(u);
  batch.p.push(...a,...b,...c,...a,...c,...d);
  for(const q of [C,D,D,C,D,C])batch.c.push(q.r,q.g,q.b)
 }
 const wall=(g,[x,z],[X,Z],y,Y,col,c)=>quad(g,[x,y,z],[X,y,Z],[X,Y,Z],[x,Y,z],col,c);
 function emit(g,name,options={}){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(g.c,3));geo.computeVertexNormals();geo.computeBoundingSphere();
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.73,...options});
  if(!options.transparent)m.emissive.setRGB(.028,.027,.025);m.forceSinglePass=true;return add(new T.Mesh(geo,m),name)
 }
 function rail(a,b,y,n,clamps=false){
  const perp=Math.atan2(b[1]-a[1],b[0]-a[0]);
  const point=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  bar('frame',cap,a,b,y+1.127,.055,.058);
  for(let j=0;j<n;j++){
   const [x,z]=point(j/n);
   put('fine',cap,x,y+.566,z,.035,1.115,.042,-perp);
   wall(glass,point((j+.008)/n),point((j+.992)/n),y+.086,y+1.09,reflect);
   if(clamps)for(const h of [.205,.968])put('fine',metal,x,y+h,z,.143,.038,.061,-perp)
  }
 }
 // An extruded deck, texel scale held in local metres. One open soffit around the elliptical court.
 const shape=new T.Shape([[-22,-21.14],[22,-21.14],[22,21.14],[-22,21.14]].map(([x,z])=>new T.Vector2(x,z)));
 shape.closePath();let hole=new T.Path();hole.absellipse(0,0,rx,rz,0,TW,true);shape.holes.push(hole);
 const deck=new T.ExtrudeGeometry(shape,{depth:.612,steps:1,bevelEnabled:false,curveSegments:48});deck.rotateX(-Math.PI/2);deck.translate(0,top-.612,0);
 const mat=new T.MeshStandardMaterial({color:0xc6c4b9,roughness:.83});
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 courtTile;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncourtTile=position;');
  sh.fragmentShader='varying vec3 courtTile;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(courtTile.y>5.25){
    vec2 p=courtTile.xz/.6; vec2 m=max(fwidth(p),vec2(.001));
    vec2 line=abs(fract(p+.5)-.5);
    float div=max(1.-smoothstep(.006,.013+m.x,line.x),1.-smoothstep(.006,.013+m.y,line.y));
    float cut=smoothstep(.0,.78,min(m.x,m.y));
    vec2 b=abs(fract(p/10.+.5)-.5);
    float slab=1.-smoothstep(.033,.034+min(m.x,m.y)*.1,min(b.x,b.y));
    vec2 ring=courtTile.xz/vec2(14.48,18.93);
    float rad=length(ring),a=atan(ring.y,ring.x)/6.2831853;
    float band=1.-smoothstep(.038,.043,abs(rad-1.));
    float edge=smoothstep(.032,.035,abs(rad-1.));
    float seam=smoothstep(.475,.49,abs(fract(a*24.)-.5));
    diffuseColor.rgb*=1.-.225*div*(1.-cut)-.16*slab*(1.-band)+.033*cos(dot(floor(p),vec2(16.6,9.91)))*(1.-cut);
    diffuseColor.rgb*=1.+band*(.135-.35*max(edge,seam));
   }else diffuseColor.rgb*=.58;`)
 };
 add(new T.Mesh(deck,mat),'slab with elliptical opening');
 // A radial glass roof with 24 main supports and four lights per bay.
 // The sky inside the opening remains clear on both sides of the ring.
 const colours=[0xffce47,0xe8da54,0x74bdb4,0x379ec3,0x457ad4,0x505fa9,0x593e74,
  0x9e3757,0xc62e48,0xd34247,0xe35a3c,0xee7b39,0xffce47].map(t=>new T.Color(t));
 const colour=i=>colours[i>>3].clone().lerp(colours[(i>>3)+1]||colours[0],i%8/8);
 const roof=(t,r,y)=>{const [x,z]=disk(t,r);return [x,top+y,z]};
 for(let i=0;i<N;i++){
  const a=i*TW/N,b=(i+1)*TW/N;
  const ring=(id,c,p,y,h,d)=>bar(id,c,disk(a,p),disk(b,p),top+y,h,d);
  const A=disk(a,-.056),B=disk(b,-.056);
  wall(solid,A,B,top-.814,top+.006,colour(i),colour(i+1));
  quad(solid,roof(a,-.056,-.814),roof(b,-.056,-.814),roof(b,.19,-.814),roof(a,.19,-.814),beam);
  wall(solid,disk(a,.19),disk(b,.19),top-.814,top-.60,beam);
  quad(solid,roof(a,-.056,.006),roof(b,-.056,.006),roof(b,.04,.006),roof(a,.04,.006),cream);
  rail(disk(a,.08),disk(b,.08),top,1,true);
  for(const r of [.035,3.27]){
   ring('frame',metal,r,3.842,.233,.061);
   for(const h of [3.723,3.961])ring('frame',metal,r,h,.032,.14)
  }
  ring('fine',metal,1.66,3.936,.072,.074);
  bar('fine',cap,disk(a,-.02),disk(a,3.34),top+3.969,.06,.04);
  if(!(i%4)){
   bar('frame',metal,disk(a,.02),disk(a,3.29),top+3.824,.243,.097);
   bar('frame',beam,disk(a,.015),disk(a,3.34),top-.758,.293,.235);
   const [x,z]=posts[i/4];
   put('steel',metal,x,top+1.878,z,.129,3.756,.129,0,cyl);
   put('steel',cap,x,top+.064,z,.173,.128,.173,0,cyl);
   put('frame',metal,x,top+3.702,z,.35,.04,.35,-a)
  }
  const section=t=>[roof(t,-.032,4.015),roof(t,3.351,4.015),roof(t,3.351,3.98),roof(t,-.032,3.98)];
  const A1=section(a),B1=section(b);
  for(let j=0;j<4;j++){
   const l=(j+1)%4;
   quad(glass,A1[j],B1[j],B1[l],A1[l],0xa5babb)
  }
 }
 for(const [u,v,w] of q.columns){
  put('steel',0xbabbb6,u,(top-.62)/2,v,w*.5,top-.52,w*.5,0,cyl);
  put('frame',0x94938f,u,.18,v,w+.16,.39,w+.16);
  put('steel',beam,u,top-.733,v,w*.61,.258,w*.61,0,cyl)
 }
 for(const k of [-1,1]){
  put('frame',beam,0,top-.867,k*18.3,44,.56,.47);
  put('frame',beam,k*14.68,top-.829,0,.51,.496,36.12);
  put('frame',beam,k*19.53,top-.867,0,.54,.56,42.1);
  rail([-16.19,k*deckZ],[16.19,k*deckZ],top,28);
  rail([22,k*outer],[22,k*deckZ],top,3);
  rail([20.91,k*deckZ],[22,k*deckZ],top,1);
  rail([-22,k*deckZ],[-20.91,k*deckZ],top,1)
 }
 rail([-22,-deckZ],[-22,deckZ],top,36);rail([22,-inner],[22,inner],top,26);
 put('frame',cream,21.995,top-.525,0,.15,1.05,31);
 // Glazed exhibition enclosures. No invented passages into teaching buildings.
 for(const u of [-1,1])for(const v of [-1,1]){
  const wallpath=room.map(([x,z])=>[x*u,z*v]);
  for(let i=0;i<wallpath.length;i++){
   const a=wallpath[i],b=wallpath[(i+1)%wallpath.length],dist=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(dist/1.24));
   bar('frame',cream,a,b,.128,.27,.168);bar('frame',black,a,b,top-1.013,.84,.135);
   wall(glass,a,b,.26,top-1.41,0x526c79);
   for(const height of [.29,2.59,top-1.417])bar('frame',black,a,b,height,.074,.109);
   for(let j=0;j<n;j++){
    const t=j/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
    put('frame',black,x,2.06,z,.078,3.62,.078)
   }
  }
 }
 for(const {a,b,X,Z,h} of arms){
  const row=(x,z,d,y)=>[x+d,y,z],A=(d,y)=>row(a,b,d,y),B=(d,y)=>row(X,Z,d,y);
  for(const y of [top,top-.554])quad(solid,A(-h,y),A(h,y),B(h,y),B(-h,y),y===top?0xc6c4b9:beam);
  for(const d of [h,-h]){
   const l=[a+d,b],r=[X+d,Z];
   if(a===spur.arm.a&&b===spur.arm.b&&d<0){
    const {v0,v1,start,arm}=spur,P=z=>[arm.at(z)-h,z],L=P(v0),R=P(v1),A=[start,v0],B=[start,v1];
    for(const [p,q] of [[l,L],[R,r],[A,L],[R,B]]){
     wall(solid,p,q,top-.554,top,cream);
     rail(p,q,top,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/1.15))
    }
    const V=([x,z],y)=>[x,y,z];
    for(const y of [top,top-.554])quad(solid,V(A,y),V(L,y),V(R,y),V(B,y),y===top?0xc6c4b9:beam);
    // The red brick terminal has no confirmed interior in this footage.
    const {west,north,south}=spur,m=(west+start)/2,t=(north+south)/2,width=start-west,len=south-north;
    const min=-1.977,high=top+3.73;
    put('frame',0xa75444,m,(min+high)*.5,t,width,high-min,len);
    put('frame',0x803f35,m,high-.011,t,width+.08,.156,len+.08);
    put('frame',0x9d5d50,m,high+.11,t,width+.02,.099,len+.02);
    put('frame',0x693f34,start+.012,top+1.358,t,.045,2.715,3.786);
    put('frame',0x30434a,start+.040,top+1.317,t,.033,2.574,3.589);
    for(const q of [-1,0,1])put('fine',metal,start+.066,top+1.327,t+q*1.145,.033,2.616,.048);
    put('frame',metal,start+.086,top+2.184,t,.053,.058,3.583);
    put('frame',0x733c35,m,top+1.84,north-.019,1.48,1.57,.043);
    put('frame',0x30434a,m,top+1.84,north-.044,1.312,1.389,.018);
    continue
   }
   wall(solid,l,r,top-.554,top,cream);
   rail(l,r,top,Math.ceil(Math.hypot(X-a,Z-b)/1.15))
  }
  wall(solid,[X-h,Z],[X+h,Z],top-.554,top,cream)
 }
 // DJI_0124 8 s shows three flights and two breaks in each staircase.
 // A continuous glass balustrade runs along the building side.
 for(const f of flights){
  const {k,steps,runs,rise,level}=f,v=k*outer;
  const bottom=Math.min(f.base-.36,-.48);
  const end=(l,r,a,b,y,col)=>quad(solid,[l,y,k*a],[r,y,k*a],[r,y,k*b],[l,y,k*b],col);
  const curtain=(l,r,a,y,Y,col)=>wall(solid,[l,k*a],[r,k*a],y,Y,col);
  const front=(x,a,b,y,Y,col)=>wall(solid,[x,k*a],[x,k*b],y,Y,col);
  let low=bottom;
  for(const {a,b,y,rest} of steps){
   end(a,b,inner,outer,y,rest?0xcac7bd:0xbcb9b0);
   if(y>low+1e-6)front(b,inner,outer,low,y,0xa5a6a0);
   curtain(a,b,outer,bottom,y,cream);
   put('fine',0xe4dfd4,b-.023,y+.002,f.v,.046,.004,outer-inner);
   put('fine',0x868781,b-.054,y+.002,f.v,.009,.004,outer-inner);
   low=y
  }
  front(deckX,inner,outer,bottom,top,cream);
  const railX=outer-.07,sloped=(a,b,y,Y)=>{
   const n=Math.max(1,Math.round((b-a)/1.17));
   const P=(t,d)=>[a+(b-a)*t,y+(Y-y)*t+d,k*railX];
   put('frame',cap,(a+b)/2,(y+Y)/2+1.096,k*railX,Math.hypot(b-a,Y-y)+.012,.054,.053,0,cube,Math.atan2(Y-y,b-a));
   for(let j=0;j<n;j++){
    const l=(j+.009)/n,r=(j+.991)/n;
    quad(glass,P(l,.144),P(r,.144),P(r,1.061),P(l,1.061),reflect);
    const [x,h,z]=P(j/n,0),foot=level(Math.min(x+.001,toe));
    put('frame',cap,x,(foot+h+1.078)/2,z,.049,1.078+h-foot,.049);
    for(const d of [.226,.974])put('fine',metal,x,h+d,z,.14,.04,.061)
   }
  };
  for(let i=0;i<runs.length;i++){
   const r=runs[i];sloped(r.a,r.b,r.y,r.Y);
   if(i){const prev=runs[i-1];sloped(r.b,prev.a,r.Y,prev.y)}
  }
  put('frame',cap,toe,f.base+rise+.54,k*railX,.049,1.08,.049);
  // Contrasting planting bands, ten setback courses, white retaining walls.
  let prior=bottom;
  for(let i=0;i<10;i++){
   const b=toe-1.46*i,a=b-1.46,y=level((a+b)/2)+.215;
   const shade=i%2?0x513642:0x526535;
   front(b,bed,inner,prior,y,cream);
   curtain(a,b,bed,bottom,y,cream);
   // Wall only between the exposed levels of a planting bed and its tread.
   for(const t of steps){
    const l=Math.max(t.a,a),r=Math.min(t.b,b);
    if(r-l>.0001&&Math.abs(t.y-y)>.00001)curtain(l,r,inner,Math.min(t.y,y),Math.max(t.y,y),cream)
   }
   end(a,b,bed,inner,y,shade);
   for(const z of [bed+.08,inner-.08])put('frame',0xe6e2d6,(a+b)/2,y+.027,k*z,b-a,.065,.16);
   hedges.push({x:(a+b)*.5,y,z:k*(bed+inner)*.5,red:i%2===1});
   prior=y
  }
  front(deckX,bed,inner,bottom,prior,cream);
  for(const a of [22.65,24.39]){
   put('frame',black,a,1.855,k*(bed-.012),1.54,1.45,.043);
   put('frame',0x415362,a,1.855,k*(bed-.037),1.39,1.3,.019);
   put('fine',black,a,1.855,k*(bed-.049),.056,1.32,.029)
  }
 }
 hedge45(T,add,hedges);
 emit(solid,'court, ribbons and external stairs');
 emit(glass,'clear panels and sky ring',{transparent:true,opacity:.335,depthWrite:false,roughness:.245,metalness:.115});
 for(const [id,{g,o}] of Object.entries(buckets)){
  const m=new T.MeshStandardMaterial({roughness:id==='frame'?.78:id==='hedge'?.96:.43,metalness:id==='steel'?.19:.05});
  m.emissive.setRGB(.026,.027,.026);
  const v=new T.InstancedMesh(g,m,o.length);
  o.forEach(([a,c],j)=>{v.setMatrixAt(j,a);v.setColorAt(j,c)});
  add(v,id,id==='fine'?125:0)
 }
 if(typeof document!=='undefined')inscriptions(T,add,top,disk);
 scene.userData.atrium22={opening:[rx*2,rz*2],deck:top,count:q.columns.length,branches:arms.length,sideArms:1,
  steps:flights.map(f=>({count:f.steps.filter(x=>!x.rest).length,rise:f.rise,rests:2})),roofPosts:posts.length};
}
// One transparent glyph atlas is drawn from local fonts. No captured pixels.
function inscriptions(T,add,top,disk){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=768;
 const g=canvas.getContext('2d');if(!g?.fillText)return;g.scale?.(.5,.5);
 const xyz=[],uv=[];
 g.textBaseline='middle';g.textAlign='center';
 function text(str,x,y,size,colour,weight=600){
  g.font=weight+' '+size+'px "Microsoft YaHei","SimHei",sans-serif';g.fillStyle=colour;g.fillText(str,x,y)
 }
 function label(x,y,w,h,map,N=1){
  function v(a,b){
   xyz.push(...map(a,b));uv.push((x+w*a)/2048,1-(y+h*(1-b))/1536)
  }
  for(let j=0;j<N;j++){
   const a=j/N,b=(j+1)/N;
   v(a,0);v(b,0);v(b,1);v(a,0);v(b,1);v(a,1)
  }
 }
 text('匠心圆',411,157,248,'#8e3636');
 text('匠心强教育',1184,117,78,'#363638');text('共圆中国梦',1184,206,78,'#363638');
 label(0,0,1440,305,(a,b)=>[22.078,top-1.054+b*1.045,2.49-a*4.98]);
 // Handheld 359 / 362 and DJI_0284 confirm these three legends.
 // The fourth quadrant has colour only pending a clear reading.
 [['匠德','JIANG DE',-2.105],['匠思','JIANG SI',-1.032],['匠行','JIANG XING',2.105]].forEach(([word,spell,t],j)=>{
  text(word,j*668+244,487,195,'#fff');text(spell,j*668+244,602,35,'#fff',500);
  label(668*j,365,490,280,(a,b)=>{
   const [x,z]=disk(t+(a-.5)*.13,-.078);return [x,top-.78+b*.728,z]
  },7)
 });
 // DJI_0281 6/23/33 s shows a complete solar-term band outside the canopy.
 const terms='谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒 立春 雨水 惊蛰 春分 清明'.split(' ');
 terms.forEach((word,j)=>{
  const x=(j%6)*340,y=683+Math.floor(j/6)*206,t=j*Math.PI/12;
  text(word[0],82+x,102+y,134,'#534739');text(word[1],253+x,102+y,134,'#534739');
  const [a,b]=disk(t,3.98),dx=-14.48*Math.sin(t),dz=18.93*Math.cos(t),l=Math.hypot(dx,dz);
  label(x,y,340,204,(u,v)=>[a+(1.28*(u-.5)*dx+.768*(v-.5)*dz)/l,top+.005,b+(1.28*(u-.5)*dz-.768*(v-.5)*dx)/l])
 });
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geom.computeVertexNormals();geom.computeBoundingSphere();
 const mesh=add(new T.Mesh(geom,new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x888888,side:T.DoubleSide,alphaTest:.38,roughness:.8,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),'匠心圆 · 二十四节气',170);
 mesh.castShadow=false
}
