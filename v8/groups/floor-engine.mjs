// Virtual public-campus floor geometry. Facade masks affect the game only, not the locked exterior.
import {Vector2,ShapeUtils} from '../../vendor/three.module.js';
import {levelPlan} from './facade-levels.mjs';
const E=1e-7, same=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])<E;
const isPoint=p=>Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1]);
const area=p=>p.reduce((a,v,i)=>{const u=p[(i+1)%p.length];return a+v[0]*u[1]-v[1]*u[0]},0)/2;
const cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
const clean=ring=>{const out=[];for(const p of ring||[])if(isPoint(p)&&(!out.length||!same(p,out[out.length-1])))out.push([p[0],p[1]]);
  if(out.length>1&&same(out[0],out[out.length-1]))out.pop();return out};
function parts(raw){
  if(!raw)return [];if(raw.o)raw=[raw];if(!Array.isArray(raw)||!raw.length)return [];
  if(isPoint(raw[0]))raw=[{o:raw,h:[]}];else if(Array.isArray(raw[0])&&isPoint(raw[0][0]))raw=raw.map(o=>({o,h:[]}));
  const result=[];for(const p of raw){const o=clean(p?.o);if(o.length<3||Math.abs(area(o))<E)continue;
    result.push({o,h:(p.h||[]).map(clean).filter(r=>r.length>=3&&Math.abs(area(r))>E)});}return result;
}
const bounds=p=>p.reduce((q,v)=>(q[0]=Math.min(q[0],v[0]),q[1]=Math.min(q[1],v[1]),q[2]=Math.max(q[2],v[0]),q[3]=Math.max(q[3],v[1]),q),[Infinity,Infinity,-Infinity,-Infinity]);
const bbTouch=(a,b)=>a[2]>=b[0]-E&&b[2]>=a[0]-E&&a[3]>=b[1]-E&&b[3]>=a[1]-E;
function tris(ps){
 const out=[];for(const p of ps){const q=[p.o,...p.h], vv=q.map(r=>r.map(v=>new Vector2(v[0],v[1]))), all=q.flat();
   for(const t of ShapeUtils.triangulateShape(vv[0],vv.slice(1))){let tri=t.map(i=>all[i]);
     if(Math.abs(area(tri))<E)continue;if(area(tri)<0)tri=[tri[0],tri[2],tri[1]];out.push({p:tri,bb:bounds(tri)});}}
 return out;
}
function clip(a,b){let out=a;
 for(let edge=0;edge<3&&out.length;edge++){const v=b[edge],w=b[(edge+1)%3],input=out;out=[];
   let prev=input[input.length-1],dd=cross(v,w,prev);
   for(const cur of input){const d=cross(v,w,cur);
     if((d>=-E)!==(dd>=-E)){const t=dd/(dd-d);out.push([prev[0]+(cur[0]-prev[0])*t,prev[1]+(cur[1]-prev[1])*t]);}
     if(d>=-E)out.push(cur);prev=cur;dd=d;}
 }
 return clean(out);
}
// Restore bounded polygon components after clipping. Split any T-junctions before
// cancelling paired interior edges; the room planner must not see triangulation seams as voids.
function dissolve(cells){
 if(cells.length<2)return cells;
 const key=p=>Math.round(p[0]*1e6)+','+Math.round(p[1]*1e6),verts=new Map();
 for(const {o} of cells)for(const v of o)if(!verts.has(key(v)))verts.set(key(v),v);
 const edges=new Map(),pool=[...verts.entries()];
 const add=(ka,kb)=>{if(ka===kb)return;const opposite=kb+':'+ka,direct=ka+':'+kb;
   if(edges.has(opposite))edges.delete(opposite);else edges.set(direct,[ka,kb]);};
 for(const {o} of cells)for(let i=0;i<o.length;i++){
   const a=o[i],b=o[(i+1)%o.length],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz;
   if(l2<1e-12)continue;const chain=[[0,key(a)],[1,key(b)]],tol=Math.sqrt(l2)*1.5e-6;
   for(const [k,p] of pool){if(k===chain[0][1]||k===chain[1][1]||Math.abs(cross(a,b,p))>tol)continue;
     const t=((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l2;if(t>1e-8&&t<1-1e-8)chain.push([t,k]);}
   chain.sort((x,y)=>x[0]-y[0]);for(let j=1;j<chain.length;j++)add(chain[j-1][1],chain[j][1]);
 }
 const byStart=new Map();for(const z of edges.values()){if(!byStart.has(z[0]))byStart.set(z[0],new Set());byStart.get(z[0]).add(z[1]);}
 const loops=[],max=edges.size+2;let remaining=edges.size;
 while(remaining){
   const it=[...byStart].find(x=>x[1].size);if(!it)throw Error('Unclosed floor polygon');
   const first=it[0],out=[verts.get(first)];let prev=null,from=first,to;
   for(let i=0;i<max;i++){const options=[...(byStart.get(from)||[])];
     if(!options.length)throw Error('Floor polygon edge chain mismatch');
     if(options.length===1||!prev)to=options[0];else{
       const p=verts.get(prev),q=verts.get(from),back=Math.atan2(p[1]-q[1],p[0]-q[0]);
       options.sort((a,b)=>{const turn=k=>(back-Math.atan2(verts.get(k)[1]-q[1],verts.get(k)[0]-q[0])+Math.PI*2)%(Math.PI*2);return turn(a)-turn(b);});to=options[0];
     }
     byStart.get(from).delete(to);remaining--;if(to===first)break;
     out.push(verts.get(to));prev=from;from=to;
     if(i===max-1)throw Error('Invalid floor polygon traversal');
   }
   let ring=clean(out),pass=true;while(pass&&ring.length>3){pass=false;for(let i=0;i<ring.length;i++){
     const a=ring[(i+ring.length-1)%ring.length],b=ring[i],c=ring[(i+1)%ring.length];
     if(Math.abs(cross(a,c,b))<1e-6*Math.hypot(a[0]-c[0],a[1]-c[1])){ring.splice(i,1);pass=true;break;}
   }}
   if(ring.length>=3&&Math.abs(area(ring))>1e-6)loops.push(ring);
 }
 const groups=loops.filter(r=>area(r)>0).map(o=>({o,h:[]})).sort((a,b)=>Math.abs(area(a.o))-Math.abs(area(b.o)));
 for(const hole of loops.filter(r=>area(r)<0)){const parent=groups.find(g=>hole.some(v=>pointStatus(v,g.o)===1));if(!parent)throw Error('Floor void has no host');parent.h.push(hole);}
 if(Math.abs(netArea(groups)-netArea(cells))>Math.max(.00008,netArea(cells)*2e-7))throw Error('Floor polygon union area mismatch');
 return groups;
}
export function intersectFloorParts(a,b){
 const aa=tris(parts(a)),bb=tris(parts(b)),out=[];
 for(const x of aa)for(const y of bb)if(bbTouch(x.bb,y.bb)){const p=clip(x.p,y.p);if(p.length>2&&Math.abs(area(p))>1e-6)out.push({o:p,h:[]});}
 if(Math.abs(netArea(out)-netArea(parts(a)))<.000001)return parts(a);
 return dissolve(out);
}
const netArea=ps=>ps.reduce((s,p)=>s+Math.abs(area(p.o))-p.h.reduce((k,r)=>k+Math.abs(area(r)),0),0);
const index=ps=>ps.map(p=>({...p,bb:bounds(p.o)}));
function pointStatus(p,r){let inside=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 const a=r[j],b=r[i],d=cross(a,b,p);if(Math.abs(d)<=1e-7&&p[0]>=Math.min(a[0],b[0])-E&&p[0]<=Math.max(a[0],b[0])+E&&p[1]>=Math.min(a[1],b[1])-E&&p[1]<=Math.max(a[1],b[1])+E)return 2;
 if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }return inside?1:0;}
function contains(pp,p){if(!pp)return false;for(const a of pp){const b=a.bb;if(b&&(p[0]<b[0]-E||p[1]<b[1]-E||p[0]>b[2]+E||p[1]>b[3]+E))continue;
 if(pointStatus(p,a.o)&&!a.h.some(h=>pointStatus(p,h)))return true;}return false;}
export function floorContains(h,i,p){return contains(h.levelSlabs?.[i]||((i===0)?[{o:h.ring,h:[]}]:h.slab),p);}
export function maskContains(h,i,p){return contains(h.levelMasks?.[i]||[{o:h.ring,h:[]}],p);}
export function floorIndexAt(h,y){const ys=h?.levelYs??[];if(!ys.length)return Math.max(0,Math.min((h?.levels||1)-1,Math.floor((y+.08)/(h?.stair?.rise||3.6))));
 let i=ys.length-1;while(i>0&&y+.08<ys[i])i--;return i;}
export function roofAt(h,p){const ys=h.levelYs;if(!ys)return h.height;
 for(let i=ys.length-1;i>=0;i--)if(maskContains(h,i,p))return i+1<ys.length?ys[i+1]:h.height;return NaN;}
const loc=(s,u,v)=>[s.c[0]+Math.cos(s.a)*u-Math.sin(s.a)*v,s.c[1]+Math.sin(s.a)*u+Math.cos(s.a)*v];
function flight(h,i,ys){const s=h.stair,dy=ys[i+1]-ys[i],steps=Math.max(s.steps,Math.ceil(dy/.22)),start=ys[i],end=ys[i+1];
 const L=s.run/2,entry=loc(s,-L-.20,0),exit=loc(s,L+.27,0);
 let maskFit=true;for(const f of [0,.2,.5,.8,1])for(const v of [-s.width*.47,0,s.width*.47]){
   const p=loc(s,-L+2*L*f,v);if(!maskContains(h,i,p)||!maskContains(h,i+1,p))maskFit=false;}
 return {...s,steps,rise:dy,start,end,entry,exit,maskFit,lowerLanding:floorContains(h,i,entry),upperLanding:floorContains(h,i+1,exit)};
}
// Move only an unusable virtual stair. This is an additive game hole: the old slab void
// remains subtracted. Both landings, the full width and turn space must fit every storey.
function chooseStair(h,old,relocate){
 const native=h.v8ExteriorSource,ys=h.levelYs,L=old.run/2,half=old.width/2;
 const coords=(s,u,v)=>loc(s,u,v);
 function fits(s,search){
   const verts=[];for(const u of [-L-.58,-L-.22,-L,-L*.56,0,L*.56,L,L+.29,L+.61])
     for(const v of [-(half+.20),0,half+.20])verts.push(coords(s,u,v));
   for(let i=0;i<ys.length;i++){
     if(verts.some(p=>!maskContains(h,i,p)))return false;
     // Keep landing joints and side walkarounds on slab, including legacy-hole edges.
     const sides=search?[-half-.29,half+.29]:[0];
     for(const u of [-L-.30,L+.30])for(const v of sides)
       if(!floorContains(h,i,coords(s,u,v)))return false;
     if(search)for(const u of [-L,0,L])for(const v of [-half-.43,half+.43])
       if(!floorContains(h,i,coords(s,u,v)))return false;
   }
   return true;
 }
 if(fits(old,false))return old;
 if(!relocate)return null;
 function seeded(s){
   // Do not place a new stair across an existing public virtual doorway.
   const relx=native.door.p[0]-s.c[0],relz=native.door.p[1]-s.c[1],co=Math.cos(s.a),si=Math.sin(s.a);
   const u=relx*co+relz*si,v=-relx*si+relz*co;if(Math.abs(u)<L+2&&Math.abs(v)<half+1.6)return false;
   if(!fits(s,true))return false;
   // Avoid cutting through an already open old shaft: strict geometry, not sample points.
   const rect=[coords(s,-L-.075,-half-.10),coords(s,L+.075,-half-.10),coords(s,L+.075,half+.10),coords(s,-L-.075,half+.10)];
   const areaExpect=Math.abs(area(rect));for(let i=1;i<ys.length;i++)if(netArea(intersectFloorParts(h.levelSlabs[i],[{o:rect,h:[]}]))<areaExpect-.002)return false;
   s.cut=rect;return true;
 }
 const diag=Math.hypot(h.bb[2]-h.bb[0],h.bb[3]-h.bb[1]);
 for(let rad=0;rad<diag;rad+=.80){
   const count=rad?Math.max(8,Math.ceil(rad*2*Math.PI/.90)):1;
   for(const ang of [0,Math.PI/2,-Math.PI/2,Math.PI/4,-Math.PI/4]){
    for(let j=0;j<count;j++){const turn=old.a+j*Math.PI*2/count,s={...old,a:old.a+ang,c:[old.c[0]+rad*Math.cos(turn),old.c[1]+rad*Math.sin(turn)]};
      if(seeded(s))return s;
    }
   }
 }
 return null;
}
export function applyFacadeLevels(S){
 if(S.v8FloorAudit)return S.v8FloorAudit;
 const audit={buildings:0,levels:0,flights:0,partialMasks:0,changed:[],relocated:[],liftOnly:[],holdouts:[],stairsToCheck:[],rows:[]};
 for(const h of S.layout){
   const ref=h.v8ExteriorSource||Object.freeze({...h});h.v8ExteriorSource=ref;
   const plan=levelPlan(ref),source=plan?.levels;if(!Array.isArray(source)||!source.length)throw Error('No facade floor levels: '+h.id);
   let ys=source.map(v=>Number.isFinite(v)?v:v?.y);
   if(ys.some((y,i)=>!Number.isFinite(y)||i>0&&y<=ys[i-1]+.45)||Math.abs(ys[0])>.02)throw Error('Invalid facade heights: '+h.id);
   let notes=[];if(!ref.stair&&ys.length>1){notes.push('无既有游戏楼梯：新增楼层暂保留为外观，不创建悬空楼板');ys=[0];}
   if(['L02','W01'].includes(h.id)&&ys.length>1){notes.push('通高公共空间保留单层');ys=[0];}
   const outer=[{o:ref.ring,h:[]}],shellArea=netArea(outer),oldCut=parts(ref.slab?.length?ref.slab:outer);
   const slabs=[],masks=[];let partial=0;
   for(let i=0;i<ys.length;i++){
     const raw=(typeof plan.partsFor==='function'?plan.partsFor(i):null)??(typeof plan.footprintFor==='function'?plan.footprintFor(i):null);
     const requested=parts(raw);if(!requested.length)throw Error('Missing facade footprint: '+h.id+'/F'+(i+1));
     const mask=intersectFloorParts(outer,requested), net=netArea(mask);
     if(net<.5)throw Error('Empty facade footprint: '+h.id+'/F'+(i+1));
     if(net<shellArea-Math.max(.25,shellArea*.001))partial++;
     masks.push(index(mask));slabs.push(index(i===0?mask:intersectFloorParts(oldCut,requested)));
   }
   h.levelYs=ys;h.levelMasks=masks;h.levelSlabs=slabs;h.levels=ys.length;
   const proposed=plan.roofMin??plan.roofY??plan.roofHeight??plan.height??plan.roof?.y;
   h.height=Number.isFinite(proposed)&&proposed>ys[ys.length-1]+.35?proposed:
     Math.max(ref.height,ys[ys.length-1]+(ys.length>1?ys.at(-1)-ys.at(-2):ref.height));
   h.stair=ys.length>1&&ref.stair?{...ref.stair}:null;
   if(h.stair){
     const selected=chooseStair(h,h.stair,true);
     if(selected?.cut){
       const previous=h.stair;h.stair=selected;const envelope=[{o:ref.ring,h:[selected.cut]}];
       for(let i=1;i<ys.length;i++)slabs[i]=index(intersectFloorParts(slabs[i],envelope));
       audit.relocated.push({id:h.id,flights:ys.length-1,offset:+Math.hypot(selected.c[0]-previous.c[0],selected.c[1]-previous.c[1]).toFixed(2),oldVoidRetained:true});
     }else if(!selected){audit.liftOnly.push({id:h.id,flights:ys.length-1,reason:'无共同容纳安全梯段的楼板'});notes.push('不可用旧梯已撤，待逐层游戏升降验证');h.stair=null;}
   }
   h.flights=h.stair?ys.slice(1).map((_,i)=>flight(h,i,ys)):[];
   for(const [i,f] of h.flights.entries())if(!f.maskFit||!f.lowerLanding||!f.upperLanding)audit.stairsToCheck.push({id:h.id,floor:i+1,maskFit:f.maskFit,lower:f.lowerLanding,upper:f.upperLanding});
   if(h.levels!==ref.levels||ys.some((y,i)=>Math.abs(y-i*(ref.stair?.rise||3.6))>.015))audit.changed.push(h.id);
   if(notes.length)audit.holdouts.push({id:h.id,notes});audit.buildings++;audit.levels+=ys.length;audit.flights+=h.flights.length;audit.partialMasks+=partial;
   audit.rows.push({id:h.id,ys:[...ys],peak:h.height,partial,oldLevels:ref.levels,area:slabs.map(p=>Math.round(netArea(p)*100)/100),notes,
     planReason:plan.reason??null,planHoldouts:plan.holdouts??[]});
 }
 S.v8FloorAudit=audit;return audit;
}
