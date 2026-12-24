// V8 RC1 | local game-room placement. This places a fictional art kit at an existing
// GAME portal; it does not describe an actual building interior or an on-site route.
const TYPES={L01:'library',L02:'hall',W01:'gym',C01:'canteen',N13:'canteen'};
const SPEC={
  library:{w:15.8,d:11.4,h:4.6,axis:-1.25,endZ:-1.2},
  hall:{w:25,d:25,h:9.7,axis:0,endZ:-6.55},
  gym:{w:42,d:33,h:11.5,axis:0,endZ:1.97},
  canteen:{w:18.3,d:13.8,h:5.1,axis:.65,endZ:.95}
};
const V=(x,z)=>[x,z], add=(p,q,t=1)=>V(p[0]+q[0]*t,p[1]+q[1]*t);
const sub=(p,q)=>V(p[0]-q[0],p[1]-q[1]);
const norm=p=>Math.hypot(...p),dot=(p,q)=>p[0]*q[0]+p[1]*q[1];
const fin=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
const area=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-p[1]*q[0]},0)/2;
function inside(p,ring){let ok=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])ok=!ok;
}return ok}
function dSeg(p,a,b){const u=sub(b,a),v=sub(p,a),t=Math.max(0,Math.min(1,dot(v,u)/(dot(u,u)||1)));return norm(sub(v,V(t*u[0],t*u[1])))}
function segGap(a,b,c,d){const s1=cross(a,b,c),s2=cross(a,b,d),s3=cross(c,d,a),s4=cross(c,d,b);
  if(s1*s2<0&&s3*s4<0)return 0;return Math.min(dSeg(a,c,d),dSeg(b,c,d),dSeg(c,a,b),dSeg(d,a,b));}
function edges(p){return p.map((a,i)=>[a,p[(i+1)%p.length]])}
function edgeGap(A,B,limit=Infinity){let low=Infinity;for(const [a,b] of A)for(const [c,d] of B){
  low=Math.min(low,segGap(a,b,c,d));if(low<limit&&Number.isFinite(limit))return low;}return low}
function pathBlocked(path,st,stEdges,clear=.40){if(!st)return false;return path.some(p=>inside(p,st))||edgeGap(path.slice(1).map((b,i)=>[path[i],b]),stEdges,clear)<clear}
function stairRect(h){const s=h.stair;if(!s)return null;if(!fin(s.c)||![s.run,s.width,s.a].every(Number.isFinite))throw Error('Invalid game stair');
  const X=[Math.cos(s.a),Math.sin(s.a)],Z=[-X[1],X[0]],U=s.run*.5+1.1,V=s.width*.5+.7;
  return [[-U,-V],[U,-V],[U,V],[-U,V]].map(([u,v])=>add(add(s.c,X,u),Z,v))}
function frame(yaw,scalar,center){const c=Math.cos(yaw),s=Math.sin(yaw);
  return {toWorld(x,z){return V(center[0]+(x*c+z*s)*scalar,center[1]+(-x*s+z*c)*scalar)},
    toLocal(x,z){const X=(x-center[0])/scalar,Z=(z-center[1])/scalar;return V(X*c-Z*s,X*s+Z*c)}}}
