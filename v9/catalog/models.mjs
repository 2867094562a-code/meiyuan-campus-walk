// Shared same-source reconstruction for the V9 art catalogue. No navigation or player coordinates exported.
import {extractPart} from './mesh-extract.mjs';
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
async function rawCaptureSource(){const replay=makeReplay(await readSiteJSON('data/scene.json')),outer=await makeExteriorProvider(readSiteJSON);return {replay,outer,async build(hint){
 if(!hint)throw Error('没有已绑定的实际模型');
 if(hint.type==='exterior')return {group:await outer.build(replay.hs.get(hint.id)),scope:'独立建筑游戏外观'};
 if(hint.type==='outer-members'){const ext=await outer.build(replay.hs.get(hint.id)),hit=ext.getObjectByName(hint.name);if(!hit)throw Error('指定原型构件尚未挂接实际网格');return {group:hit.clone(true),scope:'原建筑外观的实际构件'}}
 if(hint.type==='dorm-prototype'){const m=await import('../dorm/suite.mjs');return {group:m.buildDormCatalogPrototype(T,hint.part),scope:'游戏同源原型'}}
 if(hint.type==='floor'||hint.type==='floor-part'){const f=replay.floor(hint.id,hint.index);let focus=null;if(hint.part){const exact=extractPart(f.group,f.features,hint.part);if(exact){disposeGroup(f.group);return exact}}
 if(hint.part){const c=f.features?.colliders?.find(k=>k.id===hint.part);if(c){const w=c.w||2*c.r,d=c.d||2*c.r;focus={center:[c.x,(c.y0+c.y1)/2,c.z],width:w,depth:d,height:c.y1-c.y0}}}
 return {group:f.group,focus,scope:focus?'原游戏几何的局部取景（不绘制碰撞体）':'原游戏楼层组合场景'};}
 if(hint.type==='parcel'){const {createParcelService}=await import('../parcel/service.mjs');const mark=await readSiteJSON('v9/parcel/location.json'),scene=new T.Scene(),s=createParcelService({T,scene,S:replay.data,mark});s.group.position.set(0,0,0);s.group.rotation.set(0,0,0);return {group:s.group,scope:'虚拟快递站实际模型，非现实站点地图'};}
 throw Error('该场景仅从集成游戏相机采集；不使用替代模型');}}}
