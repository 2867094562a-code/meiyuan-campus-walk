// Reading gallery details observed in 图文中心_008, 014, 018, 032 and 034.
// Small modules are placed in the room's own frame, not the world XZ axes.
import {fillLibraryCases45} from './libraryScreen45.mjs';
export function galleryFit45(levels){
 const shelves=[],pots=[],sofas=[],rear=[],colliders=[];
 function block(x,z,w,d,y,t){colliders.push({x,z,w:w/2,d:d/2,y,t})}
 for(const [i,y] of levels.entries()){
  if(i>0&&i<7){
   // Preserve the original north reading rooms, fire stair and lift alcove.
   for(const side of [-1,1]){
    const row=(i===2||i===3)?Array.from({length:11},(_,k)=>(k-5)*1.724):[-6.1,-2.05,2,6.05];
    for(const z of row){
     const x=side*16.8;
     shelves.push([x,z,y]);block(x,z,4.08,.76,y,2.17)
    }
   }
  }
  if(i===0||i===1||i===3||i===5){
   for(const sign of [-1,1])for(const z of [-8.85,8.85]){
    if(sign>0&&(i===0||i===1)||i===0&&z>0)continue;
    const x=sign*(i===0?8.6:12.72);
    pots.push([x,z,y]);block(x,z,.52,.52,y,1.09)
   }
  }
  if(i===1){
   // Pairs of back-to-back lounge chairs over the rear book wall in 034.
   for(const x of [-5.4,-1.95,1.95,5.4]){
    rear.push([x,12.69,y]);
    block(x,12.69,2.66,1.12,y,.88)
   }
   for(const sign of [-1,1])for(const z of [-4.8,-1.6,1.6,4.8]){
    const x=sign*12.5;
    sofas.push([x,z,y,sign]);block(x,z,.81,2.05,y,.87)
   }
  }
 }
 function blocked(x,z,y,H,r){
  if((Math.abs(x)<8||Math.abs(z)>10)&&(z<11.7||z>13.82))return false;
  for(const f of colliders){
   if(y>=f.y+f.t||y+H<=f.y+.01)continue;
   const dx=Math.max(0,Math.abs(x-f.x)-f.w),dz=Math.max(0,Math.abs(z-f.z)-f.d);
   if(dx*dx+dz*dz<r*r)return true
  }
  return false
 }
 return {shelves,pots,sofas,rear,blocked}
}
export function furnishGallery45(T,root,q,box){
 const birch=0xbf9267,linen=0xe6dfcd,steel=0xb4b8b6;
 const {pots,sofas,shelves}=q.fit;
 // Wrap the low book wall around both returns.
 for(const s of [-1,1]){
  const mid=4.13,len=7.28;
  const x=s*5.85;
  if(s<0){
   // Books turn at the far side of the secondary flight. Only the top ledge
   // of the centre divider carries a white guard.
   for(let j=0;j<5;j++)box(-10.316,3.82+.352*j,8.99,.222,.042,2.66,0xc5945f);
   for(let j=0;j<=3;j++)box(-10.32,4.514,7.73+j*.84,.206,1.394,.032,birch);
   continue
  }
  box(x-s*.013,4.515,mid,.046,1.411,len,0x724832);
  for(let j=0;j<5;j++)box(x-s*.073,3.82+.352*j,mid,.222,.042,len,0xc5945f);
  const n=Math.ceil(len/1.19);
  for(let j=0;j<=n;j++)box(x-s*.078,4.514,mid-len/2+j*len/n,.206,1.394,.032,birch)
 }
 // One shared atlas is rasterised once. Each visible shelf has a few
 // irregular empty slots, differing spine heights and unprinted label bands.
 const el=document.createElement('canvas');el.width=1024;el.height=512;
 const ctx=el.getContext('2d');let seed=3418;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const palette=['#603c34','#92856e','#a59373','#a3aaa6','#d5cfc1','#585c55','#833834','#536574','#6b6454','#6f7a80','#afa38e'];
 ctx.fillStyle='#403530';ctx.fillRect(0,0,1024,512);
 for(let j=0;j<6;j++){
  const floor=502-j*84;
  for(let x=2;x<1013;){
   const w=5+Math.floor(random()*11),h=43+Math.floor(random()*31);
   const top=floor-h;
   if(random()>.06){
    ctx.fillStyle=palette[Math.floor(random()*palette.length)];ctx.fillRect(x,top,w,h);
    ctx.fillStyle='#f1eaca';ctx.fillRect(x,floor-17,w,9);
    ctx.fillStyle='#fcf3e660';ctx.fillRect(x,top+4,1,h-4);ctx.fillRect(x+1,top+7,w-2,2)
   }
   x+=w+1
  }
  ctx.fillStyle='#dfc69c';ctx.fillRect(0,floor,1024,6)
 }
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const backs=new T.InstancedMesh(new T.PlaneGeometry(4,2.04),new T.MeshStandardMaterial({map,roughness:.85}),shelves.length*2);
 const pose=new T.Object3D();let k=0;
 function bookFace(x,y,z,sign,sx,sy,rot){
  pose.position.set(x,y,z);pose.scale.set(sx,sy,1);pose.rotation.y=rot??(sign===1?0:Math.PI);
  pose.updateMatrix();backs.setMatrixAt(k++,pose.matrix)
 }
 fillLibraryCases45(box);
 for(const [x,z,y] of shelves){
  box(x,y+1.056,z,4.03,2.06,.61,0x634832);
  for(const s of [-1,1]){
   bookFace(x,y+1.065,z+s*.317,s,1,1);
   box(x+2*s,y+1.09,z,.074,2.14,.76,0xb8773f);
   box(x,y+1.08,z+s*.326,.042,2.04,.045,steel);
   for(let j=0;j<=6;j++)box(x,y+.045+.34*j,z+s*.32,4.01,.027,.092,linen)
  }
 }
 backs.name='L01 / stacks';root.add(backs);
 for(const [x,z,y,s] of sofas){
  box(x,y+.21,z,.78,.34,2.04,0x465866);
  for(const a of [-1,1])box(x-s*.052,y+.472,z+a*.505,.64,.112,.988,0x708595);
  box(x+s*.337,y+.646,z,.121,.436,2.04,0x576978);
  for(const a of [-1,1])box(x-s*.01,y+.52,z+a*.989,.761,.236,.084,0x637b8a)
 }
 for(const [x,z,y] of q.fit.rear){
  for(const s of [-1,1]){
   const px=x+s*.959;
   const tint=s<0?0x4c6283:0x848c94;
   box(px,y+.17,z,.713,.286,1.046,tint);
   box(px-s*.037,y+.375,z,.653,.126,1.063,tint);
   box(px+s*.31,y+.593,z,.126,.518,1.076,tint);
   for(const edge of [-1,1])box(px,y+.434,z+edge*.506,.72,.201,.079,tint);
  }
  box(x,y+.021,z,.245,.04,.245,0x343635,0,0,'column');
  box(x,y+.333,z,.046,.651,.046,0x394043,0,0,'column');
  box(x,y+.674,z,.752,.069,.652,0xc79a75);
  box(x-.08,y+.72,z+.055,.204,.028,.274,0x735548,.28);
  box(x-.076,y+.742,z+.042,.184,.016,.249,0xede5c9,.28);
 }
 for(const [x,z,y] of pots){
  box(x,y+.243,z,.234,.466,.234,0xf4efde,0,0,'column');
  box(x,y+.458,z,.209,.055,.209,0x504635,0,0,'column');
  for(let j=0;j<16;j++){
   const a=j*2.4,h=.46+random()*.39;
   box(x+.15*Math.sin(a),y+.5+h*.36,z+.15*Math.cos(a),.105,h,.025,[0x496a47,0x698053,0x48694c,0x829462][j%4],a,.34+random()*.52,'leaves')
  }
 }
 // Light stone floor with cool joints. Restrict the overlay to the unoccupied court.
 const floor=new T.Mesh(new T.PlaneGeometry(25.6,24.8),new T.MeshStandardMaterial({roughness:.52,color:0xb2b2af}));
 floor.name='L01 / atrium stone floor';floor.rotation.x=-Math.PI/2;floor.position.y=.018;root.add(floor);
 floor.material.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 galleryLocal;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngalleryLocal=position.xy;');
  sh.fragmentShader='varying vec2 galleryLocal;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 a=galleryLocal;vec2 f=abs(fract(a/1.08+.5)-.5);
    vec2 line=1.-smoothstep(vec2(.001),vec2(.002)+fwidth(a),f);
    float light=1.-smoothstep(3.,15.,length(a));
    float joint=max(line.x,line.y);
    float stair=length(max(abs(a-vec2(0.,-5.5))-vec2(5.84,5.12),0.));
    vec2 cols=abs(a);
    float column=min(length(vec2(cols.x-11.45,min(cols.y,abs(cols.y-7.5)))),length(vec2(cols.y-11.45,min(cols.x,abs(cols.x-7.5)))));
    float pedestal=length(max(vec2(abs(a.x+2.6)-5.,abs(a.y-6.95)-.13),vec2(0.)));
    float contact=smoothstep(.0,.57,min(stair,column-.241))*(.84+.16*smoothstep(0.,.75,pedestal));
    float mottling=.018*sin(a.x*17.+.48*cos(a.y*11.))+.017*sin(floor(a.x/1.08)*37.+floor(a.y/1.08)*11.);
    diffuseColor.rgb*=(.665+light*.318+mottling-.19*joint)*(.57+.43*contact);
  `)
 }
}
