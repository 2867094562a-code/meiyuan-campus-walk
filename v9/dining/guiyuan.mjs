import {sharedDining45} from './circleHall45.mjs';
// RC2: Guiyuan's named public photographs support the appearance of individual elements, never their photographed floor, spacing or quantity.
import {meshKit} from '../../v8/kit/geometry.mjs';
import {publicEnvelope,drawEnvelope} from '../../v8/kit/public-shell.mjs';
import {applyInteriorGlass} from '../glass/policy.mjs';
export const GUIYUAN_SOURCES=Object.freeze({
 E:{id:'R5-E',title:'校方迎新特辑／桂园餐厅具名外观',url:'https://hxgcx.mzwu.edu.cn/2025/0917/c450a110576/page.htm',use:'只确认圆楼与餐厅名称，不用于推断室内位置。'},
 F:{id:'R5-F',title:'校方信息工程系／粽香传廉韵 香囊寄赤诚（2025-05-30）',url:'https://xxgcx.mzwu.edu.cn/2025/0530/c1651a108390/page.htm',use:'正文点名桂园；图1、2的落地窗和木黄色椅子，末图的黑顶、盘灯、镂空球灯、白吊扇和深色窗框。'},
 G:{id:'GAME',title:'既有虚拟餐厅坐席及可回身范围',use:'只继承游戏使用功能，不代表实际家具、数量或位置。'}});
const records={
 chair:['窗边木黄色餐椅','座椅','弯木靠背、圆角独立座面和细管四腿','蜂蜜木黄 / 深灰架','R5-F/图1、2','可坐，继承原席位锚点；椅背曲率和支架推估。'],
 table:['浅色餐桌','餐桌','双T脚窄餐桌与封边','浅暖灰 / 木边 / 黑脚','GAME','给既有四席提供餐桌，桌面、支架为游戏补配。'],
 window:['落地玻璃窗','窗','窄基座、独立竖向分格','微青低透明度玻璃','R5-F/图1、2','窗面能透景、不可穿过；高度、跨数、开启方式不作实测判断。'],
 frame:['深色窗框','窗框','外框、细竖梃和上部横梃','深炭灰金属','R5-F/末图','只框定玻璃洞口，实体框不与墙体一起透明。'],
 'open-ceiling':['黑色开放顶棚','天花','可见梁腹、吊杆、管线与暗色楼板底','炭黑、暖灰黑','R5-F/末图','游戏化开放顶棚；非实景管线布置图。'],
 'disc-pendant':['圆盘吊灯','灯具','薄盘双圈与吊杆','米白漫射罩 / 暗色上盖','R5-F/末图','圆形吊灯类别有据；尺寸和布置推估。'],
 'globe-pendant':['金色镂空球形吊灯','灯具','经线细笼、交叠斜圈与可见中央灯芯','拉丝金 / 暖白','R5-F/末图','依据末图球形镂空轮廓；非四宫格的交叉线条灯。'],
 fan:['白色吊扇','吊扇','三叶渐宽翼片、吊杆与圆形电机仓','哑白 / 珍珠灰','R5-F/末图','观察支持白色吊扇，叶数与规格为游戏推估。']};
export const GUIYUAN_ASSETS=Object.freeze(Object.fromEntries(Object.entries(records).map(([key,[title,category,geometryVariant,materialVariant,sourceId,usage]])=>[key,{key:'guiyuan.'+key,localKey:key,title,category,geometryVariant,materialVariant,sourceId,usage}])));
export const GUIYUAN_TABLES=Object.freeze([[-5.96,1.82],[-1.51,1.82],[2.91,1.82],[-5.88,5.10],[-1.46,5.10],[2.94,5.10]]);
export const GUIYUAN_VIEW=Object.freeze({camera:[6.55,1.66,5.28],target:[-4.7,1.95,1.74],fov:66});
const cs=(n)=>Math.cos(n),sn=(n)=>Math.sin(n),TAU=Math.PI*2;
const fresh=(T,key)=>{const g=new T.Group();g.name='桂园 / '+GUIYUAN_ASSETS[key].title;g.userData.catalogAsset={...GUIYUAN_ASSETS[key]};g.userData.guiyuanKey=key;return g};
function glass(T,G,w,h){const m=new T.Mesh(new T.BoxGeometry(w,h,.018),new T.MeshBasicMaterial({color:0xb7d3d0,transparent:true,opacity:.145,side:T.FrontSide,depthWrite:false}));m.name='嵌入式玻璃 · 桂园落地窗';m.userData.component='glass';G.add(m);applyInteriorGlass(T,G)}
function windowKit(T,key,{w=4.15,h=2.86,n=3}={}){const g=fresh(T,key);if(key==='window'){const div=(w-.12)/n;for(let j=0;j<n;j++){let q=new T.Group();q.position.x=-w/2+.06+(j+.5)*div;glass(T,q,div-(n>1?.038:0),h-.12);g.add(q)}return g}
 const k=meshKit(T,g),c='#323736',side='#414744',th=.072;for(let t of [-1,1]){k.box(t*(w/2-.030),0,0,.06,h,.105,c,'metal');k.box(0,t*(h/2-.030),0,w-.12,.060,.105,c,'metal');}
 const span=w-.12;for(let j=1;j<n;j++)k.box(-span/2+span*j/n,0,0,.049,h-.12,.094,c,'metal');k.box(0,-(h/2-.06)+(h-.12)*.26,0,w-.12,.042,th,side,'metal');k.finish();return g}
