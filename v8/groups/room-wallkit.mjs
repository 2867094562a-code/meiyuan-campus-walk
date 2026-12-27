// Closed, native three-dimensional parts for the fictional V8 RC2 interior exhibit kits.
// All units are local game metres, not campus surveys. A collision primitive is made
// from the same dimensions and centre as its corresponding rendered box.
export function wallGauges(rooms=[]){
 const wet=rooms.some(r=>['laundry','service'].includes(r?.kind));
 return {shell:wet?.180:.160,part:wet?.160:.140,glass:.012,frame:wet?.082:.070,
   corridor:1.80,exteriorDoor:2.14,crossDoor:rooms[0]?.studentRoom?1.20:1.80};
}
export function addVolumeWalls(T,g,{W,D,H,raw,front,back,hw,pZ,acc,hit}){
 const pub=raw[0]?.kind?.startsWith('study-'),info=pub&&['study-info','study-social'].includes(raw[0].kind);
 const G=wallGauges(raw),t=G.shell,pt=G.part;
 const batch={solid:[],metal:[],glass:[]},portals=[];
 const place=(id,axis,normal,start,end,y0,y1,depth,color,material='solid')=>{
  if(end-start<=.0001||y1-y0<=.0001||depth<=.0001)throw Error('Invalid game wall part '+id);
  const along=(end+start)*.5,x=axis==='x'?along:normal,z=axis==='x'?normal:along;
  const w=axis==='x'?end-start:depth,d=axis==='x'?depth:end-start;
  batch[material].push([id,x,(y0+y1)/2,z,w,y1-y0,d,color]);hit(id,x,z,w,d,y0,y1);
 };
 function windowRun(name,axis,n,a,b,wall,sill,head,c0,c1){
  const len=b-a;if(len<=.0001)return;
  // Short returns at the end of a side passage are full masonry jambs, not fake miniature windows.
  if(len<.49){place(name+'-solid-return',axis,n,a,b,0,H,wall,c0);return}
  const jamb=Math.min(.125,len*.15),base=sill-.045;
  place(name+'-sill-body',axis,n,a,b,0,base,wall,c0);
  place(name+'-sill-cap',axis,n,a,b,base,sill,wall,'#b5bbae');
  place(name+'-head-block',axis,n,a,b,head,H,wall,c1);
  place(name+'-deep-jamb-a',axis,n,a,a+jamb,sill,head,wall,c1);
  place(name+'-deep-jamb-b',axis,n,b-jamb,b,sill,head,wall,c1);
  const l=a+jamb,r=b-jamb,fw=.047,ft=Math.min(wall-.036,G.frame),midHeight=(head+sill)*.5;
  place(name+'-frame-base',axis,n,l,r,sill,sill+fw,ft,pub?'#28343b':'#87958b','metal');
  place(name+'-frame-head',axis,n,l,r,head-fw,head,ft,pub?'#28343b':'#96a098','metal');
  const y0=sill+fw,y1=head-fw,nBays=Math.max(1,Math.ceil((r-l)/1.64)),step=(r-l-fw)/nBays;
  for(let i=0;i<=nBays;i++){
   const xa=l+i*step;place(name+'-mullion-'+i,axis,n,xa,xa+fw,y0,y1,ft,pub?'#28343b':'#909d94','metal');
   if(i===nBays)continue;const gl=xa+fw,gr=xa+step,bar=.031,bc=midHeight-.045;
   place(name+'-crossrail-'+i,axis,n,gl,gr,bc-bar/2,bc+bar/2,ft,pub?'#28343b':'#9ba79e','metal');
   for(const [j,dy,uy] of [[0,y0,bc-bar/2],[1,bc+bar/2,y1]])
     place(name+'-pane-'+i+'-'+j,axis,n,gl,gr,dy,uy,G.glass,'#bad0c8','glass');
  }
 }
 const closedDoor=(id,axis,normal,l,r,thickness,clear)=>{
  place(id+'-head',axis,normal,l,r,clear,H,thickness,acc);
  portals.push({id,axis,normal,start:l,end:r,bottom:0,top:clear,wallDepth:thickness});
 };
 if(info){
  const n=W>=11?5:4,bay=W/n;
  for(let i=0;i<n;i++){
   const lo=-hw+i*bay,stop=lo+bay*.48;
   place('info-bay-'+i,'x',back+t/2,lo,stop,0,H,t,'#eeeee9');
   windowRun('info-pane-'+i,'x',back+t/2,stop,lo+bay,t,.36,H-.257,'#d9dedc','#eeeee9')
  }
 }else if(raw[0]?.studentRoom){
   const part=raw.length===1?0:G.corridor/2+pt;
   if(part)place('wall/back-spine','x',back+t/2,-part,part,0,H,t,'#edece2');
   for(let i=0;i<raw.length;i++){
    const l=part&&i===1?part:-hw,r=part&&!i?-part:hw,u=(l+r)/2;
    if(raw[i].kind==='laundry'){place('wall/plant-rear','x',back+t/2,l,r,0,H,t,'#e9ebe7');continue}
    const half=raw.length===1?.961:.64;
    place('wall/back-left-'+i,'x',back+t/2,l,u-half,0,H,t,'#edece2');
    place('wall/back-right-'+i,'x',back+t/2,u+half,r,0,H,t,'#edece2');
    windowRun('wall/bedroom-rear-'+i,'x',back+t/2,u-half,u+half,t,.80,H-.428,'#ecebe0','#e8e8dc');
   }
 }else place('wall/rear-body','x',back+t/2,-hw,hw,0,H,t,pub?'#eeeee9':'#dedfd3');
 // Front/rear span the full width; perpendicular walls meet on their inner faces.
 for(const s of [-1,1]){
  windowRun('wall/side-'+s,'z',s*(hw-t/2),back+t,front-t,t,pub?.403:.75,H-.34,'#d7dcd0','#e2e3d8');
 }
 const fd=G.exteriorDoor/2,clear=Math.min(2.28,H-.105);
 for(const [j,a,b] of [[0,-hw,-fd],[1,fd,hw]])windowRun('wall/front-'+j,'x',front-t/2,a,b,t,.80,H-.32,'#d7dcd0','#dedfd3');
 closedDoor('wall/front-door','x',front-t/2,-fd,fd,t,clear);
 if(raw.length===2){for(const s of [-1,1]){
   const n=s*(G.corridor/2+pt/2),lo=pZ-G.crossDoor/2,hi=pZ+G.crossDoor/2;
   if(raw[0]?.studentRoom){
    // Bedroom corridor walls retain full-depth returns beside the passage.
    for(const [key,u,v] of [['back',back+t,lo],['front',hi,front-t]]){
     place('wall/inner-'+s+'-'+key,'z',n,u,v,0,H,pt,'#e4e5dc');
    }
   }else{
    windowRun('wall/inner-'+s+'-back','z',n,back+t,lo,pt,1.03,H-.31,'#dedfd2','#e1e2d8');
    windowRun('wall/inner-'+s+'-front','z',n,hi,front-t,pt,1.03,H-.31,'#dedfd2','#e1e2d8');
   }
   closedDoor('wall/cross-door-'+s,'z',n,lo,hi,pt,Math.min(2.20,H-.11));
 }}
 const panels=new T.Group();panels.name='V8 | 实体墙、深窗台和嵌框玻璃';g.add(panels);
 const geo=new T.BoxGeometry(1,1,1);const matrix=new T.Matrix4(),c=new T.Color();
 for(const [key,list] of Object.entries(batch)){
  if(!list.length)continue;const mat=key==='glass'?new T.MeshBasicMaterial({color:'#bad0ca',transparent:true,opacity:.14,depthWrite:false,side:T.FrontSide}):
   new T.MeshStandardMaterial({color:'#ffffff',roughness:key==='metal'?.60:.88,metalness:key==='metal'?.20:.018});
  const m=new T.InstancedMesh(geo,mat,list.length);m.name='V8 实体窗墙 / '+key;
  m.userData.wallPieceIds=[];m.userData.component=key;
  for(let i=0;i<list.length;i++){const [id,x,y,z,w,h,d,col]=list[i];matrix.makeScale(w,h,d).setPosition(x,y,z);m.setMatrixAt(i,matrix);if(key!=='glass')m.setColorAt(i,c.set(col));m.userData.wallPieceIds.push(id);}
  m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.receiveShadow=key!=='glass';m.castShadow=key!=='glass';m.computeBoundingBox();m.computeBoundingSphere();panels.add(m);
 }
 const audit={mode:'six-face-game-wall',gauges:G,doorways:portals,componentCount:Object.values(batch).reduce((n,x)=>n+x.length,0),glassParts:batch.glass.length};
 g.userData.wallAssembly=audit;return audit;
}
