// V9 authored game seats, extracted from actual V7 seat pans. Not a real seating plan.
import {chairColor45,standPanels45} from '../../standPass45.mjs';
import {build as buildStandExterior} from '../../v7b/landmarks/model.js';
const PAN_THICK=.042, PAN_BEVEL=.008, PAN_INSET=.006, SEAT_VERTEX_COUNT=66;
const START=-66.4,END=72.9,STEP=(END-START)/80,PITCH=.0555,FR=.932,LANE=-.00025;
const rowY=i=>.46+i*.475,fin=Number.isFinite,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function createGameStand(T,h,{model=null,scene=null}={}){
 if(h?.id!=='W02')throw TypeError('game stand requires W02');const display=model??scene?.getObjectByName('V7/W02')??null,g=display||buildStandExterior(T,h),ring=h.ring.map(p=>[p[0]-h.c[0],p[1]-h.c[1]]),seen=new Map(),colors=[0x346cac,0x487fb8,0xe5b544,0xf2c85f].map(x=>new T.Color(x).toArray());
 // Only horizontal coloured pan triangles qualify; posts, rails, stairs and long bands never become seats.
 g.traverse(m=>{const a=m.geometry?.attributes?.position,C=m.geometry?.attributes?.color;if(!a||!C)return;for(let i=0;i+2<a.count;i+=3){const col=[C.getX(i),C.getY(i),C.getZ(i)];if(!colors.some(c=>c.every((v,k)=>Math.abs(v-col[k])<.002)))continue;const Y=a.getY(i),r=Math.round((Y-.81)/.475);if(r<0||r>12||Math.abs(Y-rowY(r)-.35)>.008||Math.abs(Y-a.getY(i+1))>.008||Math.abs(Y-a.getY(i+2))>.008)continue;
 const uu=[a.getZ(i),a.getZ(i+1),a.getZ(i+2)],lo=Math.min(...uu),hi=Math.max(...uu),u=(lo+hi)/2,j=Math.floor((u-START)/STEP),k=Math.floor(2*(u-START-j*STEP)/STEP);if(j<0||j>79||k<0||k>1||hi-lo<.64)continue;
 const id=r+'-'+j+'-'+k,e=seen.get(id)||{r,j,k,points:[],tris:0};for(let a0=0;a0<3;a0++)e.points.push([a.getX(i+a0),a.getZ(i+a0)]);e.tris++;seen.set(id,e)}});
 const originalSeats=seen.size;
 // The short two-row bank over the central passage is visible in 操场_001.
 // It starts on the first complete slab. Both side aisles remain open.
 // Use the same clearance, collision and sit/stand pipeline as every other pan.
 for(const r of [6,7])for(let j=37;j<=42;j++)for(let k=0;k<2;k++){
  const id=r+'-'+j+'-'+k;
  if(seen.has(id))throw Error('看台中央区座位重复 '+id);
  const z=START+j*STEP+.10+k*.5*STEP;
  seen.set(id,{r,j,k,points:[[0,z],[0,z+.69]],tris:2})
 }
 function sides(u){let lo=Infinity,hi=-Infinity;for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length];if((a[1]<=u&&b[1]>u)||(b[1]<=u&&a[1]>u)){const x=a[0]+(u-a[1])*(b[0]-a[0])/(b[1]-a[1]);lo=Math.min(lo,x);hi=Math.max(hi,x)}}return [lo+.08,hi-.08]}
 const P=(u,t)=>{const [L,H]=sides(u);return[h.c[0]+L+t*(H-L),h.c[1]+u]}, U=p=>{const u=p[1]-h.c[1],[L,H]=sides(u);return {u,t:(p[0]-h.c[0]-L)/(H-L),span:H-L}},nom=(r,u)=>P(u,FR-r*PITCH),metric=(r,u)=>Math.hypot(1,(nom(r,u+.018)[0]-nom(r,u-.018)[0])/.036),shift=(r,u,d)=>{const p=nom(r,u);p[0]+=d*metric(r,u);return p},lane=(r,u)=>shift(r,u,.28);
 // V9-only mesh overlay: retain the shell, original 13 concrete levels and roof. Extract-and-reseat individually.
 const items=[],ids=new Map(),partial=[],removed=[],replaced=[],C0=new T.Color(),painted=[],shade=[];
 const addQ=(a,b,c,d,k)=>{C0.setHex(k);for(const v of [a,b,c,a,c,d]){painted.push(v[0]-h.c[0],v[1],v[2]-h.c[1]);shade.push(C0.r,C0.g,C0.b)}},vec=(p,y)=>[p[0],y,p[1]];
 if(display)g.traverse(m=>{const a=m.geometry?.attributes?.position,c=m.geometry?.attributes?.color;if(!c||!a)return;const idx=[];let change=false;for(let i=0;i+2<a.count;i+=3){const col=[c.getX(i),c.getY(i),c.getZ(i)];if(colors.some(k=>k.every((v,j)=>Math.abs(v-col[j])<.002))){change=true;continue}idx.push(i,i+1,i+2)}if(change){replaced.push([m.geometry,m.geometry.index]);m.geometry.setIndex(idx)}});
 function safePitch(r,u){return (nom(r,u)[0]-nom(r+1,u)[0])/metric(r,u)}
 for(const [id,q] of seen){if(q.tris!==2){partial.push(id);continue}const zz=q.points.map(p=>p[1]),z0=Math.min(...zz),z1=Math.max(...zz),u=(z0+z1)/2,localId='tier-'+(q.r+1)+'-'+(q.j+1)+'-'+(q.k+1),key='W02/0/seat-'+localId,spacing=Math.min(...[-.80,-.36,0,.36,.80].map(d=>safePitch(q.r,u+d)));
 // A 0.60m avatar needs a full upright-width aisle between opposing faces. Retain alternate rows only in physically pinched bays; never shrink the player.
 const spacingN=spacing>=1.09?1:spacing>=.547?2:3;if(q.r%spacingN){removed.push(key);continue}
 const r=q.r,Y=rowY(r),front=.28-.352,tail=front-.385,back=tail-.043,at=(z,d,y)=>vec(shift(r,z,d),y),poly=(a,b)=>[shift(r,z0,a),shift(r,z1,a),shift(r,z1,b),shift(r,z0,b)],pos=shift(r,u,(front+tail)/2),pal=chairColor45(q.r,q.j,q.k);

 // Downward-only molded seat pan. Its original top plane and outline, standing aisle and anchor never move.
 // 20 triangles: full top, four rim sides, four narrow underside bevels, closed bottom. Backrest stays separate.
 const seatTop=Y+.35, bottomY=seatTop-PAN_THICK, ring=(za,zb,f,t,y)=>[at(za,f,y),at(za,t,y),at(zb,t,y),at(zb,f,y)];
 const top=ring(z0,z1,front,tail,seatTop),rim=ring(z0,z1,front,tail,bottomY+PAN_BEVEL),bottom=[[0,0],[1,0],[1,1],[0,1]].map(([i,j])=>{const u=i?1-PAN_INSET/(front-tail):PAN_INSET/(front-tail),v=j?1-PAN_INSET/(z1-z0):PAN_INSET/(z1-z0),mix=k=>(1-v)*((1-u)*top[0][k]+u*top[1][k])+v*((1-u)*top[3][k]+u*top[2][k]);return[mix(0),bottomY,mix(2)]});
 const tint=f=>new T.Color(pal).multiplyScalar(f).getHex(),edgeColor=tint(.81),bevelColor=tint(.67),underColor=tint(.62);
 addQ(top[0],top[1],top[2],top[3],pal);
 for(let i=0;i<4;i++){const j=(i+1)%4;addQ(top[j],top[i],rim[i],rim[j],edgeColor)}
 for(let i=0;i<4;i++){const j=(i+1)%4;addQ(rim[j],rim[i],bottom[i],bottom[j],bevelColor)}
 addQ(bottom[3],bottom[2],bottom[1],bottom[0],underColor);
 addQ(at(z0,tail,Y+.34),at(z1,tail,Y+.34),at(z1,back,Y+.71),at(z0,back,Y+.71),pal);
 const pan=poly(front,tail),br=poly(tail,back),xx=pan.concat(br).map(p=>p[0]-h.c[0]);
 const e={id:key,key,localId,building:'W02',floor:0,mode:'seat',label:'室外看台游戏座席',x:pos[0],z:pos[1],y:Y+.35,angle:-Math.PI/2,floorY:Y,index:[r,q.j,q.k],exits:[lane(r,u),lane(r,u-0.07),lane(r,u+0.07>END-.45?u-0.12250000000000001:u+0.07)],box:[Math.min(...xx),Math.max(...xx),z0,z1],pan,br};
 items.push(e);ids.set(id,e)}
 function hasSeats(r,j){return ids.has(r+'-'+j+'-0')||ids.has(r+'-'+j+'-1')}
 function openStair(j){return j>=0&&j<80&&j%11===0}
 function tier(p){const {u,t,span}=U(p);if(!(span>2&&u>=START&&u<=END&&t>=FR-12.999*PITCH&&t<=FR+PITCH+.043))return null;
 const j=clamp(Math.floor((u-START)/STEP),0,79),rough=(FR-t)/PITCH,raw=(u-START)/STEP-j;let v=rough;for(let n=0;n<4;n++)v=rough+.28/Math.max(.12,safePitch(v,u));let r=clamp(Math.floor(v+.13),0,12);const hole=r<6&&Math.abs(START+(j+.5)*STEP-3.9)<5.6;
 if(hole)return null;if(openStair(j)&&raw>.005&&raw<.995){const step=clamp(Math.floor((v+1)*3+.00002),0,40),y=step<=3?step*.46/3:.46+(step-3)*.475/3;return{y:Math.min(rowY(12),y),r,j,stair:true}}
 if(v<-.14)return null;return {y:rowY(r),r,j,stair:false}}
 function roofAt(p,legacy){const {u,t,span}=U(p);if(!(span>2&&u>=START-.35&&u<=END+.35&&t>=.178&&t<=.994))return legacy;const f=(u+69.8)/147.8;return Math.max(fin(legacy)?legacy:-Infinity,12.75+6.15*Math.exp(-Math.pow((f-.505)/.184,2))+2*Math.abs((f-.505)*2)**3+3.9*t+.48*Math.sin(Math.PI*t)-.40)}
 function hitPoly(p,q,r){let inside=false,best=Infinity;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[j],b=q[i],dx=b[0]-a[0],dz=b[1]-a[1],v=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1),0,1);best=Math.min(best,(p[0]-a[0]-v*dx)**2+(p[1]-a[1]-v*dz)**2);if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside||best<r*r}
 function occupied(p,y,H,ignore=null,radius=.30){const {u,t,span}=U(p);if(!(span>2&&u>START-.6&&u<END+.6))return false;const j0=Math.floor((u-START)/STEP),r0=Math.round((FR-.021-t)/PITCH);for(let r=Math.max(0,r0-2);r<=Math.min(12,r0+2);r++)for(let j=Math.max(0,j0-1);j<=Math.min(79,j0+1);j++)for(let k=0;k<2;k++){const e=ids.get(r+'-'+j+'-'+k);if(!e||e.key===ignore)continue;const Y=e.floorY;if(y<Y+.355&&y+H>Y+.35-PAN_THICK&&hitPoly(p,e.pan,radius)||y<Y+.716&&y+H>Y+.33&&hitPoly(p,e.br,radius))return true}return false}
 for(const e of items)e.blockedByOther=(p,y,H,rad)=>occupied(p,y,H,e.key,rad);
 function wrap(base){const support=(p,y)=>{const native=base.support(p,y),t=tier(p);return t&&t.y<=y+.24001?Math.max(native,t.y):native},blocked=(p,y,H=1.72)=>{const t=tier(p);return !!(t&&t.y>.06&&y<t.y-.008&&y+H>t.y-.12)||occupied(p,y,H)||base.blocked(p,y,H)};
 function move(st,dx,dz){if(!tier([st.x,st.z])&&!tier([st.x+dx,st.z+dz])&&Math.hypot(dx,dz)<1.1){st.v9SideStep=false;return base.move(st,dx,dz)}
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08)),ax=dx/steps,az=dz/steps;
 function tryAt(x,z){const p=[x,z],y=support(p,st.y);if(y-st.y>.241||st.y-y>.331||blocked(p,Math.max(y,st.y),st.bodyHeight??1.72))return false;st.x=x;st.y=y;st.z=z;const k=tier(p),w=U(p);st.v9SideStep=!!(k&&!k.stair&&Math.abs(p[0]-lane(k.r,w.u)[0])/metric(k.r,w.u)<.25);if(st.v9SideStep)st.action='侧身入排';return true}
 for(let i=0;i<steps;i++)if(!tryAt(st.x+ax,st.z+az)){if(ax)tryAt(st.x+ax,st.z);if(az)tryAt(st.x,st.z+az)}return st}
 return {...base,restBase:base,blocked,support,move}}
 // Explicit stair treads and nosing are additional game art. These are not extra seat positions.
 const verts=[],paint=(p,y)=>[p[0]-h.c[0],y,p[1]-h.c[1]],quad=(a,b,c,d)=>verts.push(...a,...b,...c,...a,...c,...d);
 for(let j=0;j<80;j+=11){const u=START+j*STEP+.022,w=STEP-.044;for(let step=1;step<=39;step++){const frac=-1+step/3,y=step<=3?step*.46/3:.46+(step-3)*.475/3,lo=y-(step<=3?.46:.475)/3,aa=lane(frac,u),bb=lane(frac,u+w),cc=lane(frac+1/3,u+w),dd=lane(frac+1/3,u);quad(paint(aa,y+.006),paint(bb,y+.006),paint(cc,y+.006),paint(dd,y+.006));quad(paint(bb,lo),paint(aa,lo),paint(aa,y),paint(bb,y))}}
 for(let r=0;r<13;r++)for(let j=0;j<80;j++){const u=START+j*STEP;if(openStair(j)||(r<6&&Math.abs(u+STEP*.5-3.9)<5.6))continue;const a=shift(r,u,-.01),b=shift(r,u+STEP,-.01),c=shift(r,u+STEP,.28+.13*safePitch(r,u+STEP)),d=shift(r,u,.28+.13*safePitch(r,u));quad(paint(a,rowY(r)+.003),paint(b,rowY(r)+.003),paint(c,rowY(r)+.003),paint(d,rowY(r)+.003))}
 const panels=display?standPanels45(T,h):null;
 if(panels)display.add(panels);
 let chairs=null;if(scene){const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(painted,3));gg.setAttribute('color',new T.Float32BufferAttribute(shade,3));gg.computeVertexNormals();chairs=new T.Mesh(gg,new T.MeshStandardMaterial({vertexColors:true,roughness:.8,side:T.DoubleSide}));chairs.name='V9/独立看台座椅';chairs.userData.seatVertexCount=SEAT_VERTEX_COUNT;chairs.userData.seatRanges=items.map((e,i)=>({id:e.id,start:i*SEAT_VERTEX_COUNT,count:SEAT_VERTEX_COUNT}));chairs.userData.seatParts={panTop:[0,6],panSides:[6,24],panBevels:[30,24],panBottom:[54,6],back:[60,6]};chairs.userData.panThicknessM=PAN_THICK;chairs.geometry.userData.seatVertexCount=SEAT_VERTEX_COUNT;chairs.position.set(h.c[0],0,h.c[1]);scene.add(chairs)}
 let art=null;if(scene&&verts.length){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();art=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xb4b7ad,roughness:.90,side:T.DoubleSide}));art.position.set(h.c[0],0,h.c[1]);art.name='V9/看台可见游戏踏步';scene.add(art)}
 if(!display)g.traverse(m=>{if(m.isMesh){m.geometry?.dispose();for(const mat of Array.isArray(m.material)?m.material:[m.material])mat?.dispose()}});
 return{seatMesh:chairs,seatVertexCount:SEAT_VERTEX_COUNT,panThicknessM:PAN_THICK,originalSeats,centerSeats45:seen.size-originalSeats,removed,items,partial,wrap,roofAt,tier,occupied,lane,world:P,aisleSections:Array.from({length:8},(_,i)=>i*11),source:'V7/W02 真实着色游戏座板三角形，未把连续台阶计作座位',dispose(){if(panels){display.remove(panels);panels.geometry.dispose();panels.material.dispose()}for(const [gg,idx] of replaced)gg.setIndex(idx);if(chairs){scene.remove(chairs);chairs.geometry.dispose();chairs.material.dispose()}if(art){scene?.remove(art);art.geometry.dispose();art.material.dispose()}}};
}
