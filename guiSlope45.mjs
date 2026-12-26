// 学生餐厅_011.jpg, DJI_0117 3 s, DJI_0124 21 s. Northward upper
// flight and terraced planting. The return adapts to the game grade.
import {sections26} from './sections26.mjs';
const start=26.45,right=48.6,toe=-5.7,apron=-12.3,turn=-.108;
const mid=1.535,base=.68,rise=.148,run=.35,count=13,top=mid+rise*count;
const end=base+count*run,returnAt=end+5,exit=42;
const mix=(a,b,t)=>a+(b-a)*t;
// Intersection of the RC24 V22-NW walk with this local frame.
const outlet=u=>54.43+.109*(u-45);
const left=v=>v<end?39.5:v<returnAt?mix(39.5,42.6,(v-end)/5):42.6;
const memo=new WeakMap();
export function guiSlope45(S,frame){
 if(memo.has(S))return memo.get(S);
 const {uv,world}=frame,G=S.grade22;if(!G)return null;
 const H=G.pads.C01,ground=(u,v)=>G.at(...world(u,v))-H;
 // The apron and the TIN ribbon meet on two edges. Split both at every
 // terrain crease, then share the exact triangulated height with the motor.
 const shape=(u,v)=>{
  const bed=ground(u,v)+.014,t=(v-apron)/(toe-apron);
  const k=Math.min(1,Math.max(0,(u-start)/1.6),Math.max(0,(v-apron)/1.1,(u-34)/1.2));
  return mix(bed,mix(ground(u,apron)+.014,-.365,t),k*k*(3-2*k))
 };
 const grid={};
 function joint(cuts=[],breaks=[]){
  const knots=(l,r,n,extra)=>[...new Set([...Array.from({length:n+1},(_,i)=>mix(l,r,i/n)),...extra]
   .map(x=>+x.toFixed(8)))].sort((a,b)=>a-b);
  grid.u=knots(start,right,38,cuts);
  grid.v=knots(apron,toe,6,[apron+.16,apron+.6,...breaks]);
  grid.y=grid.v.map(v=>grid.u.map(u=>shape(u,v)));
  return grid
 }
 function approach(u,v){
  if(!grid.y)joint();
  const {u:U,v:V,y}=grid;
  const i=Math.max(0,U.findLastIndex((p,j)=>p<=u&&j<U.length-1));
  const j=Math.max(0,V.findLastIndex((p,k)=>p<=v&&k<V.length-1));
  const a=(u-U[i])/(U[i+1]-U[i]),b=(v-V[j])/(V[j+1]-V[j]);
  const l=y[j][i],r=y[j][i+1],t=y[j+1][i],w=y[j+1][i+1];
  return a>=b?l+(r-l)*a+(w-r)*b:l+(t-l)*b+(w-t)*a
 }
 const back=(u,v)=>mix(top,ground(u,exit)+.031,(v-returnAt)/(exit-returnAt));
 function level(u,v){
  if(v<apron||v>outlet(u)||u>right||u<(v<turn?start:left(v)))return null;
  if(v>exit)return ground(u,v)+.029;
  if(v<toe)return approach(u,v);
  if(v<turn)return Math.min(mid,-.225+.16*Math.floor((v-toe)/.37));
  if(v<base)return mid;
  if(v<end)return mid+rise*(1+Math.floor((v-base)/run));
  return v<returnAt?top:back(u,v)
 }
 const near=([x,z])=>x>362&&x<414&&z> -238&&z< -163;
 function surface(p){
  if(!near(p))return 0;
  const [u,v]=uv(p),y=level(u,v);
  // Carry the existing 14 mm finish across both sides of the L joint.
  // Ease into nominal grade over the last 0.5 m on the old plaza only.
  if(y===null&&u>start-.6&&u<=34&&v>apron-.6&&v<toe)
   return .014*Math.min(1,(u-start+.6)*2,(v-apron+.6)*2);
  return y===null?0:Math.max(0,y+H-G.at(...p))
 }
 const rim=(u,v)=>v<toe?approach(right,v):v<turn?Math.min(mid,-.225+.16*(v-toe)/.37):
  v<base?mid:v<end?Math.min(top,mid+rise*(1+(v-base)/run)):v<returnAt?top:back(u,v);
 function blocked(p,y,body,r){
  if(!near(p))return false;
  const [u,v]=uv(p);
  if(v<apron-r||v>exit+r||u<start-r||u>right+1+r)return false;
  const foot=y+G.at(...p)-H;
  if((level(u,v)??-100)>foot+.24)return true;
  if(u>=right-r&&v>=apron+.32-r&&v<=exit-.36+r&&foot<rim(right,v)+.95)return true;
  if(v>=turn-r&&v<exit-.36+r&&u>=left(v)-.81-r&&u<=left(v)+r&&foot<rim(left(v),v)+.95)return true;
  return u>28.2-r&&u<39.5+r&&v>turn-r&&v<.58+r&&foot<mid+.79
 }
 const plan={grid,joint,surface,blocked,frame,ground,level,approach,back,H,rim};
 memo.set(S,plan);return plan
}
// A single closed body. Its buried skirt steps in from the stone riser and
// planters, so it neither duplicates their end faces nor projects through the joint.
function apronShell(T,plan){
 const {frame:{world},ground,H,grid:{u:U,v:V,y:Y}}=plan;
 const nx=U.length-1,nz=V.length-1,p=[],tex=[];
 const grid=V.map((v,j)=>U.map((u,i)=>{
  const top=H+Y[j][i],a=mix(start+.048,right-.048,(u-start)/(right-start));
  const b=mix(apron+.048,toe-.048,(v-apron)/(toe-apron));
  return [[u,v,top],[a,b,H+ground(a,b)-.062]]
 }));
 function face(A,B,C,axis=-1){
  for(const [u,v,y] of [A,B,C]){
   const [x,z]=world(u,v);
   p.push(x,y,z);
   if(axis===-1)tex.push(u/5.04+.5,-v/5.04);
   else tex.push((axis?v:u)/5.04+.5,(y-H)/5.04);
  }
 }
 function end(A,B,axis){
  face(A[0],A[1],B[1],axis);face(A[0],B[1],B[0],axis)
 }
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const A=grid[j][i],B=grid[j][i+1],C=grid[j+1][i+1],D=grid[j+1][i];
  face(A[0],B[0],C[0]);face(A[0],C[0],D[0]);
  face(A[1],C[1],B[1]);face(A[1],D[1],C[1]);
  if(!j)end(A,B,0);if(j===nz-1)end(C,D,0);
  if(!i)end(D,A,1);if(i===nx-1)end(B,C,1);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
 g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:0xb66652,roughness:.83}));
 mesh.userData.closedVolume25=true;mesh.castShadow=true;
 return mesh
}
export function drawGuiSlope45(T,S,scene,frame){
 const plan=guiSlope45(S,frame);if(!plan)return;
 const {world,uv}=frame,{H,ground,back,rim}=plan;
 const art=sections26(T,{id:'C01 / 东坡',c:[0,0]});
 const stone=0xc4c1b7,lid=0xd4d1c8,brick=0x995745,border=0xc4ac97,green=0x648143;
 function slab(l,r,a,b,y,Y,c,t=c,tag='石阶'){
  const x=(k,v)=>typeof k==='function'?k(v):k;
  const poly=[world(x(l,a),a),world(x(r,a),a),world(x(r,b),b),world(x(l,b),b)];
  const value=k=>typeof k==='function'?p=>H+k(...uv(p)):k+H;
  art.slab(tag,'body',poly,value(y),value(Y),c,t)
 }
 const under=(u,v)=>ground(u,v)-.062;
 if(!plan.grid.y)plan.joint();
 function tread(l,a,b,y){
  slab(l,right,a,b,under,y-.034,0xc3c0b7,stone);
  slab(l,right,a+.049,b,y-.034,y,stone,stone);
  slab(l,right,a,a+.049,y-.034,y+.005,0xe1ded3,0xf1eee3);
  for(let x=l+1.16;x<right-.1;x+=1.16)slab(x,x+.009,a+.05,b,y-.01,y+.002,0x96938c)
 }
 for(let k=0;k<12;k++)tread(start,toe+.37*k,toe+.37*(k+1),-.225+.16*k);
 slab(start,right,toe+.37*12,turn,under,mid,stone,lid);
 slab(39.5,right,turn,base,under,mid,stone,lid);
 for(let k=0;k<count;k++)tread(39.5,base+run*k,base+run*(k+1),mid+rise*(k+1));
 slab(left,right,end,returnAt,under,top,stone,lid);
 for(let i=0;i<20;i++){
  const a=mix(returnAt,exit,i/20),b=mix(returnAt,exit,(i+1)/20);
  for(let j=0;j<6;j++)slab(42.6+j,43.6+j,a,b,under,back,stone,(i+j)%5?0xc4c1bc:0xc9c5c0,'后场顺坡')
 }
 // Flush end to the existing northern pedestrian strip. Both the toe
 // of the side ramp and this path use the immutable terrain heights.
 for(let j=0;j<12;j++)for(let i=0;i<25;i++){
  const l=42.6+j*.5,r=l+.5;
  const endAt=(u,k)=>world(u,mix(exit,outlet(u),k/25));
  art.slab('步道衔接','body',[endAt(l,i),endAt(r,i),endAt(r,i+1),endAt(l,i+1)],
    p=>H+ground(...uv(p))-.025,p=>H+ground(...uv(p))+.029,0xa69589,(i+j)%2?0xbebfba:0xb8bbb7)
 }
 function bed(l,r,a,b,Y){
  const extra=d=>(u,v)=>Y(u,v)+d;
  slab(l,r,a,b,under,extra(.546),brick,border,'花池');
  slab(l,r,a,b,extra(.546),extra(.614),border,0xc7bdad,'压顶');
  const edge=(m,d)=>v=>(typeof m==='function'?m(v):m)+d;
  const n=Math.max(1,Math.ceil((b-a)/.82));
  for(let j=0;j<n;j++){
   const z=mix(a,b,j/n),Z=mix(a,b,(j+1)/n);
   slab(edge(l,.108),edge(r,-.108),z+.013,Z-.013,extra(.611),extra(.795+.052*Math.cos(j*2.37)),0x546d35,j%3?green:0x7c8e49,'种植带')
  }
 }
 bed(28.2,39.5,turn,.58,()=>mid);
 for(let i=0;i<14;i++){
  const x=28.34+i*.788;
  slab(x,x+.76,turn+.08,.48,mid+.77,mid+.854+.066*Math.sin(1.75*i),0x607538,i%3?green:0x79904a,'种植带')
 }
 for(const [a,b] of [[apron+.32,toe],[toe,toe+11*.37],[toe+11*.37,turn],[turn,base],[base,end-run],[end-run,end],[end,returnAt],[returnAt,exit-.36]]){
  const rightRim=(u,v)=>rim(right,v),leftRim=(u,v)=>rim(left(v),v);
  bed(right,right+.81,a,b,rightRim);
  if(a>=turn)bed(v=>left(v)-.81,left,a,b,leftRim)
 }
 const obj=art.finish(),brickApron=apronShell(T,plan);
 for(const mesh of [brickApron,...obj.children]){
  mesh.userData.absolute22=true;mesh.receiveShadow=true;
  mesh.name='C01 / 桂园东侧续阶、红砖种植带和侧向步道';scene.add(mesh)
 }
 return brickApron
}
