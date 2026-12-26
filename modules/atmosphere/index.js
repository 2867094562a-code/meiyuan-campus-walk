import {makeClock43} from './cycle43.mjs';
import {initialWater25} from '../../pool25.mjs';
import {winterFlakes} from './winter24.mjs';
import {prepareLakeReflection}from './reflect.mjs';
import {clamp,mix,smooth,partsIndex,contains,lakeGeo,lakeDepth,noiseTex} from './geo.js';
import {skyVert,skyFrag,waterVert,waterFrag} from './shaders.js';
import {precipitation} from './rain.js';
const TAU=Math.PI*2;
// Hours use a 24-hour local artistic cycle, not an ephemeris. No remote textures or network needed.
import {deposit25} from './deposit25.mjs';
export function createAtmosphere({THREE:T,scene,camera,renderer,data:S,quality='auto',onNightChange,cycleSeconds=1200,occluderRings=[],groundY=.009,waterY=.034}){
 const low=quality==='low'||(quality!=='high'&&((typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches)||(globalThis.navigator?.deviceMemory||8)<=4));
 const oldFog=scene.fog,oldBg=scene.background;const fog=new T.FogExp2(0xbac9da,.00065);
 scene.fog=fog;const bg=new T.Color();scene.background=bg;
 let now=0,hour=17.44,targetH=17.44,tm='day',weather='clear',wet=0,disposed=false,night=0;
 const color=hex=>new T.Color(hex);
 const c={nt:color(0x172947),nh:color(0x465878),dt:color(0x27619e),dh:color(0xc2daee),dus:color(0xf0a57c),rth:color(0x8697a7),rtt:color(0x697d90),rn:color(0x343f53),rnh:color(0x4c5a67),sun:color(0xfff2dc),lowSun:color(0xffa55b),moon:color(0xbacbf4)};
 const shared={t:{value:0},day:{value:1},rain:{value:0},twilight:{value:0},sun:{value:new T.Vector3()},topCol:{value:new T.Color()},horizonCol:{value:new T.Color()},noiseMap:{value:noiseTex(T)}};scene.userData.atriumSun45=shared;const tmpColor=new T.Color(),center=new T.Vector3();
 initialWater25(scene,shared);
 const skyMat=new T.ShaderMaterial({uniforms:shared,vertexShader:skyVert,fragmentShader:skyFrag,side:T.BackSide,depthWrite:false,depthTest:false});
 const skyGeo=new T.SphereGeometry(1,low?24:42,low?12:21),sky=new T.Mesh(skyGeo,skyMat);sky.name='Campus atmosphere / sky';sky.frustumCulled=false;sky.renderOrder=-1000;scene.add(sky);
 const hemi=new T.HemisphereLight(0xcddbea,0xb0a28d,1.3),key=new T.DirectionalLight(0xffecd2,1.6),fill=new T.AmbientLight(0xffffff,.15);hemi.name='Campus sky fill';key.name='Campus sun or moon';fill.name='Campus bounce';scene.add(hemi,key,key.target,fill);
 const waters=scene.userData.lakeShader25=[], waterParts=[],hardParts=[];const isWater=k=>k==='lake'||k==='pool'||k==='swimming_pool';
 for(const f of S.land||[]){if(['vehicle_road','sidewalk','pedestrian_plaza','track','courts','entrepreneur_zone'].includes(f.kind))hardParts.push(...(f.parts||[]));if(!isWater(f.kind))continue;
 const parts=f.id==='F02'&&scene.userData.linkStream53?scene.userData.linkStream53.joinedLake54(f.parts):f.parts;
 for(const part of partsIndex(parts||[])){waterParts.push(part);const g=lakeGeo(T,part),dep=lakeDepth(T,part),b=part.b;
 const bedMat=new T.MeshLambertMaterial({color:f.kind==='lake'?0x655d42:0x89b5bb,side:T.DoubleSide}),bed=new T.Mesh(g,bedMat);
 bed.name='Campus water / lakebed';bed.position.y=waterY-.35;scene.add(bed);
 const uniforms={...shared,ice31:{value:0},fieldWeights25:{value:new T.Vector4()},shadow25:{value:null},reflOn:{value:0},reflMap:{value:null},reflVP:{value:new T.Matrix4()},shoreBounds:{value:new T.Vector4(b[0],b[1],b[2]-b[0],b[3]-b[1])},depthMap:{value:dep},waterKind:{value:f.kind==='lake'?0:1},fogD:{value:fog.density}};
 const mat=new T.ShaderMaterial({uniforms,vertexShader:waterVert,fragmentShader:waterFrag,transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false});mat.forceSinglePass=true;
 const mesh=new T.Mesh(g,mat);mesh.name='Campus water / '+f.kind;mesh.position.y=waterY;mesh.renderOrder=2;scene.add(mesh);waters.push({g,dep,bed,bedMat,mesh,mat});}}
 const shelter=partsIndex([...(S.layout||[]).filter(h=>h.ring).map(h=>({o:h.ring})),...occluderRings.map(o=>({o}))]);
 const precip=precipitation(T,scene,{low,shelter,lakes:waterParts,hard:partsIndex(hardParts),groundY,waterY});
 const solarClock=makeClock43(cycleSeconds);
 function setCyclePaused(paused,restore){
  if(tm!=='auto')return;
  hour=targetH=Number.isFinite(restore)?solarClock.seek(restore,paused):solarClock.hold(paused)
 }
 function setTime(v,instant=false){if(v==='auto'){if(tm!=='auto')solarClock.seek(hour);tm='auto';return;}if(v==='day'||v==='night'||(typeof v==='number'&&Number.isFinite(v))){tm=typeof v==='number'?'fixed':v;targetH=v==='day'?14:v==='night'?23:((v%24)+24)%24;if(!now||instant)hour=targetH;}}
 let flakes=null,flurry=0;const coat25=deposit25(scene);
 function setWeather(v){
   const level=v==='blizzard'?2:v==='snow'?1:0;
   if(!level&&!['clear','rain','sunny','sun','rainy'].includes(v))return;
   for(const w of waters)w.mat.uniforms.ice31.value=level;
   scene.userData.weatherHook31?.(level?v:v==='rain'||v==='rainy'?'rain':'clear');
   if(level){weather=v;if(!flakes)flakes=winterFlakes(T,scene,low);return}if(v==='rain'||v==='rainy')weather='rain';else if(v==='clear'||v==='sunny'||v==='sun')weather='clear';}
 function update(dt=0,elapsed,player){if(disposed)return;dt=Math.max(0,Math.min(Number.isFinite(dt)?dt:0,.15));now=Number.isFinite(elapsed)?elapsed:now+dt;
 if(tm==='auto'){hour=targetH=solarClock.read();}else{const delta=((targetH-hour+36)%24)-12;hour=(hour+delta*(1-Math.exp(-dt*1.7))+24)%24;}
 wet+=(Number(weather==='rain')-wet)*(1-Math.exp(-dt*1.05));if(Math.abs(wet-Number(weather==='rain'))<.001)wet=Number(weather==='rain');
 const heavy=weather==='blizzard';flurry=(weather==='snow'||heavy)?1.-(1.-flurry)*Math.exp(-dt*1.8):0;coat25(flurry*(heavy?1.88:1));
 const theta=(hour-6)/24*TAU,alt=Math.sin(theta)*.86,day=smooth(-.18,.18,alt),tw=(1-smooth(.04,.414,Math.abs(alt)))*smooth(-.25,-.065,alt);
 // Keep the direction used for specular glints in lockstep with the four projected sun fields.
 const sunBias25=smooth(12.,14.,hour),orb25=theta+.427*Math.exp(-Math.pow((hour-14.)/1.81,2))*sunBias25;
 const sun=shared.sun.value.set(Math.cos(orb25),.86*Math.sin(orb25),(.228-.598*sunBias25)*Math.sin(orb25)).normalize();scene.userData.sampleSun?.(hour,wet,day);shared.t.value=now;shared.day.value=day;if(scene.userData.baked21)scene.userData.baked21.day.value=.06+.94*day;shared.rain.value=wet;shared.twilight.value=tw;
 const top=shared.topCol.value.copy(c.nt).lerp(c.dt,day);top.lerp(tmpColor.copy(c.rn).lerp(c.rtt,day),wet*.88);
 const hz=shared.horizonCol.value.copy(c.nh).lerp(c.dh,day).lerp(c.dus,tw*.82);hz.lerp(tmpColor.copy(c.rnh).lerp(c.rth,day),wet*.88);
 if(flurry>0){top.lerp(tmpColor.setHex(day>.32?0x9bb0c3:0x253654),.88*flurry);hz.lerp(tmpColor.setHex(day>.32?0xe0e8ed:0x43536b),.75*flurry)}
 fog.color.copy(hz);fog.density=mix(.00114,.00237,wet)+flurry*(heavy?.00423:.00099);bg.copy(hz);for(const w of waters)w.mat.uniforms.fogD.value=fog.density;
 key.color.copy(c.moon).lerp(tmpColor.copy(c.lowSun).lerp(c.sun,smooth(.02,.45,sun.y)),day);key.intensity=mix(.29,2.51,day)*(1.-.68*wet)*(1.-.16*tw);
 center.set(camera.position.x,0,camera.position.z);key.target.position.copy(center);key.position.copy(center).addScaledVector(sun,alt<0?-280:280);
 hemi.color.copy(hz).lerp(top,.46);if(tw>0)hemi.color.lerp(tmpColor.setHex(0xa1b0d0),.63*tw*(1-wet));hemi.groundColor.copy(tmpColor.setHex(0x958675)).multiplyScalar(mix(.2,.85,day));hemi.intensity=mix(.52,1.28,day)*(1+.19*wet);fill.intensity=mix(.12,.13,day);
 const wantNight=1.-smooth(-.16,.13,alt);if(Math.abs(wantNight-night)>.004){night=wantNight;onNightChange?.(night);}
 if(flakes){
  key.intensity*=1.-.67*flurry;hemi.intensity*=1.+.16*flurry;
  const p=camera.position;
  flakes.update(now,flurry,day,Math.abs(p.x)<950&&Math.abs(p.z)<950&&(p.y>34||!contains(shelter,p.x,p.z)),heavy)
 }
 precip.update(dt,now,wet,day,camera);
 }
 update(0,0);
 let releaseMirror=null;
 const prepareMirror=async()=>{if(!releaseMirror)releaseMirror=await prepareLakeReflection(T,scene,camera,renderer,low,sky,waters,[hemi,key,fill],shared,waterY)};
 return {prepareMirror,setTime,setWeather,setCyclePaused,update,getState:()=>({hour,cyclePaused:tm==='auto'&&solarClock.isPaused(),cycleSeconds,timeMode:tm,day:shared.day.value,night:1-smooth(-.16,.13,Math.sin((hour-6)/24*TAU)*.86),weather,rain:wet,snow:flurry,flakeCount:flurry?flakes?.count||0:0,quality:low?'low':'high',waterParts:waterParts.length,shelters:shelter.length,...precip.stats}),isSheltered:(x,z)=>contains(shelter,x,z),isWater:(x,z)=>contains(waterParts,x,z),dispose(){if(disposed)return;disposed=true;releaseMirror?.();precip.dispose();flakes?.dispose();scene.remove(sky,hemi,key,key.target,fill);skyGeo.dispose();skyMat.dispose();shared.noiseMap.value.dispose();for(const w of waters){scene.remove(w.mesh,w.bed);w.mat.dispose();w.bedMat.dispose();w.dep.dispose();w.g.dispose();}if(scene.fog===fog)scene.fog=oldFog;if(scene.background===bg)scene.background=oldBg;}};
}
