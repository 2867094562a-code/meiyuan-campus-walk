import {makeStudio} from '../assets/studio.mjs'
const $=id=>document.getElementById(id),surface=$('stage'),params=new URLSearchParams(location.search);
let list=[],current=null,seq=0,studio=null,all=[];
// Keep both campus names and historical catalogue IDs. Only index existing models.
const campusNames65={"X02":"泳池东侧配套建筑（功能待核） 游泳池","X01":"礼园古宅（位置候选） 礼园古厝","L01":"图文中心 图书馆 图文信息中心","L02":"立言大礼堂 立言礼堂 学术礼堂","N13":"荔园餐厅 荔园食堂","C01":"桂园餐厅 桂园食堂","W01":"体育馆","W02":"体育场主看台","D01":"竹苑4号楼 男生宿舍","D02":"竹苑3号楼 男生宿舍","D03":"竹苑2号楼 男生宿舍","D04":"竹苑1号楼 男生宿舍","D05":"竹苑5号楼 男生宿舍","D06":"竹苑6号楼 男生宿舍","D07":"竹苑7号楼 男生宿舍","D08":"松苑7号楼 男生宿舍","D09":"松苑3号楼 男生宿舍","D10":"松苑2号楼 男生宿舍","D11":"松苑1号楼 男生宿舍","D12":"松苑6号楼 男生宿舍","D13":"松苑5号楼 男生宿舍","D14":"松苑4号楼 男生宿舍","D15":"梅苑4号楼 女生宿舍","D16":"梅苑3号楼 女生宿舍","D17":"梅苑2号楼 女生宿舍","D18":"梅苑1号楼 女生宿舍","N01":"兰苑3号楼 女生宿舍","N02":"兰苑2号楼 女生宿舍","N03":"兰苑4号楼 女生宿舍","N04":"兰苑1号楼 女生宿舍","N05":"兰苑5号楼 女生宿舍","N06":"菊苑4号楼 女生宿舍","N07":"菊苑5号楼 女生宿舍","N08":"菊苑3号楼 女生宿舍","N09":"菊苑6号楼 女生宿舍","N10":"菊苑2号楼 女生宿舍","N11":"菊苑7号楼 女生宿舍","N12":"菊苑1号楼 女生宿舍","D19":"楷苑教师宿舍","G01":"立德行政楼","D20":"楷苑教师宿舍","G02":"立德行政楼","D21":"楷苑教师宿舍","G03":"立德行政楼","G06":"立功培训楼","G07":"立功培训楼"};
const normalize65=s=>s.normalize('NFKC').toLocaleLowerCase('zh-CN').replaceAll('丽园','荔园').replaceAll('松原','松苑').replace(/\s+/g,'');
const alias65=x=>campusNames65[x.model?.id]||'';
const byName65=new WeakMap();
function indexed65(x){
 if(!byName65.has(x))byName65.set(x,normalize65([x.id,x.name,x.category,alias65(x)].join(' · ')));
 return byName65.get(x);
}
function clean(t){return t.replace(/（游戏实绘，非现场照片）|（实绘[^）]*）|游戏示意 · /g,'').replace('独立建筑游戏外观','独立建筑外观')}
const section=document.createElement('button');
 section.type='button';section.id='section66';section.hidden=true;
 $('next').after(section);
 function sectionLabel(){
  const s=studio.cutState();section.hidden=!s.available;
  section.setAttribute('aria-pressed',String(s.open));
  section.textContent=s.open?'显示顶板':'剖开顶板'
 }
 section.onclick=()=>{studio.cut(!studio.cutState().open);sectionLabel()};
