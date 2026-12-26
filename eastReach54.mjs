// N05 east stream and circular crossing. Local aerials 279, 323 and 340.
// Stone profiles, heights, plant positions and hidden spans are game fits.
import {pool25} from './pool25.mjs';
import {lakeGeo} from './modules/atmosphere/geo.js';
const X=291.1574,Z=-78.494,R=15.092;
const arc=(a,b,r,n=Math.round(Math.abs(a-b)/4.5))=>Array.from({length:n+1},(_,i)=>{
 const t=(a+(b-a)*i/n)*Math.PI/180;return [X+Math.cos(t)*r,Z+Math.sin(t)*r]
});
const north=arc(-103.5,-58.5,R+.032),south=arc(130.5,81,R+.032);
const mix=(a,b,t)=>a+(b-a)*t,at=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const mouth=[at([259,-31.4],[266,-29.7],5/11),[266,-29.7],at([266,-29.7],[272.2,-24.8],3/12)];
export const eastRows54=[
 [285.22,-197.53,295.92,-197.15],
 [282.75,-191.79,292.78,-189.08],
 [278.15,-177.28,287.42,-174.68],
 [278.35,-164.2,287.20,-165.16],
 [278.96,-155.94,290.63,-156.24],
 [280.21,-148.41,290.42,-149.52],
 [282.61,-134,292.52,-135],
 [285,-118,293.6,-119],
 [286.56,-109.35,295.34,-110.68],
 [287.56,-101.22,298.22,-100],
 [...north[0],...north.at(-1)],
 [...south[0],...south.at(-1)],
 [280.75,-56,291.25,-54.55],
 [277,-45,285.5,-42.6],
 [272.4,-37.8,280.5,-34],
 [...mouth[0],...mouth[2]]
];
const W=eastRows54.map(p=>p.slice(0,2)),E=eastRows54.map(p=>p.slice(2));
const levels=[[0,3,5.27],[3,7,4.91],[7,9,4.47],[9,12,3.52],[12,13,3.02],[13,14,2.58],[14,15,2.03]];
const lines=[[[282.15,-191.32],[292.86,-188.48]],[[277.63,-177.83],[288.01,-174.98]],arc(-108,-54,14.97),arc(135,76.5,14.97)];
const rails=lines.flatMap(l=>l.slice(1).map((p,i)=>[l[i],p]));
const clips=[];
for(let i=0;i<W.length-1;i++){
 if(i===1||i===10)continue;
 const top=i===11?south:[W[i],E[i]],bot=i===9?north:i===14?mouth:[W[i+1],E[i+1]],n=Math.max(top.length,bot.length)-1;
 const p=(line,j)=>line.length===2?at(...line,j/n):line[j];
 for(let j=0;j<n;j++)clips.push([p(top,j),p(top,j+1),p(bot,j+1),p(bot,j)])
}
const cells=clips.map(p=>{
 const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);
 const edges=p.map(([x,z],i)=>{
  const [u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-z);
  return [(z-v)/l,(u-x)/l,x,z]
 });
 return {p,edges,x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z)}
});
const side=(f,x,z)=>f[0]*(x-f[2])+f[1]*(z-f[3]);
function close(x,z,[a,b],[c,d],r){
 const dx=c-a,dz=d-b,l=dx*dx+dz*dz;
 const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/l));
 return (x-a-dx*t)**2+(z-b-dz*t)**2<r*r
}
export function eastReserve54(x,z,r=0){
 if(x<262-r||x>300+r||z< -198-r||z> -28+r)return false;
 for(const b of cells){
  if(x<b.x0-r||x>b.x1+r||z<b.z0-r||z>b.z1+r)continue;
  if(b.edges.every(e=>side(e,x,z)>=-1e-6))return true;
  if(r>0&&b.p.some((a,i)=>close(x,z,a,b.p[(i+1)%4],r)))return true
 }
 return false
}

const moves=new Map([[411,[275.35,-172.78]],[446,[297.96,-192.04]],
 [1192,[289.31,-46.63]],[1208,[262.72,-36.51]],[1228,[277.9,-61.41]]]);
