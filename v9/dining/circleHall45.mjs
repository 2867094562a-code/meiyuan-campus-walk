// C01. Match the ring-lit dining zone in student restaurant 015 and 021,
// not the radial serving island in another room. No source images are loaded.
// Existing window-side chairs and the door-to-aisle clearance are retained.
const cream='#f2eadb',graphite='#383939',warm='#ffba2d',ash='#22292b';
export function sharedDining45(k,api){
 const B=(...args)=>k?.box(...args),R=(...args)=>k?.rod(...args);
 const tag='hall-table-';
 // Each table, two benches and the tube legs form a single base assembly.
 for(const [row,z] of [-4.34,-1.455].entries())for(const [bay,x] of [-6.38,-1.54,2.54,6.94].entries()){
  const id=tag+row+'-'+bay,span=bay===3?2.42:2.64;
  api?.box(id,x,z,span,.751,0,.792);
  k?.rb(x,.744,z,span,.056,.75,.048,graphite);
  k?.rb(x,.781,z,span-.014,.022,.736,.044,'#f2dec2');
  B(x+span*.5-.143,.793,z-.232,.14,.002,.135,'#dc9138');
  for(const t of [-1,1]){
   const u=x+t*(span*.5-.39);
   R([u,.06,z],[u,.714,z],.049,cream,'metal',9);
   R([u,.065,z-.784],[u,.065,z+.784],.044,cream,'metal',8);
   R([u,.686,z-.302],[u,.686,z+.302],.034,cream,'metal',8);
   for(const side of [-1,1]){
    const w=z+side*.762;
    R([u,.069,w],[u,.407,w],.038,cream,'metal',8);
    R([u,.35,z],[u,.68,z+side*.263],.024,cream,'metal',7);
    R([u,.002,w],[u,.066,w],.051,ash,'metal',8)
   }
  }
  for(const t of [-1,1]){
   const Z=z+.762*t,s=id+'-'+t,plank=span-.055;
   B(x,.397,Z,plank-.13,.047,.081,cream,'metal');
   const flat=api?.box(s,x,Z,plank,.31,0,.466);
   for(const j of [-1,0,1]){
    const u=x+j*plank/3,w=plank/3-.032;
    k?.rb(u,.43,Z,w,.045,.31,.029,graphite);
    k?.rb(u,.459,Z,w,.013,.31,.029,(t===1)===(bay%2===1)?(row?warm:'#f7a63e'):cream);
    api?.seat(s+'-'+j,u,Z,.466,t===1?0:Math.PI,0,flat,
      [[u,Z+t*.676],[u-.223,Z+t*.662],[u+.223,Z+t*.662]],'桂园联排餐桌')
   }
  }
 }
 // Short fascia, bright paired pitched frames and a grey fluted banquette
 // back. The existing solid back wall remains a real boundary.
 const colors=['#43bf9c','#e78390','#f6bf44'];
 for(const [i,m]of [-5.86,-.12,5.62].entries()){
  const c=colors[i],l=m-2.71,r=m+2.71;
  B(m,1.565,-6.756,5.435,3.065,.042,'#445053');
  for(let j=0;j<6;j++){
   const u=l+.46+j*.9;
   B(u,1.56,-6.718,.88,2.976,.036,j%2?'#35484c':'#374245')
  }
  for(const u of [l,m,r])B(u,.917,-6.594,.102,1.832,.219,c);
  for(const u of [m-1.355,m+1.355]){
   for(const t of [-1,1])R([u+t*1.384,1.79,-6.59],[u,2.656,-6.59],.079,c,'metal',8);
   R([u,2.55,-6.488],[u,2.163,-6.488],.01,graphite,'metal',6);
   k?.cone(u,2.076,-6.488,.152,.059,.164,c,'metal',22);
   k?.cone(u,1.994,-6.488,.135,.136,.008,'#ffedc4','light',22)
  }
  B(m,.246,-6.615,5.398,.492,.303,'#d5cbc1');
  B(m,.674,-6.602,5.364,.414,.202,i===1?'#d2a69a':'#929d93');
  for(let j=0;j<76;j++)B(l+.082+.07*j,.675,-6.495,.011,.408,.016,i===1?'#af8479':'#737f78');
  api?.box('cove-'+i,m,-6.578,5.55,.425,0,3.28)
 }
 // The two tilted round columns follow the outside glazing. Model contact
 // in short vertical slices so the upper end does not block the feet.
 for(const [i,z] of [-3.04,2.33].entries()){
  const x=-8.543;
  R([x,0,z],[x-.309,3.293,z],.171,'#f8f6ee','matte',24);
  for(let j=0;j<6;j++)api?.box('angled-pier-'+i+'-'+j,x-.309*(j+.5)/6,z,.4,.353,.548*j,.548*(j+1))
 }
 if(!k)return;
 // Golden wall, rectangular column lids, vent slats, cassette units.
 B(9.023,1.575,-.015,.037,3.135,13.499,'#dda541');
 for(const [x,z] of [[-3.78,-1.57],[4.73,-1.62]]){
  B(x,2.949,z,.589,.681,.59,'#303232');
  for(const y of [2.598,3.183])B(x,y,z,.605,.041,.602,'#bf995d','metal');
  for(let t=0;t<11;t++)B(x,2.654+t*.044,z,.597,.013,.597,'#4a4844','metal');
  for(const s of [-1,1]){
   B(x+s*.281,1.877,z,.009,.608,.384,'#d8ddd3');
   B(x+s*.288,1.925,z,.007,.48,.35,s>0?'#4394a6':'#8da555')
  }
 }
 for(const x of [-6.12,-.46,4.71])for(const z of [-4.21,1.25]){
  B(x,3.153,z,.892,.243,.889,'#494b49','metal');
  B(x,3.026,z,.887,.051,.887,cream);
  B(x,2.987,z,.57,.027,.57,'#aeafa4');
  for(const t of [-1,1]){
   B(x+t*.369,2.998,z,.061,.017,.695,ash);
   B(x,2.998,z+t*.369,.696,.017,.061,ash)
  }
  for(let i=-6;i<=6;i++)B(x,2.969,z+i*.041,.541,.011,.015,'#777b75','metal')
 }
 for(const x of [-8,-3.85,0,4,8])for(const z of [-5.87,-.86,2.51,5.97]){
  k.cone(x,3.013,z,.135,.135,.094,graphite,'metal',20);
  k.cone(x,2.96,z,.128,.128,.016,'#fff3d8','light',20);
  R([x,3.04,z],[x,3.31,z],.015,ash,'metal',6)
 }
 for(const [x,z,r]of [[-7.66,-2.34,.67],[-2.21,-3.09,.827],[1.43,-.12,.986],[6.87,-3.17,.97],[7.21,4.55,.852]]){
  for(let i=0;i<3;i++){
   const u=x+Math.cos(i*2.094)*r*.68,v=z+Math.sin(i*2.094)*r*.68;
   R([u,3.304,v],[u,2.902,v],.01,ash,'metal',5)
  }
  k.cone(x,2.856,z,r,r,.108,'#f6efd7','matte',40);
  k.ring(x,2.797,z,r-.063,.046,.016,'#fff3d4','light',48)
 }
}
