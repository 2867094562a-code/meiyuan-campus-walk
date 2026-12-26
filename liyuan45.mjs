import {plazaCuts45,buildPlaza45} from './liyuanWest45.mjs';
import {courtCut45,terraces45} from './liyuanTerrace45.mjs';
export {liyuanStep45} from './liyuanTerrace45.mjs';
import {addRiver45,riverCuts45} from './river45.mjs';
import {buildLiyuanBank45} from './liyuanBank45.mjs';
// N13, sheltered upper pond. Shoreline estimated from DJI_0276 at 13s.
// Split at x=250 to leave the southeast terrace between the two arms.
const east=[[250,-31.4],[259,-31.4],[266,-29.7],[272.2,-24.8],[274.6,-18.6],[274,-11],[271,-4.7],[266,-1.1],[261,.25],[250,-.25]];
const south=[[250,-15.2],[250,-.25],[243,-1.25],[239.6,-3.8],[239.6,-15.2]];
const outline=[...east,...south.slice(2),south[0]];
const edges=r=>r.map(([x,z],i)=>{
 const [X,Z]=r[(i+1)%r.length],d=Math.hypot(X-x,Z-z),nx=(z-Z)/d,nz=(X-x)/d;
 return (u,v)=>(u-x)*nx+(v-z)*nz;
});
const pieces=[edges(east),edges(south)];
export function liyuanWet45(x,z,margin=0){
 if(x<239.6-margin||x>274.6+margin||z< -31.4-margin||z>.25+margin)return false;
 return pieces.some(part=>part.every(f=>f(x,z)>=-margin));
}

import {pool25} from './pool25.mjs';
import {lakeGeo} from './modules/atmosphere/geo.js';

