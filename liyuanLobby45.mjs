// Fixed glazing: the south game entrance and its interaction remain unchanged.
// Distances in metres. The same flight and glass facets drive movement and art.
const toe=162.16,pitch=.305,risers=10,rise=.1583,top=1.71;
const north=-59.56,south=-48.61,center=(north+south)/2;
const finish=toe+(risers-1)*pitch,end=167.04;
const guards=[north+.085,-53.58,-51.68,south-.085];
const shellX=z=>167.24+(z+63.39)*1.12/41.25;
const glassLine=z=>shellX(z)-.27-1.492*(1-((z-center)/5.45)**2);
const seams=Array.from({length:13},(_,i)=>{
 const z=north+.31+i*(south-north-.62)/12;
 return [glassLine(z),z]
});
const leafs=seams.slice(1).map(([X,Z],i)=>{
 const [x,z]=seams[i],length=Math.hypot(X-x,Z-z);
 return {x,z,X,Z,length,c:(X-x)/length,s:(Z-z)/length};
});
const apron=(x,z)=>x>=toe&&x<end&&z>=north&&z<=south;
const level=x=>top-rise*(risers-1-Math.min(risers-1,Math.floor((x-toe)/pitch+1e-9)));
const slope=x=>top-rise*(risers-1)+rise*Math.min(risers-1,Math.max(0,(x-toe)/pitch));
export function westLobbyFloor45(H,x,z){
 if(!apron(x,z))return 0;
 return Math.max(0,H.pads.N13+level(x)-H.at(x,z));
}
export function westLobbyBlocks45(H,x,z,y,h=1.72,r=.30){
 if(!H||x<toe-r-.08||x>168.4+r||z<north-r-.56||z>-22.25+r)return false;
 if(z>south+.18+r){
  if(y>5.24||y+h<0||x<167-r)return false;
  const depth=Math.abs(z+45.21)<.88+r?.188:.09;
  return x>shellX(z)-r-depth&&x<shellX(z);
 }
 const low=y+H.at(x,z)-H.pads.N13,hi=low+h;
 if(hi<-.11||low>15.88)return false;
 // Four runs of stainless rails. Side cheeks also cover the full landing.
 if(x>toe-.052-r&&x<end+r){
  for(const edge of guards){
   const maxX=edge===guards[0]||edge===guards.at(-1)?end:finish+.33;
   if(Math.abs(z-edge)<r+.051&&x<maxX+r&&low<slope(x)+.98)return true;
  }
  if(apron(x,z)&&low<level(x)-.241)return true;
 }
 if(x<165-r)return false;
 if(z<north+.31+r&&x>166.81-r&&z>north-.55-r&&low<15.8&&x<shellX(z))return true;
 if(z>south-.31-r&&x>167.16-r&&z<south+.18+r&&low<15.78&&x<shellX(z))return true;
 for(const f of leafs){
  if(z<f.z-r-.08||z>f.Z+r+.08)continue;
  const t=Math.max(0,Math.min(f.length,(x-f.x)*f.c+(z-f.z)*f.s));
  if((x-f.x-t*f.c)**2+(z-f.z-t*f.s)**2<(r+.046)**2)return true;
 }
 return false;
}
export function buildWestLobby45(T,root,H){
 if(!Number.isFinite(H?.pads?.N13))return;
 const Y=H.pads.N13,group=new T.Group();root.add(group);group.name='N13 / 西广场玻璃梯厅';
 const rows=[[],[],[]],cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,8);
 const obj=new T.Object3D(),up=new T.Vector3(0,1,0),v=new T.Vector3();
 const frame=0x263942,trim=0x475964,silver=0xb1b7b8,ivory=0xe5e4dd,steel=0x677b83;
 function emit(k,col){
  obj.updateMatrix();rows[k].push([obj.matrix.clone(),col])
 }
 function box(x,y,z,w,h,d,col,yaw=0,k=0){
  obj.position.set(x,Y+y,z);obj.scale.set(w,h,d);obj.rotation.set(0,yaw,0);emit(k,col)
 }
 function pipe(a,b,r,col=silver,k=1){
  const [x,y,z]=a,[X,B,Z]=b;
  v.set(X-x,B-y,Z-z);
  obj.scale.set(r,v.length(),r);obj.position.set((x+X)/2,Y+(y+B)/2,(z+Z)/2);
  obj.quaternion.setFromUnitVectors(up,v.normalize());emit(k,col);
 }
 // The street-side flight ends outside the curtain wall. Each tread is a
 // closed block sunk below the uphill edge of the plaza. No extra door.
 for(let j=0;j<risers;j++){
  const a=toe+j*pitch,b=j===risers-1?end:a+pitch,mid=(a+b)/2,t=level(mid);
  const foot=-.12;
  box(mid,(t+foot)/2,center,b-a,t-foot,south-north,0xcac7bd);
  box(a+.035,t+.002,center,.036,.004,south-north-.192,0x767770);
  for(const z of [north+.06,south-.06])
   box(mid,(t+foot+.072)/2,z,b-a,t-foot+.072,.135,ivory)
 }
 for(const [j,z] of guards.entries()){
  const outer=j===0||j===3;
  const railEnd=outer?end:finish+.33;
  const post=(x,fat)=>{
   const radius=fat?.030:.013;
   pipe([x,level(x)-.025,z],[x,slope(x)+.95,z],radius,fat?steel:silver);
   if(fat)pipe([x,level(x),z],[x,level(x)+.077,z],.053,trim)
  };
  for(let i=0;i<18;i++)post(toe+pitch*(i+.5)*.5,i%6===0);
  const n=Math.ceil((railEnd-finish)/.154);
  for(let i=0;i<=n;i++)post(finish+i*(railEnd-finish)/n,i===0||i===n);
  for(const h of [.188,.838,.96]){
   const r=h>.9?.036:.017;
   pipe([toe-.05,slope(toe)+h-.021,z],[finish,top+h,z],r);
   pipe([finish,top+h,z],[railEnd,top+h,z],r);
  }
 }
 // West-facing projected sleeve and the concave reveal against the old
 // rounded envelope. Only the exposed west corner is modelled here.
 box(167.07,7.85,north-.2,.52,15.8,.69,ivory);
 box(168.95,9.88,north-.2,3.3,10.89,.69,ivory);
 box(168.29,15.15,center+.325,5.58,1.31,12.72,ivory);
 box(167.405,7.33,south-.06,.49,14.55,.48,0xc2c2b8);
 box(169.24,9.72,south-.06,3.19,9.76,.48,0xc2c2b8);
 box(168.71,5.65,south+2.22,4.09,.787,6.17,ivory);
 // Faceted glass panels share endpoints with the collision curves. One sheet
 // per panel, never baked photo pixels or a fully opaque replacement.
 const glass=[],tints=[],shade=new T.Color();
 function pane(a,b,lo,hi,col){
  const P=(p,y)=>[p[0],Y+y,p[1]];
  const A=P(a,lo),B=P(b,lo),C=P(b,hi),D=P(a,hi);
  shade.setHex(col);
  for(const p of [A,B,C,A,C,D]){glass.push(...p);tints.push(shade.r,shade.g,shade.b)}
 }
 for(const [j,f] of leafs.entries()){
  const {x,z,X,Z,c,s,length}=f;
  pane([x,z],[X,Z],top,14.57,[0x4d707e,0x496673,0x3f5869,0x4c7081][j%4]);
  const cross=(lo,h,w,col)=>{
   box((x+X)/2,lo+h/2,(z+Z)/2,w,h,length+.009,col,Math.atan2(c,s))
  };
  cross(-.082,top+.096,.093,trim);
  for(const t of [1.81,3.18,4.63,5.73,7.19,8.61,10.01,11.56,13.14,14.47])
   cross(t-.037,.074,.093,frame);
  for(const t of [5.56,8.55,11.5])cross(t-.24,.23,.071,0x36454e);
 }
 for(const [x,z] of seams)box(x,8.083,z,.101,12.95,.079,frame);
 // Visible return flights behind the sealed curtain. They never register
 // as a second walkable indoor staircase or change the original floor masks.
 const levels=[top,5.595,8.58,11.58,14.51];
 for(let k=0;k<4;k++){
  const lo=levels[k],hi=levels[k+1],start=k%2?-51.41:-56.69,stop=k%2?-56.69:-51.41;
  const n=k?17:21,r=(hi-lo)/n,d=(stop-start)/n;
  const railX=166.59;
  for(let i=0;i<n;i++){
   const y=lo+(i+1)*r,z=start+(i+.5)*d;
   box(166.93,y-.124,z,.76,.248,Math.abs(d),i%2?0xb5b5aa:0x9eabae);
   if(!(i%2))pipe([railX,y,z],[railX,y+.88,z],.016,trim)
  }
  if(k<3)pipe([railX,lo+.88,start],[railX,hi+.88,stop],.034,silver);
  box(167.06,lo-.127,start-.38*Math.sign(d),.725,.245,.76,0xb3bab3)
 }
 // Lower recessed corridor. The fixed panes follow the actual straight game
 // wall down to the south return. A shallow service recess is kept closed.
 const edge=z=>shellX(z)-.03;
 const service=south+5.02,limit=-22.32;
 box(edge((south+service)/2)-.009,2.61,(south+service)/2,.082,5.31,service-south,0xd9dad2,.02714);
 box(edge(-45.21)-.058,1.157,-45.21,.1,2.32,1.65,0x53616a,.02714);
 for(const z of [-46.045,-45.21,-44.375])box(edge(z)-.13,1.162,z,.054,2.324,.036,frame);
 box(edge(-45.21)-.118,2.323,-45.21,.085,.074,1.74,frame);
 for(const z of [-45.33,-45.09]){
  pipe([edge(z)-.134,.83,z],[edge(z)-.134,1.16,z],.019,steel);
  for(let i=0;i<3;i++)box(edge(z)-.118,1.75+i*.064,z+Math.sign(z+45.21)*.295,.028,.027,.405,trim,.02714)
 }
 const posts=15;
 for(let i=0;i<posts;i++){
  const l=service+i*(limit-service)/posts,r=service+(i+1)*(limit-service)/posts;
  pane([edge(l),l],[edge(r),r],.105,5.24,i%3?0x45606e:0x405561);
  box(edge(l),2.62,l,.113,5.24,.087,frame);
 }
 box(edge(limit),2.62,limit,.115,5.24,.116,frame);
 for(const y of [.108,1.15,2.48,3.43,4.49,5.215]){
  box(edge((service+limit)/2),y,(service+limit)/2,.115,.088,limit-service,frame,.02714)
 }
 // Fine dark horizontal louvres between the existing white slit windows.
 // Preserve all N13 baked geometry, original reference indices and reveal.
 const upperX=z=>170.88+.021*(z+49);
 function strip(l,b,y,h,w,col,depth=.18){
  const z=(l+b)/2;
  box(upperX(z)-depth,y,z,w,h,b-l,col,.020997)
 }
 for(const y of [6.53,8.54,10.49,12.32,13.92]){
  for(let j=0;j<3;j++)strip(-48.42,-19.88,y+j*.121,.069,.264,frame,.29)
 }
 for(const [l,b,y]of [[-48.44,-40.25,7.86],[-38.2,-27.11,7.86],[-26.42,-19.95,8.53],
  [-48.52,-33.5,9.78],[-31.51,-21.31,9.78],[-48.43,-38.83,11.61],
  [-37.43,-27.11,11.61],[-32.3,-20,12.14],[-48.34,-31.4,13.42],[-29.56,-20.06,13.42]]){
  strip(l,b,y,.303,1.54,0xadb7bb,.74)
 }
 // Metal mullions and two beaded rails along the exterior gallery.
 for(let i=0;i<=6;i++)box(166.69,6.55,south-.69+.79*i,.059,1.1,.07,trim);
 for(const y of [6.2,7.08])box(166.69,y,south+1.68,.07,.065,4.83,steel);
 for(const y of [6.2,7.08])box(168.625,y,south+4.05,3.87,.069,.07,steel);
 pane([166.69,south+4.05],[170.56,south+4.05],6.07,7.06,0x7b9198);
 pane([166.69,south-.68],[166.69,south+4.05],6.07,7.06,0x7b9198);
 const mat=new T.MeshStandardMaterial({roughness:.66,metalness:.14});
 for(const [k,geo] of [cube,rod].entries()){
  const items=rows[k],m=new T.InstancedMesh(geo,mat,items.length);
  for(const [i,[M,c]] of items.entries()){m.setMatrixAt(i,M);m.setColorAt(i,new T.Color(c))}
  m.name='N13 / '+(k?'梯厅不锈钢扶栏':'梯厅外阶、窗楣与幕墙龙骨');
  m.castShadow=m.receiveShadow=true;m.userData.absolute22=true;m.computeBoundingSphere();group.add(m)
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(glass,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(tints,3));
 geometry.computeVertexNormals();geometry.computeBoundingSphere();geometry.computeBoundingBox();
 const m=new T.Mesh(geometry,new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.61,shininess:41,specular:0x8c9da4,side:T.DoubleSide,depthWrite:false,forceSinglePass:true}));
 m.name='N13 / 西侧弧形厅与廊下固定玻璃';m.userData.absolute22=true;group.add(m);
 group.userData.westLobby45={treads:risers,toe,landing:finish,top,guardZ:guards,facets:leafs.length,panes:glass.length/18,boxes:rows[0].length,rails:rows[1].length};
 return group
}
