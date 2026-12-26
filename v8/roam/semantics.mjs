import {GUIYUAN_TABLES} from '../../v9/dining/guiyuan.mjs';
import {sharedDining45} from '../../v9/dining/circleHall45.mjs';
import {attachZone34} from '../../volume34.mjs';
import {auditorium28,gymnasium28} from '../kit/venues28.mjs';
import {standRails} from '../kit/stand-rails.mjs';
import {publicEnvelope} from '../kit/public-shell.mjs';
// Public sample-room coordinates only. Independent, reversible V8 RC1 art / roaming metadata.
import {buildInteriorSpecimen} from '../kit/specimens.mjs';
function variantId(v){if(v&&typeof v==='object')v=v.id||v.variant||v.building||v.name||'';return /N13|long|rect|长条|长凳/i.test(String(v||''))?'N13':'C01'}
const DIMS={library:[15.8,11.4,3.36,-2.03],hall:[25,25,9.70,0],gym:[42,33,11.50,0],canteen:[18.3,13.8,3.36,.65]};
export function finishForRoam(T,group,kind,variant){
 const id=variantId(variant),g=buildInteriorSpecimen(T,kind,{roam:true,variant:kind==='canteen'?id:kind}),H=DIMS[kind][2];if(group?.isObject3D){g.position.copy(group.position);g.quaternion.copy(group.quaternion);g.scale.copy(group.scale)}
 g.userData.placementProfile={...g.userData.placementProfile,actualTop:H+.002};g.userData.ceilingGroup='V8_ROAM_CEILING';g.userData.semanticVariant=kind==='canteen'?id:kind;attachZone34(T,g);return g;
}
export function publicFeatures(kind,variant){
 if(!DIMS[kind])throw Error('Unknown public room kind '+kind);
 const [W,D,H,baseAxis]=DIMS[kind],v=variantId(variant),axis=kind==='canteen'&&v==='N13'?-.4:baseAxis,colliders=[],supports=[],seats=[],visualSeats=[];
 const box=(id,x,z,w,d,y0,y1,yaw=0)=>{colliders.push({id,shape:'box',x,z,w,d,y0,y1,yaw});return id};
 const cir=(id,x,z,r,y0,y1)=>{colliders.push({id,shape:'circle',x,z,r,y0,y1});return id};
 const sup=(id,x,z,w,d,y,baseY=0)=>supports.push({id,shape:'box',x,z,w,d,y,baseY});
 const seat=(id,x,z,y,yaw,floorY,colliderId,exits,label)=>visualSeats.push({id,x,z,y,yaw,floorY,colliderId,exits,label});
 const shell=publicEnvelope(kind,kind==='canteen'?v:kind);for(const c of shell.boxes)box(c.id,c.x,c.z,c.w,c.d,c.y-c.h/2,c.y+c.h/2);
 box('room-ceiling',0,0,W,D,H-.082,H+.003);sup('ground',0,0,W,D,kind==='gym'?.024:0);
 if(kind==='library'){
  for(let [j,x,z,l,h]of[[1,-4.68,.92,3.05,2.14],[2,-4.66,-1.51,3.06,2.14],[3,-3.46,-4.48,5.30,2.14]])box('bookcase-'+j,x,z,l,.76,0,h);
  cir('inclined-column',-6.20,-3.16,.415,0,3.34);
  for(let [k,cx,cz]of[[1,2.05,2.34],[2,2.32,-1.42]]){
   box('reading-table-'+k,cx,cz,4.36,1.36,0,.805);
   for(let j=0;j<3;j++)for(let s of [-1,1]){let id='reading-'+k+'-'+j+'-'+(s>0?'s':'n'),x=cx+[-1.41,0,1.41][j],z=cz+s*1.06,b=box(id,x,z,.49,.48,0,.892);seat(id,x,z,.4815,s>0?0:Math.PI,0,b,[[x,z+s*.74],[x+.71,z+s*.43],[x-.71,z+s*.43]],'阅览椅')}
  }
  for(const i of [1,4]){const a=-.94+i*.31,x=-5.82+(i<3?-.26:.26)+1.13*Math.sin(a),z=3.74+.97*Math.cos(a);
    const b=box('lounge-module-'+i,x,z,1.14,.78,0,.83,a);const X=x-.94*Math.sin(a),Z=z-.94*Math.cos(a);seat('lounge-'+i,x,z,.565,a,0,b,[[X,Z],[X-.30,Z-.22],[X+.30,Z-.22]],'弧形休闲座')}
 }
 if(kind==='hall')auditorium28(null,{box,seat,sup});
 if(kind==='gym')gymnasium28(null,{box,seat,sup});
 if(kind==='canteen'){
  if(v==='N13'){box('tray-return',7.10,2.80,2.03,1.03,0,2.21);box('tray-trolley',6.33,4.44,1.23,.61,0,1.065);
  for(let [i,x]of[[-1,-5.3],[0,-1.68],[1,2.05]])box('serving-hatch-'+i,x,-6.44,3.33,.48,1.24,1.43);}
  if(v==='N13'){box('long-serving-counter',-.64,-3.72,12.08,1.52,0,1.72);
   for(let [i,x,z]of[[1,-4.45,.73],[2,3.05,.73],[3,-4.45,4.04],[4,3.05,4.04]]){box('long-table-'+i,x,z,4.55,1.03,0,.813);
    for(let s of [-1,1]){let bz=z+s*.86,b=box('bench-'+i+'-'+s,x,bz,4.31,.41,0,.495);
     for(let j=0;j<3;j++){let xx=x+[-1.30,0,1.30][j],id='bench-seat-'+i+'-'+s+'-'+j;seat(id,xx,bz,.495,s>0?0:Math.PI,0,b,[[xx,bz+s*.72],[xx-.32,bz+s*.79],[xx+.32,bz+s*.79]],'餐厅长凳')}}
   }
  }else{ sharedDining45(null,{box,seat});
   box('square-pier-a',-3.78,-1.57,.61,.61,0,3.35);box('square-pier-b',4.73,-1.62,.61,.61,0,3.35); // Named Guiyuan dining-room study: no inferred central serving island or phantom collision.
   for(const [index,[x,z]] of GUIYUAN_TABLES.entries()){const i=index+1;box('meal-table-'+i,x,z,2.15,.95,0,.814);
    for(let s of [-1,1])for(let t of [-1,1]){let xx=x+s*.55,zz=z+t*.86,id='meal-chair-'+i+'-'+s+'-'+t,b=box(id,xx,zz,.48,.48,0,.891);
     seat(id,xx,zz,.4815,t>0?0:Math.PI,0,b,[[xx,zz+t*.72],[xx+s*.70,zz+t*.36],[xx+s*.72,zz],[xx+s*.76,zz+t*.62]],'餐椅')}}
  }
 }
 standRails(kind,null,box);
 // Verify candidate exits in this art room. 0.33 local metres also covers a 0.30m avatar at the minimum planned 0.94 scale.
 const blocked=(a,x,z,feet,r)=>{if(feet>=a.y1-.01||feet+1.70<=a.y0+.01)return false;
 const dx=x-a.x,dz=z-a.z;if(a.shape==='circle')return dx*dx+dz*dz<(a.r+r)*(a.r+r);
 const yaw=a.yaw||0,c=Math.cos(yaw),s=Math.sin(yaw),u=dx*c-dz*s,v=dx*s+dz*c,ex=Math.max(0,Math.abs(u)-a.w/2),ez=Math.max(0,Math.abs(v)-a.d/2);return ex*ex+ez*ez<r*r};
 for(let st of visualSeats){let passed=st.exits.filter(([x,z])=>Math.abs(x)<W/2-.33&&z>-D/2+.33&&z<D/2-.10&&!colliders.some(a=>blocked(a,x,z,st.floorY,.325)));
 if(!passed.length)for(let r of [.78,1.02,1.28])for(let k=0;k<16;k++){let a=k*Math.PI/8,x=st.x+r*Math.cos(a),z=st.z+r*Math.sin(a);if(Math.abs(x)<W/2-.34&&z>-D/2+.34&&z<D/2-.10&&!colliders.some(sh=>blocked(sh,x,z,st.floorY,.325)))passed.push([x,z])}
 if(passed.length)seats.push({...st,exits:passed.slice(0,7)})}
 return {kind,variant:kind==='canteen'?v:kind,bounds:[-W/2,-D/2,W/2,D/2],entrance:{x:axis,z:D/2,y:0,forward:[0,-1]},colliders,seats,supports,visibleSeatCount:visualSeats.length,filteredSeatCount:visualSeats.length-seats.length,scope:'Public art specimen coordinates only; not a campus floorplan'};
}
