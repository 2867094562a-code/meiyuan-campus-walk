// V8 RC2 · public living study. All floor programmes below are explicitly fictional game design.
// Inputs limited to non-identifying furnishings / finishes and the V7 traced exterior family.
// Exterior numbers are photo readings only. Rooms are fictional and contain no personal records.
import {residence45} from '../../residence45.mjs';
const FURNISHINGS = {
  loft:["dorm","高架床与书桌样间","银灰方管床架、浅木桌面和一扇素色柜门，下部留灰椅","001/002/007"] ,
  studybed:["dorm","桌柜组合样间","连体浅木书桌与开架、灰色桌椅、上层简洁床沿；不陈列个人物品","002/003"] ,
  twin:["dorm","双床架样间","两组银灰高架床与素色桌柜，用空白桌面表现尺度","001/003"] ,
  endbed:["dorm","端头书桌样间","把浅木开架转到桌侧，深灰座椅与单组高床形成小型家具样间","002/007"] ,
  bench:["lounge","长凳休息区","浅木排凳、低矮背板与窄边茶几，拼接成长座",""] ,
  corner:["lounge","转角坐凳区","两段转角软座、矮茶几和短木隔架",""] ,
  pair:["lounge","对坐交流角","两端靠背椅面对面，中央是低方几，侧边留通行带",""] ,
  quiet:["lounge","安静休息角","有靠背的单椅分开布置，矮置物台与落地灯组成安静角",""] ,
  sofa:["lounge","软座会客区","低软座和窄木几组合，保留一个轮椅可停的无座位置",""] ,
  terrace:["porch","廊下坐台","面对开敞侧的木条凳与矮种植槽，不在真实院内新增实体房",""] ,
  bay:["reading","窗畔自习桌","一字形木桌加浅色隔板，深灰座椅错开布置","002/007"] ,
  silent:["reading","静读小隔间","低木挡板分出单人阅读位，短书架遮住桌边",""] ,
  periodical:["reading","期刊阅览角","斜面展示架、窄排桌和几把独立椅，不放真实刊名",""] ,
  longread:["reading","长桌阅览室","双面长木桌、桌上中线灯和低书架，留一端作共享桌",""] ,
  books:["reading","共享书架角","齐腰高的开放书架与端部座凳并置，书脊不含姓名",""] ,
  laund:["laundry","滚筒洗衣角","一列白色前开滚筒机，深色圆门和窄面板旁放折叠台","010"] ,
  fold:["laundry","洗衣整理台","短列白色滚筒机与高整理台成对，空篮作体块点缀","010"] ,
  hang:["laundry","晾晒示意角","素色金属晾杆与端支架、两张叠衣台，不挂私人衣物","005/010"] ,
  wash:["laundry","公用清洗角","砖色挡板、金属长水槽和短搁板，旁设空置整理台","005"] ,
  table:["commons","共享长桌区","长桌配两侧条凳，桌端留空；边柜供游戏化收纳",""] ,
  round:["commons","圆桌交流区","小圆桌分组配座椅，靠边矮置物柜，不挤占通道",""] ,
  chess:["commons","棋桌会客区","两张公共棋格方桌与背靠背长座；桌面拼色无品牌",""] ,
  pin:["commons","共创讨论角","双拼方桌、素面软木板和可移动矮凳",""] ,
  refill:["service","饮水台与等候座","窄面公共饮水台、双柜与一张短候坐椅，墙面不写真实位置",""] ,
  borrow:["service","物品借用台","低木质借用台、高低两组空格架，无实名登记表",""] ,
  repair:["service","生活修补台","耐磨长台、浅孔板与公用空格架，不陈列私人用品",""] ,
  box:["storage","公用收纳角","齐腰浅柜与无名格架相间，最外侧预留整理台",""] ,
  meal:["dining","共享简餐区","两组紧凑餐桌配活动椅，侧柜为共享杯盘游戏模型",""] ,
  counter:["dining","临窗简餐台","连排浅色窄台、短凳和低收纳柜，不作为经营食堂",""] ,
  booth:["dining","卡座简餐角","两列对坐矮靠背和窄长桌配成小型用餐区",""] ,
  walk:["fitness","轻运动角","素色伸展垫、低矮放垫架与休息凳，没有专业训练器材",""] ,
  wall:["display","社区展示廊","连续木框、空白展卡板与窄坐台，不登载人员或房号",""] ,
  craft:["display","小型作品台","阶梯形陈列台配素色几何样品和遮挡端板",""] ,
  event:["seminar","活动讨论桌","可拼长桌、靠背椅与写字板，留出一侧观察位",""] ,
  circle:["seminar","围坐交流室","无讲台的半圆活动椅与可移动小桌，中间留空",""] ,
  cart:["seminar","小组研习区","移动白板、并列方桌和四角座位，用于游戏化小组活动",""] ,
  edge:["porch","庭边走廊","独立木凳、短种植槽和廊内搁台，沿白顶院落内边显示",""] ,
  slat:["porch","条凳连廊","分段木条长凳、低植物箱与素面端柜，保持院口开敞",""] ,
  garden:["commons","庭侧交流角","两组矮木座之间留出开口，矮种植槽只放在室内边带",""] ,
};
const SCHEDULES = {
  D01:["共读","松青","books,pair/loft,bay/fold,table/silent,studybed"],
  D02:["长桌","木棕","refill,bench/twin,quiet/longread,loft/hang,counter"],
  D03:["期刊","雾蓝","periodical,borrow/loft,table/booth,fold/endbed,silent"],
  D04:["讨论","赤陶","event,wall/studybed,chess/longread,twin/laund,sofa"],
  D05:["横廊","暖灰","bench,craft/loft,counter/wash,studybed/quiet,bay"],
  D06:["共餐","松青","meal,refill/studybed,periodical/fold,quiet/twin,round"],
  D07:["共享工坊","木棕","repair,pin/loft,books/laund,box/endbed,sofa"],
  D08:["会客","雾蓝","pair,round/endbed,bay/fold,studybed/meal,quiet"],
  D09:["棋桌","赤陶","chess,borrow/twin,longread/bench,wash/loft,books"],
  D10:["晨读","暖灰","bay,refill/loft,circle/hang,studybed/booth,silent"],
  D11:["拼桌","松青","pin,quiet/endbed,table/periodical,twin/fold,counter"],
  D12:["长廊","木棕","wall,bench/longread,twin/loft,laund/event,meal"],
  D13:["静读","雾蓝","silent,borrow/endbed,pair/counter,fold/twin,books"],
  D14:["展示","赤陶","craft,table/loft,periodical/wash,quiet/studybed,cart"],
  D15:["斜列交流","雾蓝","round,wall/twin,bay/fold,studybed/sofa,meal"],
  D16:["连桌","暖灰","counter,bench/loft,pin/longread,wash/endbed,circle"],
  D17:["集会","松青","event,borrow/twin,books/hang,studybed/cart,booth"],
  D18:["社区休闲","木棕","sofa,craft/endbed,silent/laund,table/studybed,chess"],
  D19:["北院","庭绿","edge,garden/circle,books/slat,craft/fold,quiet"],
  D20:["中院","砂岩","slat,wall/table,terrace/walk,wash/bay,garden"],
  D21:["南院","石蓝","terrace,craft/periodical,edge/garden,meal/hang,pair"],
  N01:["共学","雾蓝","borrow,bay/loft,cart/fold,bench"],
  N02:["晨间","松青","refill,counter/studybed,silent/laund,sofa"],
  N03:["双联","暖灰","pair,wall/twin,periodical/box,wash"],
  N04:["窗带","木棕","bench,books/endbed,bay/fold,booth"],
  N05:["平台","赤陶","terrace,table/loft,pin/hang,round"],
  N06:["长桌","雾蓝","longread,event/twin,meal/laund,quiet"],
  N07:["小聚","暖灰","round,craft/endbed,books/fold,refill"],
  N08:["凹廊","松青","slat,borrow/studybed,cart/wash,bench"],
  N09:["读报","木棕","periodical,chess/loft,silent/hang,counter"],
  N10:["交流","雾蓝","circle,pair/studybed,booth/laund,books"],
  N11:["作品","赤陶","craft,pin/endbed,quiet/fold,longread"],
  N12:["边廊","暖灰","edge,refill/twin,table/wash,sofa"],
};
const SHELL = {
  D01:["白框分段阳台，东西向长面约14格","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D02:["三组白框，楼身短于相邻条楼","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D03:["长面白框分四组，屋面浅色块偏端","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D04:["组团内较长，五组约17格白框","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D05:["三组连贯横带，砖色端面","03_dormitories/宿舍楼外观与社区/学生社区_018.jpeg"],
  D06:["四组水平窗带，砖色收端","03_dormitories/宿舍楼外观与社区/学生社区_018.jpeg"],
  D07:["横带长面，浅色屋面块偏端","03_dormitories/宿舍楼外观与社区/学生社区_018.jpeg"],
  D08:["较短条楼，四组白框阳台","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D09:["东西向长边约14格，分段白框","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D10:["四组白框，浅色屋面分区靠中","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D11:["较短的白框窗廊，约13个分格","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  D12:["长排白框约18格，低护栏长面","03_dormitories/宿舍楼外观与社区/学生社区_014.jpg"],
  D13:["白框长面约15格，护栏压低","03_dormitories/宿舍楼外观与社区/学生社区_014.jpg"],
  D14:["长排低栏窗面，约14格","03_dormitories/宿舍楼外观与社区/学生社区_014.jpg"],
  D15:["斜排条楼，成对白框、砖色竖带","03_dormitories/宿舍楼外观与社区/学生社区_016.jpeg"],
  D16:["斜排成对白框，单体比D15长","03_dormitories/宿舍楼外观与社区/学生社区_016.jpeg"],
  D17:["斜排组最长楼身，五组成对窗框","03_dormitories/宿舍楼外观与社区/学生社区_016.jpeg"],
  D18:["较长的斜排红顶条楼，成对窗框","03_dormitories/宿舍楼外观与社区/学生社区_016.jpeg"],
  D19:["北侧浅色 C 形开口院落，八点屋面折线；内侧窗廊为游戏推估",null],
  D20:["中部浅色 C 形双翼，院口保持开敞；内侧窗廊为游戏推估",null],
  D21:["南侧浅色 C 形双翼，三栋中南北向范围略短；内侧窗廊为游戏推估",null],
  N01:["西端竖塔、五组错位白框、偏东双列长屋面带","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  N02:["内收山墙与四段宽窄窗廊，屋面短带靠东","03_dormitories/宿舍楼外观与社区/学生社区_004.jpg"],
  N03:["东端砖塔向长边折回、反向双联阳台与偏西屋面带","03_dormitories/宿舍楼外观与社区/学生社区_006.jpg"],
  N04:["低层端廊、宽窄交替框梁、错开两排的屋面带","03_dormitories/宿舍楼外观与社区/学生社区_008.jpg"],
  N05:["东向退进小平台、山墙窄端窗及两条偏西屋面带","03_dormitories/宿舍楼外观与社区/学生社区_010.jpg"],
  N06:["较长的楼身、东端砖塔、中段一条短亮带与两个屋面块","01_maps_and_gis/official_aerial_maps/航拍湄园_024.jpg"],
  N07:["西端高收边、东半部屋面小块、短阳台模块","01_maps_and_gis/official_aerial_maps/航拍湄园_024.jpg"],
  N08:["东端白窗套和凹廊，屋面双短块与一条偏东亮带","03_dormitories/宿舍楼外观与社区/学生社区_002.jpg"],
  N09:["西端双层收边、窄横窗、长侧分段廊板","03_dormitories/宿舍楼外观与社区/学生社区_018.jpeg"],
  N10:["东塔的双层深框、局部窄廊、东半侧的条带屋面","01_maps_and_gis/official_aerial_maps/航拍湄园_024.jpg"],
  N11:["西山墙框折回长侧、短联窗、三处不同长度的屋面块","03_dormitories/宿舍楼外观与社区/学生社区_012.jpeg"],
  N12:["内收的庭院侧低廊、东端砖塔、偏东亮色屋面带","01_maps_and_gis/official_aerial_maps/航拍湄园_024.jpg"],
};
const COLORS = {松青:'#526f62',木棕:'#896b51',雾蓝:'#617c85',赤陶:'#986658',暖灰:'#827e70',庭绿:'#74826a',砂岩:'#9a8871',石蓝:'#6f8592'};
const MATERIAL = {松青:'灰绿织面与浅桦木',木棕:'深木端板和暖灰坐面',雾蓝:'雾蓝织面和浅木面',赤陶:'陶色软垫与中性灰木饰面',暖灰:'暖灰桌边和亚麻色座面',庭绿:'灰绿座垫与橡木条凳',砂岩:'砂色搁板和中性木面',石蓝:'蓝灰座面与浅梣木饰面'};
const ZONE={dorm:'家具样间',lounge:'休息',reading:'阅览',laundry:'洗护',commons:'交流',dining:'简餐',fitness:'舒展',display:'展示',service:'共享服务',seminar:'研习',storage:'整理',porch:'廊边'};
const NAMES=['北部生活组团','东北生活组团','楷苑教师宿舍','中央北生活组团'];
const WING = id=>id[0]==='N'?3:+id.slice(1)>=19?2:+id.slice(1)>=15?1:0;
const inside=n=>'03_dormitories/宿舍室内与配套/学生宿舍_'+n+(n==='001'?'.png':'.jpg');
const plan='01_maps_and_gis/archina_masterplan/湄洲湾职业技术学院_017.jpeg', aerial='01_maps_and_gis/official_aerial_maps/航拍湄园_028.jpg', footprint='01_maps_and_gis/hanjiang_satellite_z18.png';
function make(id){
  const [theme,palette,list]=SCHEDULES[id], wing=WING(id), [shell,ref]=SHELL[id], sources=new Set([footprint]);
  if(ref)sources.add(ref);
  if(wing===3){sources.add(plan);sources.add(aerial);}
  const levels=list.split('/').map((pair,i)=>{
    const rooms=pair.split(',').map(key=>{
      const [kind,title,feature,photos]=FURNISHINGS[key];
      const evidence=photos?photos.split('/').map(inside):[];
      evidence.forEach(f=>sources.add(f));
      return {title,kind,feature,variant:key,finish:MATERIAL[palette],basis:evidence.length?'物件类型参照，组合为游戏设计':'游戏设计',evidence};
    });
    return {name:'游戏 '+(i+1)+' 层 · '+rooms.map(r=>ZONE[r.kind]).join('与'),rooms};
  });
  const grade=wing===2?'轮廓推估':'类型参照';
  const formText=wing===2?'屋面示意；'+shell+'。':'V7 外观候选的组团窗面参照，不等于室内窗位实测：'+shell.replace(/[。；;]$/,'')+'。';
  const estimate=wing===2?'用户确认快递站后为楷苑教师宿舍。对应楼号、房间设置、楼层分配和家具均为游戏拟合。':'游戏层数来自现有场景，不是实测。宿舍资料仅说明床桌、柜、洗衣等物件的外观类型，不对应本栋、具体楼层或住户；楼层功能和家具组合均为游戏设计。';
  const place=residence45[id];if(place)sources.add(place.source);
  return {id,name:(place?place.title+' · 游戏样板':NAMES[wing])+' · '+id,designTheme:theme,grade,facade:formText,estimate,accent:COLORS[palette],evidence:[...sources],levels};
}
export const profiles=Object.fromEntries(Object.keys(SCHEDULES).map(id=>[id,make(id)]));
// Pure audit for build/test; no DOM, renderer, file I/O or mutation of campus data.
export function auditLivingProfiles(){
  let floors=0,rooms=0;const ids=Object.keys(profiles),issues=[], seen=new Set(), kinds=new Set();
  for(const id of ids){const p=profiles[id],schedule=[],expected=id.startsWith('D')?4:3;
    if(p.levels.length!==expected||!p.estimate||!p.facade||!p.evidence.length)issues.push(id+': 配置不完整');
    p.levels.forEach((lev,i)=>{floors++; if(lev.rooms.length!==2)issues.push(id+': '+(i+1)+'层区域数');
      for(const room of lev.rooms){rooms++;kinds.add(room.kind);schedule.push(room.variant);if(!room.title||!room.feature||!room.kind||!room.finish)issues.push(id+': 家具数据缺失');}
    });
    if(seen.has(schedule.join('/')))issues.push(id+': 逐层组合整栋重复');seen.add(schedule.join('/'));
    if(WING(id)===2&&(p.grade!=='轮廓推估'||p.levels.some(l=>l.rooms.some(r=>r.kind==='dorm'))))issues.push(id+': 白顶组团误归寝室');
  }
  if(ids.length!==33||floors!==120||rooms!==240)issues.push('33 栋 / 120 层 / 240 区数量不符');
  return {buildings:ids.length,levels:floors,rooms,distinctSchedules:seen.size,roomKinds:[...kinds].sort(),issues};
}