function rect(bounds,fn){const [x0,z0,x1,z1]=bounds;return [[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(p=>fn(...p))}
function reported(key,profile){return Number.isFinite(profile[key])?profile[key]:undefined}
export function planPublicPlacement(h, profile={}){
  const kind=profile.kind||TYPES[h?.id],spec=SPEC[kind],r=h?.ring,d=h?.door;
  if(!spec||!Array.isArray(r)||r.length<3||!r.every(fin)||Math.abs(area(r))<.001||!fin(d?.p)||!fin(d?.n)||norm(d.n)<.5)
    return {ok:false,reason:'missing-or-invalid-game-geometry',kind};
  const bounds=profile.bounds||[-spec.w*.5-.19,-spec.d*.5-.19,spec.w*.5+.19,spec.d*.5+.19];
  if(bounds.length!==4||!bounds.every(Number.isFinite)||bounds[2]<=bounds[0]||bounds[3]<=bounds[1])return {ok:false,reason:'invalid-local-room-bounds',kind};
  const axis=reported('entranceX',profile)??spec.axis,front=reported('openFrontZ',profile)??spec.d*.5;
  const endZ=reported('endZ',profile)??spec.endZ;
  const n=V(d.n[0]/norm(d.n),d.n[1]/norm(d.n)), tangent=V(-n[1],n[0]),yaw0=Math.atan2(-n[0],-n[1]);
  const wallEdges=edges(r),st=stairRect(h),stEdges=st?edges(st):[],floorY=.035,skin=.48,approachWidth=.44,anchor=add(d.p,n,.85);
  if(!inside(anchor,r))return {ok:false,reason:'legacy-game-portal-normal-not-inward',kind};
  const rows=[];for(const gap of [1.35,2.1,3.2,4.6,6.5,9,12,16,20,25])for(const turn of [0,12,-12,24,-24,40,-40,60,-60,90,-90])
   for(const shift of [0,1.2,-1.2,2.7,-2.7,4.6,-4.6,7,-7,10,-10]){if(Math.abs(shift)>gap*.75+.03)continue;
    rows.push({gap,turn,shift,cost:gap+Math.abs(turn)*.065+Math.abs(shift)*1.25})}
  // Fit the broad field across the rotated crown inside the existing footprint.
  if(h.id==='W01')rows.push({gap:36,turn:-28,shift:-3.6,cost:.30});
  // Align the game reading room with the outer doorway. Test the tighter
  // offset against the unmodified artwork, shell, stair and landing limits.
  if(h.id==='L01')rows.push({gap:2.1,turn:0,shift:.78,cost:.31});
  rows.sort((a,b)=>a.cost-b.cost);
  // Human-scale first; no room ever grows to fill an oversized game shell.
  for(const scale of [1,.97,.94])for(const {gap,turn,shift} of rows){
    const minGap27=({L02:6.5,W01:25,N13:6.5})[h.id]||0;
    if(gap<minGap27)continue;
    const entry=add(add(d.p,n,gap),tangent,shift),yaw=yaw0+turn*Math.PI/180;
    const origin=sub(entry,frame(yaw,scale,[0,0]).toWorld(axis,front)), F=frame(yaw,scale,origin);
    const footprint=rect(bounds,F.toWorld),boxEdges=edges(footprint);
    if(!footprint.every(p=>inside(p,r))||!inside(origin,r)||edgeGap(boxEdges,wallEdges,skin)<skin)continue;
    if(st&&(footprint.some(p=>inside(p,st))||st.some(p=>inside(p,footprint))||edgeGap(boxEdges,stEdges,.12)<.12))continue;
    const lip=F.toWorld(axis,front+.30),approach=[anchor,lip,entry],inner=F.toWorld(axis,front-.9);
    const as=approach.slice(1).map((b,i)=>[approach[i],b]);
    if(!approach.every(p=>inside(p,r))||edgeGap(as,wallEdges,approachWidth)<approachWidth||pathBlocked([...approach,inner],st,stEdges,approachWidth))continue;
    const localTrail=kind==='hall'?[[axis,front],[axis,11.68],[4.54,11.68],[4.54,-6.55],[0,-6.55]]:[[axis,front],[axis,front-.9],[axis,(front+endZ)/2],[axis,endZ]];
    const worldTrail=localTrail.map(p=>F.toWorld(...p)), startOutside=add(d.p,n,-1.35);
    const cap=h.stair&&h.levels>1?h.stair.rise-.15-floorY:Number.isFinite(h.height)?h.height-.15-floorY:Infinity;
    const top=(reported('actualTop',profile)??spec.h)*scale,headroomFits=top<=cap+.011;
    const containsWorld=(x,z,margin=0)=>{const p=F.toLocal(x,z),m=margin/scale;return p[0]>=bounds[0]-m&&p[0]<=bounds[2]+m&&p[1]>=bounds[1]-m&&p[1]<=bounds[3]+m};
    return {ok:true,kind,id:h.id,scale,yaw,center:origin,footprint,entry,entryLocal:[axis,front],floorY,
      ...F,containsWorld,approachWorld:[startOutside,[...d.p],...approach],bounds:[...bounds],
      containsApproach(x,z,margin=.63){const p=[x,z];return [[d.p,anchor],...as].some(([a,b])=>dSeg(p,a,b)<=margin)},
      headroomFits,headroomLimit:cap,artHeight:top,clearanceToOuterGameWalls:edgeGap(boxEdges,wallEdges),
      qa:{scope:'仅虚构游戏样板；不是现场路线',entranceLocal:[axis,front],endpointLocal:[axis,endZ],endpointWorld:worldTrail.at(-1),
          roomPathLocal:localTrail,roomPathWorld:worldTrail,pathWorld:[startOutside,[...d.p],anchor,lip,...worldTrail]},
      notice:!headroomFits?'当前顶饰超出游戏首层净高；应使用低顶专版，不自动压扁窗灯':(h.stair&&h.levels>1?'仅适配游戏首层，不代表实地点位或楼层':'游戏通高样板，未按实地测量')};
  }
  return {ok:false,id:h.id,kind,reason:'no-contained-human-scale-game-room',notice:'保留游戏外壳与原入口，未强行塞入过大的样板。'};
}
function localGeometryBounds(T,group){
  const bb=new T.Box3().makeEmpty(),inv=new T.Matrix4(),rel=new T.Matrix4();group.updateWorldMatrix(true,true);
  inv.copy(group.matrixWorld).invert();group.traverse(m=>{const g=m.isMesh&&m.geometry;if(!g||m.userData?.ignoreRoomBounds)return;
    const geo=g.boundingBox?g.boundingBox.clone():new T.Box3().setFromBufferAttribute(g.getAttribute('position'));
    if(!geo.isEmpty())bb.union(geo.applyMatrix4(rel.multiplyMatrices(inv,m.matrixWorld)))});
  return bb.isEmpty()?null:bb;
}
/** Deterministic plan + apply only to the caller's new group. No scene, renderer, model
 * data, V7 collisions or shared geometries are edited. Root must be unparented, or under
 * an identity world-space gameplay layer. Returns [x,z] transforms, never [x,y,z]. */
export function fitPublicRoom(T,h,group){
  if(!T||!group?.isGroup)throw new TypeError('fitPublicRoom requires THREE and a Group');
  const box=localGeometryBounds(T,group),profile=group.userData?.placementProfile||{};
  const plan=planPublicPlacement(h,{...profile,kind:group.userData.kind||TYPES[h?.id],
    ...(box?{bounds:[box.min.x,box.min.z,box.max.x,box.max.z],actualTop:box.max.y}:{})});
  if(!plan.ok)return {...plan,root:group,object3D:group,placed:false};
  group.position.set(plan.center[0],plan.floorY,plan.center[1]);group.rotation.set(0,plan.yaw,0);group.scale.setScalar(plan.scale);
  group.updateMatrix();group.updateWorldMatrix(true,true);
  return {...plan,root:group,object3D:group,placed:true};
}
