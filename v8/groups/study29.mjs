// Reconstructed teaching types. The host rooms and levels are a game arrangement.
export function studyRoom(o){
 const {T,K,g,W,D,H,id,lvl,kind,front,back,hw,pZ,gauges,hit,circle,seats,fixtures,acc}=o;
 const {box:B,rb,rod,cone,at,ring,arc,label,q}=K,steel='#57666c',ink='#25313a',milk='#eeefea',black='#22282e',ivory='#f7f6ee',sky='#237dba',oak='#b18257',green='#177c73',paper='#f9faf7';
 const info=kind==='info'||kind==='social',rear=back+.174,depth=D-.34,left=-hw+.18,right=-left,wide=W-.36;
 const wall=(k,x,y,z,w,h,d,c,m='matte')=>{B(x,y,z,w,h,d,c,m);hit('r0-'+k,x,z,w,d,y-h/2,y+h/2)};
 const batten=(x,y,z,w,d)=>{B(x,y,z,w,.065,d,'#b6c1bf','metal');B(x,y-.039,z,w-.031,.017,d-.036,'#fffcf1','light')};
 const wire=(a,b,r=.018,c='#95a0a4')=>rod(a,b,r,c,'metal',7);
 function tile(field,c,joint,step,roughness){
  B(0,.002,0,wide,.004,depth,joint);
  const nx=Math.ceil(wide/step),nz=Math.ceil(depth/step),sx=wide/nx,sz=depth/nz,h=.009;
  const mat=new T.MeshStandardMaterial({color:0xffffff,roughness,metalness:.032});
  const mesh=new T.InstancedMesh(new T.BoxGeometry(sx-.006,h,sz-.006),mat,nx*nz);mesh.name=field;mesh.castShadow=false;mesh.receiveShadow=true;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const k=i*nz+j,shade=.986+.029*Math.sin((i*21.7+j*169.41)+Math.cos(i*j));
   mesh.setMatrixAt(k,new T.Matrix4().makeTranslation((i+.5)*sx-wide/2,.0045,(j+.5)*sz-depth/2));
   mesh.setColorAt(k,new T.Color(c).multiplyScalar(shade))
  }
  g.add(mesh)
 }
 function chair(k,x,z,yaw,c,round=false){
  const key='r0-'+k,lift=round?.461:.46;
  at(x,0,z,yaw,()=>{
   rb(0,.414,0,.468,.092,.426,.046,c);
   if(!round){
    if(k.startsWith('terminal-')){
      for(let s of [-1,1]){
       wire([s*.155,.381,.153],[s*.172,.554,.169],.019,'#373d3f');
       rb(s*.204,.688,.164,.046,.312,.057,.017,'#282e34');
      }
      for(let h of [.539,.831])rb(0,h,.164,.448,.052,.059,.019,'#23282a');
      B(0,.687,.172,.391,.258,.019,'#384146');
      for(let j=-6;j<=6;j++)B(j*.029,.687,.159,.009,.252,.008,'#30373a');
    }else{
      rb(0,.686,.165,.467,.325,.075,.026,c);
      B(0,.657,.111,.407,.26,.04,c)
    }
    if(info){
      for(let a of [-1,1])rb(a*.21,.584,.032,.058,.276,.272,.028,c);
      rb(0,.784,.146,.478,.173,.104,.039,c)
    }
   }
   for(let a of [-1,1])for(let b of [-1,1])wire([a*.153,.398,b*.146],[a*.185,.016,b*.164],.021,black)
  });
  hit(key,x,z,.48,.424,.012,round?.463:.858,yaw);
  const X=(u,v)=>[x+u*Math.cos(yaw)+v*Math.sin(yaw),z-u*Math.sin(yaw)+v*Math.cos(yaw)];
  const exits=round?[X(-.702,.014),X(.702,.014),X(0,.594),X(-.47,.608),X(.47,.608)]:[X(0,-.725),X(-.625,-.47),X(.625,-.47),X(-.76,.03),X(.76,.03)];
  if(k.startsWith('terminal-'))exits.splice(0,exits.length,X(0,.649),X(-.244,.649),X(.244,.649));
  seats.push({id:key,x,z,y:lift+.01,floorY:.01,yaw,colliderId:key,exits,label:round?'琴凳':'休息座椅'})
 }
 const ceiling=(k)=>{
  if(k==='elib'){
   B(0,H-.099,0,wide,.058,depth,'#272e30');
   for(let i=0;i<8;i++){
     const z=rear+.14+i*(depth-.28)/7;
     B(0,H-.171,z,wide,.126,.102,'#3a4346','metal')
   }
   for(let x of [-3.72,-1.62,.0,1.62,3.72]){B(x,H-.238,0,.117,.156,depth,'#363638');batten(x,H-.338,0,.095,depth-.37)}
   fixtures.push('electronic-exposed-strip');return
  }
  if(k==='lounge33'){
    B(0,H-.095,0,wide,.034,depth,'#ecebe6');
    for(let i=1;i<18;i++)B(left+wide*i/18,H-.133,0,.016,.041,depth,'#a6acae','metal');
    for(let j=1;j<12;j++)B(0,H-.134,rear+depth*j/12,wide,.042,.017,'#b8bab8','metal');
    for(let x of [-3.37,-1.11,1.11,3.37])batten(x,H-.175,0,.137,depth-.324);
    fixtures.push('lounge-strip');return
  }
  if(k==='business'||k==='commerce'||k==='early'||k==='care'){
   for(let j=.10;j<wide;j+=.225)B(left+j,H-.143,0,.031,.126,depth-.04,'#282f31','metal');
   for(let j=.10;j<depth;j+=.295)B(0,H-.138,rear+j,wide-.05,.109,.03,'#2c363a','metal');
   for(let x of [-.32,-.11,.11,.32])for(let z of [-.31,0,.31]){K.cone(W*x,H-.208,D*z,.088,.078,.111,'#23292a','metal',10);K.cone(W*x,H-.272,D*z,.065,.066,.017,paper,'light',12)}
   fixtures.push('charcoal-lattice');return
  }
  if(info||k==='auto'||k==='piano'){
   for(let i=0;i<6;i++)B(left+.24+i*(wide-.48)/5,H-.169,0,.216,.17,depth,'#e6e5e0');
   if(k!=='piano'){
    for(let j=0;j<3;j++){
     const p=front-1.22+j*.19;
     wire([left+.124,H-.348,p],[right-.763,H-.348,p],.056,['#778287','#8e5655','#818d90'][j]);
     wire([right-.763,H-.348,p],[right-.763,H-.348,p-1.413],.056,['#778287','#8e5655','#818d90'][j]);
     for(let i=0;i<5;i++)wire([-3.697+i*1.487,H-.334,p],[-3.676+i*1.487,H-.334,p],.069,'#396783')
    }
   }
  }else{
   for(let i=.65;i<wide;i+=.626)B(left+i,H-.087,0,.012,.015,depth,'#aeb7b8','metal');
   for(let i=.65;i<depth;i+=.626)B(0,H-.087,rear+i,wide,.015,.012,'#aeb7b8','metal')
  }
  for(let i of [-.342,-.115,.115,.342])for(let j of [-.284,.008,.275]){
   const x=W*i,z=D*j;
   if(k==='piano'||k==='care'||k==='clinic'){
    B(x,H-.143,z,.806,.111,.571,'#bcc4c3','metal');batten(x,H-.214,z,.744,.535);
    if(k==='piano')for(let j=-1;j<=1;j++)B(x+j*.173,H-.267,z,.008,.02,.532,'#bdc7c4')
   }else batten(x,H-.217,z,1.306,.24)
  }
  fixtures.push(k==='piano'?'piano-grid':info?'gallery-and-pipes':'panel')
 };
 ceiling(kind);
 if(kind==='lounge33'||kind==='elib'){
  tile('浅木方格',kind==='lounge33'?'#d7b683':'#cea780','#9f7958',.827,.49);
  for(let i=0;i<Math.ceil(wide/.827);i++)for(let j=0;j<Math.ceil(depth/.827);j++){
    const dx=wide/Math.ceil(wide/.827),dz=depth/Math.ceil(depth/.827);
    const a=(i+j)%2;
    B(left+dx*(i+.5),.0093,rear+dz*(j+.5),a?dx-.098:.004,.001,a?.004:dz-.098,'#c2a377')
  }
 }else if(kind==='auto'){
  B(0,.005,0,wide,.01,depth,'#83888a');
  for(let sign of [-1,1]){
   B(sign*2.655,.012,0,3.537,.009,depth-.19,'#777c7e');
   for(let x of [.909,4.372])B(sign*x,.019,0,.053,.006,depth-.21,'#daaf4b')
  }
  B(0,.01,0,1.748,.006,depth,'#357561');
  for(let s of [-1,1])B(s*(hw-.883),.01,0,1.336,.005,depth-.04,'#417e62')
 }else tile(info?'深灰柔光砖':kind==='piano'?'灰色细缝砖':'浅灰地面',info?'#79818b':kind==='piano'?'#abb1b3':kind==='business'?'#b9b4a7':'#dadedc',info?'#495059':'#888e8d',info?.765:kind==='piano'?.61:.81,info?.217:.374);
 // Recessed, edge-lit panels. Geometric teaching diagrams use no copied photos or insignia.
 function display(k,x,z,w,h,tint,title,type=0,mid=1.48){
  wall('panel-'+k,x,mid,z,w,h,.076,'#bfc8c9','metal');
  B(x,mid,z+.048,w-.033,h-.033,.023,'#eaf1ef','light');
  B(x,mid+.368*h,z+.068,w*.898,h*.185,.02,tint);
  label(x,mid+.372*h,z+.081,w*.801,h*.105,title,'#ffffff');
  if(type%3===0){
   for(let j=0;j<5;j++)for(let i=0;i<(j%3===2?3:4);i++)B(x+(-.314+.207*i)*w,mid+(.155-.085*j)*h,z+.069,w*.173,.032,.014,j%2?tint:'#6198ad');
   B(x,mid-.349*h,z+.069,w*.84,h*.062,.018,tint);
  }else if(type%3===1){
   B(x,mid,z+.066,w*.84,h*.44,.014,tint);
   for(let i=0;i<8;i++)B(x+(.05*Math.sin(i*2)-.071)*w,mid+(.17-i*.046)*h,z+.076,w*(.531+.107*Math.sin(i*2)),.015,.009,'#d7eef4');
   for(let j=-2;j<=2;j++)B(x+w*.164*j,mid-h*.324,z+.068,w*.132,.127,.019,j%2?tint:'#669caf')
  }else{
   for(let i=-2;i<3;i++){
    const x0=x+i*.173*w,y=mid+Math.sin(i*2)*.126*h;
    B(x0,y,z+.07,.118*w,.098*h,.023,tint);
    if(i<2)wire([x0,y,z+.073],[x0+w*.173,mid+Math.sin((i+1)*2)*.126*h,z+.073],.011,sky);
   }
   B(x,mid-h*.343,z+.064,w*.78,.024,.016,tint)
  }
 }
 function piano(j,i,x,z){
  const base='#191e24',shade='#282e34';
  wall('keyboard-'+j+'-'+i,x,.744,z,1.382,.138,.463,base);
  B(x,.134,z-.169,1.29,.126,.09,base);
  for(let a of [-1,1]){
   B(x+a*.632,.352,z,.063,.679,.421,shade);
   B(x+a*.632,.028,z,.086,.041,.534,'#1f2225');
   B(x+a*.57,.855,z-.124,.126,.053,.128,shade);
   for(let t=0;t<5;t++)B(x+a*.57,.884,z-.169+t*.021,.095,.008,.006,'#687178')
  }
  B(x,.842,z-.15,1.314,.074,.151,'#252a30');
  B(x,.821,z+.075,1.256,.021,.224,'#c1c7ca');
  for(let a=0;a<49;a++){
   let px=x+(a-24)*.02542;
   B(px,.8424,z+.08,.0241,.021,.207,ivory);
   if(a<48&&![2,6].includes(a%7))B(px+.01271,.864,z+.034,.014,.025,.124,'#151b21')
  }
  B(x,1.044,z-.144,.579,.322,.025,shade);
  B(x,.921,z-.106,.602,.043,.103,black);
  for(let s of [-1,1]){
   B(x+s*.118,1.056,z-.129,.224,.25,.012,'#dfded4');
   for(let l=0;l<8;l++)B(x+s*.118,1.135-l*.022,z-.119,.187,.003,.005,'#71808c')
  }
  for(let t of [-1,0,1])B(x+t*.065,.059,z+.048,.032,.038,.159,'#a69064','metal');
  let X=x+.493,Y=.894,Z=z-.102;
  for(let a=0;a<9;a++){
   const pt=k=>[X+.092*Math.cos(k*Math.PI/9),Y+.114*Math.sin(k*Math.PI/9),Z];
   wire(pt(a),pt(a+1),.009,'#22272f')
  }
  for(let u of [-1,1])B(X+u*.089,Y,Z,.03,.074,.062,'#2e3237');
  chair('piano-seat-'+j+'-'+i,x,z+.808,0,'#242930',true)
 }
 if(kind==='pc'||kind==='elib'){
   const lab=kind==='pc',frame=lab?'#3f8768':'#d1d3ce',top=lab?'#eeefeb':'#dcaf7c',cab='#222b30';
   if(lab){
    B(0,1.862,rear+.052,3.35,1.678,.103,'#192127');
    B(0,1.866,rear+.117,3.214,1.539,.028,'#e5e7e1');
    B(0,2.735,rear+.063,3.388,.105,.132,'#5d6165','metal');
    B(0,1.003,rear+.105,3.355,.067,.072,'#2b333b','metal');
    B(0,H-.243,-.175,.372,.132,.272,'#dbddda');wire([0,H-.203,-.12],[0,H-.044,-.12],.04);
    wire([-.09,H-.24,-.298],[-.09,H-.24,-.341],.032,'#405665')
   }else{
    for(let a of [-1,1])cone(a*4.89,H/2,-.936,.226,.226,H-.088,'#e7e7e0','matte',24),circle('r0-read-pillar'+a,a*4.89,-.936,.226,0,H);
   }
   for(let i=0;i<3;i++)for(let sign of [-1,1]){
    const z=-2.57+i*2.27,x=sign*2.689,ww=3.654;
    wall('desk-'+i+'-'+sign,x,.745,z,ww,.058,.795,top);
    B(x,.696,z+.339,ww-.059,.059,.035,frame,'metal');
    B(x,.667,z-.32,ww-.09,.117,.041,frame,'metal');
    B(x,.481,z-.279,ww-.097,.22,.024,lab?'#dfe5de':'#b88f62');
    for(let a of [-1,0,1]){
     let xx=x+a*(ww/2-.068);
     for(let m of [-1,1])B(xx,.358,z+.308*m,.052,.707,.055,frame,'metal');
     B(xx,.046,z,.058,.078,.721,frame,'metal');
     B(xx,.016,z+.275,.064,.019,.115,black);
     hit('r0-post-'+i+'-'+sign+'-'+a,xx,z,.059,.709,0,.725);
     if(!lab)rb(xx,.999,z,.041,.451,.723,.018,a===0?'#eee7da':'#ad4640')
    }
    if(!lab)B(x,.984,z-.38,ww-.102,.421,.026,'#b96252');
    for(let j of [-1,1]){
     const xx=x+j*.885,z0=z-.112;
     B(xx,.788,z0,.333,.028,.186,cab);
     B(xx,.909,z0-.034,.063,.231,.061,cab);
     rb(xx,1.102,z0,.628,.396,.051,.019,cab);
     B(xx,1.108,z0+.028,.594,.341,.007,'#2d3b44');
     B(xx+.27,.92,z0+.028,.017,.005,.006,'#89c2a1');
     rb(xx,.791,z+.205,.444,.028,.157,.01,'#383d3f');
     for(let l=0;l<5;l++)B(xx,.808,z+.152+.026*l,l<4?.398:.197,.008,.019,l%2?'#575f60':'#4b5456');
     rb(xx+.299,.796,z+.205,.068,.044,.112,.021,'#33393c');
     // Full floor support and cable clearance from the modesty panel at z - .279.
     B(xx+.558,.028,z+.012,.236,.038,.433,'#434948','metal');
     B(xx+.558,.313,z+.012,.231,.532,.432,cab);
     B(xx+.558,.306,z+.235,.201,.51,.013,'#3c4447');
     B(xx+.558,.517,z+.243,.15,.017,.004,'#182329');
     hit('r0-base-'+sign+'-'+i+'-'+j,xx+.558,z+.012,.236,.465,.009,.58);
     chair('terminal-'+sign+'-'+i+'-'+j,xx,z+.756,0,'#30363c')
    }
   }
   return [lab?'白桌绿架与高挂投影幕':'浅木书桌和暗红色隔板','两列电脑席，共十二席，数量为游戏设计','匿名空间，楼层和楼翼待核']
 }
 if(kind==='lounge33'){
   // Segmented radiused seats. Their front normals point towards individual low tables.
   for(let s of [-1,1]){
    const cx=s*2.994,cz=-.114;
    cone(cx,.385,cz,.597,.597,.055,'#dbb588','matte',24);
    cone(cx,.192,cz,.146,.264,.365,'#b7a288','metal',18);
    circle('r0-circular-'+s,cx,cz,.604,.004,.418);
    for(let i=-2;i<=2;i++){
     const a=s*(Math.PI/2+i*.426),dx=Math.sin(a),dz=Math.cos(a),x=cx+dx*1.954,z=cz+dz*1.954,k='r0-curve-'+s+'-'+i;
     at(x,0,z,a,()=>{
       rb(0,.186,.04,.672,.331,.509,.058,'#514e4a');
       // Narrow paired seams connect adjoining wedge cushions without closing the player aisle.
       for(let d of [-1,1])if(i*d*s<2){
          const col=i%2?'#86a58e':'#789b83';
          const I=(v,y,dw)=>[d*dw,y,v];
          const c=I(-.221,.448,.324),f=I(.198,.448,.319),h=I(.198,.448,.461),e=I(-.221,.448,.369);
          q(c,f,h,e,col);q(e,h,I(.198,.218,.461),I(-.221,.218,.369),col)
       }
       rb(0,.389,.015,.701,.166,.593,.079,i%2?'#87a990':'#799e82');
       rb(0,.648,.266,.927,.495,.176,.078,s===1?'#5a746a':'#7b8683');
       rb(0,.649,.192,.864,.373,.077,.033,s===1?'#80968e':'#929995');
     });
     hit(k,x,z,.594,.608,.004,.897,a);
     seats.push({id:k,x,z,y:.472,floorY:.009,yaw:a,colliderId:k,exits:[.768,.853,.91].map(t=>[x-dx*t,z-dz*t]),label:'弧形沙发'})
    }
   }
   for(let x of [-4.84,4.84])for(let z of [-2.998,2.998]){
    cone(x,H/2,z,.22,.22,H-.05,'#dcdad0','matte',22);
    circle('r0-pillar'+x+z,x,z,.22,0,H)
   }
   for(let s of [-1,1]){
    const x=4.185*s,z=-2.976;
    cone(x,.219,z,.26,.171,.425,'#d0c1ac','matte',14);
    cone(x,.432,z,.241,.241,.013,'#554538','matte',14);
    circle('r0-pot'+s,x,z,.274,0,.449);
    for(let k=0;k<15;k++){
      let a=k*2.399,r=.185+.022*(k%8),H=.77+.058*(k%10);
      const stem=[x+Math.cos(a)*r*.42,H-.067,z+Math.sin(a)*r*.42],end=[x+Math.cos(a)*r,H-.07+.18*Math.cos(k*2),z+Math.sin(a)*r];
      wire([x,.424,z],stem,.0075,'#56754b');
      let mid=[x+Math.cos(a)*r*.78,H+.057,z+Math.sin(a)*r*.78];
      for(let j of [-1,1]){const side=[mid[0]+j*Math.sin(a)*.057,H+.027,mid[2]-j*Math.cos(a)*.057];
       q(stem,side,end,mid,j<0?'#68894c':'#51794f')}
    }
   }
   return ['浅木方格地面','绿灰分段弧形沙发和木圆几','休闲区独立游戏样板']
 }
 if(kind==='piano'){
  wall('staves',0,1.504,rear+.037,4.549,1.247,.069,'#244c42');
  for(let i=0;i<2;i++)for(let j=0;j<5;j++)B(0,1.307+.454*i+.052*(j-2),rear+.079,4.332,.009,.014,'#d3dec9');
  for(let i=0;i<11;i++){
   let x=-1.752+i*.306,y=1.307+.026*((i*3)%7-3);
   B(x,y,rear+.093,.064,.041,.007,'#dfddd1');B(x+.031,y+.068,rear+.096,.008,.14,.011,ivory)
  }
  B(0,.88,rear+.104,4.617,.061,.187,'#8f9c96','metal');
  const xs=W>=11?[-4.212,-1.686,1.686,4.212]:[-3.191,-1.37,1.37,3.191],zs=D>=7?[-2.663,-.436,1.791]:[-1.884,.382];
  zs.forEach((z,j)=>xs.forEach((x,i)=>piano(j,i,x,z)));
  for(let i=0;i<4;i++)B(-3.39+i*2.257,H-.319,rear+.039,2.201,.091,.102,'#bed0cf','metal');
  return ['电子琴与琴凳 '+xs.length*zs.length+' 组','双页谱架、脚踏与弧带耳机','五线谱板和格栅面灯']
 }

 if(info){
  const n=id==='G05'?4:5,span=W/n,labels=['数据结构','信息技术','网络基础','数字作品','创意实践'];
  for(let i=0;i<n;i++){
   const x=-hw+span*(i+.24),x2=x+.497*span;
   display(i,x,rear+.052,span*(id==='G05'?.456:.486),2.239,(i+(id==='G05'?1:0))%2?'#1d60ad':'#1d4e92',labels[(i+lvl+(id==='G05'?1:0))%5],i+(id==='G05'?2:0),1.562);
   const z=rear+.169;
   const ww=span*.401;
   for(let a of [-1,1]){
    B(x2+a*ww*.477,1.611,z-.067,.035,2.635,.039,'#222529','metal');
    B(x+a*span*.205,1.528,z-.014,.022,2.039,.018,'#e1f4ff','light')
   }
   B(x2,2.367,z-.071,ww,.034,.046,ink,'metal');
   if(i%2===0)for(let j=-2;j<=2;j++)B(x+j*.177,.638,z-.012,.12,.17,.022,j%2?'#2e669a':'#388cbe');
   for(let a of [-1,1])B(x2,.695+a*.315,z,.97,.043,.053,'#333a40','metal');
   for(let j=0;j<8;j++)B(x2+(j-3.5)*.115,.705,z,.023,.609,.034,'#373f44','metal')
  }
  for(let s of [-1,1]){
   wall('column-'+s,s*(hw-.53),H/2,front-1.316,.55,H-.13,.492,milk);
   for(let j=0;j<2;j++)chair('colour-chair-'+s+'-'+j,s*(hw-1.034-j*1.347),.783,.199*s,['#e2b541','#c34e52','#9cc651','#dc926c'][(s+1)+j]);
   const px=s*(hw-1.707);
   cone(px,.393,.783,.241,.241,.068,'#323840','matte',18);
   cone(px,.208,.783,.203,.196,.367,'#49515a','metal',12);
   circle('r0-teatable-'+s,px,.783,.242,.01,.435);
   cone(px,.507,.783,.073,.086,.161,'#b3b6b4','matte',12);
   for(let i=0;i<9;i++)wire([px,.586,.783],[px+.089*Math.cos(i*2.39),.684+.048*Math.sin(i*3),.783+.089*Math.sin(i*2.39)],.02,'#618051')
  }
  const xx=hw-.37;
  wall('end-graphic',xx,1.414,-.99,.17,2.483,1.54,'#2e92ad');
  label(xx-.088,1.398,-.99,1.317,.264,'信息工程系',paper,null,-Math.PI/2);
  return ['窗间蓝白立体灯箱','深灰抛光地砖、明管与白梁柱','四色座椅、茶几和盆栽']
 }
 if(kind==='auto'){
  for(let s of [-1,1]){
   wall('bay-pillar-'+s,s*(hw-.508),H/2,1.233,.54,H-.124,.612,'#edebe5');
   for(let i=0;i<4;i++){
    const x=s*(1.625+i*.922);
    const v=(i%2)*.313+1.865, item=(q,r)=>[x+r*Math.cos(q),v+r*Math.sin(q),rear+.075];
    const col=(s>0&&i%2===0||s<0&&i%2===1)?'#176789':'#148782';
    if(i<3)wire([x,v,rear+.049],[x+s*.922,v+(i%2?-.313:.313),rear+.049],.037,col);
    for(let j=0;j<6;j++)wire(item(j*Math.PI/3,.477),item((j+1)*Math.PI/3,.477),.027,col);
    if(i===2||i===0&&s<0){
     const p=(u,y)=>[x+u,v+y,rear+.106],pts=[[-.328,-.087],[-.286,.031],[-.177,.067],[-.111,.164],[.094,.164],[.202,.051],[.319,.002],[.337,-.087],[-.328,-.087]];
     for(let j=1;j<pts.length;j++)wire(p(...pts[j-1]),p(...pts[j]),.017,col);
     for(let a of [-1,1])wire([x+a*.185,v-.092,rear+.081],[x+a*.185,v-.092,rear+.127],.062,col);
     wire(p(0,.141),p(.01,.046),.012,col);continue;
    }
    for(let j=0;j<14;j++){
     let a=j*Math.PI/7;
     wire(item(a,.221),item(a+Math.PI/7,.221),.048,col);
     wire(item(a,.254),item(a,.307),.039,col);
     if(j%2===0)wire(item(a,.083),item(a,.196),.014,col)
    }
    wire([x,v,rear+.047],[x,v,rear+.104],.099,col)
   }
  }
  for(let side of [-1,1])for(let z of [-2.924,-.682,2.887]){
    const x=side*(hw-.263);
    for(let j=0;j<9;j++)rb(x+.018*Math.sin(j*1.81),1.846,z+.044*j,.062,Math.min(1.84,H-.94),.054,.018,['#7b9eb3','#adc4d3','#9cbacf'][j%3]);
  }
  for(let [n,z] of [-2.607,-1.09,.426,1.942].entries()){
   const x=4.038;wall('demo-'+z,x,.788,z,.476,.097,1.235,'#d1d3ce','metal');
   B(x+.07,1.197,z,.074,.757,1.169,['#e8e7dd','#d7e5e6','#d4d8df','#e3e2dc'][n]);
   if(n%2===0){
     B(x+.135,1.197,z,.068,.742,1.131,'#b8b9b4','metal');
     B(x-.013,.417,z,.371,.621,.988,'#d5d1c7');
     B(x-.203,.411,z,.016,.531,.894,'#b4b9b4','metal');
     for(let j=-4;j<=4;j++)B(x-.213,.221,z+j*.09,.008,.037,.066,'#495557');
     const t1=[x-.063,.958,z],t2=[x-.282,.848,z];
     for(let side of [-.571,.571])wire([x-.063,.958,z+side],[x-.282,.848,z+side],.022,steel);
     const c='#b9bfb8';
     for(let j=0;j<7;j++)B(x-.078-.032*j,.955-.016*j,z,.037,.038,1.118,c,'metal');
     for(let i=0;i<6;i++)wire([x-.186,.905,z+(i-2.5)*.153],[x-.204,.945,z+(i-2.5)*.153],.032,i===n?'#a54433':black)
   }
   for(let a of [-1,1])for(let k of [-1,1])wire([x+a*.167,.056,z+k*.508-.022],[x+a*.167,.056,z+k*.508+.022],.051,'#3e494b');
   hit('r0-training-base-'+n,x-.043,z,.522,1.193,.006,.954);
   for(let a of [-1,1])for(let t of [-1,1])B(x+a*.157,.416,z+t*.51,.042,.675,.047,steel,'metal');
   for(let j=0;j<4;j++)for(let k=0;k<2;k++)B(x+.025,1.036+k*.297,z+(j-1.5)*.257,.056,.157,.173,[green,sky,'#4e5a5b','#ddac45'][(j+k+n)%4]);
   for(let a of [-1,1])B(x-.035,1.233,z+a*.533,.048,.825,.041,steel,'metal');
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
    const y=1.036+k*.297,t=z+(j-1.5)*.257;
    if(n===1&&k||n===2&&j===1){B(x-.061,y,t,.077,.101,.132,'#303a44');B(x-.104,y,t,.012,.068,.104,'#82a191');continue}
     wire([x-.02,y,t],[x-.102,y,t],n===3?.068:.051,k?'#505d66':'#bac3be');
    wire([x-.105,y-.018,t],[x-.105,y+.035,t-.013],.01,'#ffd978');
    wire([x-.021,y-.022,t-.077],[x-.021,y-.099,t-.077],.009,j%2?'#b44736':'#394960')
   }
   hit('r0-tutorface-'+z,x+.07,z,.074,1.195,.787,1.586);
  }
  const cx=-2.74;
  hit('r0-car',cx,-.099,1.99,4.224,.026,1.527);
  at(cx,.018,-.099,0,()=>{
   // Anonymous teaching prop. Tapered panels, dark cabin, roof arch, countersunk lenses.
   const rows=[[-2.10,.812,.364,.624,.759],[-1.748,.888,.308,.768,.832],[-.93,.925,.283,.878,.862],[-.281,.913,.296,1.381,.746],[.648,.906,.297,1.419,.734],[1.417,.884,.312,.917,.833],[1.928,.835,.383,.823,.765],[2.064,.790,.437,.739,.688]];
   function loop([z,w,b,t,hi]){
    const row=[[-w*.925,b],[-w,Math.min(.72,t*.834)],[-w*.964,Math.min(.889,t*.929)],[-hi,t],[-hi*.849,t+.069],[hi*.849,t+.069],[hi,t],[w*.964,Math.min(.889,t*.929)],[w,Math.min(.72,t*.834)],[w*.925,b]];
    return row.map(([x,y])=>[x,y,z])
   }
   let prev=loop(rows[0]);
   for(let i=1;i<rows.length;i++){
    let next=loop(rows[i]);
    for(let j=0;j<prev.length;j++){
     const k=(j+1)%prev.length,glass=i>=3&&i<=5&&j>=2&&j<=6&&(i!==4||j===2||j===6);
     q(prev[k],prev[j],next[j],next[k],glass?'#4a616b':j===9?'#343e44':'#e9edee','metal')
    }
    if(i===1||i===rows.length-1){
     const z=i===1?rows[0][0]:rows.at(-1)[0],cont=i===1?prev:next;
     for(let j=1;j<9;j++)K.tri(cont[0],cont[j],cont[j+1],ivory)
    }
    prev=next
   }
   for(let a of [-1,1]){
    for(let b of [-1,1]){
     const z=1.316*b;
     rod([a*.697,.349,z],[a*.966,.349,z],.347,'#202529','matte',24);
     rod([a*.95,.349,z],[a*.973,.349,z],.214,'#a4a9ab','metal',18);
     for(let i=0;i<7;i++){
      const X=a*.978,c=Math.cos(i*Math.PI*2/7),s=Math.sin(i*Math.PI*2/7);
      wire([X,.349+.057*c,z+.057*s],[X,.349+.184*c,z+.184*s],.03,'#4d585f')
     }
    }
    B(a*.515,.592,2.078,.392,.142,.066,'#e6e8e3','metal');
    B(a*.521,.562,-2.098,.44,.104,.093,'#b84b43','metal');
    wire([a*.885,.872,.135],[a*.729,1.422,.134],.052,ink);
    rb(a*.953,.966,.624,.187,.111,.168,.044,ivory);
    for(let i of [-.45,.535])B(a*.926,.797,i,.03,.034,.192,'#acb2b5','metal')
   }
   B(0,.546,2.071,.708,.212,.072,'#343e47','metal');
   for(let j=0;j<4;j++)B(0,.473+j*.048,2.116,.682,.01,.024,'#a1aeb4','metal');
   B(0,.436,-2.104,.396,.12,.038,'#b4bab9')
  });
  label(0,2.39,rear+.032,3.01,.311,'机械与控制 · 实训样板','#176d6b');
  // Inspection bench behind the car, clear of the central lane.
  wall('demo-worktop',-2.711,.838,rear+.468,3.289,.115,.621,'#c1c6c5','metal');
  for(let x of [-4.145,-1.272])B(x,.411,rear+.468,.123,.815,.564,'#516066','metal');
  return ['整车与四组实训板','灰色工位、黄色界线与绿色通道','白色方柱及蓝绿示意图']
 }


 if(kind==='care'||kind==='clinic'){
  const X=.206*W;
  for(let i=0;i<4;i++){
   const x=-hw+.831+i*.983;
   wall('leaf-'+i,x,1.438,rear+.056,.925,1.951,.096,'#f5f4f2');
   for(let j=0;j<5;j++)B(x,.749+j*.298,rear+.121,.846,.086,.063,j%2?'#267782':'#1b5991');
   B(x,2.35,rear+.125,.929,.217,.068,'#f7fcfa','light')
  }
  label(-hw+2.311,2.541,rear+.156,3.418,.271,kind==='care'?'医学与健康':'健康教育','#1b628b');
  const z=rear+.82;
  wall('healthbase',X,1.271,z,3.046,2.52,.266,'#176687');
  B(X,1.263,z+.181,2.81,2.484,.147,'#238d96');
  B(X-.22,1.27,z+.278,2.307,2.515,.099,ivory);
  B(X-.22,1.354,z+.331,1.41,.775,.063,'#456576');
  B(X-.22,1.354,z+.37,1.328,.692,.022,'#417a84','light');
  const pts=[[-.574,0],[-.36,0],[-.25,.092],[-.15,-.099],[0,.213],[.085,-.139],[.176,.026],[.247,0],[.538,0]];
  for(let j=1;j<pts.length;j++){
   const P=v=>[X-.22+v[0],1.35+v[1],z+.393];wire(P(pts[j-1]),P(pts[j]),.011,paper)
  }
  label(X-.22,2.083,z+.339,1.769,.247,'生命与健康',green);
  wall('planter',X-.12,.202,z+.493,2.553,.394,.317,'#efebe3');
  for(let i=0;i<40;i++){
   let x=X-1.31+i*.061;cone(x,.461+.035*Math.cos(i*2.6),z+.506,.102,.031,.204,i%3?'#647c3e':'#86a658','matte',5)
  }
  for(let s of [-1,1]){
   B(s*W*.267,.014,-.337,.041,.004,D-.82,'#2f6193');
   B(s*W*.174,.016,D*.282,W*.18,.007,.049,'#336294')
  }
  B(0,.015,front-.513,W*.534,.004,.043,'#36699c');
  if(kind==='care'){
   // Removable white stand with a clipped footprint and a separate red top.
   // Rail belongs to the mezzanine in the photograph, not this stand. Its level is unverified.
   const oct=[[-.913,-.477],[.87,-.477],[1.19,-.21],[1.19,.203],[.887,.458],[-.881,.458],[-1.19,.188],[-1.19,-.203]];
   function prism(lo,hi,c){
    const V=(k,y)=>[-3.47+oct[k%8][0],y,-1.584+oct[k%8][1]];
    for(let i=0;i<8;i++){
     q(V(i,lo),V(i,hi),V(i+1,hi),V(i+1,lo),c);
     if(i>0&&i<7){K.tri(V(0,hi),V(i+1,hi),V(i,hi),c);K.tri(V(0,lo),V(i,lo),V(i+1,lo),c)}
    }
   }
   prism(.009,.365,'#ece9e6');prism(.365,.389,'#b52b36');
   hit('r0-red-plinth',-3.47,-1.584,2.38,.954,.009,.389);
   for(let a of [-1,1])cone(-3.47+a*.672,.394,-1.584,.037,.037,.011,steel,'metal',12);
   B(-3.624,1.545,rear+.122,.812,.465,.027,'#193445','metal');
   for(let a of [-1,1])for(let i=0;i<4;i++)B(-3.642+a*1.23,1.091+.32*i,rear+.111,.996,.073,.039,'#276493');
  }else{
   chair('seat-a',-3.351,.805,.12,'#428b96');
   chair('seat-b',-2.043,.813,-.11,'#4389a6')
  }
  return ['浅灰墙砖与蓝色地线','蓝绿分层展墙、植物槽与方格灯','局部样式展示，挑空层数待核']
 }
 if(kind==='business'||kind==='commerce'||kind==='early'){
  const early=kind==='early',business=kind==='business';
  if(business){
   wall('timber',-.022,1.429,rear+.128,6.867,2.812,.194,'#c09c73');
   for(let i=0;i<49;i++)B((i-24)*.14,1.41,rear+.292,.076,2.777,.121,i%3?'#d2b086':'#cda479');
   B(0,1.891,rear+.354,3.726,.706,.08,'#d6b485');
   label(0,1.899,rear+.403,3.524,.438,'工商管理系','#fff2cf');
   wall('gravel-bed',0,.142,rear+.514,7.129,.264,.462,'#e5d7bd');
   for(let i=0;i<117;i++){
    const x=3.308*Math.sin(i*2.407),z=rear+.514+.123*Math.cos(i*3.94);cone(x,.292,z,.073,.052,.066,i%3?'#dfdfd4':'#c7c0b2','matte',6)
   }
   for(let s of [-1,1])display('subject'+s,s*4.55,rear+.061,1.218,1.795,'#456884',s<0?'商学':'实践',s+1)
  }else{
   const color=early?'#87ad4a':'#386f95';
   for(let i=-2;i<=2;i++)display(i,1.917*i,rear+.086,1.754,1.713,color,(early?['美育','教具','音乐','律动','童画']:['图文','用户体验','电商展示','设计','传播'])[i+2],i+2);
   for(let j=0;j<4;j++){
    const z=-D*.224+j*1.065;
    wire([-hw+.501,H-.246,z],[-hw+.501,2.218,z],.007);
    wire([-hw+1.32,H-.246,z],[-hw+1.32,2.218,z],.007);
    B(-hw+.911,2.24,z,.934,.324,.063,[color,'#91bdc7','#d79c9f','#9bbc80'][j])
   }
   for(let k of [0,1])wire([-hw+.741+k*.188,2.594,rear+.177],[-hw+.741+k*.188,2.594,front-.19],.048,'#9da8a9');
   if(early){
    wall('block-board',-3.27,.748,-1.13,2.486,.131,1.004,'#90b34b');
    for(let x of [-4.37,-2.165])B(x,.36,-1.13,.071,.719,.933,'#c4cbac');
    for(let i=0;i<7;i++)for(let j=0;j<3;j++){
     let x=-4.245+i*.31,z=-1.407+j*.263,h=.094*((i+j*5)%3+1);
     B(x,.815+h/2,z,.266,h,.221,['#d04f52','#4b9ba4','#efbb54','#5587ae'][(i+2*j)%4]);
     for(let t of [-1,1])cone(x+t*.061,.82+h,z,.034,.034,.024,'#f5e5bb','matte',7)
    }
    for(let i=0;i<20;i++){
     let z=-2.8+i*.21;B(hw-.266,1.484,z,.127,1.557+Math.sin(i*.45)*.403,.209,ivory,'light')
    }
   }
  }
  for(let s of [-1,1])chair('guest-'+s,3.14*s,1.422,.32*s,early?(s<0?'#87b6bf':'#e9b469'):'#a48060');
  return [business?'浅色木格墙、背光字、浅石槽':early?'绿框板与拼插教具':'图文展示灯箱','方格顶、嵌灯和休息椅']
 }
 if(kind==='art'){
  wall('oakcase',-2.41,1.358,rear+.147,4.759,2.643,.186,'#bb8557');
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   let x=-4.12+i*1.145,y=.823+j*1.117;
   B(x,y,rear+.263,1.045,1.059,.119,'#daa778');
   B(x,y,rear+.335,.824,.817,.045,'#deb888','light');
   B(x,y,rear+.44,.65,.065,.211,'#f1dfb8');
   cone(x,y+.164,rear+.416,.119,.085,.262,i%2?'#a66c3f':'#699093','matte',13);
   cone(x,y+.322,rear+.416,.067,.092,.083,i%2?'#a66c3f':'#699093','matte',13)
  }
  for(let i=0;i<3;i++)display('art'+i,1.259+i*1.655,rear+.064,1.339,1.716,'#574f4a',['结构','纹理','构成'][i],i);
  for(let i=-3;i<=3;i++){
   let x=i*1.554;
   B(x,H-.201,0,.082,.071,depth-.131,'#25303a');
   cone(x,H-.291,rear+1.316,.086,.088,.164,'#263239','metal',12);
   cone(x,H-.378,rear+1.316,.075,.075,.018,'#fff7cb','light',12)
  }
  wall('gallery-foam',-2.879,.214,.441,2.872,.413,.686,'#7b6857');
  B(-2.879,.439,.441,2.918,.064,.719,'#b69473');
  for(let i=0;i<3;i++)seats.push({id:'r0-artseat'+i,x:-2.879+(i-1)*.903,z:.44,y:.471,floorY:.009,yaw:0,colliderId:'r0-gallery-foam',exits:[[-2.879+(i-1)*.903,-.341],[-2.879+(i-1)*.903,1.197]],label:'展廊座位'});
  return ['点光轨道','木色方格展墙、白色图框','公共座凳']
 }
 if(kind==='arch'){
  for(let j=0;j<8;j++)for(let i=0;i<7;i++){
   const h=.201,b=.309;
   B(-4.358+i*.407+(j%2)*.124,.122+j*.232,-2.801,b,.226,.311,j%2?'#888882':'#989994')
  }
  // Mortar in bearing areas only. Preserve the ventilation openings.
  for(let j=1;j<8;j++)for(let i=0;i<7;i++){
   B(-4.296+i*.407,.006+j*.232,-2.801,.182,.007,.295,'#bcbbb2');
   if(i<6)B(-4.0925+i*.407,.006+j*.232,-2.801,.022,.007,.295,'#aba99e')
  }
  hit('r0-lattice',-3.083,-2.801,2.878,.339,.01,1.866);
  wall('model-base',-3.308,.411,-.857,2.953,.806,1.435,'#edece6');
  B(-3.305,.842,-.857,2.682,.055,1.258,'#dadbd4');
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const x=-4.219+i*.595,z=-1.166+j*.631,h=.23+((i+j)%3)*.146;
   B(x,.866+h/2,z,.488,h,.437,'#f5f4f2');
   for(let k=1;k<=Math.floor(h/.10);k++)B(x,.833+k*.10,z+.221,.403,.028,.021,'#828d8c');
   B(x,.87+h,z,.503,.037,.452,i%3?'#cac3b4':'#c0a882')
  }
  wall('cabinet',3.28,.411,-1.323,2.77,.804,.948,'#e9e8e1');
  hit('r0-glass-case',3.28,-1.323,2.73,.923,.813,2.184);
  for(let s of [-1,1]){
   B(3.28,1.504,-1.323+s*.462,2.718,1.384,.018,'#dfe9e8','glass');B(3.28+s*1.357,1.504,-1.323,.018,1.384,.908,'#c5dce7','glass');
   for(let j of [-1,1])B(3.28+s*1.349,1.501,-1.323+j*.458,.034,1.38,.038,steel,'metal')
  }
  B(3.28,2.229,-1.323,2.775,.083,.966,steel,'metal');
  for(let i=-1;i<=1;i++){
   const x=3.28+i*.832;cone(x,1.03,-1.324,.209,.117,.432,i===1?'#b88a52':'#5a8d96','matte',22);
   cone(x,1.311,-1.324,.098,.128,.132,i===1?'#b88a52':'#5a8d96','matte',22);
   cone(x,2.168,-1.323,.064,.092,.075,paper,'light',12)
  }
  for(let i=0;i<3;i++)display(i,1.736+i*1.309,rear+.071,1.17,1.634,'#355b74',['建筑','空间','材料'][i],i);
  return ['灰砖透空墙与微缩模型','玻璃展柜、原创器型与低位射灯']
 }
 return []
}
