// Local geometry and deterministic tile noise for the campus atmosphere.
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,t)=>a+(b-a)*t;
export function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
export function bounds(r){const b=[Infinity,Infinity,-Infinity,-Infinity]; for(const p of r){b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1]);}return b;}
export function inside(r,x,z){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){let a=r[i],b=r[j];if((a[1]>z)!=(b[1]>z) && x < (b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
export function partsIndex(parts){return parts.filter(p=>p.o?.length>=3).map(p=>({...p,h:p.h||[],b:bounds(p.o)}));}
export function contains(parts,x,z){for(const p of parts){const b=p.b;if(x<b[0]||x>b[2]||z<b[1]||z>b[3])continue;if(inside(p.o,x,z)&&!p.h.some(h=>inside(h,x,z)))return true;}return false;}
export function lakeGeo(T,p){
const rv=r=>r.map(([x,z])=>new T.Vector2(x,-z));
const outer=rv(p.o),holes=(p.h||[]).map(rv);
const ids=T.ShapeUtils.triangulateShape(outer,holes), all=[...outer,...holes.flat()];
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(all.flatMap(v=>[v.x,0,-v.y]),3));g.setIndex(ids.flat());g.computeVertexNormals();return g;}
function dseg(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);}
export function lakeDepth(T,p){const b=p.b, n=p.h?.length?144:88, u=new Uint8Array(n*n); const rings=[p.o,...p.h];
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=mix(b[0],b[2],(i+.5)/n),z=mix(b[1],b[3],(j+.5)/n);let d=1e5;for(const r of rings)for(let k=0;k<r.length;k++)d=Math.min(d,dseg(x,z,r[k],r[(k+1)%r.length]));u[j*n+i]=Math.round(255*(contains([p],x,z)?clamp(d/15):0));}
const t=new T.DataTexture(u,n,n,T.RedFormat); t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;}
export function noiseTex(T){const n=128,u=new Uint8Array(n*n);let state=136511;
const grids=[3,6,12,24,48].map(res=>{const v=new Float32Array(res*res);for(let i=0;i<v.length;i++){state=(1664525*state+1013904223)>>>0;v[i]=state/4294967296;}return {res,v};});
for(let y=0;y<n;y++)for(let x=0;x<n;x++){let val=0,w=1,sum=0;for(const {res:r,v} of grids){const xx=x/n*r,zz=y/n*r,i=Math.floor(xx),j=Math.floor(zz),a=smooth(0,1,xx-i),c=smooth(0,1,zz-j),lookup=(ix,iz)=>v[(iz%r)*r+(ix%r)];val+=w*mix(mix(lookup(i,j),lookup(i+1,j),a),mix(lookup(i,j+1),lookup(i+1,j+1),a),c);sum+=w;w*=.53;}u[y*n+x]=Math.round(255*val/sum);}
const t=new T.DataTexture(u,n,n,T.RedFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;return t;}
