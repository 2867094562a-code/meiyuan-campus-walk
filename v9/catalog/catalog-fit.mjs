// Pure camera helper. Caller owns camera, scene, controls and the only renderer. No canvas is created.
export function frameGameAsset(T,cam,group,foc,dir){const box=new T.Box3().setFromObject(group);if(box.isEmpty())throw Error('无可见模型');const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),D=dir.normalize();let b=box;
 if(foc){center.fromArray(foc.center);const fs=new T.Vector3(Math.max(1.2,foc.width*1.7),Math.max(1.4,foc.height*1.8),Math.max(1.1,foc.depth*1.9));b=new T.Box3().setFromCenterAndSize(center,fs)}
 const Rv=new T.Vector3(0,1,0).cross(D).normalize(),Uv=D.clone().cross(Rv).normalize(),tan=Math.tan(cam.fov*Math.PI/360);let dist=0;
 const q=new T.Vector3(),I=new T.Matrix4(),M=new T.Matrix4(),v=new T.Vector3();function track(v){q.copy(v).sub(center);const off=q.dot(D);dist=Math.max(dist,off+Math.abs(q.dot(Uv))/tan/.90,off+Math.abs(q.dot(Rv))/(tan*cam.aspect)/.90)}
 if(foc){for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])track(v.set(x,y,z))}else{group.updateMatrixWorld(true);group.traverseVisible(m=>{if(!m.isMesh||!m.geometry?.attributes?.position)return;const a=m.geometry.attributes.position,n=m.isInstancedMesh?m.count:1;for(let j=0;j<n;j++){if(m.isInstancedMesh){m.getMatrixAt(j,I);M.multiplyMatrices(m.matrixWorld,I)}else M.copy(m.matrixWorld);for(let i=0;i<a.count;i++)track(v.fromBufferAttribute(a,i).applyMatrix4(M))}})}
 cam.position.copy(center).addScaledVector(D,Math.max(dist,.9));cam.near=Math.max(.025,dist/750);cam.far=Math.max(1100,dist*8+size.length());cam.updateProjectionMatrix();cam.lookAt(center);cam.updateMatrixWorld();return size.toArray().map(v=>+v.toFixed(2))}

export const exteriorDirection=(T,id)=>{if(/^D/.test(id)||/^N/.test(id))return new T.Vector3(.80,.62,1.50);if(id==='W02')return new T.Vector3(1.12,.44,.46);if(id==='L01')return new T.Vector3(-.70,.40,1.15);if(id==='L02')return new T.Vector3(-1.05,.34,.43);if(id==='W01')return new T.Vector3(.82,.38,-1.08);return new T.Vector3(.96,.65,1.35)};

export function releaseGameAsset(group,disposeGroup){group?.userData?.catalogRelease?.();disposeGroup(group)}
