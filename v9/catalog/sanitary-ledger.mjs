// Counts are re-created from the game kit + the number of synthetic exhibit contexts, not real room assignments.
export function sanitaryRows(T,{buildDormSuite,buildDormCatalogPrototype,DORM_ASSETS,visibleStats,disposeGroup,add},rooms){
 const cases=[['中性虚拟生活类型',rooms,{variant:'student',washSuite:true}],['学生阳台A · 匿名游戏展项',1,{variant:'student',washSuite:true,balcony:{type:'student-a'}}],['学生阳台B · 匿名游戏展项',1,{variant:'student',washSuite:true,balcony:{type:'student-b'}}],['教师匿名展项',1,{variant:'teacher',washSuite:false,balcony:{type:'teacher'}}]];
 const audit={contexts:[],totalConfigured:0,neverRealAssignments:true},src='v9/dorm/sanitary.mjs + v9/dorm/suite.mjs + v9/dorm/tour.mjs';const available=Object.entries(DORM_ASSETS).filter(([p])=>p.startsWith('sanitary-'));
 for(const [part,a]of available){const g=buildDormCatalogPrototype(T,part),z=visibleStats(g);if(!z.triangles)throw Error('卫浴没有同源几何 '+part);disposeGroup(g)}
 for(const [scene,n,opts]of cases){
  const f=buildDormSuite(T,opts),count={};if(f.features.sanitary==null&&opts.washSuite)throw Error('学生样板缺已启用卫浴');f.group.traverse(o=>{const k=o.userData.catalogAsset?.key;if(k?.startsWith('dorm.sanitary.'))count[k]=(count[k]||0)+1});
  const cf=opts.washSuite;if((count['dorm.sanitary.module']||0)!==+cf){if(cf&&f.features.sanitary&&!count['dorm.sanitary.module'])count['dorm.sanitary.module']=1;else throw Error('卫生单元与游戏返回不一致')}
  if(!cf&&Object.values(count).some(x=>x))throw Error('教师样板不应含未核学生卫浴');
  const essential={module:1,basin:1,shower:1,squat:1,drain:1,door:2};for(const [key,unit]of Object.entries(essential))if((count['dorm.sanitary.'+key]||0)!==(cf?unit:0))throw Error('卫生原型计数异常 '+key+' '+JSON.stringify(count));
  audit.contexts.push({family:scene,virtualContexts:n,countsPerContext:count});if(cf)audit.totalConfigured+=n;
  for(const [part,a]of available){const per=count[a.key]||0;if(!per)continue;const category=part==='sanitary-module'?'room':/door|partition|wall/.test(part)?'envelope':'facility';const notes=part==='sanitary-module'?'干区洗漱，淋浴与厕间分开。位置、大小与连接方式是游戏设计。':part==='sanitary-drain'?'照片中的室外排水沟只证明该类构件存在；淋浴间地漏样式及摆位是游戏设计。':part==='sanitary-door'?'每套游戏单元两扇门；照片可辨两个分间，不视作实测门型。':/mirror|partition|wall|light|flush/.test(part)?'游戏辅助配件或墙体，外形尺寸、位置及封装方式是美术设计。':'仅以公开类型照片对比相应洁具，不实测尺寸或安装方位。';
  add(category,a.key,a.title,per*n,scene,src,{unit:part==='sanitary-door'?'扇':part==='sanitary-module'?'套':'件',level:'可加载的游戏配置（非同时在场）',geometryVariant:a.geometryVariant,materialVariant:a.materialVariant,countMode:'同源模型每套实数 × 匿名游戏场景配置数，教师0；不是现实房间/住户统计',hint:{type:'dorm-prototype',part},note:'每套 '+per+'，本类 '+n+' 个游戏配置。'+notes})}
  disposeGroup(f.group);
 }return audit;
}