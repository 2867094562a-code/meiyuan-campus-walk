import {eastTree54,eastTrees54} from './eastReach54.mjs';
import {linkTree53,linkTrees53} from './linkStream53.mjs';
import {orchidTrees45} from './orchidWalk45.mjs';
import {westTrees45} from './westSlope45.mjs';
import {plantWing45} from './wingTrees45.mjs';
import {zhuTrees45} from './zhuTrees45.mjs';
import {plantPlum45,plumTrees45} from './plumTrees45.mjs';
import {parkingTree45} from './parkingLots45.mjs';
import {plazaTrees45} from './liyuanWest45.mjs';
import {riverTrees45,channel45,overBridge45} from './river45.mjs';
import raw from './modules/landscape/landscape.json' with {type:'json'};
import {liyuanWet45} from './liyuan45.mjs';
import {hallCourtReserve45} from './hallCourt45.mjs';
import {taiheReserve45} from './taihe45.mjs';
import {aqueductReserve45} from './aqueduct45.mjs';
import {angle45} from './sport-steps45.mjs';

// Use a single inventory for the GPU, contact shadows, leaf LOD and collision.
// Keep the authored index for tint variation even if earlier rows are removed.
const co=Math.cos(angle45),si=Math.sin(angle45);
function planted([x,z,h,r]){
 if(x>204.1&&x<235.8&&z> -22.88&&z< -8.3)return false;
 if(channel45(x,z,.98)||overBridge45(x,z))return false;
 if(hallCourtReserve45(x,z,r)||taiheReserve45(x,z,r*.75)||liyuanWet45(x,z,.65)||aqueductReserve45(x,z,r*.72))return false;
 const dx=x+206.3711,dz=z-174.1,u=dx*co+dz*si,v=dz*co-dx*si;
 return !(Math.abs(u)<=16&&v>=-42&&v<=-25)
}
// Move the two affected root balls out of the new gallery and its bank.
import {diskTree45} from './diskRoad45.mjs';
// Keep the relocated trunks clear of the building doors, landings and court lanes.
const approaches=new Map([
 [833,[435.905,108.933]],[841,[264.989,119.151]],[884,[353.356,116.193]],[942,[322.18,248.87]],
 [883,[291.687,283.851]],[929,[285.698,290.391]],[837,[280.287,243.878]],[960,[287.689,269.008]],[871,[280.083,295.077]],[893,[275.119,293.684]],[941,[277.057,299.084]],[857,[272.709,301.755]],[822,[264.588,305.152]],[1493,[259.487,302.375]],[1494,[253.028,301.412]],[1489,[250.025,297.936]],[1495,[236.381,262.102]],[1492,[269.782,294.147]],[801,[188.76,274.52]],[1553,[194.964,270.822]],[1554,[198.404,261.865]],[1555,[205.068,273.68]],[174,[-23.33,-49.05]],[1219,[-18.06,-71.1]],[1452,[-15.96,-35.22]],[1453,[-17.59,-82.62]],[1212,[-3.94,-70.81]],[1454,[-4.84,-44.505]],[1179,[95.31,-74.039]],[1008,[258.16,-337.28]],[1114,[253.4,-330.1]],[1028,[404.962,-224.57]],[1040,[431.038,-251.886]],[1155,[90.935,-234.733]],[271,[380.73,-256.23]],[1380,[390.677,-256.33]],[587,[-90.63,92.35]],[980,[342.84,-278.84]],[1006,[345.64,-286.81]],[1047,[316.36,-278.77]],[1089,[342.41,-294.16]],[1128,[126.45,-154.5]],[1186,[127.26,-165.15]],[1458,[129.06,-171.2]],[1175,[146.18,-130.55]]]);
