// Geometric 圖 with independent orientation and stroke proportions.
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const frame=(x,y,w,h,t)=>({outer:rect(x,y,w,h),holes:[rect(x+t,y+t,w-t*2,h-t*2).reverse()]});
export const glyph=[frame(.09,.06,.82,.88,.05),frame(.319,.16,.362,.137,.038),{outer:rect(.217,.35,.566,.04),holes:[]},{outer:rect(.475,.30,.05,.05),holes:[]},frame(.23,.455,.54,.38,.046),frame(.36,.55,.28,.19,.044)];