async function show(row){
 if(!row)return;
 section.hidden=true;current=row;const tick=++seq;
 for(const el of $('list').children)el.classList.toggle('active',row.id===el.dataset.id);
 $('title').textContent=clean(row.name);$('meta').textContent='正在绘制…';
 const target=new URL(location.href);target.searchParams.set('id',row.id);target.searchParams.delete('type');history.replaceState(null,'',target);
 try{
  let resp;
  if(row.src){studio.cancel();resp={type:'swatch',image:row.src}}
  else resp=await studio.show(row.model,surface);
  if(!resp||tick!==seq)return;
  if(resp.type==='mesh')sectionLabel();
  const effect=resp.type==='effect',photo=resp.type==='swatch'||effect;
  if(photo){const u=new URL(resp.image,location.href);if(effect?!resp.image.startsWith('data:image/jpeg;base64,'):(u.origin!==location.origin||!u.pathname.startsWith('/modules/')&&!u.pathname.startsWith('/review/')))throw Error('invalid local image');const img=new Image();img.alt=row.name;img.src=u.href;surface.replaceChildren(img);await img.decode()}
  for(const id of ['in','out','reset','left','right'])$(id).disabled=photo;
  $('meta').textContent=row.category+'　·　'+(row.src||effect?'项目渲染图':photo?'项目原创程序材质':'拖动旋转，滚轮或双指缩放')+'　·　'+(row.note||'游戏示意，形制及尺寸待核');
  window.lastModel={id:row.id,ok:true,stats:resp.stats||null}
 }catch(e){if(tick!==seq)return;$('meta').textContent='该项尚未载入，可继续查看其他模型。';window.lastModel={id:row.id,ok:false,error:String(e)};console.warn(row.id,e)}
}
function move(i){
 let j=Math.max(0,list.indexOf(current));
 const row=list[(j+i+list.length)%list.length];if(!row)return;
 show(row);$('list').querySelector('.active')?.scrollIntoView({block:'nearest'})
}
function filter(start){
 const c=$('filter').value,search=$('query').value.normalize('NFKC').trim().split(/\s+/).filter(Boolean).map(normalize65);
 // Keep old component and ROOM links addressable. A building search
 // should not infer a room's purpose from an archived piece of furniture.
 const direct=search.length===1?search[0]:'';
 const seen=new Set();
 list=all.filter(x=>{
  if(c&&x.category!==c)return false;
  if(!search.length||direct===normalize65(x.id))return true;
  const bare=normalize65([x.id,x.name,x.category].join(' · '));
  if(!search.every(q=>{
   if(q==='信息中心')return x.model?.current66&&x.model.id==='L01'&&x.model.index===5;
   return (x.legacyPart66?bare:indexed65(x)).includes(q)
  }))return false;
  if(!x.model?.current66)return true;
  const key=x.model.id+'/'+x.model.index;
  if(seen.has(key))return false;
  seen.add(key);return true
 });
 if(search.length)list.sort((a,b)=>Number(!!a.legacyPart66)-Number(!!b.legacyPart66));
 $('total').textContent=list.length+' 项';const fragment=document.createDocumentFragment();
 for(const x of list){
  const el=document.createElement('button');el.dataset.id=x.id;el.textContent=clean(x.name);const k=document.createElement('small');k.textContent=x.category+'　·　'+x.id+(x.legacyPart66?'　·　历史样件':alias65(x)?'　·　'+alias65(x).split(' ')[0]:'');el.prepend(k);el.onclick=()=>show(x);fragment.append(el)
 }
 $('list').replaceChildren(fragment);
 if(list.length){show(list.find(x=>x.id===start)||list[0]);$('list').querySelector('.active')?.scrollIntoView({block:'nearest'})}
 else{section.hidden=true;$('title').textContent='没有找到对应模型';$('meta').textContent='请更换关键词或类别';studio.cancel();surface.replaceChildren();current=null;seq++}
}
try{
 all=await(await fetch('index.json')).json();
 for(const x of all)if(x.id==='EXTERIOR-X01'||x.id==='EXTERIOR-X02')x.name=x.model.id+' · '+alias65(x).split(' ')[0]+' · 独立建筑游戏外观';
 studio=await makeStudio($('parking'));studio.watch(surface);
 for(const c of new Set(all.map(x=>x.category)))$('filter').add(new Option(c,c))
 const category=params.get('type');if(category&&all.some(x=>x.category===category))$('filter').value=category;
 $('query').oninput=e=>{if(!e.isComposing)filter()};$('filter').onchange=()=>filter();
 $('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
 $('left').onclick=()=>studio.rotate(54,0);$('right').onclick=()=>studio.rotate(-54,0);
 $('out').onclick=()=>studio.zoom(1.21);$('in').onclick=()=>studio.zoom(.81);$('reset').onclick=()=>studio.reset();
 filter(params.get('id'));
 if(params.has('qa'))window.__book={all,show,get studio(){return studio}}
}catch(e){$('meta').textContent='未能载入本机模型库，请通过启动器打开。';console.error(e)}

