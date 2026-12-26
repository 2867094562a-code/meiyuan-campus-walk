import {orchidFirst45,orchidTrees45,orchidInlays45} from './orchidWalk45.mjs';
// N13 west plaza. Plan registered against satellite z18 and DJI_0276 at
// 17.5 / 20.95 s, screen posts and north row from DJI_0278 at 27.5 s.
// Original canvas graphics; no photo, screenshot or clip is loaded here.
const left=131.14,right=166.55,west=118,east=176,toe=-2.48,pitch=.574,n=7;
const high=toe-pitch*n,back=-20.85,top=n*.096;
const clamp=t=>Math.min(1,Math.max(0,t));
export const plazaCuts45=[
 [[west,-78],[right,-78],[right,toe],[west,toe]],
 [[right,back],[east,back],[east,toe],[right,toe]]
];
const beds=[
 [124.98,131.3,-58.91,-51.33],[131.3,144.02,-61.71,-51.33],
 ...[-36,-22.6,-9.78].map(z=>[124.77,130.94,z-2.99,z+2.99])
];
const saplings=[],seats=[];
for(const z of [-27,-35,-43])for(const x of [137,145,153])saplings.push([x,z]);
saplings.push(...orchidFirst45);
for(const [x,z] of [...saplings,...orchidTrees45])beds.push([x-1.04,x+1.04,z-1.04,z+1.04]);
for(const z of [-50.15,-48.35])for(let i=0;i<5;i++)seats.push([145.1+i*3.7,z]);
const screenX=138,screenZ=-59.5;
export const plazaTrees45=[
 [128.03,-55.92,9.6,3.35,2,.9,.97],
 ...[-36,-22.6,-9.78].map((z,i)=>[127.9,z,8.8+.6*i,2.86,2,i*1.7,1]),
 ...saplings.map(([x,z],i)=>[x,z,6.9+.91*Math.sin(7*i),1.64+.17*Math.cos(1.6*i),i%3?2:1,i*.76,.84])
];
const plazaPlanting45=[...plazaTrees45,...orchidTrees45];
function approach(x,z){
 return clamp((x-west)/(left-west))*clamp((east-x)/(east-right))*
  clamp((z-back)/(high-back))*clamp((toe-z)/(toe-high))*top
}
export function plazaFloor45(H,x,z){
 if(x<west||x>east||z<back||z>toe)return 0;
 if(z<=high||x<left||x>right)return approach(x,z);
 const j=Math.min(n,Math.max(0,Math.ceil((toe-z)/pitch-1e-7)));
 return H.at(x,toe-j*pitch)+j*.096-H.at(x,z)
}
export function plazaBlocks45(x,z,y,H,r){
 if(x<123||x>260||z>high+.5||z< -87||y>1.9)return false;
 if(z< -64){
  if((z> -72.95||z< -76.19)&&(z> -83||z< -86.24))return false;
  for(let i=14;i<beds.length;i++){
   const [a,b,c,d]=beds[i],m=r+.033;
   if(x>a-m&&x<b+m&&z>c-m&&z<d+m)return true
  }
  return false
 }
 if(x>164)return false;
 if(Math.abs(z-screenZ)<r+.23&&Math.abs(x-screenX)<4.42+r&&y+H>1.69)return true;
 for(let i=0;i<14;i++){
  const [a,b,c,d]=beds[i];
  if(x>a-r&&x<b+r&&z>c-r&&z<d+r)return true
 }
 for(const [u,v] of seats)if(Math.abs(x-u)<r+1.36&&Math.abs(z-v)<r+.24)return true;
 return false
}
function paving(T,root,H){
 const positions=[],colors=[],stone=0xcfc7bb,bond=0xa7766b,shade=new T.Color();
 const h=(x,z)=>H.at(x,z)+approach(x,z);
 function quad(a,b,c,d,col){
  shade.setHex(col);
  for(const p of [a,b,c,a,c,d]){positions.push(...p);colors.push(shade.r,shade.g,shade.b)}
 }
 function grid(l,r,a,b,col,maxStep=.94){
  // Resolve the sharp change in grade at the northwest corner of the restaurant.
  if(r===right&&l<163&&a< -60){grid(l,163,a,b,col,maxStep);grid(163,r,a,b,col,.17);return}
  if(l>=right&&a<=back+1)maxStep=.18;
  const nx=Math.ceil((r-l)/maxStep),nz=Math.ceil((b-a)/maxStep);
  const pt=(i,j)=>{const x=l+(r-l)*i/nx,z=a+(b-a)*j/nz;return [x,h(x,z),z]};
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)quad(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j),col)
 }
 function bands(lo,hi,x,X){
  const steps=[lo,hi],range=[];
  for(const mid of [-9.24,-20.14,-32.04,-45.57,-49.13]){
   const count=mid===-49.13?1:3;
   for(let k=0;k<count;k++){
    const a=mid+(k-(count-1)/2)*1.176-.45,b=a+.9;
    range.push([a,b]);if(a>lo&&a<hi)steps.push(a);if(b>lo&&b<hi)steps.push(b)
   }
  }
  steps.sort((a,b)=>a-b);
  for(let j=1;j<steps.length;j++){
   const a=steps[j-1],b=steps[j],mid=(a+b)/2;
   grid(x,X,a,b,range.some(([c,d])=>mid>=c&&mid<d)?bond:stone)
  }
 }
 grid(west,left,-78,high,0xc3bcb2);
 bands(-78,back,left,right);bands(back,high,left,right);
 grid(right,east,back,high,0xc1b8ac);
 grid(west,left,high,toe,0xc4bfb8,.32);
 grid(right,east,high,toe,0xb2b68a,.37);
 // All risers connect to the rising apron. The two sloped flanks stay open.
 const span=right-left;
 for(let j=1;j<=n;j++){
  const z=toe-j*pitch,b=z+pitch;
  for(let k=0;k<58;k++){
   const x=left+span*k/58,X=left+span*(k+1)/58;
   const h0=u=>H.at(u,b)+(j-1)*.096,h1=u=>H.at(u,z)+j*.096;
   const a=h1(x),A=h1(X);
   quad([x,a,z],[x,a,b],[X,A,b],[X,A,z],j%2?0xc7c5bd:0xd5d0c7);
   quad([x,a,b],[x,h0(x),b],[X,h0(X),b],[X,A,b],0x99988d);
   quad([x,a+.002,b-.049],[x,a+.002,b-.024],[X,A+.002,b-.024],[X,A+.002,b-.049],0x8e8981)
  }
  for(const u of [left,right]){
   const y=H.at(u,z)+j*.096,lo=H.at(u,b)+(j-1)*.096;
   quad([u,y,z],[u,y,b],[u,lo,b],[u,y,z],0x948e83)
  }
 }
 orchidInlays45(T,H,positions,colors);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 plazaP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplazaP=position;');
  s.fragmentShader='varying vec3 plazaP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=plazaP.xz/vec2(.887,.59);
    vec2 f=abs(fract(p+.5)-.5);
    vec2 lines=1.-smoothstep(vec2(.001),vec2(.004)+fwidth(p),f);
    float fade=1.-smoothstep(.01,.19,length(fwidth(p)));
    float variance=fract(sin(dot(floor(p),vec2(9.818,12.385)))*569.621);
    diffuseColor.rgb*=(.98+.036*variance)-.25*max(lines.x,lines.y)*fade;
  `)
 };
 const m=new T.Mesh(g,mat);m.userData.absolute22=true;m.name='N13 / 西广场条石铺地与七级宽阶';m.receiveShadow=true;root.add(m)
}

export function buildPlaza45(T,root,H){
 paving(T,root,H);
 const tmp=new T.Object3D(),rows=[],tubes=[];
 function block(x,y,z,w,h,d,col){
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.quaternion.identity();tmp.updateMatrix();
  rows.push([tmp.matrix.clone(),col])
 }
 function pole(a,b,r,col){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u);
  tmp.position.lerpVectors(u,v,.5);tmp.scale.set(r,dir.length(),r);
  tmp.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());tmp.updateMatrix();
  tubes.push([tmp.matrix.clone(),col])
 }
 const Y=(x,z)=>H.at(x,z)+plazaFloor45(H,x,z);
 const rim=0xd1cdc0,brick=0x9b5744,iron=0x52636a;
 let panelHeight;
 for(const [i,[a,b,c,d]] of beds.entries()){
  const x=(a+b)/2,z=(c+d)/2;
  const levels=[Y(a,c),Y(b,c),Y(a,d),Y(b,d)];
  const hi=i<2?5.58:Math.max(...levels)+(i<5?.267:i<14?.155:.042),lo=Math.min(...levels)-.09;
  if(i===1)panelHeight=hi;
  // The permanent brick runs, pale segmented caps and timber tripod ties are
  // also present in the earlier 航拍湄园_014. Keep the L-shaped LED base intact.
  block(x,(hi+lo)/2,z,b-a,hi-lo,d-c,brick);
  const soil=i<2?0x858951:i<5?0xaa925f:i<14?0x67703b:0x908257;
  block(x,hi+.014,z,b-a-.166,.028,d-c-.166,soil);
  const w=b-a,l=d-c;
  for(const y of [hi-.086,hi-.174,hi-.262]){
   if(y>lo+.007)block(x,y,z,w+.012,.009,l+.011,0xb8977c)
  }
  const edge=(u,v,len,horizontal)=>{
   const n=Math.ceil(len/1.34);
   const beam=(off,W,y,h,D,col)=>horizontal?
    block(u+off,y,v,W,h,D,col):block(u,y,v+off,D,h,W,col);
   beam(0,len,hi+.043,.086,.173,0x91877e);
   for(let k=0;k<n;k++){
    beam((k+.5-n/2)*len/n,len/n-.012,hi+.064,.082,.182,[rim,0xd5d1c4,0xcccbbe][(i+k)%3])
   }
  };
  for(const s of [-1,1]){
   edge(x,z+s*(l-.112)/2,w+(i<2?0:.066),true);
   if(i===0&&s===1||i===1&&s===-1)continue;
   edge(x+s*(w-.112)/2,z,l-.296,false)
  }
  if(i!==1){
   const [u,v]=plazaPlanting45[Math.max(0,i-1)],big=i<5;
   // Mulch darkens on the surface itself, following the sun and contact maps.
   const rise=big?2.85:2.44,n=3;
   for(let k=0;k<n;k++){
    const t=k*Math.PI*2/n+i,r=big?1.94:.769;
    const p=Math.cos(t),q=Math.sin(t),tip=big?.174:.121;
    const P=f=>[u+p*(r+(tip-r)*f),hi+rise*f,v+q*(r+(tip-r)*f)];
    pole(P(0),P(1),big?.051:.039,[0x71523b,0x846748,0x77593e][k]);
    pole(P(.851),P(.888),big?.063:.048,0x544734);
    pole(P(.955),P(.98),big?.064:.049,iron);
    if(!big){
     const step=2*Math.PI/n;
     const rope=a=>[u+Math.cos(a)*.43,hi+1.29,v+Math.sin(a)*.43];
     pole(rope(t),rope(t+step),.013,0x766d59)
    }
   }
   pole([u,hi+rise-.075,v],[u,hi+rise+.01,v],big?.202:.145,0x554336);
   // Six light temporary surrounds seen in DJI_0278 / 24.85 s, west two
   // files only. Blank inserts on slender frames. No text or borrowed artwork.
   if((u===137||u===145)&&v>=-43){
    const r=.972,y=hi+.105,H=1.46;
    for(const s of [-1,1]){
     for(const t of [-1,1])block(u+r*s,y+H/2,v+r*t,.083,H,.083,0xc6c7c2);
     block(u+s*r,y+.728,v,.056,1.254,1.866,0xedeae3);
     block(u,y+.728,v+s*r,1.866,1.254,.056,0xe9e6df);
     for(const dy of [.087,1.368]){
      block(u+r*s,y+dy,v,.077,.064,1.861,0xc6c7c2);
      block(u,y+dy,v+r*s,1.861,.064,.077,0xc6c7c2)
     }
    }
   }
  }
 }
 block(131.275,5.632,-60.31,.17,.103,2.79,rim);
 for(const [x,z] of seats){
  const y=Y(x,z);
  for(const s of [-1,1])block(x+1.08*s,y+.164,z,.21,.49,.47,0xaaa49b);
  block(x,y+.426,z,2.72,.146,.49,0xc7c1b7)
 }
 const xp=screenX,zp=screenZ,base=panelHeight+.036,mid=base+4.015;
 for(const s of [-1,1]){
  block(xp+1.89*s,base+.82,zp,.346,1.71,.38,0x7a8285);
  block(xp+1.89*s,base+.111,zp,.72,.29,.864,0x969992);
  block(xp+1.89*s,base+.27,zp,.534,.06,.581,iron);
  block(xp+4.39*s,mid,zp,.156,5.062,.434,0xb2b7b4);
  block(xp,mid+2.45*s,zp,8.79,.154,.434,0xb2b7b4);
 }
 block(xp,mid,zp,8.746,4.94,.368,0x3c484b);
 for(let i=0;i<8;i++){
  const x=xp+(i-3.5)*1.077;
  block(x,mid,zp-.196,1.045,4.794,.089,0x657179);
  for(let j=0;j<9;j++)block(x,mid-2.14+j*.062,zp-.251,.817,.032,.024,0x354448)
 }
 for(const [arr,geometry] of [[rows,new T.BoxGeometry()],[tubes,new T.CylinderGeometry(1,1,1,8)]]){
  const m=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.73}),arr.length);
  arr.forEach(([mt,c],i)=>{m.setMatrixAt(i,mt);m.setColorAt(i,new T.Color(c))});
  if(arr===rows)m.userData.treeBeds54=true;
  m.userData.absolute22=true;m.name='N13 / 西广场树池、大屏双柱和收边';m.castShadow=m.receiveShadow=true;root.add(m)
 }
 if(typeof document!=='undefined')makeDisplay(T,root,xp,mid,zp+.211)
}

function makeDisplay(T,root,x,y,z){
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=702;
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const g=c.createLinearGradient(0,0,w,h);
 g.addColorStop(0,'#b91424');g.addColorStop(.55,'#df2030');g.addColorStop(1,'#9e1226');
 c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<36;i++){
  c.strokeStyle=i%5===0?'rgba(255,188,94,.60)':'rgba(254,159,66,.29)';
  c.lineWidth=i%5===0?2:1;
  c.beginPath();c.moveTo(-20,491+4*i);c.bezierCurveTo(378,759,812,413+8*i,1290,562-i*4);c.stroke()
 }
 c.fillStyle='#ffe1af';c.font='500 39px "Microsoft YaHei",sans-serif';c.fillText('湄洲湾职业技术学院',76,93);
 c.fillRect(80,123,1118,2);
 c.textAlign='center';c.font='bold 122px "Microsoft YaHei",sans-serif';c.fillStyle='#fff3cf';
 c.fillText('欢迎来到湄园',640,355);
 c.font='500 42px "Microsoft YaHei",sans-serif';c.fillText('春  风  拂  校  园     书  香  伴  成  长',640,456);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const material=new T.MeshBasicMaterial({map,toneMapped:false});
 material.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 led=vMapUv*vec2(736.,408.);
    float grid=1.-smoothstep(.1,1.,length(fwidth(led)));
    vec2 d=abs(fract(led)-.5);
    diffuseColor.rgb*=.98-.46*grid*smoothstep(.36,.5,max(d.x,d.y));
  `)
 };
 const m=new T.Mesh(new T.PlaneGeometry(8.63,4.752),material);
 m.position.set(x,y,z);m.name='N13 / 西广场信息屏';m.userData.absolute22=true;root.add(m)
}
