import {bedLadder45} from '../../bed-ladder45.mjs';

// Local right-handed room frames. The back wall is negative Z.
// All geometry and colliders share the same origins and dimensions.
const steel='#dce4e4',silver='#92a3a4',dark='#374e57',oak='#e4bf93',edge='#c69c73',white='#f0f1ee';

function machineRow({K,pfx,w,cx,D,hit,rawCount,part}) {
 const {box,rb,rod,tri,at}=K,back=-D/2+.18,single=rawCount===1;
 const n=4,gap=.705,x0=single?cx-w/2+.15:cx-n*gap/2,teal='#266991',ice='#eef0ee';
 function disc(x,y,z,r,c){
  for(let j=0;j<32;j++){
   const a=j*Math.PI/16,b=a+Math.PI/16;
   tri([x,y,z],[x+Math.cos(a)*r,y+Math.sin(a)*r,z],[x+Math.cos(b)*r,y+Math.sin(b)*r,z],c);
  }
 }
 // Glazed tile upstand, hoses and service connections. No copied logos or codes.
 box(cx,1.03,back+.014,w-.005,2.06,.026,'#e7ebe9');
 for(let k=1;k<7;k++)box(cx,k*.293,back+.029,w-.01,.004,.002,'#b6bfbc');
 for(let k=1;k<8;k++)box(cx+(k/8-.5)*w,1.02,back+.029,.004,2.028,.002,'#bcc5c3');
 const strips=[[0,1,2,3,4,5],[1,2],[0,1,6,4,3],[0,1,6,2,3],[5,6,1,2],[0,5,6,2,3],[0,5,6,2,3,4],[0,1,2],[0,1,2,3,4,5,6],[0,1,2,5,6,3]];
 const seg=[[0,2,1], [1,1,0],[1,-1,0],[0,-2,1],[-1,-1,0],[-1,1,0],[0,0,1]];
 function digit(x,y,z,n,r,c){
  for(const j of strips[n]){const [dx,dy,h]=seg[j];box(x+dx*r,y+dy*r,z,h?r*1.79:r*.29,h?r*.29:r*1.79,.0025,c)}
 }
 for(let j=0;j<n;j++){
  part?.('washer',j);
  const x=x0+(j+.5)*gap,z=back+.498,face=z+.352;
  rb(x,.486,z,.663,.916,.692,.027,'#f1f3f3');
  box(x,.053,z,.612,.104,.628,'#646e72');
  box(x,.445,face,.652,.748,.015,ice);
  part?.('panel',j);
  box(x,.886,face,.652,.126,.017,'#e4e9eb');
  box(x-.199,.881,face+.014,.212,.085,.018,'#f3f6f5');
  box(x-.199,.89,face+.026,.129,.019,.005,dark);
  box(x+.049,.886,face+.015,.184,.097,.015,'#152c36');
  for(let k=0;k<3;k++)digit(x-.002+.049*k,.885,face+.027,[0,3,9][k],.011,'#75d9e0');
  for(const a of [-1,1])disc(x+.023,.885+.011*a,face+.028,.0025,'#75d9e0');
  for(let k=0;k<4;k++)box(x+.228,.914-k*.016,face+.014,.112-(k%2)*.04,.004,.004,'#819096');
  part?.('washer',j);
  disc(x-.244,.755,face+.012,.049,teal);digit(x-.244,.755,face+.016,j+1,.014,white);
  disc(x,.493,face+.017,.256,'#65737c');
  disc(x,.493,face+.022,.249,'#131e25');
  disc(x,.493,face+.028,.208,'#20313c');
  for(let i=0;i<12;i++){
   const a=1.63+i*.092,b=a+.092;
   rod([x+.215*Math.cos(a),.493+.215*Math.sin(a),face+.031],[x+.215*Math.cos(b),.493+.215*Math.sin(b),face+.031],.005,'#607481','metal',4);
  }
  box(x+.196,.114,face+.01,.151,.091,.006,'#bcc6ca');
  box(x+.196,.111,face+.014,.145,.085,.006,white);
  box(x+.196,.148,face+.02,.029,.006,.005,dark);
  part?.('service');
  box(x-.146,1.297,back+.052,.102,.102,.039,'#f8f7ed');
  box(x-.146,1.302,back+.086,.043,.041,.03,silver);
  rod([x-.146,1.306,back+.095],[x-.202,.74,back+.107],.008,'#b0aca5','matte',5);
  rod([x+.144,1.122,back+.038],[x+.144,1.122,back+.139],.029,silver,'metal',8);
  rod([x+.144,1.122,back+.139],[x+.144,.512,back+.13],.015,'#d6d8d4','matte',6);
  hit(pfx+'washing-machine-'+j,x,z+.018,.676,.752,0,.96);
 }
 // In narrow floor plates the dry counter turns the corner well clear of the door arc.
 const c=single?cx+w*.276:cx+w/2,az=single?0:-Math.PI/2,cz=single?back+.032:back+1.966,L=single?2.014:1.762;
 function solid(id,u,v,width,depth,y0,y1){
  hit(pfx+id,c+(single?u:-v),cz+(single?v:u),width,depth,y0,y1,az)
 }
 at(c,0,cz,az,()=>{
  box(0,1.175,.022,L,1.77,.04,'#e5ebe8');
  box(0,.909,.236,L+.012,.055,.475,'#c0bebf');
  box(0,.969,.069,L,.117,.059,'#d4d6d5');
  solid('dryer-station',0,.236,L+.012,.475,.881,.939);
  box(0,1.805,.05,L,.53,.03,'#edf1ed');
  box(0,1.807,.067,L-.043,.483,.011,'#b0c0c4','metal');
  box(0,1.545,.081,L,.053,.105,'#f3f4f2');
  for(const a of [-1,1])box(a*(L*.5-.052),.726,.111,.043,.308,.148,silver,'metal');
  box(0,1.349,.066,.122,.092,.03,'#f4f4f1');
  for(const a of [-1,1])box(a*.017,1.346,.084,.007,.017,.007,silver);
  for(let i=0;i<2;i++){
   part?.('dryer',i);
   const x=(i-.5)*L*.48;
   rb(x,1.267,.108,.239,.291,.127,.023,'#f6f7f5');
   box(x-.063,1.212,.179,.081,.121,.017,'#eef0ef');
   disc(x-.063,1.223,.19,.012,'#a93329');
   rod([x-.072,1.353,.229],[x+.069,1.353,.229],.055,'#f4f5f2','matte',16);
   rod([x-.091,1.353,.229],[x-.071,1.353,.229],.047,'#222c34','matte',12);
   rb(x+.065,1.352,.229,.098,.106,.104,.039,white);
   rod([x+.021,1.326,.229],[x+.045,1.184,.23],.028,'#f7f7f6','matte',10);
   box(x+.014,1.279,.247,.022,.033,.017,teal);
   let prev=[x+.045,1.184,.23];
   for(let k=1;k<=8;k++){
    const t=k/8,p=[x+.045+.07*t*t,1.184-.222*t,.23+.081*t*t];
    rod(prev,p,.007,white,'matte',5);prev=p
   }
   for(let k=1;k<=66;k++){
    const a=k*Math.PI/3,next=[x+.115-k*.0037,.966-.020*Math.sin(a),.29+.021*Math.cos(a)];
    rod(prev,next,.0067,'#f6f7f6','matte',4);prev=next;
   }
   rod(prev,[x-.079,1.145,.12],.007,'#f2f4f0','matte',5);
   solid('hair-dryer-'+i,x,.151,.275,.27,1.108,1.435)
  }
 });
 return ['滚筒洗衣机 '+n+' 台','同室壁挂吹风机 2 台','镜前操作台'];
}

