// Prebuilt wall relief in game coordinates. Only the wall uses this compiled artwork.
const relief43=typeof document==='undefined'?null:fetch(new URL('./data/wall43.bin',import.meta.url)).then(async r=>{
 if(!r.ok)throw Error('名墙构件读取失败');
 const raw=await r.arrayBuffer(),[id,n,m,ringContours,holes,plates]=new Uint32Array(raw,0,6);
 if(id!==0x43414d43||n%6||m%9||24+4*(n+m)!==raw.byteLength||n<120||m<120)throw Error('名墙构件不完整');
 return {face:new Float32Array(raw,24,n),xyz:new Float32Array(raw,24+4*n,m),ringContours,holes,plates}
});
function faceMap(T,face,size,base,tone){
 const c=document.createElement('canvas');c.width=c.height=size;
 const ctx=c.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,size,size);
 ctx.fillStyle=tone;ctx.beginPath();
 for(let i=0;i<face.length;i+=6){
  ctx.moveTo(face[i]*size,face[i+1]*size);
  ctx.lineTo(face[i+2]*size,face[i+3]*size);ctx.lineTo(face[i+4]*size,face[i+5]*size);ctx.closePath()
 }
 ctx.fill('nonzero');const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
export async function mountPrivateRelief(T,g,disc,nameplate,fz){
 if(!relief43)return;
 const {face,xyz,ringContours,holes,plates}=await relief43;
 const geom=new T.BufferGeometry(),pos=new T.BufferAttribute(xyz.slice(),3);
 for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+fz(pos.getY(i)));
 geom.setAttribute('position',pos);geom.computeVertexNormals();geom.computeBoundingBox();geom.computeBoundingSphere();
 const prior=disc.map;disc.map=faceMap(T,face,1024,'#98362a','#fffcf4');
 disc.emissiveMap=faceMap(T,face,512,'#154ac4','#eaf9ff');disc.color.set(0xffffff);disc.needsUpdate=true;prior?.dispose();
 const old=nameplate.geometry;nameplate.geometry=geom;old.dispose();
 nameplate.userData.design='compiled relief';g.userData.localMark={enabled:true,compiled:true,ringContours,plates,holes,thickness:.057,triangles:pos.count/3};
}
