import {buildSideCourt45} from '../../sideCourt45.mjs';
import {buildPoolHouse45} from '../../pool-house45.mjs';
import {buildHeritage45} from '../../heritage45.mjs';
import {frameCampus25,southCourt25} from '../../south25.mjs';
import {corners25,cornerBody25} from '../../facades25.mjs';
import {isWing25,makeWing25} from '../../wing25.mjs';
// V7 building studies: exterior-only geometry; existing world, physics and labels stay as supplied.
const ang={G01:-3,G02:-5,G03:-4,G04:-3,G05:-3,G07:0,X01:0,X02:0,X03:0,X04:0,X05:0};
export function build(T,h){
 if(h.id==='G06')return buildSideCourt45(T,h);
 if(h.id==='X02')return buildPoolHouse45(T,h);
 if(h.id==='X01')return buildHeritage45(T,h);
 if(frameCampus25(h.id))return southCourt25(T,h);
 if(corners25(h.id))return cornerBody25(T,h);
 if(isWing25(h.id))return makeWing25(T,h);
 const g=new T.Group();g.position.set(h.c[0],0,h.c[1]);g.name='V7-'+h.id;g.userData={source:'registered roof + local public imagery',noCollision:true};const th=ang[h.id]*Math.PI/180,c=Math.cos(th),s=Math.sin(th),local=([x,z])=>{x-=h.c[0];z-=h.c[1];return[c*x+s*z,-s*x+c*z]},ring=h.ring.map(local);
 const x0=Math.min(...ring.map(p=>p[0])),z0=Math.min(...ring.map(p=>p[1])),W=Math.max(...ring.map(p=>p[0]))-x0,D=Math.max(...ring.map(p=>p[1]))-z0,uv=(u,v)=>[x0+u*W,z0+v*D],lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],L=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function contain(p){let ok=false,ds=Infinity,k=p;for(let i=0,j=ring.length-1;i<ring.length;j=i++){let a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])ok=!ok;let x=b[0]-a[0],z=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1))),n=lerp(a,b,t),d=L(n,p);if(d<ds){ds=d;k=n}}return ok?p:k}
 const P=(p,y)=>{p=contain(p);return[c*p[0]-s*p[1],y,s*p[0]+c*p[1]]};const palette={brick:0xa64934,roof:0xaf7160,ivory:0xe6e3db,stone:0xb0b3ad,gray:0x818b88,deep:0x484e4b,glass:0x405963,light:0xc4d3d1,shade:0x718883,red:0x98523f,tile:0xa07354};const cols=Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,new T.Color(v)])),groups={};
 function tri(a,b,c,mat){const u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]);if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-6)return;const k=mat==='glass'?'glass':'stone',q=groups[k]??={p:[],c:[]},col=cols[mat];q.p.push(...a,...b,...c);for(let j=0;j<3;j++)q.c.push(col.r,col.g,col.b)}
 const quad=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m)},src=T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]).map(a=>a.map(i=>ring[i]));
 function cut(r,k,th,d){let o=[];for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],A=(a[k]-th)*d,B=(b[k]-th)*d;if(A>=-1e-7)o.push(a);if(A*B< -1e-12)o.push(lerp(a,b,A/(A-B)))}return o}
 const areas=r=>r.reduce((n,a,i)=>n+a[0]*r[(i+1)%r.length][1]-a[1]*r[(i+1)%r.length][0],0),sig=p=>p.map(x=>Math.round(x*1e5)).join(':');
 function shape(box){let a=uv(box[0],box[1]),b=uv(box[2],box[3]),faces=[],edges=new Map();for(let poly of src){let r=poly;for(let [k,v,d] of [[0,a[0],1],[0,b[0],-1],[1,a[1],1],[1,b[1],-1]])r=cut(r,k,v,d);r=r.filter((x,i)=>L(x,r[(i+1)%r.length])>1e-5);if(r.length<3||Math.abs(areas(r))<1e-6)continue;if(areas(r)<0)r.reverse();faces.push(r);for(let i=0;i<r.length;i++){let p=r[i],q=r[(i+1)%r.length],a=sig(p),b=sig(q),id=a<b?a+'/'+b:b+'/'+a;if(edges.has(id))edges.delete(id);else edges.set(id,[p,q])}}return{faces,edges:[...edges.values()]}}
 const door=local(h.door.p),nr=[c*h.door.n[0]+s*h.door.n[1],-s*h.door.n[0]+c*h.door.n[1]],ta=[-nr[1],nr[0]],gap=(h.door.w||3)*.5+.28;
 function omit(a,b){let lo=0,hi=1;for(let [n,d] of [[ta,gap],[nr,6.8]]){const A=(a[0]-door[0])*n[0]+(a[1]-door[1])*n[1],v=(b[0]-a[0])*n[0]+(b[1]-a[1])*n[1];if(Math.abs(v)<1e-8){if(Math.abs(A)>d)return null;continue}const o=(-d-A)/v,e=(d-A)/v;lo=Math.max(lo,Math.min(o,e));hi=Math.min(hi,Math.max(o,e))}return hi>lo?[lo,hi]:null}
 function wall(a,b,y,h,m){if(h<y+.002||L(a,b)<.004)return;const paint=(l,r,bottom,top)=>{if(r-l<.0001||top<bottom+.001)return;const p=lerp(a,b,l),q=lerp(a,b,r);quad(P(p,bottom),P(p,top),P(q,top),P(q,bottom),m)};let o=y<2.85?omit(a,b):null;if(!o){paint(0,1,y,h);return}paint(0,o[0],y,h);paint(o[1],1,y,h);paint(o[0],o[1],Math.max(2.85,y),h)}
 function cap(z,H,m){for(const r of z.faces)for(let i=1;i<r.length-1;i++)tri(P(r[0],H),P(r[i+1],H),P(r[i],H),m)}
 function solid(b,y,H,m='brick',roof='roof'){let z=shape(b);cap(z,H,roof);for(const [a,c] of z.edges)wall(a,c,y,H,m)}
 function mass(b,y,H,n,sty='ivory',spacing=3.8){const z=shape(b);cap(z,H,'roof');for(const [a,b] of z.edges){const len=L(a,b);if(len<.12)continue;const t=[(b[0]-a[0])/len,(b[1]-a[1])/len],N=[-t[1],t[0]],at=(d,r=0)=>[a[0]+t[0]*d+N[0]*r,a[1]+t[1]*d+N[1]*r];const num=Math.max(1,Math.round(len/spacing)),span=len/num,m=sty==='ivory'&&Math.abs(t[0])<.5?'brick':sty,hh=(H-y)/n;
 for(let j=0;j<n;j++){const l=y+j*hh,bot=l+(j?.57:.24),top=l+hh-.60;wall(a,b,l,bot,m);wall(a,b,top,l+hh,m);for(let i=0;i<num;i++){const left=i*span,right=(i+1)*span,p=left+span*(m==='brick'?.21:.13),q=right-span*(m==='brick'?.21:.13),r=Math.min(.17,span*.055);wall(at(left),at(p),bot,top,m);wall(at(q),at(right),bot,top,m);wall(at(p,r),at(q,r),bot,top,'glass');wall(at(p),at(p,r),bot,top,'gray');wall(at(q,r),at(q),bot,top,'gray');quad(P(at(p),bot),P(at(p,r),bot),P(at(q,r),bot),P(at(q),bot),'stone');quad(P(at(p),top),P(at(q),top),P(at(q,r),top),P(at(p,r),top),'stone');if(q-p>1){const mid=(q+p)/2;wall(at(mid-.035,r*.55),at(mid+.035,r*.55),bot,top,'deep');wall(at(p,r*.55),at(q,r*.55),bot+(top-bot)*.70,bot+(top-bot)*.70+.055,'light')}}}
 wall(a,b,H,H+.21,'ivory')}cap(z,H+.21,'roof')}
 function frame(b,H,sp,fin=false){mass(b,0,H,4,'ivory',sp);let [u,v,U,V]=b,w=(U-u)*.102;solid([u,v-.0014,u+w,V+.0014],.04,H+.40);solid([U-w,v-.0014,U,V+.0014],.04,H+.40);solid([u+.006,V-.012,U-.006,V+.002],H-.48,H+.26);if(fin)for(let i=0;i<9;i++){let k=u+(U-u)*(.692+i*.023);solid([k,V-.010,k+.005,V+.010],.22,H-.51,'ivory','ivory')}}
 const k=h.id;if(k==='G01'){frame([.035,.13,.965,.93],14.95,3.1);mass([.035,.035,.15,.69],0,15.8,4,'brick',2.8);solid([.81,.06,.94,.18],0,12.8);solid([.055,.085,.135,.35],15.8,16.65,'ivory')}
 if(k==='G02'){frame([.035,.12,.97,.92],15.3,3.65);mass([.045,.03,.105,.64],0,16.05,4,'brick',2.8);solid([.83,.08,.94,.18],0,10.5,'ivory');solid([.12,.18,.26,.27],15.3,15.74,'stone')}
 if(k==='G04'){frame([.035,.11,.965,.88],14.78,3.4,true);mass([.035,.06,.224,.68],0,15.65,4,'brick',2.85);mass([.81,.25,.96,.89],0,12.65,3,'ivory',3.1);solid([.11,.12,.23,.24],15.65,16.27,'ivory')}
 if(k==='G07'){mass([.026,.04,.955,.20],0,10.86,3,'brick',3.25);mass([.752,.16,.952,.916],0,12.94,3,'brick',3.67);mass([.107,.80,.963,.958],0,10.85,3,'ivory',3.18);mass([.116,.803,.903,.952],10.85,48.92,12,'brick',2.38);solid([.22,.822,.62,.924],49.13,50.03,'stone','gray');mass([.427,.951,.899,.964],10.86,32,7,'ivory',2.35);solid([.399,.927,.429,.964],10.86,32.23,'ivory','ivory')}
 const hip=(u,v,U,V,y,H,col='roof')=>{let a=uv(u,v),b=uv(U,v),e=uv(U,V),d=uv(u,V),p=uv(u+(U-u)*.16,(v+V)/2),q=uv(U-(U-u)*.16,(v+V)/2);quad(P(a,y),P(p,H),P(q,H),P(b,y),col);quad(P(e,y),P(q,H),P(p,H),P(d,y),col);tri(P(b,y),P(q,H),P(e,y),'tile');tri(P(d,y),P(p,H),P(a,y),'tile')},post=(u,v,H)=>solid([u-.24/W,v-.24/D,u+.24/W,v+.24/D],0,H,'stone','stone');
 if(k==='X03'){solid([.064,.18,.933,.85],3.03,3.27,'gray','shade');for(let x of [.12,.4,.64,.88])for(let z of [.26,.77])post(x,z,3.07);solid([.12,.23,.88,.25],2.70,3.04,'shade','shade')}
 for(const [k,d]of Object.entries(groups)){const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(d.p,3));ge.setAttribute('color',new T.Float32BufferAttribute(d.c,3));ge.computeVertexNormals();ge.computeBoundingSphere();const m=new T.Mesh(ge,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:k==='glass'?.42:.85,metalness:k==='glass'?.16:.02}));m.name=h.id+'-'+k;m.castShadow=m.receiveShadow=true;g.add(m)}return g}
