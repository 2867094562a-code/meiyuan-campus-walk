// Original compact annuals, arranged in low ribbons. All lengths are visual estimates.
export function blooms23(T,root,x,z){
 const positions=[],indices=[],cols=[],v=new T.Vector3();
 let seed=17239;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function vertex(x,y,z,c,b=1){positions.push(x,y,z);cols.push(c.r*b,c.g*b,c.b*b)}
 const tones=[0xb42629,0xee3f39,0xe23728,0xc02032,0xf2e6db,0xfefdf2,0x9e191d,0xdd563e].map(x=>new T.Color(x));
 // Slender stems, rounded petal rosettes and warm centres. Detail kept in one draw call.
 function flower(X,Y,Z,i){
  const c=tones[i],r=.068+.043*rnd(),a=rnd()*6.28,dx=.018+.025*rnd(),dy=.018+rnd()*.034;
  const st=new T.Color(0x79803d),k=positions.length/3;
  vertex(X-.014,Y-.244,Z+.015,st,.52);vertex(X+.019,Y-.263,Z-.003,st,.7);vertex(X,Y,Z,st);
  indices.push(k,k+1,k+2);
  vertex(X,Y+.004,Z,c,.82);
  for(let j=0;j<8;j++){
   const a1=a+j*Math.PI*.25,w=(j%2?.76:1.1)*r;
   vertex(X+Math.cos(a1)*w,Y+dy*(j%2?.55:1.3)+Math.sin(a1)*dx,Z+Math.sin(a1)*w,c,.84+rnd()*.5);
   indices.push(k+3,k+4+((j+1)%8),k+4+j)
  }
 }
 for(let i=0;i<279;i++){
  const X=x+(i-139)*.121;
  for(let j=0;j<2;j++)flower(X+.063*rnd(),.626+.147*rnd(),z+1.32+j*.243+.09*rnd(),rnd()<.59?Math.floor(rnd()*4):4+Math.floor(rnd()*4))
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setIndex(indices);geo.computeVertexNormals();
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.9,side:T.DoubleSide,vertexColors:true}));m.name='Gate garden / seasonal blooms';m.userData.distanceLimit=82;root.add(m)
}
