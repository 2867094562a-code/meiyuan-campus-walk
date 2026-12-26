// Public illustrative rooms only. Coordinates are scene metres. No scene or DOM mutation.
// Synchronous factory: rooms' placement.root/object3D transforms must be final at creation.
const R=.30, STAND=1.72, STEP=.24, DOWN=.33, REACH=1.70, EPS=1e-5;
const clamp=(a,lo,hi)=>Math.max(lo,Math.min(a,hi));
const good=Number.isFinite;
const d2=(ax,az,bx,bz)=>(ax-bx)**2+(az-bz)**2;
function n(v,where){if(!good(v))throw new Error('V8 interaction: invalid '+where);return v;}
function segmentD2(px,pz,a,b){
  const dx=b[0]-a[0], dz=b[1]-a[1], den=dx*dx+dz*dz;
  const t=den?clamp(((px-a[0])*dx+(pz-a[1])*dz)/den,0,1):0;
  return d2(px,pz,a[0]+t*dx,a[1]+t*dz);
}
function hit(sh,x,z,r){
  if(x<sh.l-r||x>sh.r+r||z<sh.f-r||z>sh.b+r)return false;
  if(sh.circle)return d2(x,z,sh.cx,sh.cz)<=(sh.rad+r)**2;
  let pos=false,neg=false,near=false; const pts=sh.points;
  for(let j=0,i=pts.length-1;j<pts.length;i=j++){
    const a=pts[i],b=pts[j],s=(b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]);
    if(s>EPS)pos=true;else if(s < -EPS)neg=true;
    if(r>0&&!near&&segmentD2(x,z,a,b)<r*r)near=true;
  }
  return !(pos&&neg)||near;
}

