// Original study of natural shoreline, from the user's DJI_0277 (27.995s) and
// DJI_0283 (24.992, 42.993s). Keep the original lake and the high tree anchor.
// Offsets, slope, small plants and rock placement are unmeasured game geometry.
export function islet25(T,S,root){
 const lake=S.land.find(x=>x.kind==='lake'),old=lake?.parts.flatMap(p=>p.h||[]).find(r=>r.some(p=>p[0]>156&&p[0]<188&&p[1]>147&&p[1]<171));
 if(!old?.length)return;
 const rgb=new T.Color(),ground=S.grade22,verts=[],col=[],top=[],skirts=[],rim=[],pad=[],base=[];
 let seed=346711;
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const x0=171.25,z0=159.62;
 for(let i=0;i<old.length;i++){
  const a=old[i],b=old[(i+1)%old.length];
  for(let j=0;j<4;j++){
   const t=j/4,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
   const dx=x-x0,dz=z-z0,dist=Math.hypot(dx,dz),u=dx/dist,v=dz/dist,phi=Math.atan2(dz,dx);
   const shift=.39+.37*(Math.sin(phi*4.2+.5)+1)+.28*Math.sin(phi*9+.83)+.43*R()+1.18*Math.exp(-((phi-.59)**2)/.084);
   const A=(s,h)=>[x+s*u,h,z+s*v];
   const hump=.34+.09*Math.sin(phi*3)+.12*Math.cos(phi*5)+.082*R();
   base.push(A(shift+.53,-.23));rim.push(A(shift,.061+.033*R()));skirts.push(A(.15+shift*.53,.155+.101*R()));
   top.push(A(-.65+shift*.32,hump));pad.push(A(-.47*dist,.59+hump*.32))
  }
 }
 const color=(hex,v)=>rgb.setHex(hex).multiplyScalar(v).toArray();
 const pt=(p,c)=>{verts.push(...p);col.push(...c)};
 const tri=(a,b,c,k)=>{pt(a,k);pt(b,k);pt(c,k)};
 const p=[x0,.59,z0],q=[x0,-.23,z0],n=top.length;
 const specs=[[base,rim,0x695b40],[rim,skirts,0x756448],[skirts,top,0x73703d],[top,pad,0x657039]];
 for(let i=0;i<n;i++){
  const j=(i+1)%n;
  for(let y=0;y<specs.length;y++){
   const [a,b,hex]=specs[y],t=color(hex,.76+R()*.36);
   tri(a[i],b[i],a[j],t);tri(a[j],b[i],b[j],t);
  }
  tri(pad[i],p,pad[j],color(0x697241,.86+R()*.17));tri(base[i],base[j],q,color(0x453a2c,.7))
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const earth=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.96,vertexColors:true}));
 earth.name='Lake islet / weathered soil';earth.userData.absolute22=true;earth.userData.reflBank25=true;root.add(earth);
 // No uniform rock circle. The exposed gravel shelf is concentrated on one shoulder.
 const stone=new T.DodecahedronGeometry(1,0),coords=stone.attributes.position;
 for(let i=0;i<coords.count;i++){
  const x=coords.getX(i),z=coords.getZ(i),y=coords.getY(i),a=.94+.16*Math.sin(5*x+2*z+4*y);
  coords.setXYZ(i,x*a,y*(.84+.146*Math.sin(3*z+5*x)),z*(.95+.209*Math.sin(2*y+6*x)))
 }
 stone.computeVertexNormals();
 const models=[],colorRock=[0x79654e,0x8b806b,0x786555,0x91816d,0x564d39,0x685e4b];
 let plantNo=0;
 for(let i=0;i<n;i++){
  const [x,,z]=rim[i],a=Math.atan2(z-z0,x-x0),u=Math.cos(a),v=Math.sin(a);
  const rocky=a>-.87&&a<1.41,grassy=Math.cos(a*3-.74)+Math.sin(a*7+1)>.1;
  const count=rocky?2+Math.floor(R()*4):(grassy?0:R()<.28?1:0);
  for(let k=0;k<count;k++){
   const h=(k===0?.45:.16)*(.44+.88*R()),w=h*(1.02+1.35*R()),e=(R()-.71)*1.84,d=(R()-.5)*1.96;
   models.push([[x+e*u-d*v,.041+h*.083,z+e*v+d*u],[w,h,w*(.63+.91*R())],[R()*.57,R()*6.27,-.4+.6*R()],colorRock[Math.floor(R()*colorRock.length)]])
  }
  if(rocky&&R()<.82)continue;
  const per=grassy?3:1;
  for(let k=0;k<per;k++){
   const f=k?.23+.63*R():.55+.19*R(),dx=top[i][0]*f+pad[i][0]*(1-f),dz=top[i][2]*f+pad[i][2]*(1-f);
   const t=grassy?.52+R()*.63:.28+R()*.44,h=grassy?.42+.67*R():.26;
   const bottom=f*top[i][1]+(1-f)*pad[i][1]-(ground?.at(dx,dz)||0);
   (S.parkLeaves22??=[]).push([0x628344,dx,bottom+.46*h,dz,t,h,t*.96,R()*Math.PI,[0xb6d181,0xebdc8b,0xbbc471,0xc6de94][i%4]]);
   plantNo++
  }
 }
 const tmp=new T.Object3D(),rocks=new T.InstancedMesh(stone,new T.MeshStandardMaterial({roughness:.92}),models.length);
 models.forEach(([p,s,r,c],i)=>{tmp.position.set(...p);tmp.scale.set(...s);tmp.rotation.set(...r);tmp.updateMatrix();rocks.setMatrixAt(i,tmp.matrix);rocks.setColorAt(i,rgb.setHex(c))});
 rocks.name='Lake islet / stones';rocks.userData.absolute22=true;rocks.userData.reflBank25=true;rocks.computeBoundingSphere();root.add(rocks);
 S.shore18.islet25={edge:rim.map(v=>[v[0],v[2]]),rocks:models.length,tufts:plantNo,maxH:Math.max(...pad.map(v=>v[1]))};
}

