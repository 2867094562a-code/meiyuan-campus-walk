import {buildDormSuite,BALCONY_STUDIES} from './suite.mjs';
import {washWing45} from './washWings45.mjs';
import {meshKit} from '../../v8/kit/geometry.mjs';

// Courtyard assignments confirmed by the campus user. Display numbers remain game IDs.
export function residence45(id){
 const n=Number(id?.slice(1));
 if(id?.[0]==='N'&&n>=1&&n<=12)return {court:n<=5?'兰苑':'菊苑',type:'student-b'};
 if(id?.[0]!=='D'||!(n>=1&&n<=21))return null;
 if(n<=14)return {court:n<=7?'竹苑':'松苑',type:'student-a'};
 if(n<=18)return {court:'梅苑',type:'student-b'};
 return {court:'楷苑',type:'teacher'}
}
// Keep every secondary hinge at the main interaction root. Furniture coordinates,
// ladder endpoints and door swings are local to that same frame.
function extend(a,b,w){
 const f=a.features,s=b.features,prefix='neighbour-';
 b.group.position.x=w;a.group.add(b.group);
 const shift=p=>p?[p[0]+w,p[1]]:p;
 for(const k of ['colliders','supports','seats','beds']){
  for(const source of s[k]){
   const n={...source,id:prefix+source.id,x:source.x+w};
   if(n.colliderId)n.colliderId=prefix+n.colliderId;
   if(n.exits)n.exits=n.exits.map(shift);
   for(const name of ['approach','ladderBase','ladderTop','ladderFoot','pillow','feet'])if(n[name])n[name]=shift(n[name]);
   if(n.label)n.label='邻室 '+n.label;
   f[k].push(n)
  }
 }
 for(const d of s.doors){
  const id=prefix+d.id;
  d.leaf.position.x+=w;a.group.add(d.leaf);
  f.doors.push({...d,id,label:'邻室 '+d.label,center:shift(d.center),to:shift(d.to),hinge:[d.hinge[0]+w,...d.hinge.slice(1)],approaches:d.approaches.map(shift),
   colliderAt(yaw){const c=d.colliderAt(yaw);return {...c,id:id+'-leaf',x:c.x+w}}})
 }
 for(const p of b.portals)a.portals.push({...p,id:prefix+p.id,point:shift(p.point),title:'邻室 '+p.title});
 a.roles.push(...b.roles);
}
// Rail-side wash trough, grated channel, end appliance and overhead drying rods.
// Spatial references: student residence 005/006, community 004 and film 314 at 113s.
function terrace(T,f,g,profile,l,r,z,B,H,paired){
 const t=new T.Group(),K=meshKit(T,t),w=r-l,c=(l+r)*.5,depth=B-z;
 t.name=profile.title;t.userData.catalogAsset={key:profile.key,title:t.name,category:profile.category,geometryVariant:profile.geometryVariant};
 g.add(t);
 const box=(...a)=>K.box(...a),metal=(...a)=>K.box(...a,'metal');
 const block=(id,x,z,w,d,y0,y1)=>f.colliders.push({id:'bal-'+id,x,z,w,d,shape:'box',y0,y1});
 const rod=(a,b,d,col='#abb6b7')=>K.rod(a,b,d,col,'metal',10);
 box(c,-.064,(B+z)/2,w,.128,depth,'#b4a99b');
 const n=Math.round(w/.4),m=6;
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)box(l+(i+.5)*w/n,.001,z+(j+.5)*depth/m,w/n-.004,.002,depth/m-.004,['#ccbda7','#cbbaa4','#cfbfa9','#cfc1ad'][(i*11+j*7)%4]);
 f.supports.push({id:'balcony-deck',shape:'box',x:c,z:(z+B)/2,w,d:depth,y:0,baseY:0});
 const R=z+.132;
 box(c,.105,R,w,.21,.158,'#b8ac9d');
 for(const h of [.302,1.127])metal(c,h,R,w,.052,.068,'#3c4549');
 for(let j=0;j<=n*3;j++)metal(l+.025+(w-.05)*j/(n*3),.704,R,j%9?.021:.044,.833,.034,'#394449');
 block('front-guard',c,R,w,.138,0,1.156);
 if(!paired){
  box(l+.053,H/2,(z+B)/2,.106,H,depth,'#ac644d');
  block('left-wall',l+.053,(z+B)/2,.106,depth,0,H);
  for(let j=0;j<Math.floor(H/.089);j++){
   for(let i=0;i<12;i++){
    const a=Math.max(.01,(i-(j%2)*.5)*.274),b=Math.min(depth-.01,(i+1-(j%2)*.5)*.274);
    if(b>a)box(l+.108,j*.089+.044,z+(a+b)/2,.012,.08,b-a-.009,['#c27856','#c4785a','#cc8262'][(i+j*2)%3])
   }
  }
 }
 const span=paired?3.45:2.39,basin=c+(paired?0:-.348),bZ=z+.421,d=.473,silver='#a8b5b7';
 const left=basin-span/2,right=basin+span/2;
 box(basin,.58,z+.164,span+.09,.824,.047,'#b2b4b3');
 metal(basin,.706,bZ,span,.02,d,'#869292');
 for(const sign of [-1,1]){
  metal(basin+sign*(span/2-.011),.804,bZ,.022,.204,d,silver);
  metal(basin,.804,bZ+sign*(d/2-.009),span-.035,.204,.018,sign>0?'#bbc6c6':silver);
  metal(basin,.915,bZ+sign*(d/2-.01),span+.034,.021,.048,'#d2dada');
  for(let j=0;j<3;j++)metal(left+.102+(span-.204)*j/2,.353,bZ+sign*.173,.048,.706,.044,'#697678')
 }
 block('basin',basin,bZ,span+.036,d+.025,0,1.168);
 for(let i=0;i<4;i++){
  const x=left+(i+.5)*span/4;
  let p=[x,1.052,bZ-.196];
  rod([x,.916,bZ-.196],p,.016);
  for(let n=1;n<=10;n++){
   const a=Math.PI*n/10,q=[x,1.052+.091*Math.sin(a),bZ-.105-.091*Math.cos(a)];
   rod(p,q,.017,'#d2dbd8');p=q
  }
  rod(p,[x,1.005,bZ-.014],.022);
  rod([x,.974,bZ-.195],[x+.058,.974,bZ-.195],.023);
  metal(x+.077,.982,bZ-.195,.082,.016,.031,'#c7d6d9');
  rod([x,.715,bZ-.014],[x,.722,bZ-.014],.042,'#546066');
  rod([x,.554,bZ],[x,.696,bZ],.033,'#969d97')
 }
 rod([left+.12,.554,bZ],[right-.12,.554,bZ],.033);
 rod([right-.15,.055,bZ],[right-.15,.554,bZ],.033);
 metal(basin,.006,bZ+.212,span+.274,.008,.164,'#3b4241');
 for(let i=0;i<(span+.235)/.036;i++)metal(left-.112+i*.036,.012,bZ+.212,.017,.01,.157,'#848888');
 const units=paired?[left-.417,right+.417]:[right+.438];
 for(const x of units){
  const q=z+.513;
  K.rb(x,.455,q,.583,.89,.558,.032,'#d5d9d4');
  K.rb(x,.916,q,.599,.076,.581,.022,'#9ca4a1');
  K.rb(x,.958,q-.041,.479,.024,.388,.013,'#55666c');
  metal(x,.957,q+.211,.487,.024,.059,'#4d5a59');
  for(let j=0;j<5;j++)box(x-.16+j*.074,.973,q+.211,.041,.008,.023,j===4?'#8bbaad':'#c5cecd');
  for(const j of [-1,1])box(x+j*.197,.023,q+.14,.072,.046,.084,'#454c4b');
  block('washer-'+x,x,q,.604,.594,0,.98)
 }
 for(const zz of [z+.82,z+1.36]){
  rod([l+.26,2.56,zz],[r-.26,2.56,zz],.018);
  for(const x of [l+.285,c,r-.285])rod([x,2.56,zz],[x,H-.047,zz],.011)
 }
 for(const x of paired?[0,2*c]:[0])metal(x+profile.doorX,.006,B,profile.doorW+.024,.009,.119,'#a2aaa9');
 const ceiling=new T.Group();ceiling.name='V8_ROAM_CEILING';ceiling.userData.hideForCutaway=true;
 const upper=meshKit(T,ceiling);
 upper.box(c,H-.042,(B+z)/2,w,.084,depth,'#f0e9dc');
 upper.box(c,H-.147,z+.12,w,.24,.24,'#d7c9b9');upper.finish();g.add(ceiling);
 block('top',c,(B+z)/2,w,depth,H-.084,H);
 for(let j=0;j<(paired?2:1);j++){
  const x=(r-l)/(paired?2:1)*j;
  box(x,2.985,z+1.53,.682,.048,.153,'#fff8e8');
 }
 K.finish();
 t.traverse(o=>{if(o.isMesh&&o.material?.isMeshStandardMaterial){
   o.material.roughness=o.material.metalness>.2?.36:.79;
   o.material.emissive.setRGB(.042,.039,.033)
 }});
 return {point:[basin,z+1.24],x:basin,z:bZ,width:span,taps:4,machines:units.length}
}
export function studentResidence45(T,o){
 const paired=o.balcony?.type==='student-b',type=paired?'student-b':'student-a';
 const profile=BALCONY_STUDIES[type],w=o.width,H=o.ceilingHeight;
 const mk=(b)=>buildDormSuite(T,{...o,gameNumber:b?null:o.gameNumber,gameKey:o.gameKey+(b?'-next':''),washSuite:false,connectedDeck45:true,balcony:{type,depth:1.60}});
 const a=mk(false),f=a.features,g=a.group;
 const left=-w*.5,right=paired?1.5*w:w*.5,front=o.depth*.5,B=-front+1.6,depth=2.905,back=B-depth;
 if(paired)extend(a,mk(true),w);
 const fixture=terrace(T,f,g,profile,left,right,back,B,H,paired),wings=[];
 for(const side of (paired?[1,-1]:[1])){
  const part=washWing45(T,{side,edge:side===1?right:left,back,depth,height:H,id:side===1?'':'west-'});
  wings.push(part.sanitary);g.add(part.group);
  f.colliders.push(...part.colliders);f.supports.push(...part.supports);
  for(const d of part.doors){g.add(d.leaf);f.doors.push(d)}
  a.portals.push(...part.portals);a.roles.push({kind:'service',title:(side>0?'右':'左')+'侧洗浴与独立厕间',objects:['独立蹲厕','独立淋浴间']})
 }
 f.sanitary=wings[0];f.wings=wings;f.roomCenters=paired?[0,w]:[0];
 f.coreBounds=[left,back,right,front];
 f.bounds=[Math.min(left,...wings.map(s=>s.bounds[0])),back,Math.max(right,...wings.map(s=>s.bounds[2])),front];
 f.balcony={...f.balcony,depth,point:[0,back+1.27],shared:paired,fixture,threshold:{height:.0105,clearWidth:profile.doorW}};
 for(const p of a.portals)if(p.kind==='porch')p.point=[p.id.startsWith('neighbour-')?w:0,back+1.27];
 f.scope='按用户确认的宿舍组团和实拍家具制作，进深、门向和单间位置按游戏尺度拟合。';
 outlook(T,g,o.level??4);
 g.name=profile.title;
 return a
}
// Procedural background for the off-map exhibits. The light roof with strips
// of glazing below it is visible in student residence 005. It is not a surveyed view.
function outlook(T,group,level){
 const y=-3.25*Math.max(1,Math.min(5,level)),dummy=new T.Object3D(),boxes=[],tops=[];
 function put(list,x,y,z,w,h,d,col,angle=0){
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.y=angle;dummy.updateMatrix();
  list.push([dummy.matrix.clone(),col])
 }
 const block=(...a)=>put(boxes,...a);
 block(0,y-.16,-26,139,.32,60,0x718263);
 block(0,y+.012,-23,108,.025,4.6,0xa7a499);
 for(const side of [-1,1])block(0,y+.04,-23+side*2.36,108,.08,.136,0xd6d5ce);
 for(const [cx,cz,n,f] of [[-8,-43,12,4],[36,-33,5,5],[-44,-33,4,5]]){
  const pitch=3.78,w=n*pitch,h=f*3.36;
  block(cx,y+h/2,cz-6,w,h,12,0xeae7da);
  for(let j=0;j<f;j++){
   for(let k=0;k<n;k++){
    const x=cx+(k-(n-1)/2)*pitch,a=y+3.36*j;
    block(x,a+1.81,cz+.12,3.29,2.29,.25,0x474d52);
    for(let t=0;t<3;t++)block(x+(t-1)*1.07,a+1.82,cz+.26,1.02,2.11,.046,[0x64747c,0x525b5c,0x84969b,0x525b62][(j*9+t*2+k)%4]);
    block(x,a+2.61,cz+.306,3.3,.068,.07,0x333e45)
   }
   block(cx,y+j*3.36+.318,cz+.13,w+.24,.61,.43,0xd8d6cc);
   block(cx,y+j*3.36+.612,cz+.23,w+.26,.061,.44,0x989994)
  }
  block(cx,y+h+.308,cz-6,w+.47,.82,12.88,0xf1efe9);
  for(let k=0;k<n;k+=2){
   const x=cx+(k-(n-1)/2)*pitch;
   block(x,y+h+1.11,cz-1.91,1.25,.84,.87,0xbdbfbf);
   block(x,y+h+1.22,cz-1.45,1,.55,.055,0x797d7d)
  }
 }
 let seed=549;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 for(const z of [-27,-17,-11])for(let j=-6;j<=6;j++){
  const x=j*6+rand()*3,H=4.1+rand()*3.4;
  block(x,y+H*.45,z,.21,H*.91,.23,0x5d5042);
  for(let i=0;i<14;i++){
   const a=rand()*Math.PI*2,r=rand()*2.95,u=1.34+rand()*.98;
   put(tops,x+r*Math.cos(a),y+H+rand()*1.88-r*.57,z+r*Math.sin(a),u,u*.82,u,[0x55693e,0x799047,0x476341,0x526e3b,0x93a45f][i%5],a)
  }
 }
 for(const [list,geo] of [[boxes,new T.BoxGeometry()],[tops,new T.IcosahedronGeometry(1,0)]]){
  const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.96}),list.length);
  list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))});
  mesh.name='宿舍样板远景 · 示意';mesh.computeBoundingSphere();group.add(mesh)
 }
}
