// Original letter strokes, analytic rock and warm-white flowers. No extracted imagery.
// Geometry ratios from the named stone and DJI 0277. Section and dimensions approximate.
export function addStone22(T,scene,S){
 const {x,z,w,h,d}=S.motto22;
 const base=S.grade22.at(x,z),r=new T.Group();r.name='V22 / 学为成人 · 湖前弧形花台';r.position.set(x,base,z);scene.add(r);
 const mesh=(g,m,name,dist)=>{const o=new T.Mesh(g,m);o.name=name;o.userData.absolute22=true;if(dist)o.userData.distanceLimit=dist;r.add(o);return o};
 const color=(c,roughness=.84,metalness=0)=>new T.MeshStandardMaterial({color:c,roughness,metalness});
 const boulder=color(0xdacbb2,.92);
 boulder.vertexColors=true;
 const P=[],uv=[],indices=[],C=[],jitter=t=>Math.sin(24.85*t+Math.sin(t*5.3)*13.29);
 // Counterclockwise from the lower left. The slightly right-weighted shoulder is deliberate.
 const section=[[-1,.006],[-.92,0],[-.65,.009],[-.37,.004],[.04,.002],[.52,.006],[.89,.012],[.986,.019],[1,.069],[.993,.234],[.968,.437],[.928,.612],[.856,.73],[.733,.799],[.55,.86],[.406,.931],[.248,.935],[.093,.982],[-.061,1],[-.215,.961],[-.382,.924],[-.508,.88],[-.637,.797],[-.781,.74],[-.848,.688],[-.927,.496],[-.968,.298],[-.994,.12]];
 const rings=[[.38,.55,-.492,-.041],[.74,.82,-.401,-.044],[.951,.928,-.225,-.022],[1,1,.07,0],[.979,.965,.321,.011],[.927,.9,.451,.008],[.858,.838,.495,0],[.78,.79,.5,0]];
 const N=section.length;
 for(const [i,[sx,sy,dep,off]] of rings.entries())for(const [j,[a,b]] of section.entries()){
  const m=i*N+j;
  const gx=w*(a*.5*sx+off),gy=h*((b-.445)*sy+.445);
  P.push(gx,gy+.051,d*(dep+(i<7?.006*jitter(m+4):0)));uv.push(.5+gx/2/w,gy/h);
  const v=(.75+.251*Math.min(1,gy*.93))*(1+jitter(m)*.035);C.push(v,v,v);
  const b0=i*N+(j+1)%N;
  if(i)indices.push(m-N,b0-N,b0,b0,m,m-N);
 }
 const last=(rings.length-1)*N;
 for(let j=1;j<N-1;j++)indices.push(last,last+j,last+j+1,0,j+1,j);
 const g=new T.BufferGeometry();
 for(const [n,v,l]of [['position',P,3],['uv',uv,2],['color',C,3]])g.setAttribute(n,new T.Float32BufferAttribute(v,l));
 g.setIndex(indices);g.computeVertexNormals();
 boulder.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 roughPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroughPosition=position;');
 shader.fragmentShader='varying vec3 roughPosition;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 grain=roughPosition;
 float t=sin(grain.x*2.7+grain.y*6.7+sin(grain.y*8.+grain.x*4.))*.024+sin(grain.z*7.9+grain.y*1.7)*.018;
 float speck=fract(sin(dot(floor(grain.xy*105.),vec2(17.738,89.975)))*4531.);
 float keep=1.-smoothstep(.4,1.8,length(fwidth(grain))*91.);
 diffuseColor.rgb*=1.+t+(speck-.51)*keep*.13;`)};
 mesh(g,boulder,'Cream granite / mottled shoulder');
 // Each polyline is a hand-drawn calligraphic centreline, ink widths in a 100-unit em.
 const strokes=[
 ['20,16,4 27,26,8 26,30,4','38,9,4 45,17,8 44,24,5','75,6,6 69,16,8 55,26,2','13,38,1 7,50,7 10,44,8 22,37,6 56,31,6 83,29,8 70,44,2','28,49,3 47,43,6 62,42,7 45,58,3 48,65,6 47,84,8 43,92,5 30,83,1','10,73,2 26,66,6 74,59,6 85,60,2'],
 ['25,12,3 36,19,8 36,25,4','62,6,7 54,32,8 45,55,7 26,78,5 8,91,1','16,47,3 38,38,6 79,30,8 83,35,7 75,78,9 69,88,8 55,78,2','47,56,4 55,62,8 56,69,3'],
 ['12,83,1 20,61,5 22,32,8 33,28,5 77,20,6 83,21,2','23,53,5 44,45,6 46,51,8 39,71,7 33,68,2','50,6,6 54,36,6 62,61,7 74,80,7 87,90,6 92,73,1','80,39,5 67,59,8 49,77,5 30,91,1','66,6,3 75,9,7 80,16,3'],
 ['50,8,4 50,21,6 46,39,7 35,60,6 18,78,5 3,89,1','47,38,2 58,55,6 71,67,9 87,78,10 96,80,1']
 ];
 const glyphs=[];
 function stroke(j,src){
  let A=[],B=[];
  const nodes=src.split(' ').map(u=>u.split(',').map(Number));
  for(let i=0;i<nodes.length;i++){
   const a=nodes[Math.max(0,i-1)],b=nodes[Math.min(nodes.length-1,i+1)],[px,py,width]=nodes[i],dd=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
   const dx=(b[1]-a[1])/dd*width*.5,dy=(b[0]-a[0])/dd*width*.5;
   for(const dir of [-1,1]) (dir===1?A:B).push(new T.Vector2((j-1.5)*1.51+(px+dx*dir-50)*.014+(50-py)*.0047,.35+(100-py+dy*dir)*.017));
  }
  const shape=new T.Shape(A.concat(B.reverse()));shape.closePath();glyphs.push(shape);
 }
 for(let j=0;j<4;j++)for(const line of strokes[j])stroke(j,line);
 const text=new T.ExtrudeGeometry(glyphs,{curveSegments:1,bevelEnabled:false,steps:1,depth:.028});
 mesh(text,color(0x992e21,.68),'学为成人 / painted relief',165).position.z=d*.5-.008;
 const bins=new Map(),cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,12),bud=new T.IcosahedronGeometry(1,0),dummy=new T.Object3D(),light=color(0xffddba,.3);light.emissive=new T.Color(0xffdbb0);light.userData.lighting='landscape';
 function put(g,c,X,Y,Z,W,H,D,ay=0,ax=0){
  const m=c===light?light:g;let pack=bins.get(m);if(!pack){pack={g,m:c===light?light:color(0xffffff,.81),records:[]};bins.set(m,pack)}
  dummy.position.set(X,Y,Z);dummy.scale.set(W,H,D);dummy.rotation.set(ax,ay,0,'YXZ');dummy.updateMatrix();pack.records.push([dummy.matrix.clone(),new T.Color(c===light?0xffffff:c)])
 }
 const arc=u=>1.981-.01083*u*u;
 for(let j=-15;j<=15;j++){
  const X=j*.644,Z=arc(X),a=Math.atan(.02166*X);
  put(cube,0xbbb8a9,X,.111,Z,.642*Math.hypot(1,.02166*X),.205,.205,a);
  put(cube,0x574e39,X,.079,Z-1.676,.748,.144,3.21,a);
  put(cube,0xb6b3a6,X,.098,Z-3.331,.642*Math.hypot(1,.02166*X),.183,.164,a);
  for(let k=-1;k<=1;k++){
   const X2=X+k*.208,Z2=arc(X2)-.344+.037*jitter(X2);
   (S.parkLeaves22??=[]).push([0x6d772a,x+X2,.286,z+Z2,.41,.225+.067*jitter(X2+3),.37,X2]);
   for(let a=0;a<4;a++){
    const l=X2*3+a*131;
    put(bud,jitter(l-3)>.44?0xb14029:jitter(l+10)>.4?0xfad694:0xc5b67b,X2+.073*jitter(l),.361+.069*jitter(l+9),Z2+.08*jitter(l+4),.042,.038,.039)
   }
  }
 }
 for(let side of [-1,1])put(cube,0xc0b9a8,side*9.99,.094,arc(10)-1.718,.18,.195,3.44);
 for(let xx of [-3.19,-1.14,.87,3.18]){
  const zz=arc(xx)-.398;
  put(tube,0x342e2b,xx,.36,zz,.035,.48,.035);
  put(tube,0x302e2a,xx,.566,zz,.113,.215,.113,0,-.69);
  put(tube,light,xx,.653,zz-.072,.094,.021,.094,0,-.69)
 }
 for(const {g,m,records}of bins.values()){
  const im=new T.InstancedMesh(g,m,records.length);im.userData.absolute22=true;im.name='Motto garden / '+g.type;
  if(g===bud||g===tube)im.userData.distanceLimit=69;
  records.forEach(([p,c],i)=>{im.setMatrixAt(i,p);im.setColorAt(i,c)});r.add(im)
 }
 scene.userData.stone22={width:w,height:h,thickness:d,outline:N,rings:rings.length,glyphs:4,lights:4,base};
}