function sleepingRoom({K,pfx,D,H,cx,w,side,rawCount,accent,hit,addSeat,beds,seed,part}){
 const {at,box,rb,rod}=K,back=-D/2+.18,post='#d0dcdd',tint=['#8eabb3','#87a49b','#b9a58b','#9aabbc'];
 // Opposite rows, tucked seats and a clear approach to the ladder.
 const paired=rawCount===2&&w>=3.54,chair=paired?.701:.817;
 const positions=rawCount===1?[[-1,-.58],[1,-.58]]:paired?
  [[side,back+1.10],[side,back+3.29],[-side,back+1.10]]:
  [[-side,back+1.10],[side,back+3.29]];
 for(const [j,[sign,z]] of positions.entries()){
  const x=cx+sign*(w/2-.554),yaw=-sign*Math.PI/2,cs=Math.cos(yaw),sn=Math.sin(yaw);
  const P=(u,v)=>[x+cs*u+sn*v,z-sn*u+cs*v];
  const bed=pfx+'loft-'+j,ch=pfx+'chair-'+j,gu=.737,top=1.779;
  if(w<3.1||H<2.39||z-1.047<back-.002||z+1.047>D/2-.17)throw Error('Student room clearance '+pfx);
  at(x,0,z,yaw,()=>{
   part?.('frame',j);
   // Metal frame, true rail gap, five rungs and a layered mattress.
   for(const a of [-1,1])for(const b of [-1,1]){
    box(a*1.009,1.035,b*.463,.046,2.07,.046,steel,'metal');
    box(a*1.009,.023,b*.463,.064,.046,.064,dark);
   }
   box(0,1.613,0,2.062,.091,.963,post,'metal');
   box(0,1.675,0,2.017,.043,.919,oak);
   rb(0,1.737,0,1.975,.084,.906,.058,'#dce2d9');
   part?.('pillow',j);
   rb(-.734,1.83,0,.401,.098,.692,.083,white);
   part?.('frame',j);
   rb(.198,1.817,0,1.259,.072,.887,.052,tint[(seed+j)%4]);
   box(-.316,1.858,0,.098,.013,.873,'#d7dddc');
   for(const u of [-1,1]){
    box(u*1.009,1.889,0,.035,.225,.902,steel,'metal');
   }
   for(const [u,v] of [[-1.01,gu-.228],[gu+.228,1.016]]){
    box((u+v)/2,1.878,.46,v-u,.15,.045,oak);
    box((u+v)/2,2.031,.46,v-u,.036,.036,steel,'metal');
    box(v-.017,1.875,.46,.034,.338,.034,post,'metal');
   }
   box(0,2.035,-.46,2.018,.034,.038,post,'metal');
   const rail=Math.min(H-.22,2.572);
   for(const a of [-1,1]){
    for(const b of [-1,1])rod([a*1.009,2.02,b*.462],[a*1.009,rail,b*.462],.011,steel,'metal',6);
    rod([a*1.009,rail,-.462],[a*1.009,rail,.462],.012,post,'metal',6);
    rod([-1.009,rail,a*.462],[1.009,rail,a*.462],.011,post,'metal',6);
   }
   part?.('ladder',j);
   bedLadder45(K,{axis:gu,face:.485,deck:1.613,width:.363,reach:.078});
   part?.('frame',j);
   // Warm timber cupboard, cubbies, worktop and desk chair.
   box(-.764,.81,-.023,.454,1.567,.831,edge);
   box(-.764,.622,.402,.423,1.105,.028,oak);
   box(-.764,1.381,.402,.423,.387,.028,oak);
   box(-.59,1.291,.424,.021,.12,.021,steel,'metal');
   box(-.59,.978,.424,.021,.185,.021,steel,'metal');
   box(.195,.756,.035,1.47,.058,.687,oak);
   box(.195,.789,-.348,1.454,1.541,.022,'#d9d9cb');
   for(const u of [-.511,.914])box(u,.804,-.128,.042,1.54,.619,oak);
   for(const y of [.916,1.221,1.543])box(.194,y,-.282,1.404,.032,.301,oak);
   for(const u of [-.106,.439])box(u,1.23,-.286,.028,.612,.312,edge);
   part?.('books',j);
   for(let k=0;k<5;k++){
    // Keep silhouettes stable so the room can reuse the same light volume across storeys.
    const height=.174+.009*((k+2*j+(sign<0?3:0))%7);
    box(-.423+k*.047,.934+height/2,-.232,.042,height,.204,[steel,accent,edge,white,dark][k]);
   }
   part?.('frame',j);
   box(.718,.372,-.037,.322,.705,.604,edge);
   for(const i of [0,1,2]){
    box(.719,.155+i*.216,.274,.311,.204,.027,oak);
    box(.718,.216+i*.216,.291,.104,.017,.014,silver,'metal');
   }
   part?.('paper',j);
   rb(-.109,.791,.121,.307,.012,.212,.014,white);
   box(-.109,.8,.121,.013,.007,.204,edge);
   part?.('frame',j);
   box(.258,1.095,-.316,.141,.065,.018,'#efece2');
   for(const a of [-.033,.033])for(const b of [-.008,.008])box(.258+a+b,1.1,-.306,.003,.012,.003,'#484e47');
   part?.('chair',j);
   const sx=-.113,sz=chair;
   for(const a of [-1,1])for(const b of [-1,1])rod([sx+a*.194,.025,sz+b*.179],[sx+a*.163,.422,sz+b*.161],.016,silver,'metal',6);
   rb(sx,.429,sz,.43,.064,.414,.048,'#aab9ba');
   for(const k of [-1,1])rod([sx+k*.167,.416,sz+.165],[sx+k*.167,.792,sz+.208],.016,silver,'metal',6);
   rb(sx,.753,sz+.197,.434,.228,.049,.02,'#b6c5c6');
  });
  // Model the desk separately so a seated player can fit underneath the loft.
  hit(bed+'-frame',x,z,2.061,.968,1.565,2.07,yaw);
  hit(bed+'-cabinet',...P(-.764,-.003),.465,.857,0,1.584,yaw);
  hit(bed+'-desktop',...P(.195,.035),1.47,.687,.727,.785,yaw);
  hit(bed+'-drawer',...P(.718,-.021),.343,.645,0,.716,yaw);
  hit(bed+'-shelf',...P(.195,-.27),1.426,.337,.789,1.556,yaw);
  for(const a of [-1,1])hit(bed+'-end-'+a,...P(a*1.009,0),.046,.965,0,1.613,yaw);
  hit(bed+'-ladder',...P(gu,.539),.425,.109,0,1.65,yaw);
  const approach=P(gu,1.104),up=P(gu,.386);
  beds.push({id:bed,x,z,y:top,surfaceY:top,floorY:0,yaw:yaw-Math.PI/2,elevated:true,colliderId:bed+'-frame',label:'高架床 '+(j+1),bedWidth:.90,bedLength:2,headClearance:H-.076-top,approach,ladderBase:approach,ladderTop:up,ladderFoot:P(gu,.564),exits:[approach,P(gu,1.32),P(gu-.086,1.42)],guardGap:.456,posture:'lying',pillow:P(-.73,0),feet:P(.75,0)});
  const [sx,sz]=P(-.113,chair),ez=paired?w/2-.554:1.537;
  hit(ch,sx,sz,.44,.44,0,.88,yaw);
  addSeat({id:ch,x:sx,z:sz,y:.461,yaw,floorY:0,colliderId:ch,exits:[P(-.113,ez),P(-.394,ez),P(.166,ez)],label:'书桌椅 '+(j+1)});
 }
 return ['上床下桌 '+positions.length+' 套','五级床梯、衣柜、书架与座椅'];
}
export function studentFurnish(ctx){
 if(ctx.kind==='laundry'&&ctx.level===0)return machineRow(ctx);
 if(ctx.kind==='dorm')return sleepingRoom(ctx);
 throw Error('Unexpected student room program '+ctx.kind);
}
