// DJI_0119 28.4 & 31 s: thirteen pairs between the west square and east circle.
// DJI_0278 29 s and 学生社区_008: rectangular stone edging and three stakes.
// Position and size are fitted to Z18, the N04/05 stair and the existing TIN.
// Preserve the first eight sapling IDs within plazaTrees45. Append only the
// other eighteen at the tail of the shared tree/collision/shadow inventory.
const south=-74.57,north=-84.62;
const axes=Array.from({length:13},(_,i)=>137.51+10*i);
const pairs=xs=>[south,north].flatMap(z=>xs.map(x=>[x,z]));
export const orchidFirst45=pairs(axes.slice(0,4));
export const orchidTrees45=pairs(axes.slice(4)).map(([x,z],i)=>[
 x,z,5.91+.72*Math.cos(2.83*i),1.68+.166*Math.cos(1.592*i),i%3?1:0,i*1.796,.88
]);

// Tint the narrow clay inlays on the same sloping ground triangles. Pairs
// flank the existing stair axis. The clay surrounds do not lift the path.
export function orchidInlays45(T,H,positions,colors){
 const clay=new T.Color(0x9c716a),light=new T.Color(0xab8071);
 const tile=(a,b,c,d,color=clay)=>{
  for(const face of H.facets25(a,c,b,d)){
   for(let i=2;i<face.length;i++){
    const u=face[0],v=face[i],w=face[i-1];
    if(Math.abs((v[0]-u[0])*(w[2]-u[2])-(v[2]-u[2])*(w[0]-u[0]))<1e-7)continue;
    for(const [x,y,z] of [u,v,w]){
     positions.push(x,y+.008,z);
     colors.push(color.r,color.g,color.b)
    }
   }
  }
 };
 for(const x of axes){
  const h=.49,l=x-h,r=x+h;
  tile(l,r,north-5.13,north-1.52);
  tile(l,r,north+1.52,south-1.52);
  tile(l,r,south+1.52,south+4.86);
  for(const z of [north,south]){
   for(const sign of [-1,1]){
    const u=x+sign*1.255,v=z+sign*1.255;
    tile(x-1.52,x+1.52,v-.265,v+.265,light);
    tile(u-.265,u+.265,z-.99,z+.99,light)
   }
  }
 }
}
