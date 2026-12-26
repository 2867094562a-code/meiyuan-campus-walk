// South elevations only. DJI_0117 at 0 and 20 s, DJI_0124 at 21–23 s,
// 航拍湄园_018. Dimensions below are fitted to each playable footprint.
const ivory=0xf8f6ed,brick=0xa94f3f,iron=0x373b43,silver=0xb4b6bc,light=0xe3e2e2;
export function plumReturns45(T,id,root,e,part,step,H){
 const L=e.L,east=id>=17,signWall=2.305,cut=4.99;
 // The older posts are behind the new returns. Keep the triangulation and
 // UV / AO correspondences, but cool the orange inside the west pair.
 const g=root.children.find(o=>o.name==='D'+id+'_wall').geometry.attributes;
 const p=g.position,c=g.color,tone=new T.Color(),recess=new T.Color(east?0x743c36:0x666568);
 for(let i=0;i<p.count;i+=3){
  const rgb=tone.fromBufferAttribute(c,i).getHex();
  if(rgb!==0xab5036&&rgb!==0xb25a40&&rgb!==0xbb886d)continue;
  let keep=false;
  for(let j=i;j<i+3;j++){
   const x=p.getX(j)-e.a[0],z=p.getZ(j)-e.a[1],a=x*e.x+z*e.z,d=x*e.nx+z*e.nz;
   if(p.getY(j)<3.095||d<.119||d>1.57||a<.29||a>L-.29)keep=true
  }
  if(!keep)for(let j=i;j<i+3;j++)c.setXYZ(j,recess.r,recess.g,recess.b)
 }
 // White strip of tall lights sits next to the numeral. Both short lights
 // below the parapet of Mei 3 & 4 stop much earlier than on Mei 1 & 2.
 part((signWall+cut)/2,.097,(H+step)/2,cut-signWall,H-step,.09,ivory);
 part(cut/2+.14,.092,step/2,cut-.28,step,.083,brick);
 for(const x of [3.14,4.184])for(let k=0;k<6;k++){
  const short=k===5&&!east,h=short?.925:k?2.613:1.84;
  const y=k*step+(short?1.835:1.626);
  part(x,.039,y,.46,h,.034,iron);
  part(x,.019,y,.377,h-.093,.024,0x46515a,true);
  if(!short)part(x,.009,y+.052,.464,.038,.014,silver,true)
 }
 // Twin red base courses on the eastern buildings. The west pair has one.
 const base=east?2*step:step;
 part(L-2.223,.096,(H+base)/2,3.874,H-base,.085,ivory);
 part(L-2.223,id===18?.123:.096,base/2,3.874,base,.085,brick);
 part(L-2.41,.046,H-2.15,2.396,.745,.044,iron);
 for(const x of [L-2.98,L-1.84])part(x,.022,H-2.15,1.097,.623,.023,0x50606d);
}
export function plumCorner45(part,mid,size,y){
 // Paired windows replace the very short western balcony below the white wall.
 part(mid,.106,y+1.62,size,3.24,.09,brick);
 const w=size-.39;
 part(mid,.052,y+1.715,w,1.362,.036,iron);
 for(let j=0;j<3;j++){
  const x=mid+(j-1)*w/3;
  part(x,.028,y+1.715,w/3-.065,1.25,.026,0x47545e);
  for(let i=-1;i<2;i++)part(x+i*w/11,.008,y+1.716,.021,1.26,.012,0x82817a,true)
 }
 part(mid,.011,y+1.71,w,.028,.016,0x88807b,true);
}
export function plumGuard45(part,id,a,b,y,k,terminal){
 const mid=(a+b)/2,w=b-a,red=k<(id>=17?2:1),body=red?brick:ivory;
 // The slab above the east annex of Mei 1 is tucked behind its parapet.
 const annex=id===18&&b>54.57&&k<2,over=k>0&&!annex,front=over?-.569:annex?.161:.089;
 const depth=.312-front,slab=over?.115:.213,frame=0x8d9199;
 part(mid,front+depth/2,y+.158,w+slab,.197,depth+.074,ivory);
 part(mid,front+depth/2,y+.269,w+slab+.026,.041,depth+.139,ivory,true);
 part(mid,front,y+.742,w-.052,.844,.034,silver);
 part(mid,front-.009,y+1.175,w+.011,.061,.067,frame,true);
 part(mid,front-.009,y+.318,w-.001,.047,.058,frame,true);
 const N=terminal?2:6;
 for(let i=0;i<=N;i++)part(a+.027+(w-.054)*i/N,front-.008,y+.736,.039,.912,.067,frame,true);
 part(mid,front+.057,y+1.264,w-.048,.038,.046,light,true);
 if(over)for(const x of [a+.04,b-.04])part(x,front+.057,y+1.198,.037,.136,.036,light,true);
 if(over)for(const x of [a+.024,b-.024]){
  part(x,(front+.105)/2,y+.742,.033,.844,.105-front,silver);
  part(x,(front+.105)/2,y+1.175,.061,.061,.105-front,frame,true);
  part(x,(front+.105)/2,y+.318,.052,.047,.105-front,frame,true)
 }
 // Deep reveals stop before the inner circulation band. Keep an open centre
 // in front of each indexed window. The inner cheeks are brick on Mei 1/2.
 for(const x of [a+.065,b-.065]){
  part(x,annex?.250:.245,y+1.655,.129,2.802,annex?.334:.356,id>=17?0x934333:0x857e75,true);
  part(x,annex?.120:.053,y+1.633,.137,2.774,.059,body);
 }
 part(mid,.216,y+3.082,w,.314,.291,body);
 part(mid,.278,y+2.852,w-.257,.145,.289,0x686361,true);
 if(!terminal){
  part(mid,.295,y+1.586,.106,2.397,.224,0x575251,true);
  if(!k&&id>=17){
   const n=Math.ceil(w/.146);
   for(let j=1;j<n;j++)part(a+w*j/n,.164,y+1.968,.017,1.685,.021,0x777a7c,true);
   part(mid,.166,y+1.918,w-.103,.033,.028,0x8e9097,true)
  }
 }
}
// The aerial shows punched sheet metal with narrow folded edges. Shade
// small holes analytically on just those panels. Fade before aliasing.
export function plumMesh45(mesh){
 const m=mesh.material,prev=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>key+'/plum-perf45';
 m.onBeforeCompile=function(s,r){
  prev.call(this,s,r);
  s.vertexShader='varying vec3 perfPlum45;\n'+s.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'perfPlum45=vec3(0.);',
   '#ifdef USE_INSTANCING',
   'float pH45=instanceMatrix[1].y;',
   'if(abs(pH45-.844)<.0001){',
   'float pu45=abs(normal.z)>.9?position.x*length(instanceMatrix[0].xyz):position.z*length(instanceMatrix[2].xyz);',
   'perfPlum45=vec3(pu45,position.y*pH45,1.);',
   '}',
   '#endif'
  ].join('\n'));
  s.fragmentShader='varying vec3 perfPlum45;\n'+s.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 pc45=perfPlum45.xy/.041;',
   'float pw45=clamp(length(fwidth(pc45)),.01,1.);',
   'float pd45=length(fract(pc45)-.5);',
   'float dots45=1.-smoothstep(.288-.49*pw45,.288+.49*pw45,pd45);',
   'diffuseColor.rgb*=1.-perfPlum45.z*mix(.69*dots45,.135,smoothstep(.24,.93,pw45));'
  ].join('\n'));
 }
}
