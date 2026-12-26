// Share solar.mjs' metre scale and deterministic scalar field. The opaque
// ground and the transparent ridge are prepared at different stages, so this
// material owns its small 128-square copy, including the mip chain.
function forestField54(T){
 const buf=new Uint8Array(128*128);let n=312045;
 for(let i=0;i<buf.length;i++){n^=n<<13;n^=n>>>17;n^=n<<5;buf[i]=n&255}
 const tex=new T.DataTexture(buf,128,128,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex
}
const forestShader54=`uniform sampler2D forestSeed54;
uniform vec3 meadow54;
varying vec2 footUV45;
varying vec2 forestXZ54;
float forestPatch54(vec2 p){
 vec2 t=mat2(.8,.6,-.6,.8)*p;
 return .45*texture2D(forestSeed54,p/1260.).r+.32*texture2D(forestSeed54,t/219.).r+
  .16*texture2D(forestSeed54,p/35.).r+.07*texture2D(forestSeed54,t/6.4).r;
}
`;
// Keep the support patch one texel inside the mesh. Only trees at the
// very last cells move, and their foliage and trunk use the same anchor.
export function supportedFoot45(x,y,z,w,ground){
 const r=w+1.045;
 if(ground(x-r,z-r)!=null&&ground(x+r,z-r)!=null&&ground(x-r,z+r)!=null&&ground(x+r,z+r)!=null)return [x,y,z];
 const inset=t=>Math.max(5*Math.floor(t/5)+r,Math.min(t,5*Math.floor(t/5)+5-r));
 const X=inset(x),Z=inset(z),level=ground(X,Z);
 return level==null?[x,y,z]:[X,level,Z]
}
// Outside woodland only, in world space. The opacity falloff at the
// boundary may never erase the part of the ground supporting a trunk.
export function woodlandFeet45(T,bed,stalks,ground){
 const W=1551,H=791,cover=new Uint8Array(W*H);
 // One byte per square metre. Leave all four bilinear taps opaque under
 // each foot, then roll off over a further 2.3 m. No image assets or I/O.
 for(const [[x,,z],[w]] of stalks){
  const u=x+760,v=z+560,r=1.45+w;
  const l=Math.max(0,Math.floor(u-r-2.3)),R=Math.min(W-1,u+r+2.3);
  for(let j=Math.max(0,Math.floor(v-r-2.3));j<=Math.min(H-1,v+r+2.3);j++){
   const dy=j-v;
   for(let i=l;i<=R;i++){
    const dx=i-u,dist=Math.sqrt(dx*dx+dy*dy);
    if(dist>=r+2.3)continue;
    const a=Math.min(1,(r+2.3-dist)/2.3),k=j*W+i;
    cover[k]=Math.max(cover[k],Math.round(255*a*a*(3-2*a)))
   }
  }
 }
 // The exposed edges lie on the 5 m grid. Their interpolated opacity
 // must remain zero even where a trunk is close to the forest boundary.
 for(let j=0;j<H;j++)for(let i=0;i<W;i+=j%5?5:1){
  const k=j*W+i;if(cover[k]===0)continue;
  const x=i-760,z=j-560;
  if(ground(x-.01,z-.01)==null||ground(x+.01,z-.01)==null||
     ground(x-.01,z+.01)==null||ground(x+.01,z+.01)==null)cover[k]=0
 }
 const mask=new T.DataTexture(cover,W,H,T.RedFormat);
 mask.minFilter=mask.magFilter=T.LinearFilter;mask.needsUpdate=true;
 bed.userData.woodlandFeet45=mask;
 const field=forestField54(T),meadow=new T.Color(0xd6d8c8);
 bed.addEventListener('dispose',()=>field.dispose());
 bed.onBeforeCompile=shader=>{
  shader.uniforms.rootField45={value:mask};
  shader.uniforms.forestSeed54={value:field};
  shader.uniforms.meadow54={value:meadow};
  shader.vertexShader='varying vec2 footUV45; varying vec2 forestXZ54;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n footUV45=(position.xz+vec2(760.5,560.5))/vec2(1551.,791.);\n forestXZ54=position.xz;');
  shader.fragmentShader=forestShader54+'uniform sampler2D rootField45;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float support45=texture2D(rootField45,footUV45).r;
   // Match the opaque exterior turf at the exposed rim and tree anchors.
   // Use the original terrain coverage for the transition into the woods.
   float inner54=smoothstep(.035,.97,diffuseColor.a);
   float warmth54=smoothstep(.14,.91,forestPatch54(forestXZ54));
   vec3 outer54=meadow54*mix(vec3(.087,.168,.067),vec3(.288,.382,.149),warmth54);
   vec2 soilUV54=mat2(.96,-.28,.28,.96)*forestXZ54;
   float soil54=texture2D(forestSeed54,soilUV54/16.).r;
   vec3 wood54=mix(outer54*vec3(.855,.965,.93),diffuseColor.rgb*vec3(.71,.72,.78),.26);
   wood54*=1.+.21*(soil54-.5);
   diffuseColor.rgb=mix(outer54,wood54,inner54)*(1.-support45*mix(.065,.132,inner54));
   // Soften the distant slope silhouette seen through the outer canopy.
   // The zero-opacity boundary and the support mask remain unchanged.
   float hillside54=smoothstep(506.,546.,forestXZ54.x);
   float cover54=1.-pow(max(0.,1.-diffuseColor.a),mix(1.,4.,hillside54));
   diffuseColor.a=max(cover54,support45);`)
 };
 bed.customProgramCacheKey=()=>'ridge-contact-v54';
 return mask
}
// Shear a unit-height pole so its base follows the local slope. The five
// ground samples are the actual vertices of the transformed lower rim.
// Keep the original upper tip at 63 percent of the crown height.
export function seatWoodland45(T,trunks,stalks,ground){
 const M=trunks.instanceMatrix.array,P=trunks.geometry.attributes.position;
 let largest=0,extensions=0;
 const vx=new Float64Array(5),vz=new Float64Array(5),dh=new Float64Array(5);
 for(let j=0;j<stalks.length;j++){
  const t=j*16,[[x,y,z],[w,h]]=stalks[j];
  let dx=0,dz=0;
  for(let i=0;i<5;i++){
   const a=P.getX(i+6),b=P.getZ(i+6);
   const u=vx[i]=a*M[t]+b*M[t+8],v=vz[i]=a*M[t+2]+b*M[t+10];
   let height=ground(x+u,z+v);
   if(height==null){height=2*y-(ground(x-u,z-v)??y);extensions++}
   dh[i]=height-y;dx+=u*dh[i];dz+=v*dh[i]
  }
  dx/=2.5*w*w;dz/=2.5*w*w;
  let sink=.019;
  for(let i=0;i<5;i++)sink=Math.max(sink,dx*vx[i]+dz*vz[i]-dh[i]+.015);
  // A rim segment can straddle a fold despite both ends being underground.
  // On a 5 m mesh its maximum clearance occurs at an endpoint or at x, z,
  // x+z grid crossings. Check all three families before fitting the height.
  const X=M[t+12],Z=M[t+14];
  const seam=x=>Math.abs(x-5*Math.round(x/5));
  if(seam(X)<=w+.0001||seam(Z)<=w+.0001||seam(X+Z)<=w*Math.SQRT2+.0001){
   for(let a=0;a<5;a++){
    const b=(a+1)%5;
    const crossing=(p,q)=>{
     const k=5*Math.ceil(Math.min(p,q)/5);
     if(k<=Math.min(p,q)||k>=Math.max(p,q))return;
     const t=(k-p)/(q-p),u=vx[a]+(vx[b]-vx[a])*t,v=vz[a]+(vz[b]-vz[a])*t;
     const base=ground(X+u,Z+v);
     if(base!=null)sink=Math.max(sink,y+dx*u+dz*v-base+.002005)
    };
    crossing(X+vx[a],X+vx[b]);crossing(Z+vz[a],Z+vz[b]);
    crossing(X+Z+vx[a]+vz[a],X+Z+vx[b]+vz[b]);
   }
  }
  M[t+1]=dx*M[t]+dz*M[t+2];M[t+9]=dx*M[t+8]+dz*M[t+10];
  M[t+13]=y-sink;M[t+5]=.63*h+sink;
  largest=Math.max(largest,sink)
 }
 trunks.instanceMatrix.needsUpdate=true;
 trunks.computeBoundingSphere();
 trunks.userData.seat45={largest,extensions};
 // The floor blends over the older terrain and writes depth. Queue the
 // solid bark immediately after that floor, with ordinary depth testing.
 trunks.material.transparent=true;trunks.material.blending=T.NoBlending;
 trunks.material.depthWrite=true;trunks.renderOrder=-3;
}
