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
// Decode the byte planes directly into the original bit patterns. A shared XY may have a
// different rise or local layer. Keep both and apply the signed residual without quantization.
function pointTable65(src,n){
 const read=(a,l,i)=>src[a+i]|(src[a+l+i]<<8)|(src[a+2*l+i]<<16)|(src[a+3*l+i]<<24);
 const signed=v=>(v>>>1)^-(v&1);
 const first=read(0,1,0),again=n-first;
 verify(first>0&&first<=n&&src.length===4+13*n+4*first,'vertex table');
 const ax=4+n,az=ax+4*first,link=az+4*first,local=link+4*again,y=local+4*n,extra=y+4*first;
 const u=new Uint32Array(4*n),v=new Float32Array(u.buffer);
 let x=0,z=0,py=0,distance=0,made=0,reused=0;
 for(let i=0,j=0;i<n;i++,j+=4){
  u[j+3]=read(local,n,i);
  if(src[4+i]){
   verify(made<first,'unique XY');
   u[j]=x=(x+signed(read(ax,first,made)))|0;
   u[j+1]=z=(z+signed(read(az,first,made)))|0;
   u[j+2]=py=(py+signed(read(y,first,made)))|0;
   made++;
  }else{
   verify(reused<again,'repeated XY');
   distance+=signed(read(link,again,reused));
   verify(distance>0&&distance<=i,'XY distance');
   const p=j-4*distance;
   u[j]=u[p];u[j+1]=u[p+1];v[j+2]=v[p+2]+(v[j+3]-v[p+3]);
   u[j+2]+=signed(read(extra,again,reused++));
  }
 }
 verify(made===first&&reused===again,'vertex totals');
 return u;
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

async function restoreGround(raw,expected,yieldFrame){
 const hdr=new Uint32Array(raw,0,5),n=hdr[1]+hdr[2]+hdr[3],num=hdr[4];
 verify(hdr[0]===0x52323201&&raw.byteLength>=24+n*16+num*13&&num<=3*n,'ground');
 const out=new ArrayBuffer(16+n*52),ints=new Uint32Array(out),col=new Uint32Array(raw,20,n);
 ints.set(hdr.subarray(0,4));
 const src=new Uint8Array(raw,20+n*4,raw.byteLength-20-n*16);
 const table=pointTable65(src,num);await yieldFrame();
 const v=new Uint8Array(raw,20+n*4+src.length),m=3*n;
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
 const record=await restoreGround(pieces.get('surface65').slice().buffer,surfaceSHA,yieldFrame);
 record['data/grade22.bin']=await gradeTable65(pieces.get('grade65'));record['data/rise22.json']=pieces.get('data/rise22.json').slice();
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
