// Shared same-source reconstruction for the V9 art catalogue. No navigation or player coordinates exported.
import {extractPart,cropTriangles} from './mesh-extract-parts.mjs';
import * as T from '../../vendor/three.module.js';
import {applyFacadeLevels} from '../../v8/groups/floor-engine.mjs';
import {floorSpecs} from '../../v8/groups/floors.mjs';import {planFloorCell} from '../../v8/groups/layout.mjs';import {fitLevel} from '../../v8/groups/floorfit.mjs';
import {profiles as a} from '../../v8/groups/teaching.mjs';import {profiles as b} from '../../v8/groups/living.mjs';import {profiles as c} from '../../v8/groups/ancillary.mjs';import {profiles as d} from '../../v8/groups/public-upper.mjs';
import {buildFunctionalFloor} from '../../v8/groups/room-kit.mjs';import {buildInteriorSpecimen} from '../../v8/kit/specimens.mjs';import {finishForRoam,publicFeatures} from '../../v8/roam/semantics.mjs';import {PUBLIC} from '../../v8/roam/index.mjs';
export {T,PUBLIC};export const profiles={...a,...b,...c,...d};
export function makeReplay(data){applyFacadeLevels(data);const homes=new Map(), hs=new Map(data.layout.map(h=>[h.id,h])),sp=new Map(PUBLIC.map(x=>[x[0],x]));return {data,hs,profiles,levels(id){return floorSpecs(hs.get(id),profiles[id])},floor(id,index=0){
 const h=hs.get(id),p=profiles[id],spec=this.levels(id)[index];if(!spec)throw Error('未知游戏楼层');if(index===0&&sp.has(id)){const row=sp.get(id),kind=row[1],group=finishForRoam(T,null,kind,id),features=publicFeatures(kind,id);return {id,index,h,spec,group,features,roles:[{title:row[2],kind}],public:true,kind,grade:row[3]}}
 if(!homes.has(id))homes.set(id,planFloorCell(h,p));const fit=fitLevel(h,homes.get(id),index),config={id,level:index,rooms:spec.rooms,accent:p.accent,variant:id+'-'+index,width:fit.width,depth:fit.depth,ceilingHeight:fit.ceilingHeight,openSides:p.openSides===true||id==='W04',preserveOnly:p.preserveOnly===true,noFurniture:p.noFurniture===true,provisional:p.provisional===true||['W04','X03'].includes(id)};
 return {id,index,h,spec,config,public:false,grade:p.grade,...buildFunctionalFloor(T,config)}
}}}
export async function makeExteriorProvider(read){const map=new Map(['L01','L02','W01'].map(id=>[id,{path:'v7/'+id+'/model.js',name:({L01:'图文信息中心',L02:'学术礼堂',W01:'体育馆'})[id],grade:'单栋实拍'}]));let active=await read('v7b/active.json');for(const batch of active.batches){for(const r of await read('v7b/'+batch+'/catalog.json')){if(map.has(r.id))throw Error('重复建筑编号 '+r.id);map.set(r.id,{path:'v7b/'+batch+'/model.js',name:r.name,grade:r.grade})}}
 return {map,async build(h){const r=map.get(h.id);if(!r)return null;const mod=await import(new URL('../../'+r.path,import.meta.url));return mod.build(T,h.v8ExteriorSource||h);}}}
