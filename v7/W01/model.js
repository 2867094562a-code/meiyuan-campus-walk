import {gymSkin45} from '../../gym-glass45.mjs';
import {gymEntrance45} from '../../gym-landing45.mjs';
import {angle45,buildStairs45} from '../../sport-steps45.mjs';
// W01 体育馆：按校园三张外观实拍独立建模，全部尺寸为展陈估配。
// Unit U follows the observed long roof axis (east-southeast); V points south-southwest.
// Existing h.ring and the game's (unmeasured) doorway remain authoritative for scene integration.
export function build(T,h){
 const root=new T.Group(); root.name='V7_W01_体育馆';root.position.set(h.c[0],0,h.c[1]);
 const th=angle45, co=Math.cos(th),si=Math.sin(th),shape=new T.Group();shape.rotation.y=-th;root.add(shape);
 const uv=(x,z)=>[co*x+si*z,-si*x+co*z], ring=h.ring.map(p=>uv(p[0]-h.c[0],p[1]-h.c[1]));

 const cache=new Map(), cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 let external=false;
 function clip(x,z){if(external)return [x,z];let key=x.toFixed(4)+','+z.toFixed(4),f=cache.get(key);if(f)return f;
  let t=Infinity;for(let i=0;i<ring.length;i++){let a=ring[i],b=ring[(i+1)%ring.length],e=[b[0]-a[0],b[1]-a[1]],den=cross([x,z],e);if(Math.abs(den)<1e-7)continue;let k=cross(a,e)/den,s=cross(a,[x,z])/den;if(k>0&&s>=0&&s<=1)t=Math.min(t,k)}
  const k=Math.min(1,t*.9985); f=[x*k,z*k];cache.set(key,f);return f;
 }
 const groups={ordinary:{},clay:{},glass:{},relief:{},crest:{}}, colorCache=new Map(), P=(u,y,v)=>[u,y,v];
 for(const a of Object.values(groups)){a.pos=[];a.col=[];a.uv=[]}
 function tri(a,b,c,color,key='ordinary'){const d=groups[key];let cl=colorCache.get(color);if(!cl){cl=new T.Color(color);colorCache.set(color,cl)}
  const ab=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),ac=new T.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]),n=ab.cross(ac),top=Math.abs(n.y)>Math.max(Math.abs(n.x),Math.abs(n.z)),east=Math.abs(n.x)>Math.abs(n.z);
  for(const v of [a,b,c]){const xz=clip(v[0],v[2]);d.pos.push(xz[0],v[1],xz[1]);d.col.push(cl.r,cl.g,cl.b);d.uv.push((east?xz[1]:xz[0])*.37,(top?xz[1]:v[1])*.48)}
 }
 function q(a,b,c,d,k,key){tri(a,b,c,k,key);tri(a,c,d,k,key)}
 function box(x,y,z,w,H,D,k,key='ordinary'){
  let X=x+w/2,L=x-w/2,U=y+H/2,B=y-H/2,Z=z+D/2,F=z-D/2;
  q(P(L,B,F),P(L,U,F),P(X,U,F),P(X,B,F),k,key);q(P(X,B,Z),P(X,U,Z),P(L,U,Z),P(L,B,Z),k,key);
  q(P(L,B,Z),P(L,U,Z),P(L,U,F),P(L,B,F),k,key);q(P(X,B,F),P(X,U,F),P(X,U,Z),P(X,B,Z),k,key);
  q(P(L,U,F),P(L,U,Z),P(X,U,Z),P(X,U,F),k,key);q(P(L,B,Z),P(L,B,F),P(X,B,F),P(X,B,Z),k,key);
 }
 function stick(a,b,w,k,depth=w){let A=new T.Vector3(...a),B=new T.Vector3(...b),u=B.clone().sub(A).normalize(),v=new T.Vector3(0,1,0);if(Math.abs(u.dot(v))>.94)v.set(1,0,0);
  let e=new T.Vector3().crossVectors(u,v).normalize().multiplyScalar(w/2),f=new T.Vector3().crossVectors(u,e).normalize().multiplyScalar(depth/2);
  const c=(p,s,t)=>p.clone().addScaledVector(e,s).addScaledVector(f,t).toArray(),cr=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let i=0;i<4;i++){const [s,t]=cr[i],[v,j]=cr[(i+1)%4];q(c(A,s,t),c(A,v,j),c(B,v,j),c(B,s,t),k)}
 }
 const clay=['#d75b36','#cc5433','#da5939','#db5e38','#e3683d','#d25935'],shade='#773327',ch='#a24b35',steel='#d6dce0',bright='#e3e7e9',floor='#c8c9c6',glass='#637f89',frame='#52666d';
 const umin=-40,skin=gymSkin45(h),{N,pitch,f,cap}=skin;
 const eave=(u)=>17.45+.78*(1-(u/45)**2),crown=(u)=>17.71+3.9*(1-(u/45)**2);
 function ground(bays){for(const [A,B] of bays){
   q(P(A[0],.1,A[1]),P(B[0],.1,B[1]),P(B[0],cap(B),B[1]),P(A[0],cap(A),A[1]),glass,'glass');
   stick(P(A[0],.09,A[1]),P(A[0],cap(A)+.03,A[1]),.09,frame);stick(P(A[0],.12,A[1]),P(B[0],.12,B[1]),.17,'#727a77');stick(P(A[0],2.82,A[1]),P(B[0],2.82,B[1]),.080,frame)
 }}
 // Full bays have a deep folded terracotta blade, a darker narrow return and a reveal.
 for(let s of [-1,1])for(let i=0;i<N;i++){let u=umin+i*pitch,v=u+pitch,z=(x,off)=>f(s,x)+s*off;
  const A=u+.045,B=v-.055,za=z(A,-.02),zb=z(B,1.42),backA=z(A,-.67),backB=z(B,-.67),ya=eave(A),yb=eave(B);
  let bottom=s<0&&Math.abs((u+v)*.5)<14.7?8.12:3.61+(i%4===0?.09:0);
  q(P(A,bottom,za),P(B,bottom,zb),P(B,yb,zb),P(A,ya,za),clay[(i+2)%clay.length],'clay');
  q(P(B,bottom,zb),P(B,bottom,backB),P(B,yb,backB),P(B,yb,zb),shade,'clay');
  q(P(A,ya,za),P(B,yb,zb),P(B,yb,backB),P(A,ya,backA),ch,'clay');
  q(P(A,bottom,za),P(A,bottom,backA),P(B,bottom,backB),P(B,bottom,zb),'#873f31');
  q(P(u,bottom-.01,z(u,-.75)),P(v,bottom-.01,z(v,-.75)),P(v,eave(v),z(v,-.75)),P(u,eave(u),z(u,-.75)),shade,'clay');
  // 053, 056 and 060: vertical terracotta folds and thin reveals. Keep
  // the glass endpoints and the indexed wall itself as the backing panel.
  // A short facet turns at the outer edge of every long face.
  const joint=B-1.22,ratio=(joint-A)/(B-A),peak=za+(zb-za)*ratio+s*.423;
  const face=(x,d,h,X,D,H,col)=>{
   q(P(x,bottom,d),P(X,bottom,D),P(X,H,D),P(x,h,d),col,'relief')
  };
  const midH=ya+(yb-ya)*ratio;
  face(A,za+s*.012,ya,joint,peak,midH,clay[(i+2)%clay.length]);
  face(joint,peak,midH,B,zb+s*.012,yb,i%2?'#c15530':'#c95e33');
  for(const [level,y,Y] of [[bottom,bottom,bottom],[midH,ya,yb]]){
   tri(P(A,y,za),P(joint,level,peak),P(B,Y,zb),ch,'relief')
  }
  // Narrow darker return and metal joint stay within the wall zone.
  box(B+.028,(yb+bottom)/2,zb-s*.205,.052,yb-bottom,.393,'#743729','relief');
  box(B+.061,(yb+bottom)/2,zb-s*.51,.062,yb-bottom,.081,'#747777','relief');
  ground(skin.bay(s,i));
 }
 // Ends of the hall are cut back into flat facades. Tall inset glazing screened with fins.
 for(let s of [-1,1]){const {U,u:a,v0,v1,front:fore,back,center}=skin.ends(s),za=f(-1,a),zb=f(1,a);
  for(const [v,V,t] of [[za,v0,-1],[zb,v1,1]]){q(P(a,3.65,v),P(U,3.65,V),P(U,17.52,V),P(a,eave(a),v),clay[0],'clay');ground(t<0?fore:back);}
  let panel=(z1,z2,lo,hi,X,c,key)=>q(P(X,lo,z1),P(X,lo,z2),P(X,hi,z2),P(X,hi,z1),c,key);
  panel(v0,v0+2.34,3.8,17.5,U,clay[3],'clay');panel(v1-2.34,v1,3.8,17.5,U,clay[3],'clay');
  panel(v0+2.34,v1-2.34,3.7,4.9,U,clay[1],'clay');panel(v0+2.34,v1-2.34,15,17.5,U,clay[0],'clay');panel(v0+2.34,v1-2.34,4.90,15.0,U-s*.57,glass,'glass');
  for(let j=0;j<=13;j++){let v=v0+2.44+(v1-v0-4.88)*j/13;box(U-s*.04,9.94,v,1.02,10.06,.30,'#d5d0c5')}
  ground(center);box(U+s*.13,3.75,.7,.64,.36,v1-v0,'#a9694e');
 }
 // The crown runs along the long axis. Two real edge trusses flank the white ribbed roof.
 for(let s of [-1,1]){const {u,start:f0,end:b0,len,posts,lights}=skin.outer(s);
  box(s*46.2,6.28,(f0+b0)/2,5.05,.88,b0-f0+1,'#c56845','clay');
  for(const x of posts){box(u,3.19,x,.39,6.12,.53,'#be613e','clay');}
  for(const z of lights){box(u,3,z,.12,5.72,len,'#789395','glass');box(u+s*.11,3,z-(b0-f0)/16,.11,5.8,.09,'#6a7778');box(u+s*.12,2.7,z,.14,.10,(b0-f0)/8,'#879494');box(u+s*.12,4.7,z,.14,.10,(b0-f0)/8,'#98a4a5')}
 }
 const lo=-44.8,hi=44.8,K=24,gz=(s,u)=>s*(s<0?21.8:25.0)*(1-.24*(u/45)**2);
 const rz=(u,v)=>crown(u)-.74-2.13*(v/23)**2;for(let j=0;j<K;j++){let u=lo+(hi-lo)*j/K,w=lo+(hi-lo)*(j+1)/K;
  let vs=[-1,-.5,0,.5,1];for(let k=0;k<vs.length-1;k++){const zz=(t,i)=>i<0?-i*gz(-1,t):i*gz(1,t);const A=zz(u,vs[k]),B=zz(w,vs[k]),C=zz(w,vs[k+1]),D=zz(u,vs[k+1]);q(P(u,rz(u,A),A),P(w,rz(w,B),B),P(w,rz(w,C),C),P(u,rz(u,D),D),j%2?'#e5e8e4':'#e2e5e1')}
  const vv=gz(-1,u),VV=gz(1,u);stick(P(u,rz(u,vv)+.018,vv),P(u,rz(u,0)+.018,0),.065,'#c8d1ce');stick(P(u,rz(u,0)+.018,0),P(u,rz(u,VV)+.018,VV),.065,'#c8d1ce');
  for(const s of [-1,1]){const za=gz(s,u),zb=gz(s,w),a=eave(u)-.15,b=eave(w)-.15,ya=crown(u),yb=crown(w);
   stick(P(u,a,za),P(w,b,zb),.32,steel);stick(P(u,ya,za),P(w,yb,zb),.41,bright);
   stick(P(u,a,za),P(u,ya,za),.17,steel);
   if(j%2===0)stick(P(u,a,za),P(w,yb,zb),.17,bright);else stick(P(u,ya,za),P(w,b,zb),.17,bright);
  }
 }
 // Two raised, light grey clerestories. Source DJI 0270 at 8.009, 12.496 and 16.499 s.
 // DJI 0270, esp. 8.009 s. The equipment sits low on the crown.
 // Keep the existing foot submerged at the curved edges and the indexed
 // geometry in its original order. Two shallow slopes meet at a pale seam.
 for(const u of [-8.61,8.61]){
  const y=rz(u,0);
  box(u,y-.078,.26,8.09,2.086,26.82,'#43505a');
  box(u,y+1.034,.26,8.42,.138,27.26,'#a1adb4');
  for(const side of [-1,1]){
   const v=.26+side*13.63;
   const a=x=>P(x,y+1.478,.26),b=x=>P(x,y+1.105,v);
   q(a(u-4.21),b(u-4.21),b(u+4.21),a(u+4.21),'#c1cad0','crest');
   for(const x of [u-4.21,u+4.21]){
    tri(P(x,y+1.1,.26),a(x),b(x),'#85939d','crest')
   }
   box(u,y+1.095,v,8.47,.102,.083,'#9ca8af','crest')
  }
  box(u,y+1.481,.26,8.47,.073,.268,'#e6eaec','crest')
 }
 // Northeast face: the monumental split stairs, silver perforated cladding and cantilever canopy
 // are in photo 005. Six push-door pairs serve this landing, apart from the side door.
 // Segmented silver handrails. Separate group protects indexed V9 window geometry.
 const rail=new T.InstancedMesh(new T.CylinderGeometry(.035,.035,1,8),new T.MeshStandardMaterial({color:0x60696a,metalness:.4,roughness:.36}),24);
 rail.name='W01 / stair rail studies';shape.add(rail);
 const front=-26.30;
 gymEntrance45(box,front,glass,steel);
 box(0,1.80,front-.825,26.72,3.70,2.37,floor);box(0,7.53,front-3.593,26.8,.19,.064,'#748d96');
 for(let i=-6;i<=6;i++){box(i*2.11,7.38,front-1.68,.11,.20,3.84,'#52636b');if(i%3===0)stick(P(i*2.11,9.2,front+.10),P(i*2.11,7.62,front-3.54),.085,'#6d7880')}
 // Exterior stairs extend beyond the artificial building ring.
 const stairVertexStart45=groups.ordinary.pos.length/3;
 external=true;
 buildStairs45(T,shape,rail,box,stick);
 // Pale lettering is recreated as text, not extracted/photo-mapped. All roof and walls are independent meshes.
 if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=1024;c.height=128;const ctx=c.getContext('2d');ctx.font='bold 87px "Microsoft YaHei", sans-serif';ctx.fillStyle='#faf8ed';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('体　　　育　　　馆',512,64);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const sign=new T.Mesh(new T.PlaneGeometry(11.2,1.42),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}));sign.position.set(0,12.80,front-.566);sign.rotation.y=Math.PI;sign.userData.localSign='text-overlay';
  const plate=new T.Mesh(new T.BoxGeometry(9.12,.081,.082),new T.MeshStandardMaterial({color:0x9a5b43,roughness:.66}));
  plate.position.set(0,13.712,front-.369);plate.userData.localSign='louver-header';plate.name='W01 / 题字格栅压顶';
  shape.add(plate,sign)}
 function tile(){if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=256;c.height=128;const k=c.getContext('2d');k.fillStyle='#f7f7f7';k.fillRect(0,0,256,128);k.fillStyle='#9f9592';for(let row=0;row<8;row++){k.fillRect(0,row*16,256,.9);for(let col=-1;col<5;col++){k.fillRect(col*64+(row%2)*32,row*16,1,16)}}const x=new T.CanvasTexture(c);x.wrapS=x.wrapT=T.RepeatWrapping;x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;return x}
 for(let [kind,d] of Object.entries(groups)){let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(d.pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(d.col,3));geo.setAttribute('uv',new T.Float32BufferAttribute(d.uv,2));geo.computeVertexNormals();geo.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:kind==='glass'?.38:.83,metalness:kind==='glass'?.23:.045,map:kind==='clay'||kind==='relief'?tile():null});const m=new T.Mesh(geo,mat);m.name='W01-'+kind;if(kind==='crest'||kind==='relief')m.userData.artReturn=true;if(kind==='ordinary')m.userData.stairVertexStart45=stairVertexStart45;m.castShadow=true;m.receiveShadow=true;shape.add(m)}
 root.userData.architecture={id:'W01',kind:'independent-public-exterior',estimatedHeightM:21.61,references:3,measured:false};return root;
}
