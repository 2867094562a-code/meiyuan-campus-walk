// Two rooms reached across a balcony end. Design coordinates, no real room or building IDs.
import {meshKit} from '../../v8/kit/geometry.mjs';
import {buildSanitaryAsset,SANITARY_ASSETS} from './sanitary.mjs';

const source='学生宿舍_004、_005、_006 及视频 314 约 1:43。双门红砖墙、分间蹲厕、右墙手持花洒与水控盒。';
const estimated='尺寸、门向及五金、照明、地漏细部按游戏设计。门槛齐平，外铰点给双向推门留出干区通路。';

export function washWing45(T,{side=1,edge=2.04,back=-4.6,depth=1.6,height=3.1,id=''}={}){
 const group=new T.Group(),K=meshKit(T,group),parts=[],colliders=[],doors=[],portals=[];
 group.name=id+'阳台双间卫浴';
 group.userData.catalogAsset={...SANITARY_ASSETS['sanitary-module']};
 group.userData.sanitary={source,scope:estimated};
 const W=3.58,D=3.14,M=D/2,P=1.28,t=.14,H=height-.095,F=W-t;
 const X=u=>edge+side*u,Z=v=>back+v,angle=side*Math.PI/2;
 const box=(u,y,v,w,h,d,c,mat='matte')=>K.box(X(u),y,Z(v),w,h,d,c,mat);
 const bound=(tag,u,v,w,d,y0,y1)=>colliders.push({id:id+tag,shape:'box',x:X(u),z:Z(v),w,d,y0,y1});
 function solid(tag,u,v,w,d,y0=0,y1=H,c='#d3ccbf',mat='matte'){
  box(u,(y0+y1)/2,v,w,y1-y0,d,c,mat);bound(tag,u,v,w,d,y0,y1);
 }
 function fixture(key,u,y,v,yaw=0,parent=group){
  const a=buildSanitaryAsset(T,key);a.position.set(X(u),y,Z(v));a.rotation.y=yaw;
  parent.add(a);parts.push(a);return a;
 }
 const supports=[{id:id+'san-floor',shape:'box',x:X(W/2),z:Z(M),w:W,d:D,y:0,baseY:0}];
 box(W/2,-.055,M,W,.11,D,'#bbb5a8');
 // Recess the floor finishes into one continuous support so the balcony seam stays level.
 for(const [lo,hi,tint] of [[0,P,'#c3aa90'],[P,F,'#dcdbd3']]){
  box((lo+hi)/2,.001,M,hi-lo,.002,D-2*t,tint);
  for(let v=t+.445;v<D-t;v+=.445)box((lo+hi)/2,.0025,v,hi-lo,.001,.005,'#afa699');
  for(let u=lo+.445;u<hi;u+=.445)box(u,.0026,M,.005,.001,D-2*t,'#afa699');
 }
 solid('san-ext',W-t/2,M,t,D);
 for(const [j,v] of [[0,t/2],[1,D-t/2]])solid('san-end-'+j,F/2,v,F,t);
 if(depth<D-t)solid('san-dry-return',t/2,(depth+D-t)/2,t,D-t-depth);
 const divider=fixture('sanitary-wall',(P+t/2+F)/2,0,M);
 divider.scale.set((F-P-t/2)/2.51,H/2.72,1);
 bound('san-between-wet-wc',(P+t/2+F)/2,M,F-P-t/2,.155,0,H);
 const roof=new T.Group();roof.name='V8_ROAM_CEILING';roof.userData.hideForCutaway=true;group.add(roof);
 const R=meshKit(T,roof);R.box(X(W/2),H+.045,Z(M),W,.09,D,'#eee8dd');R.finish();
 bound('san-roof',W/2,M,W,D,H,H+.09);

 // The red running bond wraps both returns, and stops at the jambs.
 const reds=['#aa5038','#ad4e35','#ae5135','#b25338','#ac553c','#a74d34'];
 const DW=.98,DH=2.11,span=DW+.118,lintel=DH+.055,face=P-t/2;
 const bays=[M-.75,M+.75],piers=[[t,bays[0]-span/2],[bays[0]+span/2,bays[1]-span/2],[bays[1]+span/2,D-t]];
 for(const [j,[a,b]] of piers.entries())solid('san-door-pier-'+j,P,(a+b)/2,t,b-a,0,H,'#754331');
 solid('san-lintel',P,M,t,D-t*2,lintel,H,'#754331');
 function bricks(left,right,place,y0=0,y1=H){
  const pitch=.069,width=.375;
  for(let i=Math.floor(y0/pitch);i*pitch<y1;i++){
   const l=Math.max(y0,i*pitch+.003),h=Math.min(y1,(i+1)*pitch-.003);
   if(h<=l)continue;
   for(let j=0;j*width-(i%2)*width/2<right;j++){
    const a=j*width-(i%2)*width/2,p=Math.max(left,a+.004),q=Math.min(right,a+width-.004);
    if(q>p+.003)place((p+q)/2,(l+h)/2,q-p,h-l,reds[(i*7+j*5+(i%3)*j)%reds.length]);
   }
  }
 }
 const front=(v,y,d,h,c)=>box(face-.004,y,v,.009,h,d,c);
 for(const [a,b] of piers)bricks(a,b,front,0,lintel);
 bricks(t,D-t,front,lintel);
 for(const s of [-1,1]){
  const v=s<0?t:D-t,lo=s<0?0:t;
  box((lo+face)/2,H/2,v-s*.001,face-lo,H,.003,'#764631');
  bricks(lo,face,(u,y,w,h,c)=>box(u,y,v-s*.006,w,h,.009,c));
  box((lo+face)/2,.056,v-s*.011,face-lo,.108,.017,'#773528');
 }
 for(const v of [M,M+side*1.376]){
  box(face-.02,1.255,v,.026,.084,v===M ? .164 : .068,'#f3eadc');
  const n=v===M?3:1;
  bound('san-switch-'+n,face-.021,v,.042,v===M ? .164 : .068,1.213,1.297);
  for(let j=0;j<n;j++)box(face-.036,1.255,v+(j-(n-1)/2)*.049,.012,.062,n===1 ? .054 : .043,'#dfd8cc');
 }
 if(depth<D-t){
  box(t+.0008,H/2,(D-t+depth)/2,.002,H,D-t-depth,'#764631');
  bricks(depth,D-t,(v,y,d,h,c)=>box(t+.005,y,v,.009,h,d,c));
  box(t+.01,.056,(D-t+depth)/2,.017,.108,D-t-depth,'#773528');
 }
 const sv=M+side*.75,tv=M-side*.75;
 for(const [wet,v] of [[true,sv],[false,tv]]){
  const tag=wet?'shower':'wc',dir=v<M?1:-1;
  for(const sign of [-1,1]){
   const at=v+sign*(span/2-.018);
   solid('san-'+tag+'-jamb-'+sign,P,at,t+.044,.036,0,lintel,'#503934','metal');
   box(face-.024,lintel/2,at+sign*.036,.024,lintel,.043,'#664941','metal');
  }
  solid('san-'+tag+'-head',P,v,t+.044,span-.072,DH+.019,lintel,'#503934','metal');
  box(P,.005,v,.18,.01,DW+.046,'#67534c','metal');
  const leaf=buildSanitaryAsset(T,'sanitary-door'),hinge=[X(P),.012,Z(v-dir*DW/2)],closedYaw=-dir*Math.PI/2;
  leaf.name=wet?'独立淋浴间磨砂门':'独立厕间磨砂门';
  // Keep the catalog door's geometry, frosted privacy tag, handles and hinge coordinates.
  leaf.traverse(o=>{
   if(!o.isMesh)return;
   if(o.userData.glassPrivacy==='frosted'){o.material.color.set('#b8b9b7');return}
   const attr=o.geometry.getAttribute('color');if(!attr)return;
   const frame=new T.Color('#54413e'),panel=new T.Color('#634944'),lever=new T.Color('#b79c81');
   for(let i=0;i<attr.count;i++){
    const c=attr.getX(i)>.348?panel:attr.getX(i)<.21?lever:frame;
    attr.setXYZ(i,c.r,c.g,c.b);
   }
   attr.needsUpdate=true;
  });
  leaf.position.set(...hinge);leaf.rotation.y=closedYaw;
  doors.push({id:id+'san-'+tag+'-door',label:leaf.name,hinge,to:[X(P),Z(v+dir*DW/2)],width:DW,height:DH,
   closedDir:[0,dir],closedYaw,center:[X(P),Z(v)],thickness:.039,style:'paint',swing:'both',maxAngle:Math.PI*.49,leaf});
  fixture('sanitary-light',(P+F)/2,H-.037,v,0,roof);
 }
 // Shower is on the right wall as seen from the dry side. Local positive Z goes into the wall.
 const wall=sv+side*(.82-t),outlet=2.795;
 fixture('sanitary-shower',outlet,.005,wall-side*.005,side===1?0:Math.PI);
 bound('san-outlet',outlet,wall-side*.104,.394,.208,.59,1.97);
 bound('san-hooks',outlet+.37,wall-side*.046,.38,.092,1.59,1.68);
 fixture('sanitary-drain',F-.34,.003,sv+side*.09,angle);
 const pan=F-.575;
 const bowl=fixture('sanitary-squat',pan,.002,tv,angle);
 // Extend the ceramic skirt down to the tiles, retaining the hollow and the recessed well.
 const ceramic=bowl.children.find(o=>o.geometry?.type==='ExtrudeGeometry');
 if(ceramic){
  const skirt=ceramic.clone();skirt.scale.y=.90;skirt.position.y=.004;skirt.scale.x=skirt.scale.z=.988;
  bowl.add(skirt);
 }
 bound('san-pan',pan,tv,.92,.67,0,.16);
 fixture('sanitary-flush',F-.017,.847,tv,angle);
 bound('san-flush',F-.027,tv,.054,.204,0,.911);
 K.rod([X(F-.032),.003,Z(tv)],[X(F-.032),.79,Z(tv)],.021,'#918b82','metal',12);
 // Pale wall slabs and a low access cover beside the squat pan.
 const seam='#bcb4ae',sill='#a79e94',clad=P+t/2,spanU=F-clad;
 for(const end of [t,D-t]){
  const s=end===t?1:-1,v=end+s*.003;
  box((F+clad)/2,.055,v,spanU,.106,.012,sill);
  for(let y=.382;y<H;y+=.382)box((F+clad)/2,y,v,spanU,.004,.003,seam);
  for(let u=clad+.60;u<F;u+=.60)box(u,H/2,v,.004,H,.003,seam);
 }
 for(let y=.382;y<H;y+=.382)box(F-.002,y,M,.003,.004,D-2*t,seam);
 for(let v=t+.58;v<D-t;v+=.58)box(F-.002,H/2,v,.003,H,.004,seam);
 box(F-.004,.055,M,.012,.106,D-2*t,sill);
 const hatch=tv-side*(.82-t);
 box(2.47,.451,hatch+side*.014,.615,.262,.024,'#817c71','metal');
 box(2.47,.451,hatch+side*.027,.595,.241,.015,'#b2b0a7','metal');
 box(2.47,.383,hatch+side*.038,.027,.021,.009,'#635a52','metal');
 bound('san-cover',2.47,hatch+side*.021,.615,.043,.32,.582);

 // Meter and stop tap beside the mixer. No real codes, appliance IDs or building details.
 const pipe=(a,b,r=.014,c='#d6d4bc')=>K.rod([X(a[0]),a[1],Z(wall-side*a[2])],
    [X(b[0]),b[1],Z(wall-side*b[2])],r,c,'metal',10);
 const meter=outlet-.358;
 pipe([meter-.208,1.126,0],[meter-.208,1.126,.073]);
 pipe([meter+.212,1.126,0],[meter+.212,1.126,.073]);
 pipe([meter-.208,1.126,.073],[meter+.212,1.126,.073],.015);
 for(const x of [meter-.127,meter+.127])pipe([x-.033,1.126,.073],[x+.033,1.126,.073],.021,'#b79f73');
 pipe([meter-.175,1.121,.073],[meter-.175,1.185,.073],.014,'#a88151');
 K.ring(X(meter-.175),1.181,Z(wall-side*.073),.032,.012,.012,'#ad3a2c','metal',14);
 box(meter-.175,1.181,wall-side*.073,.067,.014,.011,'#ad3a2c','metal');
 K.rb(X(meter),1.124,Z(wall-side*.068),.198,.12,.101,.018,'#e6e5dd');
 K.rb(X(meter),1.075,Z(wall-side*.068),.195,.025,.106,.015,'#3c3b37');
 box(meter,1.185,wall-side*.074,.12,.007,.051,'#66635e');
 bound('san-water-control',meter,wall-side*.062,.459,.124,1.057,1.194);

 // Double wire corner basket, clear of the door sweep and the hose.
 const shelf=sv+side*.487;
 for(const y of [1.31,1.461]){
  box(F-.116,y,shelf,.227,.012,.306,'#a6a8a3','metal');
  for(const h of [y+.021,y+.078]){
   box(F-.226,h,shelf,.009,.009,.306,'#b8bbb8','metal');
   for(const s of [-1,1])box(F-.116,h,shelf+s*.151,.228,.009,.009,'#b8bbb8','metal');
  }
 }
 for(const u of [F-.226,F-.012])for(const s of [-1,1])box(u,1.422,shelf+s*.151,.01,.255,.01,'#939595','metal');
 bound('san-rack',F-.116,shelf,.232,.314,1.294,1.55);
 K.finish();
 const wet={point:[X(P+.78),Z(sv)]},wc={point:[X(P+.66),Z(tv)]};
 const dry={point:[X(.59),Z(depth/2)]},access={point:[edge,Z(depth/2)]};
 const sanitary={type:'student-game-exhibit',dry,wet,wc,access,source,estimated,
  bounds:[Math.min(edge,X(W)),back,Math.max(edge,X(W)),Z(D)],
  doors:doors.map((d,i)=>({id:d.id,center:d.center.slice(),width:d.width,normal:[side,0],wet:i===0})),
  fixtureKeys:parts.map(p=>p.userData.catalogAsset.key)};
 for(const [key,title,room] of [['dry','阳台干区',dry],['wash','独立淋浴湿间',wet],['wc','独立厕间',wc]]){
  portals.push({id:id+'san-'+key,title,kind:'service',point:room.point});
 }
 return {group,colliders,supports,doors,portals,sanitary};
}
