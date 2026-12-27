// Only made-up playable floor cells. Complete mesh envelope, normal avatar clearance and
// same-level approach are checked in the game coordinate system. No physical building routes are emitted.
import {inside,createPhysics} from '../../physics.mjs';
import {floorContains,maskContains} from './floor-engine.mjs';
import {planFitAnchor} from './layout.mjs';
const eps=1e-7,cache=new WeakMap();
const xy=(p)=>p&&Number.isFinite(p[0])&&Number.isFinite(p[1]);
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
function frame(x,z,a){const c=Math.cos(a),s=Math.sin(a);return {c,s,toWorld:(u,v)=>[x+c*u+s*v,z-s*u+c*v],toLocal:(X,Z)=>[(X-x)*c-(Z-z)*s,(X-x)*s+(Z-z)*c]}}
function rect(F,u,v,W,D){const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>F.toWorld(u+i*W/2,v+j*D/2));return {F,u,v,W,D,mid:F.toWorld(u,v),corners}}
function hitBox(a,b,u,v,H,K){let lo=0,hi=1;for(const [t,dt,half]of[[a[0]-u,b[0]-a[0],H],[a[1]-v,b[1]-a[1],K]]){if(Math.abs(dt)<eps){if(Math.abs(t)>half)return false;continue}let A=(-half-t)/dt,B=(half-t)/dt;if(A>B)[A,B]=[B,A];lo=Math.max(lo,A);hi=Math.min(hi,B);if(lo>hi)return false}return true}
function inComponent(p,g){if(g.bb&&(p[0]<g.bb[0]||p[0]>g.bb[2]||p[1]<g.bb[1]||p[1]>g.bb[3]))return false;return inside(p,g.o)&&!(g.h||[]).some(a=>inside(p,a))}
function envelope(g,R){if(!R.corners.every(p=>inComponent(p,g)))return false;
 // A ring edge entirely inside, dividing, or clipping a corner is still an intersection.
 // Checking edges (including every hole), not just a centre/corner sample, proves coverage of the convex rectangle.
 for(const r of [g.o,...g.h||[]]){let a=R.F.toLocal(...r.at(-1));for(const p of r){let b=R.F.toLocal(...p);if(hitBox(a,b,R.u,R.v,R.W/2,R.D/2))return false;a=b}}
 return true}
const segdist=(p,a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*z)};
function overlaps(A,B){return A.corners.some(p=>{let [u,v]=B.F.toLocal(...p);return Math.abs(u-B.u)<B.W/2&&Math.abs(v-B.v)<B.D/2})||
B.corners.some((p,j)=>hitBox(A.F.toLocal(...p),A.F.toLocal(...B.corners[(j+1)%4]),A.u,A.v,A.W/2,A.D/2))}
function localController(h,cell){let result=cache.get(h);if(result)return result;
 const game={...h,furn:[]},base=createPhysics({layout:[game],land:[],propBlocks:[],v8FloorAudit:{}});result={base,safe:null,byLevel:new Map()};cache.set(h,result);
 if(h.levels>1&&h.stair){try{const a=planFitAnchor(game,cell,base);if(a.ok)result.safe=a}catch{}}
 return result}
