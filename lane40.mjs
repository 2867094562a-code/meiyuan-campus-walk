// DJI_0277 00:00.000, 00:01.502 and 00:03.487.
// Cosmetic paint only. SURF-R01 is authoritative. No traffic logic or lane guidance.
export function lanePaint40(T,root,S){
 const o=S.land.find(p=>p.id==='SURF-R01').parts[0].o;
 const min=o.findIndex(p=>p[0]===Math.min(...o.map(q=>q[0]))),max=o.findIndex(p=>p[0]===Math.max(...o.map(q=>q[0])));
 const inner=[...o.slice(max+1),...o.slice(0,min+1)].reverse(),outer=o.slice(min,max+1);
 function edge(line,x){let j=1;while(j<line.length-1&&line[j][0]<x)j++;
  const [u,v]=line[j-1],[a,b]=line[j];return v+(b-v)*(x-u)/(a-u)}
 const pos=[],col=[],meta=[],height=S.grade22;
 // Clip each actual terrain triangle to the band's local domain. No bridging a grade break.
 function paint(x0,x1,d,w,color){
  const line=x=>edge(inner,x)+d,lo=Math.min(line(x0),line(x1))-w,high=Math.max(line(x0),line(x1))+w;
  const shade=new T.Color(color);let num=0;
  const cuts=height.facets25(x0,lo,x1,high);
  for(const face of cuts){
   let p=face.map(([x,h,z])=>[x,z]);
   for(const direction of [-1,1]){
    const dist=q=>direction*(q[1]-line(q[0]))+w*.5,poly=[];if(p.length<3)break;
    let a=p.at(-1),aa=dist(a);
    for(const b of p){
     const bb=dist(b);if((aa>=0)!==(bb>=0)){const t=aa/(aa-bb);poly.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
     if(bb>=0)poly.push(b);a=b;aa=bb
    }
    p=poly
   }
   for(let j=1;j<p.length-1;j++){
    const [a,b,c]=[p[0],p[j],p[j+1]];
    if(Math.abs((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]))<1e-7)continue;
    for(const v of [a,c,b]){
     const x=Math.fround(v[0]),z=Math.fround(v[1]);pos.push(x,height.at(x,z)+.0043,z);
     const l=.893+.059*Math.sin(x*3.2+z*.41)+.03*Math.sin(z*.55);
     col.push(shade.r*l,shade.g*l,shade.b*l)
    }num++
   }
  }
  if(num)meta.push([x0,x1,d,w,num]);
 }
 function band(a,b,d,w,c){
  const knots=[a,...inner.map(v=>v[0]).filter(x=>x>a&&x<b),b];
  for(let i=1;i<knots.length;i++)paint(knots[i-1],knots[i],d,w,c)
 }
 // Restrict the striping to the part of the road nearest the photographed forecourt.
 band(30.5,204,.26,.142,0xe6e3d8);
 band(46.1,194.5,3.52,.135,0xe0ded4);
 for(let x=28.7;x<205;x+=6.75)band(x,x+3.18,7.14,.159,0xe7e5db);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.81,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const paintLayer=new T.Mesh(g,m);paintLayer.name='V40 / forecourt road surface paint';paintLayer.userData.absolute22=true;root.add(paintLayer);
 let minInset=Infinity,maxOffset=0;
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);minInset=Math.min(minInset,z-edge(inner,x),edge(outer,x)-z);maxOffset=Math.max(maxOffset,Math.abs(p.getY(i)-height.at(x,z)))}
 return {spans:meta.length,triangles:p.count/3,minInset,maxOffset}
}
