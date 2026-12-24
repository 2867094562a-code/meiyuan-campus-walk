// Ordinary fictional room doors. Local coordinates; pivot +X points from hinge toward latch.
// Door mesh and the 2D swept slab share W/H/D. Inset rails do not stick beyond the slab.
export function makeDoorArt(T){
 const cube=new T.BoxGeometry(1,1,1),mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.68,metalness:.07});
 const glass=new T.MeshStandardMaterial({color:0x92b3bd,transparent:true,opacity:.47,roughness:.17,metalness:.14,depthWrite:false});
 const M=new T.Matrix4(),C=new T.Color();
 function make({w,h,t,style}){
  const root=new T.Group(),b=[],bottom=0,vision=style==='glazed',metal=vision?'#536772':'#687474',
        oak=style==='timber'?'#b58b67':'#829694',side=Math.min(.071,w*.11),head=.085,
        mid=style==='glazed'?.32:h*.57;
  function box(x,y,z,W,H,D,col){b.push([x,y,z,W,H,D,col])}
  if(vision){
   box(side/2,h/2,0,side,h,t,metal);box(w-side/2,h/2,0,side,h,t,metal);
   box(w/2,h-head/2,0,w-2*side,head,t,metal);
   box(w/2,mid/2,0,w-2*side,mid,t,'#71818a');
   const paneH=h-head-mid;
   const pane=new T.Mesh(cube,glass);pane.scale.set(w-2*side,paneH,.014);pane.position.set(w/2,mid+paneH/2,-.001);pane.name='Frost blue / 14 mm';root.add(pane);
   // Glazing beads are contained by the same hinge and collision envelope as the panel.
   for(const dir of [-1,1]){
    const bead=dir*t*.375;
    for(const x of [side+.008,w-side-.008])box(x,mid+paneH/2,bead,.016,paneH,.16*t,'#829498');
    for(const y of [mid+.008,h-head-.008])box(w/2,y,bead,w-2*side-.032,.016,.16*t,'#819398');
   }
   box(w/2,h*.46,0,w-2*side,.058,t,'#647a82');
  }else{
   box(w/2,h/2,0,w,h,t*.87,oak);
   // Flush skirting, stiles and panel relief on BOTH faces.
   for(let sign of [-1,1]){
    const z=sign*t*.46,d=t*.08;
    box(w/2,.085,z,w-.016,.151,d,style==='timber'?'#8e6b51':'#6e7d79');
    box(w*.109,h*.57,z,.013,h*.78,d,'#71817c');
    box(w*.80,h*.57,z,.010,h*.78,d,'#71817c');
    box(w*.46,h*.806,z,w*.61,.014,d,'#697c77');
   }
  }
  // Recessed push plate, not a projecting handle; never imposes an invisible extra obstacle.
  for(const sign of [-1,1])box(w*.84,Math.min(1.01,h*.49),sign*t*.47,Math.min(.092,w*.13),.218,t*.06,'#ced3c9');
  const m=new T.InstancedMesh(cube,mat,b.length);m.name='V9 / leaf frame and flush panels';
  for(let i=0;i<b.length;i++){let [x,y,z,W,H,D,c]=b[i];M.makeScale(W,H,D).setPosition(x,y+bottom,z);m.setMatrixAt(i,M);m.setColorAt(i,C.set(c))}
  m.computeBoundingBox();m.computeBoundingSphere();m.receiveShadow=true;root.add(m);return root;
 }
 return {make,release(node){node.traverse(o=>{if(o.isInstancedMesh)o.dispose()});node.removeFromParent()},dispose(){cube.dispose();mat.dispose();glass.dispose()}};
}
