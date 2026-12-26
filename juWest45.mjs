// 航拍湄园 012 菊苑西侧 5、6、7 号楼的两段白色低廊。
// The central glass pair is shown retracted. Its opening is a game fit.
const memo=new WeakMap();
export function juWest45(S){
 if(memo.has(S))return memo.get(S);
 const g=S.grade22.at,boxes=[],walls=[],halls=[];
 const white=0xe7e4db,edge=0xf4f1e9,rim=0xccc8bf,shadow=0x858581;
 const glass=0x35434e,steel=0x262d35,metal=0x74777a,tile=0xb86a56;
 function box(x,X,z,Z,y,Y,c,hit=false){
  const b={x,X,z,Z,y,Y,c};boxes.push(b);if(hit)walls.push(b)
 }
 for(const [x,X,a,b] of [[-13.51,-8.57,-87.18,-64.22],[-12.29,-7.35,-52.61,-29.62]]){
  const m=(a+b)/2,base=g(x,m),lo=base-1.218,top=base+6.581;
  halls.push({x,X,a,b,m,base});
  const rect=(x,X,u,v,y,Y,c,hit=false)=>box(x,X,m+u,m+v,y,Y,c,hit);
  const band=(x,X,u,v,y,Y,c,hit=false)=>rect(x,X,Math.min(u,v),Math.max(u,v),y,Y,c,hit);
  // Insulated sections to both sides of a deeply recessed passage.
  for(const s of [-1,1]){
   const end=s<0?a-m:b-m;
   band(x,X,s*5.991,end,lo,top,white,true);
   band(x+.069,X,s*2.805,s*5.991,lo,top,shadow,true);
   band(x-.024,x+.15,s*2.757,s*3.103,lo,top,edge,true);
   band(x-.016,x+.148,s*5.613,s*6.109,lo,top,white);
   band(x-.021,x+.22,s*3.088,s*5.687,top-1.14,top,white);
   band(x+.006,x+.066,s*3.10,s*5.63,lo,top-1.135,glass);
   for(let n=0;n<=4;n++){
    const u=(3.133+n*.611)*s;
    band(x-.061,x+.011,u-.031,u+.031,lo,top-1.13,steel)
   }
   for(let i=0;i<=26;i++){
    const y=base+.157+i*.20;
    band(x-.05,x+.011,3.088*s,5.637*s,y,y+.048,steel)
   }
   band(x-.066,x+.02,3.088*s,5.637*s,base+2.877,base+3.039,metal);
   for(const y of [base+3.07,base+5.566])band(x-.005,x,6.109*s,end,y,y+.029,rim);
   // Projecting white entrance frame with a metal reveal and recessed side glazing.
   band(x-1.767,x+.056,3.1*s,3.55*s,lo,base+3.523,edge,true);
   band(x-1.767,x-.012,3.1*s,3.55*s,lo,base+.235,shadow);
   band(x+.069,X,1.862*s,2.812*s,lo,base+3.257,0x696762,true);
   band(x+.018,x+.07,1.844*s,2.77*s,lo,base+3.13,glass,true);
   for(const n of [1.854,2.317,2.739])band(x-.048,x+.066,n*s-.037,n*s+.037,lo,base+3.15,steel);
   band(x-.034,x+.045,1.85*s,2.77*s,base+.126,base+.283,metal);
   band(x-.034,x+.045,1.85*s,2.77*s,base+2.382,base+2.457,metal);
   band(x-.028,x+.134,1.806*s,1.884*s,lo,base+3.25,steel,true);
   for(let j=0;j<3;j++)band(X-.02,X+.041,(2.15+j*3.15)*s,(2.15+j*3.15)*s+.205,lo,top,rim);
  }
  rect(x+.041,X,-2.82,2.82,base+3.177,top,rim,true);
  rect(x-1.767,x+.104,-3.55,3.55,base+3.285,base+3.781,edge,true);
  rect(x-1.701,x+.03,-3.074,3.074,base+3.222,base+3.286,shadow);
  rect(x-1.76,x+.048,-3.524,3.524,base+3.782,base+3.825,metal);
  rect(x-.032,x+.069,-2.757,2.757,base+4.09,top-1.119,glass);
  for(let j=-3;j<=3;j++)rect(x-.105,x-.032,.874*j-.034,.874*j+.034,base+4.045,top-1.108,steel);
  for(const y of [base+4.07,base+4.789,top-1.155])rect(x-.068,x+.068,-2.766,2.766,y,y+.074,steel);
  rect(x-.024,x+.066,-2.811,2.811,top-1.09,top,white);
  // The roof has a very low open metal guard on both edges, not a solid parapet.
  box(x-.024,X+.017,a,b,top-.112,top+.062,tile);
  for(const u of [x+.111,X-.17]){
   box(u-.105,u+.115,a,b,top-.096,top+.139,rim);
   for(let j=0;j<=18;j++){
    const z=a+.07+j*(b-a-.14)/18;
    box(u-.016,u+.016,z-.017,z+.017,top+.139,top+.548,metal)
   }
   for(let j=0;j<=2;j++)box(u-.023,u+.023,a,b,top+.198+.175*j,top+.215+.175*j,metal)
  }
 }
 function blocked([x,z],y,H=1.72,R=.3){
  if(x< -15.3-R||x> -7.28+R||z< -87.21-R||z> -29.58+R)return false;
  const Y=g(x,z)+y;
  for(const q of walls){
   if(Y>=q.Y||Y+H<=q.y)continue;
   const dx=Math.max(0,x-q.X,q.x-x),dz=Math.max(0,z-q.Z,q.z-z);
   if(dx*dx+dz*dz<R*R)return true
  }
  return false
 }
 const api={blocked,boxes,walls,halls};memo.set(S,api);return api
}
export function drawJuWest45(T,S,scene){
 const {boxes}=juWest45(S);
 const shell=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.781}),boxes.length);
 const M=new T.Matrix4(),t=new T.Color();
 boxes.forEach(({x,X,z,Z,y,Y,c},i)=>{
  shell.setMatrixAt(i,M.makeScale(X-x,Y-y,Z-z).setPosition((x+X)/2,(y+Y)/2,(z+Z)/2));
  shell.setColorAt(i,t.setHex(c))
 });
 shell.computeBoundingSphere();shell.name='菊苑 / 西侧两段连廊';
 shell.receiveShadow=shell.castShadow=shell.userData.absolute22=true;
 scene.add(shell);return shell
}
