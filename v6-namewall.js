import {mountPrivateRelief} from './local-mark23.mjs';
import {calligraphy} from './lettering.js';
// Meizhou Bay V6 | north-up world; coordinate numbers are visual estimates, not survey data.
export function buildNameWall(T,scene,position=[0,0,0]){
 const g=new T.Group();g.name='v6-as-built-namewall';g.userData.logo='optional private artwork';g.position.set(...position);scene.add(g);
 const mat=(opts={})=>new T.MeshStandardMaterial({roughness:.82,...opts});
 function mesh(geom,material,pos){let m=new T.Mesh(geom,material);m.position.set(...pos);m.receiveShadow=true;m.castShadow=true;g.add(m);return m}
 function poly(a,b,c,d,material,us=1,vs=1){let h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));h.setAttribute('uv',new T.Float32BufferAttribute([0,0,us,0,us,vs,0,0,us,vs,0,vs],2));h.computeVertexNormals();material.side=T.DoubleSide;return mesh(h,material,[0,0,0])}
 const W=14,H=1.3530803,hW=7,tW=6.9563082,dz=0.4876079,th=0.2508306;
 const fz=y=>.16-y*dz/H, w=y=>hW-(hW-tW)*y/H;
 const stone=mat({color:0xf8f7f4,roughness:.81});
 // Pale speckled facing generated in local UV, without an external photograph.
 const fleck=document.createElement('canvas');fleck.width=fleck.height=256;
 const c2=fleck.getContext('2d'),dots=c2.createImageData(256,256);let seed=667;
 for(let i=0;i<dots.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const r=(seed>>>21)/2048;const val=Math.floor(248-12*r-(r>.954?32:0));dots.data.set([val,val+2,val+5,255],i)}
 c2.putImageData(dots,0,0);const rough=new T.CanvasTexture(fleck);rough.colorSpace=T.SRGBColorSpace;rough.wrapS=rough.wrapT=T.RepeatWrapping;rough.repeat.set(10,1);rough.anisotropy=4;stone.map=rough;
 const edge=mat({color:0xc1bfb3});
 const A=[-hW,0,fz(0)],B=[hW,0,fz(0)],C=[tW,H,fz(H)],D=[-tW,H,fz(H)];
 const back=p=>[p[0],p[1],p[2]-th];poly(A,B,C,D,stone);poly(back(B),back(A),back(D),back(C),edge);
 poly(D,C,back(C),back(D),stone);poly(B,back(B),back(C),C,edge);poly(back(A),A,D,back(D),edge);
 // Tile joints remain fine, subdued and physical; they are not decorative whitebox outlines.
 poly(back(A),back(B),B,A,edge);
 const seam=mat({color:0x979d9e});const h=.005;for(const y of [.72])poly([-w(y),y,fz(y)+.003],[w(y),y,fz(y)+.003],[w(y+h),y+h,fz(y+h)+.003],[-w(y+h),y+h,fz(y+h)+.003],seam);
 for(let x=-5.64;x<6.5;x+=1.42)poly([x,0,fz(0)+.004],[x+.01,0,fz(0)+.004],[x+.01,H,fz(H)+.004],[x,H,fz(H)+.004],seam);
 const cx=-4.4585002,cy=1.2885076,cz=0.3177245,rad=1.1073960,depth=1.1879218;
 const side=mat({color:0x9c3c32,roughness:.50,metalness:.08}),disc=mat({color:0x963329,roughness:.57,metalness:.06});
 let cyl=mesh(new T.CylinderGeometry(rad,rad,depth,96,1,false),[side,side,side],[cx,cy,cz-depth/2]);cyl.rotation.x=Math.PI/2;
 mesh(new T.CircleGeometry(rad*.989,96),disc,[cx,cy,cz+.003]);
 const band=mesh(new T.TorusGeometry(rad*.995,.019,6,112),mat({color:0xb2947e,metalness:.3}),[cx,cy,cz+.005]);
 const bronze=mat({color:0xaa6046,roughness:.49,metalness:.33});
 const inscription=mesh(calligraphy(T,-2.766,5.95,.37,1.228,fz),bronze,[0,0,0]);
 inscription.name='raised-calligraphic-letter-shapes';inscription.userData.design='original-lettering';
 // The wall is washed locally after dusk. No projected image or additional dynamic shadow map.
 const redRim=band.material;
 const updateMasonry=n=>{
  stone.emissive.setRGB(.069+.419*n,.065+.27*n,.06+.085*n);stone.emissiveIntensity=1;
  edge.emissive.setRGB(.33,.20,.10);edge.emissiveIntensity=.25*n;
  redRim.emissive.setRGB(.25,.64,1);redRim.emissiveIntensity=2.9*n;
  disc.emissive.setRGB(.051+.57*n,.023+.99*n,.015+1.58*n);disc.emissiveIntensity=1;
  bronze.emissive.setRGB(.088,.036,.019);bronze.emissiveIntensity=.48+.21*n
 };
 scene.userData.updateMasonry=updateMasonry;
 scene.userData.nameWallReady=mountPrivateRelief(T,g,disc,inscription,fz);

