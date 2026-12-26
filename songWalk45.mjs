// 松苑. Original student community images 002/006 and the two outward views
// of DJI_0117 at 0 and 20 s. The gate ramp and the two uphill walking lanes
// differ in section. Dimensions are fitted to the simulated grade.
import {banks45,drawBanks45} from './pineBanks45.mjs';
const slopes=[
 // Flight on the north side of 5, joining the front of 6. DJI_0117 at 23s.
 ['D12',266.50,-334.61,4.14,[6,6],1.49,.115,13.19],
 // label, X centre, south end Z, half-width, successive flights, landing, rise, north return
 ['D11-W',257.18,-205.0,2.96,[2,2],2.01,.145,7.32],
 ['D11-E',273.25,-205.0,2.11,[2,2],1.83,.132,7.32],
 ['D14',268.13,-271.2,2.66,[5],0,.146,12.31],
 ['D13',268.00,-308.5,2.52,[3,3],1.23,.150,14.68],
 // Student community 002: western steps. Counts fitted to the local grade.
 ['D09',262.78,-271.2,2.0,[5],0,.122,10.44],
 ['D10',263.62,-241.74,1.744,[3],0,.139,8.64],
];
// Terraces between the stepped returns, following the source TIN.
const courtPaving=[
 [259.22,271.85,-219.95,-216.38],
 [120.79,129.61,-212.42,-206.23],
 [259.22,260.99,-216.38,-212.325],
 [270.37,271.85,-216.38,-212.325],
 [249.95,255.34,-326.50,-310.73],
 [255.34,265.02,-326.50,-315.37],
 [265.02,270.75,-326.50,-323.18],
 [270.75,271.62,-326.50,-319.10],
 [240.72,261.90,-347.80,-334.61],
 [240.72,276.35,-353.01,-347.80],
 [251.88,271.63,-334.61,-326.50],
 [270.87,276.35,-347.80,-334.61],
 [270.79,281.18,-282.299,-276.98],
 [271.39,273.40,-276.98,-270.16],
 [260.99,265.01,-293.61,-281.64],
 [265.01,272.47,-293.61,-283.51],
 [258.78,266.82,-257.58,-250.38],
 [265.594,266.82,-250.38,-241.74],
 [259.04,261.416,-250.38,-241.74],
 [259.04,266.82,-241.74,-239.21]
];
const ramp=[260.99,270.37,-216.38,-201.4];
const supports=[[262.63,-215.86],[268.70,-215.86]];
const limit=(v,a,b)=>Math.max(a,Math.min(b,v));

export function songSections45(S){
 if(!S.grade22?.at||!S.layout.some(h=>h.id==='D11'))return [];
 const at=S.grade22.at;
 return slopes.map(([id,x,z,w,flights,gap,r,end])=>{
  const gate=id.startsWith('D11'),north=id==='D12',slope=north?(at(x+w,z)-at(x-w,z))/(2*w):gate?-.013:id==='D14'?-.015:id==='D10'?-.018:id==='D09'?-.01:0;
  const base=north?(at(x+w,z)+at(x-w,z))*.5+.032:at(x,z)+.028,rows=[];
  let next=0,y=base;
  function section(depth,start,finish,kind){
   const l=next,h=next+depth;
   rows.push({l,h,start,finish,kind});next=h
  }
  const cross=(y)=>[y-w*slope,y+w*slope];
  for(const [j,count] of flights.entries()){
   if(j)section(gap,cross(y),cross(y),'landing');
   for(let i=0;i<count;i++){
    y+=r;section(.309,cross(y),cross(y),'step')
   }
  }
  const high=next;
  section(1.22,cross(y),cross(y),'landing');
  const from=next,parts=Math.ceil((end-from)/.53);
  for(let j=1;j<=parts;j++){
   const h=from+(end-from)*j/parts,alpha=j/parts;
   const finish=[-w,w].map(u=>Math.max(at(x+u,z-h)+.048,(y+slope*u)*(1-alpha)+alpha*(at(x+u,z-end)+.053)));
   section(h-next,rows.at(-1).finish,finish,'return')
  }
  function height(u,d){
   const row=rows.find(row=>d<row.h)||rows.at(-1);
   const a=limit((u/w+1)/2,0,1),b=limit((d-row.l)/(row.h-row.l),0,1);
   // Match the two triangles sharing the west-front / east-rear diagonal.
   const [L,R]=row.start,[A,B]=row.finish;
   return b<=a?L+(R-L)*a+(B-R)*b:L+(B-A)*a+(A-L)*b
  }
  return {id,x,z,w,end,r,high,rows,height,gate,base}
 })
}

