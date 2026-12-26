import {pineRows45,pineBands45,pineBase45,pineGuard45,pineRoof45} from './pineRoof45.mjs';
import {plumCrown45} from './plumCrown45.mjs';
import {doorReveal45,condenser45,washer45,trough45,masonry45} from './balconyDetails45.mjs';
import {plumReturns45,plumCorner45,plumGuard45,plumMesh45} from './plumFace45.mjs';
import {residenceRange45} from './residenceRange45.mjs';
// South elevations only. DJI_0119 @60 s and DJI_0117 @0/20 s identify the
// two red/white rows; image 018 and DJI_0279 @28 s show the paler eastern row.
// Counts and offsets fit the playable footprints; the number is a game key.
import {residence45} from './residence45.mjs';
const divisions=[0,5,5,5,7,5,5,5,5,5,5,5,9,7,7,5,6,7,7];
const fabric=[0x415068,0x8199aa,0xddd6ca,0x343b42,0xc5adad,0x849488,0xbe8c74,0x535969,0xaca5a1,0x41405a];
const darkClay=0x773e35,ivory=0xf8f6ed,warm=0xedeae2,brick=0xc96b52,clay=0xa14b3d,stone=0xc0bdb3,
 steel=0x575f60,alum=0xbabec1,shade=0x414545,glass=0x71909a;
