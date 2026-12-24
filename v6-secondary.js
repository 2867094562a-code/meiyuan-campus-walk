// RC2. Independent architectural sketch. Its sizes, materials and details are illustrative.
// Coordinates below are generic exhibit units, not survey data. No operational controls.
export function buildSecondGate(T){
 const g=new T.Group();g.name='V10 / illustrative public pavilion';g.userData.approximate=true;g.userData.scope='architectural-sketch';
 const M=(c,options={})=>new T.MeshStandardMaterial({color:c,roughness:.82,...options});
 const stone=M(0xc9c9bf),stone2=M(0x959c96),metal=M(0x576364,{roughness:.39,metalness:.23}),dark=M(0x35474a,{roughness:.35,metalness:.24}),cream=M(0xe7e4da),
 red=M(0xbd5844), white=M(0xf8f2df), walk=M(0xcabdad),bike=M(0x8faca1),line=M(0xeae2c7),tar=M(0x676e6d),fl=M(0xa99b89),brick=M(0xa15a45),edge=M(0x99a49e);
 let canvas=document.createElement('canvas');canvas.width=64;canvas.height=128;let k=canvas.getContext('2d'),gr=k.createLinearGradient(0,0,15,128);gr.addColorStop(0,'#c7dce1');gr.addColorStop(.45,'#85a1aa');gr.addColorStop(.52,'#829f9b');gr.addColorStop(1,'#394f59');k.fillStyle=gr;k.fillRect(0,0,64,128);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const glass=M(0xffffff,{map:tex,roughness:.25,metalness:.14});
 // Small repeatable surface variation for cast concrete, roadway and coated metal.
 const seedTexture=(lo,hi,seed=29)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let a=x.createImageData(128,128);for(let n=0;n<a.data.length;n+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const v=lo+(hi-lo)*((seed>>>8)/16777215);a.data[n]=v;a.data[n+1]=v;a.data[n+2]=v;a.data[n+3]=255}x.putImageData(a,0,0);const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(4,3);tex.colorSpace=T.SRGBColorSpace;return tex};tar.map=seedTexture(224,253);stone.map=seedTexture(236,255);
 const batches=new Map(), transform=new T.Object3D();
 function box(x,y,z,w,h,d,mat,rot=0){if(!batches.has(mat))batches.set(mat,[]);transform.position.set(x,y,z);transform.rotation.set(0,rot,0);transform.scale.set(w,h,d);transform.updateMatrix();batches.get(mat).push(transform.matrix.clone())}
 function mesh(geom,mat){let m=new T.Mesh(geom,mat);m.receiveShadow=true;m.castShadow=true;g.add(m);return m}
 function cap(x,y,z,w,d,h,r,mat){const s=new T.Shape();let l=-w/2,b=-d/2,R=w/2,a=d/2;s.moveTo(l+r,b);s.lineTo(R-r,b);s.quadraticCurveTo(R,b,R,b+r);s.lineTo(R,a-r);s.quadraticCurveTo(R,a,R-r,a);s.lineTo(l+r,a);s.quadraticCurveTo(l,a,l,a-r);s.lineTo(l,b+r);s.quadraticCurveTo(l,b,l+r,b);const geo=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:4});geo.rotateX(-Math.PI/2);const m=mesh(geo,mat);m.position.set(x,y,z);return m}
 function face(x,y,z,w,h,paint,ori='vertical'){const c=document.createElement('canvas');c.width=512;c.height=256;const p=c.getContext('2d');paint(p);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:T.DoubleSide}));plane.position.set(x,y,z);if(ori==='ground')plane.rotation.x=-Math.PI/2;g.add(plane);return plane}
 // Only the existing public map landmark fixes the site location; all relative geometry is interpretive.
 // An unmeasured short paving transition, not a mapped road network.
 box(0,.018,6.44,23.7,.065,2.56,tar);box(0,.035,7.77,23.7,.07,.14,stone2);
 box(0,.047,-6.00,12.23,.08,1.89,tar);for(const i of [-1,1])box(i*7.55,.062,-6.00,2.81,.09,1.89,i<0?walk:bike);
 cap(0,.012,0,19.2,10.4,.055,.28,edge);box(0,.065,0,12.32,.07,10.25,tar);
 for(const i of [-1,1]){
   box(i*7.56,.092,0,2.85,.12,10.2,i<0?walk:bike);box(i*6.16,.12,0,.18,.17,10.2,stone);box(i*9.13,.11,0,.19,.15,10.2,stone);
   for(let n=-4;n<=4;n++)box(i*7.56,.155,n*1.09,2.61,.008,.019,i<0?fl:edge);
   for(let n=-2;n<=2;n++)box(i*5.78,.103,n*2.1,.069,.012,1.25,line)
 }
 cap(0,.09,0,2.54,5.65,.22,.68,stone2);cap(0,.31,0,2.51,5.60,.07,.66,cream);
 // Small central booth: continuous sill, tall glazing, mullions and three separate roof profiles.
 cap(0,.38,-.18,2.12,2.65,.75,.11,brick);cap(0,1.09,-.18,2.19,2.70,.1,.09,stone);
 box(0,1.80,-.18,2.02,1.27,2.49,glass);for(const x of [-.998,.998])for(const z of [-1.412,1.05])box(x,1.80,z,.09,1.35,.09,dark);
 for(const x of [-.37,.37])for(const z of [-1.439,1.082])box(x,1.81,z,.045,1.26,.045,metal);
 for(const x of [-1.025,1.025])for(const z of [-.64,.23])box(x,1.8,z,.045,1.27,.045,metal);
 for(const z of [1.09,-1.44])box(0,2.16,z,2.03,.042,.044,metal);
 for(const x of [-1.028,1.028])box(x,2.16,-.18,.043,.042,2.45,metal);
 for(let n=0;n<3;n++)for(const z of [1.15,-1.51])box(0,.55+n*.19,z,1.95,.012,.012,fl);
 // Projecting lintel, top sill and terracotta courses. Public exterior only.
 for(const side of [-1,1]){
  box(side*1.07,1.15,-.18,.078,.094,2.76,cream);
  for(let j=0;j<6;j++)box(side*1.063,.48+j*.098,-.18,.015,.009,2.42,fl);
  box(0,2.39,-.18+side*1.31,2.23,.078,.09,metal);
 }
 cap(0,2.44,-.18,2.14,2.67,.16,.08,cream);cap(0,2.59,-.15,3.24,3.48,.12,.24,metal);cap(0,2.70,-.15,3.33,3.57,.19,.26,cream);cap(0,2.89,-.15,3.22,3.48,.055,.24,dark);
 face(0,2.786,1.639,1.48,.17,(c)=>{c.font='bold 128px Microsoft YaHei';c.fillStyle='#384e51';c.textAlign='center';c.textBaseline='middle';c.fillText('门 卫',256,131)});
 // Fixed striped props; not functional actuators or simulations.
 for(const i of [-1,1]){
  box(i*1.49,.60,.85,.42,.99,.49,stone);box(i*1.49,.99,.85,.46,.23,.53,dark);box(i*3.45,1.02,.85,3.70,.11,.095,white);
  for(let n=0;n<5;n++)box(i*(1.9+n*.67),1.02,.85,.33,.113,.10,red);
 }
 // Two distinct outer paths; the side assigned to each icon is a presentation choice only.
 for(const i of [-1,1]){
   for(const q of [-1,1]){const xx=i*7.56+q*.91;
     cap(xx,.17,-1.77,.27,1.27,.66,.10,stone2);cap(xx,.83,-1.77,.30,1.32,.105,.12,metal);
     box(xx,.59,-1.111,.18,.24,.023,cream);box(xx,.60,-1.10,.105,.035,.014,metal);
    }
 }
 const glyph=(x,kind)=>face(x,.163,2.25,1.65,1.33,c=>{c.strokeStyle='#fbf8e8';c.fillStyle='#fbf8e8';c.lineWidth=13;c.lineCap='round';c.lineJoin='round';let path=(v)=>{c.beginPath();v.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};let circle=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);fill?c.fill():c.stroke()};if(kind==='walk'){circle(264,40,16,true);path([[245,78],[269,92],[292,118]]);path([[251,72],[230,132],[249,159],[267,221]]);path([[232,133],[219,168],[194,210]]);path([[244,85],[215,105],[195,132]])}else{circle(169,162,46);circle(348,162,46);path([[168,161],[216,90],[265,159],[168,161]]);path([[217,98],[302,98],[265,159]]);path([[348,162],[307,74],[288,60],[274,62]]);path([[215,89],[208,73],[186,73]])}},'ground');
 glyph(-7.55,'walk');glyph(7.55,'bike');
 for(const i of [-1,1])face(i*3.52,.108,2.98,1.35,2.30,c=>{c.fillStyle='#f4f0dc';c.translate(256,128);if(i>0)c.rotate(Math.PI);c.beginPath();[[-34,105],[34,105],[34,-8],[98,-8],[0,-110],[-98,-8],[-34,-8]].forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()},'ground');
 const unit=new T.BoxGeometry();for(const [mat,mats] of batches){const o=new T.InstancedMesh(unit,mat,mats.length);mats.forEach((m,i)=>o.setMatrixAt(i,m));o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=true;o.receiveShadow=true;g.add(o)}
 return g;}
