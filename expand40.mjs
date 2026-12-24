// Uses the browser's viewport. The renderer stays mounted throughout.
export function wireExpand40(doc){
 const page=doc.documentElement,buttons=Array.from(doc.querySelectorAll('button[data-expand40]'));
 if(!buttons.length||buttons[0].dataset.ready40)return;
 const active=()=>!!(doc.fullscreenElement||doc.webkitFullscreenElement);
 const enabled=()=>!!(page.requestFullscreen&&doc.fullscreenEnabled!==false||page.webkitRequestFullscreen&&doc.webkitFullscreenEnabled!==false);
 let failed=false,pending=false,timer;
 const fit=()=>page.classList.contains('viewport40');
 const note=doc.createElement('div');note.className='hint40';note.setAttribute('role','status');note.hidden=true;doc.body.append(note);
 function update(){
  if(active())page.classList.remove('viewport40');
  const label=active()?'退出全屏':fit()?'恢复显示':enabled()&&!failed?'全屏':'适配屏幕';
  for(const b of buttons){
   b.querySelector('span').textContent=label;b.setAttribute('aria-label',label);b.title=label;
   b.setAttribute('aria-pressed',String(active()||fit()));b.dataset.ready40='1'
  }
  requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))
 }
 function adapt(){
  page.classList.toggle('viewport40');
  note.textContent=fit()?'浏览器未开放全屏，已适配可用区域。':'已恢复常规视图。';
  note.hidden=false;clearTimeout(timer);timer=setTimeout(()=>note.hidden=true,2800);
 }
 async function toggle(e){
  e.stopPropagation();e.preventDefault();if(pending)return;pending=true;
  try{
   if(active())await (doc.exitFullscreen||doc.webkitExitFullscreen).call(doc);
   else if(fit()||failed||!enabled())adapt();
   else await (page.requestFullscreen||page.webkitRequestFullscreen).call(page)
  }catch{
   if(!active()){failed=true;adapt()}
   else{note.textContent='请使用浏览器的退出全屏操作。';note.hidden=false;clearTimeout(timer);timer=setTimeout(()=>note.hidden=true,2800)}
  }finally{pending=false;update()}
 }
 for(const b of buttons){b.addEventListener('click',toggle);b.addEventListener('pointerdown',e=>e.stopPropagation())}
 // Escape can first be claimed by the browser for pointer lock.
 // Handle the key if it reaches us. Never trap Escape or remount the canvas.
 doc.addEventListener('keydown',e=>{
   if(e.code!=='Escape'||e.repeat||pending||(!active()&&!fit()))return;
   if(e.target?.closest?.('input,textarea,select,[contenteditable="true"]')||
      doc.querySelector('dialog[open],#map:not([hidden])'))return;
   if(fit()){adapt();update();return}
   const leave=doc.exitFullscreen||doc.webkitExitFullscreen;
   if(!leave)return;
   try{Promise.resolve(leave.call(doc)).catch(()=>{}).finally(update)}catch{update()}
 },true);
 for(const type of ['fullscreenchange','webkitfullscreenchange'])doc.addEventListener(type,update);
 update()
}
