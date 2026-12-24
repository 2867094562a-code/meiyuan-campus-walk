import {joinOpaque23} from './facejoin23.mjs';
import {applyInteriorGlass} from '../../v9/glass/policy.mjs';
// Module-local batcher for offline Three.js architectural exhibit rooms; coordinates are metres, y-up.
export function meshKit(T,root){
 const K=['matte','metal','light','glass'],buf=Object.fromEntries(K.map(k=>[k,{p:[],c:[]}]));
 const quads=[];
 const colors=new Map(),stack=[[0,0,0,1,0]],V=(x,y,z)=>[x,y,z],TAU=Math.PI*2;
 function world(a){let [x,y,z,c,s]=stack[stack.length-1];return [x+a[0]*c+a[2]*s,y+a[1],z-a[0]*s+a[2]*c]}
 function at(x,y,z,ang,fn){const P=world([x,y,z]),[, , ,c,s]=stack[stack.length-1],C=Math.cos(ang),S=Math.sin(ang);stack.push([...P,c*C-s*S,s*C+c*S]);try{fn()}finally{stack.pop()}}
 function tri(a,b,c,col,k='matte'){const d=buf[k];let cc=colors.get(col);if(!cc){cc=new T.Color(col);colors.set(col,cc)}
 for(const v of [a,b,c]){const p=world(v);d.p.push(p[0],p[1],p[2]);d.c.push(cc.r,cc.g,cc.b)}}
 function q(a,b,c,d,col,k='matte'){tri(a,b,c,col,k);tri(a,c,d,col,k)}
 function box(x,y,z,w,h,d,col,k='matte'){if(k!=='glass')for(let j=0;j<6;j++)quads.push([k,buf[k].p.length+18*j]);const X=x+w/2,L=x-w/2,Y=y+h/2,B=y-h/2,Z=z+d/2,F=z-d/2;
 q(V(L,B,F),V(L,Y,F),V(X,Y,F),V(X,B,F),col,k);q(V(X,B,Z),V(X,Y,Z),V(L,Y,Z),V(L,B,Z),col,k);
 q(V(L,B,Z),V(L,Y,Z),V(L,Y,F),V(L,B,F),col,k);q(V(X,B,F),V(X,Y,F),V(X,Y,Z),V(X,B,Z),col,k);
 q(V(L,Y,F),V(L,Y,Z),V(X,Y,Z),V(X,Y,F),col,k);q(V(L,B,Z),V(L,B,F),V(X,B,F),V(X,B,Z),col,k)}
 function profile(poly,y0,y1,col,k='matte'){const mid=[poly.reduce((a,b)=>a+b[0],0)/poly.length,poly.reduce((a,b)=>a+b[1],0)/poly.length];for(let i=0;i<poly.length;i++){
 const a=poly[i],b=poly[(i+1)%poly.length],A=V(a[0],y0,a[1]),B=V(b[0],y0,b[1]),C=V(b[0],y1,b[1]),D=V(a[0],y1,a[1]);q(A,D,C,B,col,k);tri(V(mid[0],y1,mid[1]),D,C,col,k);tri(V(mid[0],y0,mid[1]),B,A,col,k)}}
 function rb(x,y,z,w,h,d,r,col,k='matte'){r=Math.min(r,w*.48,d*.48);let p=[];for(let [cx,cz,start]of[[x+w/2-r,z+d/2-r,0],[x-w/2+r,z+d/2-r,90],[x-w/2+r,z-d/2+r,180],[x+w/2-r,z-d/2+r,270]])for(let j=0;j<=3;j++){let a=(start+90*j/3)*Math.PI/180;p.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}profile(p,y-h/2,y+h/2,col,k)}
 function cone(x,y,z,bottom,top,h,col,k='matte',N=30){let a=V(x,y-h/2,z),b=V(x,y+h/2,z);for(let i=0;i<N;i++){let A=TAU*i/N,B=TAU*(i+1)/N,P=(r,t,H)=>V(x+r*Math.cos(t),H,z+r*Math.sin(t));let c=P(bottom,A,a[1]),d=P(bottom,B,a[1]),e=P(top,B,b[1]),f=P(top,A,b[1]);q(c,f,e,d,col,k);tri(a,d,c,col,k);tri(b,f,e,col,k)}}
 function rod(a,b,r,col,k='matte',N=6){let v=new T.Vector3(...a),w=new T.Vector3(...b),dir=w.clone().sub(v);if(dir.length()<1e-5)return;dir.normalize();let pick=Math.abs(dir.y)<.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0),e=new T.Vector3().crossVectors(dir,pick).normalize(),f=new T.Vector3().crossVectors(dir,e);
 let S=(p,j)=>p.clone().addScaledVector(e,r*Math.cos(TAU*j/N)).addScaledVector(f,r*Math.sin(TAU*j/N)).toArray();
 for(let i=0;i<N;i++){let x=S(v,i),y=S(v,i+1),z=S(w,i+1),u=S(w,i);q(x,y,z,u,col,k);tri(a,y,x,col,k);tri(b,u,z,col,k)}}
 function stripe(a,b,width,y,col,k='matte'){let dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;let X=-dz/l*width/2,Z=dx/l*width/2;q(V(a[0]+X,y,a[1]+Z),V(b[0]+X,y,b[1]+Z),V(b[0]-X,y,b[1]-Z),V(a[0]-X,y,a[1]-Z),col,k)}
 function arc(x,z,r,from,to,width,y,col,N=40,k='matte'){let rr=r+width*.5,ll=Math.max(0,r-width*.5);for(let i=0;i<N;i++){let a=from+(to-from)*i/N,b=from+(to-from)*(i+1)/N,P=(v,t)=>V(x+v*Math.cos(t),y,z+v*Math.sin(t));q(P(rr,a),P(rr,b),P(ll,b),P(ll,a),col,k)}}
 function ring(x,y,z,r,width,depth,col,k='matte',N=48){for(let i=0;i<N;i++){let a=TAU*i/N,b=TAU*(i+1)/N,P=(R,Y,t)=>V(x+R*Math.cos(t),Y,z+R*Math.sin(t)),R=r+width*.5,L=r-width*.5,Y=y+depth*.5,B=y-depth*.5;q(P(R,Y,a),P(R,Y,b),P(L,Y,b),P(L,Y,a),col,k);q(P(R,B,b),P(R,B,a),P(R,Y,a),P(R,Y,b),col,k);q(P(L,B,a),P(L,B,b),P(L,Y,b),P(L,Y,a),col,k);q(P(L,B,a),P(L,B,b),P(R,B,b),P(R,B,a),col,k)}}
 function label(x,y,z,w,h,str,color='#f6f3e9',bg=null,ang=0){
 if(typeof document==='undefined')return;let can=document.createElement('canvas');can.width=640;can.height=Math.max(96,Math.round(640*h/w));let c=can.getContext('2d');if(bg){c.fillStyle=bg;c.fillRect(0,0,can.width,can.height)}c.fillStyle=color;c.font='600 '+Math.round(can.height*.64)+'px "Microsoft YaHei", sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(str,can.width/2,can.height*.53,can.width*.94);let tex=new T.CanvasTexture(can);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}));m.name='标识 · '+str;
 let st=stack[stack.length-1];m.position.fromArray(world([x,y,z]));m.rotation.y=Math.atan2(st[4],st[3])+ang;root.add(m)}
 function finish(){if(quads.length)joinOpaque23(buf,quads,root);for(let k of K){let d=buf[k];if(!d.p.length)continue;let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(d.p,3));geom.setAttribute('color',new T.Float32BufferAttribute(d.c,3));geom.computeVertexNormals();geom.computeBoundingSphere();
 const mat=k==='light'?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:k==='metal'?.45:k==='glass'?.25:.84,metalness:k==='metal'?.28:k==='glass'?.13:.025});if(k==='light')mat.userData.lighting='indoor';
 if(k==='matte'){
  mat.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 materialPoint;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmaterialPoint=position;');
   sh.fragmentShader='varying vec3 materialPoint;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 pGrain=materialPoint;
    float fGrain=dot(pGrain,vec3(3.2,99.1,123.4))+1.75*sin(pGrain.x*3.55+pGrain.y*5.4);
    float grainWeight=smoothstep(.045,.26,diffuseColor.r-diffuseColor.b)*(1.-smoothstep(.4,2.2,fwidth(fGrain)));
    diffuseColor.rgb*=1.+grainWeight*(.048*sin(fGrain)+.018*sin(2.78*fGrain));
    `);
  }
 }
 let m=new T.Mesh(geom,mat);m.name='合批构件 · '+k;m.receiveShadow=k!=='light';m.castShadow=k!=='light';if(k==='glass')applyInteriorGlass(T,m);root.add(m)}}
 return {at,box,rb,cone,rod,stripe,arc,ring,tri,q,profile,label,finish};
}