export function createPublicInteraction(T,rooms){
  const indices=[], mappedSeats=[], mappedById=new Map();
  let seating=null, activePhy=null;
  const vr=new T.Vector3();
  for(const room of rooms){
    const placement=room.placement||{}, root=placement.root||placement.object3D;
    if(!root?.isObject3D)throw new Error('V8 '+room.id+': placement.root/object3D required');
    root.updateWorldMatrix(true,false);
    const mat=root.matrixWorld.clone(), e=mat.elements;
    if(Math.max(Math.abs(e[1]),Math.abs(e[9]),Math.abs(e[4]),Math.abs(e[6]))>1e-5||e[5]<=0)
      throw new Error('V8: public rooms require upright transforms');
    const P=(x,y,z)=>{vr.set(x,y,z).applyMatrix4(mat);return [vr.x,vr.y,vr.z];};
    const toY=y=>e[13]+e[5]*y;
    const gx=Math.hypot(e[0],e[2]),gz=Math.hypot(e[8],e[10]); 
    if(Math.min(gx,gz)<1e-6)throw new Error('V8: degenerate placement');
    const f=room.features||{}, I={id:room.id,building:room.h?.id??room.id,kind:room.kind,
      solids:[],supports:[],seats:[],l:Infinity,r:-Infinity,f:Infinity,b:-Infinity};
    const expand=(l,r,f,b)=>{I.l=Math.min(I.l,l);I.r=Math.max(I.r,r);I.f=Math.min(I.f,f);I.b=Math.max(I.b,b);};
    function shape(a,k,support){
      const x=n(a.x,'x'), z=n(a.z,'z'), ang=a.yaw??0, co=Math.cos(ang),si=Math.sin(ang);
      const top=toY(n(support?a.y:a.y1,'top')), low=support?-Infinity:toY(n(a.y0,'bottom'));
      if(!support&&top<=low)throw new Error('V8 invalid vertical bounds '+room.id+'/'+a.id);
      const s={id:a.id??k,top,low,foot:toY(a.baseY??0),l:Infinity,r:-Infinity,f:Infinity,b:-Infinity};
      const pts=[];
      if(a.shape==='circle'){
        const radius=n(a.r,'r');if(radius<=0)throw new Error('V8 circle radius');
        const c=P(x,0,z);
        // Under uniform scale a true circle; under unequal scale use circumscribed ellipse polygon.
        if(Math.abs(gx-gz)<=1e-5&&Math.abs(e[0]*e[8]+e[2]*e[10])<1e-5){
          s.circle=true;s.cx=c[0];s.cz=c[2];s.rad=radius*gx;
          s.l=s.cx-s.rad;s.r=s.cx+s.rad;s.f=s.cz-s.rad;s.b=s.cz+s.rad;
        }else{
          const steps=16,rr=radius/Math.cos(Math.PI/steps);
          for(let i=0;i<steps;i++){const t=(i+.5)*2*Math.PI/steps,v=P(x+Math.cos(t)*rr,0,z+Math.sin(t)*rr);pts.push([v[0],v[2]]);}
        }
      }else if((a.shape??'box')==='box'){
        const w=n(a.w,'w')/2,d=n(a.d,'d')/2;
        if(w<=0||d<=0)throw new Error('V8 nonpositive box '+k);
        for(const [u,v] of [[-w,-d],[w,-d],[w,d],[-w,d]]){
          const p=P(x+co*u+si*v,0,z-si*u+co*v);pts.push([p[0],p[2]]);
        }
      }else throw new Error('V8 unknown shape '+a.shape);
      if(pts.length){s.points=pts;for(const [u,v] of pts){s.l=Math.min(s.l,u);s.r=Math.max(s.r,u);s.f=Math.min(s.f,v);s.b=Math.max(s.b,v);}}
      expand(s.l,s.r,s.f,s.b);return s;
    }
    for(const [i,a] of (f.colliders||[]).entries())I.solids.push(shape(a,'object-'+i,false));
    for(const [i,a] of (f.supports||[]).entries())I.supports.push(shape(a,'support-'+i,true));
    for(const a of f.seats||[]){
      const x=n(a.x,'seat.x'),z=n(a.z,'seat.z'),y=n(a.y,'seat.y'),ang=a.yaw??0;
      const p=P(x,y,z),front=P(x-Math.sin(ang),y,z-Math.cos(ang)),id=String(a.id);
      if(a.id==null||mappedById.has(room.id+'/'+id))throw new Error('V8 duplicate/missing seat '+room.id+'/'+id);
      const floorY=toY(a.floorY??y-.45), seat={id,roomId:room.id,kind:room.kind,label:a.label||'座位',
        x:p[0],y:p[1],z:p[2],floorY, yaw:Math.atan2(p[0]-front[0],p[2]-front[2]),
        colliderId:String(a.colliderId??a.id),room:I,exits:[]};
      for(const ex of a.exits||[]){
        if(!Array.isArray(ex)||ex.length!==2||!ex.every(good))throw new Error('V8: seat exits must be [x,z]');
        const q=P(ex[0],0,ex[1]);seat.exits.push([q[0],q[2]]);
      }
      I.seats.push(seat);mappedSeats.push(seat);mappedById.set(room.id+'/'+id,seat);
      expand(seat.x-REACH,seat.x+REACH,seat.z-REACH,seat.z+REACH);
    }
    if(I.l<I.r)indices.push(I);
  }
  const near=(q,x,z,pad=R)=>x>=q.l-pad&&x<=q.r+pad&&z>=q.f-pad&&z<=q.b+pad;
  const any=(x,z,pad)=>indices.some(q=>near(q,x,z,pad));
  function solid(x,z,y,H,skip=null){
    for(const I of indices)if(near(I,x,z))for(const s of I.solids){
      if(skip&&I===skip.room&&String(s.id)===skip.colliderId)continue;
      if(y<s.top-.009&&y+H>s.low+.015&&hit(s,x,z,R))return true;
    }
    return false;
  }
  function riser(x,z,y,H){
    for(const I of indices)if(near(I,x,z))for(const s of I.supports)
      if(y<s.top-.009&&y+H>s.foot+.015&&hit(s,x,z,0))return true;
    return false;
  }
  function surf(x,z,y,base){
    const cap=y+STEP, f=base.support([x,z],y);
    let h=f;
    for(const I of indices)if(near(I,x,z)) {
      for(const s of I.supports)if(s.top>h&&s.top<=cap+.006&&hit(s,x,z,0))h=s.top;
      // Furniture tops allow a jump landing instead of trapping a descending capsule.
      // A person standing on the floor cannot step onto high furniture.
      for(const s of I.solids)if(s.top>h&&s.top<=cap+.006&&hit(s,x,z,R-.004))h=s.top;
    }
    return h;
  }
  function wrapPhysics(base){
    const wrapped={...base,
      blocked:(p,y,H=STAND)=>solid(p[0],p[1],y,H)||riser(p[0],p[1],y,H)||base.blocked(p,y,H),
      support:(p,y)=>any(p[0],p[1],R)?surf(p[0],p[1],y,base):base.support(p,y),
      move(st,dx,dz){
        // A stationary frame still needs the room's support and collision rules.
        // Falling back to the structural slab would sink a standing player
        // through the finish exposed by the same room's support() call.
        const dist=Math.hypot(dx,dz);if(!any(st.x,st.z,dist+R))return base.move(st,dx,dz);
        const count=Math.max(1,Math.ceil(dist/.095)), ax=dx/count,az=dz/count;
        const attempt=(x,z)=>{
          const val=surf(x,z,st.y,base);
          const drop=st.y-val, H=st.bodyHeight??STAND;
          if(val>st.y+STEP+.001||wrapped.blocked([x,z],Math.max(st.y,val),H))return false;
          if(drop>DOWN+.001){
            // Walking off a low tabletop can start a real fall. Preserve the original
            // no-drop rule at legacy stairs/open slabs and tall gallery platforms.
            const native=base.support([st.x,st.z],st.y), landing=base.support([x,z],st.y);
            if(drop>1.05||st.y-native<=DOWN||Math.abs(landing-native)>DOWN||
                Math.abs(surf(st.x,st.z,st.y,base)-st.y)>.035||wrapped.blocked([x,z],val,H))return false;
            st.x=x;st.z=z;st.air=true;st.vy=0;return true;
          }
          st.x=x;st.z=z;st.y=val;return true;
        };
        for(let i=0;i<count&&!st.air;i++)if(!attempt(st.x+ax,st.z+az)){if(ax)attempt(st.x+ax,st.z);if(az&&!st.air)attempt(st.x,st.z+az);}
        return st;
      },
      airMove(st,dx,dz){
        const dist=Math.hypot(dx,dz);if(!dist||!any(st.x,st.z,dist+R))return base.airMove(st,dx,dz);
        const count=Math.max(1,Math.ceil(dist/.072)), ax=dx/count,az=dz/count;
        const clear=(x,z)=>!wrapped.blocked([x,z],st.y,st.bodyHeight??STAND);
        for(let i=0;i<count;i++){const x=st.x+ax,z=st.z+az;if(clear(x,z)){st.x=x;st.z=z;}else{if(ax&&clear(x,st.z))st.x=x;if(az&&clear(st.x,z))st.z=z;}}
        return st;
      }
    };
    Object.defineProperty(wrapped,'publicBase',{value:base});
    activePhy=wrapped;return wrapped;
  }
  function sameRoom(seat,x,z,base){
    return !base.locate||base.locate([x,z])?.id===seat.room.building;
  }
  function seatPose(seat){
    return {roomId:seat.roomId,id:seat.id,kind:seat.kind,label:seat.label,yaw:seat.yaw};
  }
  function segment(seat,x,z,y,phy){ // Only the seat's own hull may be crossed.
    const base=phy.publicBase||phy, d=Math.hypot(seat.x-x,seat.z-z), steps=Math.max(1,Math.ceil(d/.13));
    for(let i=1;i<=steps;i++){
      const t=i/steps, sx=x+(seat.x-x)*t,sz=z+(seat.z-z)*t,sy=y+(seat.floorY-y)*t;
      if(!sameRoom(seat,sx,sz,base)||base.blocked([sx,sz],sy,1.15)||riser(sx,sz,sy+.10,1.05)||solid(sx,sz,sy,1.15,seat))return false;
    }
    return true;
  }
  function closest(st,phy){
    if(!phy||st.air||st.slideLeft>0)return null;
    const base=phy.publicBase||phy;let best=null,md=REACH*REACH;
    for(const I of indices){if(!near(I,st.x,st.z,0))continue;
      for(const s of I.seats){
        const d=d2(st.x,st.z,s.x,s.z);
        if(d>md||Math.abs(st.y-s.floorY)>.32||!sameRoom(s,st.x,st.z,base))continue;
        if(!segment(s,st.x,st.z,st.y,phy)||base.blocked([s.x,s.z],s.y,.91)||solid(s.x,s.z,s.y,.91,s))continue;
        best=s;md=d;
      }
    }
    return best?{s:best,distance:Math.sqrt(md)}:null;
  }
  function nearest(st,phy=activePhy){
    if(seating)return {...seatPose(seating.s),distance:0,seated:true};
    const m=closest(st,phy);return m?{...seatPose(m.s),distance:m.distance,seated:false}:null;
  }
  function idle(st){
    st.air=false;st.vy=0;st.runTime=0;st.slideLeft=0;st.slideX=0;st.slideZ=0;st.crouched=false;
  }
  function seatedPose(st,s){idle(st);st.x=s.x;st.z=s.z;st.y=s.y;st.eyeHeight=.77;st.bodyHeight=.91;st.action='坐下';}
  function tryInteract(st,phy=activePhy){
    if(!phy)return {ok:false,seated:!!seating,reason:'missing-physics'};
    if(!seating){
      const m=closest(st,phy);if(!m)return {ok:false,seated:false,reason:'no-reachable-seat'};
      const s=m.s; seating={s,origin:[st.x,st.z,st.y]};seatedPose(st,s);
      return {...seatPose(s),ok:true,seated:true,reason:'sat'};
    }
    const {s,origin}=seating,base=phy.publicBase||phy;
    const pts=[[origin[0],origin[1]],...s.exits];
    for(const dist of [.78,1.02,1.28])for(const offset of [0,Math.PI/2,-Math.PI/2,Math.PI,.78,-.78,2.35,-2.35])
      pts.push([s.x-Math.sin(s.yaw+offset)*dist,s.z-Math.cos(s.yaw+offset)*dist]);
    for(const [x,z] of pts){
      if(Math.hypot(x-s.x,z-s.z)>REACH+.1||!sameRoom(s,x,z,base))continue;
      const fy=phy.support([x,z],s.floorY+.03);
      if(Math.abs(fy-s.floorY)>.32||phy.blocked([x,z],fy,STAND)||!segment(s,x,z,fy,phy))continue;
      seating=null;idle(st);Object.assign(st,{x,z,y:fy,bodyHeight:STAND,eyeHeight:1.64,action:'站立'});
      return {roomId:s.roomId,id:s.id,ok:true,seated:false,reason:'stood'};
    }
    return {roomId:s.roomId,id:s.id,ok:false,seated:true,reason:'no-safe-exit'};
  }
  function step(st,cmd,dt,baseMotor,phy=activePhy){
    if(!seating)return baseMotor(phy,st,cmd,dt);
    seatedPose(st,seating.s);st._jump=!!cmd.jump;st._crouch=!!cmd.crouch;return st;
  }
  const inspect=()=>({rooms:indices.map(q=>({id:q.id,kind:q.kind,solids:q.solids.length,supports:q.supports.length,seats:q.seats.length})),
    seats:mappedSeats.map(s=>({...seatPose(s),x:s.x,z:s.z,y:s.y,floorY:s.floorY,exits:s.exits.map(p=>[...p])}))});
  return {wrapPhysics,step,nearest,tryInteract,isSeated:()=>!!seating,inspect,
    blocked:(p,y,H=STAND)=>activePhy.blocked(p,y,H),support:(p,y)=>activePhy.support(p,y)};
}