export function eastTree54(t,i){return moves.has(i)?[...moves.get(i),...t.slice(2)]:t}
const young=[[276.27,-167.11],[289.81,-166.78],[292.95,-158.47],[276.71,-151.39],
 [294.13,-144.29],[278.74,-142.03],[295.97,-137.51],[281.73,-128.52],
 [296.31,-128.13],[282.73,-117.66],[297.79,-115.68],[284.71,-107.92],
 [299.71,-104.67],[284.27,-99.59],[278.11,-54.63],[293.04,-50.13],
 [274.57,-45.79],[269.06,-40.81]];
export const eastTrees54=young.map(([x,z],i)=>[x,z,4.39+.58*Math.sin(i*2.24),1.13+.21*Math.cos(i*3.17),i%4===1?3:1,i*1.48,.95]);
const poles=young.flatMap(([x,z],i)=>[0,1,2].map(k=>{
 const a=i*.91+k*2*Math.PI/3;
 return [[x+.59*Math.cos(a),z+.59*Math.sin(a)],[x+.067*Math.cos(a),z+.067*Math.sin(a)]]
}));
export function eastBlocked54(x,z,y,r=.30){
 if(x<260||x>303||z< -200||z> -26)return false;
 if(eastReserve54(x,z,r+.04))return true;
 if(y<1.17)for(const [a,b] of rails)if(close(x,z,a,b,r+.096))return true;
 if(y<1.48)for(const [a,b] of poles)if(close(x,z,a,b,r+.035))return true;
 return false
}
// Convex subtraction on the pre-material terrain. Carry every attribute,
// including local grading, across the new edge. All untouched faces retain
// their exact original attribute values and order.
function minus(poly,edges){
 if(edges.some(e=>poly.every(p=>side(e,p[0],p[2])<=1e-8)))return [poly];
 const fragments=[];
 for(const e of edges){
  const out=[],keep=[];let a=poly.at(-1),d=side(e,a[0],a[2]);
  for(const b of poly){
   const t=side(e,b[0],b[2]);
   if(d*t<0){
    const p=a.map((v,i)=>mix(v,b[i],d/(d-t)));out.push(p);keep.push(p)
   }
   if(t>=0)keep.push(b);if(t<=0)out.push(b);a=b;d=t
  }
  if(out.length>=3)fragments.push(out);
  if(keep.length<3)break;
  poly=keep
 }
 return fragments
}

