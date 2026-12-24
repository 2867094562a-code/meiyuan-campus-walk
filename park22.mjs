import {floorAO36} from './ambient36.mjs';
// Original letter strokes, analytic rock and warm-white flowers. No extracted imagery.
// Geometry ratios from the named stone and DJI 0277. Section and dimensions approximate.
export function addStone22(T,scene,S){
 const {x,z,w,h,d}=S.motto22;
 const base=S.grade22.at(x,z),r=new T.Group();r.name='V36 / 学为成人 · 湖前弧形花台';r.position.set(x,base,z);scene.add(r);
 const mesh=(g,m,name,dist)=>{const o=new T.Mesh(g,m);o.name=name;o.userData.absolute22=true;if(dist)o.userData.distanceLimit=dist;r.add(o);return o};
 const color=(c,roughness=.84,metalness=0)=>new T.MeshStandardMaterial({color:c,roughness,metalness});
 const boulder=color(0xe1d8c3,.921);
 boulder.vertexColors=true;boulder.emissive.setRGB(.116,.103,.089);
 const P=[],uv=[],indices=[],C=[],jitter=t=>Math.sin(24.85*t+Math.sin(t*5.3)*13.29);
 // P16 and P22. Two crowns separated by a shallow saddle. P19 shows a broader lower back.
 const section=[[-1,.036],[-.98,.001],[-.712,.012],[-.38,.001],[-.18,.006],[.11,.002],[.43,.008],[.889,.012],[.977,.021],[.998,.094],[.992,.294],[.981,.405],[.951,.535],[.916,.618],[.876,.675],[.82,.73],[.741,.759],[.657,.785],[.6,.821],[.484,.876],[.414,.933],[.361,.952],[.296,.951],[.214,.931],[.154,.925],[.092,.936],[.022,.964],[-.043,.992],[-.113,1],[-.197,.981],[-.29,.921],[-.37,.882],[-.481,.857],[-.551,.824],[-.628,.742],[-.711,.681],[-.812,.625],[-.877,.557],[-.926,.476],[-.964,.34],[-.99,.18]];
 const rings=[[.421,.64,-.485,-.039],[.653,.825,-.435,-.026],[.889,.939,-.293,-.011],[.983,.992,-.13,-.006],[1,1,.084,0],[.986,.972,.292,.003],[.958,.932,.432,.004],[.918,.882,.495,.004],[.879,.843,.5,0]];
 const N=section.length;
 for(const [i,[sx,sy,dep,off]]of rings.entries())for(const [j,[a,b]]of section.entries()){
  const m=i*N+j,back=Math.max(0,-dep)*2;
  const gx=w*(a*.5*sx+off),gy=h*((b-.445)*sy+.445);
  const dz=dep-(.46-b)*.29*back+back*.086*b*b+(i<8?.004*jitter(m+4):0);
  P.push(gx,gy+.042,d*dz);uv.push(.5+gx/w,gy/h);
  const v=(.69+.304*Math.min(1,gy*.92))*(1+jitter(m)*.024);C.push(v,v*.991,v*.98);
  const b0=i*N+(j+1)%N;
  if(i)indices.push(m-N,b0-N,b0,b0,m,m-N);
 }
 // The crest has a real concavity. A triangle fan would bridge its notch.
 const last=(rings.length-1)*N;
 const ends=T.ShapeUtils.triangulateShape(section.map(([a,b])=>new T.Vector2(a,b)),[]);
 for(const [a,b,c]of ends)indices.push(last+a,last+b,last+c,c,b,a);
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
 // Flow follows the curved shoulder in object space. No screen coordinates or photographic texture.
 vec2 uv36=vec2(grain.x*.948+.044*grain.y*grain.y*sign(grain.x)*min(1.,abs(grain.x)*.42)+.049*sin(2.8*grain.z+grain.y*2.7+grain.x),grain.y);
 float ridge36=.54+.46*smoothstep(2.36,4.18,abs(grain.x));
 float rain36=0.;
 for(int k=0;k<3;k++){
  float band=float(k)+1.;
  float sx=uv36.x*(3.6+band*2.77)+band*32.13+.021*sin(grain.y*7.69+band*.76+grain.x*.917);
  float rnd=fract(sin(floor(sx)*17.94)*9152.);
  float tx=abs(fract(sx)-(.305+rnd*.428));
  rain36+=pow(max(0.,1.-tx*3.01),2.15)*smoothstep(.43,.84,rnd)*(.12+.87*smoothstep(.43+rnd,.81+rnd,grain.y))*.42;
 }
 float shade36=(1.02+ridge36*.38)*(rain36+.045*sin(13.8*uv36.x+1.66*grain.y)*sin(27.1*uv36.x+grain.y));
 float side36=.095*smoothstep(3.,4.2,abs(grain.x));
 diffuseColor.rgb*=1.14+t+(speck-.51)*keep*.241-min(.41,shade36)-side36;`)};
 mesh(g,boulder,'Cream granite / mottled shoulder');
 // Each polyline is a hand-drawn calligraphic centreline, ink widths in a 100-unit em.
 const strokes=[
 // Hand-drawn running strokes. The legend follows the tilt of the boulder.
 ['8,48,3 19,39,10 29,34,2','31,24,4 40,30,10 45,35,6','40,22,5 56,17,9 73,8,10 83,7,8 77,16,8 55,32,3 39,42,5','29,54,3 38,48,8 53,43,8 51,50,9 45,61,9 50,77,12 44,85,11 37,80,3','28,72,1 38,67,6 58,59,8 70,58,7 66,64,3','28,87,2 42,82,6 57,77,6 65,75,2'],
 ['29,16,3 31,22,9 40,27,5','36,20,4 50,17,9 66,9,9 71,9,6 54,30,9 38,52,10 18,77,8 8,89,2','13,51,2 31,44,9 50,35,10 70,31,5 58,40,8 46,52,9 55,54,8 72,49,9 78,50,6 74,67,8 73,80,10 67,85,9 54,81,2','46,44,1 42,55,8 46,61,6 53,63,3','23,80,1 40,71,7 57,63,3'],
 ['13,86,2 21,72,5 27,59,9 31,47,7 33,42,3','34,35,3 45,28,8 48,27,4','24,58,1 34,51,7 46,43,6 41,56,6 32,69,7 29,69,3','51,10,3 52,35,5 55,54,7 61,70,10 68,78,6 73,61,4','76,28,3 73,36,8 63,50,9 52,58,5 40,65,1','73,9,4 84,14,7 90,22,8 88,31,3'],
 ['64,5,3 66,10,5 62,21,4 57,31,4 48,46,4 32,64,4 22,73,4 8,84,1','52,43,1 60,55,4 72,66,9 81,73,12 92,77,2']
 ];
 const glyphs=[];
 function stroke(j,src){
  let A=[],B=[];
  const raw=src.split(' ').map(u=>u.split(',').map(Number));
  const nodes=[raw[0]];
  for(let i=0;i+1<raw.length;i++){
   const A=raw[i],B=raw[i+1],N=Math.ceil(Math.hypot(A[0]-B[0],A[1]-B[1])/5.1);
   for(let l=1;l<=N;l++)nodes.push(A.map((k,j)=>k+(B[j]-k)*l/N))
  }
  for(let i=0;i<nodes.length;i++){
   const a=nodes[Math.max(0,i-1)],b=nodes[Math.min(nodes.length-1,i+1)],[px,py,width]=nodes[i],dd=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
   const dx=(b[1]-a[1])/dd*width*.5,dy=(b[0]-a[0])/dd*width*.5;
   for(const dir of [-1,1]) (dir===1?A:B).push(new T.Vector2([-2.76,-1.29,.046,1.69][j]+(px+dx*dir-50)*[.0114,.0111,.0124,.0143][j]+(50-py)*.0034,.458+(100-py+dy*dir)*[.0148,.01585,.01595,.01675][j]));
  }
  const shape=new T.Shape(A.concat(B.reverse()));shape.closePath();glyphs.push(shape);
 }
 for(let j=0;j<4;j++)for(const line of strokes[j])stroke(j,line);
 const text=new T.ExtrudeGeometry(glyphs,{curveSegments:1,bevelEnabled:false,steps:1,depth:.015});
 // Match relief to the authored surface. A fixed plane would leave brush tips floating.
 const projected=text.attributes.position,seen=new Map(),placed={count:0,missing:0,min:1,max:-1};
 function surface(x,y){
   const key=x+','+y;if(seen.has(key))return seen.get(key);
   let high=-Infinity;
   for(let t=0;t<indices.length;t+=3){
    const a=indices[t]*3,b=indices[t+1]*3,c=indices[t+2]*3;
    const dx=x-P[a],dy=y-P[a+1],b1=P[b]-P[a],b2=P[b+1]-P[a+1],c1=P[c]-P[a],c2=P[c+1]-P[a+1];
    const det=b1*c2-c1*b2;if(Math.abs(det)<1e-10)continue;
    const u=(dx*c2-dy*c1)/det,v=(dy*b1-dx*b2)/det;
    if(u>=-1e-7&&v>=-1e-7&&u+v<=1.0000001)
     high=Math.max(high,P[a+2]+u*(P[b+2]-P[a+2])+v*(P[c+2]-P[a+2]))
   }
   if(!isFinite(high)){placed.missing++;high=d*.5}
   else{placed.count++;placed.min=Math.min(high,placed.min);placed.max=Math.max(high,placed.max)}
   seen.set(key,high);return high
 }
 for(let j=0;j<projected.count;j++){
   const z0=surface(projected.getX(j),projected.getY(j));
   projected.setZ(j,z0+projected.getZ(j)-.005)
 }
 text.computeVertexNormals();text.computeBoundingSphere();
 const ink=color(0xab5448,.754);ink.emissive.setRGB(.071,.017,.012);
 mesh(text,ink,'学为成人 / painted relief',165);
 const bins=new Map(),cube=new T.BoxGeometry(),soil36=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,12),bud=new T.IcosahedronGeometry(1,0),dummy=new T.Object3D(),light=color(0xffddba,.3);light.emissive=new T.Color(0xffdbb0);light.userData.lighting='landscape';
 function put(g,c,X,Y,Z,W,H,D,ay=0,ax=0){
  const m=c===light?light:g;let pack=bins.get(m);if(!pack){pack={g,m:c===light?light:color(0xffffff,.81),records:[]};bins.set(m,pack)}
  dummy.position.set(X,Y,Z);dummy.scale.set(W,H,D);dummy.rotation.set(ax,ay,0,'YXZ');dummy.updateMatrix();pack.records.push([dummy.matrix.clone(),new T.Color(c===light?0xffffff:c)])
 }
 const arc=u=>1.981-.01083*u*u;
 // Side foliage and imperfectly aligned warm stone edge. The large target remains in its registered flowerbed.
 for(const side of [-1,1])for(let i=0;i<10;i++){
   const X=side*(9.52+.08*jitter(i+2)),Z=arc(X)-.302*i-.374;
   (S.parkLeaves22??=[]).push([0x4b612c,x+X,.345,z+Z,.375,.291+.042*jitter(i),.412,X+i]);
 }
 for(let j=-15;j<=15;j++){
  const X=j*.644,Z=arc(X),a=Math.atan(.02166*X);
  put(cube,0xbbb8a9,X,.111,Z,.642*Math.hypot(1,.02166*X),.205,.205,a);
  put(soil36,0x574e39,X,.079,Z-1.676,.748,.144,3.21,a);
  put(cube,0xb6b3a6,X,.098,Z-3.331,.642*Math.hypot(1,.02166*X),.183,.164,a);
  for(let k=-1;k<=1;k++){
   const X2=X+k*.208,Z2=arc(X2)-.344+.037*jitter(X2);
   (S.parkLeaves22??=[]).push([0x4f622d,x+X2,.405,z+Z2,.42,.32+.052*jitter(X2+3),.37,X2]);
   for(const [i,c] of [0x506527,0x38542a].entries()){
    const backZ=arc(X2)-3.02+.039*jitter(X2);
    if(i===1&&Math.abs(X2)<4.5)continue;
    const z0=i?Z2-.64:backZ;
    (S.parkLeaves22??=[]).push([c,x+X2,.319,z+z0,.404,.281+.058*jitter(X2+2),.402,X2+i]);
   }
   for(let a=0;a<2;a++){
    const l=X2*3+a*131;
    put(bud,jitter(l-3)>.44?0x64833e:jitter(l+10)>.4?0xc5b783:0x7c883c,X2+.073*jitter(l),.511+.082*jitter(l+9),Z2+.08*jitter(l+4),.042,.038,.039)
   }
  }
 }
 for(let side of [-1,1])put(cube,0xc0b9a8,side*9.99,.094,arc(10)-1.718,.18,.195,3.44);
 for(let xx of [-3.19,-1.14,.87,3.18]){
  const zz=arc(xx)-.727;
  put(tube,0x342e2b,xx,.36,zz,.035,.48,.035);
  put(tube,0x302e2a,xx,.566,zz,.113,.215,.113,0,-.69);
  put(tube,light,xx,.653,zz-.072,.094,.021,.094,0,-.69)
 }
 for(const {g,m,records}of bins.values()){
  const im=new T.InstancedMesh(g,m,records.length);if(g===soil36&&typeof document!=='undefined')floorAO36(T,im,'stone',true);im.userData.absolute22=true;im.name='Motto garden / '+g.type;
  if(g===bud||g===tube)im.userData.distanceLimit=69;
  records.forEach(([p,c],i)=>{im.setMatrixAt(i,p);im.setColorAt(i,c)});r.add(im)
 }
 scene.userData.stone22={width:w,height:h,thickness:d,projection:placed,outline:N,rings:rings.length,glyphs:4,lights:4,base};
}
