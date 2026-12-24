// The catalog only isolates already-rendered objects and original triangles. Don't construct a lookalike prop.
export function grabObject(T,node,newName){
 if(!node?.isObject3D)throw Error('没有匹配的已绘制对象');node.updateWorldMatrix(true,true);const g=new T.Group();g.name=newName;const copy=node.clone(true);copy.position.set(0,0,0);g.add(copy);return g
}
export function grabInstances(T,m,ids){
 if(!m?.isInstancedMesh||!ids.length)throw Error('没有匹配的真实实例');m.updateWorldMatrix(true,true);
 const g=new T.Group(),M=new T.Matrix4(),C=new T.Color();
 for(const i of ids){if(i<0||i>=m.count||!Number.isInteger(i))throw Error('实例号不在源批次中');m.getMatrixAt(i,M);const material=m.material.clone();if(m.instanceColor){m.getColorAt(i,C);material.color.multiply(C)}const item=new T.Mesh(m.geometry.clone(),material);item.applyMatrix4(new T.Matrix4().multiplyMatrices(m.matrixWorld,M));g.add(item)}return g;
}
function diagnose(...s){throw Error(s.filter(Boolean).join(' · '))}
export async function artFromSource({T,replay,outer,hint,readSiteJSON,disposeGroup,cropTriangles}){
 const k=hint.kind;
 if(hint.type==='public-shell'){const {publicEnvelope,drawEnvelope}=await import('../../v8/kit/public-shell.mjs'),{meshKit}=await import('../../v8/kit/geometry.mjs');const f=replay.floor(hint.id,hint.index),shell=publicEnvelope(f.kind,f.id),b=shell.boxes.find(x=>x.role===hint.part);disposeGroup(f.group);if(!b)return diagnose('公共墙体无指名构件',hint.part);const g=new T.Group(),K=meshKit(T,g);drawEnvelope(T,K,g,{...shell,boxes:[b]});K.finish();return {group:g,scope:'由公共样板原始墙体绘制函数单独绘制：'+hint.part}}
 if(hint.type==='exercise'){const m=await import('../outdoor-exercise/court.mjs');if(hint.key)return {group:m.buildExercisePrototype(T,hint.key),scope:'露天公共运动区同一器械或铺面原型，非现场数量'};const sc=new T.Scene(),art=m.createExerciseCourt({T,S:replay.data,scene:sc});return {group:art.group,scope:'V9露天健身硬地、站立式器械，无室内；位置仅作游戏美术构图'}}
 if(hint.type==='stand-scene'){const {createGameStand}=await import('../occupancy/stand.mjs'),h=replay.hs.get('W02'),sc=new T.Scene(),ext=await outer.build(h);sc.add(ext);const real=createGameStand(T,h,{scene:sc,model:ext}),g=new T.Group();for(const node of [...sc.children]){sc.remove(node);g.add(node);node.position.x-=h.c[0];node.position.z-=h.c[1]}g.userData.catalogRelease=()=>real.dispose();return {group:g,scope:'V9真实看台外观、已替换的座板与踏步；艺术场景，不是实际座位分布图'}}
 if(hint.type==='stand-seat'){const {createGameStand}=await import('../occupancy/stand.mjs'),h=replay.hs.get('W02'),sc=new T.Scene(),ext=await outer.build(h),s=createGameStand(T,h,{scene:sc,model:ext}),m=s.seatMesh||sc.getObjectByName('V9/独立看台座椅'),blue=String(hint.color).includes('蓝');const ix=s.items.findIndex(x=>(x.index[0]>=6)===blue);const range=m?.userData?.seatRanges?.[ix],total=m?.geometry?.attributes?.position?.count,per=m?.userData?.seatVertexCount;if(!m?.geometry||ix<0||!range||range.id!==s.items[ix].id||!Number.isInteger(range.start)||range.count!==66||range.start<0||range.start+range.count>total||total!==per*s.items.length)return diagnose('厚座板原网格与逐席实绘范围未吻合');const g=new T.BufferGeometry();for(const [k,a]of Object.entries(m.geometry.attributes)){g.setAttribute(k,new T.BufferAttribute(a.array.slice(range.start*a.itemSize,(range.start+range.count)*a.itemSize),a.itemSize,a.normalized))}const obj=new T.Mesh(g,m.material.clone()),set=new T.Group();set.add(obj);s.dispose();disposeGroup(ext);return {group:set,scope:'从看台原游戏网格抽取同一把厚坐板的上面、底面、倒角、侧边与靠背，共66个顶点，不以占用点作图'}}
 if(['trees','distant-trees','leaf-cards','relief'].includes(k)){
  const {applyCampusLandscape}=await import('../../modules/landscape/index.js'),data=await readSiteJSON('modules/landscape/landscape.json'),sc=new T.Scene(),cam=new T.PerspectiveCamera(),[x,z,h]=data.trees[0];cam.position.set(x,h*.4,z);
  const rig=await applyCampusLandscape({THREE:T,scene:sc,camera:cam,data:replay.data,quality:'desktop'}),root=sc.children.find(c=>c.name.startsWith('V5 /'));if(!root)throw Error('校园原绿化批次未生成');const group=new T.Group(),by=n=>root.getObjectByName(n);
  if(k==='trees')group.add(grabInstances(T,by('Tree trunks & branches'),[0]),grabInstances(T,by('Campus evergreen crowns'),[0]));
  if(k==='distant-trees')group.add(grabInstances(T,by('Outer woodland crowns / illustrative'),[0]));
  if(k==='leaf-cards'){const m=by('Real authored twig texture / near LOD');if(!m.count)return diagnose('原厂枝叶LOD尚未投放');group.add(grabInstances(T,m,[0]));}
  if(k==='relief'){const hill=by('Far northern wooded landform / non-surveyed elevation');if(!hill)return diagnose('原地形无绘制网格');group.add(new T.Mesh(hill.geometry.clone(),hill.material.clone()))}
  // The sole twig texture remains live through the draw; the source rig does not render in the gallery scene.
  if(k==='relief')rig.dispose();else group.userData.catalogRelease=()=>rig.dispose();
  return {group,scope:'从原游戏景观批次提取实际几何及实例颜色；原型或局部，不提供校园路线'}
 }
 const pal={vehicle_road:0x71817c,sidewalk:0xcac4ae,pedestrian_plaza:0xe3d4b4,planting_reserve:0x94aa89,entrepreneur_zone:0xcda777,track:0xaf806f,courts:0x8ca49b};
 if(k in pal){const ground=await readSiteJSON('data/render-ground.json'),features=replay.data.land.filter(f=>f.kind===k),alts=features.flatMap(f=>(ground[f.id]||[]).map(part=>({f,part}))).filter(r=>r.part?.o?.length>2);if(!alts.length)return diagnose('原游戏可绘地块未找到',k);
  // Use one original piece, never merge public streets into a map.
  const opt=alts.sort((a,b)=>b.part.o.length-a.part.o.length)[0],p=opt.part,vv=pts=>pts.map(([x,z])=>new T.Vector2(x,-z)),o=vv(p.o),holes=(p.h||[]).map(vv),poly=[...o,...holes.flat()],idx=T.ShapeUtils.triangulateShape(o,holes),P=[],C=[],col=new T.Color(pal[k]);for(const ij of idx)for(const i of ij){P.push(poly[i].x,-.002,-poly[i].y);C.push(col.r,col.g,col.b)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('color',new T.Float32BufferAttribute(C,3));ge.computeVertexNormals();const g=new T.Group();g.add(new T.Mesh(ge,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));return {group:g,scope:'依原渲染器的三角网、颜色与单块绘制资料提取铺面；非全校图或现场测量'}
 }
 if(['lake','pool','swimming_pool','sky','daynight','rain'].includes(k)){const src=replay.data.land.filter(f=>['lake','pool','swimming_pool'].includes(f.kind)).find(f=>k==='pool'?f.kind!=='lake':f.kind==='lake');if(!src?.parts?.length)throw Error('没有对应水面可供环境取景');return {environment:{kind:k,field:{...src,parts:[src.parts[0]]}},scope:'同源天空、水面与天气特效的实际游戏着色器；代表性艺术取景，不描绘真实路线'}}
 return diagnose('当前未绑定实际室外生成器',hint.type,k)
}