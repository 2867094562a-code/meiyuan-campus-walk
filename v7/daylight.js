// Locally drawn equirectangular sky, distant blocks and vegetation. No photo pixels.
const cache=new WeakMap();
export function applyDaylightReflection(T,r,root){
 let tex=cache.get(r);
 if(!tex){
  const c=document.createElement('canvas');c.width=512;c.height=256;
  const p=c.getContext('2d'),g=p.createLinearGradient(0,0,0,256);
  for(const [k,col]of [[0,'#3a699a'],[.28,'#75a7d3'],[.422,'#b3d0e6'],[.49,'#fcebd8'],[.52,'#849b8b'],[.58,'#526153'],[.74,'#a9a598'],[1,'#817973']])g.addColorStop(k,col);
  p.fillStyle=g;p.fillRect(0,0,512,256);
  let seed=261221;
  const rand=()=>(seed=1664525*seed+1013904223>>>0)/4294967296;
  for(let x=-10;x<512;){
   const y=101+25*rand(),w=5+rand()*22;
   p.fillStyle=['#797369','#8c756d','#7891a0','#5e7580','#9d998a'][Math.floor(rand()*5)];
   p.fillRect(x,y,w,139-y);p.fillStyle='#3d5869';
   for(let z=y+1;z<132;z+=3.5)p.fillRect(x+1,z,w-2,1.5);x+=w+2+rand()*6;
  }
  for(let i=0;i<540;i++){
   p.fillStyle=['#435947','#47664e','#324636','#748858','#3a553e'][Math.floor(rand()*5)];
   p.beginPath();p.arc(rand()*512,127+rand()*14,1+rand()*6.8,0,Math.PI*2);p.fill()
  }
  const sun=p.createRadialGradient(275,86,1.4,275,86,44);sun.addColorStop(0,'#fff5dd');sun.addColorStop(1,'rgba(255,247,223,0)');p.fillStyle=sun;p.fillRect(225,38,100,100);
  const sky=new T.CanvasTexture(c);sky.colorSpace=T.SRGBColorSpace;sky.mapping=T.EquirectangularReflectionMapping;
  const conv=new T.PMREMGenerator(r);const rt=conv.fromEquirectangular(sky);tex=rt.texture;tex.name='V7/neutral-daylight-reflection';cache.set(r,tex);conv.dispose();sky.dispose()
 }
 const seen=new Set();root.traverse(o=>{for(const m of Array.isArray(o.material)?o.material:[o.material]){
  if(!m?.isMeshStandardMaterial||seen.has(m)||m.envMap)continue;
  seen.add(m);m.envMap=tex;m.envMapIntensity=m.userData.v9ClearGlass?.98:m.metalness>.16?.62:.27;m.needsUpdate=true
 }})
}
