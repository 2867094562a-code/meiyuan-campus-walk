// DJI 0277 • 12.996 / 20.988 s. Game subdivision of a pale promenade and darker bands.
// Physical strip dimensions and surface pattern remain artistic estimates.
export function axisPaving(T,root,S){
 const terrain=S.grade22;if(!terrain?.facets25)return;
 const xyz=[],colors=[],uv=[],rows=[],offset=.0036,drop=.024;
 function build(i,side,kind,x,z,w,l,tint){
  const rect=[x-w/2,z-l/2,x+w/2,z+l/2].map(Math.fround),facets=terrain.facets25(...rect);
  const c0=new T.Color(tint).multiplyScalar(.96+.076*(Math.sin(i*13.782+side)*.5+.5));
  let color=c0,area=0;
  const start=xyz.length/3;
  function vertex(v,h){xyz.push(v[0],v[1]+h,v[2]);colors.push(color.r,color.g,color.b);uv.push((v[0]-rect[0])/w,(v[2]-rect[1])/l)}
  for(const f of facets)for(let k=1;k<f.length-1;k++){
   const a=f[0],b=f[k],c=f[k+1],q=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);
   if(q<=1e-10)continue;
   area+=q*.5;vertex(a,offset);vertex(c,offset);vertex(b,offset)
  }
  const top=xyz.length/3;
  color=c0.clone().multiplyScalar(.63);
  for(const f of facets){
   for(let k=1;k<f.length-1;k++){
    const a=f[0],b=f[k],c=f[k+1],q=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);
    if(q<=1e-10)continue;vertex(a,-drop);vertex(b,-drop);vertex(c,-drop)
   }
   for(let k=0;k<f.length;k++){
    const a=f[k],b=f[(k+1)%f.length];
    if(!((a[0]===b[0]&&(a[0]===rect[0]||a[0]===rect[2]))||(a[2]===b[2]&&(a[2]===rect[1]||a[2]===rect[3]))))continue;
    vertex(a,-drop);vertex(a,offset);vertex(b,offset);vertex(a,-drop);vertex(b,offset);vertex(b,-drop)
   }
  }
  const target=(rect[2]-rect[0])*(rect[3]-rect[1]);
  if(Math.abs(target-area)>.0001)throw Error('中轴镶边未闭合 '+i);
  rows.push({kind,i,side,x,z,w,l,start,top,end:xyz.length/3,facets:facets.length,area,rect});
 }
 for(const side of [-1,1])for(let i=0;i<41;i++){
  const z=274.2+i*1.93;
  build(i,side,'pale',119.9+side*6.35,z,3.23,1.913,i%5===0?0x997169:i%2?0xbab7b1:0xc2bfb6);
  build(i,side,'edge',119.9+side*8.13,z,.28,1.916,0x97716b)
 }
 const mesh=new T.BufferGeometry();mesh.setAttribute('position',new T.Float32BufferAttribute(xyz,3));mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3));mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 mesh.setAttribute('nominalY',new T.Float32BufferAttribute(new Float32Array(xyz.length/3).fill(offset),1));
 mesh.computeVertexNormals();mesh.computeBoundingBox();mesh.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,metalness:0});m.name='campus:stone-axis25';
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 pAxis25;varying vec2 uAxis25;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npAxis25=position.xz;uAxis25=uv;');
  sh.fragmentShader='varying vec2 pAxis25;varying vec2 uAxis25;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 gAxis=abs(fract(pAxis25*vec2(1.646,2.078)+vec2(.097,.368))-.5);
   vec2 fw=max(fwidth(pAxis25),vec2(.0003));
   float groove=max(1.-smoothstep(.0017,.0017+fw.x*1.35,gAxis.x),1.-smoothstep(.002,.002+fw.y*1.7,gAxis.y));
   vec2 partAxis=floor(pAxis25*vec2(1.646,2.078)+vec2(.597,.868));
   float block=fract(sin(dot(partAxis,vec2(18.39,42.177)))*311.38);
   vec2 sepAxis=abs(uAxis25*2.-1.);
   float edgeAxis=smoothstep(.966,1.,max(sepAxis.x,sepAxis.y));
   vec3 hashAxis=fract(floor(pAxis25.xyx*173.)*vec3(.1031,.1021,.1173));
   hashAxis+=dot(hashAxis,hashAxis.yzx+33.33);
   float variation=(fract((hashAxis.x+hashAxis.y)*hashAxis.z)-.5)*(1.-smoothstep(.003,.083,length(fw)));
   diffuseColor.rgb*=1.+(block-.5)*.105-groove*.21*clamp(.011/length(fw),.07,1.)-.067*edgeAxis+.085*variation;
  `)
 };
 m.customProgramCacheKey=()=>'inlaid-quartz25';
 const node=new T.Mesh(mesh,m);node.name='Central paving / TIN inlays 25';node.userData.absolute22=true;node.userData.stones25={rows,offset,drop};root.add(node);
 return node;
}