function prot(T,key,winOpts){if(!GUIYUAN_ASSETS[key])throw Error('Unknown Guiyuan public decoration '+key);if(['window','frame'].includes(key))return windowKit(T,key,winOpts);
 const g=fresh(T,key),k=meshKit(T,g),{box,rb,rod,ring,cone,tri,q,at}=k;
 if(key==='chair'){const honey=winOpts?.cool?'#969d9d':winOpts?.orange?'#d28146':'#c7994b',edge='#aa7737',metal='#55564f';rb(0,.460,0,.473,.043,.457,.072,honey);rb(0,.435,0,.449,.019,.437,.059,edge);
  for(const s of [-1,1])for(const t of [-1,1]){rod([s*.192,.420,t*.165],[s*.219,.032,t*.200],.016,metal,'metal',7);cone(s*.219,.022,t*.2,.018,.017,.023,'#44443c','matte',8)}
  for(const s of [-1,1])rod([s*.174,.417,.153],[s*.174,.737,.172],.015,metal,'metal',7);
  for(let i=0;i<8;i++){const A=-1+i/4,B=A+.25,P=(u,up,front)=>[u*.228,up?.875-.032*u*u:.596+.028*u*u,.195-.042*u*u+(up?.017:0)+(front?0:.025)];q(P(A,0,1),P(A,1,1),P(B,1,1),P(B,0,1),honey);q(P(A,0,0),P(B,0,0),P(B,1,0),P(A,1,0),'#bd8c43');q(P(A,1,1),P(A,1,0),P(B,1,0),P(B,1,1),'#d9b169');q(P(A,0,1),P(B,0,1),P(B,0,0),P(A,0,0),edge);if(i===0||i===7){let U=i?B:A;q(P(U,0,0),P(U,1,0),P(U,1,1),P(U,0,1),edge)}}}
 if(key==='table'){// Single top skin: pale inset and thin oak rim meet edge-to-edge. No wood top behind the pale face.
  const rr=(w,d,r)=>{const A=[];for(const [x,z,angle]of [[w/2-r,d/2-r,0],[-w/2+r,d/2-r,90],[-w/2+r,-d/2+r,180],[w/2-r,-d/2+r,270]])for(let j=0;j<=3;j++){const a=(angle+j*30)*Math.PI/180;A.push([x+r*cs(a),z+r*sn(a)])}return A},outside=rr(2.15,.95,.070),inside=rr(2.14,.94,.067),hi=.814,lo=.7425,pt=(a,y)=>[a[0],y,a[1]];
  for(let i=0;i<outside.length;i++){let j=(i+1)%outside.length,A=outside[i],B=outside[j],I=inside[i],J=inside[j];q(pt(A,lo),pt(A,hi),pt(B,hi),pt(B,lo),'#b28958');q(pt(A,hi),pt(I,hi),pt(J,hi),pt(B,hi),'#b28958');tri([0,hi,0],pt(J,hi),pt(I,hi),'#ded3af');tri([0,lo,0],pt(A,lo),pt(B,lo),'#b28958')}for(let s of [-1,1]){box(s*.702,.39,0,.074,.75,.075,'#454a45','metal');rb(s*.702,.045,0,.13,.052,.68,.045,'#555a54','metal');box(s*.702,.727,0,.095,.045,.63,'#54594f','metal')}box(0,.708,0,1.51,.06,.06,'#5d6258','metal')}
 if(key==='open-ceiling'){box(0,-.021,0,18.42,.042,13.90,'#303333');for(let i=-4;i<=4;i++){const x=i*2.04;box(x,-.081,0,.075,.115,13.83,'#424745','metal');box(x,-.14,0,.140,.025,13.83,'#383c3a','metal')}
  for(let j=-2;j<=2;j++)box(0,-.168,j*2.39,18.28,.068,.088,'#333837','metal');
  for(let i=0;i<3;i++)rod([-8.91,-.23,-5.29+i*.17],[8.91,-.23,-5.29+i*.17],i===0?.06:.035,'#555a55','metal',8);
  for(let i=-3;i<=3;i++){rod([i*2.19,-.03,-5.15],[i*2.19,-.291,-5.15],.012,'#858b80','metal');box(i*2.19,-.289,-5.13,.040,.023,.54,'#73796f','metal')}}
 if(key==='disc-pendant'){cone(0,-.036,0,.058,.078,.072,'#494c48','metal',18);rod([0,-.036,0],[0,-.391,0],.010,'#414541','metal',6);cone(0,-.408,0,.368,.132,.090,'#c0c4b8','metal',40);ring(0,-.448,0,.354,.033,.031,'#ebe8db','metal',40);cone(0,-.459,0,.346,.346,.012,'#fff3d6','light',40);}
 if(key==='globe-pendant'){const y=-.61,rr=.315,brass='#b58c40',b2='#d1a953';cone(0,-.022,0,.059,.075,.044,'#655744','metal',12);rod([0,-.015,0],[0,y+rr+.024,0],.011,'#716247','metal',6);cone(0,y+.303,0,.059,.037,.074,b2,'metal',12);
  for(let i=0;i<10;i++){let lon=i*TAU/10;const p=a=>[rr*cs(a)*cs(lon),y+rr*sn(a),rr*cs(a)*sn(lon)];for(let j=0;j<10;j++)rod(p(-1.45+j*.29),p(-1.45+(j+1)*.29),.0075,i%2?brass:b2,'metal',5)}
  for(const t of [-.67,0,.67])ring(0,y+rr*sn(t),0,rr*cs(t),.013,.013,b2,'metal',36);
  for(const sg of [-1,1]){const p=a=>[rr*cs(a),y+sg*rr*.63*sn(a),rr*.7766*sn(a)];for(let j=0;j<28;j++)rod(p(j*TAU/28),p((j+1)*TAU/28),.008,brass,'metal',5)}
  cone(0,y+.130,0,.041,.030,.065,'#8b723c','metal',12);const b=new T.Mesh(new T.SphereGeometry(.079,14,10),new T.MeshBasicMaterial({color:0xffe5a7}));b.name='球笼内灯芯';b.position.y=y+.027;g.add(b)}
 if(key==='fan'){const ivory='#e4e5d9';cone(0,-.023,0,.12,.105,.046,'#dddfd4','metal',20);rod([0,-.05,0],[0,-.255,0],.028,'#c6cbc2','metal',8);cone(0,-.27,0,.17,.12,.10,ivory,'metal',28);cone(0,-.337,0,.122,.165,.055,'#dedfd2','matte',28);cone(0,-.372,0,.054,.09,.030,'#b3bbae','metal',20);
  for(let i=0;i<3;i++)at(0,0,0,.49+i*TAU/3,()=>{const p=[[.105,-.329,-.038],[.29,-.321,-.074],[.687,-.308,-.031],[.816,-.301,.024],[.809,-.309,.079],[.711,-.330,.122],[.316,-.348,.076],[.116,-.347,.032]],low=x=>[x[0],x[1]-.015,x[2]];for(let j=1;j<p.length-1;j++){tri(p[0],p[j],p[j+1],ivory);tri(low(p[0]),low(p[j+1]),low(p[j]),'#d7dbcf')}for(let j=0;j<p.length;j++){let a=p[j],b=p[(j+1)%p.length];q(a,b,low(b),low(a),'#d0d6ca')}})}
 k.finish();return g}
