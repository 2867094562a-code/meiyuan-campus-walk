// An optional, fictional winter study. A single transparent, depth-tested particle draw.
export function winterFlakes(T,scene,low){
 const count=low?4370:14600,xyz=new Float32Array(count*3),info=new Float32Array(count*2);
 let seed=47214;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let j=0;j<count;j++){
  xyz[3*j]=rand()*42;xyz[3*j+1]=rand()*22;xyz[3*j+2]=rand()*42;
  info[2*j]=rand();info[2*j+1]=rand()
 }
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.BufferAttribute(xyz,3));geom.setAttribute('flake',new T.BufferAttribute(info,2));
 const uniforms={storm:{value:0},seconds:{value:0},glow:{value:1},strength:{value:0},scale:{value:1}};
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthTest:true,depthWrite:false,toneMapped:false,
 vertexShader:`attribute vec2 flake; uniform float seconds, scale, storm; varying float alpha;
 void main(){
 float ph=flake.x*6.283185, speed=(.63+flake.y*1.14)*(1.+.88*storm);
 vec3 p=position+vec3(seconds*(.46+2.39*storm)+sin(ph+seconds*.72)*.45,-seconds*speed,cos(ph+seconds*.47)*.34+seconds*.18);
 vec3 rel=mod(p-cameraPosition+vec3(21.,11.,21.),vec3(42.,22.,42.))-vec3(21.,11.,21.);
 vec4 eye=viewMatrix*vec4(rel+cameraPosition,1.);
 float d=max(.1,-eye.z);
 alpha=(.61+.38*flake.x)*smoothstep(.18,.96,d)*(1.-smoothstep(12.,22.,length(rel)));
 gl_PointSize=clamp(scale*(20.+46.*flake.y+storm*13.)/d,1.,12.);
 gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`uniform float glow, strength; varying float alpha;
 void main(){
 vec2 p=gl_PointCoord*2.-1.;float t=dot(p,p);
 if(t>.99)discard;
 gl_FragColor=vec4(vec3(.88,.951,1.)*glow,alpha*strength*(1.-smoothstep(.04,.99,t)));
 #include <colorspace_fragment>
 }`});
 const obj=new T.Points(geom,mat);obj.name='虚拟天气 · 飘雪';obj.visible=false;obj.frustumCulled=false;obj.renderOrder=5;scene.add(obj);
 return {update(time,strength,day,show,heavy){
   uniforms.storm.value=heavy?1:0;geom.setDrawRange(0,Math.round((heavy?count:(low?2100:8600))*(scene.userData.qualityBudget32?.snowFactor||1)));
  obj.visible=show&&strength>.005;uniforms.seconds.value=time;uniforms.strength.value=strength;uniforms.glow.value=.57+.43*day;
  uniforms.scale.value=Math.min(1.5,Math.max(.67,(globalThis.innerHeight||740)/715))
 },get count(){return Math.min(count,geom.drawRange.count)},dispose(){scene.remove(obj);geom.dispose();mat.dispose()}}
}
