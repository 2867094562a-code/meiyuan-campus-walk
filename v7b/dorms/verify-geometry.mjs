import {readFileSync,writeFileSync} from 'node:fs';
import * as T from '../../vendor/three.module.js';
import {build} from './model.js';
const rows=JSON.parse(readFileSync(new URL('catalog.json',import.meta.url),'utf8')),scene=JSON.parse(readFileSync(new URL('../../data/scene.json',import.meta.url),'utf8')),report=[];
function rule(ring){
 const edges=ring.map(([x,z],i)=>{let v=ring[(i+1)%ring.length],dx=v[0]-x,dz=v[1]-z;return{x,z,dx,dz,den:dx*dx+dz*dz}});
 return(x,z)=>{let inside=false,min=Infinity;for(let e of edges){if((e.z>z)!=(e.z+e.dz>z)&&x<e.dx*(z-e.z)/e.dz+e.x)inside=!inside;let t=Math.max(0,Math.min(1,((x-e.x)*e.dx+(z-e.z)*e.dz)/e.den));min=Math.min(min,(e.x+t*e.dx-x)**2+(e.z+t*e.dz-z)**2)}return inside?0:Math.sqrt(min)}
}
for(let row of rows){
 const h=scene.layout.find(x=>x.id===row.id),g=build(T,h),dist=rule(h.ring.map(v=>[v[0]-h.c[0],v[1]-h.c[1]]));let tri=0,invalid=0,out=0,crossed=0,worst=0,Y=0,materials=g.children.length;
 for(let m of g.children){const p=m.geometry.attributes.position.array;tri+=p.length/9;for(let i=0;i<p.length;i+=9){const cx=(p[i]+p[i+3]+p[i+6])/3,cz=(p[i+2]+p[i+5]+p[i+8])/3;if(dist(cx,cz)>.05)crossed++;for(let k=i;k<i+9;k+=3){if(!Number.isFinite(p[k]+p[k+1]+p[k+2]))invalid++;let n=dist(p[k],p[k+2]);if(n>.05)out++;worst=Math.max(n,worst);Y=Math.max(Y,p[k+1])}}m.geometry.dispose();m.material.dispose()}
 report.push({id:h.id,sourceGrade:row.grade,anchored:g.position.x===h.c[0]&&g.position.z===h.c[1],triangles:tri,materialBatches:materials,maxModelY:+Y.toFixed(3),nonFinite:invalid,outsideVertices5cm:out,outsideTriangleCentroids5cm:crossed,worstVertexDistance:+worst.toFixed(4)})
}
const result={source:'Windows local Three.js geometry readback (Node.js), no browser claim',all:report.length,drawCallsBeforeCulling:report.reduce((a,b)=>a+b.materialBatches,0),totalTri:report.reduce((a,b)=>a+b.triangles,0),passed:report.length===21&&report.every(v=>v.anchored&&!v.nonFinite&&!v.outsideVertices5cm&&!v.outsideTriangleCentroids5cm&&v.triangles>100),rows:report};
writeFileSync(new URL('qa-geometry.json',import.meta.url),JSON.stringify(result,null,2),'utf8');console.log(JSON.stringify({all:result.all,passed:result.passed,triangles:result.totalTri,batches:result.drawCallsBeforeCulling,fails:report.filter(v=>v.nonFinite||v.outsideVertices5cm||v.outsideTriangleCentroids5cm)}));if(!result.passed)process.exitCode=1;
