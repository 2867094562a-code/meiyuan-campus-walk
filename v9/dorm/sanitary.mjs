// Public game fixture studies only. The wing is joined to a synthetic exhibit, never a real floor layout.
import {meshKit} from '../../v8/kit/geometry.mjs';
const SRC='学生宿舍_004.jpg：手持花洒、混水阀及挂钩；_005.jpg：外部金属洗涤槽；_006.jpg：独立厕间内蹲便器、独立淋浴间。';
export const SANITARY_ASSETS=Object.freeze(Object.fromEntries([
 ['sanitary-mirror','dorm.sanitary.mirror','干区壁镜','卫生设备','矩形反光板与薄框','浅灰银镜 / 哑光框'],
 ['sanitary-wall','dorm.sanitary.wall','淋浴与厕间之间的实体隔墙','室内构件','整高双面贴砖分隔','灰白瓷砖 / 米灰填缝'],
 ['sanitary-flush','dorm.sanitary.flush','蹲厕冲水面板','卫生设备','嵌墙面板与双按片','亚光银灰'],
 ['sanitary-light','dorm.sanitary.lamp','卫浴顶装条灯','照明','紧贴天花的条形灯罩','暖白面罩 / 灰白边框'],
 ['sanitary-module','dorm.sanitary.module','宿舍洗漱与干湿分间示意','卫生空间','外部干区、独立淋浴和独立厕间','灰瓷砖 / 米灰磨砂门 / 不锈色金属'],
 ['sanitary-basin','dorm.sanitary.basin','外部双龙头洗漱槽','卫生设备','深水槽底与四边翻边、两个弯嘴龙头、台架','不锈色金属'],
 ['sanitary-shower','dorm.sanitary.shower','手持花洒与混水阀','卫生设备','花洒盘、固定座、软管、龙头与挂钩','银色金属 / 深灰出水面'],
 ['sanitary-squat','dorm.sanitary.squat','陶瓷蹲便器','卫生设备','凹孔、双侧脚踏与挡水鼻沿','白釉陶瓷'],
 ['sanitary-drain','dorm.sanitary.drain','淋浴地漏与线性排水沟','卫生设备','圆地漏＋条形沟格栅','金属箅面 / 暗槽'],
 ['sanitary-door','dorm.sanitary.door','卫浴磨砂面板推开门','门','下实板、磨砂上板、双侧执手、铰链','灰漆框 / 乳白不透明磨砂板']
].map(([a,key,title,category,geometryVariant,materialVariant])=>[a,{key,title,category,geometryVariant,materialVariant}])));
function named(T,key){const g=new T.Group();g.name=SANITARY_ASSETS[key].title;g.userData.catalogAsset={...SANITARY_ASSETS[key]};return g}
const steel='#9ca9a4',edge='#798781',white='#e8e9dd',tile='#ced2c6';
function fixture(T,key,w=.98,h=2.11){
 const g=named(T,key),k=meshKit(T,g),bx=(x,y,z,w,h,d,c=steel,mat='metal')=>k.box(x,y,z,w,h,d,c,mat),rod=(a,b,r,c=steel)=>k.rod(a,b,r,c,'metal',10);
 if(key==='sanitary-basin'){
  bx(0,.696,0,1.31,.038,.478);for(const x of [-.65,.65])bx(x,.797,0,.038,.20,.50);for(const z of [-.237,.237])bx(0,.8,z,1.285,.205,.035);for(const x of [-.6,.6])for(const z of [-.192,.192])bx(x,.354,z,.036,.71,.036,edge);
  bx(0,.900,.213,1.344,.036,.085);for(const x of [-.34,.34]){rod([x,.92,.207],[x,1.137,.207],.017);rod([x,1.137,.207],[x,1.17,.146],.017);rod([x,1.17,.146],[x,1.15,.051],.017);rod([x,1.15,.051],[x,1.09,.045],.018);bx(x+.046,.968,.190,.082,.024,.040);k.cone(x,.717,0,.036,.036,.004,edge,'metal',12)}
  bx(0,.404,-.175,1.25,.038,.036,edge);rod([0,.67,.18],[0,.44,.18],.035,edge);
 }else if(key==='sanitary-shower'){
  // Fixture local +Z is the wall face; outlet faces into the room at -Z.
  bx(0,.98,-.036,.256,.090,.066);for(const x of [-.089,.089])rod([x,.985,-.043],[x,.985,-.12],.031);rod([-.050,1.03,-.065],[-.108,1.053,-.075],.012);rod([.052,1.03,-.065],[.108,1.053,-.075],.012);
  rod([0,1.28,-.046],[0,1.89,-.046],.015);bx(0,1.71,-.059,.074,.084,.083);rod([0,1.66,-.094],[0,1.85,-.146],.022);
  rod([0,1.86,-.144],[0,1.88,-.184],.071,steel);rod([0,1.88,-.184],[0,1.883,-.188],.057,'#65736e');
  const h=[[.028,.982,-.071],[.090,.73,-.10],[.133,.62,-.114],[.150,.601,-.137],[.174,.687,-.12],[.151,.97,-.117],[.075,1.33,-.098],[0,1.674,-.088]];for(let n=1;n<h.length;n++)rod(h[n-1],h[n],.010);
  bx(.37,1.62,-.02,.38,.055,.021,'#b0bcb4');for(const x of [.23,.35,.47])rod([x,1.622,-.027],[x,1.65,-.072],.012);
 }else if(key==='sanitary-squat'){
  const sh=new T.Shape(),rw=.326,rd=.451,cr=.082;sh.moveTo(-rw+cr,-rd);sh.lineTo(rw-cr,-rd);sh.quadraticCurveTo(rw,-rd,rw,-rd+cr);sh.lineTo(rw,rd-cr);sh.quadraticCurveTo(rw,rd,rw-cr,rd);sh.lineTo(-rw+cr,rd);sh.quadraticCurveTo(-rw,rd,-rw,rd-cr);sh.lineTo(-rw,-rd+cr);sh.quadraticCurveTo(-rw,-rd,-rw+cr,-rd);
  const hole=new T.Path();hole.absellipse(0,0,.143,.32,0,Math.PI*2,true);sh.holes.push(hole);const ge=new T.ExtrudeGeometry(sh,{depth:.026,bevelEnabled:true,bevelSize:.008,bevelThickness:.005,bevelSegments:2,curveSegments:16});ge.rotateX(-Math.PI/2);const ring=new T.Mesh(ge,new T.MeshStandardMaterial({color:white,roughness:.29}));ring.position.y=.033;g.add(ring);
  const well=new T.Mesh(new T.CircleGeometry(1,26),new T.MeshStandardMaterial({color:'#909d94',roughness:.36}));well.rotation.x=-Math.PI/2;well.scale.set(.15,.325,1);well.position.y=.010;g.add(well);
  for(const x of [-.237,.237])for(let n=0;n<8;n++)k.rb(x,.066,-.261+n*.071,.121,.011,.019,.006,'#d5dacd');k.rb(0,.098,.347,.375,.116,.120,.04,white);
 }else if(key==='sanitary-drain'){
  bx(0,.005,0,.67,.010,.085,'#65746c');for(let j=0;j<19;j++)bx(-.316+j*.035,.014,0,.012,.008,.063,'#b7bfb7');k.cone(.46,.009,0,.069,.069,.014,'#727f75','metal',18);for(let i=-2;i<=2;i++)bx(.46+i*.019,.018,0,.008,.004,.10-Math.abs(i)*.013,'#b4bdb3');
 }else if(key==='sanitary-mirror'){bx(0,0,0,.79,.49,.026,'#83918b');bx(0,0,-.017,.755,.455,.014,'#b7c1be');
 }else if(key==='sanitary-flush'){k.rb(0,0,0,.204,.127,.029,.018,'#bbc2b8','metal');for(const x of [-.050,.045])k.rb(x,0,-.018,x<0?.075:.067,.075,.012,.007,'#a0ada3','metal');
 }else if(key==='sanitary-light'){k.rb(0,.008,0,.63,.048,.154,.014,'#b3bbae');k.rb(0,-.022,0,.573,.022,.117,.008,'#f0efdd','light');
 }else if(key==='sanitary-wall'){const ww=w,hh=h;bx(0,hh/2,0,ww,hh,.155,'#ced3c8','matte');for(const z of [-.078,.078]){for(let y=.35;y<hh;y+=.36)bx(0,y,z,ww-.01,.006,.002,'#b5bcb1','matte');for(let x=-ww/2+.40;x<ww/2-.02;x+=.42)bx(x,hh/2,z,.006,hh-.02,.002,'#b5bcb1','matte')}
 }else if(key==='sanitary-door'){
  const t=.039,fr='#84928a';for(const x of [.034,w-.034])bx(x,h/2,0,.068,h,t,fr);bx(w/2,h-.034,0,w-.130,.068,t,fr);bx(w/2,.345,0,w-.130,.69,t,'#acb4aa','matte');bx(w/2,.715,0,w-.12,.055,t,fr);
  const pane=new T.Mesh(new T.BoxGeometry(w-.131,h-.78,.022),new T.MeshStandardMaterial({color:'#d8ddd5',roughness:.94,metalness:.02,transparent:false}));pane.name='乳白磨砂隐私门板';pane.userData.glassPrivacy='frosted';pane.position.set(w/2,.738+(h-.78)/2,0);g.add(pane);
  for(const side of [-1,1]){bx(w-.098,.985,side*.038,.034,.146,.032,edge);rod([w-.098,1.015,side*.051],[w-.206,1.015,side*.051],.016)}for(const y of [.22,h-.26])rod([.011,y-.066,0],[.011,y+.066,0],.018);
 }
 k.finish();return g
}
export function createSanitaryPod(T,{x:X=3,z:C=0,height:H=3.10,connector:gap=1.34}={}){
 const g=named(T,'sanitary-module'),K=meshKit(T,g),c=[],sup=[],leaves=[],portals=[],parts=[];
 const w=.155,far=X+4.86,P=X+2.35,z0=C-2.19,z1=C+2.19,ceiling=Math.min(H-.05,2.72),doorW=1.02,doorH=2.10;
 const box=(id,x,y,z,ww,hh,dd,color=tile,mat='matte',col=true)=>{K.box(x,y,z,ww,hh,dd,color,mat);if(col)c.push({id,shape:'box',x,z,w:ww,d:dd,y0:y-hh/2,y1:y+hh/2})};
 const bound=(id,x,z,ww,dd,y0,y1)=>c.push({id,shape:'box',x,z,w:ww,d:dd,y0,y1});
 const place=(key,x,y,z,ang=0)=>{let o=fixture(T,key);o.position.set(x,y,z);o.rotation.y=ang;g.add(o);parts.push(o);return o};
 function side(id,x,l,r,hh=ceiling){if(r>l+.01)box(id,x,hh/2,(l+r)/2,w,hh,r-l)}
 const mid=(X+far)/2;box('san-base',mid,-.055,C,far-X,.11,z1-z0,'#bebfb0','matte',false);sup.push({id:'san-floor',shape:'box',x:mid,z:C,w:far-X,d:z1-z0,y:0,baseY:0});
 box('san-dry-tile',(X+P)/2,.001,C,P-X-.012,.002,z1-z0-.01,'#d0cabc','matte',false);
 for(const [tag,left,right]of [['wet',z0,C],['wc',C,z1]]){box('san-'+tag+'-tile',(P+far)/2,.002,(left+right)/2,far-P-w*.68,.004,right-left-w*.56,tag==='wet'?'#b1c1b9':'#d0d4c6','matte',false);}
 for(let z=z0+.35;z<z1-.06;z+=.36){box('seam',mid,.0045,z,far-X-.05,.002,.009,'#a8afa4','matte',false)}
 for(let x=X+.35;x<far-.05;x+=.36){box('seam',x,.0045,C,.009,.002,z1-z0-.04,'#a8afa4','matte',false)}
 side('san-ext',far-w/2,z0,z1);for(const [j,z]of [[0,z0+w/2],[1,z1-w/2]])box('san-end-'+j,mid,ceiling/2,z,far-X,ceiling,w);
 side('san-dry-left-back',X+w/2,z0,C-gap/2);side('san-dry-left-front',X+w/2,C+gap/2,z1);
 const divider=fixture(T,'sanitary-wall',far-P,ceiling);divider.position.set((P+far)/2,0,C);g.add(divider);parts.push(divider);bound('san-between-wet-wc',(P+far)/2,C,far-P,w,0,ceiling);
 const cs=[C-1.06,C+1.06],cut=doorW+.118;
 let prev=z0;for(let i=0;i<2;i++){const z=cs[i];side('san-door-pier-'+i,P,prev,z-cut/2);prev=z+cut/2;
  box('san-lintel-'+i,P,(ceiling+doorH+.055)/2,z,w,ceiling-doorH-.055,cut);
  for(const sg of [-1,1])box('san-jamb-'+i+'-'+sg,P,doorH/2,z+sg*(cut/2-.018),w+.025,doorH,.036,'#87978d','metal');
  box('san-head-'+i,P,doorH+.035,z,w+.025,.035,cut,'#89978e','metal');box('san-threshold-'+i,P,.004,z,.118,.008,doorW+.035,'#8f9b90','metal',false);
  const id=i?'san-wc-door':'san-shower-door',hinge=[P,.012,z-doorW/2],leaf=fixture(T,'sanitary-door',doorW,doorH);leaf.name=i?'独立厕间磨砂门':'独立淋浴间磨砂门';leaf.position.set(...hinge);leaf.rotation.y=-Math.PI/2;leaves.push({id,label:leaf.name,hinge,to:[P,z+doorW/2],width:doorW,height:doorH,closedDir:[0,1],closedYaw:-Math.PI/2,center:[P,z],thickness:.039,style:'paint',swing:'both',leaf});
 }side('san-door-pier-end',P,prev,z1);
 const roof=new T.Group();roof.name='V8_ROAM_CEILING';roof.userData.hideForCutaway=true;const rK=meshKit(T,roof);rK.box((P+far)/2,ceiling+.04,C,far-P,.08,z1-z0,'#dedfd2');rK.finish();g.add(roof);bound('san-roof',(P+far)/2,C,far-P,z1-z0,ceiling,ceiling+.08);
 for(let z of cs){place('sanitary-light',(P+far)/2,ceiling-.04,z)}
 // Room-local concepts only; sizes, handedness, fittings, drain and wall composition are estimated.
 const basinX=X+.38,basinZ=C-1.37;place('sanitary-basin',basinX,0,basinZ,-Math.PI/2);bound('san-basin',basinX,basinZ,.50,1.36,0,1.18);
 const showerX=far-w-.023,sz=cs[0];place('sanitary-shower',showerX,0,sz,Math.PI/2);bound('san-outlet',showerX-.084,sz,.18,.49,.59,1.965);
 const toiletX=far-w-.62,tz=cs[1];place('sanitary-squat',toiletX,0,tz,Math.PI/2);bound('san-pan',toiletX,tz,.92,.66,0,.166);
 place('sanitary-drain',far-w-.38,0,sz-.63,Math.PI/2);
 // Floor-level separation: subtly different wet floor, shallow collection grate and flush threshold, not a wall across the doorway.
 for(const a of [-1,1])box('san-wet-edge-'+a,(P+far)/2,.012,sz+a*.89,far-P-w*.7,.024,.041,'#95a79d','matte',false);
 place('sanitary-mirror',X+w+.002,1.44,basinZ,-Math.PI/2);place('sanitary-flush',far-w-.02,.90,tz,Math.PI/2);
 K.finish();const wet={point:[P+.78,sz]},wc={point:[P+.78,tz]},dry={point:[X+.975,C]},access={point:[X,C]},bounds=[X,z0,far,z1];
 const sanitary={type:'student-game-exhibit',dry,wet,wc,access,doors:leaves.map((d,i)=>({id:d.id,normal:[1,0],center:d.center.slice(),width:d.width,wet:i===0})),bounds,source:SRC,estimated:'位置、尺度、朝向、门扇规格、地漏与排水沟是游戏设计；教师公寓无专属实拍，不照搬。',fixtureKeys:parts.map(o=>o.userData.catalogAsset.key)};
 for(const [id,title,kind,point]of [['san-dry','外部干洗漱区','service',dry.point],['san-wash','独立淋浴湿间','service',wet.point],['san-wc','独立厕间','service',wc.point]])portals.push({id,title,kind,point});
 g.userData.sanitary={source:SRC,scope:sanitary.estimated};return{group:g,colliders:c,supports:sup,doors:leaves,portals,sanitary};
}
export function buildSanitaryAsset(T,key){if(key==='sanitary-module'){const k=createSanitaryPod(T,{x:-2.43});for(let d of k.doors)k.group.add(d.leaf);return k.group}if(!Object.hasOwn(SANITARY_ASSETS,key))throw Error(key);return key==='sanitary-wall'?fixture(T,key,2.51,2.72):fixture(T,key)}
