import {makeStudio} from '../assets/studio.mjs'
const $=id=>document.getElementById(id),surface=$('stage'),params=new URLSearchParams(location.search);
let list=[],current=null,seq=0,studio=null,all=[];
function clean(t){return t.replace(/（游戏实绘，非现场照片）|（实绘[^）]*）|游戏示意 · /g,'').replace('独立建筑游戏外观','独立建筑外观')}
async function show(row){
 if(!row)return;
 current=row;const tick=++seq;
 for(const el of $('list').children)el.classList.toggle('active',row.id===el.dataset.id);
 $('title').textContent=clean(row.name);$('meta').textContent='正在绘制…';
 const target=new URL(location.href);target.searchParams.set('id',row.id);target.searchParams.delete('type');history.replaceState(null,'',target);
 try{
  let resp;
  if(row.src){studio.cancel();resp={type:'swatch',image:row.src}}
  else resp=await studio.show(row.model,surface);
  if(!resp||tick!==seq)return;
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
 const c=$('filter').value,search=$('query').value.trim().toLowerCase();
 list=all.filter(x=>(!c||x.category===c)&&(!search||(x.id+' '+x.name+' '+x.category).toLowerCase().includes(search)));
 $('total').textContent=list.length+' 项';$('list').replaceChildren();
 for(const x of list){
  const el=document.createElement('button');el.dataset.id=x.id;el.textContent=clean(x.name);const k=document.createElement('small');k.textContent=x.category+'　·　'+x.id;el.prepend(k);el.onclick=()=>show(x);$('list').append(el)
 }
 if(list.length){show(list.find(x=>x.id===start)||list[0]);$('list').querySelector('.active')?.scrollIntoView({block:'nearest'})}
 else{$('title').textContent='没有找到对应模型';$('meta').textContent='请更换关键词或类别';studio.cancel();surface.replaceChildren();current=null;seq++}
}
try{
 all=await(await fetch('index.json')).json();studio=await makeStudio($('parking'));studio.watch(surface);
 for(const c of new Set(all.map(x=>x.category)))$('filter').add(new Option(c,c))
 const category=params.get('type');if(category&&all.some(x=>x.category===category))$('filter').value=category;
 $('query').oninput=() => filter();$('filter').onchange=()=>filter();
 $('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
 $('left').onclick=()=>studio.rotate(54,0);$('right').onclick=()=>studio.rotate(-54,0);
 $('out').onclick=()=>studio.zoom(1.21);$('in').onclick=()=>studio.zoom(.81);$('reset').onclick=()=>studio.reset();
 filter(params.get('id'));
 if(params.has('qa'))window.__book={all,show,get studio(){return studio}}
}catch(e){$('meta').textContent='未能载入本机模型库，请通过启动器打开。';console.error(e)}

