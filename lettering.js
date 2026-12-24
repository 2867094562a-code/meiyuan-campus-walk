// Hand-written, geometric strokes for this game. No vector traces or photographs.
const han=[
 // 湄
 '9 9 19 18/6 36 18 43/9 83 23 59/27 91 34 63 35 11 90 9 88 28 36 29/60 12 60 27/42 90 43 41 85 40 84 91/44 56 84 55/44 72 84 70/44 87 84 86',
 // 洲
 '7 10 17 18/5 38 17 43/7 86 20 60/27 35 22 53/38 10 37 56 34 72 26 88/45 34 52 51/61 13 61 86/67 31 75 49/85 8 85 91',
 // 湾
 '7 10 17 18/4 35 16 42/8 84 22 58/53 4 60 13/27 21 93 18/37 29 26 42/48 21 48 41/68 21 67 41/79 28 91 39/29 51 84 49 81 62 36 64 32 75 86 73 81 89 65 91',
 // 职
 '5 14 48 12/14 16 14 76/39 14 39 92/14 33 39 31/14 52 39 50/4 80 48 67/54 57 53 18 88 16 86 57/54 55 86 53/62 68 45 90/77 68 94 87',
 // 业
 '12 26 27 58/35 8 35 83/63 6 62 82/87 22 71 57/5 87 94 83',
 // 技
 '6 30 38 27/23 6 22 88 12 85/5 64 37 49/43 25 94 21/65 5 66 44/43 47 86 43 74 64 59 77 36 91/49 52 61 69 74 80 94 89',
 // 术
 '9 36 92 32/51 5 49 92/45 38 30 59 6 80/56 38 70 57 94 76/67 9 78 20',
 // 学
 '18 9 29 23/43 5 51 21/79 4 68 23/10 44 13 32 89 27 85 42/28 48 71 45 52 59 52 87 40 88/6 70 94 65',
 // 院
 '10 91 10 12 35 10 24 36 35 54 33 66 21 68/57 5 64 14/41 34 43 20 91 17 88 31/48 40 84 37/39 56 94 52/56 56 53 74 34 91/73 56 73 85 89 85 93 75'
];
export function calligraphy(T,x0,x1,y0,y1,z){
 const shapes=[],n=han.length;
 for(let i=0;i<n;i++)for(const [j,line] of han[i].split('/').entries()){
  const p=line.split(' ').map(Number),v=[];
  const w=(x1-x0)/n,h=y1-y0;
  for(let k=0;k<p.length;k+=2)v.push(new T.Vector2(x0+(i+.015+p[k]*.00955)*w-.101*(p[k+1]/100-.5)+.021*Math.sin(i*12+j*7)+.011*Math.cos(k*3),y0+h*(1-p[k+1]*.01)+Math.cos(i*5+j*7)*.015+.021*(p[k]*.02-1)));
  const controls=v.splice(0,v.length);
  v.push(controls[0]);for(let m=1;m<controls.length;m++){
   const fr=controls[m-1],to=controls[m],delta=to.clone().sub(fr);
   const u=new T.Vector2(-delta.y,delta.x).multiplyScalar(.045*Math.sin(m*3.04+i*7+j*5));
   v.push(fr.clone().lerp(to,.48).add(u),to)
  }
  const a=[],b=[];for(let t=0;t<v.length;t++){
   const dir=v[Math.min(v.length-1,t+1)].clone().sub(v[Math.max(t-1,0)]).normalize(),normal=new T.Vector2(-dir.y,dir.x);
   const r=w*(.03+.019*Math.abs(dir.y)+.01*Math.sin(i+j+t*.7))*(t===0?.57:t===v.length-1?(j%3===1?.92:.51):1.07);
   const skew=(t===0||t===v.length-1)?.011:0;
   a.push(v[t].clone().addScaledVector(normal,r).addScaledVector(dir,skew));
   b.push(v[t].clone().addScaledVector(normal,-r).addScaledVector(dir,-skew))
  }
  const sh=new T.Shape([...a,...b.reverse()]);sh.closePath();shapes.push(sh)
 }
 const geo=new T.ExtrudeGeometry(shapes,{depth:.057,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:1,curveSegments:1,steps:1});
 const pos=geo.getAttribute('position');for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+z(pos.getY(i))+.009);
 geo.computeVertexNormals();return geo
}
