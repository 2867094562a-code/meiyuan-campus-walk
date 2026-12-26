import {residenceRange45} from './residenceRange45.mjs';
// Aerial 020 and DJI_0124 @18.4 s. The setbacks are non-traversable exterior
// volumes. Preserve the four indexed decks, source apertures and inward liners.
export function east45(T,h,root,E,top,levels,step,offset){
 if(!/^D(19|2[01])$/.test(h.id))return;
 const mainRows={D19:6,D20:5,D21:4}[h.id],backRows={D19:8,D20:6,D21:5}[h.id];
 const H=mainRows*step,B=backRows*step,south=h.id==='D21',e0=E[0],coarse=[],fine=[],glass=[],pos=[],col=[],F=new T.Object3D(),colors=new Map();
 const ash=0xd9c9b2,stone=0xe3d6c2,lid=0xf5f3eb,sill=0xd4c9b9,joint=0xb7a896,rail=0x7a8388,al=0xb1b9bd,bar=0x53636d;
 const color=c=>{if(!colors.has(c))colors.set(c,new T.Color(c));return colors.get(c)};
 const xy=(e,x,d)=>[e.a[0]+e.x*x+e.nx*d,e.a[1]+e.z*x+e.nz*d];
 const p=(x,d)=>xy(e0,x,d),uv=a=>[(a[0]-e0.a[0])*e0.x+(a[1]-e0.a[1])*e0.z,(a[0]-e0.a[0])*e0.nx+(a[1]-e0.a[1])*e0.nz];
 const R=E.map(e=>uv(e.a)),N=R[2][1],S=R[5][1],D=R[6][1],L=R[6][0],W=R[1][0];
 const edge=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],L=Math.hypot(x,z);return{a,b,L,x:x/L,z:z/L,nx:-z/L,nz:x/L}};
 function box(e,x,d,y,w,b,t,c,list=coarse){
  if(w<.004||t<.004||b<.004)return;
  const [X,Z]=xy(e,x,d);
  F.position.set(X,y,Z);F.rotation.set(0,-Math.atan2(e.z,e.x),0);F.scale.set(w,b,t);F.updateMatrix();
  list.push([F.matrix.clone(),color(c)])
 }
 function face(a,b,c,clr){const o=color(clr);pos.push(...a,...b,...c);for(let i=0;i<3;i++)col.push(o.r,o.g,o.b)}
 // Closed, flat-shaded solid. Keep the centre of every roof open to the courtyard.
 function solid(path,lo,hi,wall,roof=wall){
  const up=path.map(([x,z])=>[x,hi,z]),low=path.map(([x,z])=>[x,lo,z]);
  for(const [i,j,k]of T.ShapeUtils.triangulateShape(path.map(a=>new T.Vector2(...a)),[])){
   face(up[k],up[j],up[i],roof);face(low[i],low[j],low[k],wall)
  }
  for(let i=0;i<path.length;i++){const j=(i+1)%path.length;
   face(low[i],up[i],up[j],wall);face(low[i],up[j],low[j],wall)
  }
 }
 const pins=new Set();
 function glassRail(path,y,height=1.05,spacing=1.81){
  for(let k=1;k<path.length;k++){
   const e=edge(path[k-1],path[k]),n=Math.ceil(e.L/spacing),pitch=e.L/n;
   box(e,e.L/2,0,y+height,e.L+.035,.063,.082,rail);
   box(e,e.L/2,0,y+.082,e.L,.065,.078,al,fine);
   box(e,e.L/2,0,y+height*.51,e.L-.012,height-.09,.028,0x96aab1,glass);
   for(let j=0;j<=n;j++){
    const id=[...xy(e,j*pitch,0),y,height].map(v=>Math.round(v*100)).join('/');
    if(!pins.has(id)){pins.add(id);box(e,j*pitch,0,y+height/2,.047,height,.053,rail)}
   }
  }
 }
 // The two upper massing steps meet the retained cap, without altering AO indices.
 if(H>top){
  solid(offset(.62),top+.06,H-.13,ash);
  solid(offset(.077),H-.145,H+.11,stone,lid)
 }
 const tx=R[3][0]+1.62,ty=N-.18,tx1=W-.35;
 const backPath=[p(tx,.31),p(tx1,.31),p(tx1,ty),p(tx,ty)];
 solid([p(tx+.21,.933),p(tx1-.34,.933),p(tx1-.34,N-.74),p(tx+.21,N-.74)],H+.09,B-.1,ash);
 solid(backPath,B-.12,B+.13,stone,lid);
 const backEdge=edge(backPath[2],backPath[3]);
 const stepRows=backRows-mainRows;
 const returnEnd=edge(backPath[1],backPath[2]),returnStart=edge(backPath[3],backPath[0]);
 for(const en of [returnEnd,returnStart]){
  box(en,en.L/2,.128,H+.035+stepRows*step/2,en.L-.08,stepRows*step-.10,.271,stone);
 }
 // South-facing stone sills, recessed glass and metal screens alternate across
 // the dark balcony apertures. Align the lower bays to the V9 pane positions.
 function elevation(e,lo,hi,inset,ends=false){
  const {L}=e,n=Math.max(2,Math.round((L-1.4)/(L<16?3.5:4.35))),stride=(L-1.4)/n;
  const gate=e.i===h.door?.edge?(h.door.p[0]-h.c[0]-e.a[0])*e.x+(h.door.p[1]-h.c[1]-e.a[1])*e.z:-99;
  const mild=e.i===0||e.i===4||ends;
  for(let k=lo;k<hi;k++){
   const y=k*step,added=k>=levels,skip=(x,w)=>!k&&Math.abs(x-gate)<w/2+2.14;
   const d=added?.574:inset-.074,s=added?.052:.071;
   box(e,L/2,.145,y+step-.163,L-.76,.314,.223,stone);
   box(e,L/2,.039,y+step-.305,L-.88,.033,.031,joint,fine);
   for(let j=0;j<n;j++){
    const x=.70+(j+.5)*stride,w=stride-.40;
    if(skip(x,w))continue;
    if(added){
     box(e,x,d,y+1.57,w-.17,2.31,.066,bar);
     box(e,x,d-.047,y+1.59,w-.296,2.146,.032,(j+k)%4?0x41535f:0x536371);
     box(e,x,d-.07,y+1.58,.058,2.15,.055,al,fine);
     box(e,x,d-.071,y+2.23,w-.26,.047,.054,rail,fine)
    }
    if(mild)continue;
    const podium=!k&&south&&e.i===6;
    if(!podium){
     box(e,x,(s+d)/2,y+.255,w+.39,.36,d-s,stone);
     box(e,x,s+.005,y+.415,w+.38,.064,.084,sill);
     box(e,x,(s+d)/2,y+step-.412,w+.37,.245,d-s,ash);
     box(e,x,s+.093,y+1.49,w+.12,.075,.113,al);
     box(e,x,s+.12,y+.958,w+.107,.962,.035,0x526576,glass);
     box(e,x,s+.126,y+.962,.047,.965,.065,rail,fine)
    }
   }
   for(let j=1;j<n;j++){
    const axis=.70+j*stride;if(skip(axis,1.34)||!k&&south&&e.i===6)continue;
    const x=axis+(j%2?.138:-.138);
    if(mild){
     box(e,axis,.398,y+1.67,.382,2.95,.505,stone);continue
    }
    box(e,axis,(.14+d)/2,y+1.68,.42,2.97,d-.09,sill);
    const gray=(j%2===0);
    box(e,x,.135,y+1.71,1.287,2.62,.22,gray?0xabb2b9:0xe3e5e5);
    box(e,x,.026,y+1.71,1.23,2.55,.033,gray?0xbec3cc:0xf0efea,fine);
    for(const dy of [-1.238,-.028,1.21])box(e,x,.012,y+1.71+dy,1.285,.032,.024,gray?0x9098a2:0xd4d6d4,fine)
   }
  }
 }
 for(const e of E)elevation(e,0,mainRows,[2,3,4].includes(e.i)?1.05:.70,[1,3,5].includes(e.i));
 elevation(backEdge,mainRows,backRows,.70);
 elevation(edge(backPath[0],backPath[1]),mainRows,backRows,.70,true);
 // A radiused limestone return at the western, exposed corners. Each course
 // wraps continuously around the quadrant. The original apertures stay clear.
 for(const i of [0,7]){
  const a=E[i].a,out=E[i],prev=E[(i+7)%8],C=(u,v)=>[a[0]+u*out.x-v*prev.x,a[1]+u*out.z-v*prev.z];
  function arc(near){
   const q=[C(.994,near)];
   for(let k=0;k<=10;k++){const a=k*Math.PI/20;q.push(C(.69-(.69-near)*Math.sin(a),.69-(.69-near)*Math.cos(a)))}
   q.push(C(near,.994),C(.944,.944));return q
  }
  solid(arc(.016),.018,H+(H===top?.372:.105),stone);
 }
 // The east end is a stack of open spans, not a wall down to ground.
 // Leave the existing path and entrance available below the soffit.
 const bx=Math.min(W,L)-.74,ix=bx-7.9,deck=H+.125,lip=H+1.57;
 const band=[p(ix,N-.15),p(bx,N-.15),p(bx,S+.15),p(ix,S+.15)];
 for(let level=2;level<mainRows;level++){
  const y=level*step;
  solid(band,y-.28,y,ash,sill);
  for(const x of [ix+.12,bx-.12])glassRail([p(x,N-.12),p(x,S+.12)],y,.988);
 }
 for(const x of [ix+.19,bx-.19])for(const y of [N+.08,S-.08]){
  box(e0,x,y,(step*2+deck)/2,.46,deck-step*2,.53,stone)
 }
 solid(band,deck-.37,deck,stone,lid);
 const eastOuter=[p(bx,N-.18),p(bx,S+.16)];
 if(south){
  // Chamfered high canopy and lower east gallery, visible over the parcel station.
  // Diagonal edges are actual slabs and continuous rail returns.
  const a0=48.65,b0=bx-.40;
  const high=[[ix+1.8,N-.42],[b0,N-.42],[b0,S+.84],[a0,D-.24],[a0,S+.03],[ix+1.8,S-1.36]].map(t=>p(...t));
  solid(high,lip-.36,lip,stone,lid);
  glassRail([...high,high[0]],lip+.015);
  const foot=[p(a0+.3,D-.37),p(bx-.08,D-.37),p(bx-.08,S+.75)];
  glassRail(foot,deck+.28,.89);
  const side=edge(high[2],high[3]);
  for(const x of [.23,side.L*.52,side.L-.22])box(side,x,.19,(lip+deck-.36)/2,.305,lip-deck-.36,.34,stone);
  for(const x of [ix+2.14,b0-.21])for(const y of [N+1.60,S-1.59]){
   box(e0,x,y,(lip+deck-.36)/2,.32,lip-deck-.36,.32,stone)
  }
  glassRail([p(ix+.12,N-.40),p(ix+.12,S+.39)],deck);
 }else glassRail(eastOuter,deck);
 const railY=H+(H===top?.39:.145);
 const rr=offset(.395);
 for(const e of E){
  const i=e.i;
  const r=rr[i],q=rr[(i+1)%8];
  if(i===2||i===4){
   const left=i===2?R[3][0]:R[4][0];
   if(i===2){
    glassRail([p(left+.02,N-.4),p(tx-.12,N-.4)],railY);
    if(!south)glassRail([p(ix+.12,N-.40),p(ix+.12,S+.39)],deck)
   }else glassRail([r,p(ix-.22,S+.395)],railY)
  }else if(i===0)glassRail([r,p(tx-.13,.395)],railY);
  else if(i===1){
   if(!south)glassRail([p(bx,N-.20),p(tx1-.05,N-.20)],deck);
   continue
  }
  else if(i===6&&south)glassRail([p(48.54,D-.395),q],railY);
  else if(i===5&&south)continue;
  else glassRail([r,q],railY)
 }
 glassRail([...backPath,backPath[0]],B+.133,.79);
 function vent(e,x,z,y,j){
  box(e,x,z,y+.255,.46,.51,.46,lid);
  box(e,x,z,y+.57,.188,.125,.213,rail);
  box(e,x,z,y+.693,.419,.119,.396,al);
  if(!(j%3)){
   box(e,x+.43,z,y+.337,.118,.676,.12,al,fine);
   box(e,x+.43,z,y+.678,.237,.108,.227,rail,fine)
  }
 }
 for(const [e,min,max,d,y]of [[E[4],1.5,ix-R[4][0]-1.9,1.42,H+.12],[E[0],tx+1.8,W-2.1,1.61,B+.14],[E[7],3.82,D-3.64,7.28,H+.12]]){
  const n=Math.max(3,Math.round((max-min)/4.2));
  for(let j=0;j<=n;j++)vent(e,min+(max-min)*j/n,d,y,j)
 }
 for(const [x,z,t,y]of [[tx-.28,N*.5,N-.38,H],[ix-2.05,D*.5+S*.5,D-S-.45,H],[7.30,D*.51,14.01,H]]){
  if(x===7.30)box(e0,x,z,y+.118,t,.037,.19,rail);
  else box(e0,x,z,y+.118,.19,.037,t,rail)
 }
 if(h.id==='D19'){
  box(e0,tx+(tx1-tx)*.45,4.8,B+.88,3.02,1.52,2.22,stone);
  box(e0,tx+(tx1-tx)*.45,4.8,B+1.696,3.15,.13,2.35,lid)
 }
 const data={artReturn:true,closedVolume25:true,eastCourt45:true};
 const solidMesh=new T.BufferGeometry();
 solidMesh.setAttribute('position',new T.Float32BufferAttribute(pos,3));solidMesh.setAttribute('color',new T.Float32BufferAttribute(col,3));
 solidMesh.computeVertexNormals();solidMesh.computeBoundingSphere();
 const shell=new T.Mesh(solidMesh,new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide}));
 shell.userData={...data,mainRows,backRows,bridgeClear:2*step-.28};shell.name=h.id+' / 楷苑退台与转角';shell.receiveShadow=true;shell.castShadow=true;root.add(shell);
 function instances(rows,m,name,far){
  const obj=new T.InstancedMesh(new T.BoxGeometry(),m,rows.length);
  rows.forEach(([matrix,c],i)=>{obj.setMatrixAt(i,matrix);obj.setColorAt(i,c)});
  obj.userData={...data,far,total:rows.length};obj.name=h.id+' / '+name;obj.receiveShadow=true;obj.computeBoundingSphere();root.add(obj);
  return obj
 }
 const frame=instances([...coarse,...fine],new T.MeshStandardMaterial({roughness:.74}),'凹廊、分缝与银灰屏',coarse.length);
 addCoursing(frame.material,true);
 addCoursing(shell.material,false);
 residenceRange45(T,frame,h.c,178);
 const glassFrame=instances(glass,new T.MeshStandardMaterial({roughness:.29,metalness:.14,transparent:true,opacity:.51,depthWrite:false}),'铝框栏板',glass.length);
 glassFrame.renderOrder=1
}
// Staggered buff tiles, with mip-independent derivative filtering on the reveals.
// Skip glass, shade fins and horizontal lights and cap faces.
function addCoursing(mat,instances){
 const key=mat.customProgramCacheKey();
 mat.customProgramCacheKey=()=>key+(instances?'/court-slips-45':'/court-returns-45');
 mat.onBeforeCompile=function(sh){
  const v=instances?`
   vec3 q45=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 axis45=abs(normal.x)>.5?instanceMatrix[2].xz:instanceMatrix[0].xz;
   buff45=vec3(dot(q45.xz,normalize(axis45)),q45.y,
      step(.065,instanceColor.r-instanceColor.g)*step(.52,instanceColor.r)*(1.-abs(normal.y)));
  `:`
   vec2 tangent45=vec2(normal.z,-normal.x);
   buff45=vec3(dot(position.xz,tangent45),position.y,1.-abs(normal.y));
  `;
  sh.vertexShader='varying vec3 buff45;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+v);
  sh.fragmentShader='varying vec3 buff45;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 tiles45=buff45.xy/vec2(.575,.198);
   vec2 fp45=max(fwidth(tiles45),vec2(.0002));
   tiles45.x+=.5*mod(floor(tiles45.y),2.);
   vec2 seam45=.5-abs(fract(tiles45)-.5);
   vec2 tile45=smoothstep(vec2(.009,.026)-.45*fp45,vec2(.009,.026)+.45*fp45,seam45);
   float attenuation45=buff45.z*(1.-smoothstep(.32,.88,max(fp45.x,fp45.y)));
   diffuseColor.rgb*=1.+attenuation45*(.021-.31*(1.-tile45.x*tile45.y));`);
 }
}
