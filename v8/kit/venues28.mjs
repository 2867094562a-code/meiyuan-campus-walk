import {gymStage45} from './gymStage45.mjs';
import {gymTier45} from './gymTier45.mjs';
// Anonymous game interiors. Layouts and scales are illustrative, fitted inside the frozen footprints.
// Visual mesh and walk/collision data use the SAME dimensional construction.
const silver='#9ba9ad',black='#343944',warm='#fff7e6',cobalt='#1d528a';
const PI=Math.PI;
function tools(K,api){
 const B=(...a)=>K?.box(...a),R=(a,b,r,c=silver)=>K?.rod(a,b,r,c,'metal',7);
 function wall(id,x,y,z,w,h,d,c,m='matte'){B(x,y,z,w,h,d,c,m);api?.box(id,x,z,w,d,y-h/2,y+h/2)}
 function level(id,x,z,w,d,y,col,base=0){
  if(y-base>.001)B(x,(y+base)/2,z,w,y-base,d,col);
  api?.sup(id,x,z,w,d,y,base);
 }
 function rail(id,x,z,y,X,Z,Y,h=.97,wood=false,postPitch=0){
  const length=Math.hypot(X-x,Z-z),count=Math.ceil(length/(X===x&&postPitch>0?postPitch:1.22));
  // Long horizontal galleries use a symmetric grid straddling court centre.
  // The end bays close against their corner posts. Collision remains continuous.
  const posts=[0];
  if(postPitch>0&&X>x){
   for(let u=(Math.floor(x/postPitch-.5)+1.5)*postPitch;u<X;u+=postPitch)
    posts.push((u-x)/(X-x));
  }else for(let i=1;i<count;i++)posts.push(i/count);
  posts.push(1);
  for(const t of posts){
   const px=x+(X-x)*t,pz=z+(Z-z)*t,py=y+(Y-y)*t;
   R([px,py-.045,pz],[px,py+h,pz],.023)
  }
  for(let v of [.31,.63,1])R([x,y+v*h,z],[X,Y+v*h,Z],v===1?.035:.015,v===1&&wood?'#805038':silver);
  // Split sloping rails so the invisible barrier follows the posts and no passage below is occluded.
  if(api)for(let j=0;j<count;j++){
   const t=(j+.5)/count,py=y+(Y-y)*t,span=Math.abs(Y-y)/count*.5;
   api.box('guard-'+id+'-'+j,x+(X-x)*t,z+(Z-z)*t,Math.abs(X-x)/count+.068,Math.abs(Z-z)/count+.068,py-span-.04,py+span+h+.04)
  }
 }
 function folded(a,b,c,d,delta,col,kind="matte"){
  if(!K)return;
  const p=[a,b,c,d],u=p.map(q=>q.map((v,i)=>v+delta[i]));
  K.q(a,b,c,d,col,kind);K.q(u[3],u[2],u[1],u[0],col,kind);
  for(let j=0;j<4;j++){const k=(j+1)%4;K.q(p[j],u[j],u[k],p[k],col,kind)}
 }
 return {B,R,wall,level,rail,folded}
}
function seat28(K,api,id,x,y,z,dir,hall,seq){
 // dir -1 looks along local -Z, +1 along +Z. Walking space lies in front, not between high risers.
 const yaw=dir<0?0:PI, w=hall?.71:.686, depth=hall?.537:.455, lift=hall?.461:.444;
 if(api){
  const c=api.box(id,x,z,w,depth,y,y+(hall?1.08:.846));
  const exits=[0,-0.125,0.125].map(shift=>[x+shift,z+dir*(hall?.681:.643)]);
  api.seat(id,x,z,y+lift,yaw,y,c,exits,hall?'立言软席':id.startsWith('gym-tier-')?'体育馆高区座':'体育馆看台座')
 }
 if(!K)return;
 // The upper side banks show red shells among the blues. The low rows
 // and the far end use more warm orange. Keep the original seat indices.
 const upper=id.startsWith('gym-tier-'),sample=((Math.imul(seq+301,2654435761)>>>0)^Math.imul(seq*seq+7,7919))>>>0;
 const blue=['#498bc6','#4282be','#407db9','#4d8ecb','#4482bf'][seq%5];
 const warm=upper?(seq%3?'#d63e29':'#c92e24'):(seq%3?'#e55e22':'#ea7327');
 const color=hall?blue:sample%101<(upper?44:71)?warm:seq%2?'#0971b8':'#2185c4';
 K.at(x,y,z,yaw,()=>{
  const {box,q}=K;
  const side=hall?.307:.272,top=hall?1.034:.86,base=hall?.49:.428;
  // Upholstery with bevelled upper corners, a separate sloping back and a dark shell.
  function pad(w,h0,h1,d,t,c,angle){
   let corners=[[-w,h0],[w,h0],[w,h1-.059],[w-.045,h1],[-w+.045,h1],[-w,h1-.059]];
   const f=corners.map(([X,Y])=>[X,Y,d+(Y-h0)*angle]),b=f.map(([X,Y,Z])=>[X,Y,Z+t]);
   for(let i=1;i<f.length-1;i++){K.tri(f[0],f[i+1],f[i],c);K.tri(b[0],b[i],b[i+1],c)}
   for(let i=0;i<f.length;i++){let j=(i+1)%f.length;q(f[i],f[j],b[j],b[i],c)}
  }
  if(hall){
   box(0,.202,.023,.46,.399,.305,'#656469','metal');
   box(0,.045,.044,.50,.079,.355,'#858181','metal');
   box(0,.345,-.027,.566,.076,.426,'#626970');
   box(0,.419,-.048,.555,.084,.422,color);
   pad(.301,.337,.968,.179,.047,'#626977',.068);
   pad(.288,.459,top,.103,.085,color,.085);
   pad(.257,.512,top-.027,.080,.030,['#5b96c7','#508bc5','#5088bd'][seq%3],.085);
   // A sewn slipcover draped over the existing back. The piping narrows at the two shoulders.
   const fabric=['#98bddd','#a0c2de','#94b8d7'][seq%3];
   const section=(i)=>{
     const u=i/4,x=.303*u,d=Math.abs(u),drop=.011*Math.sin(seq*1.534+u*5.04)+.024*d*d,
           fold=.008*Math.sin(i*5.21+seq*.916)*d*d+.003*Math.cos(i*1.87),narrow=d*d*d*d;
     return [[x,.858-drop,.097+fold],[x,.979-.025*narrow,.106+fold*.5],
       [x-.015*u*narrow,1.034-.032*narrow,.125],[x-.037*u*narrow,1.051-.026*narrow,.164],
       [x-.022*u*narrow,1.045-.028*narrow,.214],[x-.011*u*narrow,1.021-.037*narrow,.248],
       [x,.985-.032*narrow,.250+fold/2],[x,.866-drop,.238+fold]];
   };
   let old=section(-4);
   for(let n=-4;n<=4;n++){
     const next=section(n);
     if(n>-4)for(let h=0;h<7;h++)q(old[h],old[h+1],next[h+1],next[h],fabric);
     if(Math.abs(n)===4){
       const pole=[Math.sign(n)*.307,.951,.172];
       for(let j=0;j<7;j++)K.tri(pole,next[n>0?j:j+1],next[n>0?j+1:j],j===0?'#80a6cb':fabric)
     }
     old=next
   }
   // Exposed centre and a proud padded rim give a shallow fabric recess.
   pad(.204,.561,.802,.086,.010,'#568eb9',.085);
   for(let a of [-1,1]){
     box(a*.319,.43,.059,.043,.373,.245,'#666b77','metal');
     box(a*.223,.679,.088,.021,.226,.017,'#649dc6')
   }
   for(let a of [-1,1]){
    box(a*side,.427,.084,.051,.429,.119,black,'metal');
    box(a*side,.655,.007,.082,.062,.43,'#383d48')
   }
  }else{
   box(0,.20,.077,.10,.377,.14,'#404859','metal');box(0,.038,.042,.394,.065,.234,'#454d5a','metal');
   box(0,.361,.033,.448,.093,.227,'#353f4b','metal');
   // One moulded shell. The shallow seat pan rolls up into the back,
   // with a rounded lip and tapered shoulders. All corners stay within
   // the old seat prism, and the reference sitting height stays at .444.
   const rows=[[-.222,.427,.187],[-.194,.452,.239],[.049,.444,.249],
    [.105,.465,.25],[.134,.542,.25],[.158,.777,.248],
    [.166,.818,.233],[.168,.84,.20],[.17,.846,.163]];
   let prev;
   for(const [z,h,w] of rows){
    const r=h>.461,front=[],back=[];
    for(const f of [-1,0,1]){
     const lip=Math.abs(f),x=w*f;
     front.push([x,h+(r?0:lip*.011),z-(r?lip*.028:0)]);
     back.push([x,h+(r?0:lip*.011)-.026,z-(r?lip*.028:0)+(r?.034:0)])
    }
    for(let k=0;k<2;k++){
     if(prev){
      q(prev[0][k],front[k],front[k+1],prev[0][k+1],color);
      q(prev[1][k+1],back[k+1],back[k],prev[1][k],color)
     }else q(front[k],front[k+1],back[k+1],back[k],color)
    }
    if(prev)for(const i of [0,2])q(prev[0][i],prev[1][i],back[i],front[i],color);
    prev=[front,back]
   }
   for(let i=0;i<2;i++)q(prev[0][i],prev[1][i],prev[1][i+1],prev[0][i+1],color)
  }
 })
}
export function auditorium28(K,api){
 const {B,R,wall,level,rail,folded}=tools(K,api),W=25,D=25,H=9.70;
 const plaster='#f4f1ec',oak='#c3884c',step='#b3987d',sideWood=['#b77840','#b27a47','#c48a50','#bf854b','#b77a41'];
 // Side bays of timber below folded white acoustic panels.
 if(K)for(const s of [-1,1]){
  for(let i=0;i<38;i++)B(s*12.328,1.812,-12.13+i*.655,.087,3.624,.649,sideWood[(i+Math.floor(i/4)*2)%5]);
  B(s*12.267,.084,0,.044,.168,24.6,'#855332');
  for(let i=0;i<9;i++){
   const z=-12.26+i*2.725,off=(i%3===1?.27:.17);
   folded([s*12.237,3.62,z],[s*12.237,3.62,z+2.71],[s*(12.23-off),9.51,z+2.71],[s*12.23,9.51,z],[s*.085,0,0],plaster)
  }
  for(let j of [-6,1.42]){B(s*12.248,1.44,j,.045,1.26,.76,'#a2a3a2');for(let l=0;l<12;l++)B(s*12.211,.91+l*.093,j,.029,.04,.704,'#ddd9d1')}
 }
 // Stage and two independently walkable flights.
 level('stage',0,-10.522,24.4,3.716,.76,'#c3976b');
 wall('screen-frame',0,4.19,-12.243,16.44,6.79,.17,'#272932');
 B(0,4.325,-12.09,12.161,5.11,.125,'#c7d1d1');
 B(0,4.33,-12.01,11.956,4.844,.051,'#d7e0dc');
 B(0,7.472,-11.432,15.93,.561,.115,'#171821');
 K?.label(0,7.485,-11.362,11.42,.453,'校 园 文 化 讲 堂    ·    交 流 与 分 享','#ff5551');
 // Original neutral talk slide. The linework is procedural and contains no institutional artwork.
 for(let j=0;j<10;j++){
  const z=-11.953+j*.00196,y=2.04+j*.06;
  for(let i=0;i<24;i++){
   const X=i=>-5.921+i*.4934,Y=i=>y+.205*Math.sin(.39*i-.09*j)+.126*Math.cos(.72*i-.15*j);
   R([X(i),Y(i),z],[X(i+1),Y(i+1),z],.011,j%2?'#629199':'#a3b5ae')
  }
 }
 K?.label(0,4.95,-11.914,8.7,1.13,'校园文化讲堂','#304c5b');
 K?.label(0,3.82,-11.911,5.331,.399,'湄 园   /   学 术 交 流','#537580');
 wall('podium',-5.103,1.33,-10.946,.849,1.132,.542,'#633a29');
 B(-5.103,1.927,-10.946,.98,.081,.654,'#794938');
 B(-5.103,1.417,-10.661,.684,.75,.041,'#87503b');
 B(-5.103,.837,-10.946,.943,.121,.604,'#4c3022');
 R([-5.21,1.95,-10.91],[-5.27,2.266,-10.867],.014,black);
 R([-5.27,2.266,-10.867],[-5.14,2.354,-10.751],.017,black);
 for(let j=0;j<18;j++)B(0,.764,-12.275+(j+.5)*.199,24.39,.008,.197,['#d6af84','#dfbe95','#d5b189'][j%3]);
 for(const s of [-1,1]){
  for(let i=0;i<16;i++)B(s*(8.375+i*.233),4.08,-11.94,.203,6.627,.29+(i%3)*.035,i%2?'#242630':'#17181e');
  B(s*10.206,7.66,-11.965,3.9,.23,.45,black);
  for(let j=0;j<4;j++)level('stage-tread-'+s+'-'+j,s*9.1,-7.16-(j+.5)*.376,1.86,.376,.19*(j+1),j%2?'#c7a378':'#d2ad85');
  rail('stage-'+s,s*10.05,-7.18,.12,s*10.05,-8.818,.76,.874,true);
  api?.box('side-screen-'+s,10.07*s,-10.97,2.845,.93,2.991,5.334);
  for(let j=3;j<23;j++)B(s*(.265+j*.521),2.081,12.328,.515,4.162,.069,sideWood[(j*3)%5]);
 }
 // Continuous brass proscenium and side video returns. Deliberately original graphics.
 if(K){
  const bright='#dbac72',reveal='#8d5637';
  for(const s of [-1,1]){
   for(let j=0;j<4;j++){
    const x=s*(8.01+.085*j);
    B(x,4.264,-11.287-.035*j,.086,6.989,.15,j%2?bright:'#bc7e4d','metal');
   }
   B(s*8.352,4.242,-11.347,.066,6.962,.184,reveal,'metal');
   K.at(s*10.07,4.162,-10.97,-s*.26,()=>{
    B(0,0,0,2.866,2.332,.16,'#292837');B(0,0,.089,2.678,2.149,.024,'#dce5e4');
    K.label(0,.14,.117,2.15,.369,'校园文化讲堂','#315469');
    for(let i=0;i<4;i++)B(0,-.61-.076*i,.113,1.707+i*.18,.044,.014,'#5b9297')
   });
   // Faceted side towers and recessed angled screens.
   K.at(s*6.88,3.865,-11.674,-s*.28,()=>{
     B(0,0,0,1.347,5.873,.107,'#1b202c');B(0,0,.062,1.236,5.765,.022,'#31546b');
     for(let i=0;i<9;i++)B(-s*.094,-2.63+i*.141,.085,1.017-i*.071,.08,.018,'#64989b');
   });
   for(let i=0;i<10;i++){
    const x=s*(.421+i*.762);
    B(x,6.993,-11.472,.298,.223,.443,'#282832','metal');B(x,6.898,-11.244,.236,.106,.025,'#ffeccc','light');
   }
  }
  B(0,7.931,-11.359,16.76,.195,.203,'#ce9457','metal');
  B(0,8.08,-11.463,16.834,.104,.184,'#966739','metal');
  for(let k=0;k<3;k++)for(let i=0;i<63;i++){
   const x=(i-31)*.248;
   B(x,7.019+.149*k,-11.713-.132*k,.251,.177,.133+.059*Math.sin(i*2.01),i%2?'#343541':'#262931')
  }
  B(0,.402,-8.646,24.368,.697,.037,'#9d673e');
  for(let k=0;k<102;k++)B((k-50.5)*.238,.346,-8.62,.13,.481,.024,k%2?'#754932':'#82563b');
  B(0,.707,-8.581,24.36,.1,.102,'#daab72');
 }
 // Two left and two right low wedge monitors.
 for(let s of [-1,1])for(let x of [.735,2.153]){
   const X=s*x,z=-9.150,l=X-.232,r=X+.232;
   folded([l,.775,z+.183],[r,.775,z+.183],[r,1.004,z-.152],[l,1.004,z-.152],[0,-.099,-.039],'#22232c');
   B(X,.826,z-.06,.465,.137,.245,'#1d1e23');
   api?.box('monitor-'+s+'-'+x,X,z,.464,.366,.766,1.005)
 }
 // Three independent desk fronts. Reach these through the same centre aisles as the other seats.
 for(let [i,x,w] of [[0,-7.955,5.111],[1,0,6.698],[2,7.955,5.111]]){
   const z=-3.825;
   B(x,.751,z,w,.085,.526,'#985938');
   B(x,.415,z-.209,w-.045,.577,.092,'#693d2a');
   B(x,.726,z-.274,w+.011,.041,.026,'#b7874f');
   for(let j=0;j<4;j++){
     B(x+(j-1.5)*(w-.17)/3,.364,z,.068,.728,.453,'#75432e');
     if(j<3)B(x+(j-1)*(w-.17)/3,.398,z-.263,w/3-.117,.467,.028,'#7d4932');
   }
   api?.box('longdesk-'+i,x,z,w,.527,0,.796)
 }
 // Keep the entrance visibly open. The panels above are split here by omission in the central bay.
 const banks=[[-7.955,7],[0,10],[7.955,7]],aisle=4.54,pitch=1.38;
 let seq=0;
 for(const upper of [false,true]){
  const start=upper?1.22:-3.24,rows=upper?5:8;
  for(let j=0;j<rows;j++){
   const z0=start+j*pitch,y=(upper?5.096:0)+(upper?.392:.196)*j;
   const sid='rake-'+(+upper)+'-'+j;
   level(sid,0,z0+pitch/2,21.27,pitch,y,j%2?'#ad9882':'#b6a28e',upper?4.685:0);
   if(upper&&j<rows-1)for(let a of [-1,1]){
    level('inset-'+a+'-'+j,a*aisle,z0+1.0235,1.421,.713,y+.196,'#cbbba5',y);
    B(a*aisle,y+.2,z0+.689,1.392,.007,.043,'#fff4d7','light')
   }
   if(j||upper)B(0,y-.036,z0-.0045,21.248,.068,.009,'#d8c9ad');
   for(const dir of [-1,1])B(dir*aisle,y+.0045,z0+.052,1.403,.008,.031,'#fff0ce','light');
   for(let n=0;n<3;n++){
    const [mid,nominal]=banks[n],count=(!upper&&n===1)?9:nominal;
    for(let i=0;i<count;i++)seat28(K,api,'aud-'+(upper?'balcony':'floor')+'-'+j+'-'+n+'-'+i,mid+(i-(count-1)/2)*.75,y,z0+1.009,-1,true,seq++)
   }
  }
 }
 // Deeper open balcony. Static floor and walking surfaces share the same rake.
 level('balcony-nose',0,.97,21.27,.50,5.096,plaster,4.735);
 level('balcony-landing',0,9.535,21.27,2.83,6.664,'#bda895',4.685);
 level('upper-back',0,11.668,24.492,1.436,6.664,'#bda895',4.685);
 B(0,4.672,5.861,21.24,.024,10.087,'#fffaf0');
 for(let s of [-1,1]){
   const rim=[[0,.633,.048],[3.96,.633,.048],[5.065,.484,-.283],[8.79,.548,-.283],[10.63,.885,-.115]];
   for(let j=1;j<rim.length;j++){
    const [x,z,dy]=rim[j-1],[X,Z,DY]=rim[j],P=(a,b,c)=>[s*a,b,c];
    const low=4.688+dy*.61,high=4.688+DY*.61;
    folded(P(x,low,z),P(X,high,Z),P(X,high+.615,Z),P(x,low+.615,z),[0,0,.104],'#f9f5ee');
    folded(P(x,low,z),P(x,4.721,1.3),P(X,4.721,1.3),P(X,high,Z),[0,.070,0],'#f5f3ed');
    folded(P(x,low+.617,z),P(x,5.085,1.11),P(X,5.085,1.11),P(X,high+.617,Z),[0,-.07,0],'#fbf7ef');
    for(let a of [.72,1.018])R(P(x,low+a,z+.044),P(X,high+a,Z+.044),a===.72?.012:.025,'#ad9f88');
    const n=Math.ceil((X-x)/.84);
    for(let k=0;k<n;k++){
     const u=(k+.5)/n,xx=x+(X-x)*u,y=low+u*(high-low),zz=z+(Z-z)*u;
     R(P(xx,y+.605,zz+.043),P(xx,y+1.025,zz+.043),.014,silver);
     if(K){K.cone(s*xx,y-.002,zz+.077,.068,.072,.022,'#faf5de','light',9)}
    }
   }
 }
 api?.box('white-gallery-front',0,.745,21.254,.087,4.37,5.75);
 for(let a of [-1,1]){
  const x=a*11.44;
  for(let j=0;j<34;j++)level('side-'+a+'-'+j,x,.42+(j+.5)*(10.53/34),1.61,10.53/34,(j+1)*.196,j%2?'#b39982':'#a48d7c');
  rail('side-climb-'+a,a*10.68,.42,.119,a*10.68,10.91,6.664,.976,true);
  rail('side-climb-wall-'+a,a*12.154,.42,.119,a*12.154,10.91,6.664,.976,true);
  rail('edge-side-'+a,a*10.588,.859,5.096,a*10.588,10.875,6.664,.916,true);
  for(let j=0;j<7;j++)level('lower-return-'+a+'-'+j,aisle*a,7.8+(j+.5)*.459,1.626,.459,(7-j)*.196,step);
  for(let side of [-1,1])rail('return-'+a+'-'+side,a*aisle+side*.827,7.834,1.372,a*aisle+side*.827,11.013,.072,.922,true);
  rail('rear-side-'+a,a*5.38,7.77,1.372,a*10.598,7.77,1.372,.927,true);
  if(a>0)for(let j=0;j<6;j++){
   let zz=1.52+j*1.697;
   for(let i=0;i<8;i++){let xx=(i-3.5)*2.52;K?.cone(xx,4.644,zz,.076,.078,.034,warm,'light',10)}
  }
 }
 rail('rear-center',-3.706,7.77,1.372,3.706,7.77,1.372,.927,true);
 // Deep, folded lighting bridge. Ten separate raked bays with coved joints and small downlights.
 if(K&&K.solidPublicShell){
  for(let i=0;i<10;i++){
   const depth=2.438,z=-12.167+i*2.449,h=8.922+.015*i;
   for(let n of [-1,0,1]){
    const a=n<0?-12.03:n===0?-7.0:7.0,b=n<0?-7:n===0?7.0:12.03;
    const pos=(x,d,dy=0)=>{let over=Math.max(0,Math.abs(x)-7);return [x,h-over*(i<5?.202:.056)+d*.155+dy,z+d-(i>=2&&i<=8?Math.max(0,1-Math.abs(i-4)*.22):0)*over*.236]};
    const panel=(d,e,c,dy)=>folded(pos(a,d,dy),pos(a,e,dy),pos(b,e,dy),pos(b,d,dy),[0,.067,0],c);
    panel(0,.226,plaster,0);panel(.246,i===4?1.868:.65,i===4?'#20202b':'#958a7b',i===4?.445:.107);panel(i===4?1.909:.673,depth,plaster,0);
    for(let f of [.232,i===4?1.898:.667]){
      const y=i===4?.525:.183;
      folded(pos(a,f,-.073),pos(b,f,-.073),pos(b,f,y),pos(a,f,y),[0,0,.014],i===4?'#43434c':'#f4eee0');
      if(i===4){
       for(let k=0;k<9;k++){
        const x=a+(b-a)*(k+.5)/9;R(pos(x,.242,.16),pos(x,1.898,.12),.031,'#33343b')
       }
       R(pos(a,f,-.072),pos(b,f,-.072),.034,'#c9c5bb');
      }
    }
    for(let k=0;k<(n?4:10);k++){
     const x=a+(b-a)*(k+.5)/(n?4:10);
     for(let dist of (i===4?[.919,2.145]:[.462,1.56])){
      const [xx,yy,zz]=pos(x,dist,(i===4&&dist<1)?+.13:dist<.65?.054:-.029);
      if(i===4&&dist<1)B(xx,yy+.045,zz,.245,.243,.432,'#292931','metal');
      else{
       K.cone(xx,yy,zz,.107,.11,.036,'#ddd9d3','metal',10);
       K.cone(xx,yy-.026,zz,.089,.094,.02,'#fff8ea','light',10)
      }
     }
    }
   }
  }
 }
}

