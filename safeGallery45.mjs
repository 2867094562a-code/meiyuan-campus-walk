// The named interior appears in the 2025 film at 100.364–102.045 s.
// Only the white gallery, red panel rhythm, piers and olive track ceiling are identifiable.
// Graphic motifs are new geometry. The vestibule seats retain existing gameplay.
import {meshKit} from './v8/kit/geometry.mjs';
import {attachZone34} from './volume34.mjs';
export function safeGallery45(T,o){
 const W=o.width,D=o.depth,H=Math.min(3.09,o.ceilingHeight),hw=W/2,front=D/2,back=-front,
  clear=hw-.16,deep=front-.16, g=new T.Group(), K=meshKit(T,g),{box,rb,at,rod,label,cone}=K,
  seats=[],colliders=[],portals=[],details=[],cream='#f4f1eb',wall='#eeedeb',pale='#eeeae3',
  bronze='#927865',charcoal='#363937',steel='#576063',rouge='#af3431',stone='#b9b5ad';
 g.name='V8_FUNCTIONAL_W03_L0';
 function cube(id,x,y,z,w,h,d,c,k){
  colliders.push({id,shape:'box',x,z,w,d,y0:y-h/2,y1:y+h/2,yaw:0});
  if(c)box(x,y,z,w,h,d,c,k)
 }
 const div=.64,pass=1.31,center=(back+.16+div)/2;
 box(0,-.045,0,W,.09,D,stone);
 box(0,.001,0,W-.33,.002,D-.33,'#e8dfd1');
 for(let i=1;i<12;i++)box(-clear+i*clear/6,.0024,0,.004,.0008,2*deep,'#c8c0b4');
 for(let i=1;i<8;i++)box(0,.0026,-deep+i*deep/4,2*clear,.0008,.004,'#c8c0b4');
 cube('wall/rear-body',0,H/2,back+.08,W,H,.16,wall);
 const doorW=2.14,doorH=2.28;
 for(const sign of [-1,1]){
  const w=hw-doorW/2,name=sign<0?'west':'east';
  cube('wall/side-'+name,sign*(hw-.08),H/2,0,.16,H,2*deep,cream);
  cube('wall/front-'+name,sign*(hw-w/2),H/2,deep+.08,w,H,.16,wall);
  const dx=clear-pass;
  cube('wall/return-'+name,sign*(clear-dx/2),H/2,div,dx,H,.17,wall);
  for(const [j,t] of [pass+.14,pass+dx*.51,clear-.14].entries()){
   cube('pier-'+name+j,sign*t,(H-.15)/2,div-.195,.28,H-.15,.22,j===0?rouge:cream);
  }
 }
 cube('wall/front-door',0,(H+doorH)/2,deep+.08,doorW,H-doorH,.16,bronze);
 const ceiling=new T.Group();ceiling.name='V8_ROAM_CEILING';ceiling.userData.hideForCutaway=true;
 const ceilingKit=meshKit(T,ceiling),C=ceilingKit.box,t=H-.09;
 C(0,H-.045,0,2*clear,.09,2*deep,'#4d4d3e');
 cube('ceiling',0,H-.045,0,2*clear,.09,2*deep);
 // Slatted green-gray ceiling and a single irregularly spaced rail of exhibits lights.
 const n=Math.ceil(2*clear/.162),step=clear*2/n;
 for(let i=0;i<n;i++)C(-clear+(i+.5)*step,t-.011,0,step*.80,.022,deep*2,['#5e614a','#72705a','#686851','#65664f'][i%4]);
 C(0,t-.041,center,2*clear,.038,.055,'#222722','metal');
 for(let i=0;i<10;i++){
  const u=-clear+(i+.65)*2*clear/10,z=center+(i%2===0?.072:-.072);
  const p=[u,t-.115,center],q=[u,t-.223,z];
  ceilingKit.rod([u,t-.054,center],p,.015,'#282822','metal',8);
  ceilingKit.rod(p,q,.05,'#242522','metal',10);
  ceilingKit.rod(q,[u,t-.232,z+(z-center)*.12],.044,'#fff7dc','light',10)
 }
 for(const s of [-1,1]){
  C(s*3.24,t-.043,2.41,1.27,.035,.098,steel,'metal');C(s*3.24,t-.064,2.41,1.23,.014,.079,'#fffaef','light')
 }
 ceilingKit.finish();g.add(ceiling);
 function panel(cx,z,s,w,i){
  const y=.81,top=Math.min(H-.26,2.76),h=top-y;
  const full=w-.055;
  cube('panel-'+i,cx,y+h/2,z+s*.021,full,h,.042,'#dad7d1');
  at(cx,0,z+s*.042,s<0?Math.PI:0,()=>{
   box(0,y+h/2,.004,full-.012,h-.012,.008,'#fffaf2');
   box(-full/2+.052,y+h/2,.013,.084,h-.02,.010,rouge);
   box(.03,top-.104,.012,full-.18,.105,.008,i%3===0?'#9c2a25':'#b64841');
   const pitch=(full-.26)/3;
   // An original diagram sequence. No projected image, footage, copied name or historic claim.
   for(let j=0;j<3;j++){
    const x=(j-1)*pitch+.04,b=top-.638;
    const base=['#996556','#b7a081','#7e8783','#866250','#735b54'][(i+j*2)%5];
    box(x,b,.015,pitch-.048,.615,.012,base);
    const icon=['#f5dec1','#fff4de','#edcf9e'][(j+i)%3],sz=Math.min(.16,pitch*.27);
    if((i+j)%3===0){
     for(const s of [-1,1])box(x,b,.024,s===1?sz*1.7:sz*.52,s===1?sz*.52:sz*1.7,.006,icon);
    }else if((i+j)%3===1){
     rod([x-sz,b+sz*.56,.027],[x,b+sz*1.08,.027],.016,icon);
     rod([x+sz,b+sz*.56,.027],[x,b+sz*1.08,.027],.016,icon);
     for(const s of [-1,1])box(x+s*sz*.73,b-sz*.29,.025,.029,sz*1.45,.006,icon);
     box(x,b-sz*.99,.025,sz*1.74,.031,.006,icon)
    }else{
     for(let p=0;p<3;p++)box(x+(p-1)*sz*.56,b-sz*.74+(p+1)*sz*.26,.026,sz*.31,sz*(p+1)*.52,.006,icon)
    }
    box(x,b-.37,.014,pitch*.67,.021,.009,'#695047');
    for(let l=0;l<6;l++){
     const ww=pitch*(l===5?.57:.74+.08*Math.sin(21*i+11*j+l));
     box(x+ww*.5-pitch*.4,b-.49-l*.069,.014,ww,.015,.008,'#97847a')
    }
   }
  })
 }
 for(let i=0;i<5;i++)panel(-clear+(i+.5)*2*clear/5,-deep,1,clear*2/5,i);
 const span=clear-pass;
 for(const s of [-1,1]){
  for(let j=0;j<2;j++)panel(s*(pass+span*(j*.5+.25)),div-.085,-1,span*.5-.32,5+(s===1?2:0)+j);
  const x=s*(clear-.017);
  box(x,.073,0,.034,.14,2*deep,steel,'metal');
  const plaque='安全教育';
  at(s*(clear-.021),1.73,center,s<0?Math.PI/2:-Math.PI/2,()=>{
   box(0,0,.002,2.67,.712,.036,rouge);label(0,0,.024,2.36,.54,plaque)
  })
 }
 for(const [x,z,w]of [[0,-deep+.018,2*clear-.08],[-(clear+pass)/2,div-.097,span-.06],[(clear+pass)/2,div-.097,span-.06]]){
  box(x,.054,z,w,.105,.024,stone,'metal')
 }
 // Retain all three original interaction IDs, with clear exits into the vestibule.
 for(const [i,x,w]of [[0,-3.5,2.32],[1,3.5,.68]]){
  const z=1.23,seat=i?'r1-visitor-seat':'r0-gallery-bench';
  for(const s of [-1,1])box(x+s*w*.37,.203,z,.083,.40,.409,steel,'metal');
  rb(x,.407,z,w,.093,.51,.037,bronze);
  cube(seat,x,.227,z,w,.454,.51);
  for(let j=0;j<2-i;j++){
   const u=x+(i?0:(j-.5)*1.15);
   seats.push({id:i?seat:seat+'-seat-'+j,colliderId:seat,x:u,z,y:.454,yaw:0,floorY:0,label:i?'座椅':'长凳',exits:[[u,z+.85],[u-.26,z+.89],[u+.26,z+.89]]})
  }
  const {title,kind,feature}=o.rooms[i];portals.push({title,kind,point:[i?2.66:-2.66,center],id:'r'+i+'-portal'});
  details.push({title,kind,feature,objects:['浅色展墙与红边图文栏','深色格栅顶与轨道灯','游戏休息区']})
 }
 K.finish();
 g.userData={...g.userData,fixtures:['track'],kind:'library',actualKind:'functional-floor',building:'W03',level:0,
  openSides:false,provisional:true,noFurniture:false,preserveOnly:false,compactMode:false,lowCeiling:false,
  ceilingGroup:'V8_ROAM_CEILING',placementProfile:{entranceX:0,openFrontZ:front,endZ:center,actualTop:H},
  localRoomUses:details,sourceType:'场馆影像可证展陈形式。实际楼层、长度、布置均未定位。',
  wallAssembly:{mode:'six-face-game-wall',gauges:{shell:.16,part:.17},doorways:[{id:'wall/front-door',axis:'x',normal:deep+.08,start:-1.07,end:1.07,bottom:0,top:2.28,wallDepth:.16}],componentCount:colliders.length,glassParts:0}};
 const features={kind:'functional',colliders,seats,supports:[{id:'functional-floor',shape:'box',x:0,z:0,w:W,d:D,baseY:0,y:0}],
  bounds:[-hw,back,hw,front],entrance:{x:0,z:front,y:0,forward:[0,-1]},scope:'game gallery, real room and storey unknown'};
 attachZone34(T,g);
 return {group:g,features,portals,floorArea:W*D,width:W,depth:D,height:H,lowCeiling:false,roles:details,
  openSides:false,noFurniture:false,preserveOnly:false,compactMode:false,deferredRooms:[],provisional:true}
}
