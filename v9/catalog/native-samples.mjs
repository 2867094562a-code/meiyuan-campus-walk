// Three source fragments below are copied from the CURRENT production programme, not remodelled stand-ins.
import {toWorld}from '../../physics.mjs';import{createLiftSystem}from'../../v8/groups/lift.mjs';import{applyFurnitureRig}from'../network/avatar.mjs';
export const EXACT_SOURCE={"render.js": "fae16573b697b9b111ab6f2df9e335eab9cf0408851bc3139081525c63544df8", "v9/bridge.mjs:self-rig": "1608d62197ddef0ab41efe67d80808879b7441136aa7fd174905eeaa9c6c55f8"};
function createSelfRig(T,scene){
 const group=new T.Group(),body=new T.Group();group.name='V9 本人坐卧预览';group.userData.noCollision=true;group.add(body);scene.add(group);
 const mat=(color)=>new T.MeshStandardMaterial({color,roughness:.83}),skin=mat('#c99d7d'),shirt=mat('#59867b'),accent=mat('#445669'),shoe=mat('#313e43'),parts=[];
 function box(parent,m,x,y,z,w,h,d){const n=new T.Mesh(new T.BoxGeometry(w,h,d),m);n.position.set(x,y,z);parent.add(n);parts.push(n);return n}
 const chest=box(body,shirt,0,1.04,0,.41,.57,.24),head=box(body,skin,0,1.51,0,.255,.292,.24),hair=mat('#403a38');
 box(head,hair,0,.117,.005,.265,.075,.251);for(const x of [-.052,.052])box(head,hair,x,.018,-.122,.021,.015,.012);
 box(head,skin,0,-.013,-.137,.038,.046,.047);box(chest,mat('#dae2c7'),.095,.11,-.125,.067,.061,.012);
 const legs=[-1,1].map(s=>box(body,accent,s*.13,.37,0,.155,.70,.17)),arms=[-1,1].map(s=>box(body,shirt,s*.31,.99,0,.145,.54,.165));
 const feet=legs.map(l=>box(l,shoe,0,-.32,-.037,.162,.092,.231)),seatFeet=[-.13,.13].map(x=>box(body,shoe,x,.31,-.495,.162,.091,.224));const sprite=new T.Object3D();group.add(sprite);group.visible=false;return {group,body,legs,arms,sprite,accent,head,chest,feet,seatFeet,parts};
}


export function buildNativeSample(T,kind,hint={},replay){const g=new T.Group();let scope='实际游戏模型';if(kind==='avatar'){const sc=new T.Scene(),rig=createSelfRig(T,sc),pose=hint.pose||'sit';applyFurnitureRig(T,rig,{pose,anchor:[0,0,0,0]});for(const f of rig.feet)f.visible=pose==='lie';for(const f of rig.seatFeet)f.visible=pose==='sit';rig.group.visible=true;sc.remove(rig.group);return {group:rig.group,scope:'由本人预览同源绘制函数生成的匿名游戏角色（'+(pose==='lie'?'躺卧':'坐姿')+'）；非人物照片'};}if(kind==='lift'){const sc=new T.Scene(),st={x:0,z:0,y:0,bodyHeight:1.72,eyeHeight:1.64,air:false};const sys=createLiftSystem(T,sc,[{id:'catalog',name:'匿名游戏演示',center:[0,0],exit:[0,1.45],floors:[0,3.6]}]);for(let i=0;i<3;i++)sys.step(st,.1,true,{support:()=>0,blocked:()=>false});const root=sc.getObjectByName('V8/fictional-public-lift/catalog');if(!root?.children[0])throw Error('原游戏升降平台未生成');const cab=root.children[0].clone(true);g.add(cab);sys.dispose();return {group:g,scope:'游戏无障碍升降台的同源轿台原型；静止停靠代表帧，无现实位置或设备参数'};}const h0=replay.hs.get(hint.id);if(!h0)throw Error("游戏资产缺原型场景");const pos=[],col=[];
function tri(a,b,c,C){const k=new T.Color(C);pos.push(...a,...b,...c);for(let i=0;i<3;i++)col.push(k.r,k.g,k.b)}
function quad(a,b,c,d,C){tri(a,b,c,C);tri(a,c,d,C)}
function bar(a,b,lo,hi,w,color){const k=Math.hypot(b[0]-a[0],b[1]-a[1]);if(k<.015||hi<=lo)return;const nx=-(b[1]-a[1])/k*w/2,nz=(b[0]-a[0])/k*w/2;
const P=(v,y,sign)=>[v[0]+nx*sign,y,v[1]+nz*sign];quad(P(a,lo,1),P(b,lo,1),P(b,hi,1),P(a,hi,1),color);quad(P(b,lo,-1),P(a,lo,-1),P(a,hi,-1),P(b,hi,-1),color);quad(P(a,hi,1),P(b,hi,1),P(b,hi,-1),P(a,hi,-1),color);quad(P(a,lo,-1),P(a,lo,1),P(a,hi,1),P(a,hi,-1),color);quad(P(b,lo,1),P(b,lo,-1),P(b,hi,-1),P(b,hi,1),color)}
function furniture(h){for(const f of h.furn){let {x,z,w,d,H,y,type}=f;const clr=type==='shelf'?0x83938a:0xbc9a77;bar([x-w/2,z],[x+w/2,z],y+H-.1,y+H,d,clr);for(const a of [-1,1])bar([x+a*(w*.37)-.055,z],[x+a*(w*.37)+.055,z],y,y+H-.1,d*.7,0x6b7d76);if(type==='shelf'){bar([x-w/2,z],[x+w/2,z],y+.53,y+.59,d,clr);bar([x-w/2,z],[x+w/2,z],y+1.04,y+1.1,d,clr)}}}
const show=()=>{const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));ge.setAttribute('color',new T.Float32BufferAttribute(col,3));ge.computeVertexNormals();g.add(new T.Mesh(ge,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92})));return {group:g,scope}};if(kind==='stairs'){const s=h0.flights[hint.n||0];if(!s)throw Error('没有原生游戏梯段');const h={...h0,flights:[s]};
for(const s of h.flights){for(let i=0;i<s.steps;i++){const v=(i+.5)/s.steps*s.run-s.run/2,y=s.start+i*s.rise/s.steps;
bar(toWorld(v,-s.width/2,s),toWorld(v,s.width/2,s),y-.03,y+s.rise/s.steps,s.run/s.steps+.002,0xb9aa91);}
}

scope='原游戏渲染器生成的单个梯段；仅作美术展示，不关联校园路线';return show()};const f=h0.furn[hint.n||0];if(!f)throw Error('没有原基础家具');furniture({...h0,furn:[f]});scope='已驻留的旧游戏基础家具，使用原场景绘制函数单独成图（不与功能室附加家具相加）';return show()}
