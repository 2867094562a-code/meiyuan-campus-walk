import {auditorium28,gymnasium28} from '../kit/venues28.mjs';
import {floorContact24} from './contact24.mjs';
import {standRails} from './stand-rails.mjs';
import {buildGuiyuanRoom} from '../../v9/dining/guiyuan.mjs';
import {publicEnvelope,drawEnvelope} from './public-shell.mjs';
import {meshKit} from './geometry.mjs';
const C={paper:'#eee9dc',cream:'#e7e4d6',oak:'#bd936b',oak2:'#a97e58',oak3:'#875f43',stone:'#c4c8c0',ink:'#364b4b',steel:'#7e8e8f',sky:'#cee1e1',milk:'#f2f3e6',taupe:'#9b8e80',line:'#f6f0d8'};
export const INTERIOR_VIEWS=Object.freeze({
 library:{camera:[12.5,8.4,18.2],target:[0,1.55,-.15],fov:42},
 hall:{camera:[21,17,32],target:[0,2.15,-.45],fov:43},
 gym:{camera:[33,22,41],target:[0,2.45,-.25],fov:42},
 canteen:{camera:[13.7,9.8,19.3],target:[0,1.55,-.36],fov:42}
});
const EYES={library:{camera:[5.3,2.0,5.3],target:[-.9,1.43,-2.7],fov:62},hall:{camera:[4.5,3.07,5.95],target:[0,3.00,-6.4],fov:66},gym:{camera:[12.3,3.5,13.42],target:[-1,3.25,-3.8],fov:67},canteen:{camera:[5.5,1.95,6.0],target:[-.8,1.57,-2.25],fov:63}};
function shell(K,w,d,h,wall,floor,side=.64){const {box}=K;box(0,-.20,0,w+.34,.40,d+.34,'#7d857f');box(0,-.045,0,w,.09,d,floor);if(K.solidPublicShell)return;box(0,h*.5,-d*.5,w+.16,h,.17,wall);for(const s of [-1,1]){let len=d*side;box(s*w*.5,h*.5,-d*.5+len*.5,.15,h,len,wall);box(s*w*.5,.14,d*(side-.5)+(d-len)*.5,.16,.28,d-len,'#bfc4ba')}box(0,.105,-d*.5+.11,w-.14,.21,.08,'#adb2a9')}
function plank(K,w,d,main,colors){const {box}=K;let n=Math.ceil(d/.38),s=d/n;for(let i=0;i<n;i++){let a=-w*.5,l=2.46+.42*(i%3),seg=0;while(a<w/2-.04){let b=Math.min(w*.5,a+(seg===0?l*(.32+.15*(i%4)):l));box((a+b)/2,.012,-d*.5+(i+.5)*s,b-a-.009,.022,s-.009,colors[(i*3+seg*5)%colors.length]||main);a=b;seg++}}}
function table(K,x,z,w,d,h=.76){const {box,rb}=K;rb(x,h,z,w,.105,d,.07,C.oak);box(x,h-.092,z,w-.15,.105,d-.10,C.oak2);for(let s of [-1,1])for(let t of [-1,1])box(x+s*(w*.5-.18),h*.45,z+t*(d*.5-.15),.085,h*.88,.085,'#596662')}
function chair(K,x,z,ang,seat='#b08160',legs='#657470'){const {at,rb,box,rod}=K;at(x,0,z,ang,()=>{rb(0,.438,0,.48,.087,.47,.068,seat);box(0,.72,.181,.465,.33,.064,seat);
 for(let s of [-1,1])for(let t of [-1,1])rod([s*.18,.40,t*.16],[s*.225,.035,t*.21],.025,legs,'metal',5);for(let a of [-1,1])rod([a*.175,.43,.165],[a*.18,.8,.204],.019,legs,'metal',5)})}