export function songCollision45(S){
 const plans=songSections45(S);if(!plans.length)return null;
 const banks=banks45(S,plans);
 function level([x,z]){
  if(x>=243&&x<=332&&z<=-264&&z>=-348){const y=banks.support(x,z);if(y!==undefined)return y}
  if(x<240)return x>=120.79&&x<=129.61&&z>=-212.42&&z<=-206.23?.053:0;
  if(z> -199||z< -354||x>282)return 0;
  if(courtPaving.some(([a,b,l,h])=>x>=a&&x<=b&&z>=l&&z<=h))return .053;
  if(x>=ramp[0]&&x<=ramp[1]&&z>=ramp[2]&&z<=ramp[3])return .053;
  for(const p of plans){
   const u=x-p.x,d=p.z-z;
   if(p.id==='D12'&&d>=p.high+1.22&&d<=p.end&&u< -p.w&&u>=-p.w-.46)return p.height(-p.w,d)-S.grade22.at(x,z);
   if(d>=0&&d<=p.end&&Math.abs(u)<=p.w)return Math.max(0,p.height(u,d)-S.grade22.at(x,z))
  }
  return 0
 }
 function blocked([x,z],y,H=1.72,R=.30){
  if(z> -199||z< -354||x<240||x>340)return false;
  if(banks.blocked(x,z,R))return true;
  for(const [X,Z] of supports)if(Math.abs(x-X)<R+.33&&Math.abs(z-Z)<R+.36)return true;
  for(const p of plans){
   const u=x-p.x,d=p.z-z;
   if(d< -R||d>p.end+R)continue;
   if(u>=p.w-R&&u<p.w+(p.id==='D11-W'?.77:.23)+R)return true;
   if(p.id==='D12'&&d>=p.high+1.22+R)continue;
   const l=p.id==='D11-E'?.77:.46;
   if(u<=-p.w+R&&u> -p.w-l-R)return true
  }
  return false
 }
 return {level,blocked}
}

