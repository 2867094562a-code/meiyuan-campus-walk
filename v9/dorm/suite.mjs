import {attachZone34} from '../../volume34.mjs';
import {floorContact24} from '../../v8/kit/contact24.mjs';
import {curtainsFor,hangLinen} from './linen.mjs';
// Generic residence exhibit: no real room identifiers, occupants, floorplans or routes.
import {meshKit} from '../../v8/kit/geometry.mjs';
import {BALCONY_STUDIES,buildBalconyDeck} from './balcony.mjs';
export {BALCONY_STUDIES};
import {SANITARY_ASSETS,createSanitaryPod,buildSanitaryAsset} from './sanitary.mjs';
const clamp=(a,l,h)=>Math.max(l,Math.min(h,a));const C={cream:'#e5e4d7',oak:'#bb9770',veneer:'#c5a37b',edge:'#967958',frame:'#e1e3dc',steel:'#89958e',desk:'#c7a780',tile:'#c3c3b7',chair:'#929e99',dark:'#596963'};
export const STUDENT_SHELL23={width:4.08,depth:9.2,chair:0.724,ceiling:3.1};
export const DORM_LIMITS=Object.freeze({student:{width:4.08,depth:8.4,ceilingHeight:2.80},teacher:{width:4.8,depth:5.2,ceilingHeight:2.52}});
// Static game furniture, not a working appliance. Photo _008 establishes the split-unit type
// and louvers; _001 shows a high wall mount. Dimensions/detailed fitting are illustrative only.
function wallAirUnit(T){
 const g=new T.Group(),k=meshKit(T,g),neutral='#fdfdfa',flank='#f1f4f1',slot='#88928f';
 g.name='壁挂分体空调室内机 · 静态';g.userData.catalogAsset={...DORM_ASSETS['wall-ac']};
 g.userData.geometryBasis={sources:['学生宿舍_008.jpg','学生宿舍_001.png'],estimated:true,
   nominal:[.82,.30,.20],components:['挂板','弧面浅色机壳','侧盖','出风百叶','进风栅']};
 k.box(0,0,.014,.56,.16,.024,'#a7b0a7','metal');
 k.rb(0,-.005,.097,.82,.283,.166,.055,flank);k.rb(0,.031,.142,.773,.188,.111,.037,neutral);
 k.rb(0,-.085,.169,.724,.069,.069,.020,slot);
 for(let j=0;j<2;j++)k.rb(0,-.074-j*.026,.187,.713,.018,.039,.007,'#cad1ca');
 for(const s of [-1,1])k.rb(s*.397,-.008,.103,.023,.227,.125,.010,'#d6dbd5');
 for(let j=0;j<4;j++)k.box(0,.135,.052+j*.021,.684,.004,.006,'#b2bcb4');
 k.box(.315,.012,.198,.011,.003,.003,'#9ab5aa');k.finish();
 g.traverse(n=>{if(n.material?.isMeshStandardMaterial){n.material.roughness=.6;n.material.emissive.setRGB(.053,.055,.053)}});
 return g;
}
export function buildDormSuite(T,o={}){
 const teacher=o.variant==='teacher'||o.kind==='teacher'||o.suiteType==='teacher',limits=teacher?DORM_LIMITS.teacher:DORM_LIMITS.student,
 W=Number(o.width??(teacher?5.4:STUDENT_SHELL23.width)),D=Number(o.depth??(teacher?6.4:9.2)),H=Number(o.ceilingHeight??3.10);
 if(![W,D,H].every(Number.isFinite)||W<limits.width-.0001||D<limits.depth-.0001||H<limits.ceilingHeight-.0001)throw new RangeError('DORM_FULL_SCALE '+(teacher?'teacher':'student')+' requires '+limits.width+' × '+limits.depth+' m and '+limits.ceilingHeight+' m headroom');
 const withSan=o.washSuite===true&&!teacher&&!o.__balconyOnly&&!o.__catalogOnly;
 const balconyType=o.balcony?.type??(teacher?'teacher':null),study=BALCONY_STUDIES[balconyType]||null;if(balconyType&&(!study||study.role!==(teacher?'teacher':'student')))throw RangeError('balcony exhibit role mismatch');
 const only=o.__catalogOnly||null,catalogBal=o.__balconyOnly===true;let phase='shell',sub=null;const g=new T.Group(),realKit=meshKit(T,g);
 const K=(only||catalogBal)?new Proxy(realKit,{get(t,k){if(typeof t[k]!=='function'||k==='at'||k==='finish')return t[k];return (...args)=>{if(phase===only||only&&sub===only||catalogBal&&phase==='balcony-divider')return t[k](...args)}}}):realKit,hw=W/2,fr=D/2,bk=-fr,th=.18,acc=typeof o.accent==='string'&&/^#[a-f0-9]{6}$/i.test(o.accent)?o.accent:'#84998b',
 bx=clamp(Number(o.balcony?.aisleX??study?.doorX)||0,-Math.min(.40,Math.max(0,(W-4.8)/4)),Math.min(.40,Math.max(0,(W-4.8)/4))),
 bDepth=clamp(Number(o.balcony?.depth??study?.depth)||1.36,1.31,Math.min(1.65,D-(teacher?3.70:7.04))), B=bk+bDepth,role=teacher?'教师公寓类型样板':'六人间上床下桌类型样板',colliders=[],supports=[],seats=[],beds=[],doors=[],portals=[],roles=[],glasses=[];
 let serial=0;const block=(id,x,z,w,d,y0,y1,yaw=0)=>{colliders.push({id,shape:'box',x,z,w,d,y0,y1,yaw});return id};
 const stone=(id,x,y,z,w,h,d,color,mat='matte',collision=true)=>{K.box(x,y,z,w,h,d,color,mat);if(collision)block(id,x,z,w,d,y-h/2,y+h/2);return id};
 const surf=(id,x,z,w,d,y)=>supports.push({id,shape:'box',x,z,w,d,y,baseY:0});
 const pane=(id,x,y,z,w,h,d)=>{glasses.push([x,y,z,w,h,d]);block(id,x,z,w,d,y-h/2,y+h/2)};
 const addDoor=(id,title,x,z,w,h,style,sign)=>{let t=style==='glazed'?.037:.047,g0=new T.Group();g0.name=title+' · 转轴';g0.position.set(x-w/2,0,z);const Dk=meshKit(T,g0);
  if(style==='glazed'){const q=.063;for(const xx of [q/2,w-q/2])Dk.box(xx,h/2,0,q,h,t,'#87968d','metal');Dk.box(w/2,h-q/2,0,w-2*q,q,t,'#9ba99e','metal');Dk.box(w/2,.23,0,w-2*q,.46,t,'#a9b5a7','metal');Dk.box(w/2,1.04,0,w-2*q,.043,t,'#92a197','metal');const mat=new T.MeshBasicMaterial({color:'#bed6ce',transparent:true,opacity:.18,depthWrite:false});const gl=new T.Mesh(new T.BoxGeometry(w-2*q,h-.46-q,.014),mat);gl.position.set(w/2,.46+(h-.46-q)/2,0);g0.add(gl)}
  else{Dk.rb(w/2,h/2,0,w,h,t,.014,'#aab4ac');Dk.box(w/2,.21,t/2+.002,w-.095,.32,.006,'#a0aaa2')}
  for(const sy of [-1,1]){Dk.box(w-.105,.994,sy*(t/2+.019),.035,.14,.035,C.steel,'metal');Dk.rod([w-.105,1.02,sy*(t/2+.05)],[w-.217,1.02,sy*(t/2+.05)],.018,C.steel,'metal',8)}
  for(const yy of [.24,h-.27])Dk.rod([.016,yy-.057,0],[.016,yy+.057,0],.020,C.steel,'metal',9);Dk.finish();g0.userData.catalogAsset={key:'dorm.door.'+style,title,category:'房门',geometryVariant:'单扇铰链 · '+style,materialVariant:style==='glazed'?'铝色框 / 玻璃':'灰绿色漆面'};g.add(g0);
  const opened=o.doorsOpen!==false;g0.rotation.y=opened?sign*Math.PI/2:0;
  const hx=x-w/2;doors.push({id,label:title,hinge:[hx,0,z],to:[hx+w,z],closedDir:[1,0],closedYaw:0,openYaw:sign*Math.PI/2,width:w,height:h,thickness:t,style,swing:'both',leaf:g0,open:opened,initialOpen:opened,center:[x,z],approaches:[[x,z+.77],[x,z-.77]],colliderAt(yaw){return {id:id+'-leaf',shape:'box',x:hx+(w/2)*Math.cos(yaw),z:z-(w/2)*Math.sin(yaw),w,d:t,y0:0,y1:h,yaw}}})
 };
 const doorCut=(tag,zc,xx,ww,head,bal=false)=>{const lo=-hw+th,hi=hw-th,cut=ww+.128,a=xx-cut/2,b=xx+cut/2;for(const [ss,l,r] of [[0,lo,a],[1,b,hi]]){const wide=r-l,m=(l+r)/2;
  if(!bal||wide<.72)stone(tag+'-pier-'+ss,m,H/2,zc,wide,H,th,C.cream);
  else {const wi=wide-.26,sill=study?.sills?.[ss]??.87,top=Math.min(H-.29,2.34);for(const s of [-1,1])stone(tag+'-reveal-'+ss+s,m+s*(wide-.13)/2,H/2,zc,.13,H,th,C.cream);stone(tag+'-base-'+ss,m,sill/2,zc,wi,sill,th,C.cream);stone(tag+'-lint-'+ss,m,(H+top)/2,zc,wi,H-top,th,C.cream);
   for(const k of [-1,1]){for(const side of [-1,1])stone(tag+'-win-u-'+ss+k+side,m+side*(wi-.048)/2,(sill+top)/2,zc+k*(th/2-.016),.048,top-sill,.032,C.frame,'metal');
      for(const yy of [sill+.025,top-.025])stone(tag+'-win-frame-'+ss+k+yy,m,yy,zc+k*(th/2-.016),wi-.096,.05,.032,C.frame,'metal');}
   if(study&&(balconyType==='student-b'||balconyType==='teacher'&&ss===0)){const rails=balconyType==='student-b'&&ss===1?2:1;for(let j=1;j<=rails;j++)stone(tag+'-subsash-'+ss+j,m-wi/2+wi*j/(1+rails),(sill+top)/2,zc,.041,top-sill,.061,balconyType==='teacher'?'#65756c':'#7d8d81','metal')}
   pane(tag+'-glass-'+ss,m,(sill+top)/2,zc,wi-.093,top-sill-.10,.018);stone(tag+'-sill-'+ss,m,sill-.025,zc,wi+.045,.07,th+.06,'#c4cabc');}}
  if(!teacher&&!bal&&H-head>.52){
   const ya=head+.095,yb=Math.min(H-.18,ya+.371);
   stone(tag+'-sill23',xx,(head+ya)/2,zc,cut,ya-head,th,C.cream);
   stone(tag+'-head',xx,(H+yb)/2,zc,cut,H-yb,th,C.cream);
   for(const side of [-1,1])stone(tag+'-side23'+side,xx+side*(cut-.045)/2,(ya+yb)/2,zc,.045,yb-ya,.106,C.dark,'metal');
   for(const yy of [ya+.023,yb-.023])stone(tag+'-rail23'+yy,xx,yy,zc,cut-.091,.045,.106,C.dark,'metal');
   pane(tag+'-fanlight',xx,(ya+yb)/2,zc,cut-.093,yb-ya-.092,.019);
  }else stone(tag+'-head',xx,(H+head)/2,zc,cut,H-head,th,C.cream);for(const s of [-1,1])for(const k of [-1,1])stone(tag+'-frame-'+s+'-'+k,xx+s*(cut-.042)/2,head/2,zc+k*(th/2-.017),.042,head,.034,'#94a198','metal');
  stone(tag+'-head-jamb',xx,head-.022,zc,cut-.084,.044,th-.012,'#a4afa7','metal');
 };
 const linen=teacher||only||catalogBal?[]:curtainsFor(o.gameKey||'sample');
 // Separate the seeded fabrics so all numbered game suites share the stationary furniture field.
 const folds34=linen.length?new T.Group():null,clothBatch34=folds34?meshKit(T,folds34):null;
 if(folds34)folds34.name='床帘 · 虚拟布料变化';
 const gameNumber=o.gameNumber||null;
 // Private exhibit objects remain on the room side of the front wall, never in a hallway.
 let mix41=2166136261;
 for(const c of String(o.gameKey||'sample'))mix41=Math.imul(mix41^c.charCodeAt(0),16777619);
 const hasRack41=!!(!teacher&&!only&&!catalogBal&&o.gameKey&&(mix41>>>0)%5<2);
 if(hasRack41){
   const x=-1.371,z=fr-th-.143;
   block('shoe-shelf41',x,z,.60,.253,0,.64);
   for(const j of [-1,1])K.box(x+j*.29,.32,z,.020,.64,.253,'#bea178');
   for(const y of [.067,.249,.431,.629])K.box(x,y,z,.56,.020,.25,'#d3b68c');
   K.box(x,.334,z+.117,.56,.564,.009,'#a58b69')
 }
 if(gameNumber){
  K.box(.858,1.57,fr+.012,.404,.216,.024,'#c5c2b5','metal');
  K.label(.858,1.586,fr+.026,.388,.155,gameNumber,'#fffaf0','#305350');
  K.label(.858,1.490,fr+.026,.388,.039,'游戏门牌','#fffaf0','#305350');
 }
 const entryWidth=teacher?1.18:.968,balWidth=study?.doorW??1.04,head=Math.min(H-.28,2.20);
 stone('room-floor',0,-.055,(B+fr)/2,W,.11,fr-B,teacher?'#bdbeb3':'#dad9cf','matte',false);surf('room-floor',0,(B+fr)/2,W,fr-B,0);
 if(!study){stone('balcony-slab',0,-.055,(bk+B)/2,W,.11,bDepth,'#aeb7ac','matte',false);surf('balcony-deck',0,(bk+B)/2,W,bDepth,0);}
 if(teacher)for(let x=-hw+.5;x<hw;x+=.68)K.box(x,.001,(B+fr)/2,.008,.004,fr-B-.12,'#abb1a4');
 if(teacher)for(let z=B+.35;z<fr-.1;z+=.70)K.box(0,.0016,z,W-.17,.004,.008,'#abb1a4');
 if(!study)for(let x=-hw+.32;x<hw-.13;x+=.34)K.box(x,.001,(B+bk)/2,.006,.003,bDepth-.10,'#9ca79b');
 for(let s of [-1,1]){const xx=s*(hw-th/2);stone('sidewall-'+s,xx,H/2,(B+fr)/2,th,H,fr-B,C.cream);if(!study){if(s===1&&withSan){for(const q of [bk+.053,B-.053])stone('bal-connection-jamb-'+q,xx,.55,q,th,1.10,.106,'#ccd2c6')}else stone('balcony-return-'+s,xx,.55,(bk+B)/2,th,1.10,bDepth,'#ccd2c6')}}
 if(!teacher){
  for(const j of [-1,1]){
   K.box(j*(hw-.189),.071,(B+fr)*.5,.018,.142,fr-B-.37,'#a6a291');
   K.box(j*(hw-1.122),H-.082,(B+fr)*.5,.019,.019,fr-B-.372,'#c3c4bc','metal')
  }
 }
 let balconyDeck=null;if(study){balconyDeck=buildBalconyDeck(T,balconyType,{width:W,back:bk,depth:bDepth,height:H,wall:th,washAccess:withSan});g.add(balconyDeck.group);colliders.push(...balconyDeck.colliders);supports.push(...balconyDeck.supports)}else{const rearZ=bk+.075;stone('balcony-kick',0,.12,rearZ,W-2*th,.24,.135,'#b7c0b4');for(let y of [.31,1.10])K.box(0,y,rearZ,W-2*th,.055,.074,C.steel,'metal');let rn=Math.ceil((W-2*th)/.14);
 for(let j=0;j<=rn;j++)K.box(-hw+th+j*(W-2*th)/rn,.70,rearZ,.025,.82,.038,C.steel,'metal');block('balcony-guard',0,rearZ,W-2*th,.105,.23,1.135);}
 doorCut('entry',fr-th/2,0,entryWidth,head);if(catalogBal)phase='balcony-divider';doorCut('balcony-divider',B,bx,balWidth,head,true);if(catalogBal)phase='shell';
 addDoor('suite-entry','样板房门',0,fr-th/2,entryWidth,head-.070,'paint',1);
 addDoor('suite-balcony','内收阳台门',bx,B,balWidth,head-.070,'glazed',1);
 if(!teacher&&!only&&!catalogBal){
   const ht=Math.min(2.492,H-.232);
   K.rod([-.90*hw,ht+.027,B+.172],[.90*hw,ht+.027,B+.172],.017,'#66696d','metal',8);
   for(const s of [-1,1])for(let j=0;j<13;j++){
     const x=s*(.845+.030*j),z=B+.17+.025*Math.cos(j*1.59);
     const a=ht-.067+.015*Math.cos(j*1.159);
     K.rb(x,ht-a/2,z,.044,a,.058,.018,['#86888a','#9c9e9e','#828689','#74777c'][j%4]);
     if(j%3===0)K.box(x,ht+.008,z,.019,.052,.022,'#888c8f','metal')
   }
 }
 const roof=new T.Group();roof.name='V8_ROAM_CEILING';roof.userData.hideForCutaway=true;const R=meshKit(T,roof);R.box(0,H-.036,(B+fr)/2,W-.014,.072,fr-B,'#e1e3d8');R.finish();g.add(roof);block('ceiling',0,(B+fr)/2,W-.014,fr-B,H-.072,H);
 for(const z of [B+(fr-B)*.28,B+(fr-B)*.70]){K.box(0,H-.129,z,1.02,.074,.178,C.frame,'metal');K.box(0,H-.172,z,.93,.012,.12,'#fffaf0','light')}
 if(!teacher&&!only){
  const ac=wallAirUnit(T);ac.position.set(.075,H-.34,B+th/2+.002);g.add(ac);
  block('student-wall-ac',.075,B+th/2+.105,.823,.208,H-.492,H-.196);
 }
 if(!teacher){sub='ceiling-fan';let fz=B+(fr-B)*.50;K.rod([0,H-.07,fz],[0,H-.23,fz],.028,C.steel,'metal',8);K.cone(0,H-.25,fz,.088,.08,.091,'#8ba4a7','matte',14);for(let j=0;j<3;j++)K.at(0,H-.275,fz,j*Math.PI*2/3,()=>K.rb(.215,0,0,.32,.031,.105,.04,'#bed0c8'));sub=null}
 function chair(id,xx,zz,yaw){K.at(xx,0,zz,yaw,()=>{
  K.rb(0,.426,0,.45,.065,.44,.055,C.chair);K.rb(0,.713,.178,.446,.285,.065,.039,C.chair);
  for(let a of [-1,1]){K.rod([a*.165,.39,.147],[a*.185,.81,.20],.019,C.steel,'metal',6);for(let b of [-1,1]){
    K.rod([a*.163,.40,b*.15],[a*.18,.028,b*.19],.022,C.steel,'metal',6);
    K.box(a*.18,.018,b*.19,.049,.036,.049,'#47514d','matte')
  }}
 });return block(id,xx,zz,.455,.46,0,.86,yaw)}
 const woodColors=['#cfa776','#c9a378','#cfaa79'];const colors=['#a6b4a9','#aaa99a','#9aaeb3','#a6ada3','#b1a391','#acb9aa'];
 function unit(s,cz,i){phase=i===1?'loft-bed-desk':'unselected';
  const yaw=-s*Math.PI/2,cs=Math.cos(yaw),sn=Math.sin(yaw),cx=s*(hw-th-.528),P=(u,v)=>[cx+cs*u+sn*v,cz-sn*u+cs*v],bed='r0-bed-'+i,ch='r0-chair-'+i;
  const mb=(id,u,y,v,w,h,d,col,mat='matte',solid=true)=>{K.box(u,y,v,w,h,d,col,mat);if(solid){const [X,Z]=P(u,v);block(id,X,Z,w,d,y-h/2,y+h/2,yaw)}};
  const top=1.765,deckBottom=1.584,deskHeight=.759,shelf=woodColors[(i-1)%3],gu=.625,gw=.686;
  K.at(cx,0,cz,yaw,()=>{
    for(let a of [-1,1])for(let b of [-1,1])mb(bed+'-post-'+a+b,a*1.017,.988,b*.47,.044,1.976,.044,C.frame,'metal');
    mb(bed+'-deck',0,deckBottom+.045,0,2.056,.09,.966,C.frame,'metal');mb(bed+'-ply',0,1.669,0,2.008,.048,.918,woodColors[0]);
    K.rb(0,1.724,-.003,2.0,.082,.90,.045,'#d9d8c6');K.rb(-.771,1.824,-.004,.408,.125,.62,.07,'#e4e4d6');K.rb(.08,1.785,-.008,.93,.040,.85,.05,colors[i-1]);
    // On the aisle side the metal/wood guard stops at both sides of the ladder opening.
    for(const [j,l,r]of [[0,-1.008,gu-gw/2-.015],[1,gu+gw/2+.015,1.008]])if(r>l+.018){
     mb(bed+'-guardface-'+j,(l+r)/2,1.885,.463,r-l,.155,.056,shelf);mb(bed+'-guardrail-'+j,(l+r)/2,2.023,.469,r-l,.040,.041,C.frame,'metal');
     if(r-l>.20)for(const k of [-1,1])mb(bed+'-guardstrut-'+j+k,(l+r)/2+k*(r-l-.032)/2,1.943,.468,.032,.190,.031,C.frame,'metal')
    }mb(bed+'-rear-rail',0,1.99,-.475,2.07,.048,.039,C.frame,'metal');
    for(let end of [-1,1])mb(bed+'-end-'+end,end*1.009,1.903,0,.035,.224,.907,C.frame,'metal');
    // The posts visible above each berth hold a lightweight curtain rail; the bed is not a walkable mezzanine.
    if(i===1)sub='curtain-frame';const Htop=Math.min(H-.21,2.55);for(const a of [-1,1])for(const b of [-1,1])K.rod([a*1.013,1.99,b*.468],[a*1.013,Htop,b*.468],.011,'#a5b0a5','metal',5);
    const cloth=linen.find(c=>c.bed===i);
    if(cloth&&Htop>2.34)clothBatch34.at(cx,0,cz,yaw,()=>hangLinen(clothBatch34,cloth,Htop,gu-gw/2));
    for(const b of [-1,1])K.rod([-1.013,Htop,b*.468],[1.013,Htop,b*.468],.010,'#a5b0a5','metal',5);
    sub=i===1?'wardrobe-shelves':null;// Split doors, top shelf and hanging rail. The drawer and pass-through sit on the other side.
    const [wx,wz]=P(-.758,-.012);block(bed+'-cabinet',wx,wz,.456,.911,.011,1.577,yaw);
    for(const m of [-1,1])K.box(-.758+.216*m,.794,-.018,.024,1.566,.87,shelf);
    for(const y of [.023,1.136,1.565])K.box(-.758,y,-.018,.408,.024,.868,shelf);
    K.box(-.758,.794,-.444,.408,1.518,.018,shelf);
    K.rod([-.960,1.021,-.008],[-.556,1.021,-.008],.012,C.steel,'metal',9);
    for(const [y,h,grip] of [[.580,1.093,.84],[1.355,.434,1.218]]){
      K.box(-.758,y,.429,.419,h,.024,'#d4b181');
      K.box(-.758,y+h/2-.008,.442,.411,.008,.002,'#dfbc8b');
      K.rod([-.602,grip-.046,.462],[-.602,grip+.046,.462],.007,C.dark,'metal',6);
      for(const a of [-1,1])K.rod([-.602,grip+a*.046,.441],[-.602,grip+a*.046,.462],.007,C.dark,'metal',6)
    }
    sub=null;mb(bed+'-desktop',.218,deskHeight-.026,.045,1.41,.052,.666,C.desk);
    sub=i===1?'wardrobe-shelves':null;mb(bed+'-drawercase',.803,.356,-.096,.25,.700,.462,shelf);
    for(const [y,h] of [[.263,.48],[.602,.175]]){
      K.box(.803,y,.146,.232,h,.022,'#c9a471');
      K.box(.803,y+h*.30,.167,.094,.014,.020,C.dark,'metal')
    }
    // A small plastic inset grommet at the rear edge, no real electrical routing.
    K.rod([-.335,deskHeight-.001,-.067],[-.335,deskHeight+.003,-.067],.030,'#969791','metal',12);
    K.rod([-.335,deskHeight+.003,-.067],[-.335,deskHeight+.004,-.067],.022,C.dark,'metal',12);
    for(let j=0;j<3;j++)mb(bed+'-shelf-'+j,.227,.89+j*.237,-.270,1.39,.034,.315,shelf);
    for(let part of [-.19,.41])K.box(part,1.238,-.269,.021,.658,.304,'#d1ac7b');
    K.box(.223,1.205,-.431,1.41,.695,.017,'#b58d62');
    mb(bed+'-shelf-side',.923,1.215,-.271,.041,.680,.315,shelf);
    sub=null;
    // Normal fixed ladder: a distinct top gap and a clear floor interaction target for this particular berth.
    for(const a of [-1,1]){
      const axis=gu+a*.192;
      let last=[axis,1.91,.487];
      K.rod([axis,.025,.571],last,.023,C.frame,'metal',7);
      for(let j=1;j<=8;j++){
       const t=j*Math.PI/8,v=[axis,1.91+.105*Math.sin(t),.399+.088*Math.cos(t)];
       K.rod(last,v,.023,C.frame,'metal',8);last=v
      }
      K.rod(last,[axis,1.696,.311],.023,C.frame,'metal',8)
    }
    for(let j=0;j<7;j++){const y=.185+j*.242,v=.572-(y/1.91)*.084;K.rod([gu-.19,y,v],[gu+.19,y,v],.021,C.frame,'metal',7)}
    const [lx,lz]=P(gu,.54);block(bed+'-ladder',lx,lz,.432,.085,.025,1.91,yaw);
  });
  phase=i===1?'study-chair':'unselected';const su=s===-1?.062:-.042,seatP=P(su,STUDENT_SHELL23.chair);chair(ch,...seatP,yaw);
  const clear=Math.min(1.43,hw-th-.528-.042);
  const seatEx=[P(su,clear),P(su-.19,clear),P(su+.17,clear),P(su+.52,clear-.01),P(su-.51,clear-.01)];
  seats.push({id:ch,x:seatP[0],z:seatP[1],y:.4585,yaw,floorY:0,colliderId:ch,exits:seatEx,label:'书桌椅 '+i});
  const c=P(0,0),ap=P(gu+.05,1.109),up=P(gu,.395),ex=[ap,P(gu,clear),P(gu+.07,clear-.03),P(gu-.11,clear)];
  beds.push({id:bed,x:c[0],z:c[1],y:top,surfaceY:top,floorY:0,yaw:yaw-Math.PI/2,elevated:true,colliderId:bed+'-deck',label:'高架床 '+i,bedWidth:.90,bedLength:2.00,headClearance:H-.072-top,approach:ap,ladderBase:ap,ladderTop:up,ladderFoot:P(gu,.571),exits:ex,guardGap:gw,posture:'lying',pillow:P(-.77,0),feet:P(.75,0)});
 }
 if(!teacher){const frontMargin=.48,backMargin=.31,span=fr-frontMargin-(B+backMargin),period=span/3;
  if(period<2.076)throw Error('DORM_FULL_SCALE: three uncompressed bed frames do not fit');
  for(let s of [-1,1])for(let j=0;j<3;j++)unit(s,fr-frontMargin-period*(j+.5),(s===-1?1:4)+j);
 }else{
  // Distinct fictional staff studio: one low bed and a separate writing desk. No lofts or communal rows.
  phase='low-bed';const x=-hw+.80,z=B+1.32,tt=.535,id='r0-teacher-bed';stone(id+'-bedstead',x,.236,z,1.055,.37,2.0,C.oak);K.rb(x,.461,z,1.012,.148,1.97,.064,'#dcdbc9');
  for(const u of [-1,1])for(const v of [-1,1])
   K.box(x+.421*u,.031,z+.88*v,.106,.062,.103,'#765e4b','matte');
  K.rb(x,.623,z-.724,.63,.178,.38,.060,'#e5e4d9');K.rb(x,.556,z+.27,.93,.045,.95,.053,'#a6b5a7');
  stone(id+'-headboard',x,.66,z-1.015,1.08,.75,.085,C.veneer);
  const pp=[x+.95,z+.12];beds.push({id,x,z,y:tt,surfaceY:tt,yaw:0,floorY:0,elevated:false,colliderId:id+'-bedstead',label:'公寓单床',bedWidth:1.012,bedLength:1.97,approach:pp,ladderBase:null,ladderTop:null,exits:[pp,[x+.91,z+.47]],posture:'lying',pillow:[x,z-.72],feet:[x,z+.69],headClearance:H-.072-tt});
  phase='writing-table';const dx=hw-.64,dz=B+1.18;stone('teacher-desk',dx,.734,dz,.72,.068,1.54,C.veneer);
  for(const a of [-1,1])for(const b of [-1,1])stone('teacher-desk-leg-'+a+b,dx+a*.27,.35,dz+b*.60,.066,.70,.07,C.steel,'metal');
  phase='unselected';const xx=dx-.78,zz=dz,yaw=-Math.PI/2;chair('r0-teacher-chair',xx,zz,yaw);seats.push({id:'r0-teacher-chair',x:xx,z:zz,y:.4585,yaw,floorY:0,colliderId:'r0-teacher-chair',label:'独立书桌椅',exits:[[xx-.68,zz+.10],[xx-.67,zz+.37],[xx,zz+.78]]});
  const gz=fr-.56,wx=-hw+.66;stone('teacher-books',wx,.70,gz,.84,1.40,.40,C.veneer);for(let j=0;j<3;j++)for(let i=0;i<5;i++)K.box(wx-.285+i*.14,.245+j*.36,gz+.205,.096,.21+.025*((i+j)%3),.08,colors[(i+j)%6]);
 }
 if(glasses.length){const pos=[],bg=new T.BoxGeometry(1,1,1),tmp=bg.toNonIndexed(),data=tmp.attributes.position;for(let [x,y,z,w,h,d]of glasses)for(let j=0;j<data.count;j++)pos.push(x+data.getX(j)*w,y+data.getY(j)*h,z+data.getZ(j)*d);
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));const m=new T.Mesh(gg,new T.MeshBasicMaterial({color:'#b9d0c7',side:T.FrontSide,transparent:true,opacity:.16,depthWrite:false}));m.name='室内采光窗 · 嵌入玻璃';g.add(m);bg.dispose();tmp.dispose()}
 if(only){g.traverse(m=>{if(m.isMesh){m.geometry?.dispose?.();m.material?.dispose?.()}});g.clear();realKit.finish();const bb=new T.Box3().setFromObject(g);if(bb.isEmpty())throw Error('missing catalogue object '+only);const dx=-(bb.max.x+bb.min.x)/2,dz=-(bb.max.z+bb.min.z)/2;for(const obj of g.children)obj.position.add(new T.Vector3(dx,-bb.min.y,dz));g.userData.catalogAsset={...DORM_ASSETS[only]};g.name=DORM_ASSETS[only].title;return {group:g}}
 K.finish();if(folds34){clothBatch34.finish();g.add(folds34)}
 if(!teacher&&!only&&!catalogBal){
  g.userData.suite23={width:W,depth:D,deskToDesk:W-2*(th+.528+.378),ladderClear:W-2*(th+.528+.594),chairClear:W-2*(th+.528+STUDENT_SHELL23.chair+.230),door:entryWidth};
  for(const root of [g,roof])for(const m of root.children)if(m.isMesh&&m.name.startsWith('合批构件 · ')&&m.material?.isMeshStandardMaterial){
   const M=m.material;M.userData.suiteLight23=true;
   const original=M.onBeforeCompile;
   M.onBeforeCompile=sh=>{
    original?.call(M,sh);
    sh.vertexShader='varying vec3 suitePoint;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsuitePoint=position;');
    sh.fragmentShader='varying vec3 suitePoint;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 sp=suitePoint;
     // An original aggregate floor and soft contact with the bed rows; no decal planes.
     float aisle=1.-smoothstep(.44,.85,abs(sp.x));
     float lamp=.34+.44*exp(-.71*abs(sp.x))+.18*cos(sp.z*1.43);
     float topWash=smoothstep(1.98,3.03,sp.y);
     float skyLight=.42*exp(-.55*max(0.,sp.z+2.71))+.14;
     float ao23=1.-.35*(1.-smoothstep(.0,.69,sp.y))*(1.-aisle);
     vec3 base23=diffuseColor.rgb;
     if(abs(sp.y)<.0001){
      vec2 cell=floor(sp.xz*162.);
      float t23=fract(sin(dot(mod(cell,8192.),vec2(11.742,33.051)))*375.276);
      float fine23=1.-smoothstep(.56,2.46,max(fwidth(sp.x),fwidth(sp.z))*162.);
      base23*=1.+fine23*(t23-.47)*.24;
      outgoingLight*=.92+fine23*(t23-.47)*.23;
     }
     vec3 bounce=vec3(.98,.953,.90)*(lamp*.36+topWash*.36)+skyLight*vec3(.54,.65,.76);
     outgoingLight=(outgoingLight*.91+base23*bounce)*ao23;
     #include <opaque_fragment>`)
   };
   M.customProgramCacheKey=()=> 'v23-suite-aggregate-'+m.name;
   M.needsUpdate=true
  }
 }
 const roomP=[0,fr-Math.min(1.42,(fr-B)*.27)],balP=[bx,(bk+B)/2+.025];portals.push({id:'r0-portal',title:role,kind:teacher?'studio':'dorm',point:roomP},{id:'r1-portal',title:study?.title??'内收阳台',kind:'porch',point:balP});
 roles.push({kind:teacher?'studio':'dorm',title:role,objects:teacher?['一张低床、独立写字桌与书架']:['六个银灰金属高架床单元，每单元一套独立桌椅、柜架、直梯']},{kind:'porch',title:study?.title??'内收阳台',objects:[study?.geometryVariant??'低窗台、可开启的玻璃阳台门、足底支承和护栏']});
 let sanitary=null;if(withSan){const pod=createSanitaryPod(T,{x:hw,z:(B+bk)/2,height:H,connector:bDepth});sanitary=pod.sanitary;g.add(pod.group);colliders.push(...pod.colliders);supports.push(...pod.supports);for(const d of pod.doors){g.add(d.leaf);doors.push(d)}portals.push(...pod.portals);roles.push({kind:'service',title:'干区与两处分间 · 虚构',objects:['淋浴、外部洗漱、独立蹲厕']})}
 const coreBounds=[-hw,bk,hw,fr],bounds=sanitary?[-hw,Math.min(bk,sanitary.bounds[1]),sanitary.bounds[2],fr]:coreBounds;
 const features={linen,hasRack41,gameNumber,kind:'functional',colliders,seats,beds,doors,supports,coreBounds,bounds,sanitary,entrance:{x:0,z:fr,y:0,forward:[0,-1]},balcony:{point:balP,doorId:'suite-balcony',recessed:true,side:'back',verified:o.balcony?.verified===true,depth:bDepth,standable:true,type:balconyType??'neutral',source:study?.source??null,note:study?.status??null,doorClear:balWidth,threshold:balconyDeck?.threshold??null},scope:'Independent game furniture study, not a real student room or apartment'};
 g.name=teacher?'教师单人公寓 · 虚构样板':'六人上床下桌 · 虚构样板';g.userData={...g.userData,catalogAsset:{...DORM_ASSETS[teacher?'teacher-suite':'student-suite']},kind:'library',actualKind:teacher?'teacher-studio':'dorm-six',localRoomUses:roles,ceilingGroup:'V8_ROAM_CEILING',placementProfile:{entranceX:0,openFrontZ:fr,endZ:roomP[1],actualTop:H},sourceType:'家具类型参照；非真实寝室位置、房号或测绘尺寸'};
 if(catalogBal){const leaf=doors.find(x=>x.id==='suite-balcony').leaf;for(const m of [...g.children])if(!(m.isMesh||m===leaf||m===balconyDeck.group)){g.remove(m);m.traverse(n=>{if(n.isMesh){n.geometry?.dispose?.();n.material?.dispose?.()}})}
  const shot=new T.Box3().setFromObject(g),mid=shot.getCenter(new T.Vector3());for(const m of g.children){m.position.x-=mid.x;m.position.z-=mid.z;}g.name=study.title;g.userData.catalogAsset={...balconyDeck.group.userData.catalogAsset};g.userData.geometryBasis={source:study.source,registration:'unlocated public exhibit',doorIncluded:true};}
 if(!catalogBal&&!only&&Math.abs(H-3.10)<.0001){if(teacher&&W===5.4&&D===6.4)floorContact24(T,g,"staff");if(!teacher&&!study&&withSan&&W===4.08&&D===9.2)floorContact24(T,g,"six")}
 if(!catalogBal&&!only)attachZone34(T,g);
 return {group:g,features,doors,beds,portals,roles,floorArea:W*D,width:W,depth:D,height:H,compactMode:false,deferredRooms:[],provisional:true};
}
export const DORM_ASSETS=Object.freeze(Object.fromEntries([
 ['student-suite','dorm.suite.six','六人高架床生活样板','生活类型空间','双排各三个独立床桌单元','浅木 / 灰绿 / 银灰金属'],
 ['teacher-suite','dorm.suite.teacher','教师单人公寓样板','生活类型空间','低床加独立写字台','浅木 / 灰绿 / 银灰金属'],
 ['loft-bed-desk','dorm.unit.loft','单组上床下桌与直梯','床桌组合','2×0.9米上铺、开架、衣柜与侧梯','浅木板与银灰金属框'],
 ['study-chair','dorm.furniture.chair','床下学习椅','座椅','弧背金属脚','灰绿坐面 / 银灰管脚'],
 ['wall-ac','dorm.furniture.wall-ac','壁挂分体空调室内机','室内设备','弧面机壳、双百叶、顶部进风格栅与挂板','浅灰白机壳 / 灰色风口'],
 ...Object.entries(BALCONY_STUDIES).map(([type,p])=>['balcony-'+type,p.key,p.title,p.category,p.geometryVariant,p.materialVariant]),
 ['ceiling-fan','dorm.furniture.fan','静态三叶吊扇','室内设备','短吊杆、马达和三叶','灰绿色扇叶 / 金属吊杆'],
 ['wardrobe-shelves','dorm.furniture.cabinet-shelves','床下浅木衣柜、开架与抽屉','床桌组合子构件','衣柜柜身、门面把手、三层开架和侧抽屉','浅木板 / 银灰拉手'],
 ['curtain-frame','dorm.furniture.curtain-frame','上铺床帘杆架（无布帘）','床桌组合子构件','四根薄支杆和两根床侧横杆','银灰管材'],
 ...Object.entries(SANITARY_ASSETS).map(([type,a])=>[type,a.key,a.title,a.category,a.geometryVariant,a.materialVariant]),
 ['low-bed','dorm.teacher.lowbed','公寓低床与软垫','床','独立矮床、靠板','浅木 / 灰绿纺织物'],
 ['writing-table','dorm.teacher.desk','公寓写字桌','桌','独立长方台与四脚','木面 / 银灰支脚']
].map(([type,key,title,category,geometryVariant,materialVariant])=>[type,{key,title,category,geometryVariant,materialVariant}])));
export function buildDormCatalogPrototype(T,type){
 if(!DORM_ASSETS[type])throw Error('unknown dorm art asset: '+type);
 if(type==='wall-ac')return wallAirUnit(T);
 if(type.startsWith('sanitary-'))return buildSanitaryAsset(T,type);
 if(type.startsWith('balcony-')){const t=type.slice(8),p=BALCONY_STUDIES[t];if(!p)throw RangeError(type);return buildDormSuite(T,{variant:p.role,balcony:{type:t},doorsOpen:false,__balconyOnly:true}).group}
 if(type==='student-suite'||type==='teacher-suite')return buildDormSuite(T,{variant:type==='teacher-suite'?'teacher':'student',washSuite:type==='student-suite'}).group;
 return buildDormSuite(T,{variant:['low-bed','writing-table'].includes(type)?'teacher':'student',__catalogOnly:type}).group;
}
