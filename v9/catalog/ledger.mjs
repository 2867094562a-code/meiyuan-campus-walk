// V9 visual asset ledger; compiled by the campus generators. No site geometry is created or altered.
const line=x=>String(x??'').replace(/[\x00-\x1F]/g,' ').slice(0,240);
const order=(a,b)=>a.localeCompare(b,'en',{numeric:true});
const finite=x=>Number.isInteger(x)&&x>=0;
export const categories={furniture:'家具',facility:'设备与设施',envelope:'墙门窗',room:'室内房型',exterior:'建筑外观',vegetation:'植被',road:'道路与地面',gate:'两处校门',landscape:'景观与水体',sport:'运动场地',parcel:'快递站',material:'材质',unclassified:'待归类'};
function tag(s){let h=2166136261;for(const v of String(s)){h=Math.imul(h^v.codePointAt(0),16777619)>>>0}return h.toString(36)}
const alias={door:'envelope',window:'envelope',wall:'envelope',chair:'furniture',table:'furniture',fixture:'facility',equipment:'facility',tree:'vegetation',plant:'vegetation',path:'road',ground:'road',building:'exterior',sports:'sport',courier:'parcel',express:'parcel','房门':'envelope','门':'envelope','窗':'envelope','墙体':'envelope','床桌组合':'furniture','座椅':'furniture','床':'furniture','桌':'furniture','生活类型空间':'room','服务家具':'furniture','储物家具':'furniture','游戏道具':'facility','地面':'road','屋顶':'envelope','建筑构件':'envelope','标识':'facility'};
export const canonicalCategory=c=>categories[c]?c:(alias[c]||null);
const uniq=a=>Array.from(new Set(a.filter(x=>x!==null&&x!==undefined&&x!==''))).sort(order);
const idFor=(cat,key)=>cat.toUpperCase()+'-'+String(key).normalize('NFKC').replace(/[^a-zA-Z0-9_\u2E80-\u9FFF-]+/g,'-').replace(/^-|-$/g,'');
function shape(row){return {id:row.id,key:row.key,title:row.title,category:row.category,unit:row.unit,level:row.level,status:row.status,count:row.count,countMode:row.countMode,geometryVariants:[...row.geos].sort(order),materialVariants:[...row.mats].sort(order),sizeVariants:[...row.sizes].sort(([a],[b])=>order(a,b)).map(([label,count])=>({id:row.id+'~S'+tag(label),label,count})),variants:[...row.variants].sort(([a],[b])=>order(a,b)).map(([k,v])=>({id:row.id+'~'+tag(k),geometry:v.g||null,material:v.m||null,count:v.n,hint:v.hint||null})),where:[...row.where].sort(([a],[b])=>order(a,b)).map(([scene,n])=>[scene,n]),sources:[...row.src].sort(order),notes:[...row.notes],objectHint:row.hint||null,capture:row.capture||null}}
export function createCatalog(meta={}){
 const db=new Map(),refs=new Map(), gaps=[];
 function add(f){if(!f||!canonicalCategory(f.category)||!f.key||!f.title)throw Error('构件必须有分类、源键与名称');f={...f,category:canonicalCategory(f.category)};const key=line(f.key),id=f.id||idFor(f.category,key),mode=f.countMode||'生成器实例';let r=db.get(id);
 if(!r){r={id,key,title:line(f.title),category:f.category,unit:line(f.unit||'件'),level:f.level||'构件',status:f.status||'已建',count:0,countMode:mode,geos:new Set(),mats:new Set(),sizes:new Map(),variants:new Map(),where:new Map(),src:new Set(),notes:new Set()};db.set(id,r)}
 if(r.key!==key||r.category!==f.category)throw Error('编号冲突 '+id);
 if(f.count===null){if(r.count===0)r.count=null}else if(f.count!==undefined){if(!finite(f.count))throw Error('无效计数 '+id);r.count=(r.count||0)+f.count;if(f.scene)r.where.set(line(f.scene),(r.where.get(line(f.scene))||0)+f.count)}
 if(f.present===true)r.status='已建';
 if(f.sizeVariant&&f.count>0){const k=line(f.sizeVariant);r.sizes.set(k,(r.sizes.get(k)||0)+f.count)}
 if((f.geometryVariant||f.materialVariant)&&f.count>0){const g=line(f.geometryVariant||''),m=line(f.materialVariant||''),k=JSON.stringify([g,m]),old=r.variants.get(k);if(old)old.n+=f.count;else r.variants.set(k,{g,m,n:f.count,hint:f.hint||null})}
 if(f.geometryVariant)r.geos.add(line(f.geometryVariant));if(f.materialVariant)r.mats.add(line(f.materialVariant));
 if(f.source)r.src.add(line(f.source));if(f.note)r.notes.add(line(f.note));if(f.hint&&!r.hint)r.hint=f.hint;if(f.capture?.verified)r.capture=f.capture;return id;
 }
 function reference(ref){if(!ref||!ref.key||!ref.title)throw Error('无效参照场景');if(refs.has(ref.key))throw Error('重复参照编号 '+ref.key);refs.set(ref.key,{key:line(ref.key),title:line(ref.title),kind:line(ref.kind||'室外'),building:line(ref.building||''),index:ref.index??null,uses:(ref.uses||[]).map(line),grade:line(ref.grade||'游戏概念'),status:line(ref.status||'待冻结取景'),note:line(ref.note||''),capture:ref.capture?.verified?ref.capture:null})}
 const issue=s=>{if(!gaps.includes(s))gaps.push(line(s))};
 function snapshot(){const assets=[...db.values()].map(shape).sort((a,b)=>order(a.id,b.id));const referenceScenes=[...refs.values()].sort((a,b)=>order(a.key,b.key));return {schema:'campus-art-ledger/1',meta:{...meta,usage:'虚拟美术/功能资产清点；楼层及场景不是现实平面或通行资料。'},categories,assets,referenceScenes,issues:gaps,totals:{rows:assets.length,built:assets.filter(a=>a.status==='已建').length,gaps:assets.filter(a=>a.status!=='已建').length,gameFloors:referenceScenes.filter(x=>x.kind==='游戏楼层').length,outdoorScenes:referenceScenes.filter(x=>x.kind==='室外').length}}}
 return {add,reference,issue,snapshot};
}
const labelMaterial=(m)=>Array.isArray(m)?m.map(labelMaterial).join('+'):m?[m.name||m.type,m.color?.getHexString?.(),m.map?.name||'',m.roughness,m.metalness,!!m.vertexColors].join('.'):'无材质';
export function visibleStats(root){
 let meshes=0,triangles=0,instances=0,vertices=0;const materials=new Set();
 root?.traverse?.(m=>{if(!m.isMesh||!m.geometry?.attributes?.position)return;const n=m.isInstancedMesh?m.count:1,sz=m.geometry.attributes.position.count,faces=(m.geometry.index?.count??sz)/3;meshes++;triangles+=Math.floor(faces)*n;vertices+=sz;instances+=n;materials.add(labelMaterial(m.material))});
 return {meshes,triangles,instances,vertices,materialSignatures:[...materials].sort(order)};
}
// Explicit metadata is authoritative. Do not mistake a collision box or an untagged
// merged vertex buffer for a furniture item. Nested finish pieces remain distinct families.
export function collectTagged(root,book,{scene='游戏场景',source='同源 THREE 场景'}={}){
 let tagged=0;root?.traverse?.(o=>{const a=o.userData?.catalogAsset;if(!a||!a.key||!a.title||!canonicalCategory(a.category))return;const g=visibleStats(o);if(g.triangles<1)return;
 const count=a.quantity??(o.isInstancedMesh?o.count:1);if(!finite(count)||!count)return;
 book.add({...a,count,scene,source,present:true,countMode:'实际标注的模型实例',geometryVariant:a.geometryVariant||null,materialVariant:a.materialVariant||null,hint:{type:'tagged-in-scene',key:a.key,scene},note:a.note||''});tagged++});return tagged;
}
export function prepareCaptureQueue(book){const s=typeof book.snapshot==='function'?book.snapshot():book;return {schema:'campus-capture-queue/1',generation:'仅在集成冻结后，由一个低负载游戏渲染器串行输出',assets:s.assets.filter(a=>a.status==='已建').map(a=>({id:a.id,subject:a.title,source:a.objectHint||null,status:a.objectHint?'待取景':'待挂接实际生成器'})),variants:s.assets.filter(a=>a.status==='已建'&&a.variants?.length>1).flatMap(a=>a.variants.map(v=>({id:v.id,parent:a.id,geometry:v.geometry,material:v.material,source:v.hint||a.objectHint,status:(v.hint||a.objectHint)?'待核对实物变体':'待挂接实际生成器'}))),references:s.referenceScenes.map(r=>({id:r.key,kind:r.kind,status:r.status,building:r.building,index:r.index}))}}
