import {trackZone36,arc,arcs,face,half,polar,west,east,innerLoop,drop,path} from './trackPlan45.mjs';
import {inside45} from './trackInside45.mjs';
import {parking45} from './parking45.mjs';
export {trackZone36};
// South concourse. Geometry is derived from the field frame, never from image pixels.
export function addCoveredTrack36(T,scene,S){
 const shape=trackZone36(S);if(!shape)return;
 const {base,pillars,ground,ramp}=shape,field=S.field23,y=-drop;
 const g=new T.Group(),inside=new T.Group(),open=new T.Group();
 g.name='南弧 / 五道风雨跑道';g.userData.datum=base;
 g.position.set(field.center[0],base,field.center[1]);g.rotation.y=field.rotation;scene.add(g);
 inside.name='南弧 / 下层直道与停车坪';open.name='南弧 / 停车场侧单坡与采光井';g.add(inside,open);
 scene.userData.track36={g,inside,open,shape};
 const W=0xedece4,steel=0x647075,gray=0xaaaaa0;
 const foliage=new T.IcosahedronGeometry(1,0),box=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,9);
 const mat=(c,r=.8,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const neutral=mat(0xffffff,.86),brushed=mat(0xffffff,.47,.36);
 const batches=new Map(),o=new T.Object3D(),up=new T.Vector3(0,1,0);
 function put(parent,geo,material,col,x,h,z,w,b,d,axis=null){
  const key=parent.id+'/'+geo.id+'/'+material.id;
  if(!batches.has(key))batches.set(key,{parent,geo,material,list:[]});
  o.position.set(x,h,z);o.scale.set(w,b,d);o.quaternion.identity();
  if(axis)o.quaternion.setFromUnitVectors(up,axis);o.updateMatrix();
  batches.get(key).list.push([o.matrix.clone(),new T.Color(col)])
 }
 const rect=(...a)=>put(inside,box,neutral,...a),beam=(...a)=>put(open,box,neutral,...a);
 const pt=([x,z],h)=>[x,h,z],lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 function rod(a,b,r=.028,col=steel){
  const v=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)),len=v.length();
  put(open,tube,brushed,col,...lerp(a,b,.5),r,len,r,v.normalize())
 }
 function mesh(parent,geo,m,name){
  const obj=new T.Mesh(geo,m);obj.name=name;obj.receiveShadow=true;parent.add(obj);return obj
 }
 const surfaces=new Map();
 function tri(label,color,a,b,c,uv){
  if(!surfaces.has(label))surfaces.set(label,{p:[],c:[],uv:[]});
  const rec=surfaces.get(label),col=new T.Color(color);
  rec.p.push(...a,...b,...c);for(let k=0;k<3;k++)rec.c.push(col.r,col.g,col.b);
  if(uv)rec.uv.push(...uv)
 }
 function quad(k,c,a,b,d,e,q){
  tri(k,c,a,b,d,q&&[q[0],0,q[1],0,q[1],1]);tri(k,c,a,d,e,q&&[q[0],0,q[1],1,q[0],1])
 }
 const loop=innerLoop.map(([x,z])=>new T.Vector2(x,-z));
 for(const ids of T.ShapeUtils.triangulateShape(loop,[])){
  const [a,b,c]=ids.map(i=>innerLoop[i]);
  tri('五道',0xffffff,pt(a,y),pt(b,y),pt(c,y));
  tri('板底',0xf1f1ed,pt(c,-.34),pt(b,-.34),pt(a,-.34))
 }
 for(const s of [-1,1]){
  rect(W,s*49.13,y+2.17,60.25,.26,4.34,9.5);
  rect(W,s*42.775,y+2.17,65.13,12.45,4.34,.26);
  for(const [l,h]of [[65,74.44],[77.46,82.22]]){
   rect(W,s*36.68,y+2.17,(l+h)/2,.26,4.34,h-l);
   rect(0x9ca29d,s*36.538,y+.084,(l+h)/2,.033,.168,h-l)
  }
  rect(0x9a4339,s*36.451,y+1.975,73.99,.096,3.95,.104);
  rect(0xdddcd6,s*36.513,y+1.736,71.89,.105,.872,.617);
  for(let i=0;i<9;i++)rect(0x7e8789,s*36.452,y+1.42+i*.077,71.89,.024,.027,.482);
  beam(0xcacac1,s*37.275,y-.101,75.95,1.45,.202,3.02);
  for(let i=0;i<28;i++){
   const h=y+(i+1)*drop/28,u=s*(38+(i+.5)*.35);
   beam(i%2?0xb5b2a9:0xbdbab0,u,h-.121,75.95,.35,.242,3.02);
   beam(0x827f76,u-s*.128,h+.003,75.95,.038,.006,3.016)
  }
  for(const z of [74.44,77.46]){
   beam(W,s*42.175,-2.22,z,11.25,4.95,.163);
   for(let j=0;j<=10;j++){
    const t=j/10,x=s*(36.55+t*11.25),v=z+(z<75?.173:-.173);
    rod([x,.14,z],[x,1.113,z]);
    const h=y+t*drop,u=s*(38+t*9.68);
    rod([u,h,v],[u,h+.96,v],.022)
   }
   for(const h of [.64,1.113])rod([36.55*s,h,z],[47.8*s,h,z],.032);
   const v=z+(z<75?.173:-.173);
   rod([38*s,y+.96,v],[47.68*s,.96,v],.038)
  }
  for(const x of [36.55*s,47.8*s]){
   for(let j=0;j<=16;j++)rod([x,0,74.44+3.02*j/16],[x,1.114,74.44+3.02*j/16],j%4?.013:.028);
   for(const h of [.09,1.113])rod([x,h,74.44],[x,h,77.46],.031)
  }
 }
 // Both leaf walls retain the cut. Their feet, the asphalt and the walking function
 // share the exact two triangles at each section, including the change of direction.
 for(const [a,b,c]of shape.faces)tri('坡面',0x7f7c74,a,c,b);
 for(let j=0;j<2;j++){
  const sections=path.map((pair,i)=>{
   const q=pair[j],a=pair[0],b=pair[1],w=Math.hypot(a[0]-b[0],a[1]-b[1]);
   const h=ground(q)+[.31,.58,.81,.86,.94,.72][i],edge=q.map((n,k)=>n+(b[k]-a[k])*(j?1:-1)*.225/w);
   return [pt(q,ramp[i][j][1]-.08),pt(q,h),pt(edge,h),pt(edge,ramp[i][j][1]-.1)]
  });
  sections.forEach((row,i)=>{
   if(!i||i===sections.length-1)quad('边墙',W,...row);
   if(!i)return;
   const prev=sections[i-1];
   for(let k=0;k<3;k++)quad('边墙',k===1?0xd2d1c8:W,prev[k],row[k],row[k+1],prev[k+1]);
  })
 }
 const [l,r]=ramp[0];
 // V4 32 s. Section covers, cross ties and outer rails sit on the actual
 // sloped triangles. Keep the throat clear of both the footpath and painted lines.
 const grate=(t,d,h)=>{
  const [x,,z]=lerp(l,r,t),a=x-.116*d,b=z+.993*d;
  const pt=shape.world(a,b),off=ground([a,b]);
  return [a,(shape.level(pt,y-off)??(y-off))+off+h,b]
 };
 const strip=(a,b,c,d,h,col)=>quad('边墙',col,grate(a,c,h),grate(b,c,h),grate(b,d,h),grate(a,d,h));
 for(let j=0;j<10;j++){
  const a=.004+j*.0992,b=a+.09885;
  strip(a,b,.038,.388,.0027,0x242427);
  for(const d of [.038,.206,.371])strip(a,b,d,d+.017,.006,0x595957);
  for(let i=0;i<16;i++){
   const x=a+i*(b-a)/16;
   strip(x,x+.00236,.046,.38,.0087,i===0?0x434343:0x696862)
  }
 }
 // Open gallery and planted banks. A continuous fascia runs above the single street throat.
 for(let i=0;i<arc.length-1;i++){
  const a=arc[i],b=arc[i+1],gap=(a+b)/2>west&&(a+b)/2<east;
  const ring=(k,color,r0,h0,r1,h1,uv)=>quad(k,color,pt(polar(a,r0),h0),pt(polar(b,r0),h0),pt(polar(b,r1),h1),pt(polar(a,r1),h1),uv);
  ring('边墙',0xbf9483,50.69,.014,53.98,.014);
  ring('边墙',0xb7b5a9,53.88,-.345,54.16,-.345);
  ring('边墙',W,53.94,.016,53.94,1.267);
  ring('边墙',0xd7d7cd,53.94,1.267,54.18,1.267);
  ring('弧带',0xffffff,54.17,-.344,54.17,1.267,[i/(arc.length-1),(i+1)/(arc.length-1)]);
  if(gap)continue;
  ring('边墙',0x787e78,54.0,y-.09,54.0,y+.77);
  ring('边墙',0xb8b6aa,54.0,y+.77,54.33,y+.77);
  const qa=polar(a,61),qb=polar(b,61);
  quad('边墙',0x6a8248,pt(polar(a,54.32),y+.75),pt(polar(b,54.32),y+.75),pt(qb,ground(qb)),pt(qa,ground(qa)));
  ring('边墙',i%3?0x60833b:0x68853f,54.31,y+.76,54.5,y+1.38);
  ring('边墙',i%3?0x788f48:0x7b954b,54.5,y+1.38,55.3,y+1.4);
  const m=(a+b)/2;
  for(let n=0;n<3;n++){
   const q=polar(a+(b-a)*(.16+n*.33),60.84);
   if(m<west-.032||m>east+.032)put(open,foliage,neutral,(i+n)%3?0x6f8939:0x778d45,q[0],ground(q)+.158,q[1],.53,.41+.081*Math.sin(9*i+n),.49);
   if(m<west-.036||m>east+.036)for(let j=0;j<3;j++){
    const p=polar(a+(b-a)*(.16+n*.33),54.79+.46*j);
    put(open,foliage,neutral,[0x51712e,0x648034,0x719438,0x68823d][(i+2*j+n)%4],p[0],y+1.18+.06*j+.055*Math.cos(i*7+n*12+j),p[1],.47,.37,.43)
   }
  }
 }
 for(const a of [arc[0],arc.at(-1)]){
  const back=polar(a,61);
  quad('边墙',0x89975d,pt(polar(a,54),y-.03),pt(polar(a,54),0),pt(back,ground(back)),pt(back,y-.03));
  quad('边墙',W,pt(polar(a,53.94),0),pt(polar(a,54.17),-.34),pt(polar(a,54.17),1.267),pt(polar(a,53.94),1.267))
 }
 inside45(T,inside,shape);
 parking45(T,open,shape);
 for(const [k,{p,c,uv}]of surfaces){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
  if(uv.length)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();
  const m=mat(0xffffff);m.side=T.DoubleSide;m.vertexColors=true;
  const obj=mesh(['五道','板底'].includes(k)?inside:open,geo,m,'南弧 / '+k);
  if(k==='板底'){m.emissive.setRGB(.116,.112,.103);m.roughness=.94}
  if(k==='坡面'){
   m.roughness=.83;
   m.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 road45;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroad45=position.xz;');
    s.fragmentShader='varying vec2 road45;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float n45=fract(sin(dot(floor(road45*115.),vec2(22.21,77.39)))*6471.);
     diffuseColor.rgb*=1.+.22*(n45-.5)*(1.-smoothstep(.01,.055,fwidth(road45.x)))+.022*sin(road45.y*4.5+road45.x);
    `)
   }
  }
  if(k==='弧带'&&typeof document!=='undefined'){m.map=banner(T);m.emissiveMap=m.map;m.emissive.setRGB(.13,.13,.13)}
  if(k==='边墙')m.emissive.setRGB(.028,.029,.028);
  if(k==='五道'&&typeof document!=='undefined'){
   obj.userData.trackFloor36=true;
   court(T,geo,m,pillars)
  }
 }
 for(const {parent,geo,material,list} of batches.values()){
  const m=new T.InstancedMesh(geo,material,list.length);
  list.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});
  m.receiveShadow=true;m.name='南弧 / 护栏和结构';m.computeBoundingSphere();parent.add(m)
 }
 g.traverse(o=>{if(o.isMesh)o.userData.absolute22=true});
 return g
}
function banner(T){
 const canvas=document.createElement('canvas');canvas.width=4096;canvas.height=112;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#f5f4eb';ctx.fillRect(0,0,4096,112);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 80px KaiTi,Microsoft YaHei,serif';
 ctx.fillStyle='#ac3836';
 const motto='文明其精神野蛮其体魄';
 for(let i=0;i<motto.length;i++)ctx.fillText(motto[i],1350+141*i+(i>4?110:0),58);
 for(let i=0;i<16;i++){
  const x=i<8?82+i*159:2941+(i-8)*151;
  ctx.save();ctx.translate(x,58);ctx.strokeStyle=ctx.fillStyle=['#567886','#4e8070','#74667f','#876051'][i%4];
  ctx.lineWidth=5;ctx.lineJoin='round';ctx.lineCap='round';
  function stroke(...v){
   ctx.beginPath();ctx.moveTo(v[0],v[1]);for(let j=2;j<v.length;j+=2)ctx.lineTo(v[j],v[j+1]);ctx.stroke()
  }
  function circle(x,y,r,fill=false){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);fill?ctx.fill():ctx.stroke()}
  circle(12,-30,7,true);ctx.lineWidth=9;stroke(5,-19,-10,5);ctx.lineWidth=6;
  stroke(-3,-12,-22,-16,-32,-5);stroke(5,-17,14,-3,29,-8-i%4*5);
  if(i%3===0){
   stroke(-9,5,7,7,11,24);stroke(-9,5,-18,18,0,20);ctx.lineWidth=3;
   circle(-25,22,16);circle(26,22,16);stroke(-25,22,-3,21,15,1,26,22);stroke(-25,22,-13,5,15,1)
  }else{
   stroke(-11,5,11,i%2?7:18,22,35);stroke(-10,5,-24,22,-39,17);
   if(i%3===1)circle(32,-29,7)
  }
  ctx.restore()
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
function court(T,geo,m,pillars){
 // Contact falloff for this floor only. The old east-side V36 AO is obsolete.
 const ao=new Uint8Array(512*256*4),pos=geo.attributes.position,uv=[];
 for(let j=0;j<256;j++)for(let i=0;i<512;i++){
  const x=(i+.5)/5.12-50,z=54+(j+.5)*.168;
  const wall=Math.min(49-Math.abs(x),z-55.5,z>=65?36.55-Math.abs(x):65-z+(Math.abs(x)<36.55?8:0));
  let occ=.41*Math.exp(-Math.max(0,wall)*1.52);
  for(const [u,v]of pillars){
   if(Math.abs(x-u)+Math.abs(z-v)>3.4)continue;
   const d=Math.hypot(Math.max(0,Math.abs(x-u)-.36),Math.max(0,Math.abs(z-v)-.36));
   occ=Math.max(occ,.53*Math.exp(-d*2.85))
  }
  const k=4*(i+512*j);ao[k]=ao[k+1]=ao[k+2]=255*(1-occ);ao[k+3]=255
 }
 for(let i=0;i<pos.count;i++)uv.push((pos.getX(i)+50)/100,(pos.getZ(i)-54)/43.008);
 geo.setAttribute('uv1',new T.Float32BufferAttribute(uv,2));
 m.aoMap=new T.DataTexture(ao,512,256);m.aoMap.channel=1;m.aoMap.magFilter=T.LinearFilter;m.aoMap.minFilter=T.LinearFilter;m.aoMap.needsUpdate=true;
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,1024,256);
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 188px Arial';
 for(let i=0;i<5;i++)ctx.fillText(String(5-i),(i+.5)*1024/5,131,130);
 const numbers=new T.CanvasTexture(canvas);numbers.anisotropy=4;
 m.onBeforeCompile=sh=>{
  sh.uniforms.numbers45={value:numbers};
  sh.vertexShader='varying vec2 court45;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncourt45=position.xz;');
  sh.fragmentShader='uniform sampler2D numbers45; varying vec2 court45;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float x45=court45.x,z45=court45.y;
   float aa45=clamp(fwidth(z45)*.73,.003,.08);
   float k45=(z45-57.81)/1.184;
   float lanes45=(1.-smoothstep(2.526-aa45,2.526+aa45,abs(k45-2.5)))*(1.-smoothstep(39.9,39.9+aa45,abs(x45)));
   float edge45=abs(k45-floor(k45+.5))*1.184;
   float cross45=min(abs(x45-30.),abs(x45+39.));
   // V3 10.3 s: a broad ivory separation line and faint inset yellow
   // rectangles. Avoid stencils and keep the ramp sightline open.
   vec2 apronCell45=abs(mod(court45-vec2(0.,65.),8.5)-4.25);
   vec2 outside45=apronCell45-vec2(3.76,2.94);
   vec2 inset45=outside45+vec2(.42,.41);
   float mark45=min(abs(max(outside45.x,outside45.y)),abs(max(inset45.x,inset45.y)));
   float zone45=smoothstep(65.,65.55,z45)*(1.-smoothstep(89.8,90.25,z45))*(1.-smoothstep(52.1,52.4,length(court45-vec2(0.,42.195))));
   float paint45=(1.-smoothstep(.022,.022+aa45,mark45))*zone45;
   float band45=1.-smoothstep(.095,.095+aa45,abs(z45-64.085));
   float wear45=.56+.13*sin(1.6*x45+.51*z45)*sin(6.3*z45);
   vec3 apron45=mix(vec3(.388,.373,.312),vec3(.947,.624,.158),paint45*wear45);
   apron45=mix(apron45,vec3(.806,.763,.553),band45*.9);
   vec3 red45=vec3(.408,.102,.076);
   float stripe45=1.-smoothstep(.022,.022+aa45,min(edge45,cross45));
   float digits45=texture2D(numbers45,clamp(vec2(k45*.2,.5-(x45-31.03)/1.62),0.,1.)).r;
   red45=mix(red45,vec3(.886,.867,.776),max(stripe45,digits45));
   float dust45=fract(sin(dot(floor(court45*150.),vec2(15.651,39.61)))*28962.);
   float light45=smoothstep(32.,53.,length(court45-vec2(0.,42.195)));
   diffuseColor.rgb*=mix(apron45,red45,lanes45)*(.94+.23*light45+.17*(dust45-.5)*(1.-smoothstep(.01,.08,aa45))+.017*sin(z45*4.53+cos(1.18*x45)));
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(.415,.86,lanes45);
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   vec2 cells45=mod(court45-vec2(.12,60.3)+4.25,8.5)-4.25;
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.985,.907)*(.094+.164*exp(-dot(cells45,cells45)/10.));
  `)
 }
}
