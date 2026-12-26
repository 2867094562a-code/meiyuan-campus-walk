import {fitShaft36} from './shaft36.mjs';
// Fictional in-game accessibility platforms; not a model of actual buildings or machinery.
// step() => true: this frame's player motion is owned here; do not also run the walking motor.
import {canRegisterGameLift,liftLabel} from './lift-policy.mjs';
export function createLiftSystem(T,scene,definitions=[],faceExit=null){
  const EPS=.0001,STAND=1.72,n=Math.hypot,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const xyz=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite),mix=(a,b,t)=>a+(b-a)*t;
  const cars=[],by=new Map(),skipped=[];let owner=null,lastSt=null,lastPhy=null,on=false,panel=null,
    caption=null,actions=null,signature='',lastNear=null,closed=false,renderClock=0;
  const active=new Set(),visual=new Set(),drawRadius=28;let assets=null;
  for(const d of definitions){
    if(!d||!d.id||!canRegisterGameLift(d.id)||by.has(d.id)||!xyz(d.center)||!xyz(d.exit)||!Array.isArray(d.floors)||
       d.floors.length<2||!d.floors.every((y,i,a)=>Number.isFinite(y)&&(!i||y>a[i-1]+.7))){
      skipped.push(d?.id??null);continue;
    }
    const dx=d.exit[0]-d.center[0],dz=d.exit[1]-d.center[1],dl=n(dx,dz);
    if(dl<.45||dl>5.5){skipped.push(d.id);continue;}
    const c={id:d.id,name:d.name||d.id,center:[...d.center],exit:[...d.exit],
      floors:[...d.floors],floorExits:(d.floorExits||[]).map(p=>xyz(p)?[...p]:null),
      fx:dx/dl,fz:dz/dl,d:dl,y:d.floors[0],level:0,goal:0,door:1,phase:'parked',
      path:[],pathIndex:0,stalled:0,cancelled:false,calls:0,trips:0,rides:0,
      cancellations:0,maxStepY:0,lastExit:null,reason:'',view:null};
    c.shaft=fitShaft36(T,scene,c);cars.push(c);by.set(c.id,c);
  }
  function asset(){
    if(assets)return assets;
    const mats=[0x3c7774,0xe6d6b2,0x446260,0xf1b354,0xbbd5cf].map(color=>new T.MeshStandardMaterial({color,roughness:.8,metalness:.06}));
    mats.push(...[0x5e6363,0xc6c6bc,0x465254,0xfef2cd,0x919d9b].map((color,i)=>new T.MeshStandardMaterial({color,roughness:i===4?.43:.66,metalness:i===4?.48:.12,emissive:i===3?0xffefcf:0,emissiveIntensity:i===3?1.15:0})));
    // Generic in-game finishes. Snapshot lighting comes from the final local relief;
    // door travel, lantern indication and the passenger remain dynamic.
    const brush=[],art=new Map();
    function built(label,metal,rough,light){
      const mat=new T.MeshStandardMaterial({color:0xe9eaea,metalness:metal,roughness:rough,emissive:0xfff5e9,emissiveIntensity:light});
      if(typeof document!=='undefined'){
        const map=new T.TextureLoader().load(new URL('../../data/car38-'+label+'.png',import.meta.url).href);
        map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
        brush.push(map);mat.map=map;mat.emissiveMap=map;
      }
      return mat
    }
    mats.push(built('satin',.48,.376,.21),built('door',.52,.393,.174),built('slab',.115,.7,.19),built('portal',.31,.46,.17),
      new T.MeshStandardMaterial({color:0xae946d,metalness:.55,roughness:.387,emissive:0x342916,emissiveIntensity:.29}),
      new T.MeshStandardMaterial({color:0x242f31,metalness:.26,roughness:.51}),
      new T.MeshStandardMaterial({color:0xd2c9b7,metalness:.27,roughness:.43,emissive:0x544938,emissiveIntensity:.37}),
      new T.MeshStandardMaterial({color:0xc1c8c9,metalness:.64,roughness:.32,emissive:0x413e39,emissiveIntensity:.44}));
    mats.push(built('fascia',.075,.72,.133));
    const type=(txt,large=false)=>{
      if(typeof document==='undefined')return mats[7];
      const key=txt+'/'+large;if(art.has(key))return art.get(key);
      const cv=document.createElement('canvas');cv.width=large?288:112;cv.height=112;
      const pen=cv.getContext('2d');
      pen.fillStyle='#141e20';pen.fillRect(0,0,cv.width,112);
      pen.lineWidth=5;pen.strokeStyle='#b49b68';
      if(!large){pen.beginPath();pen.arc(56,56,49,0,2*Math.PI);pen.stroke()}
      pen.fillStyle=large?'#ffdb8c':'#f0f2ee';pen.textAlign='center';pen.textBaseline='middle';
      pen.font=(large?'600 79px':'bold 61px')+' Arial';pen.fillText(txt,cv.width*.5,60,cv.width-12);
      const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=3;
      const face=new T.MeshBasicMaterial({map:tex,toneMapped:false});art.set(key,face);brush.push(tex);return face
    };
    return assets={leaves:[],box:new T.BoxGeometry(1,1,1),round:new T.CylinderGeometry(1,1,1,24),mats,type,brush,art};

  }
  function visualFor(c){
    if(c.view)return c.view;
    const a=asset(),root=new T.Group(),cab=new T.Group(),left=new T.Group(),right=new T.Group();
    root.name='V8/fictional-public-lift/'+c.id;root.position.set(c.center[0],0,c.center[1]);
    root.rotation.y=Math.atan2(c.fx,c.fz);root.add(cab);cab.add(left,right);
    const bo=(g,x,y,z,w,h,d,m)=>{const o=new T.Mesh(a.box,a.mats[m]);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;};
    // Full-height, moving shell. All sizes are virtual. The landing assembly is fixed in building space.
    const trim=(cat,ob)=>{ob.name='V36 lift / '+cat;return ob};
    const piece=(name,g,...args)=>trim(name,bo(g,...args));
    // In this game the static ground finish tops out at local +.012.
    // Continue with a 5 mm threshold lip and a flush, travelling stone insert.
    piece('floor',cab,0,-.042,0,1.84,.118,1.78,12);
    piece('roof',cab,0,2.216,0,1.84,.104,1.78,6);
    piece('back',cab,0,1.08,-.865,1.82,2.16,.08,10);
    const ht=c.floors.at(-1)-c.floors[0]+2.29,midY=c.floors[0]+ht*.5;
    for(const k of [-1,1]){

      piece('rail anchor',cab,k*.55,1.014,-.793,.043,.036,.064,17);
    }
    // The return panels and spandrel are on the outside of the same solid shaft.
    // Geometry is stopped at the existing landing envelope, never across a walking lane.
    for(let i=0;i<c.floors.length;i++){
      const y=c.floors[i],step=(c.floors[i+1]??(y+2.29))-y,mid=y+step*.5;
      piece('shaft back',root,0,mid,-.941,1.861,step,.087,18);
      for(const k of [-1,1]){
        piece('shaft sides',root,k*.971,mid,-.004,.083,step,1.85,18);
        piece('outer plinth',root,k*1.007,y+.076,-.004,.013,.152,1.849,15);
        piece('beaded return',root,k*1.005,y+1.124,.954,.011,2.247,.069,14);
        piece('outer hem',root,k*.877,y+.081,1.002,.261,.127,.014,15);
      }
      const span=step-2.24;
      piece('landing soffit',root,0,y+2.24+span/2,.952,2.021,span,.088,18);
      piece('shadow break',root,0,y+2.252,.998,2.008,.021,.008,15);
      if(span>.55){
        piece('header wash',root,0,y+2.301,.983,1.987,.051,.056,16);
        piece('header glow',root,0,y+2.277,.997,1.55,.012,.041,8);
        piece('upper joint',root,0,y+step-.137,.998,2.008,.012,.006,15);
        for(const k of [-1,1])piece('wall rail',root,k*.756,mid+1.12,1.000,.011,span,.009,16);
      }
      // Separate sill and car thresholds. Keep the gap under the leaves.
      piece('stationary sill',root,0,y+.0085,.944,1.48,.017,.103,17);
      piece('stationary track',root,0,y+.018,.912,1.469,.002,.011,15);
    }
    for(const k of [-1,1]){
      piece('wall',cab,k*.873,1.08,0,.074,2.16,1.66,10);
      for(const f of [-.55,k>0?.038:.46])piece('support',cab,k*.805,1.01,f,.071,.037,.03,7);
      piece('wall reveal',cab,k*.828,1.11,-.47,.014,2.04,.021,7);
      piece('skirt',cab,k*.825,.059,-.04,.025,.118,1.58,7);
      piece('jamb',cab,k*.802,1.085,.72,.17,2.17,.101,7);
      piece('ceiling lamp',cab,k*.50,2.146,-.02,.139,.035,1.24,8)
    }
    piece('header',cab,0,2.095,.755,1.78,.134,.104,7);
    const cylinder=(name,x,y,z,rad,length,axis,material)=>{
      const ob=new T.Mesh(a.round,material);
      ob.name='V38 / '+name;ob.position.set(x,y,z);ob.scale.set(rad,length,rad);
      if(axis==='x')ob.rotation.z=Math.PI/2;
      if(axis==='z')ob.rotation.x=Math.PI/2;
      cab.add(ob);return ob
    };
    // Inset ceiling cassette, shallow cove lighting, recessed kick plates, enclosed sills.
    piece('recessed ceiling',cab,0,2.143,-.051,.794,.031,1.434,15);
    piece('ceiling diffuser',cab,0,2.117,-.051,.723,.022,1.359,8);
    piece('rear skirting',cab,0,.062,-.811,1.661,.124,.028,15);
    for(const side of [-1,1]){
     piece('folded reveal',cab,side*.817,1.093,-.787,.034,1.942,.076,14);
     piece('floor border',cab,0,.018,side*.695,1.482,.002,.034,15);
     piece('floor border',cab,side*.758,.018,0,.034,.002,1.424,15);
     piece('sill',cab,0,.0185,side*.023+.801,1.398,.003,.031,17);
     piece('canopy bevel',cab,side*.696,2.124,-.03,.251,.062,1.533,16);
     piece('shadow joint',cab,side*.337,1.116,-.817,.012,1.968,.015,14);
     piece('light channel',cab,side*.729,2.092,-.029,.012,.009,1.402,8);
     piece('side panel line',cab,side*.832,1.11,.05,.013,1.932,.012,7);
     cylinder('tubular grab rail',side*.771,1.012,side>0?-.301:-.056,.0245,side>0?.864:1.35,'z',a.mats[17]);
     for(const dz of [-.55,side>0?.038:.46])cylinder('rolled flange',side*.829,1.012,dz,.043,.018,'x',a.mats[14]);
    }
    cylinder('rear grab rail',0,1.012,-.755,.0245,1.493,'x',a.mats[17]);
    const plaque=piece('back floor display',cab,0,1.664,-.806,.444,.172,.028,15);
    const insideFloor=piece('interior indicator',cab,0,1.662,-.789,.393,.137,.01,7);
    piece('button housing',cab,.82,1.31,.302,.032,.756,.228,17);
    piece('console inset',cab,.797,1.31,.302,.021,.69,.191,15);
    const keys=[];
    for(let n=0;n<Math.min(c.floors.length,12);n++){
      const y=1.143+.081*Math.floor((c.floors.length-1-n)/2),z=.258+.088*(n%2);
      const b=cylinder('round button',.778,y,z,.032,.024,'x',a.mats[17]);
      const f=piece('number key',cab,.764,y,z,.006,.046,.046,7);f.rotation.y=Math.PI;
      // A box face on the -X side has a different UV orientation. Use a shallow, turned front plate.
      f.scale.set(.044,.044,.005);f.rotation.y=-Math.PI/2;f.material=a.type(String(n+1));
      keys.push(b)
    }
    const rightInd=piece('side screen',cab,.782,1.535,.302,.178,.079,.006,7);
    rightInd.rotation.y=-Math.PI/2;
    const innerInd=piece('inner header display',cab,0,2.09,.689,.289,.098,.017,7);
    innerInd.rotation.y=Math.PI;
    const pane=(pair,yy,zz)=>{
     for(const [side,branch]of pair.entries()){
       const k=side===0?-1:1;
       const leaf=piece('sliding pair',branch,0,yy+1.027,zz,.701,2.00,.043,11);
       leaf.geometry=a.box.clone();a.leaves.push(leaf.geometry);
       const uv=leaf.geometry.getAttribute('uv'),orig=uv.array.slice();
       piece('safety edge',branch,-k*.338,yy+1.027,zz-.024,.022,1.996,.009,7);
       piece('folded door lip',branch,-k*.341,yy+1.027,zz+.023,.014,1.996,.006,17);
       const fine=piece('fine door inlay',branch,k*.221,yy+1.027,zz+(zz<.87?-.023:.023),.008,1.89,.005,14);
       // Render just the section remaining before the concealed pocket. Lock the brush UV to
       // the translating sheet so it never stretches. No protrusion through the lateral wall.
       branch.userData.slide38=amount=>{
         if(amount===branch.userData.last38)return;
         branch.userData.last38=amount;
         const travel=.351+.657*amount,trim=Math.max(0,travel+.3505-.915);
         branch.position.x=k*travel;
         const f=1-trim/.701;
         leaf.position.x=-k*trim*.5;
         leaf.scale.x=.701-trim;
         fine.visible=travel+.226<.913;
         const p=leaf.geometry.getAttribute('position'),n=leaf.geometry.getAttribute('normal');
         for(let i=0;i<uv.count;i++){
           if(n.getX(i)!==0)continue;
           const t=(p.getX(i)+.5)*f+(k===1?0:1-f);
           uv.setX(i,n.getZ(i)<0?1-t:t)
         }
         uv.needsUpdate=true
       };
     }
    };pane([left,right],0,.80);
    const lanterns=[];
    const stops=c.floors.map((y,index)=>{
      const frames=[new T.Group(),new T.Group()];root.add(...frames);
      for(const k of [-1,1]){
       piece('landing frame',root,k*.877,y+1.12,.961,.265,2.24,.072,13);
       piece('landing bronze reveal',root,k*.757,y+1.023,.999,.022,2.01,.012,14);
      }
      piece('lintel',root,0,y+2.14,.961,1.489,.20,.072,13);
      const display=piece('floor indicator',root,0,y+2.142,1.003,.347,.131,.021,7);lanterns.push(display);
      piece('floor call plate',root,.897,y+1.184,1.009,.144,.327,.026,15);
      const arrows=index===0?['▲']:index===c.floors.length-1?['▼']:['▲','▼'];
      for(const [j,mark] of arrows.entries()){
        const off=arrows.length===1?0:(.5-j)*.112;
        const call=piece('call icon',root,.897,y+1.184+off,1.027,.081,.081,.016,7);
        call.material=a.type(mark);
      }
      // Game segment plaque and fixed landing number stay readable when the cab is elsewhere.
      // Both fit the left reveal. Reuse one small ID texture throughout the shaft.
      const signed=/^[A-Z]\d\d$/.test(c.id);
      if(signed){
        piece('landing plaque rim',root,-.875,y+1.565,1.004,.183,.266,.014,14);
        piece('landing plaque',root,-.875,y+1.565,1.014,.173,.256,.008,15);
        const code=piece('game segment',root,-.875,y+1.648,1.022,.163,.065,.006,7);
        code.material=a.type(c.id,true);
      }
      piece('floor number',root,-.875,y+1.514,signed?1.022:1.002,.146,.146,.009,15).material=a.type(String(index+1));
      pane(frames,y,.893);return frames
    });
    // Merge the fixed enclosure by material. Buttons, lanterns and moving sheets stay separate.
    if(T.Float32BufferAttribute&&a.box.getIndex&&a.box.getIndex()){
      const byMat=new Map(),uv=a.box.attributes.uv,normal=a.box.attributes.normal,pos=a.box.attributes.position,idx=a.box.index.array;
      for(const o of root.children){
        if(o.geometry!==a.box||lanterns.includes(o)||o.rotation.y||o.rotation.x||o.rotation.z||a.mats.indexOf(o.material)<0)continue;
        if(!byMat.has(o.material))byMat.set(o.material,[]);byMat.get(o.material).push(o)
      }
      for(const [mat,parts]of byMat){
        if(parts.length<2)continue;
        const vertices=[],normals=[],tex=[],indices=[];
        for(const o of parts){
          const start=vertices.length/3;
          for(let j=0;j<pos.count;j++){
            vertices.push(pos.getX(j)*o.scale.x+o.position.x,pos.getY(j)*o.scale.y+o.position.y,pos.getZ(j)*o.scale.z+o.position.z);
            normals.push(normal.getX(j),normal.getY(j),normal.getZ(j));tex.push(uv.getX(j),uv.getY(j));
          }
          for(const k of idx)indices.push(start+k);root.remove(o)
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2));geo.setIndex(indices);
        geo.computeBoundingSphere();const batch=new T.Mesh(geo,mat);
        batch.name='V38 / fixed shaft panels / '+a.mats.indexOf(mat);batch.userData.count38=parts.length;
        root.add(batch);a.leaves.push(geo)
      }
    }
    scene?.add(root);c.view={root,cab,left,right,stops,keys,lanterns,insideFloor,rightInd,innerInd,readout:''};return c.view;
  }
  function draw(c){
    const v=visualFor(c);v.root.visible=true;v.cab.position.y=c.y;
    let nearest=0;for(let i=1;i<c.floors.length;i++)if(Math.abs(c.floors[i]-c.y)<Math.abs(c.floors[nearest]-c.y))nearest=i;
    const text=(c.phase==='moving'?(c.floors[c.goal]>c.y?'▲ ':'▼ '):'')+(nearest+1)+' F';
    const destination=c.phase==='closing'||c.phase==='moving'||c.phase==='opening'?c.goal:-1;
    if(v.readout!==text||v.destination!==destination){
     v.destination=destination;
     v.readout=text;const a=asset(),screen=a.type(text,true);
     for(const item of [...v.lanterns,v.insideFloor,v.rightInd,v.innerInd])item.material=screen;
     // The screen reports the present floor. The button rim marks the selected stop.
     v.keys.forEach((m,i)=>m.material=a.mats[i===destination?8:17])
    }
    const slide=(l,r,k)=>{l.userData.slide38(k);r.userData.slide38(k)};
    slide(v.left,v.right,c.door);
    v.stops.forEach(([l,r],i)=>slide(l,r,Math.abs(c.y-c.floors[i])<.002?c.door:0))
  }
  let planning=0;
  function blocks(p,y,height=1.72){
   if(planning)return false;
   const head=y+(Number.isFinite(height)&&height>0?height:1.72),r=.30,eps=.002;
   for(const c of cars){
    const dx=p[0]-c.center[0],dz=p[1]-c.center[1];
    if(Math.abs(dx)>2||Math.abs(dz)>2)continue;
    const z=dx*c.fx+dz*c.fz,x=Math.abs(dx*c.fz-dz*c.fx),f=c.floors;
    // Side and rear walls belong to the full shaft, including space between stops.
    if(head<=f[0]-.116||y>=f[f.length-1]+2.268||z<-.905-r||z>.997+r||x>1.011+r)continue;
    const jamb=z>.672-r&&x>.717-r;
    if(jamb)return true;
    if(x>.91+r)continue;
    if(z<.83+r&&(x>.836-r||z<-.825+r))return true;
    const atFloor=f.some(t=>Math.abs(t-c.y)<eps);
    const inside=y>=c.y-.085 && head<=c.y+2.164+eps;
    if(z>=.755-.067-r){
      // A floor and car door must both be aligned and clear over the body's full height.
      if(!atFloor||!inside||head>c.y+2.027+eps||x+r>.657*c.door+eps)return true;
    }else if(!inside)return true;
   }
   return false
  }
  function previewExits(c,i,phy){planning++;try{return exits(c,i,phy)}finally{planning--}}
  function syncVisual(st){
    if(!scene||!T?.Mesh)return;
    for(const c of [...visual])if(c!==owner&&n(st.x-c.center[0],st.z-c.center[1])>drawRadius+3){
      c.view.root.visible=false;visual.delete(c);
    }
    for(const c of cars)if(c===owner||(Math.abs(st.x-c.center[0])<drawRadius&&
       Math.abs(st.z-c.center[1])<drawRadius&&n(st.x-c.center[0],st.z-c.center[1])<drawRadius)){
      visual.add(c);draw(c);
    }
  }
  function stopMotion(st,action){
    st.vy=0;st.air=false;st.slideLeft=0;st.runTime=0;st.crouched=false;
    st.bodyHeight=STAND;st.eyeHeight=1.64;st.action=action;
  }
  function nearestFloor(c,y){
    let i=0;for(let j=1;j<c.floors.length;j++)if(Math.abs(c.floors[j]-y)<Math.abs(c.floors[i]-y))i=j;
    return Math.abs(c.floors[i]-y)<.30?i:-1;
  }
  function scan(st){
    if(!st||st.air||st.slideLeft>0||st.action==='坐下'||st.action==='就坐')return null;
    let best=null,sc=Infinity;
    for(const c of cars){
      const x=st.x-c.center[0],z=st.z-c.center[1];if(Math.abs(x)>6.4||Math.abs(z)>6.4)continue;
      const i=nearestFloor(c,st.y);if(i<0)continue;
      const ex=c.floorExits[i]||c.exit,d=n(st.x-ex[0],st.z-ex[1]),cc=n(x,z);
      if(d>1.38&&cc>1.10)continue;
      if(Math.min(d,cc)<sc){sc=Math.min(d,cc);best={c,i};}
    }
    return best;
  }
  function near(st){
    const a=owner?{c:owner,i:owner.level}:scan(st);return a?{id:a.c.id,name:a.c.name,floor:a.i,
      carFloor:a.c.level,phase:a.c.phase,canBoard:a.c.phase==='parked'&&a.i===a.c.level, riding:!!owner}:null;
  }
  const within=(c,x,z,phy)=>!phy.locate||phy.locate([x,z])?.id===c.id;
  function stand(c,p,y,phy){
    if(!within(c,p[0],p[1],phy))return null;
    const sy=phy.support(p,y+.005);
    return Number.isFinite(sy)&&Math.abs(sy-y)<.19&&!phy.blocked(p,sy,STAND)?sy:null;
  }
  function trace(c,from,targets,level,phy){
    const fy=c.floors[level],s={x:from[0],z:from[1],y:from[2],bodyHeight:STAND};
    if(stand(c,[s.x,s.z],fy,phy)==null)return null;
    for(const p of targets){
      if(stand(c,p,fy,phy)==null)return null;
      const x=s.x,z=s.z,len=n(p[0]-x,p[1]-z),k=Math.max(1,Math.ceil(len/.0325));
      for(let i=1;i<=k;i++){
        const xx=mix(x,p[0],i/k),zz=mix(z,p[1],i/k);phy.move(s,xx-s.x,zz-s.z);
        if(n(s.x-xx,s.z-zz)>.045||Math.abs(s.y-fy)>.19||!within(c,s.x,s.z,phy))return null;
      }
    }
    return targets.map(p=>[...p]);
  }
  function exits(c,level,phy){
    const fy=c.floors[level],sy=stand(c,c.center,fy,phy);if(sy==null)return null;
    const point=c.floorExits[level]||c.exit,dx=point[0]-c.center[0],dz=point[1]-c.center[1],ln=n(dx,dz)||1;
    const plist=[point],ux=dx/ln,uz=dz/ln;
    for(const k of [1,-1,2,-2])plist.push([point[0]+uz*.24*k,point[1]-ux*.24*k]);
    for(const r of [1.24,1.48,1.08])for(const ang of [0,.28,-.28,.56,-.56]){
      const si=Math.sin(ang),co=Math.cos(ang);plist.push([c.center[0]+r*(ux*co+uz*si),c.center[1]+r*(uz*co-ux*si)]);
    }
    for(const p of plist){
      const dist=n(p[0]-c.center[0],p[1]-c.center[1]);if(dist<.90||dist>5.5)continue;
      const path=trace(c,[c.center[0],c.center[1],sy],[p],level,phy);if(path)return path;
    }
    return null;
  }
  function outcome(ok,reason,c){return {ok,reason,id:c?.id,phase:c?.phase,riding:!!owner};}
  function pathStart(c,phase,path){c.phase=phase;c.path=path;c.pathIndex=0;c.stalled=0;active.add(c);}
  function op(c){c.phase='opening';active.add(c);}
  function closeTo(c,level){c.goal=level;c.phase='closing';active.add(c);}
  function board(st=lastSt,phy=lastPhy){
    if(closed||!st||!phy)return outcome(false,'not-ready');
    lastSt=st;lastPhy=phy;
    if(owner){if(owner.phase==='choosing'||owner.phase==='exit-blocked')return cancel();
      return outcome(false,'in-progress',owner);}
    const a=scan(st);if(!a)return outcome(false,'not-near');
    const {c,i}=a;
    if(!within(c,st.x,st.z,phy))return outcome(false,'outside-game-building',c);
    if(c.phase!=='parked')return outcome(false,c.goal===i?'called-already':'busy',c);
    if(!previewExits(c,i,phy)){c.reason='no-safe-landing';return outcome(false,c.reason,c);}
    c.reason='';c.cancelled=false;
    if(c.level!==i){c.calls++;closeTo(c,i);return outcome(true,'empty-car-called',c);}
    // Approach through the centre of the actual opening, also from beside a jamb.
    // Check each segment with the normal player physics, including the whole landing.
    const start=[st.x,st.z,st.y],landing=c.floorExits[i]||c.exit;
    const lateral=(st.x-c.center[0])*c.fz-(st.z-c.center[1])*c.fx;
    const forward=(st.x-c.center[0])*c.fx+(st.z-c.center[1])*c.fz;
    const jambClear=[landing[0]+lateral*c.fz,landing[1]-lateral*c.fx];
    let p=Math.abs(lateral)<.30?trace(c,start,[c.center],i,phy):null;
    if(!p&&forward<1.34&&Math.abs(lateral)>1.30)
      p=trace(c,start,[jambClear,landing,c.center],i,phy);
    if(!p)p=trace(c,start,[landing,c.center],i,phy);
    if(!p)p=trace(c,start,[c.center],i,phy);
    if(!p)return outcome(false,'no-board-path',c);
    owner=c;c.origin=start;c.boardPath=p;pathStart(c,'boarding',p);return outcome(true,'walking-into-car',c);
  }
  function select(i){
    const c=owner;if(!c||c.phase!=='choosing')return outcome(false,'not-choosing',c);
    if(!Number.isInteger(i)||i<0||i>=c.floors.length)return outcome(false,'invalid-floor',c);
    if(i===c.level)return cancel();
    if(!lastPhy||!previewExits(c,i,lastPhy)){c.reason='no-safe-landing';return outcome(false,c.reason,c);}
    c.reason='';c.cancelled=false;closeTo(c,i);return outcome(true,'destination-set',c);
  }
  function beginExit(c,phy){
    const s=lastSt,p=s&&[s.x,s.z,s.y],fy=c.floors[c.level];
    let path=null;
    if(p&&c.origin&&Math.abs(c.origin[2]-fy)<.19&&n(p[0]-c.origin[0],p[1]-c.origin[1])>.92){
      // Cancel through the same waypoints already reached. A diagonal back to
      // the initial position can catch the door edge and trap the player.
      const count=c.phase==='boarding'?c.pathIndex:Math.max(0,(c.boardPath?.length??1)-1);
      const reverse=(c.boardPath||[]).slice(0,count).reverse();
      path=trace(c,p,[...reverse,c.origin.slice(0,2)],c.level,phy);
    }
    const fallback=!path&&exits(c,c.level,phy);
    if(!path&&fallback&&p)path=trace(c,p,fallback,c.level,phy);
    if(!path){c.phase='exit-blocked';c.reason='no-safe-landing';active.delete(c);return false;}
    c.reason='';pathStart(c,'alighting',path);return true;
  }
  function cancel(){
    const c=owner;
    if(!c)return outcome(false,'not-aboard');
    if(!c.cancelled)c.cancellations++;c.cancelled=true;
    if(c.phase==='moving'){return outcome(true,'exit-on-arrival',c);}
    if(c.phase==='closing'){c.goal=c.level;op(c);return outcome(true,'reopening-at-current-floor',c);}
    if(c.phase==='boarding'||c.phase==='choosing'||c.phase==='exit-blocked'){
      return outcome(beginExit(c,lastPhy),'safe-exit-requested',c);
    }
    return outcome(true,'exit-on-arrival',c);
  }
  function walking(st,c,dt,phy){
    const tar=c.path[c.pathIndex],dx=tar[0]-st.x,dz=tar[1]-st.z,ds=n(dx,dz);
    const k=Math.min(1,dt*1.95/Math.max(ds,.00001));
    const x=st.x,z=st.z;stopMotion(st,c.phase==='boarding'?'进入轿厢':'走出轿厢');
    phy.move(st,dx*k,dz*k);
    if(n(st.x-x,st.z-z)<.1*dt&&ds>.045)c.stalled+=dt;else c.stalled=0;
    if(c.stalled>.65){
      if(c.phase==='boarding'&&stand(c,[st.x,st.z],c.floors[c.level],phy)!=null){
        owner=null;c.phase='parked';c.reason='board-path-obstructed';active.delete(c);stopMotion(st,'站立');
      }else{c.phase='exit-blocked';c.reason='no-safe-landing';active.delete(c);}
      return;
    }
    if(n(tar[0]-st.x,tar[1]-st.z)>.022)return;
    if(++c.pathIndex<c.path.length)return;
    if(c.phase==='boarding'){
      c.phase='choosing';c.goal=c.level;c.rides++;faceExit?.(Math.atan2(-c.fx,-c.fz));active.delete(c);stopMotion(st,'选择楼层');
    }else{
      if(stand(c,[st.x,st.z],c.floors[c.level],phy)==null||phy.blocked([st.x,st.z],st.y,STAND)){
        c.phase='exit-blocked';c.reason='no-safe-landing';active.delete(c);return;
      }
      c.lastExit=[st.x,st.y,st.z];c.phase='parked';c.cancelled=false;owner=null;
      active.delete(c);stopMotion(st,'站立');
    }
  }
  function tick(c,dt,st,phy){
    if(c.phase==='boarding'||c.phase==='alighting'){walking(st,c,dt,phy);return;}
    if(c.phase==='closing'){
      if(owner===c)stopMotion(st,'电梯关门');
      c.door=Math.max(0,c.door-dt/1.02);
      if(c.door<=EPS){
        c.door=0;c.fromY=c.y;c.startFoot=owner===c?st.y:null;c.elapsed=0;
        c.duration=Math.max(1.28,Math.abs(c.floors[c.goal]-c.y)/1.72+.80);c.phase='moving';
      }
      return;
    }
    if(c.phase==='moving'){
      c.elapsed=Math.min(c.duration,c.elapsed+dt);
      const u=c.elapsed/c.duration, eased=u*u*(3-2*u),old=c.y;
      c.y=mix(c.fromY,c.floors[c.goal],eased);c.maxStepY=Math.max(c.maxStepY,Math.abs(c.y-old));
      if(owner===c){stopMotion(st,'电梯运行中');st.y=c.startFoot+c.y-c.fromY;}
      if(u>=1){c.level=c.goal;c.trips++;op(c);}
      return;
    }
    if(c.phase==='opening'){
      if(owner===c)stopMotion(st,'到站开门');c.door=Math.min(1,c.door+dt/1.02);
      if(c.door>=1-EPS){
        c.door=1;if(owner===c)beginExit(c,phy);
        else{c.phase='parked';active.delete(c);}
      }
    }
  }
  function getState(id){
    const entry=c=>({id:c.id,shaft:c.shaft,name:c.name,phase:c.phase,level:c.level,goal:c.goal,floors:[...c.floors],
      y:c.y,door:c.door,center:[...c.center],exit:[...c.exit],occupied:c===owner,cancelPending:c.cancelled,
      calls:c.calls,rides:c.rides,trips:c.trips,cancellations:c.cancellations,maxStepY:c.maxStepY,
      lastExit:c.lastExit&&[...c.lastExit],lastReason:c.reason});
    if(id)return by.has(id)?entry(by.get(id)):null;
    return {total:cars.length,skipped:[...skipped],activeId:owner?.id??null,ownsMovement:!!owner,
      active:owner?entry(owner):null,near:lastNear,visibleCabins:visual.size,lifts:cars.map(entry)};
  }
  function mount(){
    if(typeof document==='undefined'||!document.body)return;
    panel=document.createElement('section');panel.className='v8-game-lift-panel';
    panel.setAttribute('aria-label','游戏电梯');panel.hidden=true;
    const style=document.createElement('style');style.textContent=
      '.v8-game-lift-panel{position:fixed;z-index:51;left:50%;bottom:max(92px,calc(env(safe-area-inset-bottom) + 78px));transform:translateX(-50%);width:max-content;max-width:min(350px,92vw);box-sizing:border-box;border:1px solid #9cae99;border-radius:12px;color:#f5f7ef;background:#173431ef;padding:7px 10px;font:600 13px/1.35 system-ui,sans-serif;pointer-events:auto;text-align:center}.v8-game-lift-panel[hidden]{display:none!important}.v8-game-lift-panel button{font:inherit;color:#163b36;background:#e1eee3;border:0;border-radius:7px;min-width:42px;min-height:42px;margin:3px;cursor:pointer}.v8-game-lift-panel button[disabled]{background:#35524d;color:#b3c1b5;cursor:default}.v8-game-lift-panel .v8-lift-buttons{max-height:min(29vh,160px);overflow:auto;touch-action:pan-y}.v8-game-lift-panel :focus-visible{outline:2px solid #ffd47d}';
    caption=document.createElement('div');caption.setAttribute('aria-live','polite');
    actions=document.createElement('div');actions.className='v8-lift-buttons';panel.append(style,caption,actions);
    document.body.appendChild(panel);panel.addEventListener('pointerdown',e=>e.stopPropagation());
    panel.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button[data-act]');if(!b||!on)return;
      const k=b.dataset.act;if(k==='board')board();else if(k==='cancel')cancel();else select(+k);refresh(lastSt,true);
    });window.addEventListener('keydown',key,true);
  }
  function key(e){
    if(!on||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.('input,select,textarea,[contenteditable=true]'))return;
    if(!owner&&!scan(lastSt))return;
    if(e.code==='KeyF')board();else if(owner&&e.code==='KeyX')cancel();
    else if(owner&&/^(?:Digit|Numpad)[1-9]$/.test(e.code))select(+e.code.slice(-1)-1);else return;
    e.preventDefault();e.stopPropagation();refresh(lastSt,true);
  }
  function refresh(st,force=false){
    if(!panel)return;
    const a=on&&st?near(st):null;lastNear=a;if(!a){panel.hidden=true;signature='';return;}
    const c=by.get(a.id), sig=[a.id,a.floor,c.level,c.goal,c.phase,c.reason,c.cancelled,!!owner].join('/');
    if(!force&&sig===signature)return;signature=sig;panel.hidden=false;actions.replaceChildren();
    const b=(label,act,disabled=false)=>{const el=document.createElement('button');el.type='button';el.textContent=label;
      el.dataset.act=String(act);el.disabled=disabled;actions.appendChild(el);};
    const floor=i=>String(i+1)+' 层',to=floor(c.goal);
    const stateText={boarding:'正在进入轿厢',choosing:'请选择楼层',closing:'正在关门',moving:'正在前往 '+to,
      opening:'到站，正在开门',alighting:'正在走出轿厢','exit-blocked':'出口暂被占用，可重试'};
    caption.textContent=liftLabel(c.id)+' · '+(stateText[c.phase]||floor(a.floor));
    if(!owner&&c.phase==='parked'&&!a.canBoard)caption.textContent+=' · 轿厢在 '+floor(c.level);
    if(owner&&c.phase==='choosing')caption.textContent+=' · 当前 '+floor(c.level);
    if(c.reason==='no-safe-landing')caption.textContent+=' · 该处没有可站立落点';
    if(c.cancelled&&c.phase==='moving')caption.textContent+=' · 到站安全退出';
    if(c.phase==='choosing'){
      for(let i=0;i<c.floors.length;i++)b(floor(i),i,i===c.level);b('退出 X','cancel');
    }else if(owner)b(c.phase==='exit-blocked'?'重试出口':'安全退出 X','cancel',c.phase==='alighting');
    else if(c.phase==='parked')b((a.canBoard?'乘入':'呼梯')+' F','board');
    else b('电梯运行中','board',true);
  }
  function step(st,dt,playing,phy){
    if(closed||!st||!phy)return false;lastSt=st;lastPhy=phy;on=!!playing;
    const had=!!owner;let elapsed=on&&Number.isFinite(dt)?clamp(dt,0,.15):0;
    // Frame spikes are subdivided, pause never advances the car or the passenger.
    while(elapsed>EPS){const d=Math.min(.032,elapsed);elapsed-=d;for(const c of active)tick(c,d,st,phy);}
    if(owner&&owner.phase==='choosing')stopMotion(st,'选择楼层');
    if(owner&&owner.phase==='exit-blocked')stopMotion(st,'等待安全出口');
    renderClock+=on&&Number.isFinite(dt)?Math.max(0,Math.min(dt,.15)):0;
    if(renderClock>=.20||owner&&!visual.has(owner)){syncVisual(st);renderClock=0;}
    for(const c of visual)if(active.has(c)||owner===c)draw(c);
    if(!panel)mount();refresh(st);return had||!!owner;
  }
  function dispose(){
    if(owner)return false;closed=true;
    panel?.remove();if(typeof window!=='undefined')window.removeEventListener('keydown',key,true);
    for(const c of cars)if(c.view)scene?.remove(c.view.root);
    if(assets){assets.box.dispose();assets.round.dispose();for(const g of assets.leaves)g.dispose();for(const a of assets.art.values())a.dispose();for(const tx of assets.brush)tx.dispose();for(const m of assets.mats)m.dispose();}
    active.clear();visual.clear();return true;
  }
  return {blocks,step,near,board,select,cancel,getState,ownsMovement:()=>!!owner,dispose};
}
