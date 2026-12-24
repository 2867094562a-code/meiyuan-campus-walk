// The elevated public court is an exterior study. Underpass and supports use ordinary game collision.
export function addCourt22(T,scene,S){
 const q=S.court22;if(!q)return;
 const [cx,cz]=q.center,dy=S.grade22.at(cx,cz),a=-q.angle*Math.PI/180;
 const group=new T.Group();group.name='教学区 · 椭圆天井';group.rotation.y=a;group.position.set(cx,dy,cz);scene.add(group);
 const [rx,rz]=q.aperture,top=q.deck,cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,10),tmp=new T.Object3D(),buckets={};
 function add(o,name,limit=0){o.name='Atrium22 / '+name;o.userData.absolute22=true;if(limit)o.userData.distanceLimit=limit;group.add(o);return o}
 function put(id,c,x,y,z,w,h,d,theta=0,g=cube){
  tmp.scale.set(w,h,d);tmp.position.set(x,y,z);tmp.rotation.set(0,theta,0);tmp.updateMatrix();
  (buckets[id]??={g,o:[]}).o.push([tmp.matrix.clone(),new T.Color(c)])
 }
 const metal=0x909b9e,cap=0x4b585a,cream=0xd8d3c6,spandrel=0xb4b0a8,reflect=0x94b9c4;
 function bar(k,c,b,e,y,h,d){const dx=e[0]-b[0],dz=e[1]-b[1];put(k,c,(b[0]+e[0])*.5,y,(b[1]+e[1])*.5,Math.hypot(dx,dz)+.011,h,d,-Math.atan2(dz,dx))}
 function disk(t,p=0){return [(rx+p)*Math.cos(t),(rz+p)*Math.sin(t)]}
 const N=96,TW=Math.PI*2;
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
    diffuseColor.rgb*=1.-.29*div*(1.-cut)-.188*slab+.033*cos(dot(floor(p),vec2(16.6,9.91)))*(1.-cut);
   }else diffuseColor.rgb*=.58;`)
 };
 add(new T.Mesh(deck,mat),'slab with elliptical opening');
 const tones=[0x952d33,0xb54126,0xd2692a,0xe8ad32,0xd2bd55,0x96ae63,0x599988,0x3d8091,0x3d6786,0x445574,0x663958,0x8b3443];
 for(let i=0;i<N;i++){
  const t=TW*i/N,t1=TW*(i+1)/N;
  const piece=(k,c,r,y,h,d)=>bar(k,c,disk(t,r),disk(t1,r),top+y,h,d);
  piece('frame',tones[~~(i/8)],-.048,-.307,.628,.107);
  piece('frame',metal,.049,1.087,.076,.064);piece('frame',cap,.052,.132,.074,.083);
  piece('guard',reflect,.076,.617,.91,.019);
  piece('fine',metal,.062,.94,.026,.032);
  for(const off of [.062,1.68,3.3])piece('fine',metal,off,3.91,.14,.073);
  piece('frame',metal,.054,3.942,.147,.112);piece('frame',metal,3.31,3.942,.147,.105);
  const [x,z]=disk(t,.112);
  put('fine',cap,x,top+.584,z,.038,1.051,.038);
  bar('fine',metal,disk(t,.013),disk(t,3.36),top+3.965,.072,.059);
  if(i%4===0){
   const [x,z]=disk(t,1.71);put('steel',metal,x,top+1.959,z,.094,3.931,.094,0,cyl);
   put('steel',cap,x,top+.084,z,.142,.168,.142,0,cyl)
  }
 }
 // Fully capped translucent canopy, single contiguous shell with seam at the eastern keystone.
 const verts=[],faces=[];
 for(let i=0;i<N;i++){
  const t=i/N*TW,j=4*i,k=4*((i+1)%N);
  for(const [off,y] of [[0,3.996],[3.35,3.996],[3.35,3.956],[0,3.956]]){const [x,z]=disk(t,off);verts.push(x,y+top,z)}
  for(let n=0;n<4;n++){const b=(n+1)%4;faces.push(j+n,k+n,k+b,j+n,k+b,j+b)}
 }
 const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(verts,3));gg.setIndex(faces);gg.computeVertexNormals();
 const glass=new T.MeshStandardMaterial({color:0x8ca9ad,transparent:true,opacity:.6,depthWrite:false,roughness:.29,metalness:.19,side:T.DoubleSide});glass.forceSinglePass=true;
 add(new T.Mesh(gg,glass),'silver canopy / sealed edge');
 for(const [x,z,w] of q.columns){
  put('frame',spandrel,x,(top-.62)/2-.07,z,w,top-.42,w);
  put('frame',0x81817d,x,.165,z,w+.17,.36,w+.17);
  put('frame',0xc0bbae,x,top-.76,z,w+.36,.32,w+.36)
 }
 for(const side of [-1,1]){
  put('frame',spandrel,0,top-.867,side*18.3,44,.56,.47);
  put('frame',spandrel,side*14.68,top-.829,0,.51,.496,36.12);
  put('frame',spandrel,side*19.53,top-.867,0,.54,.56,42.1);
  for(const k of [-1,1]){
   // Edge arms are indicative. No unverified access links inside the buildings.
   const p0=[side*18.55,k*21.09],p1=k<0?(side<0?[-15.1,-39.14]:[29.44,-27.45]):side<0?[-21.35,38.93]:[21,25.75];
   bar('frame',cream,p0,p1,top-.28,.55,4.7);
   const dx=p1[0]-p0[0],dz=p1[1]-p0[1],norm=Math.hypot(dx,dz);
   for(const f of [-1,1]){
    const path=p=>[p[0]+dz/norm*2.29*f,p[1]-dx/norm*2.29*f];
    bar('frame',cap,path(p0),path(p1),top+1.08,.08,.086);bar('guard',reflect,path(p0),path(p1),top+.55,1.02,.026)
   }
  }
  for(const [a,b]of [[[side*22,-21.14],[side*22,21.14]],[[-16.1,side*21.14],[16.1,side*21.14]]]){
   bar('guard',reflect,a,b,top+.54,1.03,.023);bar('frame',cap,a,b,top+1.08,.065,.08);
   for(let i=0;i<=22;i++)put('fine',cap,a[0]+(b[0]-a[0])*i/22,top+.525,a[1]+(b[1]-a[1])*i/22,.043,1.08,.043)
  }
 }
 for(const [id,{g,o}]of Object.entries(buckets)){
  const m=new T.MeshStandardMaterial({roughness:id==='frame'?.78:.42,metalness:id==='steel'?.54:.08});
  if(id==='guard'){m.transparent=true;m.opacity=.45;m.depthWrite=false}
  const v=new T.InstancedMesh(g,m,o.length);
  o.forEach(([a,c],j)=>{v.setMatrixAt(j,a);v.setColorAt(j,c)});
  add(v,id,id==='fine'?135:id==='guard'?235:0)
 }
 scene.userData.atrium22={opening:[rx*2,rz*2],deck:top,count:q.columns.length,branches:4}
}

