import {outerFlight45} from './switchback45.mjs';
// A street view in 学生社区 and the oblique dormitory flights show
// two distinct east returns. Offsets are fitted within the existing footprint.
// The sloping steps themselves are shared with the walkable guard mesh.
export function endBay45(id){
 if(id==='D09'||id==='D10')return {a:1.65,b:4.98,jamb:1.42,front:1.30,deep:true};
 if(id==='D11')return {a:1.65,b:4.98,jamb:.88,front:.83};
 if(/^D0[1-4]$/.test(id))return {a:1.91,b:5.94,jamb:.43,front:.61};
 return null
}
export function endLandings45(T,id,group,e,floors,step){
 const bay=endBay45(id);
 if(!bay||floors!==6)return;
 const {a,b,jamb,front,deep}=bay,song=deep||id==='D11';
 const warm=0xfffaf0,red=song?0xb95740:0xab513f,iron=0x323536,edge=0xdad4c9;
 const items=[],stamp=new T.Object3D(),yaw=-Math.atan2(e.z,e.x);
 // u from the south corner towards north, d from the outside towards west.
 function put(u,d,y,w,t,h,col){
  stamp.position.set(e.b[0]-e.x*u+e.nx*d,y,e.b[1]-e.z*u+e.nz*d);
  stamp.rotation.set(0,yaw,0);stamp.scale.set(w,h,t);stamp.updateMatrix();
  items.push([stamp.matrix.clone(),new T.Color(col)]);
 }
 const H=floors*step,low=step*.5-.39,top=H-(deep?1.32:.44),m=(a+b)*.5,W=b-a;
 const column=(u,w,d,D,c,y=low,Y=top)=>put(u,(d+D)/2,(y+Y)/2,w,D-d,Y-y,c);
 // Continuous white corner, splayed colour break and the deep red pilaster.
 column((a+.18)/2,a-.18,.19,.77,warm,0,H-.09);
 column(a-.085,.17,.041,front+.11,red);
 // The red return is edge-on from the east and broad from the southeast.
 // Keep it in front of the slightly oblique outer flight, never across its treads.
 column(b+jamb/2,jamb,.048,front+.11,red);
 if(deep){
  column(b-.036,.072,.052,front+.14,0xb5523c);
  column(b-.053,.036,.043,.122,0xd5765a);
  column(b-.062,.026,front+.014,front+.14,0x8a402f);
  // White head across the return and narrow vertical opening.
  column((a+e.L-.72)/2,e.L-.72-a,.15,.75,warm,top,H-.09);
  column((a+b+jamb)/2,b+jamb-a,.047,.161,0xce7159,top,top+.085);
 }
 column(b+jamb-.057,.063,.026,.056,0xce735a);
 column((b+jamb+e.L-.72)/2,e.L-.72-b-jamb,.173,.77,warm,.05,deep?top:H-.09);
 if(deep){
  // Five pale recessed panels with red spandrels, separate from the open flight.
  const x=e.L-1.83;
  column(x,1.52,.139,.181,red,low+.11,top);
  for(const sign of [-1,1])column(x+sign*.725,.102,.025,.149,0xc56a50,low+.11,top);
  for(let i=0;i<floors-1;i++){
   const y=(i+.5)*step+.93;
   column(x,1.35,.121,.144,0x69514a,y-.038,y+2.041);
   column(x,1.241,.103,.131,0xe1e0dc,y+.071,y+1.982);
   column(x-.57,.057,.083,.117,0xc4b6af,y+.06,y+1.981);
   column(x,1.319,.057,.136,0xece9e1,y-.014,y+.058);
   column(x,1.346,.022,.14,red,y-.31,y-.028);
   column(x,1.349,.064,.141,0x9c493a,y+1.998,y+2.05)
  }
 }else if(song){
  const x=e.L-2.07;
  column(x,1.15,.11,.18,red,low+.09,top-.53);
  for(const s of [-1,1])column(x+s*.555,.092,.009,.17,0xc16950,low+.09,top-.53);
  for(let i=0;i<floors-1;i++){
   const y=(i+.5)*step;
   column(x,.908,.081,.128,0x694e45,y+.38,y+2.71);
   column(x,.935,.059,.096,warm,y+2.32,y+2.70);
   column(x,.946,.047,.094,red,y+.37,y+.64);
   column(x,.935,.043,.082,iron,y+1.13,y+1.19);
   for(let n=-3;n<=3;n++)column(x+.122*n,.02,.05,.076,iron,y+.63,y+1.145)
  }
 }
 column(a-.062,.124,front+.11,1.66,warm);
 if(!deep)column(b+.064,.128,front+.11,1.58,warm);
 if(!deep)column(m,W,.045,1.67,red,top,H-.09);
 column(m,W,.16,1.66,warm,.03,low);
 // A light return up to the edge of the playable stair, with a view of
 // the real half-turn. No full-width black card across the opening.
 column(a+.125,.25,deep?front-.209:front,1.60,warm);
 if(!deep)column(b-.112,.224,front,1.49,warm);
 if(deep)column(m,W,.744,1.498,warm,top,H-.09);
 else column(m,W,1.50,1.62,warm,top-.74,top);
 // End wall and stair are not parallel. The inside edge of the landing
 // must meet v=-W precisely, with no coincident top faces at the joint.
 const signed=outerFlight45(id),skew=[];
 const point=(u,d,y)=>[e.b[0]-e.x*u+e.nx*d+group.position.x,y,e.b[1]-e.z*u+e.nz*d+group.position.z];
 function edgeAt(u){
  const A=point(u,0,0),B=point(u,1,0);
  const a=signed([A[0],A[2]]),b=signed([B[0],B[2]]);
  return a/(a-b)
 }
 function bridge(y,right=b){
  const ring=[[a,front-.078],[right,front-.078],[right,edgeAt(right)],[a,edgeAt(a)]];
  const face=(i,j,k,l)=>skew.push(...i,...j,...k,...i,...k,...l);
  const high=ring.map(([u,d])=>point(u,d,y)),low=ring.map(([u,d])=>point(u,d,y-.21));
  face(...high);face(...low);
  for(let i=0;i<4;i++){const j=(i+1)%4;face(high[i],high[j],low[j],low[i])}
 }
 // Only the non-walkable outside fascia inclines. Keep the flat portion
 // joined to the real turn and its leading edge clear of the descending run.
 function fascia(y){
  const left=a+.241,knee=3.29,right=b-.065,end=4.12,rise=(step/20)/.296;
  const lift=x=>Math.max(0,x-knee)*rise;
  bridge(y,end);
  function strip(l,r,d,t,z,h,c){
   put((l+r)*.5,d,y+z+(lift(l)+lift(r))*.5,r-l,t,h,c);
   // A local +X points south. Shear along the course, leaving plumb ends.
   items.at(-1)[0].elements[1]=lift(l)-lift(r)
  }
  for(const [l,r] of [[left,knee],[knee,right]]){
   strip(l,r,front-.133,.118,-.198,.522,warm);
   strip(l,r,front-.139,.111,-.471,.046,edge);
   strip(l,r,front-.119,.073,1.012,.069,iron);
   strip(l,r,front-.119,.044,.129,.047,iron)
  }
  for(let j=0;j<=18;j++){
   const x=left+.026+(right-left-.052)*j/18;
   put(x,front-.119,y+lift(x)+.508,j%9?.029:.047,.04,.998,iron)
  }
 }
 const levels=[];
 for(let i=0;i<floors-1;i++){
  const y=(i+.5)*step;levels.push(y);
  if(deep){fascia(y);continue}
  put(m,front+.045,y-.282,W,.246,.144,warm);
  bridge(y);
  put(m,front-.086,y-.046,W,.038,.092,edge);
  const left=a+.25,right=b-.224,L=right-left,M=(right+left)/2;
  put(M,front+.036,y+1.01,L,.074,.067,iron);
  put(M,front+.036,y+.08,L,.041,.047,iron);
  const n=song?18:22;
  for(let j=0;j<=n;j++)put(left+.023+(L-.046)*j/n,front+.036,y+.499,j%(n/2)?.029:.047,.04,.998,iron);
 }
 // Static local ambient visibility for this artReturn only, baked at 84 mm.
 // An ordering/shape change invalidates the table instead of shading unrelated parts.
 if(deep){
  const third=id==='D09';
  let hash=109;
  for(const [matrix] of items)for(const x of matrix.elements)
   hash=(Math.imul(hash,31)+Math.round(Math.fround(x)*1000))>>>0;
  const ao=third?
   [226,184,218,207,244,182,222,235,232,213,218,225,217,226,231,214,224,233,222,226,231,214,223,232,224,226,231,214,224,233,222,226,231,214,223,232,222,226,231,214,224,233,224,181,214,181,181,196,183,221,202,208,186,225,207,181,181,187,194,199,204,209,211,211,216,213,213,211,210,207,203,200,194,181,221,216,226,211,222,203,228,211,181,181,192,198,204,208,213,215,215,220,217,217,215,213,210,205,201,194,181,222,219,223,212,222,203,227,212,181,181,191,197,203,208,213,215,215,219,215,216,214,212,210,206,202,195,181,221,216,221,212,222,203,227,211,181,181,191,198,204,208,213,215,215,220,217,217,215,213,209,205,201,196,181,222,218,225,213,222,204,227,212,181,181,191,199,204,209,214,216,216,220,216,216,215,213,211,207,202,194,181]:
   [226,184,218,207,244,182,223,235,233,214,218,224,217,226,231,213,224,233,222,226,231,213,223,232,224,226,231,213,224,233,222,226,231,213,223,232,222,226,231,213,224,233,224,181,214,181,181,196,183,221,202,208,186,226,207,181,181,187,194,199,204,209,211,211,216,213,213,212,210,207,203,200,194,181,221,216,226,211,222,203,228,211,181,181,192,198,203,208,213,215,215,220,217,217,215,213,210,205,201,195,181,222,219,224,212,222,204,227,212,181,181,191,197,203,208,213,215,215,219,215,216,214,212,210,206,202,195,181,221,216,221,212,222,204,227,212,181,181,191,198,203,208,213,214,215,220,217,217,215,213,209,205,201,196,181,222,218,225,213,222,204,227,212,181,181,191,199,204,209,214,216,216,220,216,216,215,214,212,207,202,195,181];
  if(hash===(third?3046303637:2175368887)&&items.length===ao.length)
   items.forEach(([,color],i)=>color.multiplyScalar(ao[i]/255))
 }
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.77}),items.length);
 items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
 mesh.name=id+' / 东端错层平台立面';mesh.userData={artReturn:true,closedVolume25:true,endLandings45:levels};
 mesh.receiveShadow=true;mesh.computeBoundingSphere();group.add(mesh);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(skew,3));g.computeVertexNormals();g.computeBoundingSphere();
 const join=new T.Mesh(g,new T.MeshStandardMaterial({color:warm,side:T.DoubleSide,roughness:.85}));
 join.position.copy(group.position).multiplyScalar(-1);
 join.name=id+' / 半层斜接板';join.receiveShadow=true;join.userData={artReturn:true,closedVolume25:true};
 group.add(join)
}

