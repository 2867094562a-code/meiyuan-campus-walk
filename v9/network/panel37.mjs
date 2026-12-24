// One local, ephemeral, plain-text view per live game client. No storage or telemetry.
export function mountChat37(mp,mount=document.body,canTalk=()=>true){
 const pane=document.createElement('div');pane.id='campusChat37';pane.hidden=true;
 const root=pane.attachShadow({mode:'open'});(mount||document.body).append(pane);
 root.innerHTML=`<style>
 :host{--white:#f7fbf5;--aqua:#adede0;box-sizing:border-box;position:fixed;z-index:72;left:max(16px,env(safe-area-inset-left,0px));bottom:max(7.2vh,calc(env(safe-area-inset-bottom,0px) + 14px));font:14px/1.48 system-ui,"Microsoft YaHei",sans-serif;color:var(--white);pointer-events:auto;user-select:none;-webkit-tap-highlight-color:transparent}
 [hidden],:host([hidden]){display:none!important}*{box-sizing:border-box}
 button,input{font:inherit;border:0;min-height:40px;padding:7px 12px;touch-action:manipulation}
 button{color:inherit;border-radius:10px;cursor:pointer;background:#ffffff13}
 button:focus-visible,input:focus-visible{outline:2px solid var(--aqua);outline-offset:2px}
 #open{display:flex;gap:9px;align-items:center;letter-spacing:.04em;border:1px solid #d3efe439;background:#122c32ed;box-shadow:0 6px 16px #0a1b201f}
 svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-linejoin:round;stroke-linecap:round;stroke-width:1.6}
 kbd{font:12px system-ui;padding:1px 5px;border:1px solid #acc6bc6e;border-radius:4px;color:#d1e3dc}
 #unread{padding:0 6px;background:var(--aqua);color:#152f33;border-radius:12px;font-size:12px;font-variant-numeric:tabular-nums}
 section{display:flex;flex-direction:column;width:min(354px,calc(100vw - 32px));max-height:min(474px,75dvh);min-height:min(280px,62dvh);padding:0 13px 11px;border-radius:17px;border:1px solid #f3faef30;background:#102a30f5;box-shadow:0 12px 42px #041d2540}
 header,footer,form{display:flex;align-items:center;gap:9px}header{justify-content:space-between;border-bottom:1px solid #ecfcf323;min-height:51px}
 h2{font:600 16px/1.3 system-ui;margin:0;letter-spacing:.05em}
 #close{background:transparent;display:flex;align-items:center;font-size:13px;gap:6px;color:#c6e7e1}
 #log{overflow:auto;overscroll-behavior:contain;touch-action:pan-y;flex:auto;max-height:31dvh;min-height:50px;scrollbar-width:thin;scrollbar-color:#dff5ee33 transparent;padding:12px 3px 8px 0;user-select:text}
 #log:empty::before{content:"从一句问候开始吧。";display:block;padding:18px 0;color:#bbd4ce;font-size:13px}
 article,#unread{animation:float37 210ms ease-out both}
 article{margin:0 0 11px;overflow-wrap:anywhere}
 article b{display:block;font-size:12px;font-weight:500;letter-spacing:.04em;color:#c9ddd8}
 article em{display:block;margin:4px 0 0;padding:7px 11px;width:fit-content;max-width:94%;border-radius:3px 12px 12px;background:#ffffff13;white-space:pre-wrap;font-style:normal;line-height:1.55}
 article[own] b{color:var(--aqua);text-align:right}article[own] em{border-radius:12px 3px 12px 12px;margin-left:auto;color:#133937;background:#c3f2dd}
 form{padding-top:8px}input{display:block;min-width:0;flex:1;background:#f4f9f4;color:#102b31;user-select:text;border-radius:10px;font-size:16px;touch-action:auto}
 #send{background:var(--aqua);color:#102b31;font-weight:650;min-width:62px}
 footer{font-size:12px;color:#aacac5;padding-top:8px;justify-content:space-between}
 #note[warn]{color:#ffd4a3}#chars{white-space:nowrap;font-variant-numeric:tabular-nums}
 @keyframes float37{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
 @media (max-width:650px),(pointer:coarse){
 :host{bottom:auto;top:max(135px,calc(132px + env(safe-area-inset-top,0px)));left:max(13px,env(safe-area-inset-left,0px))}
 :host([expanded]){top:var(--chat-y,86px);bottom:auto;left:max(12px,env(safe-area-inset-left,0px))}
 section{width:min(360px,calc(100vw - 24px));max-height:var(--chat-h,64dvh);min-height:min(264px,var(--chat-h,64dvh));padding:0 12px 9px}
 #open{min-height:44px;font-size:13px}kbd{display:none}button,input{min-height:44px}#log{max-height:30dvh}header{min-height:46px}
 }
 @media (max-height:430px){:host{top:12px;bottom:auto}section{min-height:0;max-height:var(--chat-h,85dvh)}#log{min-height:26px}header{min-height:43px}footer{padding-top:4px}#open{min-height:36px}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style>
 <button id="open" type="button" aria-label="打开房间聊天" aria-expanded="false" aria-controls="talk"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 14.5H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1h-6L6 18v-3.5ZM6 7h8M6 10.5h5"/></svg>房间聊天<kbd>T</kbd><span id="unread" hidden></span></button>
 <section id="talk" aria-label="房间聊天" hidden>
 <header><h2>房间聊天</h2><button type="button" id="close">收起 <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></button></header>
 <div id="log" role="log" aria-live="polite" aria-relevant="additions"></div>
 <form autocomplete="off"><input id="msg" type="text" maxlength="480" placeholder="和旅伴说句话" enterkeyhint="send" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="聊天内容，最多120字"><button id="send" type="submit">发送</button></form>
 <footer><span id="note" role="status"></span><span id="chars">0 / 120</span></footer>
 </section>`;
 const $=k=>root.getElementById(k),open=$('open'),close=$('close'),panel=$('talk'),field=$('msg'),log=$('log'),note=$('note'),count=$('chars'),badge=$('unread');
 let unread=0,ime=false,active=false;
 const redraw=()=>{badge.hidden=!unread;badge.textContent=unread>99?'99+':String(unread)};
 const message=(why='')=>{note.textContent=why||'仅本房间可见 · 离开后清空';note.toggleAttribute('warn',!!why)};
 function input(){const n=[...field.value.normalize('NFKC')].length;count.textContent=n+' / 120';message(n>120?'最多输入 120 个字':'')}
 function adjust(){
  if(panel.hidden)return;
  const vv=window.visualViewport,H=vv?.height||window.innerHeight,y=vv?.offsetTop||0;
  const top=H>550?Math.min(134,H*.16):7;
  pane.style.setProperty('--chat-y',(top+y)+'px');pane.style.setProperty('--chat-h',Math.max(128,H-top-16)+'px')
 }
 function expand(b){
  b=!!b&&active&&!document.body.classList.contains('photo32');
  if(b===!panel.hidden)return;
  open.hidden=b;panel.hidden=!b;pane.toggleAttribute('expanded',b);open.setAttribute('aria-expanded',String(b));
  window.dispatchEvent(new CustomEvent('campus-chat-active',{detail:b}));
  if(b){
   if(document.pointerLockElement)document.exitPointerLock();
   adjust();unread=0;redraw();input();log.scrollTop=log.scrollHeight;field.focus({preventScroll:true})
  }else{ime=false;root.activeElement?.blur();field.blur()}
 }
 function reset(){active=false;expand(false);pane.hidden=true;field.value='';input();log.replaceChildren();unread=0;redraw()}
 function status(x){if(x.room&&['ready','connected'].includes(x.state)){active=true;pane.hidden=false;return}reset()}
 function receive(row){
  if(!row)return reset();
  const {self,author,number,text}=row,a=document.createElement('article'),who=document.createElement('b'),line=document.createElement('em');
  const follow=log.scrollHeight-log.scrollTop-log.clientHeight<44||self;
  who.textContent=self?'我':(number?'旅伴 '+number:'房主')+' · '+author;
  line.textContent=text;a.toggleAttribute('own',self);a.append(who,line);log.append(a);
  while(log.childElementCount>60)log.firstElementChild.remove();
  if(panel.hidden&&!self){unread++;redraw()}else if(follow)log.scrollTop=log.scrollHeight
 }
 function key(e){
  if(!active||e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
  if(!panel.hidden&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();expand(false);return}
  if(panel.hidden&&e.code==='KeyT'&&canTalk()&&!e.composedPath().some(el=>el?.isContentEditable||['INPUT','SELECT','TEXTAREA'].includes(el?.tagName))){
   e.preventDefault();e.stopImmediatePropagation();expand(true)
  }
 }
 const unchat=mp.on('chat',receive),unstate=mp.on('status',status);status(mp.status());
 window.addEventListener('keydown',key,true);window.visualViewport?.addEventListener('resize',adjust);window.visualViewport?.addEventListener('scroll',adjust);window.addEventListener('resize',adjust);
 open.onclick=()=>expand(true);close.onclick=()=>expand(false);
 field.addEventListener('input',input);field.addEventListener('compositionstart',()=>ime=true);field.addEventListener('compositionend',()=>ime=false);
 root.querySelector('form').onsubmit=e=>{
  e.preventDefault();if(ime)return;const err=mp.post(field.value);
  if(err){message(err);return}
  field.value='';input();field.focus({preventScroll:true})
 };
 for(const type of ['keydown','keyup','keypress','pointerdown','pointerup','pointermove','click','touchstart','touchmove','wheel'])root.addEventListener(type,e=>e.stopPropagation());
 return{close:()=>expand(false),dispose(){
  reset();unchat();unstate();window.removeEventListener('keydown',key,true);
  window.visualViewport?.removeEventListener('resize',adjust);window.visualViewport?.removeEventListener('scroll',adjust);window.removeEventListener('resize',adjust);pane.remove()
 }}
}
