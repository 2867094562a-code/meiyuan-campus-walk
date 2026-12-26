import {addScroll45} from './scroll45.mjs';
import {addClockCourt45} from './clockCourt45.mjs';
import {streetRun45} from './endLandings45.mjs';
import {buildSongWalk45} from './songWalk45.mjs';
import {shaftClearance45} from './shaft-clear.mjs';
import {clearance44}from './fitted44.mjs';
import {installEdge44}from './perimeter44.mjs';
import {buildFront40} from './public40.mjs';
import {verge39} from './verge39.mjs';
import {addCoveredTrack36} from './cover36.mjs';
import {warm36} from './liner36.mjs';
import {outdoor24} from './sport24.mjs';
import {fieldFurniture} from './field23.mjs';
import {buildStands45} from './stands45.mjs';
import {addGuiyuanApron45} from './guiyuan45.mjs';
import {buildCourtyards45} from './terraces45.mjs';
import {buildResidenceMarks45} from './residence45.mjs';
import {buildYard45} from './yard45.mjs';
import {buildHallCourt45} from './hallCourt45.mjs';
import {buildTaihe45} from './taihe45.mjs';
import {buildRacket45} from './racket45.mjs';
import {addLibrary45} from './library45.mjs';
import {addCourt22} from './atrium22.mjs';
import {addStone22} from './park22.mjs';
import {addTerrainSteps} from './landings22.mjs';
import {placeSurface,campusDatum} from './grade22.mjs';
import {applyAO} from './visibility.mjs';
import {trackShell,updateShell} from './shell.mjs';
import {detailLevels} from './detail-level.js';
import {campusVisibility} from './lighting.js';
import {addOutdoorLights} from './outdoor-light.js';
import {applyFacadeGlass,applyInteriorGlass,sourceForWindowLiner} from './v9/glass/policy.mjs';
import {addInteriorWallDepth} from './v8/groups/exterior-liner.mjs';
import {exteriorSteps45} from './sport-steps45.mjs';
import {applyFacadeLevels,indoorHeight45} from './v8/groups/floor-engine.mjs';
import {applyDaylightReflection} from './v7/daylight.js';
import {createRegistered} from './v7/index.js';
import {drawFlightGuard} from './flight-guard.mjs';
import {addShoreline} from './shoreline.mjs';
import {addStreet} from './street.js';
import {addPavilions} from './v10-pavilions.js';
import {addGates} from './gates.js';
import {addArchitecture} from './details.js';
import * as T from './vendor/three.module.js';
import {toWorld,decomp,inside} from './physics.mjs';
const pal={ground:0xc9d4bf,background:0xe3ebdf,vehicle_road:0x71817c,sidewalk:0xcac4ae,pedestrian_plaza:0xe3d4b4,planting_reserve:0x94aa89,entrepreneur_zone:0xcda777,track:0xaf806f,lake:0x6d9b9f,courts:0x8ca49b};
export function setup(host,S){applyFacadeLevels(S);const scene=new T.Scene();scene.background=new T.Color(pal.background);scene.fog=new T.FogExp2(0xe2e9df,.00075);const ren=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});ren.setPixelRatio(Math.min(devicePixelRatio||1,1.65));ren.setSize(innerWidth,innerHeight);ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.015;host.append(ren.domElement);const cam=new T.PerspectiveCamera(66,innerWidth/innerHeight,.18,2800),pos=[],col=[],v7Indoor=[],wallLiners=new Map();let warmLiner=null;
function tri(a,b,c,C){const k=new T.Color(C);pos.push(...a,...b,...c);for(let i=0;i<3;i++)col.push(k.r,k.g,k.b)}
function quad(a,b,c,d,C){tri(a,b,c,C);tri(a,c,d,C)}
function plates(parts,Y,color){for(const p of parts){const rv=k=>k.map(([x,z])=>new T.Vector2(x,-z)),o=rv(p.o),h=p.h.map(rv),poly=[...o,...h.flat()],ids=T.ShapeUtils.triangulateShape(o,h);for(const [a,b,c] of ids){const v=i=>[poly[i].x,Y,-poly[i].y];tri(v(a),v(b),v(c),color)}}}
// The upper face and all flight holes are immutable. Close the section underneath.
function structuralSlab(parts,top,hue,thickness){
 plates(parts,top,hue);
 for(const p of parts){
  const lower=top-thickness,pt=([x,z],v)=>[x,v,z],rv=k=>k.map(([x,z])=>new T.Vector2(x,-z));
  const o=rv(p.o),holes=p.h.map(rv),indices=T.ShapeUtils.triangulateShape(o,holes),poly=[...o,...holes.flat()],v=i=>[poly[i].x,lower,-poly[i].y];
  for(const [a,b,c] of indices)tri(v(c),v(b),v(a),0xc8c6bd);
  for(const [j,r] of [p.o,...p.h].entries()){
   const direction=r.reduce((v,[x,z],i)=>{let q=r[(i+1)%r.length];return v+x*q[1]-z*q[0]},0);
   for(let i=0;i<r.length;i++){
    let a=r[i],b=r[(i+1)%r.length];
    if((a[0]-b[0])**2+(a[1]-b[1])**2<1e-9)continue;
    if((direction>0)!==(j>0))[a,b]=[b,a];
    quad(pt(a,top),pt(a,lower),pt(b,lower),pt(b,top),0xb3b2aa)
   }
  }
 }
}
function bar(a,b,lo,hi,w,color){const k=Math.hypot(b[0]-a[0],b[1]-a[1]);if(k<.015||hi<=lo)return;const nx=-(b[1]-a[1])/k*w/2,nz=(b[0]-a[0])/k*w/2;
const P=(v,y,sign)=>[v[0]+nx*sign,y,v[1]+nz*sign];quad(P(a,lo,1),P(b,lo,1),P(b,hi,1),P(a,hi,1),color);quad(P(b,lo,-1),P(a,lo,-1),P(a,hi,-1),P(b,hi,-1),color);quad(P(a,hi,1),P(b,hi,1),P(b,hi,-1),P(a,hi,-1),color);quad(P(a,lo,-1),P(a,lo,1),P(a,hi,1),P(a,hi,-1),color);quad(P(b,lo,1),P(b,lo,-1),P(b,hi,-1),P(b,hi,1),color);quad(P(a,lo,-1),P(b,lo,-1),P(b,lo,1),P(a,lo,1),color)}
function furniture(h){for(const f of h.furn){let {x,z,w,d,H,y,type}=f;const clr=type==='shelf'?0x83938a:0xbc9a77;bar([x-w/2,z],[x+w/2,z],y+H-.1,y+H,d,clr);for(const a of [-1,1])bar([x+a*(w*.37)-.055,z],[x+a*(w*.37)+.055,z],y,y+H-.1,d*.7,0x6b7d76);if(type==='shelf'){bar([x-w/2,z],[x+w/2,z],y+.53,y+.59,d,clr);bar([x-w/2,z],[x+w/2,z],y+1.04,y+1.1,d,clr)}}}
placeSurface(T,scene,S);addGuiyuanApron45(T,S,scene);addTerrainSteps(T,scene,S);
addScroll45(T,scene,S);addClockCourt45(T,scene,S);
const grade=campusDatum(T,scene,S);
const updateEdge44=installEdge44(T,S,scene);
addPavilions(T,scene,S.pavilions||[],S);verge39(T,scene,S);addStreet(T,scene,S);buildTaihe45(T,S,scene);buildHallCourt45(T,S,scene);buildYard45(T,S,scene);buildResidenceMarks45(T,S,scene);buildCourtyards45(T,S,scene);buildSongWalk45(T,S,scene);buildStands45(T,S,scene);buildFront40(T,scene,S);fieldFurniture(T,scene,S);addCoveredTrack36(T,scene,S);outdoor24(T,scene,S);addStone22(T,scene,S);addCourt22(T,scene,S);addShoreline(T,scene,S);addOutdoorLights(T,scene,S);

