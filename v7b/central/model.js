import {orchidFour45} from '../../orchidFour45.mjs';
import {orchidAxis45} from '../../orchidEnd45.mjs';
import {dining27}from '../../dining27.mjs';
import {buildLiyuanSlabEdges} from '../../v9/dining/liyuan-levels.mjs';
// V7 central north: independent architectural geometry; no photo facade texture, collision or live-site changes.
const PROFILES=[["N01","W",0.115,0.948,[2,3,2,3,2],[[0.33,0.61,0.23,0.41],[0.33,0.85,0.56,0.69],[0.63,0.86,0.23,0.41]],"梯顶窄冠",0.23],["N02","W",0.13,0.91,[3,2,2,3],[[0.36,0.76,0.25,0.38],[0.36,0.74,0.53,0.68],[0.78,0.87,0.36,0.6]],"低台内廊",0.38],["N03","E",0.065,0.87,[2,2,3,2,2],[[0.28,0.56,0.24,0.39],[0.29,0.78,0.52,0.69],[0.57,0.78,0.24,0.39]],"东框折回",0.77],["N04","W",0.14,0.93,[2,3,3,2],[[0.34,0.58,0.23,0.38],[0.34,0.83,0.52,0.66],[0.6,0.84,0.23,0.38]],"西侧廊檐",0.31],["N05","E",0.065,0.86,[3,2,3,2,2],[[0.21,0.62,0.24,0.39],[0.19,0.68,0.52,0.67],[0.71,0.85,0.33,0.58]],"东顶平台",0.72],["N06","E",0.065,0.881,[3,2,3,2,3],[[0.18,0.27,0.29,0.64],[0.37,0.49,0.28,0.59],[0.48,0.6,0.48,0.64]],"长楼身端臂",0.85],["N07","W",0.154,0.916,[2,2,3,2],[[0.26,0.47,0.3,0.65],[0.57,0.65,0.22,0.47],[0.7,0.8,0.48,0.66]],"西塔半冠",0.21],["N08","E",0.08,0.86,[3,2,2,2],[[0.23,0.32,0.35,0.57],[0.38,0.49,0.24,0.48],[0.54,0.76,0.34,0.62]],"东侧端厅",0.81],["N09","W",0.14,0.92,[2,3,2,2],[[0.25,0.48,0.3,0.61],[0.54,0.64,0.22,0.43],[0.69,0.8,0.44,0.67]],"两级塔冠",0.23],["N10","E",0.075,0.86,[2,2,3,3],[[0.2,0.3,0.29,0.53],[0.35,0.45,0.34,0.66],[0.54,0.79,0.4,0.65]],"双层深框",0.84],["N11","W",0.14,0.93,[2,2,2,3],[[0.26,0.45,0.36,0.66],[0.5,0.59,0.23,0.53],[0.64,0.79,0.42,0.66]],"西端回廊",0.26],["N12","E",0.064,0.86,[3,2,3,2],[[0.18,0.29,0.25,0.55],[0.34,0.46,0.36,0.65],[0.53,0.77,0.34,0.6]],"东端庭廊",0.79],["N13","X",0.05,0.95,[3,3,3],[[0.2,0.37,0.27,0.66],[0.68,0.82,0.45,0.64]],"矩形食堂",0.56]];
import {lanJu45} from '../../lanJu45.mjs';
export function build(T,h){
 const conf=PROFILES.find(s=>s[0]===h.id);if(!conf)throw Error('Unknown central building '+h.id);
 const [id,side,L0,L1,groups,roof,style,entry]=conf;
 const g=new T.Group();g.name='V7_'+id+'_'+style;g.position.set(h.c[0],0,h.c[1]);
 const R=h.ring.map(([x,z])=>[x-h.c[0],z-h.c[1]]),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),L=(dist(R[0],R[1])+dist(R[3],R[2]))*.5,D=(dist(R[0],R[3])+dist(R[1],R[2]))*.5,ux=m=>m/L,vz=m=>m/D;
 // Splitting the former single gridline keeps existing glass vertex IDs.
 const eastOrchid=id==='N03';
 const axis=orchidAxis45(id,eastOrchid?1-L1:L0,eastOrchid?[R[1],R[0],R[3],R[2]]:R);
 if(axis)g.userData.windowPatch45=axis.patch;
 function P(u,y,v){if(axis)u=eastOrchid?1-axis.map(1-u):axis.map(u);u=Math.max(.001,Math.min(.999,u));v=Math.max(.001,Math.min(.999,v));return [(1-v)*((1-u)*R[0][0]+u*R[1][0])+v*((1-u)*R[3][0]+u*R[2][0]),y,(1-v)*((1-u)*R[0][1]+u*R[1][1])+v*((1-u)*R[3][1]+u*R[2][1])]}
 const hd=h.door||{n:[1,0],p:[-1e6,-1e6],w:3},n=hd.n,t=[-n[1],n[0]],o=[hd.p[0]-h.c[0],hd.p[1]-h.c[1]],dot=(p,d)=>(p[0]-o[0])*d[0]+(p[2]-o[1])*d[1],ww=hd.w*.5+.20;
 // Subtract the virtual game's doorway from every low facade component, even where a rounded/crowned form crosses it.
 const hfs=[p=>2.87-p[1],p=>dot(p,t)+ww,p=>ww-dot(p,t),p=>dot(p,n)+6,p=>11.5-dot(p,n)];
 const pos=[],col=[],colors=new Map();
 function add(p,k){if(p.length<3)return;let c=colors.get(k);if(!c){c=new T.Color(k);colors.set(k,c)}for(let j=1;j<p.length-1;j++)for(const a of [p[0],p[j],p[j+1]]){pos.push(a[0],a[1],a[2]);col.push(c.r,c.g,c.b)}}
 function face(p,k){if(p.every(v=>v[1]>2.87)||hfs.some(f=>p.every(v=>f(v)<0))){add(p,k);return}for(const f of hfs){if(!p.length)return;let inside=[],out=[];for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],A=f(a),B=f(b);(A>=0?inside:out).push(a);if((A>=0)!=(B>=0)){let q=A/(A-B),c=[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];inside.push(c);out.push(c)}}add(out,k);p=inside}}
 const red='#b35c45',red2='#bf6c50',wine='#944b3d',wt='#f0eee6',stone='#d4d7d0',roofM='#b7aea1',shade='#667979',glass='#718d96',blue='#526d79',light='#a1b7b8',rail='#c2cdcb';
 function box(u,U,y,Y,v,V,k){if(U-u<.0002||V-v<.0002||Y-y<.001)return;
 let a=P(u,y,v),b=P(U,y,v),c=P(U,y,V),d=P(u,y,V),A=P(u,Y,v),B=P(U,Y,v),C=P(U,Y,V),E=P(u,Y,V);face([a,A,B,b],k);face([b,B,C,c],k);face([c,C,E,d],k);face([d,E,A,a],k);face([A,E,C,B],k);if(y>.1)face([a,b,c,d],k)}
 function panel(u,U,y,Y,v,k){face([P(u,y,v),P(U,y,v),P(U,Y,v),P(u,Y,v)],k)}
 function end(u,y,Y,v,V,k){face([P(u,y,v),P(u,Y,v),P(u,Y,V),P(u,y,V)],k)}
 function border(u,U,y,Y,v,V,k){const du=ux(.16),dv=vz(.16);box(u,U,y,Y,v,v+dv,k);box(u,U,y,Y,V-dv,V,k);box(u,u+du,y,Y,v,V,k);box(U-du,U,y,Y,v,V,k)}
 function deck(r,y,i){let[a,b,v,w]=r,long=(b-a)*L>7,H=long?.48:[.78,1.04,.60][i%3];box(a,b,y,y+H,v,w,roofM);box(a-ux(.08),b+ux(.08),y+H,y+H+.10,v-vz(.08),w+vz(.08),long?shade:stone);const N=Math.max(1,Math.floor((b-a)*L/2.9));for(let k=0;k<N;k++){let x=a+(b-a)*k/N+.002,X=a+(b-a)*(k+1)/N-.002;box(x,X,y+H+.10,y+H+.14,v+vz(.09),w-vz(.09),long?'#82969b':'#a6aaa2')}}
 function dorm(){const levels=6,rise=3.25,H=rise*levels,cap=H+1.32,E=side==='E',s=E?1:-1,A=E?(eastOrchid?L1+1e-7:L1):.022,B=E?.978:axis?L0-1e-7:L0,W0=E?.028:L1,W1=E?L0:.972,ext=E?B:A,opp=E?W0:W1;
 box(L0,L1,0,H,.175,.77,'#b47863');box(A,B,.02,cap,.080,.925,red);box(A,B,cap,cap+.19,.079,.926,stone);box(W0,W1,.02,H-.12,.118,.864,wt);
 let bands=[],all=groups.reduce((x,y)=>x+y,0),idx=0;for(let sz of groups){for(let j=0;j<sz;j++){let a=L0+(L1-L0)*(idx+j)/all,b=L0+(L1-L0)*(idx+j+1)/all;bands.push([a,b,j,sz]);}idx+=sz}
 for(let l=0;l<levels;l++){let y=l*rise,ns=.083+(l===5?.012:0),ss=.926-(l===5?.018:0),even=l%2===0;
 // Full projecting slabs, set-back transparent-looking dark wall, offset white frames on two different faces.
 box(L0,L1,y+.055,y+.33,ns,ss,wt);
 for(let [a,b,j,sz] of bands){let w=b-a,body=(even?j===0:j===sz-1),x=a+w*.51;
   panel(a+w*.055,b-w*.055,y+.57,y+2.84,.772,glass);panel(a+w*.095,a+w*.38,y+.7,y+2.77,.773,light);
   panel(x-ux(.052),x+ux(.052),y+.55,y+2.86,.775,wt);panel(a+.005,b-.005,y+2.25,y+2.35,.776,rail);
   box(a,a+ux(body?.39:.16),y+.33,y+rise,.77,ss,body?wt:red2);
   if(l>0){panel(a+.002,b-.002,y+.41,y+.89,ss-.008,'#7a9091');box(a,b,y+.93,y+1.02,ss-.018,ss,rail);
   for(let f of [.22,.5,.78])panel(a+f*w-ux(.035),a+f*w+ux(.035),y+.40,y+1,ss-.004,shade)}
   if(body){let len=Math.min(w*.70,ux(2));box(even?a:b-len,even?a+len:b,y+2.94,y+rise,ns,ss,wt)}
   panel(a+.1*w,b-.1*w,y+.85,y+2.62,.174,glass);panel(a+.53*w,b-.12*w,y+.89,y+2.54,.173,light);
   panel(x-ux(.045),x+ux(.045),y+.83,y+2.67,.172,rail);if(body)box(a,a+ux(.29),y+.33,y+rise,ns,.175,stone)
 }
 // Brick terminal tower with projecting boxed horizontal windows. The opposite gable is pale and has paired narrow lights.
 const e=ext+s*ux(.06);end(e,y+.68,y+2.68,.20,.79,wt);end(e+s*ux(.06),y+.87,y+2.44,.26,.755,blue);
 for(let r=0;r<4;r++){let v=.30+r*.13;end(e+s*ux(.09),y+.86,y+2.45,v,v+vz(.06),rail)}
 for(let v of [.33,.55])end(opp-s*ux(.07),y+.92,y+2.44,v,v+.081,blue);
 panel(A+(B-A)*.20,B-(B-A)*.20,y+.77,y+2.62,.927,stone);panel(A+(B-A)*.24,B-(B-A)*.24,y+.96,y+2.43,.931,glass)
 }
 let g0=E?A+.022:B-.056;panel(g0,g0+.025,.64,H+.22,.934,blue);panel(g0,g0+.025,.64,H+.22,.077,blue);
 box(L0,L1,H,H+.20,.11,.84,roofM);border(L0,L1,H+.20,H+.67,.11,.84,red2);roof.forEach((r,i)=>deck(r,H+.22,i));
 box(entry-.06,entry+.06,3.03,3.30,.060,.26,stone);
 // Hand-authored end/terrace/return volumes for the 12 located bars rather than a seeded variation.
 switch(id){
 case 'N01':box(A+.01,B-.018,cap+.19,cap+.62,.17,.68,red2);end(A-.002,H+.13,cap+.26,.30,.67,blue);break;
 case 'N02':border(.17,.31,H+.21,H+.99,.16,.52,stone);box(.16,.203,H-.14,H+.27,.064,.89,wt);break;
 case 'N03':box(.899,.947,H-.11,H+.37,.068,.934,wt);box(.934,.947,H-rise,H+.36,.067,.932,wt);break;
 case 'N04':box(.141,.394,3.04,3.38,.78,.986,wt);for(let a of [.147,.37])box(a,a+ux(.30),.04,3.12,.950,.983,stone);break;
 case 'N05':box(.736,.869,H+.20,H+.36,.084,.924,wt);border(.742,.868,H+.36,H+1.01,.117,.90,wt);break;
 case 'N06':box(.854,.882,.05,H+.90,.055,.946,wine);box(.84,.854,.1,H+.46,.068,.933,blue);box(.70,.851,3.03,3.30,.77,.975,wt);break;
 case 'N07':box(A+.018,B-.014,cap+.15,cap+.66,.15,.64,red2);box(.15,.28,H+.06,H+.39,.077,.91,stone);break;
 case 'N08':box(A+.023,B-.012,cap+.15,cap+.60,.27,.86,red2);box(.78,.866,2.98,3.30,.753,.98,wt);break;
 case 'N09':box(A+.02,B-.01,cap+.14,cap+.56,.17,.79,wine);box(A+.034,B-.021,cap+.56,cap+.76,.24,.65,stone);break;
 case 'N10':box(.805,.870,H-.12,H+.46,.061,.954,wt);box(.854,.870,H-2*rise,H+.46,.062,.95,wt);break;
 case 'N11':box(.129,.244,H-.04,H+.36,.064,.933,wt);box(.132,.148,H-rise,H+.36,.062,.93,wt);break;
 case 'N12':box(.767,.865,3.04,3.35,.76,.989,wt);box(.854,.877,.04,H+.57,.095,.946,wine);break;}
 }
 const north=.094,south=.88;
 // N13 RC2 only. A single cast shell: six tangent planar fields, twelve quarter cylinders and eight spherical corner patches.
 // Unit values below are visual estimates in game metres. The measured-in-game outer bounds, floor markers and window masks are independent.
 function castFrame(){
  const g0=new T.BufferGeometry(),pv=[],nv=[],cv=[],cream=new T.Color(wt),segments=16,rad=.85,lip=.095,apR=.38;
  const lo=[.038*L,5.26,north*D],hi=[.962*L,15.85,south*D],core0=lo.map(x=>x+rad),core1=hi.map(x=>x-rad);
  const xyz=q=>P(q[0]/L,q[1],q[2]/D), axis=(a,s=1)=>[+(a===0)*s,+(a===1)*s,+(a===2)*s],mix=(p,q,f)=>p.map((v,i)=>v*(1-f)+q[i]*f),dif=(a,b)=>a.map((v,i)=>v-b[i]),dot3=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function worldN(q,n){const u=q[0]/L,v=q[2]/D,ax=((1-v)*(R[1][0]-R[0][0])+v*(R[2][0]-R[3][0]))/L,az=((1-v)*(R[1][1]-R[0][1])+v*(R[2][1]-R[3][1]))/L,bx=((1-u)*(R[3][0]-R[0][0])+u*(R[2][0]-R[1][0]))/D,bz=((1-u)*(R[3][1]-R[0][1])+u*(R[2][1]-R[1][1]))/D,det=ax*bz-az*bx,vv=[(bz*n[0]-az*n[2])/det,n[1],(ax*n[2]-bx*n[0])/det],d=Math.hypot(...vv);return vv.map(x=>x/d)}
  // Southeast corner of the undercroft rises above the approach. Keep
  // the extra triangles separate from the legacy per-corner bake.
  const extra=[],detailNormals=[],rise=1.88,a45=.55*L,b45=.677*L;
  let return45=false;
  const lift45=(x,z)=>rise*Math.min(1,Math.max(0,(x-a45)/(b45-a45)))*Math.min(1,Math.max(0,(z-core0[2])/(core1[2]-core0[2])));
  const V=(q,n)=>{
   let p=xyz(q);
   if(q[1]<=core0[1]+.00001)p[1]+=lift45(q[0],q[2]);
   return [p,worldN(q,n)]
  };
  function tri(a,b,c){const cp=cross(dif(b[0],a[0]),dif(c[0],a[0]));if(Math.hypot(...cp)<1e-10)return;if(dot3(cp,a[1].map((v,i)=>v+b[1][i]+c[1][i]))<0)[b,c]=[c,b];for(const t of [a,b,c]){if(return45){extra.push(...t[0]);detailNormals.push(...t[1]);continue}pv.push(...t[0]);nv.push(...t[1]);cv.push(cream.r,cream.g,cream.b)}}
  function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
  const arc=(i,n=segments)=>Math.PI/2*i/n;
  // Four true circular arcs plus straight spans; paired layers use exactly the same parameterisation.
  function rounded(rect,r){const[x,X,y,Y]=rect;const cc=[[X-r,Y-r],[x+r,Y-r],[x+r,y+r],[X-r,y+r]],v=[];for(let t=0;t<4;t++){for(let i=0;i<=segments;i++){let a=(t+i/segments)*Math.PI/2,n=[Math.cos(a),Math.sin(a)],s=cc[t];v.push({p:[s[0]+r*n[0],s[1]+r*n[1]],n})}}return v}
  function planar(fa,sg,apertures){
   const [j,k]=fa===0?[2,1]:fa===2?[0,1]:[0,2],bound=sg<0?lo[fa]:hi[fa],nn=axis(fa,sg),rect=[core0[j],core1[j],core0[k],core1[k]];
   const Q=(p,d=0)=>{let q=[0,0,0];q[fa]=bound-sg*d;q[j]=p[0];q[k]=p[1];return q};
   const toV=(p,d=0,n=nn)=>V(Q(p,d),n),v2=p=>new T.Vector2(...p);
   const main=[[rect[0],rect[2]],[rect[1],rect[2]],[rect[1],rect[3]],[rect[0],rect[3]]],holes=[],rings=[];
   for(const spec of apertures){const {b,r=apR,d=.16,bevel=lip}=spec,ds=b;let outer=rounded([ds[0]-bevel,ds[1]+bevel,ds[2]-bevel,ds[3]+bevel],r+bevel);
    if(!outer.every(x=>x.p[0]>rect[0]+1e-5&&x.p[0]<rect[1]-1e-5&&x.p[1]>rect[2]+1e-5&&x.p[1]<rect[3]-1e-5))throw Error('Aperture exceeds N13 planar face '+fa+' '+sg+' '+JSON.stringify(spec));
    holes.push(outer.map(x=>v2(x.p)));rings.push(outer.map(x=>x.p));let rr=rounded(ds,r);
    const layer=(i,theta,dep)=>{const s=rr[i],q=s.p.map((v,l)=>v+(1-Math.sin(theta))*bevel*s.n[l]),n=nn.map(v=>v*Math.cos(theta));n[j]-=s.n[0]*Math.sin(theta);n[k]-=s.n[1]*Math.sin(theta);return toV(q,dep,n)};
    for(let w=0;w<rr.length;w++){const z=(w+1)%rr.length;for(let j=0;j<5;j++){const a=arc(j,5),b=arc(j+1,5);quad(layer(w,a,bevel*(1-Math.cos(a))),layer(z,a,bevel*(1-Math.cos(a))),layer(z,b,bevel*(1-Math.cos(b))),layer(w,b,bevel*(1-Math.cos(b))))}quad(layer(w,Math.PI/2,bevel),layer(z,Math.PI/2,bevel),layer(z,Math.PI/2,d),layer(w,Math.PI/2,d))}
   }
   if(fa===1&&sg<0){
    const cuts=[rect[0],a45,b45,rect[1]];
    for(let j=1;j<cuts.length;j++){
     return45=j>1;
     const a=cuts[j-1],b=cuts[j];
     quad(toV([a,rect[2]]),toV([b,rect[2]]),toV([b,rect[3]]),toV([a,rect[3]]));
    }
    return45=false;return
   }
   const front=fa===2&&sg>0;
   if(front)main.splice(1,0,[a45,rect[2]],[b45,rect[2]]);
   const pp=[...main,...rings.flat()],outline=main.map(p=>v2(p));
   if(front)for(const k of [2,3])outline[k].y+=rise;
   const indices=T.ShapeUtils.triangulateShape(outline,holes);
   for(const [i,[a,b,c]] of indices.entries()){
    return45=front&&i>=indices.length-2;tri(toV(pp[a]),toV(pp[b]),toV(pp[c]));
   }
   return45=false;
  }
  const margin=.145,open=(a,b,c,d,r=apR)=>({b:[a-margin,b+margin,c-margin,d+margin],r});
  // N13 south face, DJI_0276 @ 13 s. The higher east sill and broad blank pier separate the two bays.
  planar(2,1,[open(.122*L,.524*L,6.37,14.23,.12),open(.609*L,.912*L,8.98,14.25,.12)]);
  // Rear has a continuous opening behind the unchanged translucent panes; light intermediate piers are preserved below.
  planar(2,-1,[open(.056*L,.931*L,6.62,14.0,.32)]);
  planar(0,-1,[open(.125*D,.836*D,6.43,14.18,.33)]);planar(0,1,[open(.125*D,.836*D,8.36,14.18,.33)]);
  planar(1,-1,[]);planar(1,1,[{b:[core0[0]+.29,core1[0]-.29,core0[2]+.27,core1[2]-.27],r:.50,d:.62,bevel:.07}]);
  // Outer edges and 3-way corner joins share analytic normals in the deformed, locked roof footprint.
  const checks=[];for(let free=0;free<3;free++){
   const [A,B]=[0,1,2].filter(v=>v!==free);
   for(const sa of [-1,1])for(const sb of [-1,1]){
    const c=[0,0,0];c[A]=sa<0?core0[A]:core1[A];c[B]=sb<0?core0[B]:core1[B];
    const stations=free===0&&sa<0&&sb>0?[core0[0],a45,b45,core1[0]]:[core0[free],free===0?.168*L:free===1?10.55:lo[2]+.75*(hi[2]-lo[2]),core1[free]],ring=(l,i)=>{let t=arc(i),n=[0,0,0];n[A]=sa*Math.cos(t);n[B]=sb*Math.sin(t);let q=c.map((v,a)=>v+rad*n[a]);q[free]=l;return V(q,n)};
    for(let s=0;s<stations.length-1;s++){
     return45=s>1;
     for(let i=0;i<segments;i++)quad(ring(stations[s],i),ring(stations[s+1],i),ring(stations[s+1],i+1),ring(stations[s],i+1));
    }
    return45=false;
    const id=(free===2&&sa===-1&&sb===1)?'左端顶部：端面转入屋顶':(free===0&&sa===1&&sb===1)?'前框上部：顶面转向玻璃面上楣':(free===1&&sa===-1&&sb===1)?'左腰竖框：端面回转到正面':(free===2&&sa===-1&&sb===-1)?'下部回转：左端面转向挑檐底':null;
    if(id){const q=Array.from({length:segments+1},(_,i)=>ring(stations[1],i));checks.push({id,samples:q.map(v=>v[0]),normals:q.map(v=>v[1])})}
   }
  }
  for(const sx of [-1,1])for(const sy of [-1,1])for(const sz of [-1,1]){let s=[sx,sy,sz],c=s.map((v,i)=>v<0?core0[i]:core1[i]);const q=(i,j)=>{let a=arc(i),b=arc(j),n=[sx*Math.cos(a)*Math.cos(b),sy*Math.sin(a),sz*Math.cos(a)*Math.sin(b)];return V(c.map((v,i)=>v+n[i]*rad),n)};
   for(let i=0;i<segments;i++)for(let j=0;j<segments;j++)quad(q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1))}
  g0.setAttribute('position',new T.Float32BufferAttribute(pv,3));g0.setAttribute('normal',new T.Float32BufferAttribute(nv,3));g0.setAttribute('color',new T.Float32BufferAttribute(cv,3));g0.computeBoundingSphere();
  const m=new T.Mesh(g0,new T.MeshStandardMaterial({vertexColors:true,roughness:.79,metalness:.055,side:T.DoubleSide}));m.name='N13:cast-radius:continuous-envelope';m.castShadow=true;m.receiveShadow=true;m.userData.fillets={outerRadius:rad,innerRadius:apR,lip,segments,checks,scope:'白色悬挑外壳形态按实拍；曲率与尺寸为游戏估计，无新增碰撞'};
  const eg=new T.BufferGeometry();
  eg.setAttribute('position',new T.Float32BufferAttribute(extra,3));eg.setAttribute('normal',new T.Float32BufferAttribute(detailNormals,3));
  const trim=new T.Mesh(eg,new T.MeshStandardMaterial({color:wt,side:T.DoubleSide,roughness:.79}));
  trim.name='N13 / 斜挑檐转角';trim.userData.artReturn=true;
  m.add(trim);return m
 }
 if(id==='N13')return dining27(T,h,castFrame(),buildLiyuanSlabEdges(T,h));
 dorm();
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));ge.setAttribute('color',new T.Float32BufferAttribute(col,3));ge.computeVertexNormals();ge.computeBoundingSphere();const m=new T.Mesh(ge,new T.MeshStandardMaterial({vertexColors:true,roughness:.81,metalness:.06,side:T.DoubleSide}));m.name=id+'_'+style;m.castShadow=true;m.receiveShadow=true;g.add(m);g.userData.architecture={id,group:'central',profile:style,estimated:true,colliders:false};
 lanJu45(T,h,g,conf,P);
 if(eastOrchid)orchidFour45(T,h,g,P);
 return g;
}