// Subtract the two convex arms before material grouping. Carry all vertex
// attributes through each edge so the ground finish and the TIN stay aligned.
function outside(poly,edges){
 if(edges.some(f=>poly.every(p=>f(p[0],p[2])<=0)))return [poly];
 const fragments=[];
 for(const f of edges){
  const out=[],inside=[];
  let a=poly.at(-1),d=f(a[0],a[2]);
  for(const b of poly){
   const t=f(b[0],b[2]);
   if(d*t<0){
    const q=a.map((v,i)=>v+(b[i]-v)*d/(d-t));
    inside.push(q);out.push(q);
   }
   if(t>=0)inside.push(b);
   if(t<=0)out.push(b);
   a=b;d=t;
  }
  if(out.length>=3)fragments.push(out);
  if(inside.length<3)break;
  poly=inside;
 }
 return fragments;
}
const waterCuts=[east,south,courtCut45,...plazaCuts45,...riverCuts45].map(pts=>{
 const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
 return {minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs),clip:edges(pts)};
});
function excavate(T,geo){
 const attrs=Object.entries(geo.attributes);
 if(geo.index||attrs[0][0]!=='position')throw Error('N13 pond requires the pre-material terrain');
 const P=geo.attributes.position.array,tail=[],ranges=[];
 let start=0,n=0;
 const read=i=>attrs.flatMap(([,a])=>Array.from(a.array.subarray(i*a.itemSize,(i+1)*a.itemSize)));
 for(let i=0;i<P.length;i+=9){
  const x=Math.min(P[i],P[i+3],P[i+6]),X=Math.max(P[i],P[i+3],P[i+6]);
  if(X<118||x>274.6)continue;
  const z=Math.min(P[i+2],P[i+5],P[i+8]),Z=Math.max(P[i+2],P[i+5],P[i+8]);
  if(Z< -78||z>95.23)continue;
  const j=i/3,tri=[read(j),read(j+1),read(j+2)];
  let parts=[tri];
  for(const c of waterCuts)if(X>c.minX&&x<c.maxX&&Z>c.minZ&&z<c.maxZ)parts=parts.flatMap(poly=>outside(poly,c.clip));
  if(parts.length===1&&parts[0]===tri)continue;
  ranges.push([start,j]);n+=j-start;start=j+3;
  for(const p of parts)for(let k=2;k<p.length;k++)tail.push(p[0],p[k-1],p[k]);
 }
 if(!ranges.length)return 0;
 ranges.push([start,P.length/3]);n+=P.length/3-start;
 let d=0;
 for(const [key,src]of attrs){
  const m=src.itemSize,v=new src.array.constructor((n+tail.length)*m);let k=0;
  for(const [a,b]of ranges){v.set(src.array.subarray(a*m,b*m),k);k+=(b-a)*m}
  for(const p of tail)for(let i=0;i<m;i++)v[k++]=p[d+i];
  geo.setAttribute(key,new T.BufferAttribute(v,m,src.normalized));d+=m;
 }
 geo.computeBoundingBox();geo.computeBoundingSphere();
 return ranges.length-1;
}
export function liyuanPond45(T,scene,S){
 const H=S.grade22;
 if(!H?.layers?.length||!S.layout.some(h=>h.id==='N13'))return;
 if(scene.userData.liyuanPond45)return;
 const cuts=H.layers.map(o=>excavate(T,o.geometry));
 const root=new T.Group();root.name='N13 / 荔园东南水塘';scene.add(root);
 // Keep a level, independently collidable basin at the higher terrace.
 // Reuse the campus water material and the shared one-at-a-time mirror.
 terraces45(T,root,H);
 buildPlaza45(T,root,H);
 const Y=2.03;
 pool25(T,scene,root,S,257.1,-15.575,35,31.65);
 const part=scene.userData.axis25.parts.at(-1),water=part.mesh;
 water.geometry.dispose();water.geometry=lakeGeo(T,{o:outline});
 water.position.set(0,Y,0);water.rotation.set(0,0,0);
 water.name='N13 / 东南水塘 pond';part.y=Y;part.box.setFromObject(water).expandByScalar(.025);
 const vertices=[],colours=[],shade=new T.Color(),rockData=[];
 const face=(a,b,c,d,color)=>{
  shade.setHex(color);
  for(const p of d?[a,b,c,a,c,d]:[a,b,c]){vertices.push(...p);colours.push(shade.r,shade.g,shade.b)}
 };
 let seed=13276;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const [k,[x,z]]of outline.entries()){
  const [u,v]=outline[(k+1)%outline.length],len=Math.hypot(u-x,v-z);
  const nx=(z-v)/len,nz=(u-x)/len,n=Math.ceil(len/.68);
  const pt=(i,o=0)=>[x+(u-x)*i/n+nx*o,z+(v-z)*i/n+nz*o];
  const at=(i,o,h)=>{const [a,b]=pt(i,o);return [a,h??H.at(a,b)+.066,b]};
  for(let j=0;j<n;j++){
   const a=at(j,0),b=at(j+1,0);
   face(a,b,at(j+1,0,Y-.15),at(j,0,Y-.15),0x7d786d);
   face(at(j,-.22),at(j+1,-.22),b,a,0x9e9889);
   // Sloping granite revetment below the walk, steeper at the landing.
   const landing=k>=12,apron=landing?.84:1.19;
   const bank=(i,t,o=0)=>at(i,apron*t+o,Y-.14+(at(i,0)[1]-Y+.14)*(1-t));
   // Close the 29 mm strip between the paving and the first course.
   // Its ends coincide with the matching top fan at the inside corner.
   if(landing)face(a,b,bank(j+1,0,.029),bank(j,0,.029),0x9e9889);
   const tones=[0x938670,0x867d72,0x7b7565,0x9a8c7a,0x89836d];
   // Keep a band of masonry below the landing lip. Scatter cobbles
   // in groups along the sloping foot, leaving some courses exposed.
   const courses=landing?4:3;
   for(let l=0;l<courses;l++){
    const top=l/courses,foot=(l+1)/courses;
    const setback=landing?.019:.074,lip=landing?.029:0;
    const color=landing?[0xded3bc,0xc1bba8,0xa9aa8d,0x858266][l]:tones[(j+2*l)%5];
    face(bank(j,top,lip),bank(j+1,top,lip),bank(j+1,foot,lip-setback),bank(j,foot,lip-setback),color);
    face(bank(j,foot,lip-setback),bank(j+1,foot,lip-setback),bank(j+1,foot,lip),bank(j,foot,lip),0x625d55);
    if(landing){
     const x0=j+(l%2?.49:.014);
     face(bank(x0,top,lip+.002),bank(x0+.026,top,lip+.002),bank(x0+.026,foot,lip-setback+.002),bank(x0,foot,lip-setback+.002),0x514d46)
    }
   }
   for(const i of [.06,.32,.55,.83,1.12]){
    const t=i+.246*rnd()-.108,r=(.297+.37*rnd())*(landing?.76:1)*(i<.1?.75:1);
    const at=j+.14+.56*rnd(),angle=rnd()*6.28;
    if(landing&&(i===.32||i===.55&&j%6>2))continue;
    const base=i===.06?.015:Math.min(.99,Math.max(.02,t));
    const [px,h,pz]=landing?bank(at,base):bank(at,t);
    rockData.push([px,Math.max(Y-.11,h-.09*r),pz,landing&&i>.5?r*1.48:r,angle]);
   }
  }
 }
 // At the L-shaped stair corner the two inward normals diverge.
 // Continue the four courses around a chamfer, including the exposed lips.
 const [cx,cz]=outline[13],cap=H.at(cx,cz)+.066;
 const corner=(t,s,a)=>[cx+s*Math.sin(a),cap+(Y-.14-cap)*t,cz+s*Math.cos(a)];
 for(let m=0;m<3;m++){
  const a=m*Math.PI/6,b=(m+1)*Math.PI/6;
  face([cx,cap,cz],corner(0,.029,a),corner(0,.029,b),null,0x9e9889);
  for(let k=0;k<4;k++){
   const l=k/4,r=(k+1)/4,top=.84*l+.029,bottom=.84*r+.01;
   face(corner(l,top,a),corner(l,top,b),corner(r,bottom,b),corner(r,bottom,a),[0xded3bc,0xc1bba8,0xa9aa8d,0x858266][k]);
   face(corner(r,bottom,a),corner(r,bottom,b),corner(r,bottom+.019,b),corner(r,bottom+.019,a),0x625d55)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colours,3));g.computeVertexNormals();
 const wall=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 wall.name='N13 / 块石驳岸';wall.userData.absolute22=true;root.add(wall);
 // Water-worn stone, referenced to 荔园食堂及附近 2. Use a single
 // instance batch. Positions deform continuously across the UV seam.
 const pebble=new T.IcosahedronGeometry(1,1),p=pebble.attributes.position;
 const v=new T.Vector3(),normals=[],tones=[];
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i);
  const {x,y,z}=v;
  const swell=1+.061*Math.sin(x*5+y*3-z*.4)+.043*Math.cos(z*4-y*4+x);
  p.setXYZ(i,x*swell,y*swell*(.95-.085*y*y),z*swell);
  const light=.74+.205*y+.046*Math.sin(4.75*x-1.4*z);
  tones.push(light,light*(1.015-.03*y),light*(.962+.04*y));
  normals.push(x,y*1.16,z)
 }
 pebble.computeVertexNormals();
 const nrm=pebble.attributes.normal;
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(nrm,i).multiplyScalar(.24);
  v.x+=normals[3*i];v.y+=normals[3*i+1];v.z+=normals[3*i+2];v.normalize();
  nrm.setXYZ(i,v.x,v.y,v.z)
 }
 pebble.setAttribute('color',new T.Float32BufferAttribute(tones,3));
 // A small repeating granite grain texture avoids a separate image file.
 const pixels=new Uint8Array(128*128*4);
 for(let j=0;j<128;j++)for(let i=0;i<128;i++){
  const a=i*Math.PI/64,b=j*Math.PI/64;
  const m=204+18*Math.cos(4*a+Math.sin(7*b))+11*Math.sin(8*a+5*b)+9*Math.sin(17*a-12*b)+67*(rnd()-.5);
  const l=Math.max(67,Math.min(255,m*(rnd()<.046?.60:1)));
  pixels.set([l,l,l,255],(j*128+i)*4)
 }
 const grain=new T.DataTexture(pixels,128,128,T.RGBAFormat);
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(3,2);
 grain.generateMipmaps=true;grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.needsUpdate=true;
 const uv=[];
 for(let k=0;k<vertices.length;k+=3)uv.push((vertices[k]+vertices[k+2])*.34,vertices[k+1]*.54);
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));wall.material.map=grain;
 const rocks=new T.InstancedMesh(pebble,new T.MeshLambertMaterial({vertexColors:true,map:grain}),rockData.length);
 const temp=new T.Object3D();
 rockData.forEach(([x,y,z,r,a],i)=>{
  temp.position.set(x,y,z);temp.scale.set(r,(.49+.25*rnd())*r,(1.13+.24*rnd())*r);temp.rotation.set(rnd()*.66-.33,a,rnd()*.42-.21);temp.updateMatrix();
  rocks.setMatrixAt(i,temp.matrix);
  const tint=[0xcbba9e,0xb3ae9d,0xaba495,0xc2bdad,0xd4cab7,0xb19c87,0x9f9e93][Math.floor(rnd()*7)];
  rocks.setColorAt(i,shade.setHex(tint).multiplyScalar(.55+.57*Math.min(1,Math.max(0,(y-Y)/.75))));
 });
 rocks.name='N13 / 水际散石';rocks.userData.absolute22=true;rocks.computeBoundingSphere();root.add(rocks);
 addRiver45(T,scene,root,H,S,rocks);
 scene.userData.liyuanPond45={cuts,outline,level:Y,stones:rockData.length,bank:buildLiyuanBank45(T,root,H,Y,outline)};
}
