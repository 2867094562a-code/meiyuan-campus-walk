import {bedLadder45} from '../../bed-ladder45.mjs';
// Furniture vocabulary: dimensioned public-use props; no external assets, real-world rooms or private inventories.
import {furnishUnionZone} from '../../v9/dining/liyuan-office.mjs';
export function dressZone(ctx){
 if(ctx.kind==='union-office'||ctx.kind==='union-meeting')return furnishUnionZone(ctx);
 const {T,K,g,kind,w,D,cx,toX,seed,accent,compact,H,openSides,pfx,hit,circle,addSeat,side,title,feature,rawCount}=ctx,{box,rb,rod,at,cone,arc,ring}=K;
 const items=[],wood=['#b88f6a','#b59874','#b78f71','#ab916d'][seed%4],edge='#977959',leg='#61716a',cream='#dddccc',chrome='#8d9c96',ink='#47605a',back=-D/2+.12;
 const x=cx,zb=back+.35, z=-D*.118, maxW=Math.min(3.70,w-.61),deskW=Math.min(2.55,w*.65),pageCol=['#a99c77','#80918c','#aa7d69','#8f9aa3','#b49e9a'];
 const h=(key,xx,zz,ww,dd,b,t,yaw=0)=>hit(pfx+key,xx,zz,ww,dd,b,t,yaw);
 const c=(key,xx,zz,rr,b,t)=>circle(pfx+key,xx,zz,rr,b,t);
 const key=k=>pfx+k;function note(s){items.push(s)}
 function chair(name,xx,zz,yaw=0,style='chair'){
 let sw=.49,sd=.50,sy=.46,hi=.91;
 if(style==='stool'){sw=.39;sd=.39;sy=.47;hi=.47}
 if(style==='soft'){sw=.84;sd=.73;sy=.46;hi=.91}
 at(xx,0,zz,yaw,()=>{
 if(style==='stool'){cone(0,.433,0,.194,.195,.073,wood,'matte',12);for(let j=0;j<3;j++){const t=j*2*Math.PI/3;rod([Math.cos(t)*.13,.44,Math.sin(t)*.13],[Math.cos(t)*.17,.025,Math.sin(t)*.17],.027,leg,'metal',5)}} 
 else if(style==='soft'){rb(0,.26,0,.82,.37,.70,.12,accent);rb(0,.43,-.040,.70,.062,.54,.09,'#a9b2a1');rb(0,.64,.282,.82,.52,.15,.06,accent);for(const s of [-1,1])rb(s*.36,.47,-.02,.095,.20,.55,.035,accent)}
 else {rb(0,.424,0,.48,.075,.47,.055,wood);rb(0,.727,.205,.44,.30,.056,.025,accent);
   for(let k of [-1,1]){box(k*.165,.727,.175,.014,.15,.006,leg,'metal');for(let j of [-1,1])box(k*.202,.019,j*.205,.05,.027,.05,'#404644')}
for(const s of [-1,1])for(const t of [-1,1])rod([s*.17,.414,t*.16],[s*.203,.018,t*.205],.024,leg,'metal',5);for(const a of [-1,1])rod([a*.17,.41,.16],[a*.17,.79,.209],.016,leg,'metal',5)}
 });
 const id=key(name);h(name,xx,zz,sw,sd,0,hi,yaw);
 const exits=[[xx,zz+.78],[xx-.45,zz+.76],[xx+.45,zz+.76],[xx-.72,zz],[xx+.72,zz]];
 addSeat({id,x:xx,z:zz,y:sy,yaw,floorY:0,colliderId:id,exits,label:style==='stool'?'工作凳':style==='soft'?'软座':'座椅'});return id
 }
 function table(name,xx,zz,ww,dd,hh=.76,style='legs'){
 rb(xx,hh-.04,zz,ww,.08,dd,.052,wood);
   for(const s of [-1,1])box(xx,hh-.059,zz+s*(dd*.5-.002),ww-.11,.012,.006,edge);
   if(ww>.92&&dd>.45){K.cone(xx+ww*.32,hh+.001,zz-dd*.33,.034,.034,.003,leg,'metal',12);K.ring(xx+ww*.32,hh+.003,zz-dd*.33,.032,.005,.003,chrome,'metal',12)}
   box(xx,hh-.096,zz,ww-.13,.066,Math.max(.12,dd-.15),edge);
 if(style==='base'){box(xx,.39,zz,.14,.68,.27,leg,'metal');rb(xx,.058,zz,ww*.61,.09,dd*.69,.035,chrome,'metal')}
 else for(const s of [-1,1])for(const t of [-1,1])box(xx+s*(ww/2-.11),hh*.45,zz+t*(dd/2-.095),.064,hh*.88,.064,leg,'metal');
 h(name,xx,zz,ww,dd,0,hh);return hh
 }
 function books(xx,y,zz,ww,total,hh=.31){
 const n=total,step=ww/n;for(let i=0;i<n;i++){const ht=hh*(.64+.10*((i*7+seed)%4)),bw=Math.min(step-.018,.17);box(xx-ww/2+(i+.5)*step,y+ht/2,zz,bw,ht,.22,pageCol[(i+(seed%5))%5]);if(i%2===0)box(xx-ww/2+(i+.5)*step,y+.085,zz+.112,bw*.66,.018,.008,cream)}
 }
 function sheet(xx,y,zz,ss=.35){box(xx,y+.006,zz,ss,.012,ss*.70,'#e8e5d2');for(let j=0;j<3;j++)box(xx-.015,y+.014,zz-.055+j*.04,ss*.72-j*.025,.003,.007,'#88998b')}
 function bookshelf(name,xx,zz,ww,hh=1.72,style='books'){
 const dd=.50;box(xx,hh*.5,zz-.205,ww,hh,.07,'#b2aa94');
 for(const s of [-1,1])box(xx+s*(ww/2-.046),hh/2,zz,.091,hh,dd,wood);
 const n=hh>1.52?4:3;for(let j=0;j<=n;j++){let y=.12+j*(hh-.16)/n;box(xx,y,zz,ww,.056,dd,style==='books'?'#9eaaa1':wood);
 if(j<n&&(style==='books'))books(xx,y+.03,zz+.016,ww-.32,Math.min(14,Math.floor(ww*3.5)),(hh-.15)/n*.86);
 if(j<n&&style==='bins')for(let q=0;q<3;q++){let bx=xx-ww*.32+q*ww*.32;rb(bx,y+.125,zz,ww*.246,.19,.36,.033,['#a6ad96','#a49b85','#819c9e'][(q+j)%3]);box(bx,y+.14,zz+.185,.16,.063,.013,cream)}}
 h(name,xx,zz,ww,dd,0,hh);
 }
 function board(xx,y,ww,hh,style='white'){y=Math.min(y,H-.09-hh/2);
 box(xx,y,back+.034,ww+.10,hh+.09,.076,style==='pin'?wood:chrome);box(xx,y,back+.081,ww,hh,.025,style==='pin'?'#afaa86':style==='projection'?'#e4e6db':'#e9ebe0');
 const zp=back+.098;if(style==='white'){for(let i=0;i<4;i++)box(xx-ww*.15,y+hh*.23-i*.125,zp,ww*(.46-.06*i),.013,.006,ink);box(xx,y-hh*.5-.037,back+.113,ww*.72,.05,.12,chrome,'metal');box(xx+.29,y-hh*.5-.007,back+.13,.12,.018,.046,'#637668')}
 if(style==='pin'){for(let j=0;j<5;j++){let px=xx+ww*(-.34+.17*j);box(px,y+hh*(j%2?.09:-.08),zp+.003,.13+.06*(j%2),hh*.46,.013,pageCol[j]);box(px,y+hh*(j%2?.30:.13),zp+.013,.025,.026,.008,'#876856')}}
 if(style==='projection'){box(xx,y+hh*.54,back+.116,ww+.17,.085,.083,'#606a63');box(xx,y-hh*.52,back+.104,ww+.04,.04,.052,'#8b938a')};
 h('wall-board',xx,back+.064,ww+.10,.13,y-hh/2-.05,y+hh/2+.05);
 }
 function discFace(xx,y,zz,r,color){
 // X/Y-facing disc, used on washer drums and gauges; visible facing +Z.
 const n=22;for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;K.tri([xx,y,zz],[xx+r*Math.cos(a),y+r*Math.sin(a),zz],[xx+r*Math.cos(b),y+r*Math.sin(b),zz],color)}
 }
 function bench(name,xx,zz,ww,dd=.53){rb(xx,.427,zz,ww,.115,dd,.048,wood);for(const s of [-1,1]){box(xx+s*ww*.34,.22,zz,.12,.39,dd*.80,leg,'metal');box(xx+s*ww*.34,.038,zz,.31,.057,dd*.88,leg,'metal')}
 const id=h(name,xx,zz,ww,dd,0,.485);
 for(const [j,off] of (ww>=1.85?[[0,-ww*.248],[1,ww*.248]]:[[0,0]])){const sx=xx+off;
 addSeat({id:key(name+'-seat-'+j),colliderId:id,x:sx,z:zz,y:.485,yaw:0,floorY:0,label:'长凳',exits:[[sx,zz+.72],[sx-.26,zz+.77],[sx+.26,zz+.77]]})}return id}
 function diningSet(xx,y,zz){cone(xx,y+.013,zz,.14,.15,.026,cream,'matte',14);cone(xx,y+.056,zz,.053,.078,.080,'#c3c8b2','matte',10);box(xx+.22,y+.013,zz,.025,.024,.24,wood)}
 function flagMat(xx,y,zz,ww,dd,col){box(xx,y,zz,ww,.014,dd,col);for(let j=1;j<=6;j++)box(xx-ww/2+ww*j/7,y+.010,zz,.006,.005,dd-.03,'#9abc9f');for(let i=1;i<4;i++)box(xx,y+.010,zz-dd/2+dd*i/4,ww-.025,.005,.006,'#9abc9f')}
 function roll(xx,y,zz,ww,rad,col){rod([xx-ww*.5,y,zz],[xx+ww*.5,y,zz],rad,col,'matte',12);rod([xx-ww*.51,y,zz],[xx+ww*.51,y,zz],rad*.38,'#a39b87','matte',8)}
 function pedestal(xx,zz,ww,dd,hh){rb(xx,hh/2,zz,ww,hh,dd,.055,'#d6d7c6');box(xx,hh-.04,zz,ww+.024,.08,dd+.024,wood);h('pedestal',xx,zz,ww+.024,dd+.024,0,hh)}
 function compactFurniture(tbl,seatOpts={}){table('main-table',x,z,deskW,.68,.765,tbl);chair('visitor-seat',x,z+.84,0,seatOpts.stool?'stool':'chair');if(w>6.1){let dx=.87;chair('second-chair',x+dx,z+.80,0,seatOpts.stool?'stool':'chair')}}
  if(openSides){
 const ww=Math.min(w*.67,2.26),zz=back+Math.min(1.05,D*.22);
 if(ctx.asset44==='W02'&&rawCount===2){
  // Keep the four game seats. Lay each bench parallel to the passage,
  // with its seat normals and the three exits pointing into the aisle.
  const name='open-gallery-seat',dd=.49,bx=side*Math.min(4.01,Math.abs(x)+w/2-.43);
  const bz=back+ww/2+.53,seatHeight=.485;
  for(const sign of [-1,0,1])
   rb(bx+sign*dd/3,.4275,bz,dd/3-.006,.115,ww,.022,wood);
  for(const sign of [-1,1]){
   const p=bz+sign*ww*.34;
   box(bx,.22,p,dd*.8,.39,.12,leg,'metal');
   box(bx,.031,p,dd*.88,.057,.31,leg,'metal');
   box(bx,.365,p,dd*.96,.034,.18,leg,'metal')
  }
  const colliderId=h(name,bx,bz,dd,ww,0,seatHeight);
  for(const j of [0,1]){
   const p=bz+(j?1:-1)*ww*.248;
   addSeat({id:key(name+'-seat-'+j),colliderId,x:bx,z:p,y:seatHeight,
    yaw:side*Math.PI/2,floorY:0,label:'长凳',
    exits:[[bx-side*.72,p],[bx-side*.77,p-.26],[bx-side*.77,p+.26]]})
  }
 }else bench('open-gallery-seat',x,zz,ww,.49);
 if(kind==='display'||kind==='fitness'){const xx=x+Math.min(w*.26,1.29),pz=zz+.50;const r=.15;cone(xx,.23,pz,r*.71,r,.45,accent,'metal',10);cone(xx,.52,pz,.09,.041,.13,cream,'matte',8);c('open-marker',xx,pz,r,0,.59)}
 note('敞开式游戏停留区：双向开放、仅立柱和轻遮蔽，配置普通长凳');return items;
 }
 if(compact){
 const bw=Math.min(w-.55,2.04),xx=x+(seed%2===0?-.1:.1),zz=back+.41;
 if(['reading','storage','dining'].includes(kind))bookshelf('small-display-shelf',xx,zz,bw,1.37,kind==='reading'?'books':kind==='storage'?'bins':'empty');
 else{board(xx,Math.min(1.55,H-.48),bw,.67,['classroom','seminar','service'].includes(kind)?'white':'pin');
 if(['studio','workshop','laundry','dorm','dining'].includes(kind)){const nW=Math.min(1.46,bw);box(xx,.825,zz,nW,.088,.52,wood);h('small-type-shelf',xx,zz,nW,.52,.78,.87);
 if(kind==='studio')roll(xx,.966,zz,nW*.72,.094,accent);else if(kind==='dorm'||kind==='laundry')for(let j=0;j<3;j++)rb(xx,.895+.052*j,zz,.48,.052,.30,.019,pageCol[(seed+j)%5]);else for(let j=0;j<3;j++)cone(xx+.24*(j-1),.934,zz,.095,.062,.14,pageCol[j],'matte',6);
 }}
 bench('compact-rest-seat',xx,Math.max(back+1.54,-.28),1.29,.48);
 note('小尺度公共角：保持正常尺度的单坐凳、类型展架或图板，未安装成套房间家具');return items;
 }
 switch(kind){
 case'classroom':{
 board(x,1.84,Math.min(maxW,3.92),.97);compactFurniture('legs');
 sheet(x-.25,.766,z,.36);box(x+.43,.807,z,.27,.083,.17,'#879788');if(w>5.4){let xx=toX(w*.18);table('side-desk',xx,z-.15,1.26,.65);sheet(xx,.761,z-.14);chair('side-chair',xx,z+.69)}
 note('带书写痕迹及托槽的白板、学生桌椅与练习纸');break}
 case'studio':{
 board(x,1.95,Math.min(maxW,2.88),.76,'pin');compactFurniture('legs',{stool:true});
 flagMat(x-.10,.779,z+.028,deskW*.58,.41,'#668e7d');roll(x+.16,.902,z-.19,deskW*.62,.115,['#b58e6c','#869dac','#b2979d'][seed%3]);box(x-deskW*.32,.803,z+.04,.37,.022,.044,'#d5bc85');rod([x+deskW*.36,.78,z-.19],[x+deskW*.36,1.17,z-.18],.024,leg,'metal');rod([x+deskW*.36,1.17,z-.18],[x+deskW*.24,1.33,z-.09],.023,leg,'metal');cone(x+deskW*.24,1.30,z-.09,.109,.041,.095,wood,'metal',10);
 note('布卷、刻度裁切垫、织物色板、关节工作灯和操作凳');break}
 case'workshop':{
 box(x,1.83,back+.07,maxW,.86,.105,'#a7a18b');for(let j=0;j<3;j++)for(let k=0;k<5;k++)box(x+(k-2)*maxW*.15,1.56+j*.165,back+.127,.033,.032,.015,'#656d62');h('pegboard',x,back+.07,maxW,.105,1.39,2.27);
 table('workbench',x,z,deskW,.78,.85);box(x,.756,z,deskW+.02,.12,.86,'#82988b');box(x,.846,z,deskW,.043,.8,'#c5bd9e');for(let j=0;j<3;j++){let xx=x+(j-1)*deskW*.22;box(xx,.92,z-.08,.24,.11+.025*j,.18,pageCol[j])}
 rod([x-.49,.89,z+.18],[x+.10,.89,z+.18],.018,chrome,'metal');box(x-.47,.902,z+.11,.035,.044,.16,chrome,'metal');box(x-.16,.902,z+.108,.046,.053,.17,chrome,'metal');
 chair('technician-stool',x,z+.92,0,'stool');note('厚台面样件工作台、量具、伸手可见的挂板孔阵、三脚凳');break}
 case'seminar':{
 board(x,1.87,Math.min(maxW,3.36),1.03,'projection');const ww=Math.min(maxW*.87,3.0);rb(x,.745,z,ww,.09,.91,.34,wood);box(x,.39,z,.43,.68,.31,chrome,'metal');rb(x,.06,z,ww*.46,.08,.51,.05,leg,'metal');h('meeting-table',x,z,ww,.91,0,.79);
 const dx=ww>.2?Math.min(.64,ww*.24):0;chair('discussion-a',x-dx,z+.88);chair('discussion-b',x+dx,z+.88);sheet(x-.27,.795,z+.05);cone(x+.10,.854,z+.03,.052,.063,.12,'#738a7e','matte',10);box(x+.32,.827,z-.08,.34,.06,.22,'#7c8981');
 note('带卷轴的投影幕、圆角会议桌、成对讨论席、会议资料');break}
 case'reading':{
 bookshelf('reading-shelf',x,zb,maxW,1.82);compactFurniture('base');sheet(x-.30,.768,z+.07,.42);box(x+.27,.819,z-.08,.44,.096,.31,'#8d9e8e');box(x+.27,.874,z-.08,.39,.019,.29,'#e1dac4');
 note('木端板金属层架、多层书脊、阅读桌与翻阅座');break}
 case'display':{
 const ww=Math.min(maxW,2.50),zz=back+.82;pedestal(x,zz,ww,.81,.84);for(const s of [-1,1])for(const t of [-1,1])box(x+s*(ww/2-.042),1.14,zz+t*.35,.033,.61,.033,chrome,'metal');box(x,1.45,zz,ww,.044,.82,'#aab8ae','metal');
 // 3D folded display pieces, not posters.
 for(let j=0;j<3;j++){const u=x+(j-1)*ww*.26,h1=.17+.07*j;cone(u,.864+h1*.5,zz,.133+.027*j,.045,h1,pageCol[(j+seed)%5],'matte',j+4);box(u,.875,zz+.26,.24,.045,.09,cream)}
 h('case-upper',x,zz,ww,.82,.84,1.47);bench('gallery-bench',x,z+.40,Math.min(maxW*.75,2.34));
 note('独立展台、细金属罩架、三件立体造型样品与观看长凳');break}
 case'lounge':{
 board(x,1.85,Math.min(maxW*.68,2.13),.73,'pin');chair('armchair',x+Math.min(.35,.10*w),z-.28,Math.PI,'soft');
 const xx=x-Math.min(1.06,w*.285);const ww=.60;cone(xx,.39,z+.06,.296,.30,.066,wood,'matte',18);cone(xx,.203,z+.06,.13,.10,.34,leg,'metal',12);c('round-side-table',xx,z+.06,.30,0,.424);sheet(xx,.425,z+.04,.25);
 const lx=x+Math.min(.92,w*.30),lz=back+.42;cone(lx,.056,lz,.18,.17,.084,chrome,'metal',12);rod([lx,.07,lz],[lx,1.58,lz],.024,leg,'metal',6);cone(lx,1.53,lz,.25,.13,.31,'#d5c3a3','matte',16);c('lamp',lx,lz,.19,0,1.70);
 if(w>5)chair('armchair-two',x-1.9,z-.36,Math.PI,'soft');note('软包单人椅、圆边几、织物落地灯、留言软木板');break}
 case'dining':{
 const ww=Math.min(maxW,2.66);bookshelf('dish-cabinet',x,zb,maxW,1.42,'empty');
 for(let j=0;j<3;j++){const xx=x+(j-1)*maxW*.24;for(let k=0;k<3;k++)cone(xx,.198+k*.028,zb+.025,.162,.17,.03,'#d7ddcc','matte',14);for(let k=0;k<2;k++)cone(xx-.10+.19*k,.665,zb+.028,.052,.069,.12,'#91a591','matte',10)}
 table('dining-table',x,z,ww,.73,.755);diningSet(x-ww*.23,.758,z);diningSet(x+ww*.22,.758,z);bench('dining-bench',x,z+.91,ww*.93,.44);note('餐具层柜、叠放餐盘、碗筷、餐桌及公共长凳');break}
 case'laundry':{
 const n=w>4.7?3:2,unit=Math.min(.78,(w-.65)/n),mz=back+.47;
 for(let j=0;j<n;j++){let xx=x+(j-(n-1)/2)*(unit+.08);rb(xx,.51,mz,unit,1.02,.76,.034,'#f4f4f0');
 box(xx,.502,mz+.378,unit*.962,.902,.019,'#e9eaeb');
 box(xx,.906,mz+.389,unit*.944,.099,.022,'#50575c');
 box(xx-.17,.908,mz+.403,.156,.082,.016,'#f8f9f8');
 box(xx+.052,.909,mz+.403,.133,.059,.012,'#252b33');
 for(let d of [-1,0,1])box(xx+.054+d*.026,.908,mz+.410,.014,.016,.003,'#83bdc6');
 discFace(xx+unit*.297,.907,mz+.405,.033,'#dadad9');
 for(let k=0;k<6;k++)discFace(xx,.454,mz+.389+k*.0041,unit*(.407-.003*k),k?'#252930':'#989b9d');
 discFace(xx,.454,mz+.416,unit*.302,'#5b6067');discFace(xx,.452,mz+.418,unit*.279,'#1c2128');
 discFace(xx,.429,mz+.421,unit*.208,'#2d3740');
 h('washing-machine-'+j,xx,mz,unit,.85,0,1.025)}
 const xx=x+Math.min(.61,.16*w),ww=Math.min(1.3,w*.37);table('folding-table',xx,z+.00,ww,.55,.80);for(let j=0;j<3;j++)rb(xx,.835+j*.049,z,.39,.045,.25,.019,['#aeb5a5','#b3a695','#9baeb0'][j]);chair('folding-stool',xx,z+.81,0,'stool');
 const bx=x-Math.min(.79,w*.25);rb(bx,.34,z,.49,.68,.48,.04,'#8e9d90');for(let j=0;j<4;j++)box(bx,.14+.12*j,z+.244,.40,.024,.012,'#c1c7b6');h('hamper',bx,z,.49,.48,0,.68);
 note('带滚筒玻璃门的洗衣机、透气洗衣篮、叠衣桌和三脚凳');break}
 case'dorm':{
 const ww=Math.min(2.37,maxW),dd=1.02,bz=back+.65;for(const s of [-1,1])for(const t of [-1,1])box(x+s*(ww/2-.046),1.01,bz+t*(dd/2-.048),.075,2.02,.075,leg,'metal');
 box(x,1.63,bz,ww,.13,dd,wood);rb(x,1.75,bz,ww-.12,.13,dd-.07,.075,'#c4ccc0');rb(x+ww*.32,1.85,bz,.49,.109,.66,.09,'#e1e1d1');box(x-ww*.15,1.83,bz,ww*.52,.042,.96,accent);
 box(x,1.97,bz-dd*.47,ww,.052,.043,leg,'metal');box(x-ww*.12,1.96,bz+dd*.47,ww*.70,.056,.048,leg,'metal');box(x,.757,bz+.05,ww-.18,.088,.61,wood);box(x,.398,bz-.18,ww-.20,.62,.052,'#c0beaa');
 const lx=x+ww*.365;
 at(lx,0,bz,0,()=>bedLadder45(K,{axis:0,face:dd*.5,deck:1.63,width:Math.min(.36,ww*.213),reach:.036}));
 h('loft-bed-desk',x,bz+.036,ww,dd+.15,0,2.05);chair('study-chair',x-.21,bz+.99);sheet(x-.18,.805,bz+.04,.36);note('组合上床下桌、护栏和梯档、枕被及独立书桌椅');break}
  case'commons':{
 board(x,1.94,Math.min(maxW,3.06),.85,'pin');table('common-island',x,z,deskW,.79,.78,'base');for(let j=0;j<3;j++)box(x+(j-1)*.27,.812,z-.11,.20,.056,.18,pageCol[(j+1)%5]);cone(x+.13,.882,z+.09,.061,.068,.19,accent,'matte',10);for(let i=0;i<3;i++)rod([x+.10+i*.026,.88,z+.09],[x+.09+i*.05,1.05,z+.085],.008,pageCol[i],'matte',4);bench('common-bench',x,z+.96,Math.min(2.39,deskW),.48);
 note('活动布告栏、带文具筒的长岛桌和长凳');break}
 case'service':{
 const ww=Math.min(maxW,2.82),zz=back+.82;rb(x,.48,zz,ww,.94,.70,.075,'#a9b6a6');rb(x,.96,zz,ww+.09,.085,.82,.07,cream);for(let i=0;i<8;i++)box(x-ww*.42+i*.12*ww,.47,zz+.357,.038,.75,.018,wood);h('public-service-desk',x,zz,ww+.09,.82,0,1.01);
 const bx=x-ww*.22;for(let j=0;j<3;j++){box(bx+.13*j,1.24,zz-.02,.10,.35,.09,pageCol[j]);box(bx+.13*j,1.29,zz+.031,.073,.09,.009,cream)}box(x+ww*.20,1.12,zz,.46,.20,.064,'#62796c');box(x+ww*.20,1.10,zz+.038,.37,.105,.008,'#c5cec0');chair('waiting-seat',x,z+.27);
 note('白面接待柜、凸纹饰条、立式彩页及等候席');break}
 case'fitness':{
 const zz=back+.42,ww=Math.min(maxW,2.98);box(x,.67,zz,ww,.11,.59,'#7c9183','metal');for(const s of [-1,1])box(x+s*(ww/2-.08),.39,zz,.10,.72,.47,chrome,'metal');h('fitness-rack',x,zz,ww,.63,0,1.08);
 for(let j=0;j<4;j++){const xx=x+(j-1.5)*ww*.22;cone(xx,.80,zz,.107,.153,.18,pageCol[j],'matte',10);cone(xx,.945,zz,.153,.052,.13,pageCol[j],'matte',10);for(let q=0;q<3;q++)box(xx,.79+q*.066,zz+.13,.115,.016,.018,'#b3bcab')}
 const mx=x-Math.min(.70,w*.22);rb(mx,.018,z+.06,.61,.032,1.45,.064,'#8fa7a3');for(const off of [-.48,-.41,.43,.50])box(mx,.036,z+off,.51,.006,.014,'#bccabb');
 const xx=x+Math.min(.53,w*.17);bench('fitness-bench',xx,z-.20,Math.min(maxW*.69,1.81),.51);note('低位器材架、分色训练球、运动垫和休息凳');break}
 case'storage':{
 bookshelf('materials-rack',x,zb,Math.min(maxW,3.25),1.86,'bins');const xx=x+Math.min(.53,w*.16);rb(xx,.23,z-.14,.83,.08,.54,.034,chrome,'metal');for(const s of [-1,1])for(const t of [-1,1])rod([xx+s*.295,.13,z-.14+t*.17],[xx+s*.295+.045,.13,z-.14+t*.17],.08,'#526b61','matte',8);for(const s of [-1,1])rod([xx+s*.33,.24,z-.36],[xx+s*.33,.84,z-.36],.022,leg,'metal',5);rod([xx-.33,.84,z-.36],[xx+.33,.84,z-.36],.023,leg,'metal',5);rb(xx,.418,z-.10,.53,.30,.39,.024,'#b7a087');box(xx,.43,z+.099,.15,.062,.005,cream);h('materials-cart',xx,z-.14,.83,.57,0,.87);
 chair('sorting-stool',x-Math.min(.54,w*.20),z+.38,0,'stool');note('分层通用物料盒架、有轮小推车、标签及整理凳');break}
 case'porch':{
 const ww=Math.min(maxW,2.48);board(x,1.88,ww,.72,'pin');bench('entry-bench',x,z-.27,Math.min(ww,2.46),.51);
 const xx=x+(rawCount===2?side:1)*Math.min(w*.34,1.97),zz=back+.53;cone(xx,.245,zz,.182,.245,.47,wood,'matte',14);for(let j=0;j<7;j++){let a=j*2.399+seed%3,dx=.26*Math.cos(a),dz=.20*Math.sin(a),H=.79+.14*(j%3);rod([xx,.44,zz],[xx+dx,H,zz+dz],.018,'#708872','matte',4);K.tri([xx+dx,H,zz+dz],[xx+dx-.079,H+.16,zz+dz-.026],[xx+dx+.048,H+.20,zz+dz+.033],'#879978')}
 c('entry-planter',xx,zz,.26,0,1.14);note('入口停留长凳、种植盆和软木通知牌');break}
 default:{
 board(x,1.78,Math.min(maxW,2.51),.72,'pin');bench('flex-seat',x,z+.09,Math.min(maxW*.80,2.22));note('可变公共等候区：普通长椅与公告展板');break}
 }
 return items; 
}
