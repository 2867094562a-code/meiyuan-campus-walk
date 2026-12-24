// A freestanding game landscape element. The low masonry band and open dark vertical
// tracery are visual vocabulary from photographs. The line and dimensions are estimates.
export const span44=3.55;
export function bayParts44(){
 // [type, x, y, z, width, height, depth, colour]. The origin is at the left join.
 const L=span44, p=[
 [0,0,.696,0,.322,1.76,.359,0x998d80],
 [0,0,1.602,0,.377,.060,.405,0xc4bcae],
 [0,0,1.558,0,.344,.026,.377,0x655b52],
 [0,0,.178,0,.364,.454,.381,0x776e60],
 [1,L/2,.036,0,L-.306,.472,.231,0x80786d],
 [1,L/2,.31,0,L-.305,.085,.279,0xb4aa99],
 [1,L/2,.451,0,L-.295,.054,.064,0x374141],
 [1,L/2,1.367,0,L-.295,.055,.075,0x3e4746],
 [1,L/2,1.434,0,L-.297,.063,.093,0x434b49]];
 for(let i=0;i<18;i++)p.push([2,.19+(L-.38)*(i+.5)/18,.886,0,.032,1.087,.031,0x495452]);
 return p
}
export function boxTriangle44(T,rec){
 const [,x,y,z,w,h,d,c]=rec, col=new T.Color(c),g=new T.BoxGeometry(w,h,d).toNonIndexed();
 g.translate(x,y,z);const {position:a,normal:b}=g.attributes;
 const dat=new Float32Array(36*9);
 for(let i=0;i<36;i++)dat.set([a.getX(i),a.getY(i),a.getZ(i),col.r,col.g,col.b,b.getX(i),b.getY(i),b.getZ(i)],9*i);
 g.dispose();return dat
}
