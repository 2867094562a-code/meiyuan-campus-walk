// Fill the grass layer only. Retain every kerb, painted edge and paved
// intersection in surface22. Clip on the original split terrain triangles.
export function courtAprons45(T,S,scene){
 const a=S.grade22?.sheet;
 if(!a)return;
 const n=new Uint32Array(a,0,4)[1],f=new Float32Array(a,16,n*13);
 const paths=[
  // South Orchid: street corner, north connection and courtyard end.
  [0,0,1,0,123.90,127.63,-128.24,-100.42,0xc7c1b7,0xafa392],
  [0,0,1,0,128.84,132.44,-156.21,-148.5,0xc7c1b7,0xafa392],
  [0,0,1,0,155.2,157.42,-126.44,-113.35,0xc7c1b7,0xafa392],
  // 西侧植带中沿坡步道和门廊。仅在草地面上铺砖。
  [-20,-97.25,0,1,0,92.45,-1.17,1.17,0xb37765,0xe3d5be],
  [0,0,1,0,-18.83,-8.09,-77.50,-73.82,0xc09d88,0xded4c0],
  [0,0,1,0,-18.83,-6.82,-42.93,-39.25,0xc09d88,0xded4c0],
  // Local axes, bounds, pavement, border. East Ju joins the court walk.
  [0,0,1,0,34.18,91.84,-82.43,-77.14,0xc6beb3,0xa18c7c],
  [0,0,1,0,91.84,94.28,-83.763,-75.807,0xb87564,0xe2d7c7],
  [0,0,1,0,120.82,147.18,-162.03,-156.21,0xc7c1b7,0xafa392],
  [0,0,1,0,147.18,158.29,-161.19,-157.05,0xc7c1b7,0xafa392],
  // The red-capped booth and the motor road diverge on the east side.
  [401.6,-181.58,.94184415,.33604999,.36,15.57,-76.91,-69.52,0xc6bdb4,0xac9081]
 ];
 const pos=[],rgb=[];
 function clip(p,i,k,s){
  const out=[];let a=p.at(-1);
  for(const b of p){
   const m=(a[i]-k)*s,n=(b[i]-k)*s;
   if((m>=0)!==(n>=0))out.push(a.map((v,j)=>v+(b[j]-v)*m/(m-n)));
   if(n>=0)out.push(b);
   a=b
  }
  return out
 }
 for(let j=0;j<n*13;j+=13){
  if(f[j]!==0xc9d4bf)continue;
  const x=f[j+1],z=f[j+2];
  const left=Math.min(x,f[j+5],f[j+9]),right=Math.max(x,f[j+5],f[j+9]),near=Math.min(z,f[j+6],f[j+10]);
  if((right<34||near> -77)&&(left> -6||right< -22||near> -4||Math.max(z,f[j+6],f[j+10])< -99))continue;
  for(const [X,Z,c,s,L,R,B,F,stone,band]of paths){
   const t=[1,5,9].map(i=>{
    const u=f[i+j]-X,v=f[i+j+1]-Z;
    return [u*c+v*s,v*c-u*s,f[i+j+2]-f[i+j+3]]
   });
   if(t.every(q=>q[0]<L)||t.every(q=>q[0]>R)||t.every(q=>q[1]<B)||t.every(q=>q[1]>F))continue;
   const p=clip(clip(t,0,L,1),0,R,-1);
   if(p.length<3)continue;
   for(const [a,b,color]of [[B,B+.11,band],[B+.11,F-.11,stone],[F-.11,F,band]]){
    const poly=clip(clip(p,1,a,1),1,b,-1);
    if(poly.length<3)continue;
    const o=new T.Color(color);
    for(let k=1;k+1<poly.length;k++){
     const [A,D,E]=[poly[0],poly[k],poly[k+1]];
     const cross=(D[0]-A[0])*(E[1]-A[1])-(D[1]-A[1])*(E[0]-A[0]);
     if(Math.abs(cross)<1e-7)continue;
     for(const [u,v,y]of cross<0?[A,D,E]:[E,D,A]){
      pos.push(X+c*u-s*v,y,Z+s*u+c*v);rgb.push(o.r,o.g,o.b)
     }
    }
   }
  }
 }
 if(!pos.length)return;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setAttribute('nominalY',new T.Float32BufferAttribute(new Float32Array(pos.length/3),1));
 g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.83}));
 mesh.name='宿舍院口 / 兰菊梅步道接缝';mesh.userData.absolute22=true;mesh.receiveShadow=true;
 scene.add(mesh);return mesh
}
