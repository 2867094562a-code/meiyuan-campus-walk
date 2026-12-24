// Offline geometry provenance. Catalogue and game use exactly these source triangles.
import * as T from '../../vendor/three.module.js';
const PAL={L01:'566f83 627d94 566a81 728797 4e647d 647681 567391 607e99 516874 344b54',A:'476371 526c77 68818a 567382 536f79 71858b',N:'718d96 526d79 a1b7b8',C01:'536b73 74909a 63858d 637e82 839699 677f85 879c9e',D:'668995 86a0a1 496974',G:'839da5'};
const lin=(r,g,b)=>Math.round(r*4095)*16777216+Math.round(g*4095)*4096+Math.round(b*4095);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],minus=(a,b)=>a.map((x,i)=>x-b[i]),cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],area=p=>{let a=0;for(let i=1;i+1<p.length;i++)a+=Math.hypot(...cross(minus(p[i],p[0]),minus(p[i+1],p[0])))/2;return a};
function clip(p,fn){let a=p.at(-1),da=fn(a),o=[];for(const b of p){const db=fn(b);if((da>=0)!==(db>=0)){const k=da/(da-db);o.push(a.map((x,i)=>x+k*(b[i]-x)))}if(db>=0)o.push(b);a=b;da=db}return o}
function subtract(p,planes){let inside=p;for(const fn of planes){inside=clip(inside,fn);if(inside.length<3||area(inside)<.00003)return [p]}if(area(inside)>=area(p)-.00006)return [];let q=p,out=[];for(const fn of planes){const miss=clip(q,x=>-fn(x));if(miss.length>2&&area(miss)>.000035)out.push(miss);q=clip(q,fn);if(q.length<3)break}return out}
function triBounds(p){return[0,1,2].flatMap(i=>[Math.min(...p.map(q=>q[i])),Math.max(...p.map(q=>q[i]))])}
function cells(b,pad,fn){for(let x=Math.floor((b[0]-pad)/3);x<=Math.floor((b[1]+pad)/3);x++)for(let y=Math.floor((b[2]-pad)/3);y<=Math.floor((b[3]+pad)/3);y++)for(let z=Math.floor((b[4]-pad)/3);z<=Math.floor((b[5]+pad)/3);z++)fn(x+'/'+y+'/'+z)}
const xy=q=>q.map(x=>Math.round(x*10000)/10000);
export function compileGlassPlan(root,id){
 root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),vv=new T.Vector3(),panes=[],solids=[],meshes=[],grid=new Map();
 const key=PAL[id]?id:/^A|^W0[35]/.test(id)?'A':/^N/.test(id)?'N':/^D/.test(id)?'D':'G',lut=new Set((PAL[key]||'').split(' ').map(s=>{let c=new T.Color('#'+s);return lin(c.r,c.g,c.b)}));
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry?.getAttribute('position'))return;const ge=o.geometry,P=ge.attributes.position,C=ge.attributes.color,I=ge.index,nt=(I?.count??P.count)/3,M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld),MI=M.clone().invert(),meta={name:o.name,vertices:P.count,nt,glass:[],cut:[],patch:[],samples:[]},mi=meshes.push(meta)-1;
 const get=(j)=>vv.fromBufferAttribute(P,I?I.getX(j):j).applyMatrix4(M).toArray();
 for(let i=0;i<nt;i++){const ix=I?I.getX(i*3):i*3,vkey=C?lin(C.getX(ix),C.getY(ix),C.getZ(ix)):null,n=o.name;
 let isGlass=id==='L02'?/^L02_glass/.test(n):id==='W01'?n==='W01-glass':id==='L01'?n==='L01_screen_glass_soffit_roof'&&lut.has(vkey):id==='W02'?false:id==='C01'?n.endsWith('/glass')&&lut.has(vkey):/^D/.test(id)?n.endsWith('_glass')&&lut.has(vkey):/^[GX]/.test(id)?n.endsWith('-glass')&&lut.has(vkey):lut.has(vkey);
 if(isGlass)meta.glass.push(i);
 const p=[get(i*3),get(i*3+1),get(i*3+2)],N=cross(minus(p[1],p[0]),minus(p[2],p[0])),l=Math.hypot(...N);if(l<.006||Math.abs(N[1])/l>.20)continue;const b=triBounds(p),w=Math.hypot(b[1]-b[0],b[5]-b[4]),h=b[3]-b[2];if(h<(isGlass?.19:.39)||w<(isGlass?.14:.38))continue;
 const norm=N.map(x=>x/l),c=p[0].map((v,i)=>(v+p[1][i]+p[2][i])/3),t=[norm[2],0,-norm[0]],tL=Math.hypot(...t);t[0]/=tL;t[2]/=tL;
 if(isGlass){const uv=p.map(q=>[dot(t,q),q[1]]),orientation=Math.sign((uv[1][0]-uv[0][0])*(uv[2][1]-uv[0][1])-(uv[1][1]-uv[0][1])*(uv[2][0]-uv[0][0]));if(!orientation)continue;
 const planes=uv.map((s,i)=>{let e=uv[(i+1)%3],dx=e[0]-s[0],dy=e[1]-s[1],k=orientation/(Math.hypot(dx,dy)||1);return q=>k*(dx*(q[1]-s[1])-dy*(dot(t,q)-s[0]))});const n=panes.push({p,c,norm,b,planes})-1;cells(b,0,k=>{let a=grid.get(k);if(!a)grid.set(k,a=[]);a.push(n)});
 if(meta.samples.length<20&&l>1.3)meta.samples.push({p:xy(c),n:xy(norm)});
 }else{if(/glyph|emblem|logo|truss|furniture|seat|stairs|sign/i.test(n))continue;solids.push({mi,o,p,c,b,norm,i,MI})}
 }});
 for(const f of solids){const cand=new Set();cells(f.b,.93,k=>{for(const j of grid.get(k)||[])cand.add(j)});let pieces=[f.p];
 for(const j of cand){const g=panes[j];if(Math.abs(dot(f.norm,g.norm))<.994||Math.abs(dot(minus(g.c,f.c),f.norm))>.92||g.b[2]>=f.b[3]-.003||g.b[3]<=f.b[2]+.003)continue;
  const q=[];for(const p of pieces)q.push(...subtract(p,g.planes));pieces=q;if(!pieces.length)break;
 }
 if(pieces.length===1&&pieces[0]===f.p)continue;const m=meshes[f.mi];m.cut.push(f.i);for(const p of pieces)for(let j=1;j+1<p.length;j++){if(area([p[0],p[j],p[j+1]])<.000055)continue;m.patch.push(f.i);for(const v of [p[0],p[j],p[j+1]])m.patch.push(...xy(vv.fromArray(v).applyMatrix4(f.MI).toArray()))}}
 return {id,meshes:meshes.filter(m=>m.glass.length||m.cut.length),glass:meshes.reduce((a,m)=>a+m.glass.length,0),cuts:meshes.reduce((a,m)=>a+m.cut.length,0),generated:meshes.reduce((a,m)=>a+m.patch.length/10,0)};
}