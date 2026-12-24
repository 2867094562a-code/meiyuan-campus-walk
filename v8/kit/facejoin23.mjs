// Weld duplicate exposed patches without a surface-wide depth bias. Restrict the cut to axis-aligned
// opaque quads of the same local batch. Curved, transparent, articulated and fabric meshes stay intact.
const eps=.000006;
function pieces(p,q){
 const x0=Math.max(p[0],q[0]),y0=Math.max(p[1],q[1]),x1=Math.min(p[2],q[2]),y1=Math.min(p[3],q[3]);
 if(x1-x0<=eps||y1-y0<=eps)return null;
 const out=[];
 if(x0-p[0]>eps)out.push([p[0],p[1],x0,p[3]]);
 if(p[2]-x1>eps)out.push([x1,p[1],p[2],p[3]]);
 if(y0-p[1]>eps)out.push([x0,p[1],x1,y0]);
 if(p[3]-y1>eps)out.push([x0,y1,x1,p[3]]);
 return out
}
export function joinOpaque23(buf,quads,root){
 const groups=new Map(),patches={matte:new Map(),metal:new Map(),light:new Map()};
 const stats={quads:0,changed:0,dropped:0,area:0,before:0,after:0,additional:0,visiblePairs:0,unresolved:0};
 const verify=typeof process!=='undefined'&&process?.env?.CAMPUS_AUDIT23==='1';
 for(const [k,i]of quads){
  if(k==='glass')continue;
  const p=buf[k].p;
  let g=-1;
  for(let d=0;d<3;d++)if(Math.abs(p[i+d]-p[i+3+d])<eps&&Math.abs(p[i+d]-p[i+6+d])<eps&&Math.abs(p[i+d]-p[i+15+d])<eps){g=d;break}
  if(g<0)continue;
  const u=(g+1)%3,v=(g+2)%3,a=p[i+u],b=p[i+v],c=p[i+u+6],d=p[i+v+6];
  const e=p[i+u+3]-a,f=p[i+v+3]-b,w=p[i+u+15]-a,h=p[i+v+15]-b;
  if(Math.abs(e*f)+Math.abs(w*h)>1e-8||Math.abs(c-a)<eps||Math.abs(d-b)<eps)continue;
  const key=g+'_'+Math.round(p[i+g]*1e5);
  let list=groups.get(key);if(!list)groups.set(key,list=[]);
  const A=Math.abs((c-a)*(d-b)),R=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];
  list.push({i,k,g,u,v,z:p[i+g],dir:e*h-f*w<0?-1:1,A,R});stats.quads++
 }
 for(const list of groups.values()){
  if(list.length<2)continue;
  // First retain narrow trim and hardware, then subtract from supporting boards only.
  list.sort((a,b)=>a.A-b.A||b.i-a.i);
  const keep=[],tiles=new Map();
  for(const face of list){
   const [l,t,r,b]=face.R;
   let p=[face.R],seen=-1;
   const candidates=new Set();
   if((r-l)*(b-t)>86||Math.max(r-l,b-t)>45){for(const f of keep)candidates.add(f)}
   else for(let i=Math.floor(l);i<=Math.floor(r);i++)for(let j=Math.floor(t);j<=Math.floor(b);j++){
    const cell=tiles.get(4096*i+j);if(cell)for(const q of cell)candidates.add(q)
   }
   for(const prev of candidates){
    if(!p.length)break;
    if(face.dir!==prev.dir||Math.abs(face.z-prev.z)>eps)continue;
    const q=prev.R;
    if(q[0]>=r-eps||q[2]<=l+eps||q[1]>=b-eps||q[3]<=t+eps)continue;
    const newP=[];let match=false;
    for(const z of p){
     const cut=pieces(z,q);if(cut){match=true;newP.push(...cut)}else newP.push(z)
    }
    if(match)stats.visiblePairs++;
    p=newP
   }
   if(p.length!==1||p[0]!==face.R){
    stats.changed++;if(!p.length)stats.dropped++;
    stats.area+=Math.max(0,face.A-p.reduce((s,v)=>s+(v[2]-v[0])*(v[3]-v[1]),0));
    stats.additional+=p.length-1;
    patches[face.k].set(face.i,[face,p])
   }
   if(verify){
    face.out=p;
    for(const prev of candidates)if(prev.dir===face.dir&&Math.abs(prev.z-face.z)<=eps){
     if(prev.R[0]>=r-eps||prev.R[2]<=l+eps||prev.R[1]>=b-eps||prev.R[3]<=t+eps)continue;
     for(const z of p)for(const y of prev.out)if(pieces(z,y))stats.unresolved++;
    }
   }
   keep.push(face);
   for(let i=Math.floor(l);i<=Math.floor(r);i++)for(let j=Math.floor(t);j<=Math.floor(b);j++){
    const k=4096*i+j;let cell=tiles.get(k);if(!cell)tiles.set(k,cell=[]);cell.push(face)
   }
  }
 }
 for(const [k,changes]of Object.entries(patches)){
  let d=buf[k];stats.before+=d.p.length/9;
  if(changes.size){
   let pts=[],colors=[],last=0;
   for(const i of [...changes.keys()].sort((a,b)=>a-b)){
    while(last<i){pts.push(d.p[last]);colors.push(d.c[last]);last++}
    const [{g,u,v,z,dir},tiles]=changes.get(i);last=i+18;
    for(const [l,t,r,b] of tiles){
     const coords=[[l,t],[r,t],[r,b],[l,b]];
     for(const j of dir===1?[0,1,2,0,2,3]:[0,3,2,0,2,1]){
      const w=[0,0,0];w[g]=z;w[u]=coords[j][0];w[v]=coords[j][1];pts.push(...w);colors.push(d.c[i],d.c[i+1],d.c[i+2])
     }
    }
   }
   while(last<d.p.length){pts.push(d.p[last]);colors.push(d.c[last]);last++}
   d.p=pts;d.c=colors
  }
  stats.after+=d.p.length/9
 }
 if(verify){stats.area=Number(stats.area.toFixed(6));(root.userData.surfaces23??=[]).push(stats)}
}
