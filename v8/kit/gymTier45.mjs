// W01. Elevated cross aisle and blue seating visible in reference 054.
// This is a local gallery inside the gym. Row counts and the two return stairs
// fit the available shell; they do not claim another independently mapped floor.
export function gymTier45(K,api,tools,seat28){
 const {B,level,rail}=tools(K,api);
 const rise=.183,H=.024+26*rise,pitch=1.243,tread=pitch/3,start=11.175,endStart=18.16;
 const first=start-.645*pitch,endFirst=endStart-.645*pitch,rear=start+4*pitch;
 const blue='#27649f',pale='#d4dfe0',slate='#808c94',steel='#a7b3b9';
 const id='gallery-',lip=8.96,corner=15.96,turn=9.51,access=-18.62;
 let seq=352;
 function deck(name,x,X,z,Z){
  level(id+name,(x+X)/2,(z+Z)/2,X-x,Math.abs(z-Z),H,slate,H-.205);
 }
 function edge(name,x,z,y,X,Z,Y){
  // The sloping top tube previously lined up with the rear rows' seated
  // sightlines. Raise both it and the end return. Keep all three rails.
  const height=name.includes('partition')?1.132:name==='end'?1.052:.979;
  rail(id+name,x,z,y,X,Z,Y,height,false,name.endsWith('-front')?1.1325:name.endsWith('-partition')?.76:0);
 }
 // Along a row of seats, move the stair noses forward so the third tread
 // and the seat exit share the same elevation. The first tread stays off the aisle.
 function steps(key,across,a,b,sign,rows){
  const isEnd=across,offset=isEnd?endFirst:first;
  for(let i=0;i<=rows*3;i++){
   const tail=i===rows*3,d=tail?pitch*.645:tread;
   const v=offset+i*tread+d/2,u=(a+b)*.5,w=b-a;
   const y=H+(tail?i:i+1)*rise;
   level(id+key+'-'+i,isEnd?v:u,isEnd?u:sign*v,isEnd?d:w,isEnd?w:d,y,i%2?steel:'#b9c3c7',y-.214);
   if(!tail)B(isEnd?v-.167:u,y+.003,isEnd?u:sign*(v-.167),isEnd?.032:w-.086,.006,isEnd?w-.086:.032,pale)
  }
 }
 for(const s of [-1,1]){
  const key=s+'-';
  // Two approaches beside the end without low seating. Turn onto a short
  // level return before reaching the front walkway. No landing spans the court.
  for(let i=0;i<26;i++){
   const z=s*(7.18+(i+.5)*.30),y=.024+(i+1)*rise;
   level(id+key+'entry-'+i,-19.48,z,1.72,.30,y,i%2?'#a0abb2':'#aab4b9',.024);
   B(-19.48,y+.003,z-s*.12,1.604,.006,.026,pale);
  }
  for(const x of [-20.34,access])edge(key+'climb-'+x,x,s*7.19,.207,x,s*14.965,H);
  deck(key+'return',-20.34,access,s*14.98,s*rear);
  edge(key+'return',-20.34,s*14.98,H,-20.34,s*rear,H);
  edge(key+'back',-20.34,s*rear,H,-17.20,s*rear,H);
  deck(key+'connector',access,-17.20,s*first,s*rear);
  deck(key+'front',access,corner,s*lip,s*first);
  deck(key+'turn',corner,endFirst,s*turn,s*first);
  // The lower flight beside the elevated deck has a separate railing.
  edge(key+'inside',access,s*lip,H,access,s*14.98,H);
  edge(key+'front',access,s*lip,H,corner,s*lip,H);
  const cx=(access+corner)*.5,L=corner-access;
  B(cx,H-.109,s*(lip-.027),L,.547,.079,blue);
  B(cx,H+.16,s*(lip-.073),L,.048,.064,pale,'metal');
  B(cx,H-.355,s*(lip-.073),L,.035,.051,'#548dbe');
  for(let i=1;i<19;i++)B(access+i*L/19,H-.10,s*(lip-.069),.014,.46,.011,'#1b5588');
  for(const [j,[a,b]] of [[-17.20,-15.84],[-9.69,-8.28],[-.74,.74],[8.28,9.69],[15.84,17.20]].entries())
   steps(key+'aisle-'+j,false,a,b,s,4);
  for(const side of [-1,1]){
   const tag=key+side+'-';
   const x=17.20*side;
   edge(tag+'outside',x,s*first,H+rise,x,s*(start+3.36*pitch),H+12*rise);
   edge(tag+'top',x,s*(start+3.36*pitch),H+12*rise,x,s*rear,H+12*rise);
   // The wood cheeks separate the inner bank from one side of each
   // intermediate stair. Every row can still be left via its open side.
   edge(tag+'partition',side*8.28,s*(first-.038),H+rise-.015,side*8.28,s*(start+3.36*pitch),H+12*rise);
   edge(tag+'partition-top',side*8.28,s*(start+3.36*pitch),H+12*rise,side*8.28,s*rear,H+12*rise);
   for(let j=0;j<4;j++){
    const b=start+j*pitch,y=H+(j+1)*3*rise;
    B(side*8.28,y+.161,s*(b+.5*pitch),.053,.916,pitch-.021,j%2?'#b88451':'#be9163');
    for(const [k,[lo,hi,n]] of [[.74,8.28,10],[9.69,15.84,8]].entries()){
     const name=tag+j+'-'+k,x=side*(lo+hi)/2,w=hi-lo;
     level(id+name,x,s*(b+.5*pitch),w,pitch,y,slate,y-.565);
     B(x,y-.28,s*(b-.009),w-.014,.503,.018,j===0?blue:'#9b8068');
     B(x,y-.042,s*(b-.02),w-.009,.053,.027,pale,'metal');
     for(let i=0;i<n;i++){
      const px=side*(lo+(i+.5)*w/n);
      seat28(K,api,'gym-tier-'+name+'-'+i,px,y,s*(b+.937),-s,false,seq++)
     }
    }
   }
  }
  edge(key+'join',17.20,s*first,H,endFirst,s*first,H);
  edge(key+'end-turn',endFirst,s*turn,H,endFirst,s*first,H);
  steps(key+'end-aisle',true,s<0?-turn:8.11,s<0?-8.11:turn,s,2);
  edge(key+'end-edge',endFirst,s*turn,H+rise,endStart+1.36*pitch,s*turn,H+6*rise);
  edge(key+'end-rail',endStart+1.36*pitch,s*turn,H+6*rise,endStart+2*pitch,s*turn,H+6*rise);
  for(let j=0;j<2;j++){
   const b=endStart+j*pitch,y=H+(j+1)*3*rise,cz=s*4.395;
   level(id+key+'end-'+j,b+pitch*.5,cz,pitch,7.43,y,slate,y-.565);
   B(b-.009,y-.28,cz,.018,.503,7.414,j===0?blue:'#9b8068');
   B(b-.02,y-.042,cz,.027,.053,7.419,pale,'metal');
   for(let i=0;i<10;i++){
    const x=b+.937,z=s*(.68+(i+.5)*.743),name='gym-tier-end-'+key+j+'-'+i,index=seq++;
    K?.at(x,y,z,Math.PI/2,()=>seat28(K,null,name,0,0,0,-1,false,index));
    const col=api?.box(name,x,z,.455,.686,y,y+.846);
    api?.seat(name,x,z,y+.444,Math.PI/2,y,col,[[x-.643,z],[x-.643,z-.223],[x-.643,z+.223]],'体育馆高区端侧座')
   }
  }
 }
 deck('end',corner,endFirst,-turn,turn);
 // Landings in front of rows are continuous including the gap between
 // consecutive aisle slots. Decks and guards retain free space below.
 for(const s of [-1,1])for(const [i,[lo,hi]] of [[.74,8.28],[9.69,15.84]].entries()){
  for(const side of [-1,1])deck('apron-'+s+'-'+side+'-'+i,side>0?lo:-hi,side>0?hi:-lo,s*first,s*start);
 }
 for(const s of [-1,1])deck('apron-end-'+s,endFirst,endStart,s*.68,s*8.11);
 steps('end-mid',true,-.68,.68,1,2);
 edge('end',corner,-lip,H,corner,lip,H);
 B(corner-.027,H-.109,0,.079,.547,lip*2,blue);
 B(corner-.073,H+.16,0,.064,.048,lip*2,pale,'metal');
 B(corner-.073,H-.355,0,.051,.035,lip*2,'#548dbe');
}