export function gymnasium28(K,api){
 const {B,R,wall,level,rail,folded}=tools(K,api);
 const wood=['#e1bf93','#dbb586','#dfbc90','#d8b484','#dfb98e','#e1bd93','#dcba90'];
 const line='#547087',ink='#667888',floor=.024,white='#f5f4ef',gray='#6d7982',rimBlue='#18416e';
 if(K){
  const {box,rod,stripe,arc,ring}=K;
  // Independently phased boards. No painted shadows in the albedo.
  for(let i=0;i<93;i++){
   const z=-16.311+(i+.5)*.3508;let a=-20.85,part=0;
   while(a<20.82){
    const b=Math.min(20.85,a+(part?2.71+Math.sin(i*.45+part*7.32)*.55:.72+(i*.879%1)*2.36));
    if(b-a>.005)box((a+b)*.5,.012,z,b-a-.003,.024,.348,wood[Math.floor(1009*Math.abs(Math.sin(i*9.019+part*2.31)))%7]);
    a=b;part++
   }
  }
  const ln=(x,z,X,Z,width=.052,y=.0255)=>stripe([x,z],[X,Z],width,y,line);
  for(let s of [-1,1]){
   ln(-14,s*7.5,14,s*7.5);ln(s*14,-7.5,s*14,7.5);
   for(let t of [-1,1]){
    ln(s*14,t*2.45,s*8.18,t*2.45,.052,.026);
    ln(s*14,t*6.63,s*11.18,t*6.63,.05,.026);
    for(let j=0;j<5;j++)ln(s*(9.5+j*.78),t*2.47,s*(9.5+j*.78),t*2.69,.04,.026);
   }
   ln(s*8.18,-2.45,s*8.18,2.45,.052,.026);
   arc(s*8.18,0,1.8,0,2*PI,.044,.0266,line,52);
   const a=s<0?0:PI;arc(s*12.409,0,6.743,a-1.39,a+1.39,.054,.0263,line,72);
   arc(s*12.409,0,1.25,a-PI/2,a+PI/2,.044,.0263,line,32);
   // Blue mobile bases, twin linkages, glass, metal rim and knotted net.
   const board=s*12.80,rim=s*12.409;
   box(s*15.38,.32,0,1.88,.57,1.32,rimBlue);
   box(s*15.996,.85,0,.45,1.14,1.074,'#25538c');
   for(let t of [-1,1]){
    box(s*15.35,.109,t*.661,1.25,.17,.08,'#323d49');
    for(let o of [-1,1])rod([s*(15.35+o*.61),.118,t*.616],[s*(15.35+o*.61),.118,t*.713],.093,'#222d3b','metal',10);
    for(let j=0;j<2;j++)rod([s*(15.45+j*.43),.58,t*.43],[s*(14.48+j*.38),3.25+j*.36,t*.37],.069,'#6586ac','metal',8);
    rod([s*14.47,3.25,t*.37],[s*12.84,3.25,t*.46],.053,'#356195','metal',7);
    rod([s*14.88,3.61,t*.37],[s*12.84,3.87,t*.46],.061,'#7290a7','metal',7);
    rod([s*14.88,3.61,t*.37],[s*13.38,3.25,t*.38],.026,silver,'metal');
    box(board,3.49,t*.89,.086,1.106,.052,rimBlue);box(board-s*.045,3.352,t*.30,.025,.443,.034,white,'metal')
   }
   box(s*14.568,1.06,0,.37,1.96,1.136,'#224879');
   box(board,3.487,0,.069,1.08,1.77,'#b2cdd2','glass');
   for(let v of [2.96,4.02])box(board-s*.015,v,0,.113,.063,1.84,rimBlue);
   for(let v of [3.13,3.57])box(board-s*.054,v,0,.027,.035,.635,white);
   // Bracket and dark display case above the backboard in 九月_001, 112.48 s.
   // No invented score or running clock. Its silhouette stays above the board.
   box(board+s*.085,4.127,0,.097,.209,.121,silver,'metal');
   box(board+s*.085,4.452,0,.567,.468,.606,'#223746');
   box(board-s*.201,4.457,0,.012,.372,.513,'#2e526f');
   for(const t of [-1,1])box(board+s*.085,4.458,t*.306,.486,.371,.012,'#335f7c');
   ring(rim,3.077,0,.231,.036,.033,'#e36e2f','metal',26);box((rim+board)*.5,3.075,0,.40,.036,.084,'#be5a3a');
   for(let j=0;j<12;j++){
    const v=(r,a,y)=>[rim+r*Math.cos(a),y,r*Math.sin(a)],a=PI*j/6,b=a+PI/12,c=a+PI/6;
    for(let t of [a,c])rod(v(.214,t,3.062),v(.155,b,2.856),.0084,white,'matte',4);
    rod(v(.155,b,2.856),v(.123,c,2.67),.008,white,'matte',4)
   }
  }
  ln(0,-7.5,0,7.5);arc(0,0,1.802,0,2*PI,.052,.0263,line,56);
 }
 for(let s of [-1,1])api?.box('basket-board-'+s,12.8*s,0,.139,1.84,2.92,4.07);
 for(let s of [-1,1])api?.box('hoop-'+s,s*15.33,0,2.022,1.46,.024,2.055);
 const step=.183,pitch=1.243,start=8.792;
 // Clear central cross-aisle and two stair slots per half. Each row has its own level landing.
 let seq=0;
 for(let dir of [-1,1])for(let sign of [-1,1]){
  const marks=[[2.91,8.67,8],[10.025,15.835,8]];
  for(let [ix,lo,hi]of [[0,1.71,2.91],[1,8.67,10.025],[2,15.835,17.12]]){
   const x=sign*(lo+hi)/2,key=dir+'-'+sign+'-'+ix;
   for(let k=0;k<15;k++){
    let y=.024+(k+1)*step,z=dir*(start+pitch*((k+.5)/3-.645));
    level('aisle-'+key+'-'+k,x,z,hi-lo,pitch/3,y,k%2?'#aeb6be':'#a5afb8',.024);
    B(x,y+.002,z-dir*.166,hi-lo-.07,.004,.029,'#d3d9dd')
   }
   level('top-step-'+key,x,dir*(start+pitch*(5-.645/2)),hi-lo,pitch*.645,2.769,'#828c95',.024);
   if(ix!==2)rail('rake-'+key,sign*(ix===1?hi-.025:lo+.025),dir*(start-.618),.179,sign*(ix===1?hi-.025:lo+.025),dir*(start+pitch*4.355),2.769,.927)
  }
  for(let j=0;j<5;j++){
   let y=.024+step*3*(j+1),b=start+j*pitch;
   for(let [i,[lo,hi,n]]of marks.entries()){
    const L=hi-lo,x=(lo+hi)*.5*sign,z=dir*(b+.5*pitch),id=dir+'-'+sign+'-'+j+'-'+i;
    level('stand-'+id,x,z,L,pitch,y,j%2?'#7a878f':'#78848c',.024);
    B(x,y-.28,dir*(b-.019),L-.018,.509,.037,j===2?'#428ccc':j<2?'#3f4952':'#566670');
    B(x,y-.039,dir*(b-.044),L-.008,.066,.016,'#bec8cc','metal');
    for(let c=0;c<n;c++)seat28(K,api,'gym-'+id+'-'+c,(lo+(c+.5)*L/n)*sign,y,dir*(b+.937),-dir,false,seq++)
   }
  }
  const z=dir*(start+5*pitch+.66);
  level('bank-rear-'+dir+'-'+sign,sign*9.415,z,15.41,1.32,2.769,gray,.024);
  rail('edge-'+dir+'-'+sign,1.735*sign,dir*(start+5*pitch),2.769,1.735*sign,dir*16.29,2.769,1.012);
  rail('outer-'+dir+'-'+sign,17.131*sign,dir*start,.19,17.131*sign,dir*(start+5*pitch),2.769,1.02);
  rail('outer-end-'+dir+'-'+sign,17.131*sign,dir*(start+5*pitch),2.769,17.131*sign,dir*16.32,2.769,1.02);
  // Silver guard at the court lip, interrupted where stairs discharge.
  for(let [i,[lo,hi]]of marks.entries()){
   rail('lip-'+dir+'-'+sign+'-'+i,(lo+.026)*sign,dir*(start-.123),.573,(hi-.026)*sign,dir*(start-.123),.573,.839);
  }
  for(let j=0;j<5;j++){
   let b=start+j*pitch;
   B(sign*17.137,.024+(j+1)*step*1.5,dir*(b+pitch/2),.032,(j+1)*step*3-.003,pitch-.011,j%2?'#b88451':'#ad7c4f')
  }
 }
 // End-wall bleachers with transverse rows and their own stairs. Local seats rotate with the bank.
 for(let sign of [-1,1]){
  const u=sign*4.347;
  for(let j=0;j<2;j++){
   const x=18.589+j*1.271,y=.024+(j+1)*3*step;
   level('end-bench-'+sign+'-'+j,x,u,1.271,6.32,y,gray,.024);
   B(x-.647,y-.27,u,.023,.523,6.32,'#956d4d');
   for(let i=0;i<8;i++){
    const z=(1.581+i*.79)*sign,id='gym-end-'+sign+'-'+j+'-'+i,xx=x+.314;
    K?.at(xx,y,z,PI/2,()=>seat28(K,null,id,0,0,0,-1,false,seq++));
    const col=api?.box(id,xx,z,.455,.686,y,y+.846);
    api?.seat(id,xx,z,y+.444,PI/2,y,col,[[xx-.643,z],[xx-.643,z-.223],[xx-.643,z+.223]],'体育馆端侧座')
   }
  }
  for(let t=0;t<6;t++)level('end-steps-'+sign+'-'+t,17.9535+(t+.5-1.935)*1.271/3,sign*8.085,1.271/3,1.156,.024+(t+1)*step,'#acb6bc',.024);
  level('end-landing-'+sign,20.16934625,sign*8.085,.9873075,1.156,1.122,gray,.024);
  level('end-end-'+sign,20.579,sign*4.347,.167,6.32,1.122,gray,.024);
  rail('endguard-'+sign,17.841,1.22*sign,.573,17.841,7.46*sign,.573,.85);
  rail('endcap-'+sign,17.992,sign*1.17,.573,20.643,sign*1.17,1.122,.956);
  rail('endcap-out-'+sign,17.182,sign*8.65,.173,20.643,sign*8.65,1.122,.96);
  rail('endback-'+sign,20.643,sign*1.17,1.122,20.643,sign*8.645,1.122,.96)
 }
 gymTier45(K,api,tools,seat28);
 gymStage45(K,api,tools);
 if(!K)return;
 // Acoustic panels on the short walls, natural timber pilasters between clerestories.
 for(let s of [-1,1]){
  for(let i=0;i<35;i++){
   const z=(i-17)*.93;
   if(s===-1&&Math.abs(z)<6.052)continue;
   for(let j=0;j<9;j++){
    B(s*20.835,2.427+.959*j,z,.078,.946,.915,j%2?'#e0dfde':'#e7e6e4');
    B(s*20.781,2.427+.959*j,z,.026,.765,.742,['#d8d8d7','#d0d2d4','#d7d8da'][(i+j)%3]);
   }
   B(s*20.827,1.007,z,.082,1.918,.916,wood[i%7])
  }
  for(let i=0;i<51;i++){
   const x=(i-25)*.812;
   if(s>0&&Math.abs(x)<1.75)continue;
   B(x,3.212,s*16.327,.806,6.32,.093,wood[(i*3)%7]);
   B(x,6.437,s*16.327,.806,.115,.14,'#9c7a56')
  }
  for(let i=0;i<85;i++){let x=(i-42)*.481;B(x,9.569,s*16.261,.462,.956,.199,wood[i%7])}
 }
 if(!K.solidPublicShell)return;
 for(let i=0;i<9;i++){
  const x=(i-4)*4.709;
  for(let c of [-1,1]){
   R([x+c*.222,10.995,-16.249],[x+c*.222,10.995,16.249],.081,white)
  }
  R([x,9.869,-16.249],[x,9.869,16.249],.081,white);
  for(let j=0;j<16;j++){
   const a=-16.24+j*2.03,b=a+1.015;
   for(let c of [-1,1]){
    R([x,9.869,a],[x+c*.222,10.995,b],.039,white);
    R([x+c*.222,10.995,b],[x,9.869,a+2.03],.039,white)
   }
  }
  for(let k=-3;k<=3;k++){
   const z=k*4.467;
   R([x,9.793,z],[x,9.434,z],.031,silver);
   B(x,9.38,z,.757,.11,.416,'#6f7778','metal');
   B(x,9.32,z,.70,.029,.376,'#fffaf0','light');
  }
 }
 for(let k=0;k<14;k++)B(0,11.143,(k-6.5)*2.38,41.41,.132,.087,'#e5e6e7','metal');
 for(let dir of [-1,1]){
  for(let j=0;j<34;j++)B(0,9.692,dir*(10.049+j*.18),41.04,.124,.073,j%2?'#bd945e':'#d1ae80');
  for(let j=0;j<6;j++){
   const z=(j-2.5)*3.68;
   B(dir*9.54,11.265,z,5.272,.053,3.599,'#e6f0f2','light');
   B(dir*9.54,11.218,z+1.831,5.426,.086,.059,'#879aa7','metal')
  }
 }
}
