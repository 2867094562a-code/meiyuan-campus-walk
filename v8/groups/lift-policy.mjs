// RC2: scoped corrections to the fictional runtime; public functional classes do not identify real rooms.
const serie=(letter,number)=>Array.from({length:number},(_,i)=>letter+String(i+1).padStart(2,'0'));
export const ROOM_GROUP_NO_LIFT=Object.freeze([...serie('D',18),...serie('N',12)]);
export const DINING_NO_LIFT=Object.freeze(['C01','N13']);
const noCar=new Set([...ROOM_GROUP_NO_LIFT,...DINING_NO_LIFT,'W04']);
export const canRegisterGameLift=id=>!noCar.has(id);
export const TEACHING_GROUP_LIFT=Object.freeze(['A01','A02','A04','A08','A09','A10','G04','G05']);
export const ADMIN_GROUP_LIFT=Object.freeze(['G01','G02','G03']);
const landingNames={
 A01:'医学健康系',A02:'学前教育系',A03:'莆田卫校',A04:'工商管理系',
 A05:'公教组团',A06:'公教组团',A07:'公教组团',A08:'化学工程系',
 A09:'智能制造与自动化组团',A10:'建工与工美组团',
 G01:'立德行政楼',G02:'立德行政楼',G03:'立德行政楼',
 G04:'信息工程系',G05:'信息工程系',G06:'立功培训楼',G07:'立功培训楼',
 W03:'安全教育实训中心',W05:'产教融合南翼',
 D19:'东侧白顶北段',D20:'东侧白顶中段',D21:'东侧白顶南段'
};
export function liftLabel(id){
 if(id==='L01')return '图书馆电梯（游戏示意）';
 if(id==='catalog')return '游戏辅助升降平台';
 const name=Object.hasOwn(landingNames,id)?landingNames[id]:null;
 if(!name)return '游戏辅助升降（实况未核）';
 const verifiedClass=ADMIN_GROUP_LIFT.includes(id)||TEACHING_GROUP_LIFT.includes(id);
 return name+' '+id+(verifiedClass?' 电梯（游戏示意）':' 游戏辅助升降（实况未核）');
}
export const liftEvidence=id=>ROOM_GROUP_NO_LIFT.includes(id)?'宿舍组团用途 + 用户确认宿舍无电梯；不对应任何姓名或真实房号':DINING_NO_LIFT.includes(id)?'用户确认食堂无电梯':id==='L01'?'用户确认图书馆有电梯，轿厢造型和落位为游戏设计':ADMIN_GROUP_LIFT.includes(id)||TEACHING_GROUP_LIFT.includes(id)?'用户确认该类楼有电梯；图示名称及组团归类不等于每一屋面各有一台，数量、落位和造型未实测。':'游戏设置，不据此认定实地设施';
