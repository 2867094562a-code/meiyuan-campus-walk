// 学术礼堂_001 and _003. The six paired dark insets interrupt the same light
// glass band. Preserve the centre pair served by entries24 and the closed flanks.
export function hallDoors45(h,art,lobby27){
 // Skip the former single pull on each pane. Build the pairs on the actual stiles.
 const a=lobby27(h,{...art,slab:(tag,...args)=>{
  if(tag!=='pull'&&tag!=='pullBrace')art.slab(tag,...args)
 }});
 const {height:H,bar,ticks,continuous,soff}=a;
 const head=H+2.675,steel=0x373e42,dark=0x242b31,silver=0xc9ccc9;
 const outer=ticks.filter(x=>Math.abs(x)<=9.17);
 // Recessed upper panel line. The original canopy has two separate horizontal reveals.
 continuous('hallLowerShadow',outer,-3.101,-3.073,soff+.123,soff+.179,0x505658,0x505658,0x505658,'metal');
 continuous('hallLowerReturn',outer,-3.097,-3.012,soff+.016,soff+.123,0xd9dad4,0xf6f6f1,0x676e70,'metal');
 continuous('hallTransom',outer,-.091,-.033,soff-.839,soff-.702,steel,steel,steel,'metal');
 for(const sign of [-1,1]){
  const band=(name,x,X,d,D,y,Y,c,kind='metal')=>bar(name,kind,sign===1?x:-X,sign===1?X:-x,d,D,y,Y,c);
  for(let i=0;i<3;i++){
   const mid=2.395+i*2.46;
   // Thin dark paired inserts offset behind the mullions, with a projecting cap.
   for(const side of [-1,1]){
    const u=mid+side*.259;
    const p=mid+side*.147;
    band('stainlessPull',p-.014,p+.014,-.174,-.143,H+.69,H+1.68,silver);
    for(const y of [.759,1.57])band('pullBase',p-.026,p+.026,-.143,-.025,H+y,H+y+.045,steel);
    band('upperInset',u-.219,u+.219,-.054,-.025,head-.707,head-.21,0x263139);
    band('upperInsetReturn',u-.23,u+.23,-.077,-.045,head-.735,head-.703,steel)
   }
   band('centreReturn',mid-.047,mid+.047,-.123,-.025,H+.13,head-.058,dark);
   band('centreCap',mid-.073,mid+.073,-.13,-.068,head-.09,head+.068,steel);
   // Each paired unit sits between two metal stiles. The glazed flanks remain closed.
   band('unitHead',mid-.612,mid+.612,-.116,-.04,head-.158,head-.068,steel);
   band('unitSill',mid-.605,mid+.605,-.112,-.053,H+.044,H+.105,silver);
   band('frostedBand',mid-.567,mid+.568,-.046,-.025,H+1.016,H+1.065,0xc6d0cf);
  }
  for(let j=0;j<4;j++){
   const u=1.78+j*1.23;
   band('darkStile',u-.044,u+.044,-.131,-.109,H+.018,soff-.096,steel)
  }
 }
 // Extend the old fins from their real bases, following both asymmetric halves.
 for(let i=1;i<ticks.length;i++){
  const mid=.5*(ticks[i-1]+ticks[i]);
  if(Math.abs(mid)<=7.55)continue;
  const u=ticks[i-1]+.189,y=Math.abs(mid)<a.full?H:.015;
  bar('louvreBlade','metal',u-.074,u+.073,-.647,-.404,y+2.92,soff-.115,0xaaaead);
  bar('louvreNose','metal',u-.083,u+.083,-.679,-.646,y+2.92,soff-.115,0xe2e3df)
 }
 return a
}
