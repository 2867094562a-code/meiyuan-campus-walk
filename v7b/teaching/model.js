import {buildAcademyEast45} from '../../academyEast45.mjs';
import {buildPublic45} from '../../publicWings45.mjs';
import {buildSafeWing45} from '../../safeWing45.mjs';
import {plans} from './plans.js';
// Independent site-specific roof polygons and local facade skins. All coordinates in existing scene units.
export function build(T,h){
 if(/^A0[678]$/.test(h.id))return buildPublic45(T,h);
 if(h.id==='W03'||h.id==='W05')return buildSafeWing45(T,h);
 const src=plans[h.id];
 if(h.id==='A09'||h.id==='A10')return buildAcademyEast45(T,h,src);
 // Open the existing roof cutouts to the underside of the second-storey slab.
 const q=(h.id==='A01'||h.id==='A02')?{...src,f:src.f.map(f=>f.type==='well'?{...f,z1:4.36,color:'#898c83'}:h.id==='A01'&&f.type==='t'?{...f,color:'#af6756'}:f)}:src;
 if(!q)throw Error('No teaching reference for '+h.id);const id=h.id,G=new T.Group();G.name='V7_TEACHING_'+id;G.position.set(h.c[0],0,h.c[1]);const W=id.startsWith('W');
 const R=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]),N=R.length,ori=Math.sign(R.reduce((s,a,i)=>s+a[0]*R[(i+1)%N][1]-R[(i+1)%N][0]*a[1],0)),pos=[],nor=[],clr=[],cc=new T.Color();let repairs=0;
 function inR(x,z){let c=false;for(let i=0,j=N-1;i<N;j=i++){let a=R[i],b=R[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
 function safe(x,y,z){if(inR(x,z))return [x,y,z];let d=Infinity,o=[x,y,z];for(let i=0;i<N;i++){const a=R[i],b=R[(i+1)%N],u=b[0]-a[0],v=b[1]-a[1],t=Math.min(1,Math.max(0,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v))),xx=a[0]+t*u,zz=a[1]+t*v,dd=(xx-x)**2+(zz-z)**2;if(dd<d){d=dd;o=[xx,y,zz]}}return o}
 function tri(a,b,c,z){const A=b[0]-a[0],B=b[1]-a[1],C=b[2]-a[2],D=c[0]-a[0],E=c[1]-a[1],F=c[2]-a[2],x=B*F-C*E,y=C*D-A*F,w=A*E-B*D,n=Math.hypot(x,y,w);if(n<.0000003)return;cc.set(z);for(const p of [a,b,c]){pos.push(...p);nor.push(x/n,y/n,w/n);clr.push(cc.r,cc.g,cc.b)}}
 const quad=(a,b,c,d,z)=>{tri(a,b,c,z);tri(a,c,d,z)};
 const white='#e4e3d9',cream='#cecec4',terra='#ae654d',rust='#9b533d',gl=['#476371','#526c77','#68818a','#567382','#536f79','#71858b'];
 function roof(r,y,c){for(const s of r){let loops=[s.o,...s.h],v=loops.map(p=>p.map(k=>new T.Vector2(k[0],-k[1]))),t=T.ShapeUtils.triangulateShape(v[0],v.slice(1)),a=loops.flat();for(const k of t)tri(...k.map(i=>safe(a[i][0],y,a[i][1])),c)}}
 function sides(r,lo,hi,c){for(const s of r)for(const k of [s.o,...s.h])for(let i=0;i<k.length;i++){let a=k[i],b=k[(i+1)%k.length];quad(safe(a[0],lo,a[1]),safe(b[0],lo,b[1]),safe(b[0],hi,b[1]),safe(a[0],hi,a[1]),c)}}
 function rhythm(i){if(W)return q.base;if(id==='A01')return i===1?'brick':i===0?'ribbon':'group3';if(id==='A02')return i%2?'reveal':'paired';if(id==='A10')return [4,6].includes(i)?'arcade':i===1?'brick':'group3';let court=i>=4&&i<=6;if(court)return id==='A06'?'rails':id==='A07'?'terrace':id==='A08'?'reveal':id==='A09'?'brick':'gallery';if(i===1)return ['A03','A05','A07'].includes(id)?'brick':'reveal';return ['A03','A05','A07'].includes(id)?'vertical':q.base}
 for(let i=0;i<N;i++){let a=R[i],b=R[(i+1)%N],du=b[0]-a[0],dv=b[1]-a[1],L=Math.hypot(du,dv),u=du/L,v=dv/L,fx=-v*ori,fz=u*ori,style=rhythm(i);const p=(d,bk,y)=>safe(a[0]+u*d+fx*bk,y,a[1]+v*d+fz*bk);
 const door=h.door&&i===h.door.edge?(h.door.p[0]-h.c[0]-a[0])*u+(h.door.p[1]-h.c[1]-a[1])*v:null,dl=door===null?-1:door-h.door.w/2-.16,dh=door===null?-1:door+h.door.w/2+.16;
 function split(x,X,y,Y,fn){x=Math.max(0,x);X=Math.min(L,X);if(X<=x+.012||Y<=y+.008)return;if(door===null||y>=2.86||X<=dl||x>=dh){fn(x,X,y,Y);return}if(x<dl)fn(x,Math.min(X,dl),y,Y);if(X>dh)fn(Math.max(x,dh),X,y,Y);if(Y>2.86&&Math.min(X,dh)-Math.max(x,dl)>.012)fn(Math.max(x,dl),Math.min(X,dh),2.86,Y)}
 function block(s,t,lo,hi,d,e,c){split(s,t,lo,hi,(l,r,z,Z)=>{let A=p(l,d,z),B=p(r,d,z),C=p(r,d,Z),D=p(l,d,Z);quad(A,B,C,D,c);if(e<=d+.008)return;let E=p(l,e,z),F=p(r,e,z),J=p(r,e,Z),K=p(l,e,Z);quad(A,D,K,E,c);quad(B,F,J,C,c);quad(D,C,J,K,c);quad(A,E,F,B,c)})}
 function arch(l,r,y,hh){let mid=(l+r)/2,rad=(r-l)/2;for(let j=0;j<8;j++){let f=Math.PI*j/8,g=Math.PI*(j+1)/8,x=mid-rad*Math.cos(f),X=mid-rad*Math.cos(g),z=y+hh*(.45+.42*Math.sin(f)),Z=y+hh*(.45+.42*Math.sin(g));if(door!==null&&x<dh&&X>dl&&Math.min(z,Z)<2.86)continue;quad(p(x,.09,z),p(X,.09,Z),p(X,.09,y+hh),p(x,.09,y+hh),rust);quad(p(x,.09,z),p(x,.54,z),p(X,.54,Z),p(X,.09,Z),'#955b45')}}
 let y=0;for(let k=0;k<q.levels.length;k++){let hh=q.levels[k],Y=y+hh,gr=k===0,gal=['gallery','rails','terrace'].includes(style),deep=style==='terrace'&&k===q.levels.length-1?1.3:gal?.94:style==='brick'?.54:style==='reveal'?.68:W?.29:.46;let width=W?(id==='W03'?6.4:id==='W05'?5.4:5.05):gal?5.4:style==='group3'?4.75:style==='brick'?3.55:style==='ribbon'?5.4:3.95;let n=Math.max(1,Math.round(L/width)),pitch=L/n;let tone=style==='brick'?(gr?rust:terra):W?(id==='W04'?'#bbb9af':gr?'#a6a399':'#d0cfc5'):id==='A10'&&gr?terra:white;
 block(0,L,y+.01,y+.19,.105,.48,gr?'#a3a398':cream);
 for(let j=0;j<n;j++){let l=j*pitch,r=(j+1)*pitch;const pier=W?.25:gal?.21:style==='group3'?.29:style==='brick'?.35:.28;let x=l+pier,X=r-pier,z=y+(gal?.24:W?(gr?1.03:.37):style==='vertical'?.61:.82),Z=Y-(gal?.24:W?.43:.53);block(l,r,y+.19,z+.005,.10,.55,tone);block(l,r,Z,Y-.10,.10,.58,tone);block(l,x,z,Z,.10,deep+.08,tone);block(X,r,z,Z,.10,deep+.08,tone);block(x,X,z,Z,deep,deep,gl[(j%3+k%2+i%3)%6]);let panes=W?id==='W03'?4:2:style==='group3'||gal?3:style==='ribbon'?4:style==='brick'||style==='vertical'?1:2;
 for(let n=1;n<panes;n++){let sx=x+(X-x)*n/panes;block(sx-.047,sx+.047,z,Z,deep-.04,deep+.04,'#b2bdbe')}
 block(x,X,z+(Z-z)*.6,z+(Z-z)*.6+.065,deep-.04,deep+.04,'#a9b6b8');
 if(gal){block(x,X,y+1.03,y+1.14,.17,.39,'#a7b0a7');if(style==='rails')block(x,X,y+.68,y+.75,.20,.32,'#a7aea8');if(style==='terrace'&&k===q.levels.length-1)block(x,X,y+.23,y+.32,.10,1.19,'#c6c3b3')}
 if(style==='brick'&&!gr&&j%2===0)block(x+.09,x+.23,z,Z,.12,.52,'#b57155');if(style==='arcade'&&gr)arch(x,X,y,hh-.16)
 }
 block(0,L,Y-.125,Y,.06,.54,W?'#989e95':cream);if(['ribbon','reveal'].includes(style)&&!gr)block(.22,L-.22,Y-.74,Y-.65,.06,.61,'#bfc3b8');y=Y
 }}
 roof(q.roof,q.H+.008,q.roofColor);let top=q.H+(W?.20:.33);sides(q.rims,q.H,top,'#bab5a5');roof(q.rims,top,W?'#ccc8b8':'#d5c7b5');for(const f of q.f){sides(f.r,Math.min(f.z0,f.z1),Math.max(f.z0,f.z1),f.type==='well'?'#979e9c':'#aaa99e');roof(f.r,f.z1,f.color)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('color',new T.Float32BufferAttribute(clr,3));geo.computeBoundingBox();geo.computeBoundingSphere();const msh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.82,metalness:.04}));msh.name=id+'_public_skin';msh.castShadow=true;msh.receiveShadow=true;G.add(msh);G.userData={id,exteriorOnly:true,originalFootprint:true,collision:false,visualLayers:q.levels.length,roofProfile:q.base};return G
}
