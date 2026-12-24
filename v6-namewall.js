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
 const stone=mat({color:0xe5eaee,roughness:.81});
 // Pale speckled facing generated in local UV, without an external photograph.
 const fleck=document.createElement('canvas');fleck.width=fleck.height=256;
 const c2=fleck.getContext('2d'),dots=c2.createImageData(256,256);let seed=667;
 for(let i=0;i<dots.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const r=(seed>>>21)/2048;const val=Math.floor(248-12*r-(r>.954?32:0));dots.data.set([val,val+2,val+5,255],i)}
 c2.putImageData(dots,0,0);const rough=new T.CanvasTexture(fleck);rough.colorSpace=T.SRGBColorSpace;rough.wrapS=rough.wrapT=T.RepeatWrapping;rough.repeat.set(10,1);rough.anisotropy=4;stone.map=rough;
 const edge=mat({color:0xbebcb7});
 const A=[-hW,0,fz(0)],B=[hW,0,fz(0)],C=[tW,H,fz(H)],D=[-tW,H,fz(H)];
 const back=p=>[p[0],p[1],p[2]-th];poly(A,B,C,D,stone);poly(back(B),back(A),back(D),back(C),edge);
 poly(D,C,back(C),back(D),stone);poly(B,back(B),back(C),C,edge);poly(back(A),A,D,back(D),edge);
 // Tile joints remain fine, subdued and physical; they are not decorative whitebox outlines.
 poly(back(A),back(B),B,A,edge);
 const seam=mat({color:0x979d9e});const h=.005;for(const y of [.72])poly([-w(y),y,fz(y)+.003],[w(y),y,fz(y)+.003],[w(y+h),y+h,fz(y+h)+.003],[-w(y+h),y+h,fz(y+h)+.003],seam);
 for(let x=-5.64;x<6.5;x+=1.42)poly([x,0,fz(0)+.004],[x+.01,0,fz(0)+.004],[x+.01,H,fz(H)+.004],[x,H,fz(H)+.004],seam);
 const cx=-4.4585002,cy=1.2885076,cz=0.3177245,rad=1.1073960,depth=1.1879218;
 const side=mat({color:0xa33c32,roughness:.53,metalness:.08}),disc=mat({color:0x963329,roughness:.57,metalness:.06});
 let cyl=mesh(new T.CylinderGeometry(rad,rad,depth,96,1,false),[side,side,side],[cx,cy,cz-depth/2]);cyl.rotation.x=Math.PI/2;
 mesh(new T.CircleGeometry(rad*.989,96),disc,[cx,cy,cz+.003]);
 const band=mesh(new T.TorusGeometry(rad*.995,.019,6,112),mat({color:0xb1a395,metalness:.3}),[cx,cy,cz+.005]);
 const bronze=mat({color:0x895d48,roughness:.41,metalness:.23});
 const inscription=mesh(calligraphy(T,-2.766,5.95,.37,1.228,fz),bronze,[0,0,0]);
 inscription.name='raised-calligraphic-letter-shapes';inscription.userData.design='original-lettering';
 // The wall is washed locally after dusk. No projected image or additional dynamic shadow map.
 const redRim=band.material;
 const updateMasonry=n=>{
  stone.emissive.setRGB(.99,.65,.287);stone.emissiveIntensity=.48*n;
  edge.emissive.setRGB(.33,.20,.10);edge.emissiveIntensity=.25*n;
  redRim.emissive.setRGB(.25,.64,1);redRim.emissiveIntensity=2.9*n;
  disc.emissive.setRGB(.43,.66,1);disc.emissiveIntensity=1.77*n;
  bronze.emissive.setRGB(.25,.145,.065);bronze.emissiveIntensity=.13*n
 };
 scene.userData.updateMasonry=updateMasonry;
 scene.userData.nameWallReady=mountPrivateRelief(T,g,disc,inscription,fz);
 return g
}
