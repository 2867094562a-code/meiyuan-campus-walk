// Immutable per-family branch anchors from the game. No photographic material is used.
export const names45=['spring','summer','autumn','winter'];
export const protected45=(x,z)=>Math.hypot(x-119.9,z-379.7)<65||Math.hypot(x+294.138329,z-195.2308352)<65;
const gateTest='min(distance(p45,vec2(119.9,379.7)),distance(p45,vec2(-294.138329,195.2308352)))<65.';
const tint=[
 [0x75a542,0xa6bc47,0x43754e,0x88aa4d],
 [0x577f42,0x6a8b42,0x426a4d,0x5d8546],
 [0x788541,0xb77536,0x4b7146,0xb25b32],
 [0x4a6942,0x997547,0x315c4e,0x895333]
];
const grass=[[1.09,1.18,.87],[1,1,1],[1.31,.98,.74],[1.21,.92,.87]];
const mass=[[.93,.88,.96,.88],[1,1,1,1],[.98,.86,1,.85],[.87,.4,.91,.45]];
const density=[[.98,.8,.93,.82],[1,1,1,1],[.98,.91,.98,.82],[.89,.13,.94,.2]];
const blooms=[0xffc229,0xffdd4c,0xe84e40,0xff92bb,0xffcccf];
const sin=Math.sin,cos=Math.cos,PI=Math.PI;
function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
// Spring buds on the outer fork, fully extended fans in summer, seed leaves and exposed spurs in dormancy.
// Each fan is a tent of four facets. Local scale (crown radius, height, elliptical radius) is applied by the trunk matrix.
export function buildCrown45(T,model,k,season,mobile){
 const s=names45.indexOf(season);
 if(s<0)throw Error('Invalid season');
 const P=[],V=[],C=[],I=[],color=new T.Color(),base=new T.Color(tint[s][k]);
 const deciduous=k===1||k===3;
 let sprays=0,blossoms=0,twigs=0;
 function pt(x,y,z,c,f,u=-1,v=-1){
  const j=P.length/3;P.push(x,y,z);V.push(u,v);C.push(c.r*f,c.g*f,c.b*f);return j
 }
 function twig(x,y,z,dx,dy,dz,w){
  const a=Math.atan2(dz,dx),vx=sin(a)*w,vz=-cos(a)*w;
  const j=pt(x+vx,y,z+vz,color,.62);
  pt(x-vx,y,z-vz,color,.92);pt(x+dx,y+dy,z+dz,color,1.22);
  pt(x+vz,y-w*.28,z-vx,color,.73);pt(x-vz,y+w*.28,z+vx,color,.97);
  I.push(j,j+1,j+2,j+3,j+4,j+2);twigs++
 }
 function flower(x,y,z,rad,face,n){
  const nx=cos(face),nz=sin(face);
  const mid=pt(x,y,z,color.setHex(0xffbb32),1.11);
  color.setHex(blooms[n]);
  for(let i=0;i<5;i++){
   const a=i*PI*.4,dx=cos(a)*rad,h=sin(a)*rad*.28;
   const j=pt(x+nx*dx-nz*rad*.36,y+h+rad*.065,z+nz*dx+nx*rad*.36,color,1.08);
   for(const d of [-.49,.49]){
    const e=cos(a+d)*rad*.88;
    pt(x+nx*e-nz*rad*.13,y+sin(a+d)*rad*.24,z+nz*e+nx*rad*.13,color,.86+.11*cos(a))
   }
   I.push(mid,j+1,j,mid,j,j+2)
  }
  blossoms++
 }
 for(const [j,[x,y,z,rx,ry,rz,a,light]] of model.keys.entries()){
  const r=rng(91027+9631*k+j*134477);
  const keep=r(),phase=a+1.52+r()*.58,scale=mass[s][k]*(.96+.16*r());
  const value=(.58+.54*light+.22*y)*(.88+.26*r());
  const bud=s===0&&deciduous&&r()<(k===3?.93:.57);
  const amber=s===2&&deciduous;
  const stem=model.spurs?.[j];
  if(stem){
   color.setHex(0x654731);
   twig(...stem,x-stem[0],y-stem[1],z-stem[2],.019)
  }
  if(deciduous&&(s===3||bud||s===2&&keep>.6)){
   color.setHex(0x70533e);
   const b=a+.67*(r()-.5),dx=cos(b)*rx,dy=ry*(.45+r()*.56),dz=sin(b)*rz;
   twig(x,y,z,dx,dy,dz,.013);
   twig(x+.45*dx,y+.45*dy,z+.45*dz,-.54*dz+dx*.23,.65*ry,.53*dx+dz*.26,.008);
   if(!mobile)twig(x+.7*dx,y+.7*dy,z+.7*dz,.42*dz+dx*.18,.43*ry,-.46*dx+dz*.22,.006);
   if(s===3){
    // Fold the final few dry leaves around distinct tips instead of leaving entire green sprays.
    const n=keep<.37?(mobile?2:4):keep<.65?1:0;
    for(let l=0;l<n;l++){
     const t=1-r()*.41,hx=x+dx*t,hy=y+dy*t,hz=z+dz*t,b=r()*PI,ax=cos(b)*.061,az=sin(b)*.061;
     color.setHex(l%2?0xa36930:0x966438);
     const m=pt(hx,hy,hz,color,.62);
     pt(hx+ax*.48-az*.35,hy-.013,hz+az*.48+ax*.35,color,.93);
     pt(hx+ax,hy-.033,hz+az,color,.97);
     pt(hx+ax*.48+az*.35,hy-.009,hz+az*.48-ax*.35,color,1.18);
     I.push(m,m+1,m+2,m,m+2,m+3)
    }
    continue
   }
   if(bud){
    const type=k===3?3+(j%2):j%9===0?2:j%2;
    for(let l=0;l<(mobile?3:6);l++){
     const t=l===0?1:.55+.44*r(),b=phase+l*2.4;
     const ox=cos(b)*rx*.21,oy=(r()-.48)*ry*.49,oz=sin(b)*rz*.21;
     color.setHex(0x755137);
     twig(x+dx*t,y+dy*t,z+dz*t,ox,oy,oz,.005);
     flower(x+dx*t+ox,y+dy*t+oy,z+dz*t+oz,.028+.025*r(),b,type)
    }
   }
  }
  if(keep>density[s][k]||bud&&j%4===0)continue;
  // Narrow evergreens develop pale upright terminal shoots before the summer whorl fills in.
  if(k===2&&s===0&&j%(mobile?4:2)===0){
   const m=pt(x,y,z,color.setHex(0x668643),.87);
   pt(x+rx*.15,y+ry*.96,z-rz*.18,color,1.18);
   pt(x,y+ry*1.57,z,color.setHex(0xb2c978),1.06);
   pt(x-rx*.18,y+ry*.8,z+rz*.07,color,1.09);
   I.push(m,m+1,m+2,m,m+2,m+3)
  }
  const count=(mobile?1:2)+(k===2?+(s===1&&j%2===1):+(s===1||s===0&&!bud||s===2&&j%3!==0));
  for(let i=0;i<count;i++){
   const b=phase+i*2.09+(.5-r())*.61,tilt=i===1?.84+r()*.61:.16+r()*.52;
   const u0=(k===3&&s!==0?0:k)*.25+.002,v0=.002,du=.246;
   const w=scale*(1.11+.36*r())*(bud?.63:1);
   const ax=cos(b)*rx*w,az=sin(b)*rz*w;
   const bx=-sin(b)*rz*w*sin(tilt),by=ry*w*cos(tilt),bz=cos(b)*rx*w*sin(tilt);
   const cx=x+bx*(i-.8)*.29,cy=y+by*(i-.8)*.26,cz=z+bz*(i-.8)*.29;
   color.copy(base);
   if(amber)color.lerp(new T.Color(j%5===0?0x739038:j%3===0?0xa34522:0xe4a838),.24+.64*r());
   if(s===0&&i>0)color.lerp(new T.Color(0xc0df54),k===2?.13:.25);
   const f=value*(.81+.32*r()),m=pt(cx-bx-ax,cy-by,cz-bz-az,color,f*.79,u0,v0);
   pt(cx-bx+ax,cy-by,cz-bz+az,color,f*.74,u0+du,v0);
   pt(cx+bx+ax,cy+by,cz+bz+az,color,f*1.17,u0+du,v0+du);
   pt(cx+bx-ax,cy+by,cz+bz-az,color,f*1.03,u0,v0+du);
   pt(cx-sin(b)*rx*.33,cy+ry*.14,cz+cos(b)*rz*.33,color,f,u0+.122,v0+.128);
   I.push(m,m+1,m+4,m+1,m+2,m+4,m+2,m+3,m+4,m+3,m,m+4);sprays++
  }
 }
 const g=new T.BufferGeometry();
 for(const [n,p,size] of [['position',P,3],['color',C,3],['uv',V,2]])g.setAttribute(n,new T.Float32BufferAttribute(p,size));
 g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
 g.userData={season,family:model.family,sprays,blossoms,twigs,triangles:I.length/3};
 return g
}

