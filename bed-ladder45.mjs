// Dorm study _002 and _003: five flat steps on a light rectangular frame.
// Dimensions follow the host bed and are estimates. The opening remains clear.
export const bedRungs45=5;
export function bedLadder45(K,{axis,face,deck,width=.384,reach=.088}){
 const steel='#d4ddd9',edge='#eef0e8',side='#a0afad';
 const span=width/2,base=face+reach,radius=.063,top=deck-radius;
 // Sweep one bevelled rectangular section up to the deck, then through a
 // quarter bend into the frame. No disjoint cylinder ends at the bend.
 for(const s of [-1,1]){
  const x=axis+s*span,half=.018;
  const ring=(y,z,a)=>[
   [-half,-.013],[-.014,-.017],[.014,-.017],[half,-.013],
   [half,.013],[.014,.017],[-.014,.017],[-half,.013]
  ].map(([u,v])=>[x+u,y+v*Math.sin(a),z+v*Math.cos(a)]);
  let prev=ring(.008,base,0);
  const cap=(r,flip)=>{for(let i=2;i<r.length;i++)K.tri(r[0],r[flip?i:i-1],r[flip?i-1:i],side,'metal')};
  function join(next){
   for(let j=0;j<prev.length;j++){
    const k=(j+1)%prev.length;
    K.q(prev[j],next[j],next[k],prev[k],j===5?edge:j===0||j===1?side:steel,'metal')
   }
   prev=next
  }
  cap(prev,false);
  // Mild lean, easing into the vertical tangent immediately under the return.
  const crown=face+radius+.009;
  join(ring(top-.17,crown,0));
  join(ring(top,crown,0));
  for(let i=1;i<=7;i++){
   const a=i*Math.PI/14;
   join(ring(top+radius*Math.sin(a),crown-radius*(1-Math.cos(a)),a))
  }
  join(ring(top+radius,face-.006,Math.PI/2));cap(prev,true);
  K.box(x,.008,base,.038,.016,.037,'#8f9e9b','metal')
 }
 for(let j=0;j<bedRungs45;j++){
  const y=.183+j*(top-.317)/(bedRungs45-1);
  const v=base+(.072-reach)*Math.min(1,(y-.008)/(top-.178));
  K.rb(axis,y,v,width-.035,.024,.07,.006,steel,'metal');
  K.box(axis,y-.003,v+.035,width-.043,.014,.003,edge,'metal');
  for(const s of [-1,1])K.box(axis+s*(span-.03),y-.018,v,.026,.012,.044,side,'metal')
 }
}
