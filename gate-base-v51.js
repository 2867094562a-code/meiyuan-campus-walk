// Public architectural whitebox; these are visitor-facing concepts, not measured installations.
export function addGates(S,{T,scene,bar,quad,tri}){
 function block(x,z,w,d,y,h,col){bar([x-w/2,z],[x+w/2,z],y,y+h,d,col)}
 function panel(x,z,y,w,h,word,col='#383d39',background='#f8f6e8',round=false){
 const canvas=document.createElement('canvas');canvas.width=round?256:1024;canvas.height=round?256:160;const k=canvas.getContext('2d'),W=canvas.width,H=canvas.height;k.fillStyle=background;k.fillRect(0,0,W,H);
 if(round){k.strokeStyle='#963a36';k.lineWidth=13;k.beginPath();k.arc(W*.5,H*.5,H*.437,0,Math.PI*2);k.stroke();k.lineWidth=3;k.beginPath();k.arc(W*.5,H*.5,H*.372,0,Math.PI*2);k.stroke()}
 k.fillStyle=col;k.textAlign='center';k.textBaseline='middle';k.font=(round?'600 102px':'600 87px')+' "Microsoft YaHei", sans-serif';k.fillText(word,W/2,H*.52,W*.92);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));mesh.position.set(x,y,z);scene.add(mesh)}
 function stripe(x,z,y,w,h,d,c){block(x,z,w,d,y,h,c)}
 for(const g of S.gates||[]) for(const p of g.art||[]){const {x,z,w,d,H,role}=p;
 if(role==='sign'){block(x,z,w,d,.04,H-.04,0xe1dccf);block(x,z,w+.18,d+.16,0,.15,0xc4b9a6);panel(x,z+d/2+.018,H*.54,w*.93,H*.73,'湄洲湾职业技术学院','#4c4441','#f4f0e4');}
 if(role==='stone'){block(x,z,w,d,0,H,0xb87a68);panel(x,z+d/2+.02,H*.59,1.35,1.35,'湄','#9c4540','#e7e1cf',true);}
 if(role==='kiosk'){block(x,z,w,d,0,H,0xcacbc2);stripe(x,z+.005,H-.17,w+.38,.21,d+.38,0xb9c4bd);stripe(x,z+d/2+.01,1.1,w*.78,1.03,.035,0x738e8f);stripe(x-w/2-.003,z,1.1,.04,1.01,d*.70,0x738e8f);block(x,z+d/2+.03,.06,.035,1.1,1.03,0xd2d8cd);panel(x,z+d/2+.032,H-.44,w*.71,.32,'校 园','#37544a','#dce2d8')}
 if(role==='sculpture'){const count=6;for(let j=0;j<=count;j++)block(x-w/2+w*j/count,z,.06,d*.76,0,H,0x82918b);for(const yy of [.23,.56,.87])stripe(x,z,yy,w,.042,.06,0xa8b3a9)}
 if(role==='marker'){block(x,z,w,d,0,H,0xacb8b3);stripe(x,z,H-.1,w+.02,.10,d+.02,0x70887c)}
 }}
