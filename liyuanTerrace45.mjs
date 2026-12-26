// N13. 航拍湄园_014, 荔园食堂及附近 (6), DJI_0276. The real stair
// wraps around the southeast corner, with a separate straight flight between
// the turf terraces. Dimensions and vertical datum are fitted to the game.
const L=204.2,C=225.64,Z=-16.95,A=-20.95,R=232.01,B=235.91;
const run=R-C,front=Z+run,h=4.394,base=2.624,rise=h-base;
const west=199,east=250,north=-22.88,south=-5.65;
export const courtCut45=[[west,north],[east,north],[east,south],[west,south]];
const sinks=[208.26,214.34,222.84],sinkZ=-19.57,span=4.62;
const clip=x=>Math.min(1,Math.max(0,x));
const width=x=>x>=west&&x<=east;
function fraction(x,z){
 return clip(Math.max((z-Z)/run,Math.min((x-C)/run,(z-A)/(Z-A))))
}
function terrace(x,z){
 if(x<L||x>east||z<north||z>south)return null;
 const g=(z-A)/(Z-A),s=(x-C)/run;
 if(z<=Z&&g>=0&&s>=g&&g<=1){
  if(x<R||x>B)return 'turf';
  return 'side'
 }
 if(x<=R&&z<=front&&z>=A)return 'stone';
 return null
}
// The ground lookup and the rendered approach follow the same grading,
// with a continuous base under the individual steps. The original TIN
// remains unchanged beyond this cut and at its interfaces with the paths.
export function liyuanDatum45(x,z,y){
 if(!width(x)||z<north||z>south)return y;
 const weight=clip((x-west)/(L-west))*clip((south-z)/3.26)*clip((z-north)/.51);
 return y+(h-rise*fraction(x,z)-y)*weight
}
export function liyuanStep45(S,x,z){
 if(!width(x)||z<north||z>south)return 0;
 const kind=terrace(x,z);
 if(!kind)return 0;
 const n=kind==='turf'?8:15;
 const y=h-rise*Math.floor(n*fraction(x,z)+1e-8)/n;
 return Math.max(0,y-S.grade22.at(x,z))
}
export function apronBlocks45(x,z,y,H,r){
 if(x<L-r||x>east||z<north||z>front+r||y>1.21||y+H<0)return false;
 if(Math.abs(z-sinkZ)<r+.345&&sinks.some(a=>Math.abs(x-a)<r+span/2))return true;
 // The planted beds have a continuous timber edge, distinct from the stairs.
 const g=(z-A)/(Z-A);
 if(z>A-r*.33&&z<Z+r*.33&&(x>B-r*.48||x<R+r*.48&&x>C+Math.max(0,g)*run-.05))return true;
 return false
}
export function terraces45(T,root,H){
 const position=[],color=[],temp=new T.Color(),normals=[];
 const vec=new T.Vector3(),a0=new T.Vector3(),b0=new T.Vector3();
 const V=(x,y,z)=>[x,y,z];
 function tri(a,b,c,col){
  a0.fromArray(b).sub(vec.fromArray(a));b0.fromArray(c).sub(vec);
  a0.cross(b0);if(a0.lengthSq()<1e-13)return;
  if(a0.y<0){[b,c]=[c,b];a0.negate()}
  a0.normalize();temp.setHex(col);
  position.push(...a,...b,...c);
  for(let i=0;i<3;i++){color.push(temp.r,temp.g,temp.b);normals.push(a0.x,a0.y,a0.z)}
 }
 function face(a,b,c,d,col){
  tri(a,b,c,col);tri(a,c,d,col)
 }
 function strip(x,X,z,Z,y,col){
  if(X-x<.000001||Z-z<.000001)return;
  face(V(x,y,z),V(x,y,Z),V(X,y,Z),V(X,y,z),col)
 }
 const slate=0xaaa9a5,lip=0xe4e1d7,edge=0x83827c,soil=0x844934;
 function riser(a,b,hi,lo,col){
  face(V(a[0],hi,a[1]),V(b[0],hi,b[1]),V(b[0],lo,b[1]),V(a[0],lo,a[1]),col)
 }
 function grid(x0,x1,z0,z1,col,res=.35){
  const nx=Math.ceil((x1-x0)/res),nz=Math.ceil((z1-z0)/res);
  const pt=(i,j)=>{
   const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz;
   return V(x,H.at(x,z),z)
  };
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)face(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j),col)
 }
 // Lower apron, top landing and west verge. Preserve the public road and
 // the existing two pond arms. The walkable deck ends at the stone cap.
 grid(west,L,north,south,0x849653,.19);
 grid(L,east,north,north+.51,0xd1cfc4);
 strip(L,east,north+.51,A,h,0xceccc3);
 strip(L,C,A,Z,h,0xceccc3);
 strip(L,R,front,south-3.26,base,0xbdbcb4);
 grid(L,239.6,south-3.26,south,0xc0bfb5,.21);
 strip(239.6,east,Z,-15.2,base,0x829550);
 const wood=[0x89644d,0x956d55,0x916b50,0x997359,0x826348];
 for(let j=0;j<53;j++){
  const dz=(south-3.26-Z)/53,z=Z+j*dz;
  strip(R,239.6,z,z+dz-.009,base,wood[(j*13)%5]);
  strip(R,239.6,z+dz-.009,z+dz,base,0x614d3c);
  for(let i=1;i<4;i++)strip(R+1.97*i-.52*(j%2),R+1.97*i-.52*(j%2)+.009,z,z+dz,base+.002,0x594938)
 }
 const dz=run/15;
 for(let i=0;i<15;i++){
  const t=i*dz,u=(i+1)*dz,y=h-rise*i/15,y2=h-rise*(i+1)/15;
  const tint=[0xc6c6c2,0xcdcbc4,0xc1c2be,0xcac8c0][i%4];
  // Long flight, mitred joint and the east return meet at a shared diagonal.
  face(V(L,y,Z+t),V(L,y,Z+u),V(C+u,y,Z+u),V(C+t,y,Z+t),tint);
  face(V(C+t,y,A+4*i/15),V(C+t,y,Z+t),V(C+u,y,Z+u),V(C+u,y,A+4*(i+1)/15),tint);
  const corner=[C+u,Z+u];
  for(const pt of [[L,Z+u],[C+u,A+4*(i+1)/15]]){
   riser(pt,corner,y,y-.026,lip);
   riser(pt,corner,y-.026,y-.043,edge);
   riser(pt,corner,y-.043,y2,slate)
  }
  for(let a=L+1.25-(i%2)*.73;a<C+t-.03;a+=1.49){
   strip(a,a+.012,Z+t,Z+u,y+.002,0x8a8983);
   riser([a,Z+u+.001],[a+.012,Z+u+.001],y,y2,edge)
  }
  for(let z=A+4*(i+1)/15+.75;z<Z+t;z+=1.46)strip(C+t,C+u,z,z+.012,y+.002,0x8a8983);
  // A separate straight flight descends to the boardwalk.
  const a=A+4*i/15,b=A+4*(i+1)/15;
  strip(R,B,a,b,y,tint);
  strip(R,B,b-.023,b,y+.002,lip);
  riser([R,b],[B,b],y,y2,slate);
  for(let k=1;k<3;k++)strip(R+k*1.3,R+k*1.3+.013,a,b,y+.001,edge);
  riser([L,Z+t],[L,Z+u],y,y2,slate)
 }
 for(let i=0;i<8;i++){
  const a=A+i/2,b=a+.5,x=C+run*i/8,X=C+run*(i+1)/8;
  const y=h-rise*i/8,Y=h-rise*(i+1)/8,green=[0x889b50,0x93a458,0x879948][i%3];
  face(V(x,y,a),V(R,y,a),V(R,y,b),V(X,y,b),green);
  strip(B,east,a,b,y,green);
  for(const [lo,hi] of [[X,R],[B,east]]){
   riser([lo,b],[hi,b],y,Y,soil);
   riser([lo,b+.002],[hi,b+.002],y,y-.032,0xb77351);
   for(let k=lo+1.7;k<hi-.02;k+=1.74)riser([k,b+.003],[k+.014,b+.003],y,Y,0x502f26)
  }
  riser([east,a],[east,b],y,Y,soil)
 }
 // Close the joints where the counts change between the stairs and turf.
 const fractions=[...new Set([8,15].flatMap(n=>Array.from({length:n+1},(_,i)=>i/n)))].sort((a,b)=>a-b);
 for(let i=1;i<fractions.length;i++){
  const a=fractions[i-1],b=fractions[i],m=(a+b)*.5,Y=n=>h-rise*Math.floor(n*m)/n;
  for(const x of [R,B,u=>C+run*u]){
   const pt=t=>[typeof x==='number'?x:x(t),A+4*t];
   riser(pt(a),pt(b),Y(8),Y(15),soil)
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
 geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(color,3));
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 treadPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntreadPos=position;');
  sh.fragmentShader='varying vec3 treadPos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 cell=floor(treadPos*vec3(87.,58.,87.));
   float grain=fract(sin(dot(mod(cell,257.),vec3(12.987,36.93,71.73)))*4125.57);
   float fade=smoothstep(.0,.027,length(fwidth(treadPos)));
   float patina=sin(treadPos.x*4.9+treadPos.z*3.3)*sin(treadPos.z*6.4);
   diffuseColor.rgb*=.968+.033*patina+(grain-.5)*.237*(1.-fade);
  `)
 };
 const mesh=new T.Mesh(geo,mat);mesh.name='N13 / 入口折角石阶、草阶和亲水木台';
 mesh.userData.absolute22=true;mesh.receiveShadow=true;root.add(mesh);
 washStations(T,root,h)
}

// The frontal close-up shows a continuous basin, eight goosenecks per unit,
// open legs and a drain. Everything is built from local primitives.
function washStations(T,root,y){
 const part=new T.Object3D(),boxes=[],pipes=[],up=new T.Vector3(0,1,0);
 const silver=0xc4ccc9,steel=0x9da5a4,shadow=0x556465;
 function bar(x,Y,z,w,H,d,c=silver){
  part.position.set(x,Y,z);part.scale.set(w,H,d);part.quaternion.identity();
  part.updateMatrix();boxes.push([part.matrix.clone(),c])
 }
 function tube(a,b,r,c=silver){
  const dir=new T.Vector3().subVectors(b,a);
  part.position.lerpVectors(a,b,.5);part.scale.set(r,dir.length()+.002,r);
  part.quaternion.setFromUnitVectors(up,dir.normalize());part.updateMatrix();
  pipes.push([part.matrix.clone(),c])
 }
 for(const x of sinks){
  const v=(u,h,z)=>new T.Vector3(x+u,y+h,sinkZ+z);
  bar(x,y+.664,sinkZ,span,.037,.625,shadow);
  for(const k of [-1,1]){
   bar(x,y+.767,sinkZ+k*.301,span,.232,.036);
   bar(x,y+.884,sinkZ+k*.301,span+.052,.026,.064,0xe1e2d6);
   bar(x+k*span*.5,y+.764,sinkZ,.033,.232,.638,steel);
   for(const dx of [-2.16,0,2.16]){
    bar(x+dx,y+.326,sinkZ+k*.236,.05,.652,.05,steel);
    bar(x+dx,y+.023,sinkZ+k*.236,.108,.045,.08,shadow)
   }
   tube(v(k*1.2,.65,0),v(k*1.2,.41,0),.029);
   tube(v(k*1.2,.41,0),v(0,.41,0),.029)
  }
  tube(v(0,.64,0),v(0,0,0),.037);
  for(let i=0;i<8;i++){
   const u=(i-3.5)*.568;
   let a=v(u,.875,-.288);
   for(let j=0;j<=8;j++){
    const t=j*Math.PI/8,b=v(u,1.007+.114*Math.sin(t),-.174-.114*Math.cos(t));
    tube(a,b,.016);a=b
   }
   tube(a,v(u,.972,-.06),.018);
   tube(v(u-.029,.942,-.303),v(u+.054,.942,-.303),.014)
  }
 }
 for(const [rows,geom] of [[boxes,new T.BoxGeometry()],[pipes,new T.CylinderGeometry(1,1,1,8)]]){
  const m=new T.InstancedMesh(geom,new T.MeshStandardMaterial({roughness:.32,metalness:.27}),rows.length);
  rows.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,new T.Color(c))});
  m.name='N13 / 平台洗手槽';m.userData.absolute22=true;root.add(m)
 }
}
