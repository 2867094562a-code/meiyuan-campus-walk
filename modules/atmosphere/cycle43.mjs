// Solar horizon at 06 and 18. Monotonic milliseconds are independent of frame clamps.
export function makeClock43(seconds=1200,now=()=>performance.now()){
 const period=Math.max(60,seconds)*1000;
 let base=6,start=now(),held=false;
 const read=()=>held?base:(base+((Math.max(0,now()-start)%period)*24/period))%24;
 const seek=(h,paused=false)=>{base=(h%24+24)%24;start=now();held=!!paused;return base};
 const hold=paused=>{if(!!paused!==held){base=read();start=now();held=!!paused}return base};
 return {read,seek,hold,isPaused:()=>held}
}
