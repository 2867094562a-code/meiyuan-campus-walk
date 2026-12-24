export function createGuide({THREE:T,scene,data,mount,info}){
 const root=new T.Group();root.name='Public visitor guide • illustrative, metres';scene.add(root);
 let active=false,win=false,stage=0,visible=false,lastText='',lastCheck=null;
 const gates=data.stops.map(s=>[s[2],s[3]]),groups=[];
 for(const [i,seg] of data.segments.entries()){
  const strip=new T.Group();root.add(strip);groups.push(strip);
  for(const supported of [true,false]){
   const vv=[];for(let k=0;k<seg.line.length-1;k++){if(seg.known.includes(k)!==supported)continue;const a=seg.line[k],b=seg.line[k+1],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(!len)continue;const nx=-dz/len*.19,nz=dx/len*.19;
    for(let t=0;t<len;t+=supported?2.6:3.1){const u=Math.min(len,t+(supported?1.75:.86)),x=a[0]+t*dx/len,z=a[1]+t*dz/len,X=a[0]+u*dx/len,Z=a[1]+u*dz/len;vv.push(x+nx,.032,z+nz,X+nx,.032,Z+nz,X-nx,.032,Z-nz,x+nx,.032,z+nz,X-nx,.032,Z-nz,x-nx,.032,z-nz)}}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vv,3));geo.computeBoundingSphere();
   const mat=new T.MeshBasicMaterial({color:supported?0x4e8f74:0xa2855b,side:T.DoubleSide,transparent:true,opacity:.86,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});const mesh=new T.Mesh(geo,mat);mesh.userData.noCollision=true;strip.add(mesh);
  }
 }
 const btn=document.createElement('button');btn.type='button';btn.className='public-route-btn';mount.append(btn);
 const panel=document.createElement('aside');panel.className='public-route-panel';panel.innerHTML='<small>校园公共导览 · 约 '+(data.distance/1000).toFixed(2)+' km</small><strong></strong><span></span><em>棕色虚线为游览建议，不是实测道路。</em>';info.append(panel);
 const label=panel.querySelector('strong'),desc=panel.querySelector('span');
 function sync(){root.visible=active&&visible&&!win;groups.forEach((g,i)=>g.visible=stage===i+1);btn.hidden=!visible;btn.textContent=active?'收起导览':win?'再走一遍':'校园导览';btn.setAttribute('aria-pressed',String(active));panel.hidden=!visible||!active;}
 function reset(){stage=0;win=false;lastText='';lastCheck=null;sync()}
 function start(){if(win)reset();active=true;sync()}function stop(){active=false;sync()}
 function remaining(p,index){const line=data.segments[index].line;let best=Infinity,b=0,frac=0;for(let i=0;i<line.length-1;i++){const a=line[i],v=line[i+1],x=v[0]-a[0],z=v[1]-a[1],d2=x*x+z*z,f=Math.max(0,Math.min(1,((p.x-a[0])*x+(p.z-a[1])*z)/d2)),dist=Math.hypot(p.x-a[0]-f*x,p.z-a[1]-f*z);if(dist<best){best=dist;b=i;frac=f}}
 let d=best;for(let i=b;i<line.length-1;i++)d+=Math.hypot(line[i][0]-line[i+1][0],line[i][1]-line[i+1][1])*(i===b?1-frac:1);return [d,line[b+1]]}
 const state=()=>({visible,active,completed:win,next:win?null:stage,stops:data.stops.length,lastPosition:lastCheck});
 function update(p){if(!visible||!active||win)return state();lastCheck=[p.x,p.z];let to=gates[stage],d=Math.hypot(to[0]-p.x,to[1]-p.z);if(d<5){stage++;if(stage===gates.length){win=true;label.textContent='导览完成';desc.textContent='已抵达图文中心。收起导览后可以继续自由漫游。';sync();return state()}sync();to=gates[stage]}
 let [left,near]=stage?remaining(p,stage-1):[Math.hypot(to[0]-p.x,to[1]-p.z),to];
 const dir=['北','东北','东','东南','南','西南','西','西北'][(Math.round(Math.atan2(near[0]-p.x,p.z-near[1])/(Math.PI/4))+8)%8];
 let txt=(stage+1)+'/4 '+data.stops[stage][0]+' · '+dir+' · 约 '+Math.round(left)+' m';
 if(txt!==lastText){label.textContent=txt;desc.textContent=data.stops[stage][1];lastText=txt}return state()}
 btn.onclick=()=>active?stop():start();sync();
 return {start,stop,reset,update,getState:state,setVisible(v){if(visible!==!!v){visible=!!v;sync()}},dispose(){scene.remove(root);root.traverse(n=>{n.material?.dispose();n.geometry?.dispose()});btn.remove();panel.remove()}};
}