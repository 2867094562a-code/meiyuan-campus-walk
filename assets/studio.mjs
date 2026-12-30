import {prepareAO,applyAO}from '../visibility.mjs';
import {prepareReturns,trackShell,buildShell} from '../shell.mjs';
// On-demand studio: a single WebGL context serves both the detail view and idle thumbnails.
import {T,createCaptureSource,disposeGroup} from '../v9/catalog/models-parts.mjs';
import {frameGameAsset,exteriorDirection,releaseGameAsset} from '../v9/catalog/catalog-fit.mjs';
import {applyDaylightReflection} from '../v7/daylight.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export async function makeStudio(parking){
 await Promise.all([prepareAO(),prepareReturns()]);const source=await createCaptureSource(),r=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'}),canvas=r.domElement;
 r.setPixelRatio(1);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;parking.append(canvas);canvas.setAttribute('aria-label','实际三维网格');canvas.draggable=false;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.02,2500);sc.background=new T.Color(0xe9ede6);
 sc.add(new T.HemisphereLight(0xf1f6ff,0xb7b5a4,1.32));for(const [color,intensity,x,y,z] of [[0xfff6e2,1.7,-60,80,35],[0xdaeafa,.52,38,24,-30]]){const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);sc.add(l)}
 let group=null,hint=null,focus=null,target=V(0,0,0),angle=0,elev=0,d=1,homeD=1,ver=0,host=null,mode='none',sz='',applied=false,stats=null,draws=0;const pts=new Map();let pinch=0;
 // Clip only inside this off-screen catalogue renderer. All original
 // geometry stays available for the roof toggle and for roaming.
 let cutHeight=0;
 const sectionPlane=new T.Plane(V(0,-1,0),0);
 function cutState(){return {available:cutHeight>0,open:r.clippingPlanes.length>0,metres:cutHeight}}
 function cut(open,draw=true){
  sectionPlane.constant=cutHeight;r.clippingPlanes=open&&cutHeight>0?[sectionPlane]:[];
  if(draw&&mode==='mesh')render();
  return cutState()
 }
 function position(){if(mode!=='mesh')return;const ce=Math.cos(elev);cam.position.set(target.x+d*Math.sin(angle)*ce,target.y+d*Math.sin(elev),target.z+d*Math.cos(angle)*ce);cam.lookAt(target);cam.updateMatrixWorld();render()}
 function render(){r.render(sc,cam);draws++}
 function dispose(o){if(!o)return;o.traverse(n=>{for(const m of Array.isArray(n.material)?n.material:[n.material])if(m?.envMap?.name==='V7/neutral-daylight-reflection')m.envMap=null});releaseGameAsset(o,disposeGroup)}
 function clear(){cutHeight=0;cut(false,false);if(group){sc.remove(group);dispose(group);group=null}pts.clear();pinch=0;mode='none';stats=null;host=null;hint=null;focus=null;sz='';parking.append(canvas)}
 function size(el){const w=el===parking?320:Math.max(80,el.clientWidth),h=el===parking?195:Math.max(60,el.clientHeight);cam.aspect=w/h;cam.updateProjectionMatrix();r.setPixelRatio(el===parking?1:Math.min(1.65,devicePixelRatio||1));r.setSize(w,h,false);sz=w+'/'+h;return [w,h]}
 function dir(){const h=hint;if(h.type==='exterior')return exteriorDirection(T,h.id);if(h.type==='stand-scene')return exteriorDirection(T,'W02');if(h.type==='runtime-outdoor')return V(.13,1.45,.83);if(h.type==='gate')return V(.31,.31,1.2);if(h.type==='dorm-prototype'&&String(h.part).startsWith('balcony'))return V(.42,.37,-1.25);if(h.type==='floor'){
   const q=group.userData.reviewFloor66;
   if(q?.wings>0){
    const s=new T.Box3().setFromObject(group).getSize(V());
    return s.z>s.x?V(.80,2.55,-.18):V(.18,2.55,.80)
   }
   if(q?.kind==='gym')return V(.31,1.85,.96);
   return V(.46,1.4,1.1)
  }
  const b=new T.Box3().setFromObject(group).getSize(V()),dims=[b.x,b.y,b.z],ix=[0,1,2].sort((a,b)=>dims[b]-dims[a]);if(dims[ix[0]]/(dims[ix[1]]||.01)>8){const v=[0,0,0];v[ix[0]]=1;v[ix[1]]=.10;v[ix[2]]=.16;return V(...v)}
  return V(.78,.55,1.18)}
 function reset(){if(mode!=='mesh')return;const dir0=dir();frameGameAsset(T,cam,group,focus,dir0);if(focus)target.fromArray(focus.center);else new T.Box3().setFromObject(group).getCenter(target);const v=cam.position.clone().sub(target);d=homeD=v.length();angle=Math.atan2(v.x,v.z);elev=Math.asin(v.y/d);position()}
 function zoom(k){if(mode!=='mesh')return;d=clamp(d*k,homeD*.18,homeD*6);position()}
 function rotate(dx,dy){angle-=dx*.008;elev=clamp(elev+dy*.008,-1.49,1.49);position()}
 function cancel(){ver++;clear()}
 async function environment(opts,scope,stamp){const {kind,field}=opts,{createAtmosphere}=await import('../modules/atmosphere/index.js');if(stamp!==ver)return null;
  const aScene=new T.Scene(),c=new T.PerspectiveCamera(50,cam.aspect,.12,2600),b=new T.Box3().setFromPoints(field.parts[0].o.map(([x,z])=>V(x,0,z))),center=b.getCenter(V()),ext=b.getSize(V()),rr=Math.max(3,Math.min(ext.x,ext.z)*.3),water=['lake','pool','swimming_pool'].includes(kind);c.position.copy(center).add(V(rr*.18,water?rr*.92:Math.max(5,rr*.17),rr*1.4));c.lookAt(center.clone().add(V(-rr*.13,water?0:rr*.15,-rr)));c.updateMatrixWorld(true);
  const a=createAtmosphere({THREE:T,scene:aScene,camera:c,renderer:r,data:{land:[field]},quality:'low'});try{a.setTime(kind==='daynight'?20.5:15.5);a.setWeather(kind==='rain'?'rain':'clear');for(let i=0;i<120;i++)a.update(.12,i*.12,{x:c.position.x,y:c.position.y,z:c.position.z});r.render(aScene,c);const image=canvas.toDataURL('image/jpeg',.85);mode='effect';return {type:'effect',image,scope:scope+' · 游戏时间 '+(kind==='daynight'?'20:30':'15:30')+'，取稳定运行后的单帧，不是真实天气记录。'}}finally{a.dispose()}}
 async function show(h,el){const stamp=++ver;clear();const got=await source.build(h);if(stamp!==ver){if(got.group)dispose(got.group);return null}
  if(got.swatch){mode='swatch';return{type:'swatch',image:got.swatch,scope:got.scope}}if(!got.environment&&!got.group?.isObject3D)throw Error('未返回可见网格');
  host=el;hint=h;size(el);if(got.environment)return environment(got.environment,got.scope,stamp);group=got.group;focus=got.focus||null;
  if(h.type==='exterior'){applyDaylightReflection(T,r,group);applyAO(T,sc,group,h.id);buildShell(T,trackShell(T,group,h.id))}group.position.set(0,0,0);group.traverse(o=>{if(o.userData.hideForCutaway||o.name==='V8_ROAM_CEILING'||o.isLight)o.visible=false});
  sc.background.set(h.type==='public-shell'||/pane|glass/i.test(h.part||'')?0x50626b:0xe9ede6);sc.add(group);group.updateMatrixWorld(true);let meshes=0,tris=0;group.traverseVisible(m=>{if(!m.isMesh||!m.geometry?.attributes.position)return;meshes++;tris+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3*(m.isInstancedMesh?m.count:1)});if(!meshes||tris<=0){clear();throw Error('原构造器未生成可见图元')}
  const bb=new T.Box3().setFromObject(group);stats={meshes,triangles:Math.round(tris),source:h.type,room66:group.userData.reviewFloor66,bounds:{min:bb.min.toArray(),max:bb.max.toArray()}};mode='mesh';
  const q=group.userData.reviewFloor66;
  cutHeight=q?.wings>0?2.705:q?.kind==='gym'?9.4:q&&q.kind?.startsWith('class-')?2.90:0;
  cut(true,false);
  el.replaceChildren(canvas);reset(); // Preserve original assigned textures as they decode asynchronously; no continuous RAF.
  const maps=[];group.traverse(m=>{for(const a of Array.isArray(m.material)?m.material:[m.material])for(const k of ['map','alphaMap'])if(a?.[k])maps.push(a[k])});if(maps.some(t=>!t.image?.width)){for(const ms of [160,600,1500])setTimeout(()=>{if(ver===stamp&&mode==='mesh')render()},ms)}
  return {type:'mesh',scope:got.scope,focus:!!focus,stats,thumbnail:el===parking?canvas.toDataURL('image/jpeg',.82):null};}
 const resize=()=>{if(mode!=='mesh'||!host||host===parking||!host.isConnected)return;const s=host.clientWidth+'/'+host.clientHeight;if(s!==sz&&host.clientWidth>0){size(host);reset()}};
 const ob=new ResizeObserver(resize);
 canvas.addEventListener('pointerdown',e=>{if(mode!=='mesh'||host===parking||e.button>0)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);pinch=0});
 canvas.addEventListener('pointermove',e=>{const old=pts.get(e.pointerId);if(!old)return;e.preventDefault();pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)rotate(e.clientX-old[0],e.clientY-old[1]);else if(pts.size===2){const [a,b]=[...pts.values()],dd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch>4&&dd>4)zoom(pinch/dd);pinch=dd}});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{pts.delete(e.pointerId);pinch=0});
 canvas.addEventListener('wheel',e=>{if(mode!=='mesh')return;e.preventDefault();zoom(Math.exp(clamp(e.deltaY*.001,-.65,.65)))},{passive:false});
 return {show,reset,zoom,rotate,cancel,cut,cutState,watch(el){ob.observe(el)},info:()=>({mode,stats,angle,elev,d,draws,cameraQuaternion:cam.quaternion.toArray(),cameraPosition:cam.position.toArray(),target:target.toArray(),renderer:'local Three.js'})};
}