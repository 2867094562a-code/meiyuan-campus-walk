// RC2 PUBLIC EXTERIOR STUDIES. No colliders, room interiors or measured elevations.
// Two separately authored assemblies; source photographs are used only in the reference viewer.
export function build(T,h){
 const g=new T.Group();g.name='v7b/'+h.id;g.position.set(h.c[0],0,h.c[1]);
 const ring=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]),data=new Map(),colors=new Map();
 const pdoor=[h.door.p[0]-h.c[0],h.door.p[1]-h.c[1]],axis=h.door.n;
 function inside(x,z){let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
 const clCache=new Map();
 function clip(p){const [x,y,z]=p;const key=x.toFixed(5)+','+z.toFixed(5);let q=clCache.get(key);
  if(!q){if(inside(x,z))q=[x,z];else{let lo=0,hi=1;for(let j=0;j<24;j++){let t=(lo+hi)/2;if(inside(x*t,z*t))lo=t;else hi=t}q=[x*lo*.99995,z*lo*.99995]}clCache.set(key,q)}
  return[q[0],y,q[1]]}
 const gap=(p)=>{const dx=p[0]-pdoor[0],dz=p[2]-pdoor[1];return [dx*-axis[1]+dz*axis[0],dx*axis[0]+dz*axis[1]]};
 function tri(a,b,c,k,type='opaque'){
  a=clip(a);b=clip(b);c=clip(c);
  if(Math.min(a[1],b[1],c[1])<2.72){const ds=[gap(a),gap(b),gap(c)];if(Math.min(...ds.map(x=>x[0]))<h.door.w/2+.12&&Math.max(...ds.map(x=>x[0]))>-h.door.w/2-.12&&Math.min(...ds.map(x=>x[1]))<.98&&Math.max(...ds.map(x=>x[1]))>-.98)return}
  const A=new T.Vector3(...a),B=new T.Vector3(...b).sub(A),C=new T.Vector3(...c).sub(A);if(B.cross(C).lengthSq()<.000000001)return;
  let arr=data.get(type);if(!arr){arr={pos:[],col:[]};data.set(type,arr)}let color=colors.get(k);if(!color){color=new T.Color(k);colors.set(k,color)}
  arr.pos.push(...a,...b,...c);for(let n=0;n<3;n++)arr.col.push(color.r,color.g,color.b)}
 const q=(a,b,c,d,k,m)=>{tri(a,b,c,k,m);tri(a,c,d,k,m)};
 function beam(a,b,w,dep,k,m){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);if(v.lengthSq()<1e-6)return;v.normalize();let side=v.clone().cross(Math.abs(v.y)<.88?new T.Vector3(0,1,0):new T.Vector3(1,0,0)).normalize().multiplyScalar(w/2);let up=v.clone().cross(side).normalize().multiplyScalar(dep/2);
 const pts=(C)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([s,t])=>C.clone().addScaledVector(side,s).addScaledVector(up,t).toArray());const lo=pts(A),hi=pts(B);for(let i=0;i<4;i++)q(lo[i],hi[i],hi[(i+1)%4],lo[(i+1)%4],k,m)}
 if(h.id==='C01'){
  const a=.32,u=[Math.cos(a),Math.sin(a)],v=[-Math.sin(a),Math.cos(a)],P=(x,y,z)=>[x*u[0]+z*v[0],y,x*u[1]+z*v[1]];
  const met=0xb6bdc0,white=0xdce0df,edge=0x69767b,dark=0x586b72,stone=0xb7b4aa,con=0xc9c5ba;
  const panes=[0x536b73,0x74909a,0x63858d,0x637e82,0x839699,0x677f85],ochre=0x99835d;
  // Four visible plate lines: a set-back public plinth and a widening drum above.
  const N=78,cx=-17.5,cz=3.4;const A=(n,y,r)=>P(cx+Math.cos(n/N*Math.PI*2)*r,y,cz+Math.sin(n/N*Math.PI*2)*r*.822);
  function band(lo,hi,r0,r1,k,m){for(let i=0;i<N;i++)q(A(i,lo,r0),A(i+1,lo,r0),A(i+1,hi,r1),A(i,hi,r1),k,m)}
  function lid(y,r,rad,k){for(let i=0;i<N;i++)q(A(i,y,rad),A(i+1,y,rad),A(i+1,y,r),A(i,y,r),k)}
  for(let floor=0;floor<4;floor++){const y0=floor*4.18+.09,y1=(floor+1)*4.18,r0=[17.05,20.15,21.65,23.18][floor],r1=r0+.82;
   for(let i=0;i<N;i++){let col=(i%17===4&&floor>0)?ochre:panes[(i+floor*2)%panes.length];q(A(i,y0,r0),A(i+1,y0,r0),A(i+1,y1,r1),A(i,y1,r1),col,'glass');
    beam(A(i,y0,r0+.04),A(i,y1,r1+.04),.105,.095,dark);const x=.64;beam(A(i,y0+(y1-y0)*x,r0+(r1-r0)*x+.045),A(i+1,y0+(y1-y0)*x,r0+(r1-r0)*x+.045),.09,.095,edge);
    if(floor===0&&i%5===0)beam(A(i,.09,r0+.26),A(i,y1-.12,r1+.1),.38,.34,stone);
   }
   const lip=r1+(floor===3?.65:1.03);lid(y1-.31,lip,r1-.08,edge);band(y1-.32,y1+.05,lip,lip+.02,met);
   for(let j=0;j<3;j++){const yy=y1-.35-j*.145;band(yy-.07,yy,lip-.10-j*.09,lip+.08-j*.09, j===0?white:met);lid(yy,lip+.07-j*.09,r1+.05,met)}
   lid(y1+.056,lip,r1-.11,white)
  }
  const roofY=16.81,roofR=24.55;lid(roofY,roofR,9.05,0xaa8880);
  for(let i=0;i<N;i++){tri(A(i,roofY+.13,9.15),A(i+1,roofY+.13,9.15),P(cx,roofY+.44,cz),0x879c9e,'glass');
   if(i%4===0)beam(A(i,roofY+.1,9.28),P(cx,roofY+.5,cz),.12,.1,edge);
   if(i%3===0)beam(A(i,16.81,roofR-.18),A(i,17.62,roofR-.18),.08,.07,edge);
   beam(A(i,17.62,roofR-.18),A(i+1,17.62,roofR-.18),.085,.085,met)}
  // Connected east wing: curved tip, slate plinth, two tall screened glass storeys.
  // Perimeter sampling follows two differently curved long sides; does not copy the oval roof.
  let wing=[];for(let i=0;i<=14;i++){const t=i/14;wing.push([-5+t*40,11.8+7.0*t+1.4*Math.sin(Math.PI*t)])}
  for(let n=1;n<=18;n++){let a=n*Math.PI/18;wing.push([35+7.15*Math.sin(a),3.5+15.3*Math.cos(a)])}
  for(let i=13;i>=0;i--){let t=i/14;wing.push([-5+t*40,-11.8-.9*Math.sin(Math.PI*t)])}
  const M=wing.length, center=[16,3], WP=(i,y,off=0)=>{const f=wing[(i+M)%M],dx=f[0]-center[0],dz=f[1]-center[1],d=Math.hypot(dx,dz)||1;return P(f[0]+off*dx/d,y,f[1]+off*dz/d)};
  function WB(lo,hi,off0,off1,k){for(let i=0;i<M;i++)q(WP(i,lo,off0),WP(i+1,lo,off0),WP(i+1,hi,off1),WP(i,hi,off1),k)}
  WB(.07,3.15,-.02,0,stone);for(let i=0;i<M;i++){beam(WP(i,.12,.015),WP(i,3.1,.015),.055,.04,edge);for(let y of [1.12,2.13])beam(WP(i,y,.025),WP(i+1,y,.025),.035,.035,0x9e9f96)}
  for(let y of [3.15,8.42])for(let i=0;i<M;i++){const k=(i+M)%M,j=(i+1)%M,baseY=y+.15,topY=y+5.05;
   q(WP(i,baseY,-.19),WP(j,baseY,-.19),WP(j,topY,-.19),WP(i,topY,-.19),panes[(i+1)%panes.length],'glass');
   beam(WP(i,baseY,-.12),WP(i,topY,-.12),.11,.10,dark);
   beam(WP(i,y+3.35,-.10),WP(j,y+3.35,-.10),.12,.10,edge);
   if(i>1&&i<31){const V1=wing[i],V2=wing[j],len=Math.hypot(V1[0]-V2[0],V1[1]-V2[1]),n=Math.max(1,Math.round(len/(i>13?.52:.83)));
    for(let k=0;k<n;k++){const t=k/n,at=(yy,off)=>WP(i,yy,off).map((x,n)=>x*(1-t)+WP(j,yy,off)[n]*t);beam(at(baseY,.05),at(topY,.05),.115,.32,met)}}
  }
  for(const yy of [3.12,8.41,13.68]){WB(yy,yy+.29,.18,.20,white);WB(yy-.13,yy-.01,.11,.12,edge)}
  for(let i=0;i<M;i++){tri(WP(i,13.98,0),WP(i+1,13.98,0),P(...[center[0],13.98,center[1]]),0xae9b90);
   beam(WP(i,14.05,.01),WP(i+1,14.05,.01),.15,.11,met)}
  // Public-facing lateral flight, as visible on the right in photo 011; not a collider.
  for(let i=0;i<12;i++){const x=15.8+i*1.65,y=(i+1)*.233;const x1=x+1.65,z0=17.5,z1=24.4;
   q(P(x,y,z0),P(x1,y,z0),P(x1,y,z1),P(x,y,z1),con);q(P(x,(i)*.233,z1),P(x,y,z1),P(x,y,z0),P(x,i*.233,z0),stone);q(P(x,0,z1),P(x1,0,z1),P(x1,y,z1),P(x,y,z1),stone)}
 }else if(h.id==='W02'){
  // u is length (south), t runs from back margin toward track-facing margin (+world X).
  const xs=u=>{let inter=[];for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length];if((a[1]<=u&&b[1]>u)||(b[1]<=u&&a[1]>u))inter.push(a[0]+(u-a[1])*(b[0]-a[0])/(b[1]-a[1]))}return [Math.min(...inter)+.08,Math.max(...inter)-.08]};
  const P=(u,y,t)=>{const [a,b]=xs(u);return [a+(b-a)*t,y,u]};const A=-69.8,B=78.0,L=B-A;
  const yroof=(u,t)=>{const x=(u-A)/L;return 12.75+6.15*Math.exp(-Math.pow((x-.505)/.184,2))+2.0*Math.pow(Math.abs(x-.505)*2,3)+3.9*t+.48*Math.sin(Math.PI*t)};
  const st=0xb9c0bf,metal=0xa7b0b5,dark=0x626e75,deep=0x556067,grey=0xc4c7c7,blue=0x346cac,blue2=0x487fb8,gold=0xe5b544,gold2=0xf2c85f;
  const N=56, nt=7, top=(u,t,off=0)=>P(u,yroof(u,t)+off,t), ub=i=>A+L*i/N;
  for(let i=0;i<N;i++)for(let z=0;z<nt;z++){const t=.075+.83*z/nt,tt=.075+.83*(z+1)/nt,uu=ub(i),vv=ub(i+1);
    q(top(uu,t),top(vv,t),top(vv,tt),top(uu,tt),i%2===0?0xdfe7e7:0xe9eeed,'roof');
    if(z===0||z===nt-1)beam(top(uu,z===0?t:tt),top(vv,z===0?t:tt),.23,.29,dark);
    if(i%2===0)beam(top(uu,t,-.15),top(uu,tt,-.15),.18,.26,metal);
    if(i%2===0&&z%2===0)beam(top(uu,t,-.2),top(vv,t,-.2),.12,.13,st);
   }
  for(let i=0;i<=N;i+=4){const u=ub(i),v=ub(Math.min(i+2,N));beam(P(u,.1,.13),top(u,.13,-.27),.39,.39,metal);beam(P(u,yroof(u,.16)*.74,.13),top(u,.52,-.22),.29,.23,st);
   if(i>0)beam(P(u,yroof(u,.16)*.78,.13),top(u,.081,-.2),.23,.22,metal);
  }
  const bands=13, start=-66.4,end=72.9,under=0xa4acaa;
  for(let i=0;i<bands;i++){const front=.932-i*.0555,back=front-.0555,y=.46+i*.475;const n=80;
   for(let j=0;j<n;j++){const lo=start+(end-start)*j/n,hi=start+(end-start)*(j+1)/n,mid=(lo+hi)*.5;
    if(Math.abs(mid-3.9)<5.6 && i<6)continue;
    q(P(lo,y,front),P(hi,y,front),P(hi,y,back),P(lo,y,back),grey);
    q(P(lo,Math.max(.035,y-.475),front),P(hi,Math.max(.035,y-.475),front),P(hi,y,front),P(lo,y,front),under);
    if(j%11===0 || Math.abs(mid-3.9)<5.2)continue;
    for(let k=0;k<2;k++){const s0=lo+.10+(hi-lo)*.5*k,s1=s0+.69;if(s1>hi-.04)continue;const col=i<6?(k?gold:gold2):(k?blue:blue2),t=front-.026;
     q(P(s0,y+.35,t+.013),P(s1,y+.35,t+.013),P(s1,y+.35,t-.011),P(s0,y+.35,t-.011),col);
     q(P(s0,y+.34,t-.010),P(s1,y+.34,t-.010),P(s1,y+.71,t-.017),P(s0,y+.71,t-.017),col)}
   }
   for(let t of [0,1]){const u=(t?end:start);q(P(u,.02,front),P(u,.02,back),P(u,y,back),P(u,y,front),under)}
  }
  // Central shaded apron under the tier, not an access-control apparatus.
  for(const u of [-2,9.8]){beam(P(u,.16,.61),P(u,4.4,.61),.42,.42,deep)}
  q(P(-2,4.22,.44),P(9.8,4.22,.44),P(9.8,4.22,.68),P(-2,4.22,.68),under);
  for(let i=0;i<24;i++){const aa=start+(end-start)*i/24,bb=start+(end-start)*(i+1)/24;beam(P(aa,7.33,.177),P(bb,7.33,.177),.1,.1,metal);beam(P(aa,6.19,.177),P(aa,7.34,.177),.075,.075,metal)}
 }else throw Error('Not a landmarks ID: '+h.id);
 for(const [type,b] of data){const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));geom.setAttribute('color',new T.Float32BufferAttribute(b.col,3));geom.computeVertexNormals();geom.computeBoundingSphere();
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:type==='glass'?.23:type==='roof'?.06:.08,roughness:type==='glass'?.29:type==='roof'?.56:.71,...(type==='roof'?{transparent:true,opacity:.49,depthWrite:false}:{})});
  const m=new T.Mesh(geom,material);m.name=h.id+'/'+type;m.castShadow=type!=='roof';m.receiveShadow=true;g.add(m)}
 g.userData={id:h.id,kind:'architecture-exterior',noCollision:true,evidence:'photo-guided/estimated, not surveyed'};return g
}