export function dormFace45(T,h,root,edges,H,levels,step,cfg){
 const id=+h.id.slice(1),zhu=id===4||id===7,treeRow=pineRows45[id],count=treeRow?treeRow.p.length:id===7?6:divisions[id],entry=residence45[h.id];
 if(!entry||!count||levels!==6)return;
 const pale=id>=15,rev=entry.sign<0,e=edges[2],L=e.L,coarse=[],fine=[],panes=[],colors=new Map();
 const stamp=new T.Object3D(),yaw=-Math.atan2(e.z,e.x);
 const point=x=>rev?L-x:x;
 const door=h.door?.edge===2?point((h.door.p[0]-h.c[0]-e.a[0])*e.x+(h.door.p[1]-h.c[1]-e.a[1])*e.z):-50;
 function part(x,d,y,w,b,t,col,near=false,tilt=0,fold=0){
  if(!colors.has(col))colors.set(col,new T.Color(col));
  const u=point(x);
  stamp.position.set(e.a[0]+u*e.x+d*e.nx,y,e.a[1]+u*e.z+d*e.nz);
  stamp.rotation.set(tilt,yaw,fold,'YXZ');stamp.scale.set(w,b,t);stamp.updateMatrix();
  (col===glass?panes:near?fine:coarse).push([stamp.matrix.clone(),colors.get(col)])
 }
 // Occupy only the perimeter, leaving the current window mesh, door recess,
 // sign and all room support planes intact.
 const side=pale?4.99:zhu||treeRow?4.448:4.02,first=pale?8.74:7.22,last=L-(pale?7.98:6.73);
 // DJI_0278 at 36.55 s. Read from each number towards the blank end.
 // No. 7 starts with a red pair. No. 1 has an additional white pair.
 const row=id===4?[.151,.268,.394,.516,.637,.752,.876]:[.169,.305,.453,.584,.723,.847];
 const centers=Array.from({length:count},(_,j)=>{
  const red=!pale&&j%2===(id===7||treeRow&&count%2===0?0:1);
  return {x:treeRow?L*treeRow.p[j]:zhu?L*row[j]:first+(last-first)*j/(count-1),
   w:zhu||treeRow?(red?3.07:2.26):pale?2.80:red?2.87:2.13,red}
 });
 const ranges=[];
 let end=side;
 for(const p of centers){
  ranges.push([end,p.x-.5*p.w]);end=p.x+.5*p.w
 }
 ranges.push([end,L-(pale?4.16:3.55)]);
 // The narrow vertical pair beside the number is specific to the cream row.
 if(pale)plumReturns45(T,id,root,e,part,step,H);
 else{
  part(3.145,.088,H-.32,1.71,.65,.066,ivory);
  part(4.182,.093,(H+step)/2,.521,H-step,.083,ivory);
  part(L-1.9,.098,(H+step)/2,3.29,H-step,.086,ivory)
 }
 part(L/2,.077,H-.46,L-.39,1.07,.071,ivory);
 part(L/2,.106,H+.202,L-.37,.27,.129,pale?0xbb7561:ivory);
 if(zhu){
  // Thin dark recessed terracotta insets. The last short mark only belongs to 1.
  const bands=id===4?[[.096,.131],[.176,.375],[.42,.618],[.664,.86]]:
   [[.115,.290],[.338,.559],[.617,.885]];
  for(const [a,b]of bands){
   const w=(b-a)*L,m=(a+b)*L/2;
   part(m,.036,H-.52,w,.181,.025,0x774139);
   for(const side of [-1,1])part(m,.026,H-.52+side*.098,w+.035,.017,.032,ivory,true)
  }
  // The two dark vertical lights are below the number on the lower return.
  part(2.255,.109,step*.5,3.49,step,.096,ivory);
  for(const px of [1.95,3.014]){
   part(px,.049,1.61,.618,2.026,.041,shade);
   part(px,.022,1.61,.047,2.028,.025,steel,true)
  }
  // Slender short windows at the base of the western return of 1.
  if(id===4){
   part(L-2.976,.089,step*.5,5.318,step,.085,ivory);
   for(const px of [L-2.916,L-3.859,L-4.808]){
    part(px,.035,1.61,.501,2.064,.037,shade);
    part(px,.022,1.61,.047,2.076,.029,steel,true)
   }
  }
 }else if(treeRow)pineBands45(part,treeRow,L,H,step,centers);
 else if(!pale)for(let j=1;j<count;j+=2)part(centers[j].x,.024,H-.51,(last-first)/(count-1)*1.62,.108,.034,clay);
 // Narrow strip windows with louvered upper panes and tipped lower sashes.
 for(const {x,w,red} of centers){
  const tint=red?brick:ivory;
  for(let k=0;k<levels;k++){
   if(!k&&Math.abs(x-door)<w*.5+2.31)continue;
   if(!k&&id===18&&x>54.75)continue;
   const y=k*step,col=k===0&&red?warm:pale&&k<(id>=17?2:1)?0xa94f3f:tint;
   const w0=red?.654:pale?.656:.545,shift=w*(pale?.209:.25),lo=y+1.09,hi=y+2.51,top=y+step;
   part(x,id===18&&k===1&&x>54.75?.127:.091,y+.545,w,1.09,.082,col);
   part(x,.091,(top+hi)/2,w,top-hi,.082,col);
   const edge=(w*.5-shift)-w0*.5;
   part(x,.091,(lo+hi)/2,2*edge,hi-lo,.082,col);
   for(const s of [-1,1]){
    part(x+s*(w-edge)/2,.091,(hi+lo)/2,edge,hi-lo,.082,col);
    const u=x+s*shift;
    // Open the lower reveal. The existing building glass and floor behind it stay intact.
    part(u,.122,(y+1.7+hi)/2,w0,hi-y-1.7,.039,shade);
    for(const j of [-1,1])part(u+j*(w0/2-.019),.113,y+1.395,.038,.61,.041,steel);
    part(u,.107,y+1.11,w0,.04,.054,alum);
    part(u,.107,y+1.68,w0,.04,.054,steel);
    if(pale&&k){
     const tilt=.712;
     part(u,-.083,y+1.471,w0,.552,.054,0x646871,true,tilt);
     part(u,-.114,y+1.498,w0-.076,.478,.015,0xa0b0bc,true,tilt)
    }else part(u,.088,y+1.395,w0-.072,.528,.012,glass,true,-.142);
    for(let t=0;t<4;t++)part(u,.071,y+1.8+t*.18,w0-.057,.13,.044,red?0x9c8c81:pale?0xdad9d6:stone,true)
   }
  }
 }
 // Bamboo and pine rows have short individual fronts. Plum has a
 // shared apron between the pairs of small windows and a silver guard.
 let seed=0x3631+id*191;
 function random(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 for(let j=0;j<ranges.length;j++){
  const [a,b]=ranges[j],size=b-a,mid=(a+b)/2,terminal=!j||j===ranges.length-1;
  if(size<1)continue;
  // Aerial 018: six rows at Mei 1, above a separate street-level shop row.
  // Preserve the playable entrance and both small end returns.
  for(let k=pale||zhu||treeRow?0:1;k<levels;k++){
   if(pale&&id>=17&&!j&&k<2){plumCorner45(part,mid,size,k*step);continue}
   if(!k&&((terminal&&!treeRow)||(a<door+2.35&&b>door-2.35))){
    if(pale&&terminal&&!(id===18&&j))plumCorner45(part,mid,size,0);
    if(pale&&!terminal){
     // Only the brick left beside the playable door, outside its swing.
     const l=a,r=b;
     for(const [start,end]of [[l,door-2.35],[door+2.35,r]]){
      if(end>start+.04)part((start+end)/2,.109,step/2,end-start,step,.124,0xa94f3f)
     }
    }
    continue
   }
   const y=k*step,guard=pale?alum:steel,isTop=k===levels-1,selector=id*39+k*7+j*13;
   const jamb=pale?id<=16?0x746e69:0x7b4134:clay;
   if(treeRow&&!k){pineBase45(part,a,b,terminal);continue}
   if(zhu&&!k){
    // Ground-floor short guards stay between the piers. Preserve the door opening.
    part(mid,.139,.167,size,.245,.133,warm);
    part(mid,.135,.989,size,.113,.146,stone);
    part(mid,.174,.635,size-.132,.608,.047,0x636866);
    if(id===4){
     const n=Math.max(1,Math.floor((size-.12)/.242)),pitch=(size-.12)/n;
     for(let i=0;i<n;i++)for(const s of [-1,1]){
      part(a+.06+pitch*(i+.5),.137,.634,.026,.647,.023,0xa8aaa5,true,0,s*.352)
     }
     part(mid,.119,.628,size-.12,.032,.026,0x8e9491,true)
    }
    for(const u of [a+.067,b-.067])part(u,.116,.636,.128,.69,.124,warm);
    continue
   }
   if(pale)plumGuard45(part,id,a,b,y,k,terminal);
   else{
    if(treeRow)pineGuard45(part,a,b,y);
    part(mid,.119,y+.153,size,.228,.123,clay);
    part(mid,.119,y+.278,size,.047,.13,warm,true);
    part(mid,.083,y+1.187,size,.079,.071,guard);
    part(mid,.088,y+1.027,size-.051,.031,.036,guard,true);
    const posts=Math.ceil(size/.221);
    for(let i=0;i<=posts;i++)part(a+.04+(size-.08)*i/posts,.088,y+.723,.028,.91,.04,guard,true);
    for(const s of [-1,1]){
     const x=mid+s*(size/2-.062);
     part(x,.216,y+1.691,.123,2.78,.312,jamb,true);
     part(x-s*.081,.284,y+1.491,.052,2.286,.234,darkClay,true);
     // The tall side opening is set into the brick return, below the blind.
     part(x-s*.12,.286,y+1.481,.023,2.039,.148,0x787e7e,true)
    }
   }
   if(zhu||treeRow){
    // Light reveals at the outer edge, shaded cheek behind the opening.
    for(const s of [-1,1])part(mid+s*(size/2-.025),.263,y+1.669,.049,2.72,.328,0x72574e);
    part(mid,.299,y+step-.036,size-.113,.068,.247,0x888583)
   }
   if(isTop)part(mid,.192,y+step-.971,size,.082,.228,pale?warm:brick,true);
   if(!terminal){
    const rooms=pale?2:1,dw=Math.min(pale?2.33:2.673,(size-.842)/rooms-.147);
    for(let i=0;i<rooms;i++){
     const center=mid+(i-(rooms-1)/2)*(dw+.186);
     doorReveal45(part,center,dw,y,.378,jamb,pale,isTop)
    }
    if(pale){
     if(k&&selector%3===2)washer45(part,a+.628,y+.307);
     for(const s of [-1,1])if(k&&(selector+s)%4===1&&(s>0||selector%3!==2))condenser45(part,mid+s*(size/2-.67),y+.306,s)
    }else{
     // One shallow metal basin reads through the open steel guard.
     if(selector%3===0)trough45(part,mid,y+.301,Math.min(1.68,size-.672));
     if(selector%8===1&&selector%3!==0)washer45(part,b-.652,y+.307)
    }
   }else if(!pale&&k%2===0){
    // The end return shows a high condenser in 学生社区_006.
    condenser45(part,a+.624,y+1.85,-1)
   }
   const rod=isTop?2.104:2.714,width=Math.max(.51,size-.561),hang=pale&&k?.023:.273;
   part(mid,hang,y+rod,width,.037,.034,alum,true);
   const hood=pale?isTop?2.244:2.887:step;
   for(const u of [mid-width/2+.065,mid+width/2-.065]){
    part(u,hang,y+(hood+rod)/2,.023,hood-rod,.029,stone,true);
    if(pale)part(u,(hang+.261)/2,y+hood-.01,.025,.021,.261-hang+.022,stone,true)
   }
   if(!k||random()<(pale?.065:.18)||size<1.71||terminal&&!pale&&k%2===0)continue;
   const span=Math.min(width-.157,(pale?2.11:.98)+random()*(pale?3.64:2.036));
   const at=mid-span/2+(random()-.5)*(width-span-.105),N=Math.floor(span/.469);
   for(let t=0;t<N;t++){
    const X=at+(t+.5)*span/N,h=.531+random()*(isTop?.203:.432),w=.305+random()*.108,clr=fabric[Math.floor(random()*fabric.length)];
    const q=(random()-.5)*.118;
    part(X,hang-.002,y+rod-.067,.022,.14,.026,steel,true);
    part(X,hang-.007,y+rod-.104-h/2,w,h,.052,clr,true,0,q);
    if(t%2===0)part(X,hang-.018,y+rod-.234,w+.096,.157,.059,clr,true,0,q)
   }
  }
 }

 // Existing light roof patches act as mounts for the low banks of grey
 // collectors visible overhead. Their count and pitch are fitted to each cap.
 const r=edges[0],run=r.L*cfg.patchSpan,center=Math.max(1.05,Math.min(r.L-run-1.05,cfg.patch*r.L-run/2))+run*.5;
 const depth=(edges[1].L+edges[3].L)*.5,x0=r.a[0]+r.x*center+r.nx*.472*depth-e.a[0],z0=r.a[1]+r.z*center+r.nz*.472*depth-e.a[1];
 const centerX=point(x0*e.x+z0*e.z),centerD=x0*e.nx+z0*e.nz,n=Math.max(3,Math.floor(run/1.32)),pitch=(run-.35)/n;
 for(let j=0;j<n;j++){
  const x=centerX+pitch*(j-(n-1)/2);
  part(x,centerD,H+.881,pitch-.041,.094,3.3,0x747d85,false,-.231);
  part(x,centerD-1.454,H+.491,pitch-.031,.179,.148,stone);
  part(x,centerD+1.416,H+.822,.077,.818,.088,alum)
 }
 const all=coarse.concat(fine),mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.79,envMapIntensity:1.09}),all.length);
 all.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
 mesh.name=h.id+' / 南向晒廊与通风窗';mesh.userData={artReturn:true,closedVolume25:true,dormFace45:true,far:coarse.length,total:all.length};
 mesh.receiveShadow=true;if(pale)mesh.castShadow=true;mesh.computeBoundingSphere();
 masonry45(mesh,false);if(pale)plumMesh45(mesh);residenceRange45(T,mesh,h.c);
 if(panes.length){
  const mat=new T.MeshStandardMaterial({color:0xb9d2d8,roughness:.23,metalness:.1,
   transparent:true,opacity:.46,depthWrite:false,side:T.FrontSide,envMapIntensity:1.12});
  const sash=new T.InstancedMesh(new T.BoxGeometry(),mat,panes.length);
  panes.forEach(([matrix],i)=>sash.setMatrixAt(i,matrix));
  sash.name=h.id+' / 外掀窗玻璃';sash.userData={artReturn:true,sash45:true};
  sash.receiveShadow=true;sash.computeBoundingSphere();
  sash.onBeforeRender=function(_r,_s,camera){
   const eye=camera.position,dist=Math.hypot(eye.x-h.c[0],eye.z-h.c[1],Math.max(0,eye.y-28));
   mat.opacity=.46*(1-T.MathUtils.smoothstep(dist,114,160));
   this.count=mat.opacity>0?panes.length:0;
  };
  root.add(sash)
 }
 root.add(mesh);
 if(pale)plumCrown45(T,root,edges,H,id);
 if(treeRow)pineRoof45(T,root,edges,H,id)
}
