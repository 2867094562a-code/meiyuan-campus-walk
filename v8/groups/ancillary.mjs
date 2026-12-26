// V8 RC2 public game art direction: no entry, stair, security or staff-room layout.
// Evidence can establish a roof or a type of public furnishing; it cannot identify
// the real use, storey, or room of any G/X building. Number of levels = legacy game.
const roof='hanjiang_satellite_z18.png', plan='湄洲湾职业技术学院_017.jpeg';
const ax='湄洲湾职业技术学院_002.jpeg', fold='湄洲湾职业技术学院_001.jpeg', mix='湄洲湾职业技术学院_011.jpeg';
const read='图文中心_016.jpg', rest='图文中心_024.jpg', steps='图文中心_034.jpg';
const rt=(title,kind,feature,opts={})=>({title,kind,feature,...opts});
const level=(name,...rooms)=>({name,rooms});
const open=(title,kind,feature,opts={})=>rt(title,kind,feature,{openSides:true,...opts});
export const profiles={
G01:{id:'G01',name:'轴西北楼 · 游戏阅览工坊',grade:'类型参照',evidence:[ax,plan,roof,read],
 facade:'红顶长楼、西端上挑的窄体与较低端台取自轴线组团外观；窗格是同组参照。',
 estimate:'图文中心的照片只提供公共阅览桌和金属层架的类型。这里的阅读主题及三层分配都是游戏创作。',
 accent:'#927052',levels:[
 level('报刊与随手阅读',rt('报刊长桌','reading','浅木双面长桌、折页夹和深绿书挡'),rt('新刊展示','display','偏置窄台上三块斜放的封面板')),
 level('索引与浏览',rt('索引台','reading','窄矮金属层架搭配并列样书盒')),
 level('安静共读',rt('安静共读角','lounge','布面靠背椅、独立侧几与暖白落地灯'))]},
G02:{id:'G02',name:'轴西中楼 · 游戏共创桌区',grade:'类型参照',evidence:[ax,plan,roof,read],
 facade:'偏斜的长向体块配连续窗带；红顶与局部灰顶分段可辨。',
 estimate:'开放工作桌的木色取自图文中心，不证明这栋楼有工作室；拼桌、房间及楼层为玩法设定。',
 accent:'#5D7D78',levels:[
 level('共创拼桌',rt('桌面拼图台','commons','两张浅色方桌高低齐平，桌上是可对照的几何色块')),
 level('纸模工作坊',rt('协作草图桌','studio','灰绿边桌面配可擦写竖板'),rt('纸模陈列','display','低矮木台陈列折面体')),
 level('提案小组',rt('围坐评图角','lounge','三把矮背椅围向窄屏，边几放草图册'))]},
G03:{id:'G03',name:'轴西南楼 · 游戏作品展廊',grade:'轮廓推估',evidence:[ax,plan,roof],
 facade:'实拍可辨赭红外框、暖白窗带和端部竖屏；不能据此外推室内用途。',
 estimate:'展廊完全是游戏设定；外立面单栋实拍不是室内证据。展品、墙面与分层均自拟。',
 accent:'#A36750',levels:[
 level('平面作品展',rt('画册展墙','display','三片可绕行的短展板，配细暗红边和不同规格的图框')),
 level('立体小展',rt('立体作品台','display','错高的浅灰方台与未上色的几何小品'),rt('速写角','studio','窄桌、单椅和小幅图纸架')),
 level('小型分享',rt('作品评说角','commons','以短凳面向单块画板，保留开敞侧面'))]},
G04:{
 "id": "G04",
 "facade": "北排浅色横框、低端体量及短竖梃来自组团照片，后侧被遮挡。",
 "name": "信息工程系教学组团 · 信息工程展廊",
 "accent": "#195896",
 "grade": "类型参照",
 "estimate": "文化氛围 012、014、016、018。组团已证，具体楼翼与楼层未证。只作为公开室内类型设计，不指认真实位置、楼层或房号。",
 "evidence": [
  "文化氛围_012.jpg"
 ],
 "levels": [
  {
   "name": "信息工程展廊",
   "rooms": [
    {
     "title": "信息工程展廊",
     "kind": "study-info",
     "feature": "深灰地面、黑框高窗、白柱和蓝白发光板"
    }
   ]
  },
  {
 "name": "信息工程机房样板",
 "rooms": [
  {
   "title": "计算机实训",
   "kind": "study-pc",
   "feature": "白色桌面与绿钢架、黑色显示器、投影幕"
  }
 ]
},
  {
   "name": "系统设计讨论",
   "rooms": [
    {
     "title": "系统设计讨论",
     "kind": "reading",
     "feature": "长桌、阅读座与资料架"
    },
    {
     "title": "专业作品讨论",
     "kind": "commons",
     "feature": "共用桌椅与可移动书写板"
    }
   ]
  }
 ]
},
G05:{
 "id": "G05",
 "facade": "暖白窗带及细格端面可辨；条翼围合小院，背面与院内是补全而非实测。",
 "name": "信息工程系教学组团 · 信息工程交流廊",
 "accent": "#3d638f",
 "grade": "类型参照",
 "estimate": "信息工程系公共展廊的同类样式。012、014、016、018 不证明本翼。只作为公开室内类型设计，不指认真实位置、楼层或房号。",
 "evidence": [
  "文化氛围_018.jpg"
 ],
 "levels": [
  {
   "name": "信息工程交流廊",
   "rooms": [
    {
     "title": "信息工程交流廊",
     "kind": "study-social",
     "feature": "彩色座椅、窗间展板、深灰反光砖"
    }
   ]
  },
  {
   "name": "课程研习角",
   "rooms": [
    {
     "title": "课程研习角",
     "kind": "reading",
     "feature": "浅色双人桌与书架"
    },
    {
     "title": "小组交流",
     "kind": "seminar",
     "feature": "面向式桌椅与白板"
    }
   ]
  },
  {
   "name": "交流与阅读",
   "rooms": [
    {
     "title": "交流与阅读",
     "kind": "reading",
     "feature": "长桌、阅读座与资料架"
    }
   ]
  }
 ]
},
G06:{id:'G06',name:'西南折院楼 · 游戏材料工坊',grade:'轮廓推估',evidence:[fold,plan,roof],
 facade:'短翼与长翼在斜轴转折，红顶次序及浅色窗带只提供外观参照。',
 estimate:'没有可定位到本栋的室内照片。材质体验为虚构桌面展陈，不模拟真实机器、车间或操作。',
 accent:'#AD845E',levels:[
 level('材料触感展',rt('样本岛台','display','不同色泽和纹理的小样块围在浅木中央台上')),
 level('编织色卡',rt('材料配色桌','studio','木框上挂短色带，桌面陈列分格色卡')),
 level('小样交流',rt('样品分享桌','commons','低圆凳配拼板长台'),rt('系列墙','display','三组明暗渐变的小样挂片'))]},
G07:{id:'G07',name:'西南高低组合（暂定）· 游戏交流角',grade:'类型参照',provisional:true,evidence:[mix,plan,roof,rest,steps],
 facade:'交流组团照片只支持高低体块、院翼和白框的整体关系；分栋归属待核。',
 estimate:'借用图文中心公共坐凳及软座类型，不等于这里是相同空间。访客交流和游戏楼层均推估。',
 accent:'#8B7969',levels:[
 level('访客会合',rt('会合软座','lounge','弧形排列的两组布面座，配偏心圆茶几')),
 level('共享桌游',rt('轻社交桌','commons','棋盘格桌面和分色圆凳'),rt('换书矮架','reading','半高开架放置几本游戏道具书')),
 level('小讲述',rt('讲故事角','commons','不同方向的三张小凳和一张可移动讲图架'))]},
// The interior kit supplies a freestanding bench only. The exterior owns the perimeter.
X01:{id:'X01',name:'礼园古宅（位置候选）',grade:'总图定位 · 内部为游戏样板',provisional:true,openSides:true,evidence:[roof,plan,'学术礼堂_002.jpeg','航拍湄园_028.jpg','DJI_0116.MP4'],
 facade:'总图21号，南廊、红瓦曲脊和东侧窗列参照实拍。五开间与百叶参照校方资料，阁层推定。',estimate:'仅首层可进入。北门与短凳为游戏布置，真实通道及三层内部未经验证。',accent:'#9A806A',
 levels:[level('首层 · 游戏样板',open('短倚凳','porch','一张窄木面短倚凳，室内布置待核'))]},
X02:{id:'X02',name:'游泳池东侧配套建筑（功能待核）',grade:'临池面及屋顶影像可辨，细部估配',provisional:true,openSides:true,evidence:[roof,plan],
 facade:'临池侧红砖高窗，灰色墙脚，两段平屋顶间留缝。',estimate:'北侧保留原游戏入口及虚拟低台。楼内用途、其余立面与尺寸待核。',accent:'#a34b34',
 levels:[level('虚拟陈列区',open('低搁台','porch','两段细长灰绿矮搁台，中间空开；无柜体围合'))]},
X03:{id:'X03',name:'场边覆盖轮廓（是否为房屋待核）',grade:'轮廓推估',provisional:true,openSides:true,preserveOnly:true,noFurniture:true,evidence:[roof,plan],
 facade:'仅有低矮覆盖轮廓，可能不是房屋；没有能确认外墙的资料。',estimate:'保留原可走地面，不造墙、门、家具、标牌或功能点；这一项不计作已确认房间。',accent:'#93968B',
 levels:[level('原地面保持',open('覆盖面下原地面','porch','仅既有地面与覆盖面，不新增陈设或用途',{preserveOnly:true,noFurniture:true}))]},
X04:{id:'X04',name:'广场西侧低顶（暂定）',grade:'轮廓推估',provisional:true,openSides:true,evidence:[ax,plan,roof],
 facade:'公共广场远照可辨西侧低檐与收短端部，不足以判定独立房屋。',estimate:'短坐具是可移除的游戏物件，不规定现场用途。',accent:'#A88070',
 levels:[level('广场檐下',open('看景坐凳','porch','一对错位矮石凳，其他侧向留空'))]},
X05:{id:'X05',name:'广场东侧低顶（暂定）',grade:'轮廓推估',provisional:true,openSides:true,evidence:[ax,plan,roof],
 facade:'公共广场远照提供东西向长檐与短支撑的组团外观，室内没有证据。',estimate:'临时展物是游戏设定，未推定房屋归属或下部功能。',accent:'#A28C68',
 levels:[level('开敞陈列',open('低台展示','porch','一块矮矩形展台放抽象小品，四面开放'))]},
W02:{id:'W02',name:'体育场主看台 · 游戏候坐角',grade:'类型参照',openSides:true,evidence:['操场_001.jpg','操场_002.jpg','操场_003.jpg','运动场所_006.jpg',plan,roof],
 facade:'公开视角可辨蓝黄两色分段座席和中部上扬的主看台波形棚，非 W01 室内体育馆。',
 estimate:'颜色与开敞看台取自照片；候坐角、凳组数完全是游戏设定，不代表实际看台下布置或容量。',accent:'#5789A5',
 levels:[level('架空候坐',open('分色候坐区','lounge','蓝黄两组低坐凳与浅灰支座，保持侧向开敞'),open('公共观赛角','porch','一组不围合的短排凳，仅作观赛氛围'))]}
};
