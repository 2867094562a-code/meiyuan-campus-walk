import {roomTiles45,racketOffset45} from './gymDetail45.mjs';
import {gymRoutes45} from './gym-landing45.mjs';
// W01. The court surface, grille, seats and umpire's chair follow 九月_001,
// 115.20–116.60 s. The two demo rooms share a game corridor. No surveyed
// position or floor is implied for badminton. Basketball remains unaltered.
import {angle45} from './sport-steps45.mjs';
const C=Math.cos(angle45),D=Math.sin(angle45),cx=-206.3711,cz=174.1;
const ux=racketOffset45;
export function racketWorld45(x,z){return [cx+(x+ux)*C-z*D,cz+(x+ux)*D+z*C]}
function local(x,z){return [(x-cx)*C+(z-cz)*D-ux,(z-cz)*C-(x-cx)*D]}
const rooms=[{z:7.7,kind:'badminton',title:'羽毛球馆',detail:'实拍局部 · 楼层与动线为游戏示意',color:0x166961},
 {z:-7.7,kind:'pingpong',title:'乒乓球室',detail:'一楼用途有据 · 室内布置为游戏示意',color:0x276489}];
export function racketSpot45(x,z,y){
 if(x< -263||x> -207||z<132||z>208||y<-.1||y>7.1)return null;
 const [u,v]=local(x,z);
 if(Math.abs(u)>10.8||Math.abs(v)>15.4)return null;
 const m=rooms[v>0?0:1];
 return {key:'W01/'+m.kind,title:'W01 · '+m.title+'样板',line:m.detail}
}
const objects=[];
const block=(x,z,w,d,h,b=0)=>objects.push({x,z,w:w/2,d:d/2,h,b});
const tables=[];
for(const z of [-11,-4.6])for(const x of [-6.4,0,6.4]){
 tables.push([x,z]);block(x,z,2.78,1.62,.93)
}
for(const z of [-15.4,0,15.4])block(0,z,21.84,.16,7.18);
block(-10.8,0,.2,30.8,7.18);
for(const {z} of rooms){
 for(const a of [-1,1])block(10.8,z+a*4.55,.2,6.3,7.18);
 block(10.8,z,.2,2.82,7.18,2.56);
 for(const a of [-1,1])for(const x of [-8.7,0,8.7])block(x,z+a*5.77,.55,.5,3.3);
 for(const a of [-1,1])for(const x of [-5.9,5.9])block(x,z+a*7.18,2.47,.68,1.02)
}
block(0,7.7,.04,6.61,1.57,.77);
for(const a of [-1,1])block(0,7.7+a*3.43,.46,.64,1.58);
block(-.51,3.44,1.02,.83,2.26);block(-4.08,2.42,1.57,.5,1.86);
export function racketBlocked45([x,z],y,H,r){
 if(x< -263||x> -207||z<132||z>208||y>7.35)return false;
 const [a,b]=local(x,z);
 if(Math.abs(a)>11.5||Math.abs(b)>16)return false;
 if(y+H>7.03&&Math.abs(a)<10.92+r&&Math.abs(b)<15.53+r)return true;
 for(const o of objects){
  if(y>=o.h||y+H<=o.b)continue;
  const u=Math.max(0,Math.abs(a-o.x)-o.w),v=Math.max(0,Math.abs(b-o.z)-o.d);
  if(u*u+v*v<r*r)return true
 }
 return false
}
export function buildRacket45(T,S,host){
 const root=new T.Group();root.name='W01 / racket sport samples';
 const [ox,oz]=racketWorld45(0,0);root.position.set(ox,0,oz);root.rotation.y=-angle45;
 root.userData.fixedDatum=S.grade22.pads.W01||0;host.add(root);
 const unit=new T.Object3D(),cols={};
 function box(x,y,z,w,h,d,color,group='solid',ry=0,rx=0,rz=0){
  unit.position.set(x,y,z);unit.scale.set(w,h,d);unit.rotation.set(rx,ry,rz,'YXZ');unit.updateMatrix();
  (cols[group]??=[]).push([unit.matrix.clone(),new T.Color(color)])
 }
 const white=0xe8e7e2,trim=0x3d4547,black=0x252c2e,silver=0x919a9f,ivory=0xe7e7db,blue=0x2869ae,yellow=0xeaac31;
 // Sign faces use the room's local direction. The smaller line is deliberately
 // present in the scene as well as in the accessible HUD.
 function sign(label,caption,x,y,z,ry=0){
  const el=document.createElement('canvas');el.width=768;el.height=176;
  const g=el.getContext('2d');g.fillStyle='#153e43';g.fillRect(0,0,768,176);
  g.fillStyle='#eecc82';g.fillRect(0,0,14,176);
  g.textAlign='center';g.font='bold 72px Microsoft YaHei, sans-serif';g.fillStyle='#f6f2e7';
  g.fillText(label,391,85,720);
  g.font='34px Microsoft YaHei, sans-serif';g.fillStyle='#e9dcb2';g.fillText(caption,391,148,716);
  const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const panel=new T.Mesh(new T.PlaneGeometry(3.42,.78),new T.MeshBasicMaterial({map:tex}));
  panel.name='W01 / '+label;panel.position.set(x,y,z);panel.rotation.y=ry;root.add(panel)
 }
 box(0,3.6,0,21.86,7.2,.16,white);box(-10.8,3.6,0,.2,7.2,30.8,white);
 box(0,7.12,0,21.8,.18,30.8,0xc6c7c5);
 for(const [u,...a] of roomTiles45)box(u-ux,...a);
 for(const {z,title,detail,color} of rooms){
  box(-10.68,.06,z,.06,.113,15.29,black);
  box(0,3.6,2*z,21.8,7.2,.16,white);
  box(10.8,4.87,z,.2,4.66,2.84,white);
  for(const a of [-1,1]){
   box(10.8,3.6,z+a*4.55,.2,7.2,6.3,white);
   box(10.8,1.29,z+a*1.4,.27,2.58,.087,trim);
   box(10.904,1.15,z+a*2.54,.03,2.3,.82,color);
   box(0,.071,z+a*7.585,21.59,.12,.06,black);
   box(0,3.67,z+a*6.53,21.57,1.13,1.98,white);
   for(const x of [-8.7,0,8.7]){
    box(x,1.59,z+a*5.77,.55,3.19,.5,white);
    box(x,.076,z+a*5.77,.57,.106,.53,black);
    box(x,z>0?4.47:4.043,z+a*5.493,.224,.32,.174,black,'solid',0,-.12*a)
   }
   if(z>0){
    // 九月_001 115.20: an interrupted return grille, dark speakers, white
    // soffits and edge lighting above the court-side seats.
    box(0,5.603,z+a*5.686,21.53,2.764,.252,white);
    for(let j=-2;j<=2;j++){
     const x=j*3.49,k=z+a*5.52;
     box(x,3.78,k,3.47,.202,.065,0x616972);
     for(let n=-2;n<=2;n++)box(x,3.78+n*.041,k-a*.051,3.452,.012,.046,0x979fa2);
     box(x-1.29,3.78,k-a*.048,.881,.190,.08,0xccd1d0);
     for(let n=-1;n<=1;n++)box(x-1.29,3.78+n*.048,k-a*.091,.871,.009,.018,0xafb8bb);
     box(x,3.094,z+a*6.493,2.115,.028,.239,0x989e9e);
     for(const s of [-1,1])box(x,3.074,z+a*6.493+s*.046,2.04,.023,.039,0xf6f3e6,'lamp');
     if(j<2){
      box(x+1.745,3.092,z+a*6.014,.122,.03,.122,trim);
      box(x+1.745,3.075,z+a*6.014,.086,.013,.086,0xfaf8ee,'lamp')
     }
    }
   }else for(let j=0;j<5;j++){
    box((j-2)*3.49,3.67,z+a*5.524,3.36,.203,.04,0x6a7074);
    for(let l=0;l<5;l++)box((j-2)*3.49,3.587+l*.041,z+a*5.489,3.36,.016,.042,silver)
   }
   for(const x of [-5.9,5.9]){
    const side=z+a*7.18;
    box(x,.355,side,2.44,.08,.153,trim);
    for(const s of [-1,1]){
     box(x+s*1.03,.194,side,.073,.389,.5,silver);
     box(x+s*1.03,.06,side,.11,.072,.61,trim)
    }
    for(let j=0;j<4;j++){
     const px=x+(j-1.5)*.607,paint=z>0?(j%3===1?0x59606c:0x849d58):(j%2?0x616678:0x7e9a53);
     box(px,.463,side,.574,.106,.48,paint);
     box(px,.71,side+a*.225,.574,.525,.089,paint,'solid',0,.16*a);
     if(j%3===0)box(px+(j===0?-.285:.285),.61,side,.045,.046,.411,silver)
    }
   }
   if(a===-1){
    // Closed service panels. The film does not establish a route behind them.
    for(const x of z>0?[-3.84,-1.91]:[-3.5,-1.75]){
     const span=z>0?1.379:1.5;
     box(x,1.146,z-7.59,span,2.222,.08,0xbec2c1);
     box(x,2.269,z-7.533,span+.023,.059,.105,0x999fa1);
     for(const s of [-1,1])box(x+s*(span/2-.022),1.156,z-7.534,.05,2.26,.104,0x969c9f);
     box(x+.527,1,z-7.488,.034,.223,.06,silver);
     if(z>0){
      box(x-.216,1.146,z-7.541,.019,2.193,.015,0x657071);
      box(x-.096,1.052,z-7.51,.134,.022,.062,trim)
     }
    }
    if(z>0)for(const x of [-4.96,-.824]){
     box(x,1.341,z-7.59,.376,.135,.063,0xbebfbf);
     for(let i=0;i<4;i++)box(x+(i-1.5)*.083,1.339,z-7.55,.061,.063,.022,trim)
    }
   }
   if(z>0)continue;
   // Long clerestory bays, with a dark internal guard rail.
   for(const x of [-5,5]){
    box(x,5.6,z+a*7.595,8.87,1.77,.063,0xb5c8ce,'lamp');
    for(let i=0;i<=7;i++)box(x-4.445+1.27*i,5.6,z+a*7.552,.067,1.85,.13,trim);
    for(const h of [4.7,5.3,6.5])box(x,h,z+a*7.542,8.97,.06,.13,trim)
   }
  }
  for(const x of [-9,-6,-3,0,3,6,9]){
   box(x,6.882,z,.119,.29,15.21,silver);
   for(const a of [-1,1])box(x,6.719,z+a*2.36,.187,.038,3.44,0xfff8e4,'lamp')
  }
  // A dark skirting strip and two slim jambs break up the long return.
  for(const s of [-1,1]){
   box(10.92,.081,z+s*4.62,.046,.122,6.31,trim);
   for(let j=0;j<4;j++)box(10.925,2.63,z+s*(3.15+j*.92),.028,5.25,.018,0x929695)
  }
  box(10.8,2.57,z,.29,.105,2.91,trim);
  sign(title+' · 样板',detail,10.922,3.11,z,Math.PI/2)
 }
 // Pale lines on a jade mat. Model the centre sag and the white tape as
 // narrow segments, and the fine black mesh as a derivative-filtered grid.
 const z=7.7;
 for(const s of [-1,1]){
  box(0,.152,z+s*3.43,.46,.218,.64,blue);
  box(0,.86,z+s*3.094,.069,1.41,.069,blue)
 }
 const net=new T.PlaneGeometry(6.18,.764,28,1),p=net.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.027*Math.pow(p.getX(i)/3.09,2));
 const mesh=new T.Mesh(net,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;
   void main(){
    vec2 u=v*vec2(375.,46.);
    vec2 w=max(vec2(.001),fwidth(u));
    vec2 f=abs(fract(u)-.5);
    vec2 g=1.-smoothstep(vec2(.02),vec2(.055)+w*.55,f);
    float a=mix(max(g.x,g.y),.20,smoothstep(.16,.9,max(w.x,w.y)));
    gl_FragColor=vec4(.022,.03,.034,a*.84);
    #include <colorspace_fragment>
   }`}));
 mesh.name='W01 / mesh net';mesh.position.set(0,1.14,z);mesh.rotation.y=Math.PI/2;root.add(mesh);
 for(let j=0;j<28;j++){
  const k=6.18/28,a=(j-13.5)*k;
  box(0,1.522+.027*(a/3.09)**2,z+a,.021,.055,k+.002,white,'solid',0,-.054*a/9.55)
 }
 for(const s of [-1,1]){
  for(const a of [-1,1])box(-.51+a*.356,1.078,3.44+s*.289,.043,2.141,.043,yellow,'solid',0,0,a*.075);
  box(-.52,1.878,3.44+s*.289,.588,.044,.044,yellow)
 }
 for(let j=0;j<6;j++)box(-.094-j*.02,.345+j*.265,3.44,.064,.044,.62,yellow);
 box(-.531,1.68,3.44,.56,.092,.54,blue);box(-.776,1.888,3.44,.088,.434,.538,blue);
 box(-4.08,1.28,2.42,1.51,.87,.07,black);
 for(const a of [-1,1]){
  box(-4.08+a*.39,.48,2.42,.045,.92,.045,trim);
  box(-4.08+a*.39,.098,2.42,.18,.104,.47,trim)
 }
 // Silver crossed legs, short dividers and soft-edged seat pans on the
 // badminton side. Keep the frames inside the existing bench footprint.
 for(const x of [-5.9,5.9])for(const a of [-1,1]){
  const v=z+a*7.18;
  for(const s of [-1,1])for(const d of [-1,1]){
   box(x+s*1.03,.221,v,.049,.59,.043,silver,'solid',0,d*.807);
   box(x+s*1.03,.051,v+d*.231,.089,.053,.094,trim)
  }
  for(let i=0;i<4;i++){
   const u=x+(i-1.5)*.607,col=i%3===1?0x59606c:0x849d58;
   box(u,.43,v-a*.222,.54,.079,.071,col,'solid',0,a*.29);
   box(u,.918,v+a*.262,.545,.086,.084,col,'solid',0,.16*a);
   for(const s of [-1,1])box(u+s*.221,.687,v+a*.281,.025,.551,.03,silver,'solid',0,.16*a);
   if(i===1||i===3)continue;
   box(u+.292,.483,v,.035,.271,.038,silver);
   box(u+.292,.618,v,.042,.036,.354,trim)
  }
 }
 // A racket lies across two seats. Ring, string bed, shaft, wrap and butt.
 {
  const x=-6.003,y=.536,v=.564;
  for(let i=0;i<24;i++){
   const a=2*Math.PI*i/24;
   box(x+.131*Math.cos(a),y,v+.097*Math.sin(a),.036,.011,.011,i%6?0x2d505b:0xcbaa45,
       'solid',Math.atan2(-.097*Math.cos(a),-.131*Math.sin(a)))
  }
  for(let i=-4;i<=4;i++){
   const k=i/5,t=Math.sqrt(1-k*k);
   box(x+.131*k,y,v,.002,.002,.194*t,ivory);
   box(x,y+.001,v+.097*k,.262*t,.002,.002,ivory)
  }
  box(x+.247,y,v,.244,.009,.009,trim);
  box(x+.448,y,v,.185,.035,.032,0x383846);
  box(x+.539,y,v,.017,.04,.039,0x3b875e)
 }
 // Fixed framed lights at the end wall, as seen through the net at 116.60.
 // Recessed colours indicate the glazing only, with no second room implied.
 {
  const x=10.672,v=4.06;
  box(x,1.556,v,.042,2.128,3.214,0x819196);
  for(let i=0;i<=4;i++)box(x-.032,1.56,v+(i-2)*.79,.064,2.16,.049,trim);
  for(const h of [.519,.993,1.695,2.598])box(x-.037,h,v,.077,.066,3.222,trim);
  for(const j of [-1,1])box(x-.018,1.343,v+j*.78,.039,.633,1.497,0x98acb3);
  box(x-.022,2.763,v,.127,.183,3.459,white)
 }
 // Wheel forks and tray on the mobile screen. The rear of the camera-facing panel
 // stays within its existing 1.57 x .50 m frame.
 box(-4.08,1.29,2.458,1.451,.793,.016,0x171d22);
 box(-4.08,.651,2.428,.851,.035,.381,trim);
 box(-4.08,.294,2.42,.789,.03,.03,silver);
 box(-3.46,.884,2.466,.02,.009,.009,0x6cb981,'lamp');
 for(const s of [-1,1])for(const d of [-1,1]){
  box(-4.08+s*.39,.067,2.42+d*.178,.071,.081,.082,black);
  box(-4.08+s*.39,.06,2.42+d*.178,.082,.041,.037,silver)
 }
 // The blue seat, yellow rails and foot rest are distinct pieces. Do not add
 // a playable stand or expand its existing collider.
 for(const s of [-1,1]){
  const v=3.44+s*.289;
  for(const h of [.167,.662,1.407])box(-.51,h,v,.716,.029,.035,yellow);
  box(-.516,1.887,v,.508,.053,.051,yellow);
  box(-.51,1.692,v,.36,.093,.042,0x4088c5);
  for(const u of [-.939,-.081])box(u,.048,v,.073,.067,.069,trim)
 }
 box(-.349,1.416,3.44,.326,.033,.58,yellow);
 box(-.539,1.732,3.44,.51,.047,.531,0x478cc6);
 box(-.747,2.057,3.44,.076,.062,.506,0x478cc6);
 // The fallen shuttles in the same shot are small enough to be stepped on.
 for(const [x,v,a] of [[1.77,3.15,.64],[1.83,3.23,-1.67],[1.694,3.19,2.95],[2.044,3.25,-.37],[4.42,3.69,1.41]]){
  const c=Math.cos(a),s=Math.sin(a);
  box(x,.039,v,.024,.026,.025,ivory,'solid',a);
  box(x+.013*c,.041,v-.013*s,.007,.022,.025,0x355a74,'solid',a);
  for(let i=0;i<8;i++){
   const q=i*Math.PI/4,vx=.017*Math.cos(q);
   box(x+c*.041+s*vx,.052+.017*Math.sin(q),v-s*.041+c*vx,.058,.008,.012,white,
       'solid',a,-q,.293+.225*Math.sin(q))
  }
 }
 // Generic table-tennis equipment. The first-floor function is confirmed,
 // table count, material and the game doorway are not.
 for(const [x,k] of tables){
  box(x,.758,k,2.74,.064,1.525,0x276e93);
  box(x,.794,k,2.74,.004,.014,ivory);
  for(const s of [-1,1]){
   box(x+s*1.355,.794,k,.024,.004,1.52,ivory);
   box(x,.794,k+s*.75,2.74,.004,.021,ivory);
   box(x,.853,k+s*.8,.036,.219,.036,black);
   for(const a of [-1,1]){
    box(x+s*.932,.402,k+a*.55,.063,.674,.064,trim);
    box(x+s*.932,.089,k+a*.55,.105,.124,.085,black)
   }
   box(x+s*.932,.175,k,.077,.078,1.146,silver);
   box(x,.644,k+s*.61,2.26,.1,.064,trim)
  }
  for(const s of [-1,1]){
   box(x,.718,k+s*.769,.068,.027,.112,trim);
   box(x,.693,k+s*.796,.054,.108,.047,black);
   box(x,.644,k+s*.789,.121,.022,.028,trim);
   for(const t of [-1,1])box(x+s*.708,.447,k+t*.55,.044,.699,.046,silver,'solid',0,0,s*.706)
  }
  box(x,.94,k,.016,.015,1.62,ivory)
 }
 // Thin net faces use the same filtered grid as the larger net. Merge all
 // six into one mesh. Keep the clamp, tensioning post and table colliders.
 const xyz=[],uv=[];
 for(const [x,k] of tables)for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
  xyz.push(x,.794+v*.146,k+(u-.5)*1.601);uv.push(u,v)
 }
 const fabric=new T.BufferGeometry();
 fabric.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 fabric.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const netMat=mesh.material.clone();
 netMat.fragmentShader=netMat.fragmentShader.replace('375.,46.','125.,11.').replace(',.20,smoothstep',',.34,smoothstep');
 const nets=new T.Mesh(fabric,netMat);nets.name='W01 / 乒乓网';root.add(nets);
 for(const [name,items] of Object.entries(cols)){
  const material=name==='lamp'?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.71,metalness:.022});
  if(name==='solid')material.onBeforeCompile=shader=>{
   // All of the furniture positions below use the court's own axes.
   const vary='varying vec3 courtPoint;\n';
   shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncourtPoint=(instanceMatrix*vec4(position,1.)).xyz;');
   shader.fragmentShader=vary+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 p=courtPoint;vec2 a=abs(p.xz-vec2(0.,sign(p.z)*7.7));
    float side=min(10.7-a.x,7.62-a.y);
    float light=.72+.3*smoothstep(0.,2.8,side)+.06*smoothstep(0.,2.,p.y);
    light+=.05*smoothstep(.6,1.,cos(p.x*2.0944));
    light*=.78+.22*smoothstep(.0,.4,7.06-p.y);
    if (p.y<.11) {
     vec2 delta=abs(vec2(min(a.x,abs(a.x-8.7)),a.y-5.77));
     float pillar=length(max(delta-vec2(.26,.24),vec2(0.)));
     float bench=length(max(abs(a-vec2(5.9,7.18))-vec2(1.15,.28),vec2(0.)));
     float shadow=min(pillar,bench);
     if(p.z<0.){
      float u=min(a.x,abs(a.x-6.4));
      vec2 q=abs(vec2(u,abs(p.z+7.8)-3.2));
      light*=.67+.33*smoothstep(0.,.7,length(max(q-vec2(1.18,.61),vec2(0.))));
      shadow=min(shadow,length(abs(q-vec2(.932,.55))));
     }else{
      shadow=min(shadow,length(max(abs(a-vec2(0.,3.43))-vec2(.22,.32),vec2(0.))));
      shadow=min(shadow,length(max(abs(p.xz-vec2(-.51,3.44))-vec2(.4,.32),vec2(0.))));
      shadow=min(shadow,length(max(abs(p.xz-vec2(-4.08,2.42))-vec2(.76,.22),vec2(0.))));
     }
     light*=.52+.48*smoothstep(0.,.32,shadow);
     if (p.y<.028){
       vec2 f=abs(fract(p.xz/.84+.5)-.5);
       light*=.91+.09*smoothstep(.001,.007,min(f.x,f.y));
     }
    }else{
     light*=.76+.24*smoothstep(.08,.63,p.y);
     light*=.8+.2*smoothstep(.0,.77,abs(3.11-p.y)+max(.0,5.42-a.y));
    }
    diffuseColor.rgb*=light;
   `)
  };
  const m=new T.InstancedMesh(new T.BoxGeometry(),material,items.length);
  for(const [i,[mat,color]] of items.entries()){m.setMatrixAt(i,mat);m.setColorAt(i,color)}
  m.name='W01 / '+name;root.add(m)
 }
 gymRoutes45(T,root,ux);
 return root
}
