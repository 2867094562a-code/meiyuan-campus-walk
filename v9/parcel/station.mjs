// V9 | public game service counter. Placement follows the user's sketch; dimensions and art are estimated.
export function createParcelStation(T,scene,mark,neighbours=[]){
 const p=mark.gamePolygonXZ;if(!Array.isArray(p)||p.length<3)throw Error('缺少用户快递站范围');const cc=mark.gameCenterXZ;
 const inside=(x,z)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])d=!d}return d};
 let best=[0,0],far=-1;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const d=(p[i][0]-p[j][0])**2+(p[i][1]-p[j][1])**2;if(d>far){far=d;best=[p[i][0]-p[j][0],p[i][1]-p[j][1]]}};
 // Use the dominant axis of the marked outline, not an invented addition to a neighbouring roof.
 let xx=0,xz=0,zz=0;for(const v of p){const x=v[0]-cc[0],z=v[1]-cc[1];xx+=x*x;xz+=x*z;zz+=z*z}let a=.5*Math.atan2(2*xz,xx-zz),U=[Math.cos(a),Math.sin(a)],V=[-U[1],U[0]];
 if(V[1]<0){U=U.map(x=>-x);V=V.map(x=>-x)}
 const world=(x,z)=>[cc[0]+U[0]*x+V[0]*z,cc[1]+U[1]*x+V[1]*z],local=(x,z)=>[(x-cc[0])*U[0]+(z-cc[1])*U[1],(x-cc[0])*V[0]+(z-cc[1])*V[1]];
 let W=mark.gameRectEstimate.long*.88,D=mark.gameRectEstimate.short*.77;const points=()=>[[-W/2,-D/2],[W/2,-D/2],[W/2,D/2],[-W/2,D/2]].map(q=>world(...q));
 const inPoly=(v,R)=>{let t=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>v[1])!==(b[1]>v[1])&&v[0]<(b[0]-a[0])*(v[1]-a[1])/(b[1]-a[1])+a[0])t=!t}return t};
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);const cuts=(a,b,c,d)=>cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0;
 const disjoint=(R,Q)=>!R.some(pt=>inPoly(pt,Q))&&!Q.some(pt=>inPoly(pt,R))&&!R.some((a,i)=>Q.some((b,j)=>cuts(a,R[(i+1)%R.length],b,Q[(j+1)%Q.length])));
 const fits=()=>{const ps=points();return ps.every(q=>inside(...q))&&neighbours.every(h=>disjoint(ps,h.ring||h))};
 for(let i=0;i<70&&!fits();i++){W*=.985;D*=.99}
 if(W<8||D<2.8||!fits())throw Error('待手工校对狭长快递站可用轮廓');
 const g=new T.Group();g.name='V9/校园快递站';g.position.set(cc[0],0,cc[1]);g.rotation.y=-Math.atan2(U[1],U[0]);const cols=[],count={},groups=new Map();
 function mat(color){if(!groups.has(color))groups.set(color,new T.MeshStandardMaterial({color,roughness:.84,metalness:.02}));return groups.get(color)}
 function box(type,x,y,z,w,h,d,c,solid=true){const b=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));b.position.set(x,y,z);b.name=type;b.userData.assetKind='parcel/'+type;g.add(b);count[type]=(count[type]||0)+1;if(solid)cols.push({x,z,w,d,y0:y-h/2,y1:y+h/2,type});return b}
 const H=3.4,fw=.24;box('地坪',0,.022,0,W,.045,D,0xc2c6bb,false);box('平顶',0,H,0,W,.18,D,0x8e9b98,false);box('背墙',0,H/2,-D/2+.12,W,H,.24,0xd1cabe);for(const i of [-1,1])box('山墙',i*(W/2-.12),H/2,0,.24,H,D,0xe1ded2);
 const n=Math.max(2,Math.min(7,Math.floor(W/4.3)));const gap=W/n;for(let i=0;i<=n;i++)box('门面立柱',-W/2+.12+(W-.24)*i/n,1.58,D/2-.14,.22,3.16,.26,0x586f67);
 box('招牌底板',0,2.96,D/2-.15,W-.2,.51,.28,0x315b51,false);
 for(let i=0;i<n;i++){const x=-W/2+(i+.5)*gap;
  if(i===Math.floor(n/2))continue;
  const bay=Math.min(gap-.6,3.5);box('取件台',x,.91,D/2-.52,bay,.16,.83,0xd2b18c);box('台前板',x,.43,D/2-.29,bay,.79,.15,0x8eada0);
  const z=-D/2+.54;box('货架',x,1.02,z,bay*.78,.12,.7,0x76877e);box('货架',x,1.67,z,bay*.78,.10,.7,0x76877e);for(const j of [-1,1])box('架柱',x+j*bay*.35,.86,z,.09,1.7,.58,0x64756d);
  for(let j=0;j<3;j++){const k=.36+((i*7+j*3)%5)*.036;box('示范包裹',x+(j-1)*bay*.24,1.09+k/2,z,k*1.25,k,.39,([0xaa8058,0xb99770,0xc0a17c])[(i+j)%3],false);}
 }
 if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=768;c.height=112;const cx=c.getContext('2d');cx.fillStyle='#315b51';cx.fillRect(0,0,c.width,c.height);cx.fillStyle='#faf4df';cx.font='bold 66px Microsoft YaHei,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('校园快递服务站',384,54);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const sg=new T.Mesh(new T.PlaneGeometry(Math.min(W*.62,6),.70),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));sg.name='游戏快递站牌';sg.position.set(0,2.95,D/2+.011);g.add(sg)}
 scene?.add(g);const entrance=world(0,D/2+.9);
 const blocked=(pt,y=0,Hh=1.72,r=.30)=>{const [x,z]=local(...pt);return cols.some(o=>o.y1>y+.055&&o.y0<y+Hh-.025&&Math.abs(x-o.x)<o.w/2+r&&Math.abs(z-o.z)<o.d/2+r)};
 const at=p0=>{const [x,z]=local(...p0);return Math.abs(x)<W/2+1.2&&z>-D/2-.4&&z<D/2+1.85};
 return {group:g,footprint:points(),width:W,depth:D,colliders:cols,manifest:count,entrance,local,world,blocked,near:at,service:{id:'parcel-pickup-demo',label:'查看快递站',items:['查看服务台','模拟领取无主示范包裹'],notice:'游戏演示，不读取真实快递或个人信息'},dispose(){g.removeFromParent();g.traverse(x=>{if(x.isMesh)x.geometry.dispose()});groups.forEach(m=>m.dispose())}};
}