export function disposeGroup(g){const geos=new Set(),mats=new Set();g?.traverse?.(m=>{if(!m.isMesh)return;if(m.geometry)geos.add(m.geometry);for(const a of Array.isArray(m.material)?m.material:[m.material])if(a)mats.add(a)});for(const v of geos)v.dispose();for(const m of mats){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}}
export const readSiteJSON=async k=>{if(!/^[a-zA-Z0-9_/.\-]+$/.test(k)||k.includes('..'))throw Error('清单引用非法');let r=await fetch(new URL('../../'+k,import.meta.url));if(!r.ok)throw Error('无法读取 '+k);return r.json()};
export async function createCaptureSource(){const {wrapCatalogGlass}=await import('../glass/policy.mjs');return wrapCatalogGlass(T,await rawCaptureSource())}
async function rawCaptureSource(){const {bindGrade}=await import('../../grade22.mjs');
 const [scene,elevation,meta]=await Promise.all([readSiteJSON('data/scene.json'),fetch(new URL('../../data/grade22.bin',import.meta.url)),readSiteJSON('data/rise22.json')]);
 if(!elevation.ok)throw Error('无法打开地形高度数据');
 bindGrade(scene,await elevation.arrayBuffer(),meta);
 const replay=makeReplay(scene),outer=await makeExteriorProvider(readSiteJSON);return {replay,outer,async build(hint){
 if(!hint)throw Error('没有已绑定的实际模型');
 if(hint.type==='floor'&&hint.current66){
  const {preview66}=await import('../../review-floors66.js');
  return preview66(T,hint)
 }
 if(hint.type==='student-piece')return studentPart(T,replay,hint);
 if(hint.type==='standalone-kit'){
  // Retired parts are isolated catalogue specimens. No building or floor is loaded.
  const f=buildFunctionalFloor(T,{...hint.template,id:'ART-KIT',level:0});
  if(!hint.part&&!hint.area)return {group:f.group,scope:'独立样件，不关联任何楼栋'};
  const obj=hint.part?extractPart(f.group,f.features,hint.part):cropTriangles(f.group,{...hint.area,tight:true},hint.key);
  disposeGroup(f.group);
  if(!obj)throw Error('独立构件未能提取');
  obj.scope='独立构件，不关联任何楼栋';return obj
 }

 if(hint.type==='dining-part'){const {diningPart}=await import('./dining-rc2/source.mjs');return diningPart(T,hint,{replay,outer})}
 if(hint.type==='life-scene'){const {buildLifeArt}=await import('./life-art.mjs');return buildLifeArt(T,hint)}
 if(hint.type==='native'){const a=await import('./native-samples.mjs');return a.buildNativeSample(T,hint.kind,hint,replay)}
 if(hint.type==='runtime-material'){const man=await readSiteJSON('modules/materials/manifest.json'),it=man.materials?.[hint.key];if(!it)throw Error('原始材质未收录');const opts=Object.entries(it.desktop||it.mobile||{});const pick=opts.find(([p])=>/^(color|albedo|basecolor|map|diffuse)$/i.test(p))||opts.find(([p,k])=>/(base.?color|albedo|diffuse)/i.test(k));if(!pick)throw Error('无法确认材质色图；不以法线或任意纹理替代');const url=new URL('../../modules/materials/'+pick[1],import.meta.url);return {swatch:url.href,scope:'来自游戏材质库的原始颜色贴图（独立色板，非场景实拍）'}}
 if(hint.type==='runtime-outdoor'||hint.type==='stand-scene'||hint.type==='exercise'||hint.type==='stand-seat'||hint.type==='public-shell'){const p=await import('./outdoor-catalog.mjs');return p.artFromSource({T,replay,outer,hint,readSiteJSON,disposeGroup,cropTriangles})}
 if(hint.type==='detail-local'){const f=replay.floor(hint.id,hint.index);if(!hint.area)throw Error('当前尚无此构件的来源锚点');const r=cropTriangles(f.group,{...hint.area,tight:true},hint.key);if(!r)throw Error('原几何中该局部未能独立抽取');disposeGroup(f.group);return r}
 if(hint.type==='exterior')return {group:await outer.build(replay.hs.get(hint.id)),scope:'独立建筑游戏外观'};
 if(hint.type==='tagged-in-scene'&&hint.key?.startsWith('v9.door.')){const {createDoorSystem}=await import('../doors/index.mjs');let scene0=new T.Scene(),f=replay.floor(hint.id||'A02',hint.index??0),sys=createDoorSystem(T,scene0);sys.activate(f);let part=null;f.group.traverse(o=>{if(!part&&o.userData?.catalogAsset?.key===hint.key)part=o});if(!part)throw Error('本层未出现该门构件');let g=new T.Group(),c=part.clone(true);c.position.set(0,0,0);c.rotation.set(0,0,0);g.add(c);return {group:g,scope:'实际生成的门扇或窄框（独立构件）'}}
 if(hint.type==='gate'){const scene=new T.Scene();if(hint.id==='GATE-MAIN'){const m=await import('../../v6-namewall.js');return {group:m.buildNameWall(T,scene,[0,0,0]),scope:'主校门题名墙同源静态模型，不含通行系统'}}const m=await import('../../v6-secondary.js');return {group:m.buildSecondGate(T),scope:'第二校门游戏口述外观示意，非实拍复原'}}
 if(hint.type==='outer-members'){const ext=await outer.build(replay.hs.get(hint.id)),hit=ext.getObjectByName(hint.name);if(!hit)throw Error('指定原型构件尚未挂接实际网格');return {group:hit.clone(true),scope:'原建筑外观的实际构件'}}
 if(hint.type==='dorm-prototype'){const m=await import('../dorm/suite.mjs');return {group:m.buildDormCatalogPrototype(T,hint.part),scope:'游戏同源原型'}}
 if(hint.type==='floor'||hint.type==='floor-part'){const f=replay.floor(hint.id,hint.index);let focus=null;if(hint.type==='floor'&&hint.id!=='X03'){const {createDoorSystem}=await import('../doors/index.mjs'),doors=createDoorSystem(T,new T.Scene());doors.activate(f);f.group.userData.catalogRelease=()=>doors.dispose()}if(hint.part){const exact=extractPart(f.group,f.features,hint.part);if(exact){disposeGroup(f.group);return exact}}
 if(hint.part){const c=f.features?.colliders?.find(k=>k.id===hint.part);if(c){const w=c.w||2*c.r,d=c.d||2*c.r;focus={center:[c.x,(c.y0+c.y1)/2,c.z],width:w,depth:d,height:c.y1-c.y0}}}
 return {group:f.group,focus,scope:focus?'原游戏几何的局部取景（不绘制碰撞体）':'原游戏楼层组合场景'};}
 if(hint.type==='parcel'){const {createParcelService}=await import('../parcel/service.mjs');const mark=await readSiteJSON('v9/parcel/location.json'),scene=new T.Scene(),s=createParcelService({T,scene,S:replay.data,mark});s.group.position.set(0,0,0);s.group.rotation.set(0,0,0);if(hint.part){let pick=null;s.group.traverse(o=>{const a=o.userData?.catalogAsset;if(!pick&&a&&(a.key===hint.part||(a.key.split('/')[2]===hint.part&&(!hint.geometry||a.geometryVariant===hint.geometry)&&(!hint.material||a.materialVariant===hint.material))))pick=o});if(!pick)throw Error('快递站构件未复现：'+hint.part);const copy=pick.clone(true);copy.position.set(0,0,0);return {group:copy,scope:'从模型站点的真实标注构件抽取'}}return {group:s.group,scope:'虚拟快递站实际模型，非现实站点地图'};}
 throw Error('该场景仅从集成游戏相机采集；不使用替代模型');}}}

