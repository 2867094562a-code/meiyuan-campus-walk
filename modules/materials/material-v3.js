// Campus V3: change only the render material assigned to EXISTING triangles.
// The collision world itself, original mark/sign overlays and independent lake are untouched.
export async function applyCampusMaterials({THREE:T,scene,camera,renderer,data,quality='auto',url=new URL('./manifest.json',import.meta.url)}) {
 const prior=scene.userData.campusFinish;if(prior)return prior;
 const qualityName=(quality==='mobile'||quality==='low'||quality==='auto'&&(globalThis.matchMedia?.('(pointer:coarse)').matches||/Mobile|Android/i.test(navigator.userAgent)))?'mobile':'desktop';
 const mf=await fetch(url);if(!mf.ok)throw Error('材质清单 HTTP '+mf.status);const manifest=await mf.json();
 const meshes=[];scene.traverse(o=>{const g=o.geometry;if(o.isMesh&&o.material?.isMeshLambertMaterial&&!g.index&&g.attributes.color&&g.attributes.position?.count>30000)meshes.push(o)});
 if(meshes.length!==1)throw Error('Expected one original vertex-coloured campus shell, got '+meshes.length);
 const m=meshes[0],src=m.geometry,oldMat=m.material,p=src.attributes.position,c=src.attributes.color,n=src.attributes.normal;
 const count=p.count,colmap=new Map();const dec=new T.Color(),cached=new Map();const srgb=v=>Math.min(255,Math.max(0,Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))));
 function hexAt(i){const x=c.getX(i),y=c.getY(i),z=c.getZ(i),k=Math.round(65535*x)+Math.round(65535*y)*65536+Math.round(65535*z)*4294967296;let r=cached.get(k);if(r===undefined){r=srgb(x)*65536+srgb(y)*256+srgb(z);cached.set(k,r)}return r}
 const rules=(key,...h)=>h.forEach(v=>colmap.set(v,key));
 rules('bankBase',0xc9d4bf);rules('road',0x71817c);rules('pave',0xe3d4b4,0xcac4ae);rules('grass',0x94aa89);rules('brick',0xbc7e5f,0xb87857);rules('wall',0xd9dbd0,0xd6dad1,0xdadcd4,0xe1dccf);rules('stone',0xc4b9a6,0x8f9a98,0xaaa99b);rules('floor',0xdddbce,0xd9d8c8);
 rules('libraryBay',0x99aaab);rules('glass',0x91a7a8,0x9facab,0x738e8f);rules('archivedFinish',0xdce3de,0xbccbc9,0xc1cfcc);rules('finBright',0xc9d5d1,0xe0dfd2);rules('finSoft',0xd2d5c9);
 const lib=data.layout.find(h=>h.id==='L01'); const inLibrary=(x,z)=>lib&&x>=lib.bb[0]&&z>=lib.bb[1]&&x<=lib.bb[2]&&z<=lib.bb[3];
 const ms=[oldMat],texturePromises=[],texList=[],matKeys=['untouched'],idx=new Map([['untouched',0]]),bucket=[[]],hist={};const loader=new T.TextureLoader();
 const aniso=Math.min(qualityName==='mobile'?2:6,renderer.capabilities.getMaxAnisotropy()||1);
 const settings={libraryBay:[0xffffff,.78],road:[0xf2f0ed,.34],pave:[0xf7f4f0,.52],grass:[0xd4dea9,.29],wall:[0xf4f3ef,.23],brick:[0xe9ddd1,.46],stone:[0xc4c6be,.48],wood:[0xeae2cf,.28],floor:[0xf1eee3,.28]};
 // Three's inner Color is linear; integer material swatches are sRGB.
 function mat(key){if(idx.has(key))return idx.get(key);const ref=manifest.materials[key],index=ms.length;const params={side:T.DoubleSide};let mm;
 if(ref){
 const [tint,normalScale]=settings[key];mm=new T.MeshStandardMaterial({...params,color:tint,roughness:1,metalness:key==='libraryBay'?1:0,normalScale:new T.Vector2(normalScale,normalScale),aoMapIntensity:.47});
 const urls=ref[qualityName];texturePromises.push(Promise.all(['color','normal','orm'].map(async k=>{
 const im=await loader.loadAsync(new URL(urls[k],url));texList.push(im);im.wrapS=im.wrapT=T.RepeatWrapping;im.anisotropy=aniso;im.colorSpace=k==='color'?T.SRGBColorSpace:T.NoColorSpace;im.name='campus:'+key+':'+k;return im})).then(([albedo,normal,orm])=>{mm.map=albedo;mm.normalMap=normal;mm.aoMap=orm;mm.roughnessMap=orm;mm.metalnessMap=orm;mm.needsUpdate=true}));
 }else if(key==='archivedFinish'){mm=new T.MeshBasicMaterial({visible:false});
 }else if(key==='bankBase'){
 const water=data.land.find(f=>f.id==='F02'&&f.kind==='lake'), ring=water?.parts?.[0]?.o||[];
 mm=new T.MeshLambertMaterial({...params,vertexColors:true});
 if(ring.length>=3){
 const X=ring.map(p=>p[0]),Z=ring.map(p=>p[1]),bounds=[Math.min(...X)-7,Math.min(...Z)-7,Math.max(...X)+7,Math.max(...Z)+7];
 const N=qualityName==='mobile'?96:192,mask=new Uint8Array(N*N);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=bounds[0]+(i+.5)/N*(bounds[2]-bounds[0]),z=bounds[1]+(j+.5)/N*(bounds[3]-bounds[1]);let best=1e9;for(let q=0;q<ring.length;q++){const a=ring[q],b=ring[(q+1)%ring.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));best=Math.min(best,(x-a[0]-dx*t)**2+(z-a[1]-dz*t)**2)}mask[j*N+i]=Math.round(255*Math.exp(-best/5))};
 const damp=new T.DataTexture(mask,N,N,T.RedFormat);damp.magFilter=damp.minFilter=T.LinearFilter;damp.needsUpdate=true;texList.push(damp);
 mm.onBeforeCompile=sh=>{sh.uniforms.campusWet={value:damp};sh.uniforms.bankBB={value:new T.Vector4(...bounds)};sh.vertexShader='varying vec2 vShoreXZ;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vShoreXZ=position.xz;');sh.fragmentShader='varying vec2 vShoreXZ;uniform vec4 bankBB;uniform sampler2D campusWet;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n vec2 st=(vShoreXZ-bankBB.xy)/(bankBB.zw-bankBB.xy); float f=texture2D(campusWet,clamp(st,0.,1.)).r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.13,0.21,0.125),f*.78);')};
 } 
 }else{
 // Opaque daylight sky-coloured glazing proxy: no fabricated view indoors or duplicated wall.
 const sw={glass:[0x778e94,.23,.18],finBright:[0xd7dedd,.39,.52],finSoft:[0xaebfbd,.45,.46]}[key];
 mm=new T.MeshStandardMaterial({...params,color:sw[0],roughness:sw[1],metalness:sw[2]});
 }mm.name='campus:'+key;ms.push(mm);matKeys.push(key);bucket.push([]);idx.set(key,index);return index}
 const uv=new Float32Array(count*2);
 for(let i=0;i<count;i+=3){
 const h=hexAt(i),x=p.getX(i),z=p.getZ(i);
 let key=colmap.get(h)||'untouched';if((h===0xbc9a77||h===0x83938a)&&inLibrary(x,z))key='wood';
 const j=mat(key);hist[key]=(hist[key]||0)+1;bucket[j].push(i,i+1,i+2);
 if(manifest.materials[key]){
 const span=manifest.materials[key].meters;let nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);
 // Use true x/z metres on decks, and the true edge tangent on vertical faces, including oblique walls.
 const flat=Math.abs(ny)>.70, norm=Math.hypot(nx,nz)||1;let tx=nz/norm,tz=-nx/norm;if(tx<-.001||Math.abs(tx)<=.001&&tz<0){tx=-tx;tz=-tz}
 for(let k=i;k<i+3;k++){uv[k*2]=(flat?p.getX(k):tx*p.getX(k)+tz*p.getZ(k))/span;uv[k*2+1]=(flat?-p.getZ(k):p.getY(k))/(manifest.materials[key].verticalMeters||span)}
 }
 }
 // Preserve vertex attributes without copying the entire world, and form one draw per surface type.
 const g=new T.BufferGeometry();for(const [k,a] of Object.entries(src.attributes))g.setAttribute(k,a);
 const uvAttr=new T.BufferAttribute(uv,2);g.setAttribute('uv',uvAttr);g.setAttribute('uv1',uvAttr);const indices=count<65536?new Uint16Array(count):new Uint32Array(count);let off=0;
 for(let i=0;i<bucket.length;i++){indices.set(bucket[i],off);g.addGroup(off,bucket[i].length,i);off+=bucket[i].length}g.setIndex(new T.BufferAttribute(indices,1));g.boundingBox=src.boundingBox;g.boundingSphere=src.boundingSphere;
 const clean=()=>{g.dispose();for(const t of texList)t.dispose();for(const x of ms.slice(1))x.dispose()};
 const settled=await Promise.allSettled(texturePromises);const errs=settled.filter(x=>x.status==='rejected');if(errs.length){clean();throw Error('Cannot load campus maps: '+errs.map(x=>String(x.reason)).join(', '))}
 m.geometry=g;m.material=ms;
 const report={quality:qualityName,triangles:count/3,outputTriangles:off/3,materialGroups:g.groups.length,perType:hist,loadedTextures:texList.length,textureBytesUpperBound:manifest.budgets[qualityName].totalBytes,gpuBytesUpperBound:manifest.budgets[qualityName].gpuBytesWithMipsEstimate,buildingLayout:data.layout.length,addsNewFaces:0};
 const result={stats:report,dispose(){m.material=oldMat;m.geometry=src;clean();delete scene.userData.campusFinish}};
 scene.userData.campusFinish=result;return result;
}