export function buildGuiyuanPrototype(T,key,opt={}){return prot(T,key,opt)}
export function buildGuiyuanRoom(T){const E=publicEnvelope('canteen','C01'),g=new T.Group();g.name='RC2_桂园_窗边就餐样板';g.userData.guiyuan=true;
 const k=meshKit(T,g),cache=new Map(),counts={},put=(key,x,y,z,a=0,opt={},parent=g)=>{const ck=key+JSON.stringify(opt);if(!cache.has(ck))cache.set(ck,prot(T,key,opt));const o=cache.get(ck).clone(true);o.position.set(x,y,z);o.rotation.y=a;o.userData.guiyuanInstance=1+(counts[key]||0);counts[key]=o.userData.guiyuanInstance;parent.add(o);return o};
 // A single tiled finish with real, abutting grout faces. Full opaque backer below individual tiles used to be just 0.5 mm beneath them.
 const pad='#aba99c',floor=(x0,z0,x1,z1,c)=>k.q([x0,0,z0],[x0,0,z1],[x1,0,z1],[x1,0,z0],c),bottom=-.2775,edge=[[-9.27,-7.005],[-9.27,7.005],[9.27,7.005],[9.27,-7.005]];
 for(let i=0;i<4;i++){const [x,z]=edge[i],[X,Z]=edge[(i+1)%4];k.q([x,bottom,z],[x,0,z],[X,0,Z],[X,bottom,Z],pad)}k.q([-9.27,bottom,-7.005],[9.27,bottom,-7.005],[9.27,bottom,7.005],[-9.27,bottom,7.005],pad);
 floor(-9.27,-7.005,9.27,-6.9,pad);floor(-9.27,6.9,9.27,7.005,pad);floor(-9.27,-6.9,-9.15,6.9,pad);floor(9.15,-6.9,9.27,6.9,pad);
 const W=18.3/16,D=13.8/12,joint=.004;for(let j=0;j<12;j++){const z=-6.9+j*D,Z=z+D;floor(-9.15,z,9.15,z+joint,pad);floor(-9.15,Z-joint,9.15,Z,pad);
 for(let i=0;i<16;i++){const x=-9.15+i*W,X=x+W;floor(x,z+joint,x+joint,Z-joint,pad);floor(X-joint,z+joint,X,Z-joint,pad);floor(x+joint,z+joint,X-joint,Z-joint,['#c8c7b8','#cbc9bb','#c7c5b7'][(i*5+j*7)%3])}}
 for(const [x,z] of [[-3.78,-1.57],[4.73,-1.62]]){
   k.box(x,1.645,z,.55,3.29,.55,'#b5a380');k.box(x,.146,z,.61,.292,.61,'#60584c');
   for(let i=0;i<4;i++)k.box(x,.45+i*.66,z,.562,.012,.562,'#887d68')
  }
  for(let x of [-7.2,-2.8,1.6,6])k.box(x,3.19,-.3,.17,.22,12.7,'#2b2c2b','metal');
  sharedDining45(k,null);
  const frameRoles=new Set(['window-jamb','window-head','window-sill-frame','mullion','transom','embedded-glass']);drawEnvelope(T,k,g,{...E,boxes:E.boxes.filter(q=>!frameRoles.has(q.role))});k.finish();
 for(const hole of E.holes.filter(q=>q.type==='window')){const side=hole.face==='left'||hole.face==='right',n=1+E.boxes.filter(b=>b.side===hole.face&&b.role==='mullion'&&Math.abs((side?b.z:b.x)-hole.u)<hole.w/2).length;const x=side?(hole.face==='left'?-E.width/2:E.width/2):hole.u,z=side?hole.u:(hole.face==='back'?-E.depth/2:E.depth/2),y=(hole.y1+hole.y0)/2,opts={w:hole.w,h:hole.y1-hole.y0,n};for(const key of ['window','frame'])put(key,x,y,z,side?Math.PI/2:0,opts)}
 for(const [i,[x,z]] of GUIYUAN_TABLES.entries()){put('table',x,0,z);for(let s of [-1,1])for(let t of [-1,1])put('chair',x+s*.55,0,z+t*.86,t>0?0:Math.PI,{cool:i%3===1&&s<0,orange:t===1}).userData.restId='meal-chair-'+(i+1)+'-'+s+'-'+t}
 const ceiling=new T.Group();ceiling.name='V8_ROAM_CEILING';ceiling.userData.hideForCutaway=true;put('open-ceiling',0,3.36,0,0,{},ceiling);g.add(ceiling);
 for(const [x,z] of [[-6.13,3.42],[-1.63,3.48],[2.94,3.48],[-4.6,-3],[3,-3]])put('disc-pendant',x,3.24,z);
 for(const [x,z] of [[-5.8,.03],[-5.18,.1],[-4.56,.03],[.55,-1.58],[5.20,.44]])put('globe-pendant',x,3.23,z);
 for(const [x,z] of [[-3.78,1.78],[1.30,4.9],[.4,-4.0]])put('fan',x,3.206,z);
 const lights=new T.Group();lights.name='V8 soft daylight / removable local rig';const hemi=new T.HemisphereLight(0xf3f6ff,0xe1d5b7,.86);lights.add(hemi);const d=new T.DirectionalLight(0xfff4db,.74);d.position.set(-6,8,5);d.target.position.set(.4,0,-1.5);lights.add(d,d.target);g.add(lights);
 Object.assign(g.userData,{scope:'桂园弧窗与黑顶就餐区的局部对应。内部排列和数量为游戏适配。',kind:'canteen',sourceType:'校方具名活动局部装修（R5-F），非实测平面',sourceIds:['R5-E','R5-F','GAME'],counts,features:Object.values(GUIYUAN_ASSETS).map(a=>a.title),roamVariant:'C01',view:{camera:[12,8.5,18],target:[0,1.4,0],fov:48},eyeView:GUIYUAN_VIEW,placementProfile:{entranceX:.65,openFrontZ:6.9,endZ:.95},registrable:false,localOrigin:'game room; floor y=0'});return g}