function reachable(h,i,phys,L,cur,cell){
 const fy=h.levelYs[i];const a=cur,target=L.outside,F=L.F,W=L.W,D=L.D;
 if(!xy(a))return true;
 const flat=p=>floorContains(h,i,p)&&maskContains(h,i,p)&&Math.abs(phys.support(p,fy)-fy)<.12&&!phys.blocked(p,fy,1.72);
 const free=(p)=>{if(!flat(p))return false;const [x,z]=F.toLocal(...p);const dx=Math.max(0,Math.abs(x)-W/2),dz=Math.max(0,Math.abs(z)-D/2);return dx*dx+dz*dz>.375*.375};
 const line=(p,q)=>{const N=Math.max(1,Math.ceil(dist(p,q)/.28));for(let k=0;k<=N;k++){const t=k/N;if(!free([p[0]*(1-t)+q[0]*t,p[1]*(1-t)+q[1]*t]))return false}return true};
 if(!free(a)||!free(target))return false;if(line(a,target))return true;
 // Prefer going around the public art cell at a human-width corner, instead of walking through its rear face.
 const c=[];for(const x of [-W/2-.74,W/2+.74])for(const z of [-D/2-.74,D/2+.74])c.push(F.toWorld(x,z));
 for(const p of c)if(line(a,p)&&(line(p,target)||c.some(q=>q!==p&&line(p,q)&&line(q,target))))return true;
 // Short, complete component search for disconnected wings/atriums; actual controller used for all standability queries.
 const step=.64,bb=h.bb,nx=Math.ceil((bb[2]-bb[0])/step)+3,nz=Math.ceil((bb[3]-bb[1])/step)+3,hx=Math.ceil((a[0]-bb[0])/step)+1,hz=Math.ceil((a[1]-bb[1])/step)+1;
 const key=(x,z)=>x+z*nx,root=key(hx,hz),marked=new Uint8Array(nx*nz),q=[root],P=k=>[a[0]+((k%nx)-hx)*step,a[1]+(Math.floor(k/nx)-hz)*step];marked[root]=1;
 for(let j=0;j<q.length;j++){const k=q[j],p=P(k),x=k%nx,z=Math.floor(k/nx);if(dist(p,target)<1.35&&line(p,target))return true;for(const [dx,dz]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Z=z+dz;if(X<=0||Z<=0||X>=nx-1||Z>=nz-1)continue;const n=key(X,Z);if(marked[n])continue;const v=P(n);if(!free(v)){marked[n]=1;continue}if(line(p,v)){marked[n]=1;q.push(n)}}}
 return false
}
export function fitLevel(h,cell,level){
 if(!cell?.ok)throw Error(h.id+' 无法容纳人物尺度的室内');
 const pitch=cell.pitches?.[level];if(Number.isFinite(pitch))cell={...cell,ceilingHeight:Math.min(3.25,pitch-.21)};
 const p=cell.placement,mask=h.levelSlabs?.[level],Y=h.levelYs?.[level]??level*3.6;
 if(!mask?.length){if(level===0)return {...cell,level,Y};throw Error(h.id+'.'+level+' 缺少可用楼板')}
 const land=level>0?h.flights?.[level-1]?.exit:null,orig=p.center,mask2=h.levelMasks?.[level]||mask;
 const gate=level===0?[h.door.p[0]+h.door.n[0],h.door.p[1]+h.door.n[1]]:land;
 const stair=h.stair?rect(frame(...h.stair.c,-h.stair.a),0,0,h.stair.run+1.07,h.stair.width+.58):null;
 // Leave a 2.8 m vestibule at these 3.2 m entrances, wider than both swinging leaves.
 // Main includes the entire room and a 0.19 m margin on each side. Keep the original fit checks.
 const vestibule=level===0&&/^(A0[16]|G0[156]|D2[01])$/.test(h.id)?
  rect(frame(...h.door.p,Math.atan2(...h.door.n)),0,1.70,2.80,3.60):null;
 function valid(x,z,a,W,D){const F=frame(x,z,a),main=rect(F,0,0,W+.38,D+.38),throat=rect(F,0,D/2+.86,1.58,2.60);
  if(vestibule&&overlaps(vestibule,main))return null;
  const part=mask.find(g=>inComponent(main.mid,g)&&envelope(g,main)&&envelope(g,throat));if(!part)return null;
  if(!mask2.some(g=>inComponent(main.mid,g)&&envelope(g,main)&&envelope(g,throat)))return null;
  return {F,W,D,main,throat,part,outside:F.toWorld(0,D/2+1.52)};
 }
 // The V7/W02 central opening is centred on local z=3.9, between two supports.
 // The generic fit selected the solid north rows and put the approach in a riser.
 if(h.id==='W02'&&level===0){
   const W=cell.width,D=cell.depth,a=Math.PI/2,x=h.c[0]+6.69,z=h.c[1]+3.9;
   const L=valid(x,z,a,W,D);
   if(!L)throw Error('W02 central apron no longer fits');
   const F=L.F,entry=F.toWorld(0,D/2),tail=F.toWorld(0,-D*.22);
   const placement={...p,scale:1,yaw:a,center:[x,z],footprint:L.main.corners,
     entry,entryLocal:[0,D/2],bounds:[-W/2,-D/2,W/2,D/2],toWorld:F.toWorld,toLocal:F.toLocal,
     containsWorld(x,z,m=0){const [u,v]=F.toLocal(x,z);return Math.abs(u)<=W/2+.19+m&&Math.abs(v)<=D/2+.19+m},
     containsApproach(x,z,m=.48){return segdist([x,z],entry,L.outside)<m+.5},
     qa:{roomPathWorld:[L.outside,entry,tail],endpointWorld:tail,centralApron45:true}};
   return {...cell,placement,level,Y,adjustedMask:true};
 }
 // A rear wall near the approach should never be the first thing a player walks into.
 // Rotate only the self-contained ground-floor game room. Preserve its dimensions, stairs,
 // facade coordinate system, every floor above, door sweep, lift clearance and local-space AO.
 if(level===0 && h.door && /^(?:D0[1-4]|D1[4568]|N0[1349]|N1[012]|A0[45]|G0[37]|W05)$/.test(h.id)){
   const W=cell.width,D=cell.depth,[X,Z]=h.door.p,[nx,nz]=h.door.n,N=Math.hypot(nx,nz),u=nx/N,v=nz/N;
    const ctrl=localController(h,cell),a=Math.atan2(-u,-v);
    for(const off of [0,.32,-.32,.66,-.66,1.05,-1.05,1.55,-1.55,2,-2,2.5,-2.5,3,-3]){
     for(const gap of [3.15,2.64,3.62,2.39,4.18,4.8,5.32,5.81]){
      const x=X+u*(D/2+gap)+v*off,z=Z+v*(D/2+gap)-u*off,L=valid(x,z,a,W,D);
      if(!L||(stair&&(overlaps(L.main,stair)||overlaps(L.throat,stair))))continue;
      if(ctrl.safe&&overlaps(L.main,rect(frame(...ctrl.safe.center,0),0,0,3.85,3.85)))continue;
      if(!inComponent(gate,L.part)||!reachable(h,level,ctrl.base,L,gate,cell))continue;
      const F=L.F,entry=F.toWorld(0,D/2),tail=F.toWorld(0,-D*.22),toLocal=F.toLocal;
      const placement={...p,ok:true,scale:1,yaw:a,center:[x,z],footprint:L.main.corners,entry,entryLocal:[0,D/2],bounds:[-W/2,-D/2,W/2,D/2],toWorld:F.toWorld,toLocal,
       containsWorld(x,z,m=0){const [U,V]=toLocal(x,z);return Math.abs(U)<=W/2+.19+m&&Math.abs(V)<=D/2+.19+m},
       containsApproach(x,z,m=.48){return segdist([x,z],entry,L.outside)<m+.5},
       qa:{roomPathWorld:[L.outside,entry,tail],endpointWorld:tail,entryFacing44:true,gap,off}};
      return {...cell,width:W,depth:D,placement,level,Y,adjustedMask:true};
     }
    }
 }
 const old=valid(...orig,p.yaw,cell.width,cell.depth);
 if(old&&(!land||inComponent(land,old.part)))return {...cell,level,Y};
 const ctrl=localController(h,cell),base=ctrl.base,landings=[level===0?gate:null,level>0&&ctrl.safe?.exit,level>0&&land].filter(xy);
 const spots=[],seen=new Set(),push=(pt)=>{const k=Math.round(pt[0]*10)+'/'+Math.round(pt[1]*10);if(!seen.has(k)&&mask.some(c=>inComponent(pt,c))){seen.add(k);spots.push(pt)}};
 // The coarse world-space search sends G06 across the existing lift.
 // Try a facade-relative anchor beside the original front desk first.
 if(level===0&&/^(A01|G06)$/.test(h.id)){
  const [x,z]=h.door.n,[a,b]=h.door.p;
  push([a+z*5.62+x*6.45,b-x*5.62+z*6.45])
 }
 push(orig);const b=h.bb;for(let z=b[1]+.56;z<b[3];z+=1.25)for(let x=b[0]+.56;x<b[2];x+=1.25)push([x,z]);
 const target=landings[0]||orig,cost=x=>dist(x,orig)+dist(x,target)*.31;spots.sort((a,b)=>cost(a)-cost(b));
 const axes=[p.yaw,p.yaw+Math.PI,p.yaw+Math.PI/2,p.yaw-Math.PI/2];
 for(const r of mask.map(x=>x.o)){const ed=r.map((a,i)=>[a,r[(i+1)%r.length]]).sort(([a,b],[c,d])=>dist(c,d)-dist(a,b));for(const [a,b]of ed.slice(0,2)){const t=-Math.atan2(b[1]-a[1],b[0]-a[0]);for(let i=0;i<4;i++){let an=t+i*Math.PI/2;if(!axes.some(v=>Math.cos(v-an)>.999))axes.push(an)}}}
 // Shift only the virtual D17 top-floor room inward. All slab, lift, stair
 // exclusion and landing connectivity checks remain in the normal fitter.
 if(h.id==='D17'&&level===5)spots.unshift([472.376,-197.724]);
 const dims=[[cell.width,cell.depth],[10,6],[8,5.5],[8,5],[7.2,5.2],[6.2,4.8],[5.6,4.4],[4.6,4]].filter(([w,d],i,a)=>w<=cell.width+.001&&d<=cell.depth+.001&&a.findIndex(b=>b[0]===w&&b[1]===d)===i);
 for(const[W,D]of dims)for(const spot of spots)for(const a of axes){const L=valid(...spot,a,W,D);if(!L||(stair&&(overlaps(L.main,stair)||overlaps(L.throat,stair))))continue;
  if(ctrl.safe&&(dist(spot,ctrl.safe.center)<1.8||overlaps(L.main,rect(frame(...ctrl.safe.center,0),0,0,3.85,3.85))))continue;
  if(landings.some(q=>!inComponent(q,L.part)||!reachable(h,level,base,L,q,cell)))continue;
  const F=L.F,entry=F.toWorld(0,D/2),tail=F.toWorld(0,-D*.22),toLocal=F.toLocal,expanded=L.main.corners;
  const placement={...p,ok:true,scale:1,yaw:a,center:spot.slice(),footprint:expanded,entry,entryLocal:[0,D/2],bounds:[-W/2,-D/2,W/2,D/2],toWorld:F.toWorld,toLocal,
   containsWorld(x,z,m=0){let [u,v]=toLocal(x,z);return Math.abs(u)<=W/2+.19+m&&Math.abs(v)<=D/2+.19+m},
   containsApproach(x,z,m=.48){return segdist([x,z],entry,L.outside)<m+.50},qa:{roomPathWorld:[L.outside,entry,tail],endpointWorld:tail}};
  return {...cell,width:W,depth:D,placement,level,Y,adjustedMask:true};
 }
 throw Error(h.id+'.'+(level+1)+' 本层未找到楼板完整且门前可通行的原尺度区域');
}
