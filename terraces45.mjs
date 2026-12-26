// Courtyard approaches. Measured on the model, not survey dimensions.
// 学生社区_008 and 学生社区_010: two locked grilles over planted paired flights.
// Converging end walls set the widths. Counts and heights are estimates.
const courts=[
 {id:'N04',other:'N05',title:'兰苑',x:200.16,z:-102.42,skew:.134,
  outer:2.235,upper:2.235,inner:.850,wall:2.395,n:17,t:.304,r:.153,split:17},
 {id:'N11',other:'N12',title:'菊苑',x:45.04,z:-19.35,skew:.134,
  outer:4.15,upper:3.60,inner:1.73,wall:4.398,n:15,t:.302,r:.158,split:9}
];
export function courtSections45(S){
 if(!S.grade22?.at)return [];
 return courts.filter(c=>S.layout.some(h=>h.id===c.id)&&S.layout.some(h=>h.id===c.other)).map(c=>{
  const {x,z,n,t,r,skew}=c,run=n*t,gate=run+1.54;
  const point=(u,d)=>[x+u-skew*d,z-d];
  const ground=(u,d)=>S.grade22.at(...point(u,d));
  const base=.5*(ground(-c.outer,0)+ground(c.outer,0))+.012;
  const tread=d=>base+r*Math.min(n,1+Math.floor(Math.max(0,d)/t));
  const width=d=>d<c.split*t?c.outer:c.upper;
  return {...c,run,gate,base,tread,width,point,ground,top:base+n*r}
 });
}
export function courtyardPhysics45(S){
 const plans=courtSections45(S);
 if(!plans.length)return null;
 function surface([x,z]){
  for(const c of plans){
   const d=c.z-z;
   if(d>=-7.6&&d<0&&Math.abs(x-c.x)<=c.outer+2.3)return .04;
   if(d<0||d>c.gate||Math.abs(x-c.x+c.skew*d)>c.width(d))continue;
   return Math.max(0,c.tread(d)-S.grade22.at(x,z));
  }
  return 0
 }
 function blocked([x,z],y,H=1.72,R=.30){
  for(const c of plans){
   const d=c.z-z;
   if(d<-.59-R||d>c.gate+1.28+R||Math.abs(x-c.x)>6.5+R)continue;
   const u=Math.abs(x-c.x+c.skew*d),margin=R*1.01;
   if(u>c.wall+.26+margin)continue;
   if(d>=c.gate-.205-R)return true;
   if(d<-.04-R){
    if(c.id==='N11'&&d>=-.49-R&&u<c.inner+margin)return true;
    continue
   }
   if(u<=c.inner+margin||u>=c.width(d+R)-margin)return true;
  }
  return false
 }
 return {surface,blocked}
}

