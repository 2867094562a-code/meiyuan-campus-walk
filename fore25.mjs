// Fan-like street trees in the flanking lawns. Models authored in game coordinates;
// the observer's photos do not resolve the cultivar or exact count.
export function gateGrove25(T,root,S){
 const F=S.foregarden25,H=S.grade22;
 if(!F||!H)return;
 let seed=24161;const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const V=T.Vector3,tmp=new T.Object3D(),tone=new T.Color(),steel=[],trunks=[],ribbon=[],fc=[],plate=[],patch=[];
 const tri=(a,b,c,s)=>{ribbon.push(...a,...b,...c);tone.setHex(s);for(let i=0;i<3;i++)fc.push(tone.r,tone.g,tone.b)};
 const unit=(name,g,items,colorOnly=false)=>{
  const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:.85,metalness:.024,vertexColors:colorOnly,side:colorOnly?T.DoubleSide:T.FrontSide}),items.length);
  items.forEach(([p,c],i)=>{m.setMatrixAt(i,p);m.setColorAt(i,tone.setHex(c))});m.name=name;m.computeBoundingSphere();m.userData.absolute22=true;root.add(m);return m
 };
 const box=(x,y,z,sx,sy,sz,yaw,c,rz=0)=>{tmp.position.set(x,y,z);tmp.rotation.set(0,yaw,rz,'YXZ');tmp.scale.set(sx,sy,sz);tmp.updateMatrix();steel.push([tmp.matrix.clone(),c])};
 const cylinder=(a,b,r,c)=>{
  const A=new V(...a),B=new V(...b),delta=B.clone().sub(A);
  tmp.position.copy(A).lerp(B,.5);tmp.scale.set(r,delta.length(),r);
  tmp.quaternion.setFromUnitVectors(new V(0,1,0),delta.normalize());tmp.updateMatrix();trunks.push([tmp.matrix.clone(),c])
 };
 // Shifted leaflets in three heights; separated pinned blades taper in pairs on a curved midrib.
 const fronds=[],dark=[0x607731,0x788139,0x878744,0x50692e,0x46652d,0x73783a];
 for(let k=0;k<18;k++){
  const phi=k*2.399+random()*.25,X=Math.cos(phi),Z=Math.sin(phi);
  const L=1.64+random()*.81+.63*(k/18),reach=.25+1.6*(1-k/17),end=1.64*random()*.53+.19+1.83*k/17;
  function P(t,w=0,r=0,drop=0){
   const u=(L*t+r),h=.02+reach*(1-(t-1)**2)-end*t*t-.24*(Math.sin(3.14*t))*t;
   return [u*X-w*Z,h-drop,u*Z+w*X]
  }
  const color=dark[k%dark.length];
  for(let j=0;j<12;j++){
   const t=j/12,e=(j+1)/12,v=.04-.029*t;
   const a=P(t,v),b=P(e,v*.83),c=P(e,-v*.83),d=P(t,-v);
   tri(a,b,c,0x879048);tri(a,c,d,0x7b813e);
   if(!j)continue;
   for(const u of [-1,1]){
    const w=(.43+.13*random())*Math.sin(Math.PI*t)**.72;
    const h=(.23+.28*random())*(1+k/28);
    const tip=P(t,u*w,.23+w*.25,w*h),tip2=P(e,u*w*.81,.22,w*h*.95);
    tri(P(t+.005),P(e-.01),tip,color);tri(tip,tip2,P(e-.01),k%4?color:dark[(j+2)%5])
   }
  }
 }
 for(const [x,z,h,r,a]of F.palms){
  const y=H.at(x,z),tilt=.26*(random()-.5);
  for(let j=0;j<12;j++){
   const f=j/12,t=(j+1)/12;
   cylinder([x+f*tilt,y+f*h-.03,z],[x+t*tilt,y+t*h+.024,z],.162+.063*(1-f)+.039*Math.sin(f*3.1),[0x977e5e,0x947c5e,0xa08c74,0x8d795e][j%4]);
   cylinder([x+t*tilt,y+t*h+.027,z],[x+t*tilt,y+t*h+.072,z],.174+.067*(1-t)+.039*Math.sin(t*3.1),0x74634a);
  }
  tmp.position.set(x+tilt,y+h,z);tmp.rotation.set((random()-.5)*.124,a,(random()-.5)*.122,'YXZ');tmp.scale.set(r,r*.89,r);tmp.updateMatrix();
  fronds.push([tmp.matrix.clone(),[0xfafef8,0xe3ecbe,0xe8fbf4][Math.floor(random()*3)]])
 }
 const leaf=new T.BufferGeometry();leaf.setAttribute('position',new T.Float32BufferAttribute(ribbon,3));leaf.setAttribute('color',new T.Float32BufferAttribute(fc,3));leaf.computeVertexNormals();
 const palm=unit('Gate palm foliage / drooping fronds',leaf,fronds,true);palm.userData.distanceLimit=263;
 // Short subspans follow the sloping terrace. Two profiles form a narrow pale, folded roof.
 for(const [a,b,count]of F.roof){
  const dx=(b[0]-a[0])/count,dz=(b[1]-a[1])/count,len=Math.hypot(dx,dz),yaw=-Math.atan2(dz,dx);
  for(let i=0;i<=count;i++){
   const x=a[0]+dx*i,z=a[1]+dz*i,y=H.at(x,z);
   box(x,y+1.57,z,.163,3.3,.163,yaw,0x555f62);
   box(x,y+3.13,z,.123,.137,3.88,yaw,0x5b666a);
   if(i===count)break;
   const h=H.at(x+dx,z+dz),slope=Math.atan2(h-y,len),cx=x+dx/2,cz=z+dz/2;
   for(const j of [-1,1]){
    const shift=.991*j;
    box(cx+Math.sin(yaw)*shift,(y+h)*.5+3.31,cz+Math.cos(yaw)*shift,Math.hypot(len,h-y)-.014,.094,1.964,yaw,0xd8d9d8,slope);
    box(cx+Math.sin(yaw)*1.973*j,(y+h)*.5+3.26,cz+Math.cos(yaw)*1.973*j,len-.021,.154,.081,yaw,0xa7b0af,slope)
   }
  }
 }

 for(const line of F.beds)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),n=Math.ceil(L/1.45),a=-Math.atan2(dz,dx);
  for(let j=0;j<n;j++){
   const p=x+dx*j/n,q=z+dz*j/n,A=H.at(p,q),B=H.at(p+dx/n,q+dz/n);
   box(p+dx*.5/n,(A+B)*.5-.016,q+dz*.5/n,Math.hypot(L/n,B-A)-.008,.248,.14,a,0xa09b8f,Math.atan2(B-A,L/n))
  }
  for(let j=0;j<Math.ceil(L/.38);j++)for(let k=0;k<3;k++){
   const t=(j+.5)/Math.ceil(L/.38),w=-.38-k*.44+random()*.15;
   (S.parkLeaves22??=[]).push([0x5d7433,x+t*dx+w*Math.sin(a),.16,z+t*dz+w*Math.cos(a),.37,.22+random()*.154,.39,a+random()*2,[0xebdc95,0xe3db99,0xbbaf6c,0xe9dfad][Math.floor(random()*4)]]);
  }
 }
 unit('Gate planted terraces and open walkways',new T.BoxGeometry(),steel);
 unit('Gate palms / segmented trunks',new T.CylinderGeometry(.91,1,1,8,1,false),trunks);
 // Clip individual markings to each grade facet, then interpolate the elevation on cut edges.
 function mark(loop,c){
  const xs=loop.map(v=>v[0]),zs=loop.map(v=>v[1]);
  tone.setHex(c);
  for(let f of H.facets25(Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs))){
   for(let k=0;k<loop.length;k++){
    const [x,z]=loop[k],[X,Z]=loop[(k+1)%loop.length];
    const d=v=>(X-x)*(v[2]-z)-(Z-z)*(v[0]-x);
    const out=[];
    for(let i=0;i<f.length;i++){
     const a=f[i],b=f[(i+1)%f.length],A=d(a),B=d(b);
     if(A>=0)out.push(a);
     if((A<0)!==(B<0))out.push(a.map((v,j)=>v+(b[j]-v)*A/(A-B)))
    }
    f=out
   }
   for(let j=1;j<f.length-1;j++){
    const [a,b,d]=[f[0],f[j],f[j+1]];
    if((b[0]-a[0])*(d[2]-a[2])-(b[2]-a[2])*(d[0]-a[0])<1e-8)continue;
    for(const [x,h,z]of[a,d,b]){plate.push(x,h+.0033,z);patch.push(tone.r,tone.g,tone.b)}
   }
  }
 }
 for(const line of F.lines)mark(line,0xc6c2b5);
 for(const [[x,z],[X,Z]]of F.shade)mark([[x,z-.059],[X,Z-.059],[X,Z+.059],[x,z+.059]],0xc3a358);
 if(plate.length){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(plate,3));geo.setAttribute('color',new T.Float32BufferAttribute(patch,3));geo.computeVertexNormals();
  const paint=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));
  paint.userData.absolute22=true;geo.userData.nominalY=new Float32Array(plate.length/3).fill(.0033);
  paint.name='pavement / foreground brush';root.add(paint)
 }
}
