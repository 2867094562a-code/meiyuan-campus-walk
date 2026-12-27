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
async function restoreGround(raw,expected,yieldFrame){
 const hdr=new Uint32Array(raw,0,5),n=hdr[1]+hdr[2]+hdr[3],num=hdr[4];
 verify(hdr[0]===0x52323201&&raw.byteLength===20+n*16+num*16&&num<=3*n,'ground');
 const out=new ArrayBuffer(16+n*52),ints=new Uint32Array(out),col=new Uint32Array(raw,20,n);
 ints.set(hdr.subarray(0,4));
 const src=new Uint8Array(raw,20+n*4,num*16),pt=new Uint8Array(src.length);
 for(let k=0;k<16;k++){
  let last=0;for(let p=0;p<num;p++)pt[p*16+k]=last^=src[num*k+p];
  if(k===7)await yieldFrame()
 }
 const table=new Uint32Array(pt.buffer),v=new Uint8Array(raw,20+n*4+src.length),m=3*n;
 let next=0,o=4;
 for(let i=0,j=0;i<n;i++){
  ints[o++]=col[i];
  for(let k=0;k<3;k++,j++){
   const code=v[j]|v[j+m]<<8|v[j+2*m]<<16|v[j+3*m]<<24;
   const ix=code===0?next++:next-code;
   verify(ix>=0&&ix<num,'index');
   const u=ix*4;ints[o++]=table[u];ints[o++]=table[u+1];ints[o++]=table[u+2];ints[o++]=table[u+3];
  }
  if((i&65535)===65535)await yieldFrame()
 }
 const sum=await digest(out);verify(next===num&&(!sum||sum===expected),'ground match');
 return {surface:new Uint8Array(out),ground:sum?'bit-exact':'length-checked'};
}
async function decode56(src,name,entry,surfaceSHA,yieldFrame){
 const raw=new Uint8Array(src);
 const b=raw[0]===31&&raw[1]===139?await new Response(new Blob([src]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():src;
 const sum=await digest(b);verify(b.byteLength===entry.length&&(!sum||sum===entry.sha),name);
 if(name==='core')return restoreMeshes56(b);
 if(name!=='ground')return b;
 const pieces=split(b);
 const record=await restoreGround(pieces.get('surface').slice().buffer,surfaceSHA,yieldFrame);
 for(const k of ['data/grade22.bin','data/rise22.json'])record[k]=pieces.get(k).slice();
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
   if(!r.body||r.headers.get('Content-Encoding')||Number(r.headers.get('Content-Length'))!==expected){
    release(name);
    src=await r.arrayBuffer();
   }else{
    const reader=r.body.getReader(),bytes=new Uint8Array(expected);
    let total=0,mark=0;
    while(true){
     const row=await reader.read();
     if(row.done)break;
     total+=row.value.byteLength;
     if(total>expected){await reader.cancel();throw Error('extra bytes')}
     bytes.set(row.value,total-row.value.byteLength);
     if(total>=(name==='ground'?.95:.72)*expected)release(name);
     if(!mark||total-mark>=65536||total===expected){
      postMessage({name,total});mark=total;
     }
    }
    verify(total===expected,'incomplete');src=bytes.buffer;
   }
   const value=await decode56(src,name,manifest[name],manifest.surfaceSHA,async()=>{});
   const transfer=name==='ground'?[value.surface.buffer,value['data/grade22.bin'].buffer,value['data/rise22.json'].buffer]:name==='core'?[...new Set(Object.values(value).map(v=>v.buffer))]:[value];
   postMessage({name,ok:true,ms:performance.now()-start,value},transfer);
  }catch(err){
   postMessage({name,failed:true,ms:performance.now()-start});
  }finally{release(name)}
 };
 const ground=get('ground');await next;
 const core=get('core');await finish;
 await Promise.all([ground,core,get('mips')]);
 self.close();
};