// One set of vertex attributes, no second flight. Outside, keep only the
// exposed stair visible. Inside the existing slab/guard renderer takes over.
export function streetRun45(T,h,mi,start,end){
 const orchid=h.id==='N01'||h.id==='N02'||h.id==='N03'||h.id==='N04';
 if(!orchid&&!endBay45(h.id))return null;
 const g=new T.BufferGeometry();
 for(const [key,attribute] of Object.entries(mi.geometry.attributes))g.setAttribute(key,attribute);
 g.setDrawRange(start,end-start);
 const run=new T.Mesh(g,mi.material);
 run.name=h.id+' / 东端开敞梯段';
 run.userData.exposedRun45=true;run.userData.v7Sample=h.id;
 run.position.copy(mi.position);
 if(orchid){run.name=h.id+' / 西南开敞梯段';return run}
 // The closed side of the flight is an exterior return. Its far edge
 // and skirting stay behind the actual guard even when rooms are unloaded.
 const {a,c}=h.stair,frame=new T.Object3D(),parts=[];
 function wall(u,v,y,l,w,height,color){
  frame.position.set(c[0]+u*Math.cos(a)-v*Math.sin(a),y,c[1]+u*Math.sin(a)+v*Math.cos(a));
  frame.rotation.set(0,-a,0);frame.scale.set(l,height,w);frame.updateMatrix();
  parts.push([frame.matrix.clone(),new T.Color(color)])
 }
 const height=h.levelYs.at(-1)+3.24;
 wall(-.6,1.93,height/2,7.32,.22,height,0xf1eee5);
 wall(-4.13,-.47,height/2,.25,4.82,height,0xd2c5b9);
 wall(2.94,-.25,height/2,.18,4.56,height,0xeae6dd);
 for(const y of h.levelYs){
  // Support the horizontal slab guards where they meet the two runs.
  if(y>0){
   const {U,W}=h.flights[0].turn45;
   for(const sign of [-1,1])wall(0,sign*(W+.151),y-.095,U*2,.293,.19,0xdbd7c9);
   wall(-3.21,-.014,y-.095,1.812,3.612,.19,0xdbd7c9);
   wall(U+.29,0,y-.095,.58,3.57,.19,0xe4ded0)
  }
  wall(-.58,1.802,y+.16,7.13,.052,.32,0xb8afa2);
  wall(-3.99,-.43,y+.16,.054,4.49,.32,0xb5aea5);
  wall(-.56,1.804,y+3.15,7.15,.046,.18,0xe6e2db);
  wall(-1.01,1.809,y+1.69,.225,.031,2.74,0xdfd8ce)
 }
 const lining=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.87}),parts.length);
 parts.forEach(([m,col],j)=>{lining.setMatrixAt(j,m);lining.setColorAt(j,col)});
 lining.name=h.id+' / 东梯转角墙';lining.receiveShadow=true;lining.computeBoundingSphere();
 run.add(lining);
 return run
}
