// Deterministic room use, shared by base schedules and additional storeys.
// The on-campus rooms are fitted examples. No assigned room numbers or names.
export function studentBuilding(id){
 return /^(D(0[1-9]|1[0-8])|N(0[1-9]|1[012]))$/.test(id);
}
export function studentFloor(id,index,finish) {
 if(!studentBuilding(id)||!Number.isInteger(index)||index<0)throw Error('Student floor '+id+'/'+index);
 const rooms=[];
 const count=id==='N07'?1:2; // the single 6 x 4.5 m room in the narrow wing
 for(let j=0;j<count;j++){
  const plant=index===0&&j===0;
  rooms.push({
   kind:plant?'laundry':'dorm',studentRoom:true,
   title:plant?'洗衣吹风室':count===1?'学生寝室':index===0?'学生寝室':'学生寝室 '+(j?'B':'A'),
   feature:plant?'同室的滚筒洗衣机与壁挂吹风机':'高架床、床梯、书桌、收纳柜和座椅',
   variant:[id,index,j].join('-'),finish,
   basis:plant?'按校园使用说明仅首层一间，位置为示意':'上床下桌形式取自宿舍资料，床位与门位按可用空间示意',
   evidence:(plant?['009','010']:['002','003','007']).map(x=>'03_dormitories/宿舍室内与配套/学生宿舍_'+x+'.jpg')
  })
 }
 return {name:'第 '+(index+1)+' 层 · '+(index?'学生寝室':count===1?'洗衣吹风室':'洗衣吹风室与寝室'),rooms}
}
