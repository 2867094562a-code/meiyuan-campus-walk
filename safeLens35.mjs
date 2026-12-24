// All dimensions below are in simulation coordinates; the player and collision world stay fixed.
export function resolveSelfLens({x,y,z,angle,pitch,distance,near=.077,blocked,lineClear=()=>true}){
 const cp=Math.cos(pitch),sp=-Math.sin(pitch),pad=Math.max(.085,near+.018);
 const stops=[0,31,-31,57,-57,87,-87,121,-121,155,-155,180];
 let tests=0,rejected=0,best=null;
 for(const h of [.922,1.412]){
  const portrait=h>1,goal=portrait?1.54:distance,min=portrait?.88:1.72;
  for(const d of stops){
   const yaw=angle+d*Math.PI/180,dx=-Math.sin(yaw)*cp,dz=-Math.cos(yaw)*cp;
   const inspect=t=>{
    tests++;
    const py=y+h+sp*t;
    return py<y+.178+pad||blocked([x+t*dx,z+t*dz],py-pad,2*pad)
   };
   let last=0;
   const n=Math.ceil(goal/.04);
   for(let i=0;i<=n;i++){
    const t=goal*i/n;
    if(inspect(t))break;
    last=t
   }
   if(last<min){rejected++;continue}
   // Re-evaluate the final centre and the entire near plane after any portrait-height change.
   const p=[x+last*dx,y+h+sp*last,z+last*dz],look=[x,y+h,z];
   const rim=pad*1.65;
   const cutsPlane=()=>[[rim,0],[-rim,0],[0,rim],[0,-rim],[rim*.71,rim*.71],[-rim*.71,-rim*.71],[rim*.71,-rim*.71],[-rim*.71,rim*.71]].some(([u,v])=>blocked([p[0]+u,p[2]+v],p[1]-rim,2*rim));
   if(inspect(last)||cutsPlane()||!lineClear(p,look,portrait)){rejected++;continue}
   const score=Math.abs(d)+86*(1-last/goal);
   if(!best||score<best.score)best={p,look,distance:last,theta:yaw,changed:d,portrait,score};
   if(best.score<28)break
  }
  if(best)break
 }
 return best?{...best,tests,rejected,valid:true}:{valid:false,tests,rejected}
}

export function highestDetailRange(base,y,down){
 // Make the altitude-dependent extension local to aerial view. Do not change the player's choice.
 if(y<14)return base;
 const oblique=Math.max(.36,Math.min(1,down));
 const far=Math.min(1536,Math.max(y+80,(y+16)/oblique*1.86+116));
 return Math.max(base,Math.ceil(far/8)*8)
}

// Dynamically projected, soft sole contact. Dynamic meshes never enter the static bake.
export function softContact35(T,parent){
 const N=40,b=new Uint8Array(N*N*4);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const r=((i+.5-N/2)/(N/2))**2+((j+.5-N/2)/(N/2))**2;
  b.set([255,255,255,Math.round(Math.max(0,1-r)**2*255)],4*(j*N+i))
 }
 const tex=new T.DataTexture(b,N,N,T.RGBAFormat);
 tex.needsUpdate=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;
 const mat=new T.MeshBasicMaterial({color:0x242730,map:tex,transparent:true,depthWrite:false,opacity:.38,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:false});
 const geo=new T.PlaneGeometry(.352,.527);geo.rotateX(-Math.PI/2);
 const pads=[0,1].map(i=>{const p=new T.Mesh(geo,mat);p.name='Sole contact · '+i;p.userData.noCollision=true;p.userData.sole35=true;
   p.frustumCulled=false;parent.add(p);return p});
 return pads
}

