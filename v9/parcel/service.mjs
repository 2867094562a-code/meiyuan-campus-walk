import {fitParcelRoof45} from '../../parcelRoof45.mjs';
// V9 additive fictional free parcel counter. No package APIs, payments, account, storage or external calls.
import {createParcelStation} from './station.mjs';
const FLOOR=.0445,TOP=3.49,UNDER=3.31;const R=.30;
export async function loadParcelLocation(){const res=await fetch(new URL('./location.json',import.meta.url));if(!res.ok)throw Error('本地快递站标注未加载');return res.json()}
// Keep the approved straight guide and its center/orientation; its freehand reference is a second rim,
// not a replacement for the straight placement. This derivation uses only the two image scales
// and the registered four-corner correspondences in location.json, with no extra fetch.
function fitSketch(mark){
 const base=mark.basePolygonPx,world=mark.gamePolygonXZ,up=mark.userPolygonPx;if(base?.length!==4||world?.length!==4||!(up?.length>4))return {mark,scale:1,derived:false};
 const A=base[0],B=base[1],C=base[3],X=world[0],Y=world[1],Z=world[3],ex=B[0]-A[0],ez=B[1]-A[1],fx=C[0]-A[0],fz=C[1]-A[1],det=ex*fz-ez*fx;if(Math.abs(det)<1e-6)throw Error('直线站点框无法对齐到手绘图');
 const free=up.map(([x,z])=>{x=x*mark.baseImagePixels[0]/mark.userPixels[0]-A[0];z=z*mark.baseImagePixels[1]/mark.userPixels[1]-A[1];const u=(x*fz-z*fx)/det,v=(ex*z-ez*x)/det;return [X[0]+u*(Y[0]-X[0])+v*(Z[0]-X[0]),X[1]+u*(Y[1]-X[1])+v*(Z[1]-X[1])]});
 const cc=mark.gameCenterXZ;let xx=0,xz=0,zz=0;for(const v of world){const x=v[0]-cc[0],z=v[1]-cc[1];xx+=x*x;xz+=x*z;zz+=z*z}
 const th=.5*Math.atan2(2*xz,xx-zz),co=Math.cos(th),si=Math.sin(th),e=mark.gameRectEstimate;
 const inside=(pt,arr)=>{let v=false;for(let i=0,j=arr.length-1;i<arr.length;j=i++){const a=arr[i],b=arr[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])v=!v}return v};
 const seg=(p,a,b)=>{let dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz)};
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const fits=s=>{const W=e.long*.88*s,D=e.short*.77*s,rect=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>[cc[0]+x*W/2*co-z*D/2*si,cc[1]+x*W/2*si+z*D/2*co]);if(!rect.every(p=>inside(p,free)))return false;
  for(let i=0;i<4;i++){let a=rect[i],b=rect[(i+1)%4];for(let k=0;k<free.length;k++){let c=free[k],d=free[(k+1)%free.length];if(cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0||Math.min(seg(a,c,d),seg(b,c,d),seg(c,a,b),seg(d,a,b))<.12)return false}}
  return true};
 let lo=.5,hi=1;if(fits(1))lo=1;else{if(!fits(lo))throw Error('原红圈与直边位置无法共同容纳游戏服务站');for(let k=0;k<20;k++){let m=(lo+hi)/2;if(fits(m))lo=m;else hi=m}}
 const scale=Math.floor(lo*1e5)/1e5;return {mark:{...mark,gameRectEstimate:{long:e.long*scale,short:e.short*scale}},scale,derived:true}
}
export function createParcelService({T,scene,S,mark,base=null,st=null,canInteract=()=>true,onPanelChange=()=>{}}={}){
 if(!T||!S||!Array.isArray(S.layout)||!mark?.isGameOnly)throw Error('需要现有游戏场景与用户快递站标注');
 const fit=fitSketch(mark),station=createParcelStation(T,scene,fit.mark,S.layout),{world,local,width:W,depth:D}=station,cache=new WeakMap();
 const types={
  '地坪':['floor','地面','快递站地坪'],'平顶':['roof','屋顶','快递站平顶'],'背墙':['rear-wall','墙体','快递站背墙'],'山墙':['end-wall','墙体','快递站端墙'],
  '门面立柱':['post','建筑构件','服务台立柱'],'招牌底板':['fascia','标识','招牌底板'],'游戏快递站牌':['sign','标识','校园快递服务站牌'],
  '取件台':['counter','服务家具','取件台面'],'台前板':['counter-front','服务家具','取件台前板'],'货架':['shelf','储物家具','包裹架层板'],
  '架柱':['rack-leg','储物家具','包裹架立柱'],'示范包裹':['box','游戏道具','游戏示范纸箱']};
 // In the headless geometry audit include the same sign plane; the browser adds its actual CanvasTexture in station.mjs.
 if(!station.group.children.some(m=>m.name==='游戏快递站牌')){const sign=new T.Mesh(new T.PlaneGeometry(Math.min(W*.62,6),.70),new T.MeshBasicMaterial({color:0x315b51,side:T.DoubleSide}));sign.name='游戏快递站牌';sign.position.set(0,2.95,D/2+.011);sign.userData.headlessGeometryOnly=true;station.group.add(sign)}
 const catalog=new Map();for(const m of station.group.children){if(!m.isMesh)continue;const row=types[m.name];if(!row)continue;
  const [kind,category,title]=row,par=m.geometry.parameters,geometryVariant=(m.geometry.type==='PlaneGeometry'?'plane':'box')+'/'+[par.width,par.height,par.depth].filter(Number.isFinite).map(v=>v.toFixed(4)).join('x');
  const materialVariant=(kind==='sign'?'station-sign-canvas-design':m.material.color?.getHexString()??'neutral'),key='v9/parcel/'+kind+'/'+geometryVariant+'/'+materialVariant;
  const a={key,title,category,geometryVariant,materialVariant};m.userData.catalogAsset=a;const old=catalog.get(key);if(old)old.instances++;else catalog.set(key,{...a,instances:1})
 }
 station.canopy45=fitParcelRoof45(T,S,station);
 let player=st,panel=false,held=false,live=true,view=null,lastKey='',note='';
 function possible(p,q,pad=1.6){const a=local(...p),b=local(...q);return !((Math.min(a[0],b[0])>W/2+pad)||(Math.max(a[0],b[0])< -W/2-pad)||(Math.min(a[1],b[1])>D/2+pad)||(Math.max(a[1],b[1])< -D/2-pad))}
 const onSlab=(p,pad=0)=>{const [x,z]=local(...p);return Math.abs(x)<=W/2+pad&&Math.abs(z)<=D/2+pad};
 function atReturn(p,pad){
  if(!station.canopy45)return false;
  const [x,z]=local(...p);
  return Math.abs(x)<W/2+pad&&z>=station.canopy45.edge(x)-pad&&z< -D/2
 }
 function parcelBlocked(p,y=0,h=1.72,r=R){if(y<TOP-.001&&y+h>UNDER+.002&&atReturn(p,r*.85))return true;
  if(!possible(p,p,r+.35))return false;if(station.blocked(p,y,h,r))return true;
  return y<TOP-.001&&y+h>UNDER+.002&&onSlab(p,r*.85)}
 function parcelSupport(p,y){if(!onSlab(p))return y>=TOP-.245&&atReturn(p,0)?TOP:-Infinity;return y>=TOP-.245?TOP:FLOOR}
 const countertops=station.colliders.filter(c=>c.type==='取件台');
 function nearest(s=player){
  if(!live||!s||!Number.isFinite(s.x)||!Number.isFinite(s.z)||!Number.isFinite(s.y)||s.y<-.32||s.y>.58)return null;
  const p=[s.x,s.z];if(!possible(p,p,2.4)||parcelBlocked(p,s.y,s.bodyHeight??1.72))return null;const [x,z]=local(...p);
  // Interaction is limited to the open entrance or the two sides of the front counter, never through rear/end walls.
  const aisle=Math.min(W/12,2.0),front=D/2;
  if(Math.abs(x)<=aisle&&z>=front-1.65&&z<=front+2.15)return {id:'parcel/front',type:'entrance',label:'校园快递站'};
  if(z>=front-2.25&&z<=front+1.25&&countertops.some(c=>Math.abs(x-c.x)<c.w/2+.60))return {id:'parcel/counter',type:'counter',label:'校园快递站'};
  return null
 }
 function state(){return {open:panel,carrying:held,sample:'纸样资料包',notice:'游戏演示件，不使用真实快递信息',fee:0}}
 function setPanel(v){const b=!!v;if(panel!==b){panel=b;onPanelChange(b)}}
 function interact(s=player,action='view'){
  if(action==='close'){setPanel(false);paint(s);return {ok:true,action,...state()}}
  if(!canInteract()||!nearest(s)){setPanel(false);paint(s);return {ok:false,reason:'不在游戏服务台范围'}}
  if(action==='view'){setPanel(true);note=held?'已领取演示资料包，可在此归还。':'可以免费领取一份游戏演示件。'}
  else if(action==='pickup'){if(held)return {ok:false,reason:'already-held',...state()};held=true;setPanel(true);note='已领取：游戏纸样资料包。'}
  else if(action==='return'){if(!held)return {ok:false,reason:'not-held',...state()};held=false;setPanel(true);note='演示件已归还。'}
  else return {ok:false,reason:'unknown-action'};
  paint(s);return {ok:true,action,...state()}
 }
 function wrapPhysics(phy){if(!phy)return null;if(cache.has(phy))return cache.get(phy);
  const blocked=(p,y=0,h=1.72)=>parcelBlocked(p,y,h)||phy.blocked(p,y,h),support=(p,y)=>Math.max(phy.support(p,y),parcelSupport(p,y));
  function move(s,dx,dz,air){
   if(!dx&&!dz)return s;const f=air&&phy.airMove?'airMove':'move',p=[s.x,s.z],q=[s.x+dx,s.z+dz];
   if(!possible(p,q,1.1)&&!atReturn(p,1.1)&&!atReturn(q,1.1)){phy[f](s,dx,dz);return s}
   const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.10)),sx=dx/n,sz=dz/n;
   const tryStep=(x,z)=>{if(!x&&!z)return false;const tmp={...s};phy[f](tmp,x,z);if(Math.hypot(tmp.x-s.x,tmp.z-s.z)<.000001)return false;
    const p=[tmp.x,tmp.z],y=air?s.y:Math.max(tmp.y,parcelSupport(p,s.y));if(!air&&y>s.y+.245||parcelBlocked(p,y,s.bodyHeight??1.72))return false;
    s.x=tmp.x;s.z=tmp.z;if(!air)s.y=y;return true};
   for(let i=0;i<n;i++)if(!tryStep(sx,sz)){tryStep(sx,0);tryStep(0,sz)}return s
  }
  const ret={...phy,blocked,support,move:(s,x,z)=>move(s,x,z,false),airMove:(s,x,z)=>move(s,x,z,true)};cache.set(phy,ret);cache.set(ret,ret);return ret
 }
 function paint(s=player,show=true){if(!view)return;const ok=show&&canInteract()&&!!nearest(s);if(!ok&&panel)setPanel(false);
  const key=[ok,panel,held,note].join('|');if(lastKey===key)return;lastKey=key;view.host.hidden=!ok;view.open.hidden=panel;view.p.hidden=!panel;
  view.msg.textContent=note;view.take.textContent=held?'归还演示件':'免费模拟取件';view.inv.textContent=held?'随身游戏物品：纸样资料包':'尚未领取游戏物品';}
 function mountUI(container){if(view||!container?.ownerDocument)return false;
  const doc=container.ownerDocument,host=doc.createElement('div'),root=host.attachShadow({mode:'open'});host.hidden=true;host.style.cssText='position:fixed;left:50%;bottom:max(6rem,18vh);transform:translateX(-50%);z-index:45;pointer-events:auto';
  root.innerHTML='<style>button,section{font:600 14px system-ui,sans-serif}button{border:1px solid #61786b;border-radius:8px;padding:9px 12px;background:#eef4eb;color:#23483e;cursor:pointer}section{width:min(245px,70vw);background:#f2f4e9;color:#1e453c;border:1px solid #829484;border-radius:10px;padding:13px;box-shadow:0 4px 16px #0004}h3,p{margin:0 0 8px}small{display:block;margin:5px 0;color:#475e55}nav{display:flex;gap:8px;justify-content:space-between}[hidden]{display:none}</style><button data-open>查看校园快递站</button><section hidden aria-label="游戏快递站"><h3>校园快递站</h3><p data-msg aria-live="polite"></p><small data-inv></small><small>游戏演示，无需快递单号或付款。</small><nav><button data-take>免费模拟取件</button><button data-close>关闭</button></nav></section>';
  const q=s=>root.querySelector(s);view={host,open:q('[data-open]'),p:q('section'),take:q('[data-take]'),msg:q('[data-msg]'),inv:q('[data-inv]')};container.append(host);
  for(const ev of ['pointerdown','pointerup','click','touchstart','touchmove','keydown','keyup'])root.addEventListener(ev,e=>e.stopPropagation());
  view.open.onclick=()=>interact(player,'view');view.take.onclick=()=>interact(player,held?'return':'pickup');q('[data-close]').onclick=()=>interact(player,'close');lastKey='';paint();return true
 }
 function trigger(s=player){if(!nearest(s)||!canInteract())return {ok:false};return interact(s,!panel?'view':held?'return':'pickup')}
 function update(s=player,show=true){player=s;if((!show||!nearest(s))&&panel)setPanel(false);paint(s,show)}
 function dispose(){if(!live)return;live=false;setPanel(false);view?.host.remove();view=null;
  station.group.traverse(obj=>{if(obj.name==='游戏快递站牌'){obj.material?.map?.dispose();obj.material?.dispose()}});station.canopy45?.deck.material.map?.dispose();station.canopy45?.deck.material.dispose();station.canopy45?.roof.material.dispose();station.dispose()}
 return {station,artFit:{scale:fit.scale,derivedFreehand:fit.derived},group:station.group,catalog:[...catalog.values()],phy:base?wrapPhysics(base):null,wrapPhysics,blocked:parcelBlocked,support:parcelSupport,nearest,state,interact,trigger,update,mountUI,dispose};
}