function pendant(K,x,z,H,wide=.66){K.rod([x,H,z],[x,H-.43,z],.016,'#6a726c','metal',5);K.cone(x,H-.50,z,wide*.53,wide*.29,.15,'#d3d7cc','metal',24);K.cone(x,H-.581,z,wide*.47,wide*.47,.018,'#fff2ce','light',24)}
function linear(K,x,y,z,w,along=false){K.box(x,y,z,along?.095:w,.085,along?w:.095,'#a5b0a9','metal');K.box(x,y-.047,z,along?.069:w-.025,.015,along?w-.025:.069,'#fff5d9','light')}
function panes(K,x,z,w,h,orientation='back',y=2.65,div=4){if(K.solidPublicShell)return;K.at(x,0,z,orientation==='left'?Math.PI/2:orientation==='right'?-Math.PI/2:0,()=>{K.box(0,y,0,w+.18,h+.17,.11,'#94aaa7','metal');K.box(0,y,.077,w,h,.06,'#c9dbdb','glass');for(let i=0;i<div;i++){let u=-w*.5+(i+.5)*w/div;K.box(u,y+.13,.115,w/div-.085,h*.68,.015,i%2===0?'#cbdfe0':'#d6e4e2','glass');}for(let i=0;i<=div;i++)K.box(-w*.5+i*w/div,y,.145,.055,h,.055,'#e9ece1');K.box(0,y-.33*h,.141,w,.053,.045,'#c0cec6','metal');K.box(0,y-h*.5-.069,.10,w+.25,.13,.33,'#d6d9ca')})}
function library(K,opt={}){const{box,rb,rod,at,cone,tri,arc}=K;const w=15.8,d=11.4,H=opt.roam?3.36:4.60;shell(K,w,d,H,'#e8e4d8','#c8c7b8',.66);
 // Pale mineral floor, long soft side windows and a cutaway timber/metal shelving system.
 const tile=1.14;for(let z=-d*.5+.12;z<d*.5;z+=tile)box(0,.008,z,w-.12,.012,.012,'#b0b7ac');for(let x=-w*.5+.12;x<w*.5;x+=tile)box(x,.008,0,.014,.012,d-.12,'#b8bcb1');
 panes(K,-w*.5+.10,-2.0,6.65,opt.roam?1.53:2.82,'left',opt.roam?2.09:2.55,5);panes(K,3.6,-d*.5+.13,6.32,opt.roam?1.57:2.39,'back',opt.roam?2.10:2.70,4);
 const palette=['#466e67','#b09b67','#934e40','#7398a0','#dfbf90','#879083','#4e5b70','#cca381','#778d7d','#ab7257','#c5ac89','#637d83'];
 function shelf(x,z,ang,len,tiers,high,offset){at(x,0,z,ang,()=>{rb(0,.095,0,len,.16,.71,.045,'#81715b');for(let a of [-1,1])rb(a*(len/2-.051),high*.5,0,.105,high,.76,.045,'#b78c62');box(0,high-.055,0,len,.11,.73,C.oak);
 for(let j=0;j<tiers;j++){const yy=.22+j*(high-.29)/tiers;box(0,yy,0,len-.18,.055,.63,'#98a4a0','metal');let u=-len/2+.15;const stop=len/2-.15;let i=0;while(u<stop-.08){const width=.075+.019*((i*7+j*3+offset)%5),bh=.226+.021*((i*3+j+offset)%6);if((i+2*j+offset)%9===0){u+=.115;i++;continue}const xx=u+width*.5;if(xx+width*.5>stop)break;box(xx,yy+.028+bh*.5,.126,width,bh,.275,palette[(i+4*j+offset)%palette.length]);box(xx,yy+.028+bh*.5,-.16,width,bh,.263,palette[(i+7*j+offset)%palette.length]);if(i%3===0)box(xx,yy+.15,.267,width*.61,.024,.008,'#d5c9ac');u+=width+.009;i++}}})}
 shelf(-4.68,.92,0,3.05,5,2.14,2);shelf(-4.66,-1.51,0,3.06,5,2.14,7);shelf(-3.46,-4.48,0,5.3,5,2.14,4);
 for(const [x,z,L] of [[-4.68,.92,3.05],[-4.66,-1.51,3.06],[-3.46,-4.48,5.30]]){
   for(let s of [-1,1]){box(x+s*(L/2+.004),1.66,z,.018,.29,.39,'#ddcfac');for(let j=1;j<L/1.13;j++)box(x-L/2+j*1.04,1.087,z+s*.321,.031,1.89,.042,'#dfded2','metal')}
  }
  for(let i=0;i<4;i++)linear(K,-4.05,3.159,-4.28+i*1.97,6.6);
 // Bent lounge soft seating and an angled finished column referenced as architectural vocabulary only.
 for(let i=0;i<6;i++){let ang=-.94+i*.31,x=-5.82+(opt.roam?(i<3?-.26:.26):0)+1.13*Math.sin(ang),z=3.74+.97*Math.cos(ang);at(x,0,z,ang,()=>{rb(0,.35,0,.51,.43,.66,.09,'#a6ada3');rb(0,.67,.25,.50,.30,.18,.07,'#b1b9ae')})}rod([-6.47,.02,-3.19],[-5.85,opt.roam?3.31:4.53,-3.12],.175,'#b0b6ae','matte',18);
 function book(x,z,y,s){at(x,y,z,s,()=>{box(0,.020,0,.43,.04,.31,'#796958');tri([-.21,.047,-.147],[-.21,.048,.146],[0,.09,.145],'#f6ecd7');tri([-.21,.047,-.147],[0,.09,.145],[0,.09,-.147],'#efe5d0');tri([0,.09,-.147],[0,.09,.145],[.21,.047,.146],'#e2d7bf');tri([0,.09,-.147],[.21,.047,.146],[.21,.047,-.147],'#f1e7d1')})}
 for(let [cx,z]of[[2.05,2.34],[2.32,-1.42]]){table(K,cx,z,4.36,1.36,.75);for(let b of [-1.41,0,1.41]){chair(K,cx+b,z+(opt.roam?1.06:.99),0,'#ae8866');chair(K,cx+b,z-(opt.roam?1.06:.99),Math.PI,'#ab8667')}book(cx-.79,z+.26,.808,-.2);book(cx+1.1,z-.18,.808,.25);box(cx+.31,.841,z+.27,.42,.05,.29,'#5f8177');}
 if(opt.roam)for(let x of [-3.7,1.1,5.0])box(x,3.25,-.2,.41,.06,7.8,'#566064','metal');
 for(let x of [-3.7,1.1,5.0]){linear(K,x,opt.roam?3.013:3.88,-.2,7.60,true);for(let z of [-3,2.55])rod([x,opt.roam?3.05:3.91,z],[x,opt.roam?3.32:4.36,z],.012,'#89958a','metal',5)}
 K.label(-3.24,opt.roam?2.59:3.03,-5.60,2.94,.47,'阅  览','#586359');
}
function hall(K){shell(K,25,25,9.7,'#efece6','#dfcbae',.70);auditorium28(K)}
function gym(K){shell(K,42,33,11.5,'#e9e8e1','#a88c6c',.72);gymnasium28(K)}
function canteen(K,opt={}){const {box,rb,rod,cone,ring,at,label}=K,w=18.3,d=13.8,H=opt.roam?3.36:5.1;shell(K,w,d,H,'#e9eadf','#c5ccbe',.64);
 for(let i=-5;i<=5;i++)box(i*1.52,.012,0,.012,.016,d-.15,'#aebbb0');for(let i=-4;i<=4;i++)box(0,.012,i*1.46,w-.16,.016,.015,'#b4c1b5');
 // A circular public food-service island and radial ceiling ornament. Green pedestal + white composite counter.
 if(opt.variant!=='N13'){const ox=-.96,oz=-2.44,R=2.57;cone(ox,.53,oz,R*.89,R*.93,1.00,'#36594e','matte',56);ring(ox,.20,oz,R*.923,.085,.095,'#6b8374','metal',56);cone(ox,1.075,oz,R+.07,R+.07,.154,'#f1efe3','matte',56);ring(ox,1.028,oz,R+.066,.056,.064,'#ced5c9','metal',56);
 for(let j=0;j<34;j++){let a=2*Math.PI*j/34,x=ox+Math.cos(a)*R*.923,z=oz+Math.sin(a)*R*.923;rod([x,.25,z],[x,.938,z],.022,'#607e69','matte',4)}
 for(let [a,word] of [[.15*Math.PI,'主 食'],[.49*Math.PI,'热 食'],[.84*Math.PI,'汤 档'],[1.23*Math.PI,'取 餐'],[1.70*Math.PI,'小 食']]){
  const x=ox+1.94*Math.cos(a),z=oz+1.94*Math.sin(a),yaw=Math.PI/2-a;
  at(x,0,z,yaw,()=>{box(0,1.19,0,1.11,.075,.50,'#9ba8a1','metal');for(let s of [-1,1]){rb(s*.258,1.249,0,.43,.068,.36,.066,'#ced2c5','metal');rb(s*.258,1.28,0,.35,.026,.29,.052,s<0?'#ba9e73':'#9baf75');rod([s*.48,1.20,.20],[s*.48,1.69,.11],.024,'#adbab3','metal',6)}
   box(0,1.64,.12,1.09,.12,.041,'#c4d5d0','glass');box(0,1.71,.10,1.11,.034,.09,'#a9b6ae','metal');label(0,1.48,.242,.49,.14,word,'#3c5447','#e6e8d8')})
 }
 cone(ox,1.46,oz,.75,.72,.59,'#e1e3d7','matte',32);cone(ox,1.95,oz,.29,.25,.51,'#d5d7ca','matte',24);
 const LH=opt.roam?2.935:4.30;ring(ox,LH,oz,3.20,.20,.18,'#ab8a63','matte',60);ring(ox,LH-.102,oz,3.17,.139,.031,'#fff1c7','light',60);ring(ox,LH+.10,oz,.69,.20,.18,'#8e785e','matte',40);
 for(let j=0;j<36;j++){let a=2*Math.PI*j/36;rod([ox+.72*Math.cos(a),LH+.10,oz+.72*Math.sin(a)],[ox+3.15*Math.cos(a),LH+.085,oz+3.15*Math.sin(a)],.049,'#af9372','matte',5)}
 for(let j=0;j<4;j++){let a=j*Math.PI/2;rod([ox+2.65*Math.cos(a),LH+.08,oz+2.65*Math.sin(a)],[ox+2.65*Math.cos(a),opt.roam?3.32:4.95,oz+2.65*Math.sin(a)],.018,'#7f9287','metal',5)}
 }else{
 // N13: a separate dining vocabulary, not the circular serving island of C01. Distinct prep counter and shared bench seating.
 K.rb(-.64,.50,-3.72,11.92,.95,1.32,.14,'#476756');K.rb(-.64,1.034,-3.72,12.08,.135,1.52,.13,'#ecebe0');
 for(let i=0;i<4;i++){const x=-5.1+2.98*i;K.rb(x,1.132,-3.72,2.36,.08,.80,.08,'#aab5af','metal');for(let a of [-1,0,1])K.rb(x+a*.70,1.185,-3.72,.58,.073,.55,.08,a===0?'#c59e69':'#a5ad80');for(let side of [-1,1])K.rod([x+side*1.1,1.14,-3.12],[x+side*1.1,1.66,-3.27],.026,'#8faba5','metal',6);K.box(x,1.66,-3.30,2.36,.09,.052,'#c1d2cc','glass');K.label(x,1.42,-3.076,.77,.16,['取 餐','热 菜','主 食','汤 点'][i],'#375143','#e0e5d1')}
 for(let x of [-4.89,-1.12,2.65]){K.box(x,3.085,-3.70,3.55,.15,1.81,'#b69d7c');linear(K,x,2.985,-3.39,3.07);for(let z of [-4.13,-3.13])K.rod([x,3.16,z],[x,3.31,z],.028,'#87968a','metal',5)}
 }
 for(let [x,txt]of[[-5.30,'面 点'],[-1.68,'热 食'],[2.05,'汤 档']]){box(x,2.14,-6.71,3.35,2.29,.15,'#a5b2a6');box(x,2.19,-6.62,2.99,1.58,.035,'#668279');box(x,1.36,-6.44,3.33,.106,.48,'#e5e7db');box(x,opt.roam?2.92:3.23,-6.60,3.26,.40,.08,'#78917e');label(x,opt.roam?2.92:3.23,-6.548,1.04,.24,txt,'#f3f2df')}
 panes(K,-9.0,-2.89,4.48,opt.roam?1.43:2.35,'left',opt.roam?2.13:2.98,4);
 if(opt.variant!=='N13')for(let [x,z]of[[-5.96,1.93],[-1.51,2.09],[2.91,2.19],[-5.88,4.92],[-1.46,4.94],[2.94,4.94]]){
  rb(x,.763,z,2.15,.101,.95,.09,'#e3dbbe');box(x,.365,z,.23,.70,.28,'#87948b','metal');rb(x,.079,z,1.10,.105,.50,.06,'#8c9a91','metal');for(let s of [-1,1])for(let t of [-1,1])chair(K,x+s*.55,z+t*(opt.roam?.86:.76),t===1?0:Math.PI,s===t?'#bd7753':'#97a49a','#75877b')
 }
 else for(let [x,z]of[[-4.45,.73],[3.05,.73],[-4.45,4.04],[3.05,4.04]]){
 rb(x,.762,z,4.55,.099,1.03,.10,'#caa983');for(let side of [-1,1]){box(x+side*1.65,.35,z,.22,.67,.48,'#66806f','metal');box(x+side*1.65,.058,z,1.05,.106,.69,'#849a89','metal')}
 for(let s of [-1,1]){const bz=z+s*.86;rb(x,.44,bz,4.31,.11,.41,.08,'#b28c63');for(let q of [-1,1])box(x+q*1.51,.218,bz,.17,.39,.28,'#768c7c','metal');}
 }
 for(let [x,z]of[[-5.9,3.29],[-1.5,3.6],[3.25,3.75],[6.45,-1.5]])pendant(K,x,z,opt.roam?3.33:4.59,1.15);
 // Dedicated tray return: upper drop shelf, lower mobile rack, stacks, stainless trim and legible sign.
 const tx=7.10,tz=2.8;box(tx,.62,tz,1.84,1.18,.87,'#657f6d');rb(tx,1.253,tz,2.03,.106,1.03,.07,'#d4ddd1','metal');
 for(let j=0;j<5;j++){rb(tx-.38,1.337+j*.035,tz+.07,.79,.034,.52,.065,j%2?'#a8b2a4':'#ced3bf')}
 box(tx,1.76,tz-.39,1.79,.88,.065,'#466458');label(tx,1.80,tz-.345,1.30,.28,'餐 盘 回 收','#f2eee0');for(let a of [-1,1])box(tx+a*.68,.49,tz+.453,.052,.82,.027,'#ccd4c9','metal');
 const cx=6.33,cz=4.44;for(let j=0;j<3;j++)rb(cx,.25+j*.33,cz,1.23,.064,.61,.06,'#b7c1b7','metal');for(let s of [-1,1])for(let t of [-1,1])rod([cx+s*.55,.11,cz+t*.24],[cx+s*.55,1.06,cz+t*.24],.028,'#9daea2','metal',6)
}
const FACTS={
 library:['木色端板和金属层架的矮书架','双面阅读长桌、散放的书、独立座椅','侧窗漫射采光与悬吊白线灯','斜圆柱与弧形软座'],
 hall:['三组蓝灰软席、双梯道','浅木舞台、折面白顶与圆嵌灯','上层挑台与连续双侧楼梯','金属封边与木扶手'],
 gym:['浅木拼板、蓝灰场线','蓝色移动球架与编结篮网','高低蓝橙独座、灰阶与银扶手','横跨白桁架、木格栅及侧高窗'],
 canteen:['白色台面和深绿色台座的圆形取餐岛','顶上放射木条与连续环灯、背墙窗口','橙灰分体椅、六张餐桌与圆盘灯','有堆叠餐盘和回收车的专用回收台']
};
export function buildInteriorSpecimen(T,kind,opt={}){
 if(kind==='canteen'&&opt.variant==='C01'){const x=buildGuiyuanRoom(T);floorContact24(T,x,'C01');return x;}
 if(!Object.prototype.hasOwnProperty.call(FACTS,kind))throw new Error('Unknown interior specimen: '+kind);
 const g=new T.Group();g.name='V8_INTERIOR_'+kind;const K=meshKit(T,g);K.solidPublicShell=!!opt.roam;({library,hall,gym,canteen}[kind])(K,opt);standRails(kind,K,null);if(opt.roam){const [W,D,H,frac]=({library:[15.8,11.4,3.36,.66],hall:[25,25,9.70,.76],gym:[42,33,11.50,.60],canteen:[18.3,13.8,3.36,.64]})[kind];drawEnvelope(T,K,g,publicEnvelope(kind,opt.variant));const ceiling=new T.Group();ceiling.name='V8_ROAM_CEILING';ceiling.userData.hideForCutaway=true;const CK=meshKit(T,ceiling);CK.box(0,H-.041,0,W+.14,.080,D+.12,kind==='hall'?'#edece4':'#e6e6dc');for(let z=-D/2+1.7;z<D/2-.25;z+=2.8)CK.box(0,H-.088,z,W-.1,.013,.022,'#c9cdbf');CK.finish();g.add(ceiling)}K.finish();
 const view=INTERIOR_VIEWS[kind],eye=EYES[kind];const rig=new T.Group();rig.name='V8 soft daylight / removable local rig';
 const hemi=new T.HemisphereLight(0xf4f7ff,0xe0d6c6,.72);rig.add(hemi);const dir=new T.DirectionalLight(0xfff7e7,.81);dir.position.set(-6,10,4);dir.target.position.set(0,.4,-1.5);rig.add(dir,dir.target);g.add(rig);
 g.userData.kind=kind;g.userData.view={camera:[...view.camera],target:[...view.target],fov:view.fov};g.userData.eyeView={camera:[...eye.camera],target:[...eye.target],fov:eye.fov};g.userData.features=[...FACTS[kind]];g.userData.sourceType='公开室内照片的类型参照，不对应实测平面或特定楼层';if(opt.roam){g.userData.roamVariant=opt.variant||kind;g.userData.placementProfile={entranceX:kind==='library'?-1.25:kind==='canteen'?(opt.variant==='N13'?-.4:.65):0,openFrontZ:({library:5.7,hall:12.5,gym:16.5,canteen:6.9})[kind]};if(kind==="canteen")g.userData.placementProfile.endZ=.95;if(opt.variant==='N13'){g.userData.features=['长条餐台与分档取餐窗','四张长桌和八条长凳','盘灯、餐盘回收台和回收车'];g.name='V8_INTERIOR_canteen_N13'}}g.userData.localOrigin='center of floor, y=0; open viewing face +Z';g.userData.registrable=false;if(opt.roam)floorContact24(T,g,({library:'L01',hall:'L02',gym:'W01',canteen:'N13'})[kind]);return g;
}
