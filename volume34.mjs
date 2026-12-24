// Static-only geometry fingerprint in room coordinates; browser and offline exporter share this exact walk.
export function measureZone34(T,root){
 const blocks=[],exemptions={},ident=new T.Matrix4(),mx=new T.Matrix4(),ele=new T.Matrix4(),v=new T.Vector3();
 let sig=0x811c9dc5|0,hash2=0x4d095172|0;
 const put=v=>{sig=Math.imul(sig^v,16777619);hash2=Math.imul(hash2+v|0,0x5bd1e995)^(hash2>>>16)};
 const reject=k=>exemptions[k]=(exemptions[k]||0)+1;
 const walk=(o,par,dyn)=>{
   if(o!==root&&o.matrixAutoUpdate)o.updateMatrix();
   const m=o===root?ident:new T.Matrix4().multiplyMatrices(par,o.matrix);
   const name=o.name||'';
   dyn=dyn||/转轴|风扇叶|扇叶|合页|门扇|吊扇转|旋转|窗帘|床帘|推门|门板|布料|V9_avatar|avatar|床上用品|door-leaf|fan-rotor|动态/.test(name);
   if(o.isMesh){
     const material=o.material,geo=o.geometry,pos=geo?.attributes?.position,index=geo?.index;
     const skip=dyn?'dynamic':(!pos?.count||!o.visible)?'hidden':!material?.isMeshStandardMaterial?'lit-display':(material.transparent||material.opacity<.985||/玻璃|glass/.test(name))?'glass':o.isSkinnedMesh?'dynamic':null;
     if(skip)reject(skip);
     else{
       const instances=o.isInstancedMesh?o.count:1,size=index?index.count:pos.count,raw=pos.array;
       put(size);put(instances);put(pos.count);
       for(let i=0;i<raw.length;i++)put(Math.round(raw[i]*10000));
       if(index)for(let k=0;k<index.count;k++)put(index.array[k]);
       for(let i=0;i<instances;i++){
         if(o.isInstancedMesh){o.getMatrixAt(i,ele);mx.multiplyMatrices(m,ele)}else mx.copy(m);
         for(let j=0;j<16;j++)put(Math.round(mx.elements[j]*1e5))
       }
       blocks.push({o,m,size,instances,name,tri:size*instances/3})
     }
   }
   for(const child of o.children)walk(child,m,dyn)
 };
 walk(root,ident,false);
 return {blocks,exemptions,hash:(sig>>>0).toString(16).padStart(8,'0')+(hash2>>>0).toString(16).padStart(8,'0')};
}

