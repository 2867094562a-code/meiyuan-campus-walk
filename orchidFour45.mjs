// 兰苑 4 号. 学生社区_008, DJI_0278 29.446 / 32.533 s, DJI_0119 7.007 /
// 15.015 s. The two differently oriented short returns are exterior only.
// Dimensions are fitted to the existing six game levels and bilinear envelope.
import {sections26} from './sections26.mjs';
export function orchidFour45(T,h,g,P){
 if(h.id!=='N03')return;
 const {slab,root,finish}=sections26(T,h),shade=0xb7b8ae,ivory=0xf6f4ee,stone=0xd9dad2,
       metal=0x353e45,steel=0x6e797b,bronze=0x4a5355,grey=0xa4a59f;
 const plan=(u,v)=>{const [x,,z]=P(u,0,v);return [x+h.c[0],z+h.c[1]]};
 const box=(tag,a,b,l,r,y,t,c,cap=c)=>slab(tag,'body',[plan(a,l),plan(b,l),plan(b,r),plan(a,r)],y,t,c,cap);
 const height=19.5,step=3.25,roof=height+2.273;
 // Place the top return behind the existing gold 4. The number panel is
 // orthogonal to the southern edge, unlike the slightly splayed west wall.
 const A=h.ring[3],B=h.ring[2],L=Math.hypot(B[0]-A[0],B[1]-A[1]);
 const dx=(B[0]-A[0])/L,dz=(B[1]-A[1])/L;
 const front=(u,d)=>[A[0]+u*dx+d*dz,A[1]+u*dz-d*dx];
 const end=(l,r,y,t,c)=>slab('crown','body',[front(1.11,l),front(4.23,l),front(4.23,r),front(1.11,r)],y,t,c);
 end(.221,1.84,height+.103,roof-.083,ivory);
 end(.195,1.875,roof-.083,roof+.025,stone);
 box('crown',.0178,.0651,.112,.862,height-.054,roof-.153,ivory,grey);
 box('coping',.0026,.0653,.106,.887,roof-.153,roof,ivory,stone);
 box('coping',.0032,.0053,.111,.88,roof,roof+.125,grey);
 box('ridge',.0035,.0044,.12,.875,roof+.251,roof+.286,steel);
 for(let i=0;i<=7;i++){
  const v=.121+i*.1068;
  box('ridge',.0037,.0041,v,v+.0027,roof+.123,roof+.255,steel)
 }
 // White structural returns meet the original windowed volume u=.028.
 // Reveal the old narrow west lights; never move their geometry or V9 index.
 for(const [l,r] of [[.119,.287],[.688,.853]]){
  box('flank',.0225,.02797,l,r,.16,height-.027,ivory);
  for(let i=1;i<=5;i++){
   const y=i*step;
   box('joint',.02207,.02253,l,r,y-.016,y+.016,shade)
  }
 }
 box('flank',.0181,.0225,.853,.88,.16,height-.027,ivory);
 box('west-jamb',.0195,.02788,.267,.289,.24,height-.03,ivory);
 box('west-jamb',.0195,.02788,.682,.691,.24,height-.03,ivory);
 // The eastmost portion of the north facade has its own stack of short,
 // nearly full-width pale openings, set forward of the brick end screen.
 const near=.00191,far=.0756;
 for(const [a,b]of [[.8743,.8802],[.9705,.9764]])box('north-jamb',a,b,near,.0834,3.124,height+.22,ivory);
 box('north-coping',.8743,.9764,near,.084,height+.22,height+.425,ivory);
 const trace=(a,b,y)=>{
  const x=b[0]-a[0],z=b[1]-a[1],length=Math.hypot(x,z),n=Math.max(1,Math.round(length/.175));
  const p=(j,w)=>[a[0]+j*x-w*z/length,a[1]+j*z+w*x/length];
  const bar=(tag,l,r,d,b,t,c)=>slab(tag,'body',[p(l,-d),p(r,-d),p(r,d),p(l,d)],y+b,y+t,c);
  bar('top',0,1,.029,.934,.988,metal);
  bar('bottom',0,1,.02,.093,.131,bronze);
  for(let j=0;j<=n;j++){
   const heavy=j%6===0||j===n,w=heavy?.0215:.012;
   bar('spindle',j/n-w/length,j/n+w/length,w,heavy?0:.131,.935,heavy?metal:bronze)
  }
 };
 for(let i=1;i<=5;i++){
  const y=i*step;
  // South- and north-facing caps turn back towards the white gable. The
  // west and north balconies do not enter the ground-level path or doorway.
  box('west-deck',.0027,.0285,.28,.687,y-.083,y+.163,ivory,shade);
  box('west-nosing',.0021,.00281,.28,.687,y-.109,y+.162,ivory);
  for(const v of [.294,.662])box('soffit',.00344,.02431,v,v+.018,y-.226,y-.083,stone);
  const l=.291,r=.676;
  trace(plan(.00364,l),plan(.00364,r),y+.163);
  for(const v of [l,r])trace(plan(.00364,v),plan(.02684,v),y+.163);
  // Thin iron jambs and a transom leave all original glazing visible.
  for(const v of [.33,.55]){
   for(const d of [v-.006,v+.081])box('frame',.0261,.02785,d,d+.006,y+.88,y+2.491,metal);
   for(const t of [.86,2.048,2.439])box('frame',.02621,.0278,v,v+.081,y+t,y+t+.054,steel)
  }
  box('north-deck',.8802,.9705,near,far,y-.114,y+.145,ivory,shade);
  box('north-edge',.8802,.9705,near-.00032,near,y-.129,y+.134,stone);
  trace(plan(.8811,.0114),plan(.9698,.0114),y+.145);
  for(const u of [.8811,.9698])trace(plan(u,.0114),plan(u,.0691),y+.145)
 }
 // Close the two exposed top heads. The stepped south balcony frames are
 // kept as authored in lanJu45, as are the separate operable entrance and
 // the five connected indoor flights.
 box('west-head',.00272,.0282,.28,.687,height-.125,height+.109,ivory,stone);
 box('north-head',.8802,.9705,near,.084,height-.094,height+.219,ivory);
 finish();
 const mesh=root.children[0];
 mesh.name='N03 / 内街白端与东北角短廊';
 mesh.userData={artReturn:true,closedVolume25:true,orchidFour45:true,west:5,north:5};
 mesh.castShadow=false;mesh.receiveShadow=true;
 g.add(mesh)
}
