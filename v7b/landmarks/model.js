import {passage45} from '../../standPass45.mjs';
import {buildGuiyuan45} from '../../guiyuan45.mjs';
// Registered C01 and W02 exteriors. Walkable surfaces are in physics.mjs.
// Two separately authored assemblies; source photographs are used only in the reference viewer.
export function build(T,h){
 if(h.id==='C01')return buildGuiyuan45(T,h);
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
 if(h.id==='W02'){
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
  for(let i=0;i<=N;i+=4){const u=ub(i),v=ub(Math.min(i+2,N));beam(P(u,i===28?passage45.head:0,.13),top(u,.13,-.27),.39,.39,metal);beam(P(u,yroof(u,.16)*.74,.13),top(u,.52,-.22),.29,.23,st);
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
  const {left,right,y,t,back,front}=passage45;
  for(const u of [left,right])beam(P(u,-.07,t),P(u,y,t),.42,.42,deep);
  q(P(left,y,back),P(right,y,back),P(right,y,front),P(left,y,front),under);
  for(let i=0;i<24;i++){const aa=start+(end-start)*i/24,bb=start+(end-start)*(i+1)/24;beam(P(aa,7.33,.177),P(bb,7.33,.177),.1,.1,metal);beam(P(aa,6.19,.177),P(aa,7.34,.177),.075,.075,metal)}
 }else throw Error('Not a landmarks ID: '+h.id);
 for(const [type,b] of data){const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));geom.setAttribute('color',new T.Float32BufferAttribute(b.col,3));geom.computeVertexNormals();geom.computeBoundingSphere();
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:type==='glass'?.23:type==='roof'?.06:.08,roughness:type==='glass'?.29:type==='roof'?.56:.71,...(type==='roof'?{transparent:true,opacity:.49,depthWrite:false}:{})});
  const m=new T.Mesh(geom,material);m.name=h.id+'/'+type;
  if(type==='roof'&&h.id==='W02'){
   // 操场_001 / 003. Separate the translucent back from opaque trim
   // when the near-field shell is activated. Retain all original vertices.
   m.userData.v9Glazing={role:'roof',kind:'translucent'};
   const n=geom.attributes.position.count;
   if(n!==56*7*6)throw Error('看台罩棚分格已变化');
   const uv=new Float32Array(n*2);
   for(let i=0;i<n;i+=6)uv.set([0,0,1,0,1,1,0,0,1,1,0,1],2*i);
   geom.setAttribute('ribUV',new T.BufferAttribute(uv,2));
   material.opacity=.68;material.forceSinglePass=true;
   material.onBeforeCompile=sh=>{
    sh.vertexShader='attribute vec2 ribUV;varying vec2 coveredUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoveredUV=ribUV;');
    sh.fragmentShader='varying vec2 coveredUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec2 t=coveredUV*vec2(9.,3.);
     vec2 edge=abs(fract(t+.5)-.5);
     vec2 aa=max(fwidth(t),vec2(.001));
     vec2 filter45=1.-smoothstep(vec2(.018,.013),vec2(.018,.013)+aa,edge);
     vec2 diffuse45=mix(filter45,vec2(.08),smoothstep(vec2(.17),vec2(.55),aa));
     float bars=max(diffuse45.x,diffuse45.y);
     // Keep a pale opal infill between the opaque steel sections,
     // including when the rib pitch is below the pixel footprint.
     diffuseColor.a=mix(.68,.94,bars);
     diffuseColor.rgb*=mix(vec3(1.),vec3(.67,.74,.81),bars);
     totalEmissiveRadiance+=vec3(.093,.105,.116)*(1.-bars*.44);
    `)
   }
  }
  m.castShadow=type!=='roof';m.receiveShadow=true;g.add(m)}
 g.userData={id:h.id,kind:'architecture-exterior',noCollision:true,evidence:'photo-guided/estimated, not surveyed'};return g
}
