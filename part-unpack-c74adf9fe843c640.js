async function digest(v){if(!crypto?.subtle)return null;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',v))].map(n=>n.toString(16).padStart(2,'0')).join('')}
function verify(ok,label){if(!ok)throw Error('资源校验失败 '+label)}
function split(raw){
 const head=new DataView(raw);verify(head.getUint32(0,true)===0x4d5a5601,'header');
 const n=head.getUint32(4,true),entries=Object.entries(JSON.parse(new TextDecoder().decode(new Uint8Array(raw,8,n))));
 const pack=new Map();
 let pos=8+n;
 for(const [key,[i,count]]of entries){
  verify(pos===i+n+8&&count>0&&pos+count<=raw.byteLength,'offset');
  pack.set(key,new Uint8Array(raw,pos,count));pos+=count;
 }
 verify(pos===raw.byteLength,'length');return pack;
}
// Packed TIN grid. Built once next to the decoder and handed to the main
// thread. The order inside each bucket is the original face order.
function planarGrid66(raw){
 const [num,nf]=new Uint32Array(raw,0,2);
 verify(num>2&&nf>0&&nf<=65535&&raw.byteLength===8+12*num+6*nf,'grade grid');
 const p=new Float32Array(raw,8,num*3),i=new Uint16Array(raw,8+num*12,3*nf);
 const coeff=new Float64Array(8*nf),plane=new Float64Array(3*nf),ranges=new Int32Array(nf*4);
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
 for(let j=0;j<nf;j++){
  const a=i[j*3]*3,b=i[j*3+1]*3,c=i[j*3+2]*3;
  const x=p[a],z=p[a+1],u=p[b]-x,v=p[b+1]-z,l=p[c]-x,m=p[c+1]-z,det=u*m-v*l;
  verify(det>=1e-9,'grade face');
  const y=p[a+2],h=p[b+2]-y,k=p[c+2]-y,t=j*8;
  coeff[t]=x;coeff[t+1]=z;coeff[t+2]=m/det;coeff[t+3]=-l/det;coeff[t+4]=-v/det;coeff[t+5]=u/det;
  const gx=(h*m-v*k)/det,gz=(u*k-h*l)/det;
  plane[3*j]=gx;plane[3*j+1]=gz;plane[3*j+2]=y-x*gx-z*gz;
  const q=j*4;
  x0=Math.min(x0,ranges[q]=Math.floor(Math.min(x,p[b],p[c])/12));
  x1=Math.max(x1,ranges[q+1]=Math.floor(Math.max(x,p[b],p[c])/12));
  z0=Math.min(z0,ranges[q+2]=Math.floor(Math.min(z,p[b+1],p[c+1])/12));
  z1=Math.max(z1,ranges[q+3]=Math.floor(Math.max(z,p[b+1],p[c+1])/12));
 }
 const width=x1-x0+1,height=z1-z0+1;
 verify(width*height<500000,'grade span');
 const offset=new Uint32Array(width*height+1);
 for(let j=0;j<nf*4;j+=4)for(let x=ranges[j];x<=ranges[j+1];x++){
  const row=(x-x0)*height-z0+1;
  for(let z=ranges[j+2];z<=ranges[j+3];z++)offset[row+z]++
 }
 for(let j=1;j<offset.length;j++)offset[j]+=offset[j-1];
 const cursor=offset.slice(),faces=new Uint16Array(offset[offset.length-1]);
 for(let j=0;j<nf*4;j+=4)for(let x=ranges[j];x<=ranges[j+1];x++){
  const row=(x-x0)*height-z0;
  for(let z=ranges[j+2];z<=ranges[j+3];z++)faces[cursor[row+z]++]=j>>2
 }
 return {coeff,plane,offset,faces,width,height,x0,z0}
}
function useGrid66({coeff,plane,offset,faces,width,height,x0,z0}){
 let prior=-1;
 const tile=x=>Math.floor(x/12),cell=(x,z)=>x<x0||z<z0||x>=x0+width||z>=z0+height?-1:(x-x0)*height+z-z0;
 const grid={get:k=>k<0?null:faces.subarray(offset[k],offset[k+1])};
 function fits(j,x,z){
  const q=j*8,dx=x-coeff[q],dz=z-coeff[q+1],a=dx*coeff[q+2]+dz*coeff[q+3];
  if(a< -1e-7||a>1.0000001)return false;
  const b=dx*coeff[q+4]+dz*coeff[q+5];return b>=-1e-7&&a+b<=1.0000001
 }
 function find(x,z){
  if(prior>=0&&fits(prior,x,z))return prior;
  const key=cell(tile(x),tile(z));
  if(key<0)return -1;
  for(let j=offset[key];j<offset[key+1];j++)if(fits(faces[j],x,z))return prior=faces[j];
  return -1
 }
 return {grid,cell,plane,find,tile}
}
async function gradeTable65(src){
 const read=(a,l,i)=>src[a+i]|(src[a+l+i]<<8)|(src[a+2*l+i]<<16)|(src[a+3*l+i]<<24);
 const signed=v=>(v>>>1)^-(v&1);
 const n=read(0,2,0),m=read(0,2,1),b=8+16*n;
 verify(n>0&&m>0&&src.length===b+6*m,'grade dimensions');
 const out=new ArrayBuffer(8+12*n+6*m),hdr=new Uint32Array(out,0,2);
 hdr[0]=n;hdr[1]=m;
 const xyz=new Float32Array(out,8,3*n),u=new Uint32Array(out,8,3*n);
 let x=0,z=0,h=0;
 for(let i=0,j=0;i<n;i++,j+=3){
  x+=signed(read(8,n,i));z+=signed(read(8+4*n,n,i));h+=signed(read(8+8*n,n,i));
  xyz[j]=x/10000;xyz[j+1]=z/10000;xyz[j+2]=h/1000;
  u[j+2]+=signed(read(8+12*n,n,i));
 }
 const ix=new Uint16Array(out,8+12*n,3*m);
 for(let i=0,j=0;i<ix.length;i++){
  j+=signed(src[b+i]|src[b+ix.length+i]<<8);
  verify(j>=0&&j<n,'grade index');ix[i]=j;
 }
 const sum=await digest(out);
 verify(!sum||sum==='3441f15ad5e8ebd6756114fb4a5e5ca629aa71fbd0594c9b498939612e9f2705','grade match');
 return new Uint8Array(out);
}

// Reconstruct the exact float bits. A TIN vertex is an XY reference, not a
// height approximation. Each height stores the residual of its original bits.
async function restoreGround66(parts,raw,expected,yieldFrame){
 const from=k=>parts.get(k),header=from('surface66').slice(),hdr=new Uint32Array(header.buffer);
 const n=hdr[1]+hdr[2]+hdr[3],num=hdr[4],first=hdr[5],linked=hdr[6],far=hdr[7];
 verify(hdr.length===8&&hdr[0]===0x52323201&&n>0&&n<600000&&num<=3*n&&first<=num&&linked<=first,'surface');
 const planar=planarGrid66(raw),{plane,find}=useGrid66(planar),p=new Uint32Array(raw,8,new Uint32Array(raw,0,1)[0]*3);
 const read=(a,l,i)=>a[i]|a[l+i]<<8|a[2*l+i]<<16|a[3*l+i]<<24;
 const signed=v=>(v>>>1)^-(v&1);
 const numXY=first-linked,repeat=num-first;
 const flags=from('flags'),gx=from('tin'),dx=from('x'),dz=from('z'),rise=from('h'),dy=from('offsets'),refs=from('reuse'),corr=from('bias');
 const levels=new Uint32Array(from('layers').slice().buffer),colors=new Uint32Array(from('colors').slice().buffer);
 verify(flags.length===num&&gx.length===2*linked&&dx.length===4*numXY&&dz.length===4*numXY&&rise.length===4*first&&dy.length===num&&
   refs.length===4*repeat&&corr.length===4*repeat,'terrain fields');
 const table=new Uint32Array(num*4),v=new Float32Array(table.buffer);
 let ax=0,az=0,py=0,made=0,unique=0,used=0,reused=0,rel=0;
 for(let i=0,j=0;i<num;i++,j+=4){
  verify(dy[i]<levels.length,'layer');table[j+3]=levels[dy[i]];
  if(flags[i]){
   if(flags[i]===2){
    verify(used<linked,'grade references');
    const m=3*(gx[used]|gx[used+linked]<<8);used++;
    verify(m+1<p.length,'grade reference');
    table[j]=p[m];table[j+1]=p[m+1]
   }else{
    verify(flags[i]===1&&unique<numXY,'new point');
    table[j]=ax=(ax+signed(read(dx,numXY,unique)))|0;
    table[j+1]=az=(az+signed(read(dz,numXY,unique)))|0;
    unique++
   }
   const x=v[j],z=v[j+1],t=find(x,z)*3;
   v[j+2]=t<0?0:plane[t]*x+plane[t+1]*z+plane[t+2]+v[j+3];
   table[j+2]+=signed(read(rise,first,made++))
  }else{
   verify(reused<repeat,'duplicate point');
   rel+=signed(read(refs,repeat,reused));
   verify(rel>0&&rel<=i,'previous position');
   const base=j-4*rel;
   table[j]=table[base];table[j+1]=table[base+1];
   v[j+2]=v[base+2]+(v[j+3]-v[base+3]);
   table[j+2]+=signed(read(corr,repeat,reused++))
  }
  if((i&32767)===32767)await yieldFrame()
 }
 verify(made===first&&unique===numXY&&used===linked&&reused===repeat,'surface totals');
 const out=new ArrayBuffer(16+n*52),ints=new Uint32Array(out),indices=from('triangles'),diff=from('far'),palette=from('palette');
 verify(indices.length===3*n&&diff.length===4*far&&palette.length===n,'triangles');
 ints.set(hdr.subarray(0,4));
 // A short history covers the repeated triangle edge. Long-range references
 // follow a separate signed delta stream so one distant patch costs one delta.
 const history=new Uint32Array(32);
 let off=4,next=0,long=0,k=0;
 for(let i=0,j=0;i<n;i++){
  verify(palette[i]<colors.length,'palette');ints[off++]=colors[palette[i]];
  for(let l=0;l<3;l++,j++){
   const a=indices[j];
   let ix;
   if(!a)ix=next++;
   else if(a<=31){verify(a<=j,'history');ix=history[(j-a)&31]}
   else if(a<=63)ix=next-(a-31);
   else{
    if(a===255)verify(k<far,'long delta');
    ix=long+=signed(a===255?read(diff,far,k++):a-64)
   }
   verify(ix>=0&&ix<next&&ix<num,'terrain point');
   history[j&31]=ix;
   const pos=ix*4;
   ints[off++]=table[pos];ints[off++]=table[pos+1];ints[off++]=table[pos+2];ints[off++]=table[pos+3]
  }
  if((i&65535)===65535)await yieldFrame()
 }
 const sum=await digest(out);verify(next===num&&k===far&&(!sum||sum===expected),'ground match');
 return {surface:new Uint8Array(out),ground:sum?'bit-exact':'length-checked',planar}
}
async function decode56(src,name,entry,surfaceSHA,yieldFrame){
 const raw=new Uint8Array(src);
 const b=raw[0]===31&&raw[1]===139?await new Response(new Blob([src]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():src;
 const sum=await digest(b);verify(b.byteLength===entry.length&&(!sum||sum===entry.sha),name);
 if(name==='core')return restoreMeshes56(b);
 if(name!=='ground')return b;
 const pieces=split(b);
 const grade=await gradeTable65(pieces.get('grade65'));
 const record=await restoreGround66(pieces,grade.buffer,surfaceSHA,yieldFrame);
 record['data/grade22.bin']=grade;record['data/rise22.json']=pieces.get('data/rise22.json').slice();
 return record;
}
async function restoreMeshes56(buffer){
 const items=split(buffer),meta=JSON.parse(new TextDecoder().decode(items.get('mesh-check')));
 const caps=items.get('caps-delta').slice();
 verify(meta.cut>0&&meta.cut<caps.length&&meta.cut%4===0,'cap data');
 const values=new Uint32Array(caps.buffer,meta.cut);
 for(let i=1;i<values.length;i++)values[i]+=values[i-1];
 const src=items.get('mirror-lookup').slice(),[count,a,b]=new Uint32Array(src.buffer,0,3);
 verify(count>0&&count%3===0&&src.length===12+(a+b)*6+count*4,'mirror data');
 const lake=new Uint8Array(count*12);
 let offset=12,col=0;
 for(const n of [a,b]){
  const codes=new Uint16Array(src.buffer,offset+n*6,count);
  for(let i=0,j=0,o=col;i<count;i++,o+=12){
   j=(j+codes[i])&65535;verify(j<n,'reflection index');
   for(let k=0;k<6;k++)lake[o+k]=src[offset+k*n+j];
  }
  offset+=n*6+count*2;col+=6;
 }
 // Retain only the raised inscription. The crest is separate SVG-based geometry.
 const seal=items.get('mark-index').slice();
 const [size,unique,holes,plates]=new Uint32Array(seal.buffer,0,4);
 verify(size>0&&size%3===0&&unique>0&&unique<65536&&seal.length===16+12*unique+2*size,'lettering data');
 const codes=new Uint16Array(seal.buffer,16+12*unique),lettering=new Uint8Array(8+size*12);
 new Uint32Array(lettering.buffer,0,2).set([holes,plates]);
 for(let i=0,j=0,o=8;i<size;i++,o+=12){
  j=(j+codes[i])&65535;verify(j<unique,'lettering index');
  for(let k=0;k<12;k++)lettering[o+k]=seal[16+k*unique+j];
 }
 const [capHash,refHash,letterHash]=await Promise.all([digest(caps),digest(lake),digest(lettering.subarray(8))]);
 verify(!letterHash||letterHash===meta.lettering,'lettering hash');
 items.delete('mark-index');items.set('inscription56',lettering);
 verify(!capHash||capHash===meta.caps,'cap hash');verify(!refHash||refHash===meta.mirror,'mirror hash');
 for(const k of ['mesh-check','caps-delta','mirror-lookup'])items.delete(k);
 items.set('data/return-index.bin',caps);items.set('data/reflect21.bin',lake);
 return Object.fromEntries(items);
}
// One short-lived loader. Transfer decoded buffers without cloning the large terrain sheet.
self.onmessage=async({data:{manifest,paths,lengths}})=>{
 let terrainReady,buildingsReady;
 const next=new Promise(done=>{terrainReady=done}),finish=new Promise(done=>{buildingsReady=done});
 const release=name=>{if(name==='ground')terrainReady();else if(name==='core')buildingsReady()};
 const get=async name=>{
  const start=performance.now(),url=paths[name],expected=lengths[name];
  try{
   const r=await fetch(url,{priority:name==='ground'?'high':'low'});
   if(!r.ok)throw Error('status '+r.status);
   let src;
   if(!r.body){
    release(name);
    src=await r.arrayBuffer();
   }else if(r.headers.get('Content-Encoding')||Number(r.headers.get('Content-Length'))!==expected){
    // Proxies can omit Content-Length or return an already decoded payload.
    // Keep the same digest and length checks; never pretend decoded bytes are wire bytes.
    const reader=r.body.getReader(),parts=[],cap=Math.max(manifest[name].length,expected);
    let received=0,lastPulse=-Infinity;
    while(true){
     const {value,done}=await reader.read();if(done)break;
     if(!value.byteLength)continue;
     received+=value.byteLength;
     if(received>cap){await reader.cancel();throw Error('unexpected pack size')}
     parts.push(value);
     const now=performance.now();
     if(now-lastPulse>=1000){lastPulse=now;postMessage({name,pulse65:true})}
    }
    release(name);src=await new Blob(parts).arrayBuffer();
   }else{
    const reader=r.body.getReader(),bytes=new Uint8Array(expected);
    let total=0,mark=0,pulse=-Infinity;
    while(true){
     const row=await reader.read();
     if(row.done)break;
     total+=row.value.byteLength;
     if(total>expected){await reader.cancel();throw Error('extra bytes')}
     bytes.set(row.value,total-row.value.byteLength);
     if(total>=(name==='ground'?.95:.72)*expected)release(name);
     if(row.value.byteLength&&(!mark||total-mark>=65536||total===expected||performance.now()-pulse>=1000)){
      pulse=performance.now();
      postMessage({name,total});mark=total;
     }
    }
    verify(total===expected,'incomplete');src=bytes.buffer;
   }
   // Keep transfer, uncompressed input and processing time distinct. Resource
   // Timing can be unavailable or zero on a cache hit.
   const timing=performance.getEntriesByName?.(url)?.at(-1);
   const metrics={body:src.byteLength,receivedMs:Math.round(performance.now()-start),
    transferred:timing?.transferSize??null,encoded:timing?.encodedBodySize??null,
    declared:r.headers.has('Content-Length'),hasEncoding:r.headers.has('Content-Encoding')};
   const value=await decode56(src,name,manifest[name],manifest.surfaceSHA,async()=>{});
   const transfer=name==='ground'?[value.surface.buffer,value['data/grade22.bin'].buffer,value['data/rise22.json'].buffer,
    value.planar.plane.buffer,value.planar.coeff.buffer,value.planar.faces.buffer,value.planar.offset.buffer]:name==='core'?[...new Set(Object.values(value).map(v=>v.buffer))]:[value];
   postMessage({name,metrics,ok:true,ms:performance.now()-start,value},transfer);
  }catch(err){
   postMessage({name,failed:true,ms:performance.now()-start});
  }finally{release(name)}
 };
 const ground=get('ground');await next;
 const core=get('core');await finish;
 await Promise.all([ground,core,get('mips')]);
 self.close();
};