for(const h of S.layout){const id=h.id[0],base=id==='D'?0xdacebd:id==='W'?0xbecbc8:id==='L'?0xe5d5b9:0xd5dad1,accent=id==='D'?0x9f8d7b:id==='W'?0x819793:0x97a59d;
const exterior=createRegistered(T,h.v8ExteriorSource||h);if(exterior){applyFacadeGlass(T,exterior,h.id);applyDaylightReflection(T,ren,exterior);applyAO(T,scene,exterior,h.id);scene.add(exterior);trackShell(T,exterior,h.id);
 const ctl={h,exterior44:exterior,resource:null,get stats(){return this.resource?.stats||null},make(){return this.resource??=addInteriorWallDepth(T,scene,h,sourceForWindowLiner(exterior,h.id))},clear(){if(this.resource)this.resource.closed36=true;this.resource?.dispose();this.resource=null}};
 wallLiners.set(h.id,ctl);}const slabStart=pos.length,raw=[{o:h.ring,h:[]}];structuralSlab(h.levelSlabs?.[0]||raw,.012,0xdddbce,.105);if(!exterior)structuralSlab(raw,h.height,0xc4c7b9,.176);const interiorStart=pos.length;for(let k=slabStart+1;k<interiorStart;k+=3)pos[k]+=S.grade22.pads[h.id]||0;
for(let level=1;level<h.levels;level++)structuralSlab(h.levelSlabs[level],h.levelYs[level],0xd9d8c8,.16);
if(!exterior)for(const [a,b,lo,hi] of h.walls){if(lo>0){bar(a,b,lo,hi,.18,base);continue}
const length=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.max(1,Math.floor(length/4.3)),bp=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
for(let lev=0;lev<h.levels;lev++){let y=h.levelYs[lev];const pitch=(h.levelYs[lev+1]??h.height)-y;bar(a,b,y,y+.92,.18,base);bar(a,b,y+.92,y+2.67,.12,0x9facab);bar(a,b,y+Math.min(2.67,pitch*.76),y+pitch,.18,base);for(let j=0;j<=n;j++)bar(bp(Math.max(0,j/n-.13/length)),bp(Math.min(1,j/n+.13/length)),y+.92,y+2.67,.2,base);bar(a,b,y+pitch-.16,y+pitch-.06,.26,accent)}}
const firstGuard=(pos.length-interiorStart)/3;drawFlightGuard(h,quad);const lastGuard=(pos.length-interiorStart)/3;furniture(h);if(exterior){h.v7SampleExterior=true;
// Old walkable interiors are maintained, but their schematic slabs must not cross
// photo-derived open corners when viewed from the street.
if(h.id==='W01'){
 const block=buildRacket45(T,S,scene);
 block.visible=false;wallLiners.get(h.id).racket45=block
}
const pp=pos.splice(interiorStart),cc=col.splice(interiorStart);if(pp.length){const gi=new T.BufferGeometry();
gi.setAttribute('position',new T.Float32BufferAttribute(pp,3));gi.setAttribute('color',new T.Float32BufferAttribute(cc,3));gi.computeVertexNormals();
const mi=new T.Mesh(gi,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92}));mi.name='V7/interior/'+h.id;mi.visible=false;scene.add(mi);v7Indoor.push([mi,h]);wallLiners.get(h.id).shellInterior=mi;
 const run=streetRun45(T,h,mi,firstGuard,lastGuard);
 if(run){scene.add(run);wallLiners.get(h.id).run45=run}
 if(h.court45){const gallery=addLibrary45(T,h,exterior,mi);gallery.userData.fixedDatum=S.grade22.pads[h.id]||0}}continue;}addArchitecture(h,{bar,plates,quad,tri});