// Clip existing grass, the end of the old V22-NW shelf and only the surplus
// paving outside the circle. The road, road markings and crossing are retained.
const bankEdges=[W,E].flatMap(P=>P.slice(1).flatMap((p,i)=>i===1||i===10?[]:[[P[i],p]]));
function carve(T,G,layer,lips){
 const g=G.layers[layer].geometry;
 if(g.index)throw Error('eastReach54 requires the pre-material shell');
 const keys=Object.entries(g.attributes),p=g.attributes.position.array;
 const extras=[],runs=[],swatch=new T.Color();
 const col0=0xaa8278;
 let from=0,hit=0,area=0,oldRing=0;
 const byColor={};
 const size=([x,,z],[u,,v],[a,,b])=>Math.abs((u-x)*(b-z)-(a-x)*(v-z))*.5;
 const visible=(p,q,r)=>{
  const v=i=>Math.fround(q[i])-Math.fround(p[i]),w=i=>Math.fround(r[i])-Math.fround(p[i]);
  return Math.hypot(v(0)*w(1)-v(1)*w(0),v(1)*w(2)-v(2)*w(1),v(2)*w(0)-v(0)*w(2))>1e-8
 };
 function read(j){
  const a=[];for(const [,t] of keys)for(let k=0;k<t.itemSize;k++)a.push(t.array[j*t.itemSize+k]);return a
 }
 for(let j=0;j<p.length;j+=9){
  const u=Math.min(p[j],p[j+3],p[j+6]),v=Math.max(p[j],p[j+3],p[j+6]);
  if(u>307||v<262)continue;
  const l=Math.min(p[j+2],p[j+5],p[j+8]),m=Math.max(p[j+2],p[j+5],p[j+8]);
  if(m< -198||l> -28)continue;
  const i=j/3,col=swatch.fromBufferAttribute(g.attributes.color,i).getHex(),old=layer&&col===col0&&u>279&&v<303&&l> -90&&m< -67;
  if(!old&&!(layer?[0xaca99e]:[0xc9d4bf,0xe3d4b4,0x928d80,0xb5bfba]).includes(col))continue;
  const src=[read(i),read(i+1),read(i+2)];
  let q=old?[]:[src];
  for(const b of cells)if(b.x1>u&&b.x0<v&&b.z1>l&&b.z0<m)q=q.flatMap(a=>minus(a,b.edges));
  if(q.length===1&&q[0]===src)continue;
  runs.push([from,i]);from=i+3;hit++;
  let removed=size(...src);
  // V22-NW's old landing and the tiny spur north of the circular plaza
  // stand 44 mm above the grass. Close only the freshly cut exposed edges.
  if(!layer&&(col===0xb5bfba||col===0xe3d4b4))for(const t of q){
   for(let j=0;j<t.length;j++){
    const a=t[j],b=t[(j+1)%t.length],A=a.slice(0,3),B=b.slice(0,3);
    if(Math.hypot(A[0]-B[0],A[2]-B[2])<.00004)continue;
    if(bankEdges.some(([p,q])=>close(A[0],A[2],p,q,1e-5)&&close(B[0],B[2],p,q,1e-5)))lips.push([A,B])
   }
  }
  for(const a of q)for(let k=2;k<a.length;k++){
   const b=a[0],c=a[k-1],d=a[k];if(!visible(b,c,d))continue;
   removed-=size(b,c,d);extras.push(b,c,d)
  }
  if(old)oldRing+=removed;else area+=removed;
  byColor[col.toString(16)]=(byColor[col.toString(16)]||0)+removed
 }
 if(!hit)return {hit,area};
 runs.push([from,p.length/3]);
 let rings=0;
 if(layer){
  // Drape two rings over the true TIN. Their shared texture coordinates
  // and PBR material are assigned later by the pavement pass.
  const tiles=G.facets25(X-15.2,Z-15.2,X+15.2,Z+15.2),color=new T.Color(col0);
  const make=([x,y,z])=>{
   const map={position:[x,y+.00185,z],color:[color.r,color.g,color.b],normal:[0,1,0],nominalY:[0]};
   return keys.flatMap(([k])=>map[k])
  };
  function trim(poly,a,b){
   const f=([x,,z])=>(b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]);
   const out=[];let x=poly.at(-1),dx=f(x);
   for(const y of poly){
    const dy=f(y);
    if(dx*dy<0)out.push(x.map((v,i)=>mix(v,y[i],dx/(dx-dy))));
    if(dy>=0)out.push(y);x=y;dx=dy
   }
   return out
  }
  for(const [inner,outer] of [[6.11,7.03],[13.09,15.059]]){
   const A=arc(0,360,inner,80),B=arc(0,360,outer,80);
   for(let j=0;j<80;j++){
    const ring=[A[j],B[j],B[j+1],A[j+1]];
    for(let tile of tiles){
     for(let n=0;n<4&&tile.length>=3;n++)tile=trim(tile,ring[n],ring[(n+1)%4]);
     for(let k=2;k<tile.length;k++){
      const a=tile[0],b=tile[k],c=tile[k-1];
      if(size(a,b,c)<1e-7||!visible(a,b,c))continue;
      rings+=size(a,b,c);extras.push(make(a),make(b),make(c))
     }
    }
   }
  }
 }
 let offset=0;
 for(const [key,attr]of keys){
  const size=attr.itemSize,b=new attr.array.constructor(size*(p.length/3-3*hit+extras.length));
  let k=0;for(const [a,c]of runs){b.set(attr.array.subarray(a*size,c*size),k);k+=(c-a)*size}
  for(const row of extras)for(let j=0;j<size;j++)b[k++]=row[offset+j];
  g.setAttribute(key,new T.BufferAttribute(b,size,attr.normalized));offset+=size
 }
 g.computeBoundingBox();g.computeBoundingSphere();return {hit,area,oldRing,rings,byColor}
}

