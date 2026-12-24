export const skyFns=`
uniform float t,day,rain,twilight;
uniform vec3 sun,topCol,horizonCol;
uniform sampler2D noiseMap;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float cloudLayer(vec3 d){
 vec2 q=d.xz/max(.10,d.y+.15)*.12+vec2(t*.00043,-t*.00014);
 float n=texture2D(noiseMap,q).r*.74+texture2D(noiseMap,q*2.4-.17).r*.26;
 return smoothstep(mix(.49,.32,rain),mix(.69,.64,rain),n)*smoothstep(-.05,.12,d.y);
}
// Procedural ridges expressed in viewing angles, unrelated to access/campus boundaries.
float ridgeNoise(vec2 q){
 return .50*texture2D(noiseMap,q).r+.28*texture2D(noiseMap,q*2.67+.31).r+.15*texture2D(noiseMap,q*5.77+.64).r+.07*texture2D(noiseMap,q*12.6).r;
}
vec3 landscapeHaze(vec3 col,vec3 d,float eyeSun){
 if(d.y>.335)return col;
 vec2 q=normalize(d.xz+vec2(.0001));
 float shoulder=smoothstep(-.11,.70,-q.y)*.71+.06;
 float swell=smoothstep(.18,.88,-q.x);
 float dist=.018+(.085+.051*swell)*shoulder+.118*(ridgeNoise(q*1.4+.08)-.48);
 float mid=.004+.083*shoulder+.118*(ridgeNoise(q*2.2+.39)-.45);
 float edge=-.013+.071*shoulder+.089*(ridgeNoise(q*3.56+.13)-.51);
 vec3 farDay=mix(vec3(.23,.34,.425),vec3(.295,.212,.292),twilight);
 vec3 hillDay=mix(vec3(.068,.134,.149),vec3(.111,.094,.143),twilight);
 vec3 litMist=vec3(.53,.257,.157)*pow(eyeSun,7.)*twilight;
 vec3 haze=mix(vec3(.014,.022,.038),farDay+litMist,day);
 vec3 hill=mix(vec3(.007,.015,.025),hillDay+litMist*.43,day);
 vec3 nearHill=mix(vec3(.003,.008,.012),mix(vec3(.034,.072,.053),vec3(.075,.052,.077),twilight),day);
 float y=d.y;
 float banding=texture2D(noiseMap,vec2(q.x+q.y,.4*y)*5.68).r;
 float forest=texture2D(noiseMap,vec2(q.x+1.4*q.y,.46*y)*18.5).r-.42;
 float mist=1.-smoothstep(.0,.18,-y+.12);
 float rolling=.63+.39*banding+.56*forest;
 hill=mix(hill*rolling,haze,.28*(1.-mist));
 nearHill=mix(nearHill*(rolling+.26*forest),haze,.15+.31*(1.-mist));
 col=mix(col,haze,(1.-smoothstep(dist-.0048,dist+.0037,y))*(.8-rain*.34));
 col=mix(col,mix(hill,haze,.32),(1.-smoothstep(mid-.0015,mid+.0016,y))*(.84-rain*.22));
 float tuft=.008*(texture2D(noiseMap,q*15.).r-.47);
 col=mix(col,mix(nearHill,hill,.24),(1.-smoothstep(edge+tuft-.0021,edge+tuft+.0024,y))*(.90-rain*.26));
 return col;
}
vec3 skyColor(vec3 d,bool disc){
 float a=pow(clamp(d.y*1.16,0.,1.),.58),sd=max(dot(d,sun),0.),md=max(dot(d,-sun),0.);
 float gold=twilight*(1.-rain*.94);
 vec3 sky=mix(horizonCol,topCol,a);
 vec3 duskTop=mix(vec3(.075,.08,.203),vec3(.012,.048,.129),smoothstep(.16,.75,d.y));
 vec3 duskEdge=mix(vec3(.297,.135,.205),vec3(1.48,.26,.037),pow(sd,4.));
 vec3 duskSky=mix(duskEdge,duskTop,smoothstep(.035,.474,d.y));
 vec3 col=mix(sky,duskSky,1.06*gold)+vec3(.77,.25,.067)*gold*pow(sd,26.)*.43;
 float cov=cloudLayer(d);vec2 uvCloud=(d.xz+vec2(.065,-.162))/max(.114,d.y+.11)*vec2(.316,.331)+vec2(.321+t*.00044,.16);
 float veil=texture2D(noiseMap,uvCloud).r*.69+texture2D(noiseMap,uvCloud*2.5).r*.20+texture2D(noiseMap,uvCloud*6.2).r*.11;
 float vap=texture2D(noiseMap,uvCloud*.46+vec2(t*.0003,.121)).r;
 cov=mix(cov,smoothstep(.429,.673,veil)*smoothstep(-.016,.14,d.y),.76);
 vec3 cl=mix(vec3(.037,.049,.073),mix(vec3(.39,.52,.655),vec3(1.24,1.23,1.17),vap+pow(sd,12.)*.3),day);
 float scatter=(.48+.52*pow(sd,3.))*(1.-smoothstep(.19,.82,d.y));
 vec3 litCloud=mix(vec3(.24,.142,.203),vec3(1.74,.46,.14),smoothstep(.29,.68,veil)*scatter);
 litCloud+=vec3(1.23,.41,.13)*smoothstep(.47,.65,vap)*scatter*pow(sd,8.);
 cl=mix(cl,litCloud,gold);
 cl=mix(cl,mix(vec3(.040,.057,.073),vec3(.20,.24,.315),day),rain*.84);
 col=mix(col,cl,cov*(.86+.13*rain));col+=vec3(1.,.74,.44)*pow(sd,160.)*day*(.48+.21*twilight)*(1.-rain)*(1.-cov*.77);

 if(disc){
 float f=max(fwidth(sd),.000015);col+=vec3(5.8,4.3,2.65)*smoothstep(.99995-f,.99995+f,sd)*day*(1.-rain*.96)*(1.-cov*.86);
 float m=max(fwidth(md),.000014);col+=vec3(.98,1.04,1.15)*smoothstep(.99996-m,.99996+m,md)*(1.-day)*(1.-cov*.88)*(1.-rain);
 vec2 uv=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415926+.5)*vec2(580.,290.);vec2 cell=floor(uv),j=vec2(hash(cell+8.2),hash(cell+13.5))*.52+.24;
 float star=(1.-smoothstep(.018,.14,length(fract(uv)-j)))*step(.974,hash(cell));col+=vec3(.82,.88,1.)*star*(1.-day)*(1.-rain)*(1.-cov)*smoothstep(.03,.22,d.y);}
 return landscapeHaze(col,d,sd);}
`;
export const skyVert=`varying vec3 look;void main(){look=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`;
export const skyFrag=skyFns+`
varying vec3 look;
void main(){gl_FragColor=vec4(skyColor(normalize(look),true),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export const waterVert=`varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
export const waterFrag=skyFns+`
uniform vec4 shoreBounds;uniform sampler2D depthMap;uniform float fogD,waterKind,ice31;varying vec3 P;
uniform mat4 reflVP;uniform sampler2D reflMap;uniform float reflOn;
uniform vec4 fieldWeights25;uniform sampler2D shadow25;
void main(){
 vec2 uv=clamp((P.xz-shoreBounds.xy)/max(shoreBounds.zw,vec2(.01)),0.,1.);
 float depth=texture2D(depthMap,uv).r;
 vec2 p=P.xz;float d=distance(P,cameraPosition),close25=1.-smoothstep(14.,112.,d);
 vec3 V=normalize(cameraPosition-P);
 float clock31=ice31>.5&&waterKind<.5?0.:t;vec2 wind=vec2(.009,-.011)*clock31;
 vec2 drift=vec2(.217*p.x-.082*p.y,.177*p.y+.053*p.x);
 float m1=texture2D(noiseMap,drift*.18+wind*.56).r-.5;
 float m2=texture2D(noiseMap,drift*.44-wind*1.36+m1*.052).r-.5;
 float m3=texture2D(noiseMap,drift*vec2(.93,2.05)+vec2(-.023,.061)*clock31+m2*.08).r-.5;
 float m4=texture2D(noiseMap,drift.yx*vec2(.65,.42)+wind.yx*1.16).r-.5;
 float bodyPatch25=texture2D(noiseMap,p*.0062+m1*.021).r;
 vec2 sl=vec2(.024*m1+.046*m3+.051*m2,.064*m4-.019*m3+.048*m2)*(.34+.73*close25+.64*rain);
 if(rain>.008&&close25>.04){
  vec2 grid=p*1.49,cell=floor(grid),ctr=vec2(hash(cell+12.7),hash(cell+29.4))*.34+.33,v=fract(grid)-ctr;
  float age=fract(t*.93+hash(cell+3.7)),err=length(v)-age*.36;
  sl+=rain*close25*normalize(v+vec2(.0001))*.117*cos(err*112.)*exp(-36.*abs(err))*(1.-age)*smoothstep(.025,.15,age);
 }
 if(ice31>.5&&waterKind<.5)sl=vec2(m1,m2)*.014;
 vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
 float angle=clamp(dot(N,V),0.,1.);
 vec3 R=reflect(-V,N);R.y=max(.008,R.y);
 // A mineral edge under a green, slightly turbid water column. Vary the shift
 // along the bank to avoid a constant-width, luminous outline around each island.
 float deep=smoothstep(.002,.47,depth*(.96+.8*m1)+m2*.065);
 float edge=smoothstep(.018,.16,depth+.051*m3);
 float shade=clamp(dot(texture2D(shadow25,(p+vec2(576.,421.)+.25)/vec2(1216.,864.)),fieldWeights25),0.,1.);
 float dark=mix(.65,1.,edge)*(1.-shade*.592);
 vec3 body=mix(vec3(.128,.136,.059),vec3(.096,.129,.044),deep);
 body*=mix(.035,1.,day)*(1.-.19*rain)*(1.-.64*twilight)*(.95+.14*(bodyPatch25-.5)+.17*m1+.12*m2);
 // Broad backlighting and suspended matter. No camera ID enters the material.
 float backscatter25=smoothstep(-.72,.06,dot(R.xz,normalize(sun.xz+vec2(.00001))));
 body*=dark*(.942+.183*day*backscatter25);

 vec3 refl;
 if(reflOn>.5){
  vec4 pr=reflVP*vec4(P,1.);
  vec2 s=.5+.5*pr.xy/max(.001,pr.w);
  vec2 rr=s+vec2(sl.x*.126,sl.y*.242)*(.53+close25*.47)*smoothstep(.0,.12,depth);
  refl=texture2D(reflMap,clamp(rr,.003,.997),.38+rain*.5).rgb;
 }else refl=mix(horizonCol,topCol,smoothstep(.012,.68,R.y));
 float light=dot(refl,vec3(.2126,.7152,.0722));
 float cloud=smoothstep(.216,.61,light)*day;
 refl=mix(refl,vec3(light),.16+.18*cloud);
 refl=mix(refl,vec3(.305,.339,.288),cloud*(.412+.40*(1.-close25)));
 float fres=mix(.021,.103,close25)+.535*pow(1.-angle,3.61)+.14*twilight+.065*(1.-day);
 float reflection=clamp(fres*(.45+.55*edge)*(1.-.28*shade),.0,.87);
 vec3 C=mix(body,refl*mix(vec3(.86,.91,.78),vec3(1.),1.-day),reflection);
 float spark=pow(clamp(dot(R,sun),0.,1.),mix(1760.,210.,rain))*(1.-rain)*day;
 C+=vec3(1.,.87,.65)*spark*(.73+twilight*.83)*(1.-shade);
 float fog=1.-exp(-pow(d*fogD,2.));C=mix(C,horizonCol,fog*.35);
 float alpha=mix(.77,.992,edge)+.018*fres;
 // Frozen lake optics use the existing water triangles. No second coplanar sheet.
 if(ice31>.5&&waterKind<.5){
  vec2 a31=vec2(texture2D(noiseMap,p*.027).r,texture2D(noiseMap,p*.063+.254).r);
  float scuff=texture2D(noiseMap,vec2(.21*p.x+.313*p.y,.05*p.x-.033*p.y)+a31*.019).r;
  vec2 k31=p*.218+.126*a31+.016*scuff;
  vec2 cell31=floor(k31),local31=fract(k31);
  float dist1=15.,dist2=15.;
  for(int jj=-1;jj<=1;jj++)for(int ii=-1;ii<=1;ii++){
    vec2 off=vec2(float(ii),float(jj)),h=cell31+off;
    vec2 v=off+.12+.76*vec2(hash(h+7.),hash(h+105.))-local31;
    float k=dot(v,v);
    if(k<dist1){dist2=dist1;dist1=k;}else dist2=min(k,dist2);
  }
  float seam=(1.-smoothstep(.002,.013+min(d,.25*25.)*.002,dist2-dist1))*smoothstep(.17,.56,a31.y)*close25;
  float rough31=smoothstep(.13,.96,.68*a31.x+.32*a31.y+.06*scuff);
  float drift31=ice31>1.5?.47:.112;
  float frost=clamp((1.-edge)*.46+drift31+rough31*.58-.19,.04,.92);
  vec3 deepIce=mix(vec3(.117,.213,.242),vec3(.363,.509,.551),.176+.72*a31.y);
  vec3 under=mix(deepIce,vec3(.73,.824,.899),frost)+.136*(scuff-.495)+seam*.32;
  under*=mix(.112,.98,day)*(.97-.44*shade);
  float F=.102+.55*pow(1.-angle,3.8);
  C=mix(under,refl,F*(1.-rough31*.57)*(1.-frost*.52));
  C=mix(C,horizonCol,fog*.49);
  alpha=.773+.181*frost+.033*rough31;
 }
 gl_FragColor=vec4(C,clamp(alpha,.71,.995));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
