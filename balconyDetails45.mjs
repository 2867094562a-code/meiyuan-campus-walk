// The old glass is registered by triangle index. All details here are small
// untextured reveals in the exterior band, leaving those indices untouched.
const iron=0x444143,rubber=0x646361,sill=0xbab4a7,dark=0x63514b;
export function doorReveal45(part,x,w,y,depth,clay,shared,lowCeiling=false){
 // Open centre. The glazing of each room remains behind the two slim jambs.
 const height=lowCeiling?1.825:shared?2.215:2.145,half=w/2,low=y+.38,top=low+height;
 for(const j of [-1,1]){
  part(x+j*(half-.039),depth,(top+low)/2,.078,height,.048,dark,true);
  part(x+j*(half+.04),depth+.024,(top+low)/2,.081,height,.033,clay,true);
 }
 part(x,depth,top-.049,w,.098,.06,iron,true);
 part(x,depth,low-.021,w+.072,.045,.059,sill,true);
 part(x+.094*w,depth+.004,(low+top)/2,.043,height-.137,.052,iron,true);
 // The ceiling and upper door head share the same bay, under a pale lintel.
 if(!lowCeiling)if(!lowCeiling)part(x,depth+.008,top+.142,w+.16,.274,.055,clay,true)
}
export function condenser45(part,x,y,dir=1){
 // Front panel and short heat exchanger grille. Base and brackets sit behind the guard.
 part(x,.321,y+.321,.695,.537,.144,0xc7c4bb,true);
 part(x,.241,y+.323,.444,.419,.031,0x767772,true);
 for(const j of [-1,0,1])part(x,.221,y+.323+.115*j,.43,.02,.022,0xa7aca8,true);
 part(x+dir*.287,.235,y+.438,.067,.048,.031,0x6b7c80,true);
 part(x,.318,y+.038,.732,.073,.168,rubber,true)
}
export function washer45(part,x,y){
 part(x,.302,y+.414,.557,.823,.197,0xc5c3bd,true);
 part(x,.297,y+.847,.579,.058,.216,0xcecdc5,true);
 part(x,.326,y+.884,.489,.025,.123,0x63767a,true);
 part(x,.188,y+.781,.487,.059,.032,0x7d8384,true)
}
export function trough45(part,x,y,w){
 part(x,.301,y+.722,w,.216,.184,0xa2a7a5,true);
 part(x,.302,y+.856,w+.042,.054,.222,0xd2d2ca,true);
 for(const dir of [-1,1]){
  const u=x+dir*w*.303;
  part(u,.382,y+.961,.028,.235,.028,0xc2c6c4,true);
  part(u,.325,y+1.077,.026,.026,.133,0xd7d9d8,true);
  part(u,.266,y+1.043,.025,.068,.025,0xc2c6c4,true);
  part(u,.32,y+.296,.053,.596,.067,0x7d807d,true)
 }
}
// Staggered ceramic joints on red masonry only, suppressed at subpixel size.
// Use each instance's local tangent so a rotated facade does not skew the bond.
export function masonry45(mesh,thin){
 const mat=mesh.material,pre=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 mat.customProgramCacheKey=()=>key+(thin?'/residence-red-slip45':'/residence-brick45');
 mat.onBeforeCompile=function(shader,r){
  pre.call(this,shader,r);
  shader.vertexShader='varying vec3 dormBond45;\n'+shader.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'dormBond45=vec3(0.);',
   '#if defined(USE_INSTANCING_COLOR) && defined(USE_INSTANCING)',
   'vec3 bondAt45=(instanceMatrix*vec4(position,1.0)).xyz;',
   'vec2 bondDir45=normalize(instanceMatrix[0].xz);',
   'float fired45=step(2.6*instanceColor.g,instanceColor.r)*step(.15,instanceColor.r)*step(.96,abs(normal.z));',
   'dormBond45=vec3(dot(bondAt45.xz,bondDir45),bondAt45.y,fired45);',
   '#endif'
  ].join('\n'));
  shader.fragmentShader='varying vec3 dormBond45;\n'+shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 tile45=dormBond45.xy/'+(thin?'vec2(.216,.071)':'vec2(.257,.085)')+';',
   'vec2 fw45=max(fwidth(tile45),vec2(.0001));',
   'tile45.x+=.5*mod(floor(tile45.y),2.);',
   'vec2 seam45=.5-abs(fract(tile45)-.5);',
   'vec2 fill45=smoothstep(vec2(.013,.039)-.47*fw45,vec2(.013,.039)+.47*fw45,seam45);',
   'float bondMix45=(1.-smoothstep(.29,.9,max(fw45.x,fw45.y)))*dormBond45.z;',
   'diffuseColor.rgb*=1.+bondMix45*(.026-.41*(1.-fill45.x*fill45.y));'
  ].join('\n'));
 }
}