const plantedSource=raw.trees.map(diskTree45).map(parkingTree45).map(plantWing45).map((a,i)=>{
 if(approaches.has(i))return [...approaches.get(i),...a.slice(2)];
 const [x,z]=a;
 // Mei 1: transplant the two trees clear of the lower flight and the roof walk.
 if(x===395.541&&z===-161.898)return [393.2922,-175.9122,...a.slice(2)];
 if(x===403.779&&z===-170.636)return [404.002,-175.1594,...a.slice(2)];
 // Bring the existing tree beside the fence return, clear of the service opening.
 if(x===233.845&&z===-177.48)return [235.64,-177.76,...a.slice(2)];
 if(x===-339.137&&z===91.104)return [-338.89,96.05,...a.slice(2)];
 if(x===-311.26&&z===73.881)return [-306.436,85.888,...a.slice(2)];
 return a
}).map(plantPlum45).map(linkTree53).map(eastTree54);
const treeRows=plantedSource.filter(planted);
// L01 parking edge. Match the elbow of the tree row in DJI_0116 at 14s.
import {eastRows} from './libraryGround45.mjs';
const libraryTrees=eastRows.map(([x,z],i)=>[x,z,7.25+.86*Math.sin(i*3.7),2.42+.31*Math.cos(i*4.28),i%3?2:1,i*1.51,.91]);
// Young trees along the red west walk in 航拍湄园 012.
const juVerge45=[
 [-22.94,-86.52,3.22,.98,1,1.803,.88],[-23.58,-78.85,3.74,1.04,0,2.172,.84],
 [-22.97,-69.04,3.47,1.23,0,1.23,.89],[-23.14,-63.41,4.53,1.37,1,0.88,.83],
 [-22.82,-56.04,3.45,.89,1,2.36,.84],[-23.22,-40.11,3.01,1.09,0,2.77,.84],
 [-22.85,-31.79,4.02,1.08,1,0.75,.88],[-23.51,-25.04,3.24,.98,0,2.17,.83],
 [-17.01,-56.68,3.14,.87,1,1.28,.8],[-16.62,-46.23,4.74,1.42,0,1.055,.84],
 [-16.93,-25.17,3.26,1.2,1,1.682,.78],[-17.38,-63.88,3.91,.8,0,.24,.83]
];
// DJI_0277 32.90 s. Two staggered rows rising alongside the west stair.
// Fit a gap around the mature round crown already on the embankment.
const westBank45=[
 [15.35,66.92],[15.1,70.31],[15.24,73.85],[15.55,77.18],
 [15.46,80.82],[15.11,84.36],[14.3,60.45],[14.7,57.08],
 [11.95,68.46],[11.57,72.17],[11.9,75.38],[11.86,82.65],
 [11.56,86.04],[11.78,63.82]
].map(([x,z],i)=>[x,z,8.46+(83-z)*.081+.92*Math.sin(i*3.91),1.94+.29*Math.cos(i*2.44),2,i*2.13,.86+.12*Math.cos(i*4.17)]);
const additions=[...riverTrees45(treeRows),...plazaTrees45,...libraryTrees,...plumTrees45,...zhuTrees45,...juVerge45,...westBank45,...westTrees45,...linkTrees53,...orchidTrees45,...eastTrees54];
treeRows.push(...additions);
export const landscape45={...raw,trees:treeRows,sourceIndex:new Map([...plantedSource,...additions].map((p,i)=>[p,i]))};
const bins=new Map(),cell=x=>Math.floor(x/4),key=(i,j)=>i*2048+j;
// Bounds of the first 22% of each authoring mesh in branches.bin.
const basalRadius=[.05448,.06880,.10162,.06035];
for(const [x,z,h,r,f,,w] of treeRows){
 const radius=r*basalRadius[f]*Math.max(1,w);
 const reach=radius+.5;
 for(let i=cell(x-reach);i<=cell(x+reach);i++)for(let j=cell(z-reach);j<=cell(z+reach);j++){
  const k=key(i,j);if(!bins.has(k))bins.set(k,[]);
  bins.get(k).push({x,z,radius,height:h*.58})
 }
}
export function trunkBlocked45([x,z],y,body,r){
 const near=bins.get(key(cell(x),cell(z)));
 if(!near||y+body<-.08)return false;
 for(const t of near)if(y<t.height&&(t.x-x)**2+(t.z-z)**2<(t.radius+r)**2)return true;
 return false
}
