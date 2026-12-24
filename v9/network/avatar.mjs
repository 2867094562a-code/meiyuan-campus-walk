// Apply to the existing in-memory low-poly companion. No GLB, geometry or time-of-day replication.
export function applyFurnitureRig(T,a,shared,k=1){
 const kind=shared?.pose??'stand',sitting=kind==='sit',lying=kind==='lie',on=sitting||lying;
 if(!a._v9){a._v9={shins:null,used:false};}
 const q=a._v9;if(!on&&!q.used)return false;
 if(on&&!q.shins){
  q.shins=[-.13,.13].map(x=>{const m=new T.Mesh(new T.BoxGeometry(.155,.38,.17),a.accent);m.userData.noCollision=true;m.position.set(x,.5,-.47);a.body.add(m);a.parts.push(m);return m});
 }
 q.used=on;
 if(q.shins)for(const sh of q.shins)sh.visible=sitting;
 if(!on){a.body.position.set(0,0,0);a.body.rotation.set(0,0,0);a.legs.forEach((m,i)=>m.position.set(i?.13:-.13,.37,0));a.arms.forEach((m,i)=>m.position.set(i?.31:-.31,.99,0));return false}
 a.body.scale.set(1,1,1);a.body.rotation.set(lying?-Math.PI/2:0,lying?Math.PI:0,0);
 a.body.position.set(0,lying?.17:-.70,lying?.82:0);
 for(let i=0;i<2;i++){const side=i?1:-1;a.legs[i].position.set(side*.13,sitting?.72:.37,sitting?-.226:0);a.legs[i].rotation.x=sitting?Math.PI/2:0;a.arms[i].position.set(side*.31,sitting?.97:.99,sitting?-.08:0);a.arms[i].rotation.x=sitting?.36:0}
 a.sprite.position.y=lying?.60:1.17;
 const anchor=shared.anchor;if(anchor){a.group.position.set(anchor[0],anchor[1],anchor[2]);a.group.rotation.y=anchor[3]}
 return true
}