// Run the original procedural kit and restrict primitive emission to complete parts.
// Cropping whole triangles from a combined mesh can leave fragments from the next appliance.
async function studentPart(T,replay,h){
 const {studentFurnish}=await import('../../v8/groups/student-kit.mjs');
 const {meshKit}=await import('../../v8/kit/geometry.mjs');
 const {wallGauges}=await import('../../v8/groups/room-wallkit.mjs');
 const f=replay.floor(h.id,h.index),cfg=f.config,raw=cfg.rooms,kind=raw[0]?.kind;
 disposeGroup(f.group);
 const parts={washer:['washer','panel'],panel:['panel'],dryer:['dryer'],chair:['chair'],
  books:['books'],pillow:['pillow'],paper:['paper'],ladder:['ladder'],
  bed:['frame','books','paper','chair','ladder','pillow']};
 const filter=parts[h.piece];
 if(!filter||kind!==(['washer','dryer','panel'].includes(h.piece)?'laundry':'dorm'))throw Error('构件和楼层用途不符');
 const group=new T.Group(),kit=meshKit(T,group),K={at:kit.at};
 let enabled=false;
 for(const tag of ['box','rod','rb','tri','q','arc','ring','cone','profile','stripe']){
  K[tag]=(...v)=>{if(enabled)return kit[tag](...v)}
 }
 const G=wallGauges(raw),w=cfg.width/2-G.shell-.028-G.corridor/2-G.part-.018;
 const noop=()=>{};
 studentFurnish({K,pfx:'r0-',w,cx:0,side:-1,D:cfg.depth,H:cfg.ceilingHeight,rawCount:raw.length,kind,accent:cfg.accent||'#89a093',seed:1,level:h.index,beds:[],addSeat:noop,hit:noop,
  part:(key,i)=>{enabled=i===0&&filter.includes(key)}});
 kit.finish();
 const theta=h.piece==='dryer'?Math.PI/2:kind==='dorm'?-Math.PI/2:0;
 // Keep the individually presented meshes at their real scale with the front facing +Z.
 const box=new T.Box3().setFromObject(group);
 if(box.isEmpty())throw Error('缺失构件 '+h.piece);
 const center=box.getCenter(new T.Vector3());
 const root=new T.Group();group.position.copy(center).multiplyScalar(-1);root.add(group);root.rotation.y=theta;
 return {group:root,scope:'楼层同源完整构件'};
}
