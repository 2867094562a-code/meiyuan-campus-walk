import {lanePaint40} from './lane40.mjs';
// Campus-front game-only margin. Uses the existing outer edge of the supplied R01 surface.
// Only the road alignment is inherited. Curb, walkway and planted earth bank are illustrative.
import {occlusion39} from './data/curb-bake39.mjs';
function profile(S){
 if(S.__road39)return S.__road39;
 const R=S.land.find(t=>t.id==='SURF-R01')?.parts[0].o;if(!R?.length)return null;
 const points=R.slice(R.findIndex(p=>p[0]===Math.min(...R.map(q=>q[0]))),R.findIndex(p=>p[0]===Math.max(...R.map(q=>q[0])))+1);
 const line=x=>{let j=1;while(j<points.length-1&&points[j][0]<x)j++;
 const [a,b]=points[j-1],[c,d]=points[j];return b+(x-a)*(d-b)/(c-a)};
 if(points.length<4||!Number.isFinite(line(120)))throw Error('bad front strip');
 return S.__road39={line,min:-94,max:398}
}
export function verge39(T,scene,S){
 const route=profile(S);if(!route)return;
 const {line,min,max}=route,H=S.grade22.at,root=new T.Group();root.name='Campus / outer walkway, illustrative green berm';scene.add(root);
 const pos=[],c=[],face=(a,b,d)=>{for(const v of [a,b,d]){pos.push(...v.slice(0,3));c.push(...v.slice(3))}};
 const strip=(u,v,h,k,a,b,step,noise=0,idx=0)=>{
  let last;const n=Math.ceil((max-min)/step);
  for(let i=0;i<=n;i++){
   const x=min+i*(max-min)/n,l=line(x),j=.5+.5*Math.sin(x*.168+Math.cos(x*.132)),cur=[[u,h,a],[v,k,b]].map(([t,y,col],side)=>{
    const z=l+t;const q=new T.Color(col).multiplyScalar(1+.058*Math.sin(.7*x)+.027*Math.sin(1.79*x));
    q.multiplyScalar(occlusion39[idx+side]);return [x,H(x,z)+y+noise*j*Math.min(1,Math.max(0,y-.08)),z,q.r,q.g,q.b]});
   if(last){face(last[0],last[1],cur[0]);face(cur[0],last[1],cur[1])}last=cur
  }
 };
 // Physical curb with a weathered stone lip, a shallow pavement crown and a depressed grass border.
 const joints=[[.009,.017,0x77776e],[.018,.121,0xb7b7af],[.048,.148,0xd4d2bf],[.258,.148,0xc1c2b6],[.272,.121,0x818477],[.31,.122,0xa9a799],[2.63,.107,0xadafa2],[2.68,.105,0x827f72],[2.86,.133,0xb8b9ad],[2.895,.063,0x484e35],[3.05,.097,0x626e44],[3.54,.24,0x738353],[4.7,.79,0x52683d],[5.6,1.04,0x546b3e],[7.89,.26,0x738350],[8.85,-.05,0x64794b]];
 for(let k=1;k<joints.length;k++){
  const [u,h,a]=joints[k-1],[v,y,b]=joints[k];strip(u,v,h,y,a,b,.91,k>=10?.43:0,k-1)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
 const o=new T.Mesh(g,m);o.receiveShadow=true;o.userData.absolute22=true;root.add(o);
 // Paving joints follow the same sampled mesh as the crowned walkway. No floating bars.
 const width=(max-min)/Math.ceil((max-min)/.91);
 const grid=(x,v)=>{
  const n=Math.floor((x-min)/width),a=min+n*width,b=a+width,t=(x-a)/width,s=(v-.31)/(2.63-.31);
  const A=H(a,line(a)+.31)+.122,B=H(b,line(b)+.31)+.122,C=H(a,line(a)+2.63)+.107,D=H(b,line(b)+2.63)+.107;
  const y=t+s<=1?A+(B-A)*t+(C-A)*s:D+(C-D)*(1-t)+(B-D)*(1-s);
  return [x,y+.0038,(1-t)*line(a)+t*line(b)+v]
 };
 const seams=[],N=Math.floor((max-min)/1.925);
 for(let i=0;i<N;i++){
  const x=min+.3+1.925*i;
  for(let j=0;j<6;j++){
   const v=.314+(2.306/6)*j,h=v+2.306/6;
   const a=grid(x-.0067,v),b=grid(x+.0067,v),c=grid(x+.0067,h),d=grid(x-.0067,h);
   seams.push(...a,...d,...b,...b,...d,...c)
  }
 }
 const marks=new T.BufferGeometry();marks.setAttribute('position',new T.Float32BufferAttribute(seams,3));marks.computeVertexNormals();
 const joints40=new T.Mesh(marks,new T.MeshStandardMaterial({color:0x676858,roughness:.94,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 joints40.name='V40 / grade fitted curb joints';joints40.userData.absolute22=true;root.add(joints40);
 const paint=lanePaint40(T,root,S);
 scene.userData.verge39={pieces:3,triangles:pos.length/9+seams.length/9+paint.triangles,paint};

}
export function edgeFloor39(S,p){
 if(p[1]<339||p[1]>488)return 0;
 const r=profile(S);if(!r||p[0]<r.min||p[0]>r.max)return 0;
 const u=p[1]-r.line(p[0]);return u<0||u>3.05?0:u<.269?.148:u<2.9?.122-.0065*(u-.31):.09
}
export function return39(S,s,dt){
 if(s.z<339||s.z>488||s.air||s.x< -94||s.x>398){s.back39=null;return false}
 const r=profile(S),distance=s.z-r.line(s.x),active=s.back39;
 if(!active&&distance>=2.88&&distance<7.01)s.back39={x:s.x,end:r.line(s.x)+1.24,t:0};
 if(!s.back39)return distance>=2.18&&distance<3;
 const a=s.back39;a.t+=Math.min(.1,dt);s.z+=Math.max(-Math.max(.01,dt)*4.65,Math.min(0,a.end-s.z));
 s.y=edgeFloor39(S,[s.x,s.z]);
 if(s.z<a.end+.01||a.t>1.8)s.back39=null;return true
}
