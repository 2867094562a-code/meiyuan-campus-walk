import {buildKaiSouth45} from '../../kaiSouth45.mjs';
// V7 RC2: 21 external architectural envelopes. No room layouts, navigation changes or added colliders.
import {profiles} from './profiles.js';
import {east45} from '../../east45.mjs';
import {dormFace45} from '../../dormFace45.mjs';
import {endLandings45,endBay45} from '../../endLandings45.mjs';
export function build(T,h){
 if(h.id==='D21')return buildKaiSouth45(T,h);
 const cfg=profiles[h.id];if(!cfg)throw new Error('Unknown dormitory exterior: '+h.id);
 const group=new T.Group();group.position.set(h.c[0],0,h.c[1]);group.name='V7_DORM_'+h.id;group.userData={id:h.id,type:cfg.family,reference:cfg.family==='court'?'航拍湄园_020 · DJI_0124 · 轮廓与层数待复核':'group exterior reference',colliders:false};
 const P=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]),count=P.length;
 let area=0;for(let i=0;i<count;i++){const a=P[i],b=P[(i+1)%count];area+=a[0]*b[1]-b[0]*a[1]}const sign=area>0?1:-1;
 const E=P.map((a,i)=>{const b=P[(i+1)%count],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);return{a,b,L,i,x:dx/L,z:dz/L,nx:-sign*dz/L,nz:sign*dx/L}});
 const type=cfg.family,court=type==='court',nFloor=cfg.layers,step=court?3.35:3.24,H=nFloor*step;
 function offset(t){return E.map((next,i)=>{const prev=E[(i+count-1)%count];let x=next.a[0]+prev.nx*t,z=next.a[1]+prev.nz*t,u=next.a[0]+next.nx*t,v=next.a[1]+next.nz*t;let d=prev.x*next.z-prev.z*next.x;let k=Math.abs(d)<1e-7?0:((u-x)*next.z-(v-z)*next.x)/d;return[x+k*prev.x,z+k*prev.z]})}
 const pall={white:0xe9e6df,bright:0xf6f3eb,trim:0xd2d6d1,stone:0xc2c2b8,terra:0xb25a40,brick:0xab5036,endBrick:0xad5035,stucco:0xbb886d,shadow:0x434b49,frame:0x475356,rail:0x616e70,steel:0xafb8b3,glass:0x668995,glass2:0x86a0a1,darkGlass:0x496974,tile:0xb87b64,lightRoof:0xd7d3c3,roofMark:0xc5cbc3,vent:0x8e9e9a,mesh:0x7d4230};
 if(court)Object.assign(pall,{white:0xeadbc5,stucco:0xe6d6c0,lightRoof:0xf2eddf,trim:0xe4d5c2});
 const colors=Object.fromEntries(Object.entries(pall).map(([k,c])=>[k,new T.Color(c)])),buckets={wall:{pos:[],col:[]},glass:{pos:[],col:[]},metal:{pos:[],col:[]}};
 const matOf=c=>(['glass','glass2','darkGlass'].includes(c)?'glass':['steel','frame','rail','vent','roofMark'].includes(c)?'metal':'wall');
 // If a trim at a slanted corner meets the polygon boundary, trim to that boundary. In particular
 // slabs and fascias of the three concave courtyards must not bridge their open mouths.
 const clipped=new Map();
 function clip(x,z){let k=Math.round(x*20000)+','+Math.round(z*20000);if(clipped.has(k))return clipped.get(k);let inside=false;
 for(let i=0,j=count-1;i<count;j=i++){let a=P[i],b=P[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside}
 let q=[x,z];if(!inside){let min=Infinity;for(const e of E){let f=Math.min(e.L,Math.max(0,(x-e.a[0])*e.x+(z-e.a[1])*e.z)),u=e.a[0]+f*e.x,v=e.a[1]+f*e.z,d=(u-x)**2+(v-z)**2;if(d<min){min=d;q=[u,v]}}}clipped.set(k,q);return q}
 function v(p,y){let k=clip(p[0],p[1]);return[k[0],y,k[1]]}
 function point(e,x,d,y){return v([e.a[0]+x*e.x+d*e.nx,e.a[1]+x*e.z+d*e.nz],y)}
 function tri(c,a,b,d){const M=buckets[matOf(c)],C=colors[c];M.pos.push(...a,...b,...d);M.col.push(C.r,C.g,C.b,C.r,C.g,C.b,C.r,C.g,C.b)}
 function quad(c,a,b,d,f){tri(c,a,b,d);tri(c,a,d,f)}
 function face(e,c,l,r,d,y,Y){if(r-l>.008&&Y-y>.008)quad(c,point(e,l,d,y),point(e,r,d,y),point(e,r,d,Y),point(e,l,d,Y))}
 function shelf(e,c,l,r,d,D,y){if(r-l>.008&&D-d>.008)quad(c,point(e,l,d,y),point(e,r,d,y),point(e,r,D,y),point(e,l,D,y))}
 function bar(e,c,l,r,d,D,y,Y){if(r-l<=.008||D-d<=.008||Y-y<=.008)return;face(e,c,l,r,d,y,Y);shelf(e,c,l,r,d,D,Y);
 quad(c,point(e,l,d,y),point(e,l,D,y),point(e,l,D,Y),point(e,l,d,Y));quad(c,point(e,r,D,y),point(e,r,d,y),point(e,r,d,Y),point(e,r,D,Y))}
 let fd=E[h.door?.edge??-1],dmid=fd?((h.door.p[0]-h.c[0]-fd.a[0])*fd.x+(h.door.p[1]-h.c[1]-fd.a[1])*fd.z):0,dr=fd?Math.max(2.04,.5*h.door.w+.28):0;
 function gap(e,l,r,floor){if(e!==fd||floor!==0)return[[l,r]];return[[l,Math.min(r,dmid-dr)],[Math.max(l,dmid+dr),r]].filter(p=>p[1]-p[0]>.01)}
 function wall(e,c,l,r,d,y,Y,floor){for(const [a,b] of gap(e,l,r,floor))face(e,c,a,b,d,y,Y)}
 function rail(e,c,l,r,d,D,y,Y,floor){for(const [a,b]of gap(e,l,r,floor))bar(e,c,a,b,d,D,y,Y)}
 function poly(c,R,y){for(let t of T.ShapeUtils.triangulateShape(R.map(p=>new T.Vector2(...p)),[]))tri(c,v(R[t[0]],y),v(R[t[1]],y),v(R[t[2]],y))}
 function parapet(c,R,S,y,Y){R.forEach((p,i)=>{const j=(i+1)%R.length;quad(c,v(p,y),v(R[j],y),v(R[j],Y),v(p,Y));quad(c,v(p,Y),v(R[j],Y),v(S[j],Y),v(S[i],Y))})}
 poly(court?'lightRoof':'tile',offset(.32),H+.09);parapet('trim',offset(.22),offset(.56),H-.12,H+.32);parapet('bright',offset(.18),offset(.58),H+.31,H+.39);
 if(!court){const e=E[0],depth=(E[1].L+E[3].L)*.5,w=cfg.patchSpan*e.L,first=Math.max(1.05,Math.min(e.L-w-1.05,cfg.patch*e.L-w/2));
  bar(e,'vent',first,first+w,.30*depth,.65*depth,H+.10,H+.25);bar(e,'roofMark',first+.11,first+w-.11,.312*depth,.635*depth,H+.25,H+.42);shelf(e,'vent',first+w*.5,first+w*.5+.09,.32*depth,.61*depth,H+.424);
  if(type==='loop'||type==='pair'||type==='edge'){const n=e.L*(type==='pair'?.19:.12);for(const [a,b]of [[1.1,n],[e.L-n,e.L-1.1]])bar(e,'white',a,b,.28,.79,H+.12,H+.75)}}
 for(const e of E){const L=e.L,long=court?[0,2,4,6].includes(e.i):[0,2].includes(e.i),main=e.i===2;
  if(court){const inside=[2,3,4].includes(e.i),short=L<16,n=Math.max(2,Math.round((L-1.4)/(short?3.5:4.35))),w=(L-1.4)/n,d=inside?1.05:.70;
   for(let k=0;k<nFloor;k++){let y=k*step;wall(e,inside?'stucco':'white',.23,L-.23,d,y+.015,y+step,k);rail(e,k===0?'stone':'trim',.21,L-.21,.27,d+.05,y+.02,y+(k===0?.45:.17),k);
    for(let j=0;j<n;j++){let a=.70+j*w+.36,b=.70+(j+1)*w-.36,m=(a+b)*.5;
     for(let [l,r]of gap(e,a,b,k)){if(r-l<.31)continue;face(e,'frame',l,r,d-.035,y+.82,y+2.65);face(e,'glass2',l+.08,r-.08,d-.055,y+.92,y+2.56);face(e,'trim',Math.max(l,m-.042),Math.min(r,m+.042),d-.07,y+.92,y+2.56);
      if(inside&&k>0){bar(e,'white',l-.16,r+.16,.34,d+.04,y+.07,y+.25);face(e,'steel',l-.12,r+.12,.35,y+.31,y+.72);face(e,'rail',l-.13,r+.13,.33,y+.82,y+.88)}}}
   }if(short){rail(e,'trim',.25,.61,.25,.73,.02,H,0);rail(e,'trim',L-.61,L-.25,.25,.73,.02,H,0)}continue}
  if(!long){const bay=e.i===1&&endBay45(h.id),orange=(type==='ribbon'&&e.i===3)||(type==='edge'&&e.i===1),screen=!orange&&(type==='pair'||type==='loop'&&e.i===1);
   for(let k=0;k<nFloor;k++){let y=k*step;wall(e,orange?'endBrick':'white',.28,L-(bay?bay.b:.28),.68,y+.015,y+step,k);if(!k)wall(e,'stone',.28,L-.28,.65,.02,.62,k);
    if(orange){let l=L*.21,r=L*.81;for(let [a,b]of gap(e,l,r,k)){bar(e,'white',a,b,.30,.65,y+.83,y+2.56);face(e,'glass',a+.13,b-.13,.28,y+.99,y+2.42);for(let q=1;q<=3;q++){const x=l+(r-l)*q/4;face(e,'frame',Math.max(a,x-.035),Math.min(b,x+.035),.27,y+1,y+2.42)}}}
    else if(screen){let a=bay ? .91 : L*.37,b=bay?2.06:L*.73;rail(e,bay?'trim':'terra',a-.15,b+.15,.37,.67,y+.02,y+step,k);wall(e,bay?'white':'mesh',a,b,.33,y+.22,y+step-.18,k);for(let j=0;j<7;j++){let x=a+(b-a)*(j+.5)/7;wall(e,'terra',x-.044,x+.044,.317,y+.22,y+step-.18,k)}for(let j=1;j<=4;j++)wall(e,'terra',a,b,.323,y+.2+j*.52,y+.26+j*.52,k)}
    else if(k){let a=L*.26,b=L*.55;bar(e,'trim',a-.12,b+.12,.46,.67,y+.97,y+2.42);face(e,'darkGlass',a,b,.45,y+1.09,y+2.31);face(e,'frame',(a+b)*.5-.035,(a+b)*.5+.035,.44,y+1.09,y+2.31)}
   }for(let [a,b]of [[.24,.78],[L-.78,L-.24]])rail(e,'bright',a,b,.23,.69,0,H,0);continue}
  const n=cfg.bays,sets=cfg.sets,margin=.85,w=(L-2*margin)/n,framed=type!=='ribbon'&&(main||type!=='edge'),recess=(main||type==='ribbon')?1.43:1.08;
  const grouped=j=>{if(!j||j===n)return true;for(let z=1;z<sets;z++)if(j===Math.round(z*n/sets))return true;return false};
  for(let k=0;k<nFloor;k++){let y=k*step;wall(e,main?'stucco':'white',.35,L-.35,recess+.11,y+.015,y+step+.005,k);if(!k)rail(e,'stone',.36,L-.36,.42,recess+.15,.05,.46,k);
   if(k){const bands=framed?sets:1;for(let j=0;j<bands;j++){const a=margin+Math.round(j*n/bands)*w+.04,b=margin+Math.round((j+1)*n/bands)*w-.04,d=main||type==='ribbon'?.19:.27;
     bar(e,'white',a,b,d,recess+.12,y+.035,y+.27);shelf(e,'trim',a,b,d,recess+.11,y+.04);face(e,'rail',a+.04,b-.04,d+.035,y+.36,y+.57);face(e,'rail',a+.03,b-.03,d+.025,y+1.115,y+1.19);if(type==='ribbon')face(e,'steel',a+.04,b-.04,d+.033,y+.78,y+.83)}}
   for(let j=0;j<n;j++){const left=margin+j*w,right=left+w,m=(left+right)*.5;
    for(let [a,b]of gap(e,left+.24,right-.24,k)){if(b-a<.33)continue;face(e,'darkGlass',a,b,recess+.076,y+.48,y+2.75);
     face(e,'glass',a+.055,Math.min(b,m-.04),recess+.060,y+.56,y+2.68);face(e,'glass2',Math.max(a,m+.04),b-.055,recess+.059,y+(k?.94:.56),y+2.68);face(e,'frame',a,b,recess+.045,y+2.27,y+2.35);face(e,'trim',Math.max(a,m-.038),Math.min(b,m+.038),recess+.044,y+.55,y+2.69)}
    if(k){const d=main||type==='ribbon'?.23:.30;for(let q=1;q<4;q++){let x=left+q*w/4;face(e,'rail',x-.03,x+.03,d,y+.58,y+1.14)}
     if(j&&!grouped(j)){const pier=(type==='pair'||(framed&&j%2===0)),half=pier?.18:.085;bar(e,pier?'terra':'white',left-half,left+half,type==='ribbon'?.48:.36,recess+.1,y+.24,y+step)}}
   }
  }
  for(let j=0;j<=n;j++)if(grouped(j)){let x=margin+j*w;const end=!j||j===n,half=end?.34:framed?.31:.14,col=end?'bright':framed?'terra':'trim';
   rail(e,col,x-half,x+half,.19,recess+.14,.03,3.10,0);bar(e,col,x-half,x+half,.19,recess+.14,3.10,H+.02);if(framed&&!end)bar(e,'brick',x-half+.06,x-half+.15,.14,.22,3.10,H-.02)}
  bar(e,main||type==='ribbon'?'terra':'bright',.32,L-.32,.25,.83,H-.71,H+.03);bar(e,'bright',.25,L-.25,.17,.86,H-.12,H+.18)
 }
 if(fd){const a=Math.max(.32,dmid-dr-.17),b=Math.min(fd.L-.32,dmid+dr+.17);if(b-a>.50){bar(fd,'trim',a,b,.19,1.35,2.91,3.11);bar(fd,'white',a,b,.13,.69,3.11,3.24)}}
 for(let [name,M]of Object.entries(buckets)){if(!M.pos.length)continue;let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(M.pos,3));geom.setAttribute('color',new T.Float32BufferAttribute(M.col,3));geom.computeVertexNormals();geom.computeBoundingSphere();const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:name==='glass'?.34:name==='metal'?.50:.91,metalness:name==='glass'?.12:name==='metal'?.23:0});const mesh=new T.Mesh(geom,mat);mesh.name=h.id+'_'+name;mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh)}
 if(court)east45(T,h,group,E,H,nFloor,step,offset);
 if(!court)dormFace45(T,h,group,E,H,nFloor,step,cfg);
 endLandings45(T,h.id,group,E[1],nFloor,step);
 return group;
}
