import {brickShade} from './data/well-base40.mjs';
export function wellBases40(T,root,S){
 const pos=[],col=[],v=(p,c)=>{pos.push(...p);col.push(c.r,c.g,c.b)};
 const face=(a,b,c,d,low,hi=low)=>{v(a,low);v(b,low);v(c,hi);v(a,low);v(c,hi);v(d,hi)};
 const rock=new T.Color(0xbbb7ac),brick=new T.Color(0x995140),soil=new T.Color(0x645a40);
 for(let j=0;j<4;j++){
  const p=(u,h,r)=>[[u,h,r],[r,h,-u],[-u,h,-r],[-r,h,u]][j];
  const panel=(a,b,r,s,c,f=c)=>face(p(-r,a,r),p(r,a,r),p(s,b,s),p(-s,b,s),c,f);
  for(let k=1;k<brickShade.length;k++){
   let [y,a]=brickShade[k-1],[z,b]=brickShade[k];
   panel(k===1?-.20:y,z,1.29,1.29,brick.clone().multiplyScalar(a),brick.clone().multiplyScalar(b))
  }
  panel(.2515,.2515,1.29,1.3025,rock.clone().multiplyScalar(.58));
  panel(.2515,.2945,1.3025,1.3025,rock.clone().multiplyScalar(.86),rock);
  panel(.2945,.2945,1.3025,1.115,rock);
  panel(.2945,.303,1.115,1.115,soil,soil);
 }
 face([-1.115,.303,1.115],[1.115,.303,1.115],[1.115,.303,-1.115],[-1.115,.303,-1.115],soil);
 face([-1.29,-.20,-1.29],[1.29,-.20,-1.29],[1.29,-.20,1.29],[-1.29,-.20,1.29],brick);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.89}),S.plazaWells.length);
 m.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 coord40;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoord40=position;');
   shader.fragmentShader='varying vec3 coord40;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(coord40.y<.2513){
    float h=coord40.y/.08374;
    float l=(abs(coord40.x)>abs(coord40.z)?coord40.z:coord40.x)/.347 + .5*mod(floor(h),2.);
    vec2 f=abs(fract(vec2(h,l))-.5);
    float line=smoothstep(.455,.489,max(f.x,f.y*.967));
    float age=fract(sin(dot(floor(vec2(h,l)),vec2(16.1,9.23)))*341.57);
    float strength=1.-smoothstep(6.,24.,length(vViewPosition));
    diffuseColor.rgb*=mix(1.,.89+.185*age,strength);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.22,.173),strength*line*.77);
   }`);
 };
 m.name='Public plaza / brick wells 40';m.userData.absolute22=true;
 S.plazaWells.forEach(({x,z},i)=>m.setMatrixAt(i,new T.Matrix4().makeTranslation(x,S.grade22.at(x,z),z)));
 m.receiveShadow=true;m.computeBoundingSphere();root.add(m);
}
