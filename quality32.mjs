import {highestDetailRange} from './safeLens35.mjs';
// Screen-space cost policy. Rendering only: never change a physics shape or the active route.
export function createBudget32({r,indoors,ctrl,v9}){
 const {renderer:R,scene,cam}=r, $=k=>document.getElementById(k),quality=$('quality32'),distance=$('range32'),readout=$('rangeValue32'),hint=$('grade32');
 const key='campus.picture.v32',names=['流畅','均衡','精细'],levels=['low','medium','high'],clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 let prefs={quality:'auto',distance:0};try{const p=JSON.parse(localStorage.getItem(key));if(p&&['auto',...levels].includes(p.quality))prefs={quality:p.quality,distance:p.distance?clamp(Math.round(p.distance/20)*20,160,1440):0}}catch{}
 const hand=ctrl.mobile(),memory=navigator.deviceMemory||8,cores=navigator.hardwareConcurrency||6;
 let auto=(hand&&memory<=4)||cores<5?0:hand||devicePixelRatio>1.6||innerWidth*innerHeight>3000000?1:2;
 const b=scene.userData.qualityBudget32={step:0,area:null,interior:false,blend:0,limit:1200,tier:auto,frameMedian:null,frameP95:null,count:0,profile:'auto',changes:[],lod:[0,0,0]};
 let frames=[],slow=0,fast=0,pause=0;quality.value=prefs.quality;distance.value=prefs.distance||140;
 function apply(resize=true){
  const i=prefs.quality==='auto'?auto:levels.indexOf(prefs.quality),mobile=ctrl.mobile();
  const cap=Math.min(mobile?[.89,1.14,1.42][i]:[.9,1.24,1.65][i],(devicePixelRatio||1)*[.81,.96,1][i]);
  const pixels=mobile?[655360,1180000,1920000][i]:[1190000,2120000,3590000][i];
  const dpr=clamp(Math.min(cap,Math.sqrt(pixels/Math.max(1,innerWidth*innerHeight))),.61,1.65);
  const next=prefs.distance||(mobile?[300,500,800][i]:[400,740,1180][i]);
  Object.assign(b,{step:b.step+1,tier:i,dpr,profile:prefs.quality,limit:next,baseRange:next,rangeSetting:prefs.distance,
    foliage:[155,286,528][i],shadow:[58,109,170][i],reflect:[126,76,20][i],snowDistance:[65,110,156][i],snowFactor:[.48,.73,1][i],lodScale:[.68,.873,1][i]});
  if(resize&&Math.abs(R.getPixelRatio()-dpr)>.029)R.setPixelRatio(dpr);
  readout.value=(prefs.distance?'':'自动 · ')+next+' m';distance.setAttribute('aria-valuetext',readout.value);
  hint.textContent=(prefs.quality==='auto'?'自动 · ':'')+names[i]+'　'+Math.round(R.getPixelRatio()*100)+'% 像素比';
  frames=[];slow=fast=0;pause=22
 }
 function save(){
  prefs={quality:quality.value,distance:+distance.value<=140?0:+distance.value};
  try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}apply()
 }
 quality.onchange=save;distance.oninput=save;$('resetView32').onclick=()=>{quality.value='auto';distance.value=140;save()};
 addEventListener('resize',()=>apply());apply();
 function sample(ms){
  if(document.hidden||ms<=0||ms>540)return;
  if(pause>0){pause--;return}
  b.count++;
  if(frames.push(ms)<32)return;
  const a=frames.sort((a,b)=>a-b);frames=[];
  const p50=a[15],p95=a[30];b.frameMedian=+p50.toFixed(2);b.frameP95=+p95.toFixed(2);
  if(prefs.quality!=='auto')return;
  slow=p50>39||p95>83?slow+1:0;
  fast=p50<19.4&&p95<26&&b.blend<.12?fast+1:0;
  if((slow>=2&&auto>0)||(fast>=6&&auto<2&&(!hand||auto===0))){
   const from=auto;auto+=slow>=2?-1:1;
   if(b.changes.length>20)b.changes.shift();b.changes.push({from,to:auto,p50,p95});apply()
  }
 }
 function step(dt,aerial=false){
  const rec=indoors.getActive(),away=aerial||cam.position.y>38;
  const area=rec&&!away?(rec.id||rec.placement?.h?.id||'interior'):null;
  if(area!==b.area){b.area=area;b.interior=!!area;b.step++;frames=[];pause=16;fast=slow=0}
  const was=b.blend; b.blend=clamp(was+(area?1:-1)*Math.min(.09,dt)*2.48,0,1);
  if(Math.floor(was*7)!==Math.floor(b.blend*7))b.step++;
  const t=b.blend*b.blend*(3-2*b.blend);
  b.limit=Math.round(b.baseRange+(Math.min(b.baseRange,[200,286,392][b.tier])-b.baseRange)*t);
  const previous=b.aerialFloor||0;
  b.aerialFloor=aerial?highestDetailRange(b.limit,cam.position.y,2*(cam.quaternion.y*cam.quaternion.z-cam.quaternion.w*cam.quaternion.x)):0;
  if(previous!==b.aerialFloor)b.step++;
  if(aerial)b.limit=Math.max(b.limit,b.aerialFloor);
  b.activeFoliage=Math.min(b.limit,b.foliage*(1-.55*t));
  b.activeShadow=b.shadow*(1-.59*t);
  b.aerial=aerial;
  return b
 }
 return{sample,apply,step,b}
}
