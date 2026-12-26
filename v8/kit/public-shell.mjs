// Fictitious public art specimen envelope. Dimensions here describe model construction, not measured campus rooms.
const SIZES={library:[15.8,11.4,3.36,.18,-2.03,2.88],hall:[25,25,9.70,.22,0,3.12],gym:[42,33,11.50,.24,0,3.42],canteen:[18.3,13.8,3.36,.20,.65,2.40]};
export function publicEnvelope(kind,variant){
 const[W,D,H,t,a,door]=SIZES[kind],ax=kind==='canteen'&&String(variant).toUpperCase()==='N13'?-.4:a;
 const gui=kind==='canteen'&&variant==='C01';const boxes=[],holes=[],wall=kind==='hall'?'#f4f1eb':kind==='gym'?'#eae9e4':'#e1e4d8',timber=kind==='hall';
 function face(n,open=[]){
  const side=n==='left'||n==='right',sign=n==='back'||n==='left'?1:-1,origin=side?(n==='left'?-W/2:W/2):(n==='back'?-D/2:D/2),end=side?(D+t)/2:(W-t)/2;
  // Side walls run through the corners; front and back meet their interior faces flush, with no coinciding sheet.
  let count=0;function part(tag,u,y,v,w,h,dd,col,material='matte',data={}){
   if(w<=.0001||h<=.0001||dd<=.0001)return;
   const q={id:'shell-'+n+'-'+tag+'-'+(count++),side:n,role:tag,x:side?origin+sign*v:u,z:side?u:origin+sign*v,y,w:side?dd:w,d:side?w:dd,h,color:col,material,...data};boxes.push(q)
  }
  const sorted=open.slice().sort((p,q)=>p.u-q.u);let lo=-end;
  for(const op of sorted){
   const {u,w,y0,y1}=op,u0=u-w/2,u1=u+w/2;
   if(u0<lo-.0001||u1>end+.0001||y0<0||y1>H)throw Error('Specimen facade openings overlap '+kind+' '+n);
   part('wall-pier',(lo+u0)/2,H/2,0,u0-lo,H,t,wall);
   part('wall-sill',u,y0/2,0,w,y0,t,wall);part('wall-head',u,(H+y1)/2,0,w,H-y1,t,wall);
   const isDoor=op.door===true,gap=.060,dh=y1-y0,cy=(y0+y1)/2,glass=op.glass!==false&&!isDoor;
   const ring=gui?'#323736':timber?'#9e795a':'#9ba9a1';
   for(const f of [-1,1]){const v=f*(t/2-.019);
    for(const s of [-1,1])part((isDoor?'door':'window')+'-jamb',u+s*(w/2-gap/2),cy,v,gap,dh,.038,ring,'metal');
    part((isDoor?'door':'window')+'-head',u,y1-gap/2,v,w-2*gap,gap,.038,ring,'metal');if(!isDoor)part('window-sill-frame',u,y0+gap/2,v,w-2*gap,gap,.038,ring,'metal')
   }
   if(isDoor){// Inward/outward reveals belong to the uncut full-thickness piers and lintel.
    part('door-soffit',u,y1-.019,0,w-.125,.038,t-.073,timber?'#bba48a':'#becabe','metal');
   }else{
    const yy0=y0+gap,yy1=y1-gap,ww=w-2*gap;part('projecting-sill',u,y0-.030,.035,w+.09,.060,t+.072,timber?'#b8a184':'#d0d6c7');
    const divisions=op.n||Math.max(2,Math.ceil(ww/1.48)),step=ww/divisions;
    for(let i=1;i<divisions;i++)part('mullion',u-ww/2+i*step,(yy0+yy1)/2,0,.049,yy1-yy0,.083,ring,'metal');
    if(yy1-yy0>1.10)part('transom',u,yy0+(yy1-yy0)*.26,0,ww,.042,.072,ring,'metal');
    if(glass)part('embedded-glass',u,(yy0+yy1)/2,0,ww,yy1-yy0,.020,'#b0c7c2','transparent');
   }
   holes.push({face:n,type:isDoor?'door':'window',u,y0,y1,w,depth:t,glassThickness:glass?.020:0,clearWidth:isDoor?w-.12:w-.12});lo=u1;
  }
  part('wall-pier',(lo+end)/2,H/2,0,end-lo,H,t,wall)
 }
 const win=(u,w,y0,y1,n)=>({u,w,y0,y1,n});let back=[],left=[],right=[];
 if(kind==='library'){left=[win(-2,6.65,1.325,2.855,5)];// The reading room now opens onto the atrium behind the last bookcase.
  back=[{u:.36,w:1.92,y0:0,y1:2.66,door:true},win(4.14,5.03,1.315,2.885,4)]}
 if(kind==='gym'){for(let i=0;i<5;i++)back.push(win(-16.08+i*8.04,7.15,6.55,9.0,6));
 for(let i=0;i<3;i++)left.push(win(-6.72+i*6.72,6.04,3.18,8.44,6))}
 if(kind==='canteen')left=gui?[win(-4.55,3.55,.18,3.04,3),win(-.16,4.15,.18,3.04,3),win(4.46,4.03,.18,3.04,3)]:[win(-2.89,4.48,1.415,2.845,4)];
 const doorH=kind==='hall'?2.80:kind==='gym'?3.03:2.56,doorOp={u:ax,w:door+.12,y0:0,y1:doorH,door:true},end=(W-t)/2,jamb=.20,c=.21;
 let front=[doorOp];for(const [l,r] of [[-end+c,ax-doorOp.w/2-jamb],[ax+doorOp.w/2+jamb,end-c]]){
  let w=r-l;if(kind==='hall'){w*=.43;front.push(win((l+r)/2,w,6.08,7.62,4))}
  else if(kind==='gym')front.push(win((l+r)/2,w,6.69,9.03,Math.ceil(w/1.55)));
  else front.push(win((l+r)/2,w,gui?.18:kind==='canteen'?.79:.98,gui?3.04:2.89,Math.ceil(w/1.56)));
 }
 face('back',back);face('left',left);face('right',right);face('front',front);
 return {kind,variant,thickness:t,boxes,holes,width:W,depth:D,height:H,doorClearWidth:door,doorClearHeight:doorH-.06};
}
export function drawEnvelope(T,K,g,E){
 const glassParts=[];for(const q of E.boxes){if(q.material==='transparent'){glassParts.push(q);continue}K.box(q.x,q.y,q.z,q.w,q.h,q.d,q.color,q.material)}
 if(glassParts.length){const positions=[],proto=new T.BoxGeometry(1,1,1),geo=proto.index?proto.toNonIndexed():proto,p=geo.getAttribute('position');
  for(const b of glassParts)for(let j=0;j<p.count;j++)positions.push(b.x+p.getX(j)*b.w,b.y+p.getY(j)*b.h,b.z+p.getZ(j)*b.d);
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(positions,3));const mat=new T.MeshBasicMaterial({color:'#a9c4be',transparent:true,opacity:.15,side:T.FrontSide,depthWrite:false});const m=new T.Mesh(G,mat);m.name='嵌入式玻璃 · 20mm 双表面';g.add(m);if(geo!==proto)geo.dispose();proto.dispose();
 }
 g.userData.envelope={wallDepth:E.thickness,doorClearWidth:E.doorClearWidth,doorClearHeight:E.doorClearHeight,windowCount:E.holes.filter(q=>q.type==='window').length,construction:'模型常规墙厚；窗框双面、玻璃嵌入、实体窗台；非现场实测'};
}
