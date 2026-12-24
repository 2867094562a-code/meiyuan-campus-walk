
// Public evening appearance. No real room or occupant mapping.
export const lamplight=`
float segmentLight(vec2 b){
 vec3 v=fract(vec3(b.xyx)*vec3(.1031,.1030,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
vec3 diffuseNight(vec3 p,vec3 tint,float litGlass,float day){
 if(day>.998||p.y<.49)return vec3(0.);
 float dusk=1.-smoothstep(.12,.998,day);
 float warmth=segmentLight(floor(vec2(p.x*.147-p.z*.092,p.y*.234+p.z*.089)));
 vec3 ir=mix(vec3(.80,.545,.241),vec3(.74,.789,.849),smoothstep(.5,.94,warmth));
 vec3 color=vec3(0.);
 bool lib=p.x>85.45&&p.x<146.4&&p.z>51.15&&p.z<114.1;
 if(lib){
  vec2 q=p.xz-vec2(85.77,55.91);
  q=vec2(dot(q,vec2(.9968,-.079674)),dot(q,vec2(.079674,.9968)));
  float along=min(q.y,55.57-q.y)<min(q.x,56.00-q.x)?q.x:q.y;
  float h=(p.y-5.142)/3.792;
  float windowID=floor((along+.32)/5.825);
  float e=segmentLight(vec2(windowID,floor(h)*1.32+3.1));
  float on=smoothstep(.798,.934,e);
  float ceiling=.26+.74*smoothstep(.35,.89,fract(h));
  float streak=1.-smoothstep(.31,.49,abs(fract(.342*along+.32)-.5));
  float shade=1.-smoothstep(34.17,35.35,p.y);
  color+=mix(vec3(.71,.566,.344),vec3(.91,.712,.412),warmth)*(.009+.31*on*ceiling)*(.618+.382*streak)*litGlass*shade;
  color+=vec3(.038,.034,.027)*litGlass*(1.-smoothstep(3.4,4.9,p.y));
  color+=vec3(.009,.008,.006)*tint*(1.-litGlass);
 }else{
  vec2 cell=floor(vec2((p.x+p.z)*.21,p.y*.27));
  float on=smoothstep(.24,.59,segmentLight(cell));
  float band=1.-smoothstep(.14,.365,abs(fract(p.y*.265+.17)-.54));
  color+=ir*(.09+.62*on)*litGlass*(.17+.83*band);
  if(p.x< -17.7&&p.x> -79.5&&p.z>143.&&p.z<201.5){
   float border=smoothstep(16.7,17.25,p.y)*(1.-smoothstep(18.5,19.1,p.y));
   color+=vec3(.60,.255,.047)*(.52*border+.16*litGlass);
  }
  color+=vec3(.062,.035,.017)*tint.r*(1.-smoothstep(1.3,8.5,p.y));
 }
 return color*dusk;
}`;
