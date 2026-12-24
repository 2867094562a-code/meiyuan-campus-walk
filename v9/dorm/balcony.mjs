// Three explicitly unlocated public game art studies. Gender labels name menu options only.
// No real apartment or building lookup; no service layout or plumbing routes.
import {meshKit} from '../../v8/kit/geometry.mjs';
const common='用户说明三类阳台不同；照片未证实男、女、教师与具体结构的一一对应，尺寸与组合是临时游戏美术。';
export const BALCONY_STUDIES=Object.freeze({
 'student-a':{key:'dorm.balcony.student-a',title:'男生宿舍阳台类型示意（方案 A）',category:'虚构阳台类型展项',geometryVariant:'半高侧墙、竖杆栏杆、双侧采光、四弯龙头长浅槽',materialVariant:'灰绿防滑细砖 / 不锈色金属',source:'学生宿舍_001.png、_007.jpg：可见亮色门窗及栏杆；学生宿舍_005.jpg：公共洗涤槽类型。仅参考可见造型，槽深压缩以保持游戏净宽。',status:common,role:'student',depth:1.60,doorX:-.12,doorW:1.04,sills:[.87,.87]},
 'student-b':{key:'dorm.balcony.student-b',title:'女生宿舍阳台类型示意（方案 B）',category:'虚构阳台类型展项',geometryVariant:'非对称高低窗与窄副窗、短翼墙、半实栏板、晾衣横杆',materialVariant:'中灰方砖 / 米灰抹灰 / 深灰金属',source:'学生宿舍_001.png、_007.jpg：学生住宿自然采光空间类型。翼墙、细分窗、晾衣横杆为方案 B 设计。',status:common,role:'student',depth:1.57,doorX:.19,doorW:1.12,sills:[1.11,.66]},
 'teacher':{key:'dorm.balcony.teacher',title:'教师公寓阳台类型示意',category:'虚构阳台类型展项',geometryVariant:'宽门低窗、深窗侧口、矮实体栏板与金属顶栏、窄置物搁台',materialVariant:'浅灰长砖 / 暖白栏板 / 深色栏帽',source:'未取得能单独确证教师公寓阳台的实拍；该款是独立概念方案，不以普通宿舍照片指认。',status:common,role:'teacher',depth:1.52,doorX:0,doorW:1.22,sills:[.47,.47]}
});
export function buildBalconyDeck(T,type,{width:W=6,back:bk=0,depth:D=1.50,height:H=3.10,wall:th=.18,washAccess=false}={}){
 const profile=BALCONY_STUDIES[type];if(!profile)throw RangeError('unknown unlocated balcony exhibit '+type);
 const g=new T.Group(),K=meshKit(T,g),cols=[],supports=[],X=W/2,B=bk+D,Z=(bk+B)/2,R=bk+.111,L=W-2*th;
 g.name=profile.title;g.userData.catalogAsset={key:profile.key,title:profile.title,category:profile.category,geometryVariant:profile.geometryVariant,materialVariant:profile.materialVariant};
 const solid=(id,x,y,z,w,h,d,color,mat='matte',coll=true)=>{K.box(x,y,z,w,h,d,color,mat);if(coll)cols.push({id:'bal-'+id,shape:'box',x,z,w,d,y0:y-h/2,y1:y+h/2});};
 const bound=(id,x,z,w,d,y0,y1)=>cols.push({id:'bal-'+id,shape:'box',x,z,w,d,y0,y1});
 const tile=type==='student-a'?'#c3b698':type==='student-b'?'#b2b7ac':'#c8c5b9';
 solid('deck',0,-.055,Z,W,.11,D,tile,'matte',false);supports.push({id:'balcony-deck',shape:'box',x:0,z:Z,w:W,d:D,y:0,baseY:0});
 const tx=type==='teacher'?.60:type==='student-a'?.29:.42,tz=type==='teacher'?.25:type==='student-a'?.29:.42;
 for(let x=-X+tx;x<X-.05;x+=tx)solid('seam-x',x,.001,Z,.006,.002,D-.035,'#979b92','matte',false);
 for(let z=bk+tz;z<B-.025;z+=tz)solid('seam-z',0,.001,z,W-.07,.002,.006,'#979b92','matte',false);
 // A flush metal transition strip: it is rendered, but is not a trip ledge or a paper floor.
 solid('threshold',profile.doorX,.004,B,profile.doorW+.04,.008,.118,'#a6aca2','metal',false);
 for(let sign of [-1,1]){
  const x=sign*(X-th/2),hh=type==='student-a'?1.09:type==='teacher'?1.13:1.14;
  if(sign===1&&washAccess){for(let [j,z]of [[0,bk+.050],[1,B-.050]])solid('passage-jamb-'+j,x,hh/2,z,th,hh,.100,'#c4c9bc')}else solid('side-'+sign,x,hh/2,Z,th,hh,D,'#c4c9bc');
  if(type==='student-b'&&sign===-1){const d=Math.min(.78,D*.56);solid('side-wing',x,(H+hh)/2,B-d/2,th,H-hh,d,'#d4d8c9')}
  if(type==='teacher'){const d=Math.min(.50,D*.39);solid('deep-reveal-'+sign,x,(H+hh)/2,B-d/2,th,H-hh,d,'#d5d5c8')}
 }
 if(type==='student-a'){
  solid('rail-plinth',0,.13,R,L,.26,.162,'#9da69b');solid('rail-upper',0,1.10,R,L,.060,.070,'#464c50','metal');solid('rail-lower',0,.32,R,L,.044,.055,'#495257','metal');
  const n=Math.ceil(L/.137);for(let i=0;i<=n;i++)solid('picket',-L/2+.015+i*(L-.03)/n,.704,R,.024,.76,.043,'#444c51','metal',false);
  bound('front-guard',0,R,L,.075,.23,1.13);
  // Anonymous visual study after the four-tap example in photo 005. Keep the transfer to the washroom clear.
  const x=-.19,z=bk+.252,w=Math.min(L-.74,2.72),d=.207;
  solid('basin-bowl',x,.719,z,w,.035,d,'#9aa7ae','metal');
  for(const a of [-1,1]){
   solid('basin-rim-x'+a,x+a*(w-.023)/2,.808,z,.023,.145,d,'#c1cdd0','metal');
   solid('basin-rim-z'+a,x,.808,z+a*(d-.020)/2,w-.046,.145,.02,'#c5cdd0','metal');
   for(let t of [-1,0,1])solid('basin-leg'+a+t,x+t*(w-.114)/2,.351,z+a*.066,.043,.702,.034,'#838e94','metal',false)
  }
  for(let i=0;i<4;i++){
   const cx=x+((i+.5)/4-.5)*w,pipe=(a,b,h=.0125)=>K.rod(a,b,h,'#c9d4da','metal',9);
   let last=[cx,1.108,z-.089];pipe([cx,.857,z-.089],last);
   for(let j=1;j<=8;j++){
    const a=Math.PI*j/8,k=[cx,1.108+.073*Math.sin(a),z-.016-.073*Math.cos(a)];
    pipe(last,k);last=k
   }
   pipe(last,[cx,1.054,z+.057],.015);
   pipe([cx,.946,z-.088],[cx+.049,.946,z-.088],.019);
   pipe([cx+.049,.946,z-.11],[cx+.049,.946,z-.048],.008);
   K.cone(cx,.737,z+.018,.024,.024,.003,'#455259','metal',10)
  }
  K.box(x,.0033,z+.192,w,.0021,.071,'#697479','metal');
  for(let i=0;i<51;i++)K.box(x+((i+.5)/51-.5)*w,.005,z+.192,.013,.002,.068,'#bfc6c7','metal');
  bound('basin-stand',x,z,w,d,0,1.194);
 }else if(type==='student-b'){
  solid('front-panel',0,.33,R,L,.66,.18,'#ccd1c3');
  solid('front-cap',0,.675,R,L,.045,.196,'#a8ad9f');solid('rail-upper',0,1.118,R,L,.058,.076,'#60716a','metal');
  const n=Math.ceil(L/.15);for(let i=0;i<=n;i++)solid('upper-picket',-L/2+.015+i*(L-.03)/n,.885,R,.021,.383,.043,'#748379','metal',false);
  bound('front-guard',0,R,L,.082,.655,1.147);
  const x=X-th-.52,z=Z+.05,half=.43,hh=Math.min(H-.30,2.32);for(const a of [-1,1]){
   solid('rack-bracket'+a,x+a*half,hh-.01,z+.23,.038,.068,.49,'#74857b','metal');
   K.rod([x+a*half,hh-.03,z+.45],[x+a*half,hh-.22,z+.45],.017,'#758b80','metal',7)}
  for(let zz of [z+.03,z+.20])K.rod([x-half,hh,zz],[x+half,hh,zz],.017,'#81968b','metal',8);
  bound('rack',x,z+.20,half*2+.05,.52,hh-.23,hh+.025);
 }else{
  solid('front-wall',0,.4275,R,L,.855,.185,'#d8d6c9');solid('capstone',0,.873,R,L,.044,.207,'#acae9f');solid('metal-cap',0,1.13,R,L,.054,.076,'#65746a','metal');
  const n=Math.max(4,Math.round(L/.65));for(let i=0;i<=n;i++)solid('stand-off',-L/2+.025+i*(L-.05)/n,1.00,R,.036,.230,.045,'#6d786d','metal',false);
  bound('front-guard',0,R,L,.08,.85,1.157);
  const x=X-th-.21,ww=.40,dd=Math.min(.70,D-.42);solid('shelf',x,.843,Z,ww,.06,dd,'#aab1a2');
  for(let a of [-1,1])solid('shelf-brace'+a,X-th-.105,.722,Z+a*dd*.31,.19,.20,.035,'#889486','metal');
 }
 K.finish();g.userData.balconyStudy={type,title:profile.title,source:profile.source,status:profile.status};
 return {group:g,colliders:cols,supports,profile,rearZ:R,threshold:{height:.008,clearWidth:profile.doorW,flush:true}};
}