// Layered metal drum, warm granite cap and separate cast rim. No source image embedded.
 const lip=mat({color:0x682821,metalness:.25,roughness:.51}),bronzeEdge=mat({color:0xb3755c,roughness:.44,metalness:.34});
 function trim36(x,y,z,w,h,d,material){
  const m=mesh(new T.BoxGeometry(w,h,d),material,[x,y,z]);m.name='V36 / masonry trim';return m
 }
 trim36(0,.009,.022,14.037,.064,.475,edge);
 const cap36=trim36(0,H+.011,fz(H)-th*.51,13.96,.031,th+.046,stone);
 cap36.material=mat({color:0xdbd7cb,roughness:.87});
 for(const k of [.044,.232,.579,.949]){
   const r0=k===.044?.021:.009;
   const ring36=mesh(new T.TorusGeometry(rad+.002,r0,6,96),k===.044?bronzeEdge:lip,[cx,cy,cz-depth*k]);
   ring36.name='V36 / 徽鼓嵌线'
 }
 for(const [r0,t] of [[.960,.008],[.922,.004]]){
  mesh(new T.TorusGeometry(rad*r0,t,5,112),lip,[cx,cy,cz+.01])
 }

 // Bake local occlusion of the raised lettering and drum in the generated stone UV.
 scene.userData.nameWallReady=Promise.resolve(scene.userData.nameWallReady).then(()=>{
  const bmp=document.createElement('canvas'),mask=document.createElement('canvas');
  for(const s of [bmp,mask]){s.width=2048;s.height=224}
  const c=bmp.getContext('2d'),a=mask.getContext('2d');
  c.fillStyle=c.createPattern(fleck,'repeat');c.fillRect(0,0,2048,224);
  a.fillStyle='black';a.beginPath();a.ellipse((cx+7)*2048/14,224*(1-cy/H),rad*2048/14,rad*224/H,0,0,Math.PI*2);a.fill();
  const geo=inscription.geometry,ps=geo.attributes.position,ix=geo.index;
  for(let i=0;i<(ix?.count||ps.count);i+=3){
   a.beginPath();
   for(let j=0;j<3;j++){
    const idx=ix?ix.getX(i+j):i+j,x=(ps.getX(idx)+7)*2048/14,y=224*(1-ps.getY(idx)/H);
    if(j)a.lineTo(x,y);else a.moveTo(x,y);
   }
   a.closePath();a.fill()
  }
  c.globalAlpha=.16;c.filter='blur(3.4px)';c.drawImage(mask,1.9,2.7);
  c.globalAlpha=.21;c.filter='blur(1.5px)';c.drawImage(mask,0,0);
  const face=new T.CanvasTexture(bmp);face.colorSpace=T.SRGBColorSpace;face.anisotropy=4;
  stone.map=face;stone.needsUpdate=true;rough.dispose();
  g.userData.contact36={width:bmp.width,height:bmp.height,faces:(ix?.count||ps.count)/3};
  updateMasonry(0);return g.userData.localMark
 });

 return g
}