function courtSeal(T,isJu){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=384;
 const ctx=canvas.getContext('2d');
 ctx.translate(192,192);ctx.fillStyle='#e6dfd5';ctx.fillRect(-192,-192,384,384);
 ctx.strokeStyle=isJu?'#a37543':'#686765';ctx.lineWidth=13;
 ctx.beginPath();ctx.arc(0,0,169,0,2*Math.PI);ctx.stroke();
 ctx.strokeStyle=isJu?'#bc9463':'#858380';ctx.lineWidth=3;
 for(const [x,y,a] of [[-67,-91,-.6],[89,-37,.7],[-93,48,-1.32],[60,98,1.5]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  const petals=isJu?14:5;
  for(let j=0;j<petals;j++){
   ctx.rotate(2*Math.PI/petals);ctx.beginPath();
   ctx.ellipse(0,22,isJu?6:12,22,0,0,2*Math.PI);ctx.stroke()
  }
  ctx.restore()
 }
 ctx.fillStyle=isJu?'#98262b':'#23335c';ctx.font='bold 138px KaiTi, STKaiti, SimSun, serif';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(isJu?'菊':'兰',0,-66);ctx.fillText('苑',0,68);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return map
}
export function buildCourtyards45(T,S,scene){
 const reports=[];
 for(const c of courtSections45(S)){
  const {x,z,id,n,t,r,inner,outer,upper,base,top,run,gate,wall,split,point}=c;
  const isJu=id==='N11',floor=base-.43,shrink=split*t;
  const pos=[],rgb=[],colors=new Map();
  let seed=isJu?726:745;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function color(h){if(!colors.has(h))colors.set(h,new T.Color(h).toArray());return colors.get(h)}
  function v(u,d,y){return [x+u-c.skew*d,y,z-d]}
  function tri(a,b,e,tone){
   const C=color(tone);pos.push(...a,...b,...e);rgb.push(...C,...C,...C)
  }
  function quad(a,b,e,f,tone){tri(a,b,e,tone);tri(a,e,f,tone)}
  // Raked caps and retaining courses share the ascent profile.
  function solid(a,b,l,h,y,Y,tone,p=y,P=Y){
   const A=v(a,l,y),B=v(b,l,y),C=v(b,l,Y),D=v(a,l,Y),
         E=v(a,h,p),F=v(b,h,p),G=v(b,h,P),H=v(a,h,P);
   quad(A,B,C,D,tone);quad(F,E,H,G,tone);
   quad(E,A,D,H,tone);quad(B,F,G,C,tone);
   quad(D,C,G,H,tone);quad(E,F,B,A,tone)
  }
  const trim=0xdedbd3,rock=0x999892,shale=0x847269,red=0x9b412e,dark=0x282528;
  for(const face of S.grade22.facets25(x-outer-2.3,z-.24,x+outer+2.3,z+7.6)){
   const pts=face.map(([X,Y,Z])=>[X,Y+.040,Z]);
   for(let i=1;i<pts.length-1;i++)tri(pts[0],pts[i+1],pts[i],0xb9b6af)
  }
  // Fine expansion joints follow the triangulated grade on the plaza.
  function seam(a,b,l,h){
   for(const face of S.grade22.facets25(a,l,b,h)){
    const pts=face.map(([X,Y,Z])=>[X,Y+.042,Z]);
    for(let i=1;i<pts.length-1;i++)tri(pts[0],pts[i+1],pts[i],0x929089)
   }
  }
  for(let k=-Math.floor(outer+2);k<=outer+2;k++)seam(x+k-.005,x+k+.005,z,z+7.6);
  for(let k=0;k<13;k++)seam(x-outer-2.3,x+outer+2.3,z+k*.6,z+k*.6+.009);
  for(let side of [-1,1]){
   const box=(a,b,...args)=>side>0?solid(a,b,...args):solid(-b,-a,...args);
   for(let i=0;i<n;i++){
    const l=i*t,h=(i+1)*t,y=base+(i+1)*r,w=i<split?outer:upper;
    box(inner,w,l,h,floor,y-.047,rock);
    box(inner,w,l-.016,h,y-.047,y,[0xc6c3bb,0xb9b6af,0xbdbab4][i%3]);
    box(inner,w,l-.017,l-.016,y-.045,y-.036,0x7d7971);
    const joint=inner+(w-inner)*(i%2?.64:.37);
    box(joint-.004,joint+.004,l,h,y,y+.0017,0x8d8c86)
   }
   const edge=(a,b,l,h)=>{
    const y=base+.32+l*r/t,Y=base+.32+h*r/t;
    box(a,b,l,h,floor,y-.064,shale,floor,Y-.064);
    box(a-.015,b+.015,l,h,y-.064,y,rock,Y-.064,Y)
   };
   edge(inner-.165,inner,0,run);
   edge(outer,outer+.176,0,shrink);
   if(isJu){
    edge(upper,upper+.176,shrink,run);
    edge(upper+.176,outer+.176,shrink,shrink+.16);
    box(upper+.03,outer+.167,shrink+.16,gate,floor,base+.34+shrink*r/t,0x4f5829,floor,top+.25)
   }
   for(const [a,b] of [[inner-.165,inner],[upper,upper+.176]]){
    box(a,b,run,gate,floor,top+.249,shale);
    box(a-.015,b+.015,run,gate,top+.249,top+.32,rock)
   }
   box(inner,upper,run,gate,floor,top,0xbebcb5);
   box(upper+.176,wall+.06,run,gate,floor,top+.24,0x59622e)
  }
  // Raised planted centre: dark stone base, capped border and a planted slope.
  const bed=inner-.165;
  solid(-bed,bed,0,run,floor,base+.249,0x555530,floor,top+.249);
  solid(-bed,bed,run,gate,floor,top+.249,0x555530);
  solid(-inner,inner,-.176,0,floor,base+.26,shale);
  solid(-inner-.014,inner+.014,-.194,0,base+.26,base+.32,rock);
  for(let j=0;j<3;j++)solid(-inner,inner,-.178,-.176,base+j*.081,base+j*.081+.008,0x675548);
  function blades(u,d,y,size,flower){
   const palette=isJu?[0x426426,0x33532c,0x698332,0x859443]:[0x4c7022,0x8b9d31,0x6e892d,0xb8ae38];
   for(let k=0;k<7;k++){
    const a=rand()*Math.PI*2,b=.5+rand()*.6,s=Math.cos(a),q=Math.sin(a);
    const A=v(u-.022*q,d+.022*s,y),B=v(u+.022*q,d-.022*s,y),
          C=v(u+.70*size*s,d+.70*size*q,y+size*b);
    const tint=palette[Math.floor(rand()*palette.length)];
    tri(A,B,C,tint);tri(B,A,C,tint)
   }
   if(flower){
    const e=size*.9;
    tri(v(u-.044,d,y+e),v(u+.044,d,y+e),v(u,d+.07,y+e+.064),0xcc4472);
    tri(v(u-.044,d,y+e),v(u,d-.06,y+e+.062),v(u+.044,d,y+e),0xea8fa2)
   }
  }
  for(let i=0;i<(isJu?725:440);i++){
   const d=.05+rand()*(gate-.42),u=(2*rand()-1)*(bed-.062),middle=isJu&&Math.abs(u)<.485;
   blades(u,d,base+.216+Math.min(d,run)*r/t,(middle?.36:.19)+.09*rand(),middle&&rand()>.55)
  }
  if(isJu)for(let j=-8;j<=8;j++){
   const u=j*.195,d=-.358,y=c.ground(u,d)+.035;
   for(let k=0;k<10;k++){
    const a=k*Math.PI/5,b=(k+1)*Math.PI/5;
    const pot=(a,r,Y)=>v(u+r*Math.cos(a),d+r*Math.sin(a),y+Y);
    quad(pot(a,.068,0),pot(b,.068,0),pot(b,.09,.175),pot(a,.09,.175),0x904830);
    quad(pot(a,.094,.15),pot(b,.094,.15),pot(b,.094,.191),pot(a,.094,.191),0x9f5742);
    tri(pot(a,.094,.187),pot(b,.094,.187),v(u,d,y+.187),0x513b2e)
   }
   blades(u,d,y+.184,.119,false)
  }
  // Retaining wall at the enclosed rear and masonry portal with two real openings.
  const F=gate-.204,B=gate+.24,W=wall+.075,lintel=top+2.83;
  solid(-W,W,F,B,floor,top,0xa89f93);
  // A narrow raised strip behind the controlled doors returns to a rail.
  const rim=gate+1.245;
  solid(-W+.073,W-.073,B,rim,floor,top-.082,shale);
  solid(-W+.05,W-.05,B,rim+.019,top-.082,top,rock);
  for(let d=0;d<5;d++){
   const h=base+.28+d*.45;solid(-W+.073,W-.073,rim,rim+.013,h,h+.022,0x706059)
  }
  for(const Y of [.06,.683,1.107])solid(-W+.048,W-.048,rim-.094,rim-.04,top+Y,top+Y+.044,dark);
  const count=Math.ceil((2*W-.16)/.124);
  for(let j=0;j<=count;j++){
   const a=(W-.08)*(2*j/count-1);
   solid(a-.014,a+.014,rim-.080,rim-.056,top,top+1.111,dark)
  }
  solid(-inner+.12,inner-.12,F,B,top,lintel,trim);
  solid(-W,W,F,B,lintel,lintel+.36,red);
  solid(-W-.045,W+.045,F-.052,B+.043,lintel+.36,lintel+.54,trim);
  solid(-W-.075,W+.075,F-.073,B+.06,lintel+.54,lintel+.60,0xc4c1ba);
  solid(-inner+.095,inner-.095,F-.03,B,lintel+.54,lintel+.79,trim);
  solid(-inner+.072,inner-.072,F-.053,B+.024,lintel+.79,lintel+.856,0xccc8be);
  for(const side of [-1,1]){
   const box=(a,b,...args)=>side>0?solid(a,b,...args):solid(-b,-a,...args);
   // A short barred return joins the recessed exterior gable above the sill.
   // The lower support stays within the surveyed opening.
   const wing=isJu?.34:.19;
   box(W-.052,W+wing,F-.014,F+.079,top-.02,top+.103,dark);
   for(const h of [1.1,1.92])box(W-.048,W+wing,F-.014,F+.053,top+h,top+h+.045,dark);
   for(let j=0;j<3;j++)box(W+j*wing/3,W+j*wing/3+.021,F,F+.031,top+.05,top+1.92,dark);
   for(const [l,h] of [[inner-.17,inner+.053],[upper-.06,W]]){
    box(l,h,F-.033,B,top,lintel,red);
    for(let i=1;i<=37;i++)box(l,h,F-.038,F-.033,top+i*.075,top+i*.075+.005,0x744335)
   }
   const left=inner+.053,right=upper-.06,mid=(left+right)*.5;
   box(left,right,F,B,lintel-.172,lintel,trim);
   box(left,left+.061,F,B,top,lintel-.172,trim);
   box(right-.061,right,F,B,top,lintel-.172,trim);
   const a=left+.061,b=right-.061,bars=Math.round((b-a)/.10);
   for(let i=0;i<=bars;i++){
    const u=a+(b-a)*i/bars;
    box(u-.014,u+.014,gate-.066,gate-.035,top+.032,top+1.94,dark)
   }
   for(const y of [0,.925,1.922])box(a,b,gate-.076,gate-.03,top+.022+y,top+.059+y,dark);
   box(mid-.019,mid+.019,gate-.082,gate-.026,top+.019,top+1.995,dark);
   if(isJu){
    box(mid-.009,mid+.009,F-.111,F-.092,top+2.27,lintel,0x773428);
    const circ=(angle,y,w)=>v(side*mid+w*Math.cos(angle),F-.16+w*Math.sin(angle),top+y);
    const rings=[[1.94,.02],[2.036,.043],[2.076,.119],[2.158,.21],[2.294,.234],[2.397,.156],[2.423,.083],[2.435,.012]];
    for(let j=1;j<rings.length;j++)for(let i=0;i<16;i++){
     const a=i*Math.PI/8,b=(i+1)*Math.PI/8,tone=j<=2||j===7?0xdba544:i%2?0xa81822:0xc62229;
     quad(circ(a,...rings[j-1]),circ(b,...rings[j-1]),circ(b,...rings[j]),circ(a,...rings[j]),tone)
    }
   }
  }
  // Outer low borders sit tight to the converging walls.
  for(const side of [-1,1]){
   const width=isJu?.41:.18,at=outer+.175;
   const a=side>0?at:-at-width,b=side>0?at+width:-at;
   solid(a,b,.08,shrink,floor,base+.13,0x525c2d,floor,base+shrink*r/t+.21);
   for(let i=0;i<100;i++){
    const d=.12+rand()*(shrink-.22);
    blades(side*(at+.04+rand()*(width-.08)),d,base+.095+d*r/t,.16+rand()*.13,false)
   }
  }
  const sign=Math.min(inner*2-.475,2.096);
  solid(-inner+.15,inner-.15,F-.034,F,top+.1,lintel+.1,0xe9e6df);
  solid(-inner+.185,inner-.185,F-.061,F-.034,top+.176,lintel+.043,0xcac3b6);
  solid(-inner+.22,inner-.22,F-.072,F-.061,top+.22,lintel,0xe6dfd5);
  const root=new T.Group();root.name=c.title+' / 外阶及上平台';root.userData.absolute22=true;
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geometry.computeVertexNormals();geometry.computeBoundingSphere();
  const mass=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.88}));
  mass.receiveShadow=mass.castShadow=true;mass.userData.absolute22=true;root.add(mass);
  if(typeof document!=='undefined'){
   const seal=new T.Mesh(new T.PlaneGeometry(sign,sign),new T.MeshStandardMaterial({map:courtSeal(T,isJu),roughness:.8}));
   seal.userData.absolute22=true;seal.position.set(...v(0,F-.078,top+1.535));root.add(seal)
  }
  scene.add(root);reports.push({id,triangles:pos.length/9,top,run,gate,root})
 }
 return reports
}
