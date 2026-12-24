// No global timers: particle/ring lifetime follows simulation time. Impacts reuse the actual raindrop's XZ.
import {contains,clamp} from './geo.js';
export function precipitation(T,scene,{low,shelter,lakes,hard,groundY,waterY}){
 const count=low?90:260,cap=low?24:84,range=low?12:19,H=10.5,span=2*range;
 const pos=new Float32Array(count*6),geo=new T.BufferGeometry();
 const pAttr=new T.BufferAttribute(pos,3);pAttr.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',pAttr);
 const mat=new T.LineBasicMaterial({color:0xcedce7,transparent:true,opacity:0,depthWrite:false,toneMapped:false}),lines=new T.LineSegments(geo,mat);lines.name='Rain / airborne';lines.frustumCulled=false;lines.renderOrder=4;scene.add(lines);
 let seed=1199343;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
 const drops=Array.from({length:count},()=>({x:0,y:0,z:0,v:0,base:0,ok:false})),rings=Array.from({length:cap},()=>({x:0,y:0,z:0,age:2,wet:false}));let ptr=0,ax=1e20,az=1e20,any=false,stats={rainLines:0,rings:0,groundEvents:0,lakeEvents:0};
 const q=new T.PlaneGeometry(1,1);q.rotateX(-Math.PI/2);const rg=new T.InstancedBufferGeometry();rg.index=q.index;rg.setAttribute('position',q.attributes.position);rg.setAttribute('uv',q.attributes.uv);
 const centers=new Float32Array(cap*4),ages=new Float32Array(cap*2),C=new T.InstancedBufferAttribute(centers,4),A=new T.InstancedBufferAttribute(ages,2);C.setUsage(T.DynamicDrawUsage);A.setUsage(T.DynamicDrawUsage);rg.setAttribute('spot',C);rg.setAttribute('life',A);
 const rm=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide,
 uniforms:{strength:{value:0},dayV:{value:1}},
 vertexShader:`attribute vec4 spot;attribute vec2 life;varying vec2 pt;varying vec2 L;void main(){pt=uv*2.-1.;L=life;vec3 p=position*spot.w+spot.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform float strength,dayV;varying vec2 pt;varying vec2 L;void main(){float r=length(pt),w=max(fwidth(r)*1.2,.018);float a=1.-smoothstep(w,w*2.+.022,abs(r-.8));a+=.4*(1.-smoothstep(w,w*2.+.018,abs(r-.56)))*L.y;float k=a*(1.-L.x)*(1.-L.x)*strength;if(k<.008)discard;gl_FragColor=vec4(mix(vec3(.26,.35,.46),vec3(.64,.75,.78),dayV),k*(.42+.22*L.y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
 const impacts=new T.Mesh(rg,rm);impacts.name='Rain / surface impacts';impacts.frustumCulled=false;impacts.renderOrder=5;scene.add(impacts);
 const surface=(x,z)=>contains(lakes,x,z)?waterY:groundY;
 function spawn(d,x,z,initial){let ok=false;for(let j=0;j<5;j++){d.x=x+(rand()-.5)*span;d.z=z+(rand()-.5)*span;if(!contains(shelter,d.x,d.z)){ok=true;break;}}d.ok=ok;d.base=surface(d.x,d.z)+(scene.userData.grade22?.at(d.x,d.z)||0);d.y=d.base+(initial?rand()*H:H);d.v=8+4*rand();}
 function update(dt,time,rain,day,camera){const x=camera.position.x,z=camera.position.z,active=rain>.015&&camera.position.y<45;
 lines.visible=impacts.visible=active;if(!active){any=false;stats.rainLines=stats.rings=0;return;}
 const reset=!any||Math.hypot(x-ax,z-az)>range;any=true;ax=x;az=z;
 if(reset){for(let d of drops)spawn(d,x,z,true);for(let r of rings)r.age=2;}
 let n=0,rc=0;const N=Math.ceil(count*Math.max(.08,rain));
 for(let i=0;i<N;i++){const d=drops[i];if(!d.ok||Math.abs(d.x-x)>range||Math.abs(d.z-z)>range)spawn(d,x,z,true);
 if(!d.ok)continue;d.y-=d.v*dt;
 if(d.y<=d.base){const wet=contains(lakes,d.x,d.z),surfaceOk=wet||contains(hard,d.x,d.z);
 if(surfaceOk){let r=rings[ptr++%cap];r.x=d.x;r.z=d.z;r.y=d.base+.009;r.wet=wet;r.age=0;if(wet)stats.lakeEvents++;else stats.groundEvents++;}
 spawn(d,x,z,false);if(!d.ok)continue;}
 // Vertical trajectories keep a certified outdoor XZ outside all footprint masks for their full flight.
 const j=n++*6;pos[j]=d.x;pos[j+1]=d.y;pos[j+2]=d.z;pos[j+3]=d.x;pos[j+4]=d.y+.16+.14*(d.v-8)/4;pos[j+5]=d.z;}
 for(const r of rings){r.age+=dt;if(r.age> .86)continue;const t=clamp(r.age/.86),j=rc++;centers[j*4]=r.x;centers[j*4+1]=r.y;centers[j*4+2]=r.z;centers[j*4+3]=(.07+.65*t)*(r.wet?1:.64);ages[j*2]=t;ages[j*2+1]=r.wet?1:0;}
 geo.setDrawRange(0,2*n);rg.instanceCount=rc;pAttr.needsUpdate=C.needsUpdate=A.needsUpdate=true;mat.opacity=(.20+.15*day)*rain;rm.uniforms.strength.value=rain;rm.uniforms.dayV.value=day;stats.rainLines=n;stats.rings=rc;
 }
 return {update,stats,dispose(){scene.remove(lines,impacts);geo.dispose();mat.dispose();rg.dispose();q.dispose();rm.dispose();}};}
