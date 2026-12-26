// Handheld 364: clipped shrubs, pale tips over dark burgundy and young green rows.
// Reuse a single bed per row. Leaf blades are a separate near-range batch.
export function hedge45(T,add,rows){
 let seed=918434;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const core={p:[],c:[]},leaves={p:[],c:[]},tone=new T.Color();
 const point=(x,y,z,l)=>[x,y,z,l];
 function tri(g,a,b,c){
  for(const [x,y,z,l]of [a,b,c]){g.p.push(x,y,z);g.c.push(l*.987,l,l*.945)}
 }
 // A rounded cross-section, corrugated by the smaller clipped crowns.
 const profile=[[-.56,-.109],[-.65,.055],[-.65,.203],[-.596,.292],[-.45,.339],[-.24,.348],[0,.351],[.24,.354],[.45,.333],[.596,.29],[.648,.191],[.653,.057],[.561,-.103]];
 const surf=(j,z)=>{const [x,y]=profile[j],roll=Math.sin(z*9.24)+Math.cos(z*13+x*3.6);
  const h=y+.011*roll+.031*(rand()-.5);
  const k=1-.147*Math.max(0,(Math.abs(z)-2.48)/.19);
  return point(k*(x+.026*(rand()-.5)),h,z,Math.max(.33,.55+y*1.32+rand()*.24))
 };
 let prev;
 for(let i=0;i<=52;i++){
  const z=(i/52-.5)*5.28,now=profile.map((_,j)=>surf(j,z));
  if(prev)for(let j=1;j<now.length;j++){
   tri(core,prev[j-1],now[j-1],now[j]);tri(core,prev[j-1],now[j],prev[j])
  }
  if(i===0||i===52)for(let j=1;j<now.length;j++)tri(core,now[j-1],now[j],point(0,.07,z,.6));
  prev=now
 }
 function tip(x,y,z,nx,ny,nz){
  const r=.026+rand()*.041,h=.021+rand()*.038,dir=6.283*rand();
  const a=Math.cos(dir)*r,b=Math.sin(dir)*r,lit=.96+rand()*.87+Math.max(0,y-.27);
  const c=point(x-a*.91,y-h*.7,z-b*.91,lit*.61),d=point(x+a+nx*.052,y+ny*.047+h,z+b+nz*.043,lit);
  const m=point(x-b*.51,y+h*.23,z+a*.56,lit*.81),l=point(x+b*.51,y+.012,z-a*.53,lit*.89);
  tri(leaves,c,m,d);tri(leaves,d,l,c)
 }
 for(let i=0;i<1670;i++){
  const z=5.23*(rand()-.5),x=(rand()-.5)*1.19;
  const h=.348-.081*(x/.613)**6+.037*(rand()-.5)+.015*Math.sin(9.24*z);
  tip(x,h,z,.16,.53,0)
 }
 for(const s of [-1,1]){
  for(let i=0;i<(s===1?844:267);i++){
   const h=.315*rand(),z=5.17*(rand()-.5);tip(s*(.645+rand()*.023-.091*(h/.326)**5),h,z,s,.29,0)
  }
  for(let i=0;i<168;i++)tip((rand()-.5)*1.03,.28*rand(),s*2.66,0,.47,s)
 }
 for(const [i,d]of [core,leaves].entries()){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('color',new T.Float32BufferAttribute(d.c,3));
  g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.98});
  m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.215;')};
  const v=new T.InstancedMesh(g,m,rows.length),mat=new T.Matrix4();
  for(const [j,{x,y,z,red}]of rows.entries()){
   mat.makeScale(1,.902+.17*rand(),1);mat.setPosition(x,y+.074,z);
   v.setMatrixAt(j,mat);v.setColorAt(j,tone.set(red?0x72525a:0x708348).multiplyScalar(.94+rand()*.12))
  }
  add(v,i?'hedge tips':'hedges',i?46:0);
  if(i)v.castShadow=false
 }
}
