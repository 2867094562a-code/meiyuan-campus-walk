import fs from'node:fs';import path from'node:path';import{pathToFileURL as U}from'node:url';const root=process.argv[2],u=f=>U(path.join(root,f)),T=await import(u('site/vendor/three.module.js')),{createPublicInteraction:C}=await import(u('site/v8/roam/interaction.mjs')),{buildDormSuite:B}=await import(u('site/v9/dorm/suite.mjs'));
const R={pass:true,scope:'Fictional local suites only. Door collision tested open/closed with the authored actual hinge pivots. Bed access tests check approach and reclined head clearance; network/animation integration is separate.',cases:[]},base={blocked:()=>false,support:()=>0,locate:()=>({id:'test'}),move:(s,dx,dz)=>Object.assign(s,{x:s.x+dx,z:s.z+dz})};
for(const [role,W,D,H,xB] of [['student',4.8,8.4,2.8,0],['student',5.8,9,3.09,.14],['student',6.0,9.2,3.10,-.23],['teacher',4.8,5.2,2.52,0],['teacher',5.4,6.4,3.10,-.16]]){
 const o=B(T,{variant:role,width:W,depth:D,ceilingHeight:H,balcony:{aisleX:xB,depth:1.16}}),r=o.features,g=o.group,b=new T.Box3().setFromObject(g);
 const u={role,W,D,H,seats:r.seats.length,beds:r.beds.length,doors:r.doors.length,frameWidths:r.doors.map(d=>d.width),reachableChairs:0,reachableBeds:0,layClear:0,ringGaps:0,balconyWalkReturn:false,entryClosedBlocks:false,balconyClosedBlocks:false,movingLeaves:r.doors.filter(d=>d.leaf.parent===g&&d.hinge[1]===0).length,spills:Math.max(0,-W/2-b.min.x,b.max.x-W/2,-D/2-b.min.z,b.max.z-D/2,b.max.y-H),triangleCount:0,issues:[]};
 g.traverse(m=>{if(m.geometry)u.triangleCount+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3});
 const features=(closed)=>({...r,colliders:[...r.colliders,...r.doors.map(d=>d.colliderAt(closed.has(d.id)?d.closedYaw:d.openYaw))]});
 function make(clos=[]){const it=C(T,[{id:'test',kind:'suite',h:{id:'test'},features:features(new Set(clos)),placement:{root:g}}]);return[it,it.wrapPhysics(base)]}
 const [I,phy]=make(),st=()=>({x:0,z:D/2+.38,y:0,bodyHeight:1.72,air:false,slideLeft:0});
 function go(ph,s,x,z){ph.move(s,x-s.x,z-s.z);return Math.hypot(s.x-x,s.z-z)<.032&&!s.air}
 const enter=(ph,s)=>go(ph,s,0,D/2-.45);function route(ph,s,x,z){return enter(ph,s)&&go(ph,s,0,z)&&go(ph,s,x,z)}
 function back(ph,s){return go(ph,s,0,s.z)&&go(ph,s,0,D/2+.38)}
 for(const chair of r.seats){let possible=false;for(const [x,z]of chair.exits){let s=st();if(!route(phy,s,x,z)||I.nearest(s,phy)?.id!==chair.id)continue;
 const a=I.tryInteract(s,phy),l=I.tryInteract(s,phy);if(a.ok&&l.ok&&back(phy,s)){possible=true;break}}
 if(possible)u.reachableChairs++;else u.issues.push('seat:'+chair.id)}
 for(const bed of r.beds){let s=st(),[x,z]=bed.approach;if(route(phy,s,x,z)&&back(phy,s))u.reachableBeds++;else u.issues.push('bed:'+bed.id);
 if(!phy.blocked([bed.x,bed.z],bed.y,.67))u.layClear++;else u.issues.push('pose:'+bed.id);
 if(!bed.elevated||bed.guardGap>.60&&bed.ladderBase?.length===2&&bed.ladderTop?.length===2)u.ringGaps++;}
 const bal=r.balcony.point,ba=st(),axis=r.doors[1].center[0],int=r.doors[1].center[1];let ok=enter(phy,ba)&&go(phy,ba,0,int+.44)&&go(phy,ba,axis,int+.44)&&go(phy,ba,bal[0],bal[1])&&go(phy,ba,axis,int+.44)&&go(phy,ba,0,int+.44)&&back(phy,ba);u.balconyWalkReturn=ok;
 for(const d of r.doors){const [,ph]=make([d.id]);const [x,z]=d.center;const s={x,z:z+.77,y:0,bodyHeight:1.72};ph.move(s,0,-1.54);let pass=s.z>z+.20&&d.leaf.parent===g;if(d.id==='suite-entry')u.entryClosedBlocks=pass;else u.balconyClosedBlocks=pass}
 u.pass=!u.issues.length&&u.spills<.001&&u.reachableChairs===u.seats&&u.reachableBeds===u.beds&&u.layClear===u.beds&&u.ringGaps===u.beds&&u.balconyWalkReturn&&u.entryClosedBlocks&&u.balconyClosedBlocks&&u.beds===(role==='teacher'?1:6)&&u.seats===u.beds;
 R.pass&&=u.pass;R.cases.push(u);g.traverse(m=>{m.geometry?.dispose?.();m.material?.dispose?.()})
}
console.log(JSON.stringify(R));
