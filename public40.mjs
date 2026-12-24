// Render only. Dimensions and collision use the same site records in promenade40.
import {promenade40} from './promenade40.mjs';
import {anchors40} from './data/anchors40.mjs';
import {baked40} from './data/sunshade40.mjs';
export function buildFront40(T,scene,S){
 const r=promenade40(S);if(!r)return;
 const {parts,xy,H,yaw,trees}=r,root=new T.Group();root.name='V40 / public frontage';scene.add(root);
 const style=[{roughness:.85},{roughness:.78},{roughness:.38,metalness:.36},{roughness:.238,metalness:.275,envMapIntensity:.82},{roughness:.194,metalness:.12,transparent:true,opacity:.71,depthWrite:false,envMapIntensity:1.16}];
 const mats=style.map(o=>new T.MeshStandardMaterial(o));
 // A neutral sky response on recessed panes, without emissive glazing.
 for(const id of [3,4]){
  const mat=mats[id];
  mat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 D40=normalize(vViewPosition);
    float grazing=pow(1.-abs(dot(D40,normal)),2.);
    float up40=smoothstep(-.25,.22,inverseTransformDirection(reflect(-D40,normal),viewMatrix).y);
    vec3 sky40=mix(vec3(.062,.079,.084),vec3(.229,.303,.352),up40);
    outgoingLight=mix(outgoingLight,sky40,.146+.175*grazing);
    #include <opaque_fragment>`);
  };
 }
 const cube=new T.BoxGeometry(),post=new T.CylinderGeometry(1,1,1,8),bins=new Map(),tmp=new T.Object3D(),up=new T.Vector3(0,1,0),near=[];
 function submit(kind,mat,geo,color){
  tmp.updateMatrix();let tag=kind+'-'+mat+'-'+geo.type;
  if(!bins.has(tag))bins.set(tag,{kind,geo,mat,items:[]});bins.get(tag).items.push([tmp.matrix.clone(),color])
 }
 function piece(kind,mat,geo,tint,x,y,z,w,h,d,yaw=0,tilt=0,shade=1){
  tmp.position.set(x,y,z);tmp.rotation.set(tilt,yaw,0,'YXZ');tmp.scale.set(w,h,d);
  submit(kind,mat,geo,new T.Color(tint).multiplyScalar(shade))
 }
 function rod(a,b,r,tint,shade){
  const v=new T.Vector3(...a),u=new T.Vector3(...b),L=v.distanceTo(u);
  tmp.position.lerpVectors(v,u,.5);tmp.scale.set(r,L,r);tmp.quaternion.setFromUnitVectors(up,u.sub(v).normalize());
  submit('stakes',1,post,new T.Color(tint).multiplyScalar(shade))
 }
 if(parts.length!==baked40.ambient.length)throw Error('街景遮蔽绑定数量不匹配');
 let j=0;
 for(const [name,tint,u,y,v,w,h,d,style,theta=0]of parts){
  const [x,z]=xy(u,v);const detail=style===2||name==='nosing'||name==='light'||name==='display';
  piece(detail?'arcade-detail':'arcade',style,cube,tint,x,y,z,w,h,d,yaw,theta,baked40.ambient[j++]/255)
 }
 // Tripods match the real horizontal cross-section of the existing tree mesh.
 for(const [i,[x,z,dx,dz,y,R]]of anchors40.entries()){
  const h=S.grade22.at(x,z),band=Math.max(R+.015,.056);
  piece('stakes',1,post,0x4c5036,x+dx,h+y,z+dz,band,.157,band,0,0,.81);
  for(let k=0;k<3;k++){
   const a=i*2.537+k*2.0943951,X=Math.cos(a),Z=Math.sin(a),q=.84+.08*Math.cos(i*.9);
   const foot=[x+q*X,h+.304,z+q*Z],head=[x+dx+X*(band-.008),h+y+.015,z+dz+Z*(band-.008)];
   const mid=foot.map((f,i)=>f+(head[i]-f)*.21);
   rod(foot,mid,.038,0x6e6045,baked40.hold[k]/255);rod(mid,head,.033,i%3===1?0x6f785f:0x98836a,1)
  }

 }
 // Real-width red sidewalk. Align UV to street, vertex height to grade.
 const positions=[],colors=[],uv=[],tri=[],dark=new T.Color(0x867e6d);
 // A rotated strip must split at every terrain edge, including its transverse seams.
 // Clip in street-local space, interpolate the triangle height and keep the same UV atlas.
 const corners41=[xy(-149,-1),xy(-149,18),xy(-3,18),xy(-3,-1)];
 const X41=corners41.map(p=>p[0]),Z41=corners41.map(p=>p[1]);
 const ground41=S.grade22.facets25(Math.min(...X41),Math.min(...Z41),Math.max(...X41),Math.max(...Z41)).map(poly=>poly.map(([x,y,z])=>[...r.uv([x,z]),y]));
 function patch41(u0,u1,v0,v1,a,b,c){
  const color=new T.Color(c);
  for(let ring of ground41){
   for(const [axis,bound,sign] of [[0,u0,1],[0,u1,-1],[1,v0,1],[1,v1,-1]]){
    if(!ring.length)break;
    const q=[];let p=ring.at(-1),d=(p[axis]-bound)*sign;
    for(const e of ring){
     const f=(e[axis]-bound)*sign;
     if((d<0)!==(f<0)){
      const t=d/(d-f),g=p.map((s,i)=>s+(e[i]-s)*t);g[axis]=bound;q.push(g)
     }
     if(f>=0)q.push(e);
     p=e;d=f
    }
    ring=q
   }
   if(ring.length<3)continue;
   const first=positions.length/3;
   for(const [u,v,h]of ring){
    const [x,z]=xy(u,v);
    positions.push(x,h+a+(b-a)*(v-v0)/(v1-v0),z);uv.push(u,v);colors.push(color.r,color.g,color.b)
   }
   for(let i=1;i<ring.length-1;i++){
    const [x,z]=ring[0],[p,q]=ring[i],[m,n]=ring[i+1],area=(p-x)*(n-z)-(q-z)*(m-x);
    if(Math.abs(area)<1e-9)continue;
    tri.push(first,first+(area>0?i+1:i),first+(area>0?i:i+1))
   }
  }
 }
 function strip(u0,u1,v0,v1,a,b,c,k){
  if(v1>v0)return patch41(u0,u1,v0,v1,a,b,c);
  const n=Math.ceil((u1-u0)/.75);
  for(let j=0;j<=n;j++){
   const u=u0+j*(u1-u0)/n,ix=positions.length/3;
   for(const [v,dy]of [[v0,a],[v1,b]]){
    const [x,z]=xy(u,v);positions.push(x,H(u,v)+dy,z);uv.push(u,v);
    const color=new T.Color(c);colors.push(color.r,color.g,color.b)
   }
   if(j>0){tri.push(ix-2,ix-1,ix,ix,ix-1,ix+1)}
  }
 }
 strip(-148,-4,.002,.002,-.032,.114,0xaaa596);
 strip(-148,-4,.002,.175,.114,.114,0xcac3b2);
 strip(-148,-4,.175,.185,.114,.081,0xafa99b);
 strip(-148,-4,.185,2.357,.081,.081,0xa8624b);
 strip(-148,-4,2.357,2.69,.081,.081,0xd6aa61);
 strip(-148,-4,2.69,3.205,.081,.081,0xa8624b);
 strip(-148,-4,3.205,17.34,.081,.081,0x77746b);
 strip(-148,-4,17.34,17.34,.081,-.25,0x6f6c60);
 for(const u of [-148,-4]){
  let last=null;
  const ends=[.002,.175,.185,2.357,2.69,3.205,...Array.from({length:36},(_,i)=>3.205+(17.34-3.205)*(i+1)/36)];
  for(const v of ends){
   const [x,z]=xy(u,v),k=positions.length/3;
   for(const h of [-.21,v<=.175?.114:.081]){
    positions.push(x,H(u,v)+h,z);uv.push(u,v);colors.push(dark.r,dark.g,dark.b)
   }
   if(last!=null)tri.push(last,last+1,k,k,last+1,k+1);last=k
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(tri);geo.computeVertexNormals();
 const grout=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide});
 const buffer=Uint8Array.from(atob(baked40.contact),c=>c.charCodeAt(0));
 const map=new T.DataTexture(buffer,baked40.w,baked40.h,T.RedFormat);map.magFilter=T.LinearFilter;map.minFilter=T.LinearFilter;map.needsUpdate=true;
 grout.onBeforeCompile=sh=>{
  sh.uniforms.ao40={value:map};sh.vertexShader='varying vec2 streetUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstreetUV=uv;');
  sh.fragmentShader='uniform sampler2D ao40;varying vec2 streetUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=streetUV;
    float oc=texture2D(ao40,vec2((p.x+148.)/144.,p.y/17.34)).r;
    bool red=p.y>.184 && p.y<3.205;
    vec2 q=red ? p/vec2(.243,.122) : p/vec2(.69,.422);
    if(red)q.x+=.5*mod(floor(q.y),2.);
    vec2 inside=.5-abs(fract(q)-.5);
    float var40=fract(sin(dot(floor(q),vec2(49.13,17.79)))*3184.36);
    float fade=1.-smoothstep(9.,38.,length(vViewPosition));
    float mask40=smoothstep(.004,.047,min(inside.x,inside.y));
    diffuseColor.rgb*=oc*mix(1.,mix(.68,.88+.22*var40,mask40),fade);
    if(p.y>2.357&&p.y<2.69)diffuseColor.rgb*=mix(1.,.91+.094*cos(p.y*98.),fade);`);
 };
 const path=new T.Mesh(geo,grout);path.name='V40 / inset brick footway';path.userData.absolute22=true;path.receiveShadow=true;root.add(path);
 for(const [idx,[u,v,x,z]]of trees.entries()){
  const y=H(u,v);
  for(const s of [-1,1]){
   const o=xy(u+s*.445,v),b=xy(u,v+s*.382);
   piece('arcade-detail',2,cube,0x635f52,o[0],y+.094,o[1],.084,.026,.85,yaw);
   piece('arcade-detail',2,cube,0x635f52,b[0],y+.094,b[1],.80,.026,.082,yaw);
   for(let j=-5;j<=5;j++){
    const h=Math.abs(j)>2?.328:.142,p=xy(u+j*.072,v+s*(.343-h/2));
    piece('arcade-detail',2,cube,0x474944,p[0],y+.091,p[1],.053,.018,h,yaw)
   }
  }
 }
 for(const [key,{kind,geo,mat,items}]of bins){
  const m=new T.InstancedMesh(geo,mats[mat],items.length);m.name='V40 / '+key;m.userData.absolute22=true;
  items.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)});
  m.receiveShadow=true;m.computeBoundingSphere();root.add(m);
  if(kind==='stakes'||kind==='arcade-detail')near.push([m,m.boundingSphere.clone(),kind==='stakes'?72:88])
 }
 S.detail40=camera=>{for(const [o,s,r]of near)o.visible=camera.position.distanceTo(s.center)<r+s.radius+(o.visible?9:0)};
 return root
}