// The mouth replaces exactly nine existing non-landing bank panels. Keep
// every remaining rock transform and tint, and join the original N13 pool.
function openPond(T,scene){
 const old=scene.userData.liyuanPond45,ring=old.outline;
 const water=scene.userData.axis25.parts.find(q=>q.mesh.name==='N13 / 东南水塘 pond');
 const wall=scene.getObjectByName('N13 / 块石驳岸').geometry;
 const rock=scene.getObjectByName('N13 / 水际散石');
 const count=i=>Math.ceil(len(ring[i],ring[i+1])/.68),start=count(0)+5,end=count(0)+count(1)+3;
 const pos=wall.attributes.position,first=48*start,stop=48*end;
 const check=(p,j)=>Math.hypot(pos.getX(j)-p[0],pos.getZ(j)-p[1])<.0001;
 if(!water||water.y!==2.03||count(1)!==11||count(2)!==12||!check(mouth[0],first)||!check(mouth[2],stop))throw Error('N13 outlet geometry changed');
 const ids=[];for(let i=0;i<pos.count;i++)if(i<first||i>=stop)ids.push(i);
 wall.setIndex(ids);
 for(const a of [rock.instanceMatrix,rock.instanceColor]){
  a.array.copyWithin(5*start*a.itemSize,5*end*a.itemSize);a.needsUpdate=true
 }
 rock.count-=5*(end-start);rock.computeBoundingSphere();old.stones=rock.count;
 const o=[ring[0],ring[1],mouth[0],W[14],E[14],mouth[2],...ring.slice(3)];
 const mesh=water.mesh;mesh.geometry.dispose();mesh.geometry=lakeGeo(T,{o});
 water.box.setFromObject(mesh).expandByScalar(.025);
 water.U.pCenter25.value.set((239.6+280.5)/2,(-37.8+.25)/2);
 water.U.pExtent25.value.set((280.5-239.6)/2,(.25+37.8)/2);
 return {o,level:water.y,panels:end-start}
}

