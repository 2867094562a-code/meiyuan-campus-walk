// Anonymous game furnishing: only the fourth-floor use is user-confirmed. Geometry is an original approximation.
import {meshKit} from '../../v8/kit/geometry.mjs';
const palette={oak:'#bc9b76',edge:'#9a795a',leg:'#647077',cloth:'#526773',black:'#394347',cab:'#c4cac5',light:'#dce1db'};
const A={'office-desk':['办公桌及桌面文具','办公家具','矩形桌面、电脑显示器与键盘'],'office-chair':['办公转椅','办公家具','软背及五爪滚轮底盘'],'meeting-table':['会议桌','办公家具','圆角双脚会议桌'],'meeting-chair':['会议椅','办公家具','软垫靠背与金属椅架'],'storage-cabinet':['双门储物柜','办公家具','带拉手的柜门及内收底座']};
export const UNION_ASSETS=Object.fromEntries(Object.entries(A).map(([k,[title,category,geometryVariant]])=>[k,{key:'v9.office.liyuan.'+k,title,category,geometryVariant,materialVariant:'木色、雾灰及蓝灰织物游戏示意'}]));
export function buildUnionPrototype(T,key){
 key=key.replace(/^v9\.office\.liyuan\./,'');if(!A[key])throw Error('unknown game-office asset '+key);
 const g=new T.Group(),K=meshKit(T,g),{box,rb,rod,cone}=K,p=palette;g.name=UNION_ASSETS[key].key;
 const desk=(w,d,h)=>{rb(0,h-.034,0,w,.068,d,.047,p.oak);box(0,h-.084,0,w-.08,.036,d-.08,p.edge);for(const a of [-1,1])for(const b of [-1,1])box(a*(w/2-.085),(h-.1)/2,b*(d/2-.085),.045,h-.10,.045,p.leg,'metal')};
 if(key==='office-desk'){desk(1.43,.73,.75);box(-.14,.761,-.15,.26,.023,.16,p.leg,'metal');box(-.14,.893,-.16,.047,.25,.042,p.leg,'metal');rb(-.14,1.093,-.178,.54,.33,.045,.017,p.black);box(-.14,1.094,-.151,.50,.281,.009,'#849da5');box(-.14,.772,.136,.386,.025,.123,p.leg);for(let i=0;i<4;i++)box(-.14,.787,.095+i*.024,.334,.008,.011,'#aeb7b5');box(.48,.759,.06,.22,.018,.28,'#ddd9c9')}
 if(key==='meeting-table'){rb(0,.748,0,2.42,.085,.95,.27,p.oak);for(const a of [-1,1]){box(a*.70,.38,0,.18,.67,.27,p.leg,'metal');rb(a*.70,.058,0,.53,.075,.62,.06,p.leg,'metal')}for(const a of [-1,1])box(a*.49,.798,.03,.27,.013,.19,'#d9ded8')}
 if(key==='office-chair'||key==='meeting-chair'){const swivel=key==='office-chair';rb(0,.442,0,.48,.095,.47,.08,p.cloth);rb(0,.75,.195,.461,.455,.071,.04,p.cloth);for(const a of [-1,1])rod([a*.168,.42,.125],[a*.168,.819,.197],.019,p.leg,'metal');if(swivel){cone(0,.235,0,.043,.036,.34,p.leg,'metal',9);for(let i=0;i<5;i++){let t=i*2*Math.PI/5;let x=.249*Math.cos(t),z=.249*Math.sin(t);rod([0,.125,0],[x,.073,z],.025,p.leg,'metal');cone(x,.045,z,.046,.042,.074,p.black,'matte',8)}}
 else{for(const a of [-1,1])for(const b of [-1,1])rod([a*.181,.414,b*.16],[a*.207,.023,b*.198],.022,p.leg,'metal')}}
 if(key==='storage-cabinet'){box(0,.062,0,1.04,.124,.40,p.leg);rb(0,.90,0,1.16,1.63,.47,.024,p.cab);for(const a of [-1,1]){box(a*.283,.92,.24,.55,1.52,.028,p.light);box(a*.056,1.04,.266,.024,.145,.031,p.leg,'metal');for(let j=0;j<3;j++)box(a*.283,.38+j*.04,.257,.20,.011,.006,p.leg)}}K.finish();g.userData.catalogAsset={...UNION_ASSETS[key]};return g;
}
export function furnishUnionZone(ctx){let {T,g,pfx,hit,addSeat,cx,D,w,kind}=ctx;
 const list=[],front=D/2,back=-D/2;
 function place(type,name,x,z,yaw=0){let o=buildUnionPrototype(T,type);o.name=pfx+name;o.position.set(x,0,z);o.rotation.y=yaw;g.add(o);let [W,d,H]={'office-desk':[1.43,.73,.75],'office-chair':[.55,.53,.98],'meeting-table':[2.42,.95,.79],'meeting-chair':[.49,.5,.98],'storage-cabinet':[1.16,.52,1.72]}[type],id=pfx+name;hit(id,x,z,W,d,0,H,yaw);list.push(UNION_ASSETS[type].title);if(type.endsWith('chair')){let c=Math.cos(yaw),s=Math.sin(yaw);let to=(dx,dz)=>[x+c*dx+s*dz,z-s*dx+c*dz];addSeat({id,colliderId:id,x,z,y:.49,yaw,floorY:0,label:UNION_ASSETS[type].title,exits:[[0,.83],[-.25,.79],[.25,.79],[-.70,.43],[.70,.43],[-.75,0],[.75,0]].map(a=>to(...a))})}}
 if(kind==='union-office'){for(let j=0;j<2;j++){let x=cx+(j===0?-1:1)*Math.min(.90,(w-1.55)/2);place('office-desk','office-desk-'+j,x,-.62);place('office-chair','office-chair-'+j,x,.28)}place('storage-cabinet','storage-cabinet',cx,back+.54)}
 else if(kind==='union-meeting'){place('meeting-table','meeting-table',cx,-.68);for(const a of [-1,1])for(const b of [-1,1])place('meeting-chair','meeting-chair-'+(a===-1?'a':'b')+(b===-1?'1':'2'),cx+a*.66,-.68+b*.99,b===-1?Math.PI:0)}
 return list;}