// The trunk transforms are shared by every season. Only visible geometry is swapped.
// Keep the full silhouette in the water proxies and the asset viewer.
export function seasonal45(T,mob,scene){
 const edge=mob?30:45,blend=mob?7:10,season={value:1},lawn={value:new T.Vector3(1,1,1)};
 const slots=[],aux=[],sets=new Map(),state={season:'summer',models:[],protected:0,active:0};

 const mix=`smoothstep(${(edge-blend).toFixed(1)},${edge.toFixed(1)},length((modelViewMatrix*instanceMatrix[3]).xyz))`;
 function turf(sh){
  sh.uniforms.lawn45=lawn;
  sh.fragmentShader='uniform vec3 lawn45;\n'+sh.fragmentShader.replace('diffuseColor.rgb*=1.-.29*occ;',`diffuseColor.rgb*=1.-.29*occ;
   vec2 p45=vMzuVeg.xz;
   if(!(${gateTest}))diffuseColor.rgb*=mix(vec3(1.),lawn45,.38+.62*smoothstep(.14,.76,cov));`)
 }
 function canopy(grove){
  const m=new T.MeshLambertMaterial({vertexColors:true,map:grove,side:T.DoubleSide,alphaTest:.31});
  m.customProgramCacheKey=()=>'crown45-'+edge;
  m.onBeforeCompile=sh=>{
   sh.vertexShader='varying float edge45;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    edge45=0.;
    #ifdef USE_INSTANCING
     edge45=${mix};
     float h45=length(instanceMatrix[1].xyz);
     if(h45>4.6 && position.y<.51)transformed.y=max(position.y,1.99/h45+.2*(position.y-.19));
    #endif`);
   sh.fragmentShader='varying float edge45;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    if(edge45>=1.)discard;
    if(vMapUv.x>=0.){
     vec4 cut45=texture2D(map,vMapUv);
     diffuseColor.a*=cut45.a*(1.-smoothstep(.30,1.,edge45));
     float var45=dot(cut45.rgb,vec3(.26,.65,.09));
     diffuseColor.rgb*=clamp(.29+4.47*var45,.36,1.63);
    }`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
     vec3 up45=mat3(viewMatrix)*vec3(.08,.99,.11);
     normal=normalize(up45*.68+normal*.32);`)
  };
  return m
 }
 function cards(green,k,type){
  const prior=green.onBeforeCompile,m=green.clone(),main={value:0},paint={value:new T.Color()},drop={value:0};
  m.onBeforeRender=(r,sc,c,g,obj)=>{main.value=Number(type==='local'&&obj.name.startsWith('Campus evergreen'))};
  m.customProgramCacheKey=()=>'foliage45-'+edge+'-'+type+'-'+k;
  m.onBeforeCompile=function(sh,r){
   prior.call(this,sh,r);
   Object.assign(sh.uniforms,{main45:main,paint45:paint,drop45:drop,season45:season});
   sh.vertexShader='uniform float main45,season45;varying vec3 stamp45;\n'+sh.vertexShader.replace('#include <project_vertex>',`
    stamp45=vec3(0.);
    #ifdef USE_INSTANCING
     vec2 p45=instanceMatrix[3].xz;
     if(!(${gateTest})){
      stamp45=vec3(main45*(1.-${mix}),1.,fract(sin(dot(p45,vec2(21.57,9.78)))*1357.23));
      ${type==='hedge'?'if(season45==3.)transformed*=.89;':''}
     }
    #endif
    #include <project_vertex>`);
   sh.fragmentShader='varying vec3 stamp45;uniform vec3 paint45;uniform float drop45,season45;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    if(stamp45.y>.5){
     if(stamp45.x>=1.)discard;
     diffuseColor.a*=1.-smoothstep(.35,1.,stamp45.x);
     float green45=smoothstep(-.01,.035,diffuseColor.g-diffuseColor.r);
     float value45=dot(diffuseColor.rgb,vec3(.26,.65,.09));
     float live45=${type==='hedge'?"1.":"mix(.0,1.,green45)"};
     diffuseColor.a*=1.-live45*drop45;
     vec3 leaf45=paint45*clamp(.23+4.52*value45,.32,1.73);
     leaf45.r*=.88+.25*stamp45.z;
     diffuseColor.rgb=mix(diffuseColor.rgb,leaf45,live45*${type==='hedge'?'(season45==1.?.06:.36)':'.89'});
    }`);
  };
  aux.push({paint,drop,k,type});return m
 }
 function add(k,model,rows,instance,mat,xyz){
  // A few authored keys sit beyond the terminal rings. Span these gaps before exposing the winter skeleton.
  const spurs=model.keys.map(([x,y,z])=>{
   let nearest=Infinity,id;
   for(let i=0;i<xyz.length;i+=3){
    const d=(x-xyz[i])**2+9*(y-xyz[i+1])**2+(z-xyz[i+2])**2;
    if(d<nearest){nearest=d;id=i}
   }
   return nearest>.00002?xyz.slice(id,id+3):null
  });
  model={...model,spurs};
  const outside=rows.filter(([[x,,z]])=>!protected45(x,z));
  state.protected+=rows.length-outside.length;state.active+=outside.length;
  const geometry=buildCrown45(T,model,k,'summer',mob);
  const mesh=instance(geometry,mat,outside,'Garden22 / crown foliage '+k);
  mesh.userData.distanceLimit=edge+2;
  slots.push({model,k,mesh});state.models.push(geometry.userData)
 }
 // Lake foliage shares the original step material. Clone only the plant batches.
 const banks=[];
 function waterPlants(){
  scene.traverse(o=>{
   if(!o.isInstancedMesh||!/^Lake18 \/ (grove|lily|sedge)$/.test(o.name))return;
   const old=o.material,m=old.clone();o.material=m;
   banks.push({old,o,m,small:!o.name.endsWith('grove')})
  })
 }
 function setSeason(name){
  const s=names45.indexOf(name);
  if(s<0)return false;
  if(!sets.size)sets.set('summer',slots.map(o=>o.mesh.geometry));
  if(!sets.has(name))sets.set(name,slots.map(({model,k})=>buildCrown45(T,model,k,name,mob)));
  const gs=sets.get(name);
  for(const [j,{mesh}]of slots.entries())mesh.geometry=gs[j];
  for(const {paint,drop,type,k} of aux){
   const deciduous=k===1||k===3;
   paint.value.setHex(tint[s][k]);
   if(type==='local'&&s===0&&deciduous)paint.value.lerp(new T.Color(k===3?0xff94b9:0xffce35),.33);
   drop.value=type==='local'&&deciduous?[.08,0,.08,.61][s]:0
  }
  for(const {old,m,small}of banks){
   const factor=(small?[[1.13,1.12,.89],[1,1,1],[1.42,.96,.79],[1.14,.77,.74]]:grass)[s];
   m.color.copy(old.color).multiply(new T.Color(...factor))
  }
  season.value=s;lawn.value.fromArray(grass[s]);
  state.banks=banks.length;state.season=name;state.models=gs.map(g=>g.userData);
  return true
 }
 function dispose(){
  for(const [name,rows]of sets)if(name!=='summer')for(const g of rows)g.dispose();
  for(const {o,m,old}of banks){o.material=old;m.dispose()}
  sets.clear()
 }
 return {add,setSeason,dispose,state,cards,canopy,turf,waterPlants}
}