// Generate one physical bank and one contact boundary for the same open reaches.
// The two faces of the bridge are independent of the retained street surface.
export function addEastReach54(T,scene,S){
 const G=S.grade22;
 if(!G?.layers?.[0])return;
 if(scene.userData.eastReach54)return scene.userData.eastReach54;
 const pond=openPond(T,scene),lips=[],cuts=[carve(T,G,0,lips),carve(T,G,1,lips)];
 const root=new T.Group();root.name='E / N05 圆广场与连塘渠';root.userData.absolute22=true;scene.add(root);
 let seed=552398;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const P=[],C=[],rgb=new T.Color(),boulders=[],posts=[],pipes=[],leaves=[],tint=[];
 const stone=[0xb9af98,0x9b8d79,0x807462,0x73695c,0xab9e83,0xbab09b,0x8d836e];
 const pt=([x,z],y)=>[x,y,z],ground=p=>G.at(...p)-.044;
 const tone=(hex,k)=>rgb.setHex(hex).multiplyScalar(k).getHex();
 const wall=(a,b,c,d,color)=>{
  rgb.setHex(color);for(const p of [a,b,c,a,c,d]){P.push(...p);C.push(rgb.r,rgb.g,rgb.b)}
 };
 for(const [a,b]of lips)wall(a,b,[b[0],b[1]-.14,b[2]],[a[0],a[1]-.14,a[2]],0x807e70);
 const tmp=new T.Object3D(),V=new T.Vector3(),up=new T.Vector3(0,1,0);
 function beam(rows,a,b,w,d,color){
  V.fromArray(b).sub(new T.Vector3(...a));
  tmp.position.fromArray(a).addScaledVector(V,.5);tmp.scale.set(w,V.length()+.003,d);
  tmp.quaternion.setFromUnitVectors(up,V.normalize());tmp.updateMatrix();
  rows.push([tmp.matrix.clone(),color])
 }
 function rock(p,r,lit){
  tmp.position.fromArray(p);tmp.rotation.set((rnd()-.5)*.61,rnd()*6.283,(rnd()-.5)*.72);
  tmp.scale.set(r*(.93+.46*rnd()),r*(.44+.34*rnd()),r*(.79+.42*rnd()));tmp.updateMatrix();
  boulders.push([tmp.matrix.clone(),tone(stone[Math.floor(rnd()*stone.length)],lit)])
 }
 function tuft(p,h,count){
  for(let j=0;j<count;j++){
   const angle=(rnd()+j)*2.4,dx=Math.cos(angle),dz=Math.sin(angle),w=.017+.021*rnd(),r=h*(.14+.39*rnd());
   const node=(f,k,y)=>[p[0]+r*dx*f+w*dz*k,p[1]+h*y,p[2]+r*dz*f-w*dx*k];
   const a=node(.17,-.4,-.1),b=node(.24,1,.39),c=node(.24,-1,.39),d=node(.72,0,.63+.52*rnd());
   rgb.setHex([0x7d873e,0x526635,0x77914e,0x647d39][j%4]).multiplyScalar(.82+.36*rnd());
   for(const q of [a,b,c,c,b,d]){leaves.push(...q);tint.push(rgb.r,rgb.g,rgb.b)}
  }
 }
 function batch(name,rows,geo,mat){
  const m=new T.InstancedMesh(geo,mat,rows.length);
  for(let i=0;i<rows.length;i++){m.setMatrixAt(i,rows[i][0]);m.setColorAt(i,rgb.setHex(rows[i][1]))}
  m.name='East54 / '+name;m.userData.absolute22=true;m.computeBoundingSphere();root.add(m)
 }
 function shell(name,pos,col){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));
  m.name='East54 / '+name;m.userData.absolute22=true;root.add(m)
 }
 // Each separated surface uses the same one-at-a-time mirror as N13.
 const parts=[];
 for(const [i,[a,b,y]] of levels.slice(0,-1).entries()){
  const o=[...W.slice(a,b+1),...E.slice(a,b+1).reverse()];
  const xs=o.map(p=>p[0]),zs=o.map(p=>p[1]);
  const u=Math.min(...xs),v=Math.max(...xs),l=Math.min(...zs),h=Math.max(...zs);
  pool25(T,scene,root,S,(u+v)*.5,(l+h)*.5,v-u+.48,h-l+.48);
  const q=scene.userData.axis25.parts.at(-1),mesh=q.mesh;
  mesh.geometry.dispose();mesh.geometry=lakeGeo(T,{o});
  mesh.rotation.set(0,0,0);mesh.position.set(0,y,0);
  mesh.name='East54 / '+'东渠 '+(i+1);
  q.y=y;q.box.setFromObject(mesh).expandByScalar(.02);
  mesh.material.fragmentShader=mesh.material.fragmentShader.replace('vec3(.046,.068,.036),vec3(.075,.085,.048)','vec3(.047,.123,.108),vec3(.109,.166,.114)');
  parts.push({o,y,triangles:mesh.geometry.index.count/3})
 }
 // Slopes run from the old grass edge to a continuous submerged toe.
 const bed=eastRows54.map((q,i)=>Math.min(...levels.filter(([a,b])=>i>=a&&i<=b).map(k=>k[2]))-.21);
 const foot=(a,b,y)=>at(a,b,Math.min(.20,(.39+.64*Math.max(0,ground(a)-y))/len(a,b)));
 const L=W.map((a,i)=>foot(a,E[i],bed[i])),R=E.map((a,i)=>foot(a,W[i],bed[i]));
 function slope(a,b,c,d,lo,hi,upstream){
  const n=Math.ceil(len(a,b)/.52);
  const q=(f,t)=>{
   const rim=at(a,b,f),toe=at(c,d,f);
   return pt(at(rim,toe,t),mix(ground(rim),mix(lo,hi,f),t))
  };
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n;
   for(const [s,t,k] of [[0,.25,0x83785e],[.25,.74,0x746650],[.74,1,0x564b3e]])
    wall(q(u,s),q(v,s),q(v,t),q(u,t),tone(k,.87+rnd()*.22));
   const a0=q(u,0),a1=q(v,0);
   wall(a0,a1,[a1[0],a1[1]-.12,a1[2]],[a0[0],a0[1]-.12,a0[2]],0x746a54);
   const t=.15+rnd()*.47,f=(j+.18+.63*rnd())/n,p=q(f,t),r=.22+.27*rnd();
   p[1]+=.02;rock(p,r,.69+.38*rnd());
   if(rnd()<.60)rock(q((j+.61)/n,.69),.17+.22*rnd(),.58+.29*rnd());
   if(!upstream&&rnd()<.27)tuft(q(f,.035),.28+.37*rnd(),7);
  }
 }
 for(let i=0;i<15;i++){
  if(i===1||i===10)continue;
  slope(W[i],W[i+1],L[i],L[i+1],bed[i],bed[i+1],i<2);
  slope(E[i],E[i+1],R[i],R[i+1],bed[i],bed[i+1],i<3)
 }
 // Cap both exposed end profiles at the pond mouth. The cut slopes
 // meet the older vertical bank here; the submerged apex follows its base.
 for(const [p,toe,a,b]of [[W[15],L[15],[259,-31.4],[266,-29.7]],[E[15],R[15],[266,-29.7],[272.2,-24.8]]]){
  const apex=pt(p,bed[15]),crest=G.at(...p)+.066;
  function closeProfile(v,w,col){
   rgb.setHex(col);
   for(const q of [v,w,apex]){P.push(...q);C.push(rgb.r,rgb.g,rgb.b)}
  }
  const end=t=>pt(at(p,toe,t),mix(ground(p),bed[15],t));
  for(const [s,t,col]of [[0,.25,0x83785e],[.25,.74,0x746650],[.74,1,0x564b3e]])closeProfile(end(s),end(t),col);
  const dx=(a[1]-b[1])/len(a,b),dz=(b[0]-a[0])/len(a,b);
  const course=(u,step=0)=>[p[0]+dx*(1.19*u+step),mix(crest,pond.level-.14,u),p[1]+dz*(1.19*u+step)];
  for(let i=0;i<3;i++){
   const lo=(i+1)/3;
   closeProfile(course(i/3),course(lo,-.074),[0x867d72,0x7b7565,0x89836d][i]);
   closeProfile(course(lo,-.074),course(lo),0x625d55)
  }
  closeProfile(course(0,-.22),course(0),0x877c6b)
 }
 const capW=at(L[0],L[1],.36),capE=at(R[0],R[1],.36);
 slope(W[0],E[0],capW,capE,bed[0],bed[0],true);
 for(const [p,foot,toe] of [[W[0],L[0],capW],[E[0],R[0],capE]]){
  rgb.setHex(0x6f654e);
  for(const v of [pt(p,ground(p)),pt(foot,bed[0]),pt(toe,bed[0])]){
   P.push(...v);C.push(rgb.r,rgb.g,rgb.b)
  }
 }
 // Broken granite and fieldstone rows over a closed, sloping transverse sill.
 for(let k=1;k<levels.length;k++){
  const [i,,low]=levels[k],high=levels[k-1][2],n=Math.ceil(len(W[i],E[i])/.39);
  const run=k<4?1.58:1.01;
  function s(t,f){
   const a=at(W[i],E[i],t),b=at(W[i+1],E[i+1],t),p=at(a,b,f*run/len(a,b));
   return pt(p,mix(high+.069,low+.007,f))
  }
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n;
   wall(s(u,0),s(v,0),s(v,1),s(u,1),0x736755);
   wall(s(u,0),s(v,0),pt(at(W[i],E[i],v),low-.15),pt(at(W[i],E[i],u),low-.15),0x685a4b);
   for(let f=0;f<4;f++){
    const a=s((j+.06+.87*rnd())/n,(f+.12+.82*rnd())/4);
    rock(a,k===1?.263+.25*rnd():.176+.185*rnd(),.84+.28*rnd())
   }
  }
 }
 // The existing road and the two red inlays cross the water on distinct
 // retained decks. Detail their faces, soffits and side piers, not a second floor.
 const soffit=(p,h)=>pt(p,G.at(...p)-h);
 function deck(i,y,h){
  const a=W[i],b=E[i],c=E[i+1],d=W[i+1],base=y-.23;
  wall(soffit(a,h),soffit(b,h),soffit(c,h),soffit(d,h),0x4d4840);
  for(const [A,B]of [[a,d],[b,c]]){
   wall(pt(A,ground(A)),pt(B,ground(B)),pt(B,base),pt(A,base),0x787774)
  }
 }
 deck(1,5.27,.671);deck(10,3.52,.591);
 for(const [j,line] of lines.entries()){
  const round=j>1,span=round?(j===2?north:south):[W[j+1],E[j+1]];
  const n=round?span.length-1:9,h=round?.591:.671,base=round?3.52:5.27;
  const point=(i)=>round?span[i]:at(span[0],span[1],i/n);
  const pp=(p,dy)=>pt(p,G.at(...p)+dy);
  for(let i=0;i<n;i++){
   const a=point(i),b=point(i+1);
   const q=(v,dy,shift=0)=>{
    const [x,z]=at(a,b,v),u=round?(x-X)/15.092:(j===0?.26:-.26),w=round?(z-Z)/15.092:(j===0?-.966:.966);
    return [x+u*shift,G.at(x,z)+dy,z+w*shift]
   };
   const band=[[.002,.029,0xb6a88f],[-.065,.029,0xc0b6a0],[-.098,-.002,0x847d73],
    [-.14,-.002,0x555149],[-.166,.012,0xbcb19f],[-h+.072,.012,0x958e82],[-h+.043,-.009,0x5e5852],[-h,0,0x7c7a74]];
   for(let m=1;m<band.length;m++){
    const [y,d]=band[m-1],[Y,D,col]=band[m];
    wall(q(0,y,d),q(1,y,d),q(1,Y,D),q(0,Y,D),tone(col,m===5?.94+.014*(i%5):1))
   }
   const edge=(k)=>round?at([X,Z],point(k),.981):at(line[0],line[1],k/n);
   wall(pp(edge(i),.008),pp(edge(i+1),.008),q(1,.002,.029),q(0,.002,.029),0xbeb6a4);
   // Close the slight arc between the curved face and the underside chord.
   if(round){
    const a1=at(span[0],span[n],i/n),b1=at(span[0],span[n],(i+1)/n);
    const ua=soffit(span[0],h),ub=soffit(span[n],h);
    const c0=pt(a1,mix(ua[1],ub[1],i/n)),c1=pt(b1,mix(ua[1],ub[1],(i+1)/n));
    if(i>0&&i+1<n)wall(soffit(a,h),soffit(b,h),c1,c0,0x4d4a43);
    else{
     rgb.setHex(0x4d4a43);
     for(const p of [soffit(a,h),soffit(b,h),i===0?c1:c0]){P.push(...p);C.push(rgb.r,rgb.g,rgb.b)}
    }
   }
   if(i===0||i===n-1){
    const a0=i===0?0:round?.22:.17,a1=i===0?(round?.78:.83):1;
    const depth=round?1.32:1.16,d=(t,f,dh)=>q(t,dh,-f*depth);
    wall(d(a0,0,-h),d(a1,0,-h),d(a1,0,base-G.at(...b)-.23),d(a0,0,base-G.at(...a)-.23),0x817e75);
    const t=i===0?a1:a0;
    wall(d(t,0,-h),d(t,1,-h),d(t,1,base-G.at(...a)-.24),d(t,0,base-G.at(...a)-.24),0x67645c)
   }
  }
  const bars=round?line:Array.from({length:10},(_,i)=>at(line[0],line[1],i/9));
  for(let i=0;i<bars.length;i++){
   const p=bars[i],A=y=>pp(p,y);
   beam(posts,A(-.052),A(1.052),.063,.071,0x919999);
   beam(posts,A(-.024),A(.131),.117,.117,0x787771);
   if(i===0)continue;
   const B=y=>pp(bars[i-1],y);
   beam(posts,A(.04),B(.04),.113,.154,0xb6aa96);
   for(const h of (round?[.284,.525,.753,1.034]:[.211,.402,.599,.79,1.03])){
    const r=h>1?.037:.018;beam(pipes,A(h),B(h),r,r,0xb5babc)
   }
  }
 }
 const roots=[];
 for(const [x,z,h,r,k]of eastTrees54){
  const p=[x,z],y=G.at(x,z),w=r*(k===3?.06035:.0688);
  beam(roots,pt(p,y-.135),pt(p,y+.204),w,w,0x68503c);
  for(const lift of [1.253,1.308])beam(pipes,pt(p,y+lift),pt(p,y+lift+.038),w+.049,w+.049,0x4b4235)
 }
 for(const [a,b]of poles)beam(pipes,pt(a,G.at(...a)-.088),pt(b,G.at(...b)+1.38),.026,.026,0x6d4d33);
 batch('root flares',roots,new T.CylinderGeometry(.74,1.39,1,8),new T.MeshLambertMaterial());
 // Irregular patches of emergent growth between the first two stone lines.
 for(let j=0;j<161;j++){
  const i=j%3+4,f=rnd(),v=(i===4?.25:i===5?.71:.38)+.24*Math.sin(4.8*f)+.31*(rnd()-.5);
  const p=at(at(W[i],E[i],v),at(W[i+1],E[i+1],v),f);
  tuft(pt(p,4.894),.26+.64*rnd(),9)
 }
 shell('stone banks and bridge soffit',P,C);
 shell('reeds and verge',leaves,tint);
 batch('broken stone',boulders,new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial());
 batch('rail posts',posts,new T.BoxGeometry(),new T.MeshStandardMaterial({metalness:.27,roughness:.48}));
 batch('satin bars and young tree props',pipes,new T.CylinderGeometry(1,1,1,7),new T.MeshStandardMaterial({metalness:.19,roughness:.57}));
 return scene.userData.eastReach54={pond,cuts,lips,north,south,mouth,parts,rails,rocks:boulders.length,posts:posts.length,pipes:pipes.length}
}
