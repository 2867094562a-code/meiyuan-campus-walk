// The input is a virtual exhibit key. It contains no personal or real-world room data.
export function curtainsFor(key){
 let seed=0x811c9dc5;
 for(const c of 'campus-linen/'+key) seed=Math.imul(seed^c.charCodeAt(0),16777619);
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const n=Math.floor(rand()*4),pairs=[1,2,3,4,5,6];
 for(let i=5;i>0;--i){const j=Math.floor(rand()*(i+1));[pairs[i],pairs[j]]=[pairs[j],pairs[i]]}
 return pairs.slice(0,n).map(bed=>({bed,tone:Math.floor(rand()*5),phase:rand()*6.28}));
}
export function hangLinen(K,cloth,top,opening){
 const [color,border]=[['#8faead','#637f83'],['#96a9bd','#747f9a'],['#c4aca6','#a68481'],['#c0b49d','#948871'],['#a6b9ad','#728c83']][cloth.tone];
 const pleated=cloth.bed!==1&&cloth.phase>2.93;
 const start=-.982,end=opening-(pleated?.45:.052),bottom=pleated?1.901:1.803;
 const rows=[top-.012,top-.057,top-.282,2.126,bottom+.034,bottom];
 function pt(i,j){
  const t=i/48,a=t*16*Math.PI+cloth.phase,sag=Math.sin(t*Math.PI);
  return [start+(end-start)*t-.004*j*sag,rows[j]-.007*sag+.003*j*Math.cos(a),.469+Math.min(1,j/2)*.063+(.009+.003*j)*Math.sin(a)+.003*Math.cos(2*a)];
 }
 for(let i=0;i<48;i++)for(let j=0;j<5;j++)K.q(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j),j===0||j===4?border:color);
 for(let i=0;i<=48;i+=6){let p=pt(i,0);K.box(p[0],top-.008,.468,.021,.048,.033,border)}
}
export function roomNumber(index,order){
 if(index<0||index>8||order<1||order>99)throw RangeError('游戏门牌范围');
 return String(index+1)+String(order).padStart(2,'0');
}
