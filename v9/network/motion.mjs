// Public animation only: the game lock says who may rest there, not where their body is right now.
import {applyFurnitureRig} from './avatar.mjs';
const actions=new Set(['idle','walk','run','jump','crouch','slide','climb','rise','sit','lie']),phases=new Set(['idle','pending','entering','rest','leaving']),stages=new Set(['approach','climbing','settling','rest','rising','descending']);
const num=Number.isFinite,r=n=>Math.round(n*1000)/1000,clamp=x=>Math.max(0,Math.min(1,x)),validKey=k=>typeof k==='string'&&k.length>0&&k.length<=180&&/^[a-zA-Z0-9_./:-]+$/.test(k);
export function normalizePose(o){if(!o||!actions.has(o.action)||![o.x,o.y,o.z,o.yaw].every(n=>num(n)&&Math.abs(n)<100000))return null;
 let phase=phases.has(o.restPhase)?o.restPhase:'idle',mode=['bed','seat'].includes(o.restMode)?o.restMode:null,key=validKey(o.restKey)?o.restKey:null;
 if(phase!=='idle'&&(!mode||!key))phase='idle';if(phase==='idle'){key=null;mode=null}
 const stage=phase==='rest'?'rest':phase==='idle'||phase==='pending'?null:stages.has(o.restStage)&&o.restStage!=='rest'?o.restStage:'approach';
 return {x:r(o.x),y:r(o.y),z:r(o.z),yaw:r(o.yaw%(2*Math.PI)),action:o.action,restPhase:phase,restMode:mode,restKey:key,restStage:stage,restBlend:phase==='rest'?1:phase==='idle'||phase==='pending'||stage==='climbing'||stage==='descending'?0:r(clamp(num(o.restBlend)?o.restBlend:0)),restWaiting:phase!=='idle'&&o.restWaiting===true,sideStep:o.sideStep===true,poseSeq:Number.isSafeInteger(o.poseSeq)&&o.poseSeq>=0?o.poseSeq:0}
}
export function acceptPose(old,candidate){const p=normalizePose(candidate);if(!p)return old??null;if(old?.poseSeq>0&&p.poseSeq<=old.poseSeq)return old;return p}
export function drawRemoteFurniture(T,a,o,lease,dt){
 let phase=o.restPhase??'idle',mode=o.restMode,stage=o.restStage,b=clamp(o.restBlend||0),secured=!!lease&&lease.assetId===o.restKey&&lease.pose===(mode==='bed'?'lie':mode==='seat'?'sit':'-');
 const current=a.group.position,anchor=lease?.anchor,e=anchor?Math.hypot(current.x-anchor[0],current.y-anchor[1],current.z-anchor[2]):Infinity;
 let anchored=false,applied=0;const transition=(phase==='entering'||phase==='leaving'),settled=phase==='rest'&&secured;
 if(settled&&anchor&&Math.hypot(o.x-anchor[0],o.y-anchor[1],o.z-anchor[2])<.22&&e<.16&&(!a.group.userData.v9Motion||a._v9MotionBlend>=.985)){
  applyFurnitureRig(T,a,lease);anchored=true;applied=1;
 }else if((transition||settled)&&secured){
  // Blend the shape at the current, interpolated motion root. Never pull it to the reserved furniture mid-path.
  const x=current.x,y=current.y,z=current.z,yaw=a.group.rotation.y;
  const v=phase==='rest'?1:b,prev=a._v9MotionBlend??0,bias=Math.max(0,Math.min(.12,dt))*5,blend=prev+Math.max(-bias,Math.min(bias,v-prev));applied=blend;
  applyFurnitureRig(T,a,{pose:mode==='bed'?'lie':'sit',anchor:null});
  const sit=mode==='seat';a.body.position.set(0,(sit?-.70:.17)*blend,(sit?0:.82)*blend);a.body.rotation.set(sit?0:-Math.PI*.5*blend,sit?0:Math.PI*blend,0);a.sprite.position.y=1.9+(sit?-.73:-1.3)*blend;
  for(let j=0;j<2;j++){const side=j?1:-1;
   a.legs[j].position.set(side*.13,.37+(sit?.35:0)*blend,sit?-.226*blend:0);a.legs[j].rotation.x=sit?Math.PI*.5*blend:0;
   a.arms[j].position.set(side*.31,.99-(sit?.02:0)*blend,sit?-.08*blend:0);a.arms[j].rotation.x=sit?.36*blend:0;
   const shin=a._v9?.shins?.[j];if(shin){shin.visible=sit&&blend>.22;shin.scale.y=clamp((blend-.22)/.78)}
  }
  if(!sit&&(stage==='climbing'||stage==='descending')&&blend<.08){
   const wave=Math.sin(y*2*Math.PI/.54);
   for(let j=0;j<2;j++){const side=j?1:-1,h=side*wave;
    a.arms[j].rotation.x=1.10+.37*h;a.arms[j].position.y=1.19+.13*h;a.arms[j].position.z=-.19;
    a.legs[j].rotation.x=-.32-.27*h;a.legs[j].position.y=.41+.09*h;a.legs[j].position.z=-.042-.045*h}
  }
  current.set(x,y,z);a.group.rotation.y=yaw;
 }else{applyFurnitureRig(T,a,null);applied=0}
 if(anchored&&a._v9?.shins)for(const sh of a._v9.shins)sh.scale.y=1;
 a._v9MotionBlend=applied;a.group.userData.v9Motion={phase,mode,stage,blend:+applied.toFixed(3),anchorApplied:anchored,authorized:secured,waiting:o.restWaiting===true,sideStep:o.sideStep===true,seq:o.poseSeq,key:o.restKey??null};
}