let index34;
const manifest=()=>index34||(index34=fetch(new URL('./data/zones34/zones.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('zone manifest '+r.status);return r.json()}));
let empty=null;
function texture34(T,data,size){
 const texture=new T.Data3DTexture(data,...size);
 texture.format=T.RedFormat;texture.type=T.UnsignedByteType;
 texture.magFilter=texture.minFilter=T.LinearFilter;texture.unpackAlignment=1;
 texture.generateMipmaps=false;texture.needsUpdate=true;
 return texture
}
function shrink34(src,[x,y,z]){
 const X=x>>1,Y=y>>1,Z=z>>1,out=new Uint8Array(X*Y*Z);
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++){
   const l=i*2+(j*2+k*2*y)*x,h=l+x*y;
   out[(k*Y+j)*X+i]=(src[l]+src[l+1]+src[l+x]+src[l+x+1]+src[h]+src[h+1]+src[h+x]+src[h+x+1]+4)>>3
 }
 return [out,[X,Y,Z]]
}
export function attachZone34(T,g){
 if(g.zone34||typeof document==='undefined')return;
 const {blocks,hash,exemptions}=measureZone34(T,g);
 if(!blocks.length)return;
 const state=g.zone34={hash,status:'waiting',bound:0,skipped:exemptions,receivers:blocks.length};
 empty??=texture34(T,new Uint8Array(1),[1,1,1]);
 const field={value:empty},origin={value:new T.Vector3()},scale={value:new T.Vector3(1,1,1)},stride={value:.10},strength={value:0};
 const uniforms={bakedRoom34:field,low34:origin,span34:scale,stride34:stride,castPower34:strength};
 let count=0,job=null;
 async function request(){
  try{
   const meta=(await manifest())[hash];if(!meta){state.shape=blocks.map(b=>[b.name,b.size,b.instances]);state.status='no-matching-mesh';return state}
   if(count===0)return state;
   const response=await fetch(new URL('./data/zones34/'+hash+'.gz',import.meta.url));
   if(!response.ok)throw Error('zone data '+response.status);
   const data=response.body.pipeThrough(new DecompressionStream('gzip'));
   let buf=new Uint8Array(await new Response(data).arrayBuffer()),size=meta.dims;
   if(count===0)return state;
   if(buf.length!==size[0]*size[1]*size[2])throw Error('Invalid size '+hash);
   const half=size.some(v=>v>250)&&(matchMedia('(pointer:coarse)').matches||navigator.deviceMemory<=4);
   if(half)[buf,size]=shrink34(buf,size);
   origin.value.set(...meta.lo);scale.value.set(...size).multiplyScalar(meta.unit*(half?2:1));stride.value=meta.unit*(half?1.32:1);
   field.value=texture34(T,buf,size);
   state.bytes=buf.length;state.resolution=size;state.status='ready';state.sha256=meta.sha;
   strength.value=.48;
   return state
  }catch(e){state.status='failed';state.message=e.message;console.warn('Local occlusion:',e.message);return state}
 }
 g.prime34=()=>job||(job=request());
 g.aoPower34=x=>{if(state.status==='ready')strength.value=.48*x};
 for(const {o,m}of blocks){
   let mat=o.material;
   const first=o.onBeforeRender;
   const floor=!!mat.userData.contact24;
   if(mat._zoneBound34){
     const saved=mat._zoneBound34;
     const copy=mat.clone();copy.onBeforeCompile=saved.compile;copy.customProgramCacheKey=()=>saved.tag;
     o.material=mat=copy;
   }
   const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey();
   mat._zoneBound34={compile,tag:key};state.bound++;count++;
   o.onBeforeRender=function(...args){g.prime34();first?.apply(this,args)};
   mat.addEventListener('dispose',function retire(){
     mat.removeEventListener('dispose',retire);
     if(--count===0&&field.value!==empty){field.value.dispose();field.value=empty;state.status='released'}
   });
   mat.customProgramCacheKey=()=>key+'/room26ray34/'+Number(floor);
   mat.onBeforeCompile=function(sh,renderer){
     compile?.call(this,sh,renderer);
     Object.assign(sh.uniforms,uniforms,{relative34:{value:m}});
     sh.vertexShader='uniform mat4 relative34;varying vec3 point34;varying vec3 plane34;\n'+sh.vertexShader.replace('#include <project_vertex>',`
       mat4 local34=relative34;
       #ifdef USE_INSTANCING
       local34*=instanceMatrix;
       #endif
       point34=(local34*vec4(transformed,1.)).xyz;
       mat3 A34=mat3(local34);
       vec3 den34=vec3(dot(A34[0],A34[0]),dot(A34[1],A34[1]),dot(A34[2],A34[2]));
       plane34=normalize(A34*(normal/max(den34,vec3(1.e-7))));
       #include <project_vertex>`);
     sh.fragmentShader='uniform highp sampler3D bakedRoom34; uniform vec3 low34,span34;uniform float stride34,castPower34;varying vec3 point34,plane34;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 n34=normalize(plane34)*(gl_FrontFacing?1.:-1.);
       vec3 near34=(point34+1.37*stride34*n34-low34)/span34;
       float t34=texture(bakedRoom34,near34).r;
       float weight34=smoothstep(.168,.877,t34);
       ${floor?"weight34*=mix(.26,1.,smoothstep(.014,.26,abs(point34.y)));":""}
       outgoingLight*=1.-castPower34*weight34;
       #include <opaque_fragment>`)
   }
 }
}