export function buildSongWalk45(T,S,scene){
 const plans=songSections45(S);if(!plans.length)return null;
 const positions=[],colors=[],glass=[],cache=new Map(),at=S.grade22.at;
 function tri(a,b,c,tone){
  if(tone===null){glass.push(...a,...b,...c);return}
  if(!cache.has(tone))cache.set(tone,new T.Color(tone).toArray());
  const t=cache.get(tone);positions.push(...a,...b,...c);colors.push(...t,...t,...t)
 }
 const face=(a,b,c,d,tone)=>{tri(a,b,c,tone);tri(a,c,d,tone)};
 // Section extrusion. Width, profile and collision use the same knots.
 function mass(a,b,l,h,L,R,A,B,bottom,tone){
  const ll=[a,L,l],lr=[b,R,l],hl=[a,A,h],hr=[b,B,h];
  const base=([x,y,z])=>[x,typeof bottom==='number'?bottom:y-bottom.drop,z];
  const LL=base(ll),LR=base(lr),HL=base(hl),HR=base(hr);
  face(ll,lr,hr,hl,tone);face(LL,LR,lr,ll,tone);face(HR,HL,hl,hr,tone);
  face(LR,HR,hr,lr,tone);face(HL,LL,ll,hl,tone);face(HL,HR,LR,LL,tone)
 }
 const box=(x,y,z,w,h,d,tone)=>mass(x-w/2,x+w/2,z+d/2,z-d/2,y+h/2,y+h/2,y+h/2,y+h/2,y-h/2,tone);
 const tile=0xbdb9af,trim=0xd3d0cb,brick=0x8d5642,iron=0x3b4347;
 let seed=47;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function sapling(x,y,z){
  for(let i=0;i<6;i++){
   const a=i*1.047+random(),c=Math.cos(a),s=Math.sin(a),h=.093+.128*random();
   const A=[x-.08*s,y,z+.08*c],B=[x+.08*s,y,z-.08*c],C=[x+.125*c,y+h,z+.125*s];
   tri(A,B,C,i%2?0x67813d:0x849048);tri(B,A,C,0x42612e)
  }
 }
 for(const p of plans){
  const {x,z,w,rows,gate,base,id}=p;
  for(const [i,row] of rows.entries()){
   const {l,h,start:[L,R],finish:[A,B],kind}=row;
   const step=kind==='step';
   mass(x-w,x+w,z-l,z-h,L,R,A,B,base-.23,step?0x999790:tile);
   if(step)mass(x-w,x+w,z-l+.013,z-h,L+.002,R+.002,A+.002,B+.002,{drop:.045},i%2?0xc9c6bf:trim);
   // Coping and slender planter beds use a continuous sloped edge.
   for(const dir of [-1,1]){
    const left=dir===-1,entrance=(left&&id==='D11-E')||(!left&&id==='D11-W');
    if(left&&id==='D12'&&kind==='return'){
     mass(x-w-.46,x-w,z-l,z-h,L,L,A,A,base-.203,0xcac5bb);
     continue
    }
    const width=entrance?.77:left?.46:.23;
    const start=(left?L:R)+.285-(step?p.r:0),finish=(left?A:B)+.285;
    const edge=x+dir*w;
    function edgePart(a,b,s,f,g,tone){mass(edge+(left?-b:a),edge+(left?-a:b),z-l,z-h,s,s,f,f,g,tone)}
    edgePart(0,width,start-.065,finish-.065,base-.203,brick);
    if(width>.24){
     edgePart(0,.105,start,finish,{drop:.066},trim);
     edgePart(width-.105,width,start,finish,{drop:.066},trim);
     edgePart(.105,width-.105,start-.031,finish-.031,{drop:.035},0x61613e);
     for(let j=0;j<Math.ceil((h-l)*width*13);j++){
      const t=random();sapling(edge+dir*(.143+random()*(width-.286)),start+(finish-start)*t-.042,z-l-(h-l)*t)
     }
    }else edgePart(0,width,start,finish,{drop:.066},trim)
   }
  }
  if(id==='D09'||id==='D10'){
   // The upright rail stays on the solid right cheek. A continuous uphill
   // handrail spans the steps, then follows the resting deck and return.
   const q=x+w+.112;
   const knots=rows.map(row=>[row.l,row.start[1]]);knots.push([p.end,rows.at(-1).finish[1]]);
   for(let j=1;j<knots.length;j++){
    const [d1,t1]=knots[j-1],[d2,t2]=knots[j],n=Math.ceil((d2-d1)/.175);
    for(const dy of [.39,1.01])mass(q-.029,q+.029,z-d1,z-d2,t1+dy,t1+dy,t2+dy,t2+dy,{drop:.055},iron);
    for(let k=0;k<n;k++)box(q,t1+(t2-t1)*k/n+.634,z-d1-(d2-d1)*k/n,.037,.754,.034,iron)
   }
   box(q,knots.at(-1)[1]+.633,z-p.end,.047,.749,.045,iron)
  }
 }
 // The ramp remains open. No motor gate or new room is inferred.
 const rampStart=positions.length/3;
 function pavement(a,b,l,h,col){
  for(const f of S.grade22.facets25(a,l,b,h)){
   const points=f.map(([x,y,z])=>[x,y+.053,z]);
   for(let i=1;i<points.length-1;i++)tri(points[0],points[i+1],points[i],col)
  }
 }
 const [west,east,north,south]=ramp;
 pavement(west,west+.79,north,south,0xae7b78);
 pavement(west+.79,east-.79,north,south,0xcac5bb);
 pavement(east-.79,east,north,south,0xae7b78);
 for(const [a,b,l,h]of courtPaving){
  if(l>-230){pavement(a,b,l,h,0xcac5bb);continue}
  pavement(a,a+.14,l,h,0xae7b78);
  pavement(a+.14,b-.14,l,h,0xcac5bb);
  pavement(b-.14,b,l,h,0xae7b78);
 }
 const rampEnd=positions.length/3;
 const banks=drawBanks45(T,S,{tri,face,box,plans,brick,trim,sapling});
 const y=9.53+3.35,mid=265.665,Z=-215.86;
 for(const [X,Z] of supports){
  const H=y-at(X,Z)+.18;
  box(X,y-H/2,Z,.64,H,.64,0xa24b32);
  box(X,y-H+.88,Z+.328,.376,1.32,.032,trim);
  box(X,y-.17,Z,.109,.30,3.82,trim)
 }
 for(let j=-5;j<=5;j++)box(mid+j*1.16,y,Z,.083,.145,4.03,0x846252);
 for(let j=-2;j<=2;j++)box(mid,y+.10,Z+.985*j,11.72,.098,.092,iron);
 box(mid,y+.172,Z,11.72,.034,4.023,null);
 const root=new T.Group();root.name='松苑 / 入苑坡与东侧宽阶';root.userData.absolute22=true;
 for(const isGlass of [false,true]){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(isGlass?glass:positions,3));
  if(!isGlass)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshStandardMaterial(isGlass?{color:0xa6ced0,transparent:true,depthWrite:false,opacity:.42,roughness:.24}:{vertexColors:true,roughness:.86}));
  if(!isGlass){
   // Ground receives the directional and near-contact fields. Do not project
   // those ground shadows on the overhead glass or the upper pavilion beams.
   const offset=new Float32Array(positions.length/3).fill(2);
   offset.fill(.053,rampStart,rampEnd);
   offset.fill(.053,rampEnd,rampEnd+banks.paverVertices);
   g.setAttribute('nominalY',new T.BufferAttribute(offset,1));
   m.name='松苑 / slope paving';
  }
  m.userData.absolute22=true;m.castShadow=m.receiveShadow=!isGlass;root.add(m)
 }
 scene.add(root);return root
}
