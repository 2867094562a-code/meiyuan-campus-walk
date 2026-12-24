// RC2: floor-edge finishes for the playable, non-surveyed Liyuan dining hall.
// The imported levelPlan is authoritative for floors and their upper slab polygons. Never infer floors from mullions.
import {levelPlan} from '../../v8/groups/facade-levels.mjs';
export const LIYUAN_EDGE_ASSET={key:'v9.dining.liyuan.slab-edge',title:'荔园餐厅 · 上层楼板端带',category:'公共建筑构件',geometryVariant:'三道内收楼板端面，带底部阴影线',materialVariant:'冷灰水泥 / 深灰收口'};
export function buildLiyuanSlabEdges(T,h){
 if(h.id!=='N13')throw TypeError('Liyuan game asset needs N13');const plan=levelPlan(h),root=new T.Group(),pos=[],col=[],spans=[];
 root.name='N13-RC2-荔园楼板端带';root.userData.catalogAsset={...LIYUAN_EDGE_ASSET};root.userData.scope='用户确认荔园四层；游戏层高与水平端带位置估计，不是楼板实测。';
 const stone=new T.Color('#9b9f98'),shadow=new T.Color('#626a65');
 function band(a,b,n,y,h,offset,t,color){const X=(p,d,yy)=>[p[0]-hC[0]+n[0]*d,yy,p[1]-hC[1]+n[1]*d],q=[X(a,offset,y),X(b,offset,y),X(b,offset,y+h),X(a,offset,y+h)],lo=[X(a,offset+t,y),X(b,offset+t,y)];for(const s of [[q[0],q[1],q[2]],[q[0],q[2],q[3]],[lo[0],lo[1],q[1]],[lo[0],q[1],q[0]]])for(const v of s){pos.push(...v);col.push(color.r,color.g,color.b)}}
 const hC=h.c;for(let i=1;i<plan.levels.length;i++){const Y=plan.levels[i];for(const comp of plan.partsFor(i)){const ring=comp.o,cen=ring.reduce((a,v)=>[a[0]+v[0]/ring.length,a[1]+v[1]/ring.length],[0,0]);let segs=0;for(let j=0;j<ring.length;j++){const a=ring[j],b=ring[(j+1)%ring.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1)continue;const vx=(b[0]-a[0])/L,vz=(b[1]-a[1])/L,n=[-vz,vx];if((cen[0]-a[0])*n[0]+(cen[1]-a[1])*n[1]<0){n[0]*=-1;n[1]*=-1}
  const aa=[a[0]+.039*vx,a[1]+.039*vz],bb=[b[0]-.039*vx,b[1]-.039*vz];band(aa,bb,n,Y-.205,.153,-.035,.085,stone);band(aa,bb,n,Y-.232,.024,-.034,.083,shadow);segs++}spans.push({floor:i+1,gameY:Y,segments:segs})}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();geo.computeBoundingSphere();const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide}));mesh.name='N13:Rim-3Fascias:opaque';root.add(mesh);root.userData.edgeBands=spans;return root
}