// Highlight the actual open doorway; no billboard in the opening.
const d=h.door,t=[-d.n[1],d.n[0]],P=(u,v)=>[d.p[0]+u*t[0]+v*d.n[0],d.p[1]+u*t[1]+v*d.n[1]];bar(P(-d.w/2-.10,-.05),P(d.w/2+.10,-.05),2.68,2.86,.65,0x537d73);for(const k of [-1,1]){let q=P(k*(d.w/2+.14),0);bar([q[0]-.07,q[1]],[q[0]+.07,q[1]],0,2.67,.18,0x65867a)}}
const gateStart=pos.length;addGates(S,{T,scene,bar,plates,quad,tri});for(let i=gateStart;i<pos.length;i+=3)pos[i+1]+=grade.at(pos[i],pos[i+2]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.name='V7/raised-foundations';scene.add(m);
// Test complete world bounding boxes, not the very loose bounding sphere of each wing.
const samples=scene.children.filter(o=>o.userData?.publicExterior).map(o=>[o,new T.Box3().setFromObject(o).expandByScalar(1.5).translate(new T.Vector3(0,S.grade22.pads[o.userData.v7Sample]||0,0))]);
const frustum=new T.Frustum(),clip=new T.Matrix4();
const chooseDetail=detailLevels(T,samples,cam,ren,scene);
const fit44=clearance44(T,S,scene),shaft45=shaftClearance45(T);
const clipDetails=campusVisibility(T,scene,cam,frustum);
const draw=()=>{
 const localEye=cam.position.y,shift=grade.at(cam.position.x,cam.position.z)*T.MathUtils.smoothstep(85-localEye,0,45);
 cam.position.y=localEye+shift;
 if(S.grade22.stats){S.grade22.stats.frameY=cam.position.y;S.grade22.stats.grade=shift}
 try {
 cam.updateMatrixWorld();frustum.setFromProjectionMatrix(clip.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 const b32=scene.userData.qualityBudget32;
 const farPlane=cam.position.x>2400&&cam.position.z>2400?48:!b32?2800:Math.max(b32.limit,Math.min(b32.baseRange,Math.abs(cam.position.y)+65));
 if(b32){b32.lod.fill(0);b32.culled=0;b32.drawRange=farPlane}
 const prevFog=scene.fog?.density;
 if(prevFog&&b32){const high=T.MathUtils.smoothstep(cam.position.y,75,240);scene.fog.density=Math.max(prevFog*(1-.23*high),(1.69-.33*high)/farPlane)}

 if(cam.far!==farPlane){cam.far=farPlane;cam.updateProjectionMatrix();frustum.setFromProjectionMatrix(clip.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))}
 updateEdge44(cam,frustum,farPlane);
 scene.userData.updateMirror?.(cam,frustum);
 scene.userData.campusLandscape?.update(cam);clipDetails();S.detail40?.(cam);S.grade22.cull?.(frustum);
 const hidden=[];
 scene.userData.distanceDetails.profiles=scene.userData.distanceDetails.omitted=scene.userData.distanceDetails.objects=0;
 for(const [o,b] of samples)if(o.visible){
  if(!frustum.intersectsBox(b)||(b32&&b.distanceToPoint(cam.position)>farPlane)){if(b32)b32.culled++;o.visible=false;hidden.push(o)}else{updateShell(T,o,b.distanceToPoint(cam.position));chooseDetail(o,b)}
 }
 try{const prep=S.shown44||S.approach44;fit44.before(prep,wallLiners.get(prep?.id),!!S.shown44);shaft45.before(warmLiner?.shellInterior?.visible?warmLiner:null);grade.before();ren.render(scene,cam)}finally{shaft45.after();fit44.after();if(prevFog)scene.fog.density=prevFog;grade.after();for(const o of hidden)o.visible=true}
 }finally{cam.position.y=localEye;cam.updateMatrixWorld(true)}
};
const resize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight);if(S.grade22.cull)draw()};addEventListener('resize',resize);
function overview(){cam.position.set(-370,430,700);cam.lookAt(50,0,5)}
function view(st,yaw,pitch){cam.position.set(st.x,st.y+(st.eyeHeight??1.64),st.z);cam.rotation.order='YXZ';cam.rotation.set(pitch,yaw,0)}
// One optional art liner is resident at a time; no full exterior compilation at startup.
const gymExterior45=exteriorSteps45(S);
const refreshInteriors=(camera=cam)=>{
 const track36=scene.userData.track36;
 if(track36){const [x,z]=track36.shape.uv(camera.position.x,camera.position.z);
 const close=Math.abs(x)<125&&Math.abs(z-85)<125;track36.open.visible=true;
 track36.inside.visible=close&&camera.position.y<12}

 const point=[camera.position.x,camera.position.z];let current=null,near=null,dist=15**2;
 for(const ctl of wallLiners.values()){const h=ctl.h;
   const outside=S.aerial45||(h.id==='W01'&&gymExterior45?.outside(point));
   const within=!outside&&inside(point,h.ring);
   const on=within&&indoorHeight45(h,point,camera.position.y);
   if(ctl.racket45)ctl.racket45.visible=on;
   if(ctl.run45)ctl.run45.visible=!on;
   if(ctl.shellInterior)ctl.shellInterior.visible=on;if(on&&!current)current=wallLiners.get(h.id);
   if(!outside&&!within&&camera.position.y>=-.25&&camera.position.y<4.3&&h.door?.p){const d=(point[0]-h.door.p[0])**2+(point[1]-h.door.p[1])**2;if(d<dist){dist=d;near=wallLiners.get(h.id)}}}
 const next=current||near||null;if(next!==warmLiner){if(warmLiner)warmLiner.clear();warmLiner=next}
 if(warmLiner){const r=warmLiner.make();if(warmLiner.exterior44.userData.guiyuan45||warmLiner.exterior44.userData.heritage45||typeof document==='undefined'||typeof DecompressionStream==='undefined'){if(current===warmLiner){r.setActive(true);applyInteriorGlass(T,r.group)}else{r.setActive(false);r.prewarm()}}
  else{warm36(T,warmLiner.h,r);const active=current===warmLiner&&r.stats.built;r.setActive(active);if(active)applyInteriorGlass(T,r.group)}}
};
return {THREE:T,scene,cam,renderer:ren,overview,view,wallLiners,refreshInteriors,render:()=>{refreshInteriors();draw()},triangles:pos.length/9,canvas:ren.domElement}}
