var Pe=new Float32Array(256);for(let i=0;i<=255;i++){let t=i/255;Pe[i]=t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}var ue=class{constructor(t){if(typeof t=="string"&&/^#[\da-f]{6}$/i.test(t)&&(t=Number.parseInt(t.slice(1),16)),!Number.isInteger(t)||t<0||t>16777215)throw Error("Unknown material colour");this.r=Pe[t>>16],this.g=Pe[t>>8&255],this.b=Pe[t&255]}},he=class i{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}clone(){return new i(this.x,this.y,this.z)}length(){let{x:t,y:e,z:n}=this;return Math.sqrt(t*t+e*e+n*n)}normalize(){let t=1/(this.length()||1);return this.x*=t,this.y*=t,this.z*=t,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}crossVectors(t,e){let n=t.y*e.z-t.z*e.y,o=t.z*e.x-t.x*e.z,s=t.x*e.y-t.y*e.x;return this.x=n,this.y=o,this.z=s,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}toArray(){return[this.x,this.y,this.z]}};function o1(i,t,{normal:e,box:n,sphere:o}){let s=new i.BufferAttribute(e,3);s.needsUpdate=!0,t.setAttribute("normal",s),t.boundingBox=new i.Box3(new i.Vector3(...n.slice(0,3)),new i.Vector3(...n.slice(3))),t.boundingSphere=new i.Sphere(new i.Vector3(...o.slice(0,3)),o[3])}function s1(i){let t=new Float32Array(i.length),e=1/0,n=1/0,o=1/0,s=-1/0,r=-1/0,c=-1/0;for(let u=0;u<i.length;u+=9){let f=i[u],d=i[u+1],h=i[u+2],m=i[u+3],A=i[u+4],x=i[u+5],g=i[u+6],C=i[u+7],y=i[u+8];e=Math.min(e,f,m,g),n=Math.min(n,d,A,C),o=Math.min(o,h,x,y),s=Math.max(s,f,m,g),r=Math.max(r,d,A,C),c=Math.max(c,h,x,y);let b=g-m,p=C-A,S=y-x,R=f-m,L=d-A,T=h-x,D=Math.fround(p*T-S*L),k=Math.fround(S*R-b*T),w=Math.fround(b*L-p*R),I=1/(Math.sqrt(D*D+k*k+w*w)||1);t[u]=t[u+3]=t[u+6]=D*I,t[u+1]=t[u+4]=t[u+7]=k*I,t[u+2]=t[u+5]=t[u+8]=w*I}let l={x:(e+s)*.5,y:(n+r)*.5,z:(o+c)*.5},a=0;for(let u=0;u<i.length;u+=3){let f=i[u]-l.x,d=i[u+1]-l.y,h=i[u+2]-l.z;a=Math.max(a,f*f+d*d+h*h)}return{normal:t,box:[e,n,o,s,r,c],sphere:[l.x,l.y,l.z,Math.sqrt(a)]}}function r1(i,t){let e=Math.max(i[0],t[0]),n=Math.max(i[1],t[1]),o=Math.min(i[2],t[2]),s=Math.min(i[3],t[3]);if(o-e<=6e-6||s-n<=6e-6)return null;let r=[];return e-i[0]>6e-6&&r.push([i[0],i[1],e,i[3]]),i[2]-o>6e-6&&r.push([o,i[1],i[2],i[3]]),n-i[1]>6e-6&&r.push([e,i[1],o,n]),i[3]-s>6e-6&&r.push([e,s,o,i[3]]),r}function a1(i,t,e){for(let n of Dn(i,t,e));}function*Dn(i,t,e){let n=0,o=new Map,s={matte:new Map,metal:new Map,light:new Map},r={quads:0,changed:0,dropped:0,area:0,before:0,after:0,additional:0,visiblePairs:0,unresolved:0},c=typeof process<"u"&&process?.env?.CAMPUS_AUDIT23==="1";for(let[l,a]of t){if(++n>=576&&(n=0,yield"planes"),l==="glass")continue;let u=i[l].p,f=-1;for(let D=0;D<3;D++)if(Math.abs(u[a+D]-u[a+3+D])<6e-6&&Math.abs(u[a+D]-u[a+6+D])<6e-6&&Math.abs(u[a+D]-u[a+15+D])<6e-6){f=D;break}if(f<0)continue;let d=(f+1)%3,h=(f+2)%3,m=u[a+d],A=u[a+h],x=u[a+d+6],g=u[a+h+6],C=u[a+d+3]-m,y=u[a+h+3]-A,b=u[a+d+15]-m,p=u[a+h+15]-A;if(Math.abs(C*y)+Math.abs(b*p)>1e-8||Math.abs(x-m)<6e-6||Math.abs(g-A)<6e-6)continue;let S=f+"_"+Math.round(u[a+f]*1e5),R=o.get(S);R||o.set(S,R=[]);let L=Math.abs((x-m)*(g-A)),T=[Math.min(m,x),Math.min(A,g),Math.max(m,x),Math.max(A,g)];R.push({i:a,k:l,g:f,u:d,v:h,z:u[a+f],dir:C*p-y*b<0?-1:1,A:L,R:T}),r.quads++}n=0;for(let l of o.values()){if(l.length<2)continue;(n+=l.length)>=180&&(n=0,yield"surfaces"),l.sort((f,d)=>f.A-d.A||d.i-f.i);let a=[],u=new Map;for(let f of l){let[d,h,m,A]=f.R,x=[f.R],g=-1,C=new Set;if((m-d)*(A-h)>86||Math.max(m-d,A-h)>45)for(let y of a)C.add(y);else for(let y=Math.floor(d);y<=Math.floor(m);y++)for(let b=Math.floor(h);b<=Math.floor(A);b++){let p=u.get(4096*y+b);if(p)for(let S of p)C.add(S)}for(let y of C){if(!x.length)break;if(f.dir!==y.dir||Math.abs(f.z-y.z)>6e-6)continue;let b=y.R;if(b[0]>=m-6e-6||b[2]<=d+6e-6||b[1]>=A-6e-6||b[3]<=h+6e-6)continue;let p=[],S=!1;for(let R of x){let L=r1(R,b);L?(S=!0,p.push(...L)):p.push(R)}S&&r.visiblePairs++,x=p}if((x.length!==1||x[0]!==f.R)&&(r.changed++,x.length||r.dropped++,r.area+=Math.max(0,f.A-x.reduce((y,b)=>y+(b[2]-b[0])*(b[3]-b[1]),0)),r.additional+=x.length-1,s[f.k].set(f.i,[f,x])),c){f.out=x;for(let y of C)if(y.dir===f.dir&&Math.abs(y.z-f.z)<=6e-6){if(y.R[0]>=m-6e-6||y.R[2]<=d+6e-6||y.R[1]>=A-6e-6||y.R[3]<=h+6e-6)continue;for(let b of x)for(let p of y.out)r1(b,p)&&r.unresolved++}}a.push(f);for(let y=Math.floor(d);y<=Math.floor(m);y++)for(let b=Math.floor(h);b<=Math.floor(A);b++){let p=4096*y+b,S=u.get(p);S||u.set(p,S=[]),S.push(f)}}}for(let[l,a]of Object.entries(s)){let u=i[l];if(r.before+=u.p.length/9,a.size){let f=u.p.length;for(let[,x]of a.values())f+=18*(x.length-1);let d=new Float32Array(f),h=new Float32Array(f),m=0,A=0;for(let x of[...a.keys()].sort((g,C)=>g-C)){for(;m<x;)d[A]=u.p[m],h[A++]=u.c[m++];let[{g,u:C,v:y,z:b,dir:p},S]=a.get(x);m=x+18;for(let[R,L,T,D]of S){let k=[[R,L],[T,L],[T,D],[R,D]];for(let w of p===1?[0,1,2,0,2,3]:[0,3,2,0,2,1])d[A+g]=b,d[A+C]=k[w][0],d[A+y]=k[w][1],h[A++]=u.c[x],h[A++]=u.c[x+1],h[A++]=u.c[x+2]}}for(;m<u.p.length;)d[A]=u.p[m],h[A++]=u.c[m++];if(A!==f)throw Error("Invalid face stream");u.p=d,u.c=h,f>36e3&&(yield"cut-outs")}r.after+=u.p.length/9}c&&(r.area=Number(r.area.toFixed(6)),(e.userData.surfaces23??=[]).push(r))}function qt(i,t,e,n){let o=["matte","metal","light","glass"],s=Object.fromEntries(o.map(w=>[w,{p:[],c:[]}])),r=[],c=new Map,l=[[0,0,0,1,0]],a=(w,I,_)=>[w,I,_],u=Math.PI*2;function f(w){let[I,_,v,M,E]=l[l.length-1];return[I+w[0]*M+w[2]*E,_+w[1],v-w[0]*E+w[2]*M]}function d(w,I,_,v,M){let E=f([w,I,_]),[,,,P,B]=l[l.length-1],F=Math.cos(v),N=Math.sin(v);l.push([...E,P*F-B*N,B*F+P*N]);try{M()}finally{l.pop()}}function h(w,I,_,v,M="matte"){let E=s[M],P=c.get(v);P||(P=new i.Color(v),c.set(v,P));let B=l[l.length-1],F=B[0],N=B[1],O=B[2],U=B[3],G=B[4];for(let z=0;z<3;z++){let V=z===0?w:z===1?I:_;E.p.push(F+V[0]*U+V[2]*G,N+V[1],O-V[0]*G+V[2]*U),E.c.push(P.r,P.g,P.b)}}function m(w,I,_,v,M,E="matte"){h(w,I,_,M,E),h(w,_,v,M,E)}function A(w,I,_,v,M,E,P,B="matte"){if(B!=="glass")for(let V=0;V<6;V++)r.push([B,s[B].p.length+18*V]);let F=w+v/2,N=w-v/2,O=I+M/2,U=I-M/2,G=_+E/2,z=_-E/2;m(a(N,U,z),a(N,O,z),a(F,O,z),a(F,U,z),P,B),m(a(F,U,G),a(F,O,G),a(N,O,G),a(N,U,G),P,B),m(a(N,U,G),a(N,O,G),a(N,O,z),a(N,U,z),P,B),m(a(F,U,z),a(F,O,z),a(F,O,G),a(F,U,G),P,B),m(a(N,O,z),a(N,O,G),a(F,O,G),a(F,O,z),P,B),m(a(N,U,G),a(N,U,z),a(F,U,z),a(F,U,G),P,B)}function x(w,I,_,v,M="matte"){let E=[w.reduce((P,B)=>P+B[0],0)/w.length,w.reduce((P,B)=>P+B[1],0)/w.length];for(let P=0;P<w.length;P++){let B=w[P],F=w[(P+1)%w.length],N=a(B[0],I,B[1]),O=a(F[0],I,F[1]),U=a(F[0],_,F[1]),G=a(B[0],_,B[1]);m(N,G,U,O,v,M),h(a(E[0],_,E[1]),G,U,v,M),h(a(E[0],I,E[1]),O,N,v,M)}}function g(w,I,_,v,M,E,P,B,F="matte"){P=Math.min(P,v*.48,E*.48);let N=[];for(let[O,U,G]of[[w+v/2-P,_+E/2-P,0],[w-v/2+P,_+E/2-P,90],[w-v/2+P,_-E/2+P,180],[w+v/2-P,_-E/2+P,270]])for(let z=0;z<=3;z++){let V=(G+90*z/3)*Math.PI/180;N.push([O+P*Math.cos(V),U+P*Math.sin(V)])}x(N,I-M/2,I+M/2,B,F)}function C(w,I,_,v,M,E,P,B="matte",F=30){let N=a(w,I-E/2,_),O=a(w,I+E/2,_);for(let U=0;U<F;U++){let G=u*U/F,z=u*(U+1)/F,V=($,j,Z)=>a(w+$*Math.cos(j),Z,_+$*Math.sin(j)),H=V(v,G,N[1]),q=V(v,z,N[1]),Q=V(M,z,O[1]),nt=V(M,G,O[1]);m(H,nt,Q,q,P,B),h(N,q,H,P,B),h(O,nt,Q,P,B)}}function y(w,I,_,v,M="matte",E=6){let P=new i.Vector3(...w),B=new i.Vector3(...I),F=B.clone().sub(P);if(F.length()<1e-5)return;F.normalize();let N=Math.abs(F.y)<.9?new i.Vector3(0,1,0):new i.Vector3(1,0,0),O=new i.Vector3().crossVectors(F,N).normalize(),U=new i.Vector3().crossVectors(F,O),G=(z,V)=>z.clone().addScaledVector(O,_*Math.cos(u*V/E)).addScaledVector(U,_*Math.sin(u*V/E)).toArray();for(let z=0;z<E;z++){let V=G(P,z),H=G(P,z+1),q=G(B,z+1),Q=G(B,z);m(V,H,q,Q,v,M),h(w,H,V,v,M),h(I,Q,q,v,M)}}function b(w,I,_,v,M,E="matte"){let P=I[0]-w[0],B=I[1]-w[1],F=Math.hypot(P,B)||1,N=-B/F*_/2,O=P/F*_/2;m(a(w[0]+N,v,w[1]+O),a(I[0]+N,v,I[1]+O),a(I[0]-N,v,I[1]-O),a(w[0]-N,v,w[1]-O),M,E)}function p(w,I,_,v,M,E,P,B,F=40,N="matte"){let O=_+E*.5,U=Math.max(0,_-E*.5);for(let G=0;G<F;G++){let z=v+(M-v)*G/F,V=v+(M-v)*(G+1)/F,H=(q,Q)=>a(w+q*Math.cos(Q),P,I+q*Math.sin(Q));m(H(O,z),H(O,V),H(U,V),H(U,z),B,N)}}function S(w,I,_,v,M,E,P,B="matte",F=48){for(let N=0;N<F;N++){let O=u*N/F,U=u*(N+1)/F,G=(Q,nt,$)=>a(w+Q*Math.cos($),nt,_+Q*Math.sin($)),z=v+M*.5,V=v-M*.5,H=I+E*.5,q=I-E*.5;m(G(z,H,O),G(z,H,U),G(V,H,U),G(V,H,O),P,B),m(G(z,q,U),G(z,q,O),G(z,H,O),G(z,H,U),P,B),m(G(V,q,O),G(V,q,U),G(V,H,U),G(V,H,O),P,B),m(G(V,q,O),G(V,q,U),G(z,q,U),G(z,q,O),P,B)}}function R(w,I,_,v,M,E,P="#f6f3e9",B=null,F=0){if(e){let V=l[l.length-1];e.push([...f([w,I,_]),v,M,E,P,B,Math.atan2(V[4],V[3])+F]);return}if(typeof document>"u")return;let N=document.createElement("canvas");N.width=640,N.height=Math.max(96,Math.round(640*M/v));let O=N.getContext("2d");B&&(O.fillStyle=B,O.fillRect(0,0,N.width,N.height)),O.fillStyle=P,O.font="600 "+Math.round(N.height*.64)+'px "Microsoft YaHei", sans-serif',O.textBaseline="middle",O.textAlign="center",O.fillText(E,N.width/2,N.height*.53,N.width*.94);let U=new i.CanvasTexture(N);U.colorSpace=i.SRGBColorSpace,U.anisotropy=2;let G=new i.Mesh(new i.PlaneGeometry(v,M),new i.MeshBasicMaterial({map:U,transparent:!0,depthWrite:!1,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1}));G.name="标识 · "+E;let z=l[l.length-1];G.position.fromArray(f([w,I,_])),G.rotation.y=Math.atan2(z[4],z[3])+F,t.add(G)}function*L(){r.length&&(yield*Dn(s,r,t));let w={};for(let I of o)T(I,w)>45e3&&(yield"normals");k(w)}function T(w,I){let _=s[w];if(!_.p.length)return 0;let v=_.p instanceof Float32Array?_.p:new Float32Array(_.p),M=_.c instanceof Float32Array?_.c:new Float32Array(_.c);return _.p=_.c=null,I[w]={p:v,c:M,...s1(v)},v.length}function D(){r.length&&a1(s,r,t);let w={};for(let I of o)T(I,w);return w}function k(w){let I=w||D();for(let _ of o){let v=I[_];if(!v)continue;let M=new i.BufferGeometry;M.setAttribute("position",new i.BufferAttribute(v.p,3)),M.setAttribute("color",new i.BufferAttribute(v.c,3)),o1(i,M,v);let E=_==="light"?new i.MeshBasicMaterial({vertexColors:!0,side:i.DoubleSide}):new i.MeshStandardMaterial({vertexColors:!0,side:i.DoubleSide,roughness:_==="metal"?.45:_==="glass"?.25:.84,metalness:_==="metal"?.28:_==="glass"?.13:.025});_==="light"&&(E.userData.lighting="indoor"),_==="matte"&&(E.onBeforeCompile=B=>{B.vertexShader=`varying vec3 materialPoint;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
materialPoint=position;`),B.fragmentShader=`varying vec3 materialPoint;
`+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 pGrain=materialPoint;
    float fGrain=dot(pGrain,vec3(3.2,99.1,123.4))+1.75*sin(pGrain.x*3.55+pGrain.y*5.4);
    float grainWeight=smoothstep(.045,.26,diffuseColor.r-diffuseColor.b)*(1.-smoothstep(.4,2.2,fwidth(fGrain)));
    diffuseColor.rgb*=1.+grainWeight*(.048*sin(fGrain)+.018*sin(2.78*fGrain));
    `)});let P=new i.Mesh(M,E);P.name="合批构件 · "+_,P.receiveShadow=_!=="light",P.castShadow=_!=="light",_==="glass"&&n(i,P),t.add(P)}}return{at:d,box:A,rb:g,cone:C,rod:y,stripe:b,arc:p,ring:S,tri:h,q:m,profile:x,label:R,finish:k,batches66:D,finishSteps66:L}}var Be={start:14.41,endStart:15.67,corner:13.422,lip:8.96,pitch:1.243,rise:.183,base:.024,turn:9.11,topZ:-12.79,upper:4.782};function c1(i,t,e,n){let{B:o,rail:s,level:r}=e(i,t),{start:c,endStart:l,pitch:a,rise:u,base:f,topZ:d,upper:h}=Be,m="#818e98",A="#d0dade",x=336;for(let g of[-1,1])for(let C of[!1,!0]){let y=(C?"gallery-cross-":"cross-")+g+"-",b=C?h:f,p=C?l:c,S=C?4:5,R=p-.645*a,L=p+S*a,T=C?[[-11.39,-6.78,6],[-5.39,-.68,6],[.68,7.75,10]]:[[-10.53,-6.59,5],[-5.17,-1.26,5],[1.26,5.21,5]],D=C?[[d,-11.39],[-6.78,-5.39],[-.68,.68],[7.75,Be.turn]]:[[-11.976,-10.53],[-6.59,-5.17],[5.21,6.58]];for(let[k,[w,I]]of D.entries()){let _=y+"aisle-"+k;for(let v=0;v<=S*3;v++){let M=v===S*3,E=M?.645*a:a/3,P=g*(R+v*a/3+E/2),B=b+Math.min(S*3,v+1)*u;r(_+"-"+v,P,(w+I)/2,E,I-w,B,C?v%2?"#91999b":"#a2a5a5":v%2?"#4f565d":"#42494f",C?h-.205:f),M||o(P-.162*g,B+.002,(w+I)/2,.037,.004,I-w-.05,A)}if(k===0||k===D.length-1){let v=k?I:w,M=p+(S-.645)*a,E=b+S*3*u;s(_+"-edge",g*R,v,b+u,g*M,v,E,.986),s(_+"-rear",g*M,v,E,g*L,v,E,.986)}}for(let[k,[w,I,_]]of T.entries()){let v=I-w,M=(w+I)/2;C?r(y+"walk-"+k,g*(R+p)/2,M,p-R,v,h,m,h-.205):s(y+"lip-"+k,g*(p-.123),w+.036,f+u*3,g*(p-.123),I-.036,f+u*3,.831);for(let E=0;E<S;E++){let P=p+E*a,B=b+(E+1)*3*u;r(y+"row-"+k+"-"+E,g*(P+.5*a),M,a,v,B,m,C?h-.205:f),o(g*(P-.014),B-.274,M,.024,.514,v-.014,C&&E===0?"#2868af":C?"#ae8158":"#515b67"),o(g*(P-.034),B-.048,M,.015,.051,v-.006,A,"metal");for(let F=0;F<_;F++){let N=g*(P+.937),O=w+(F+.5)*v/_,U=(C?"gym-tier-end-":"gym-end-")+g+"-"+k+"-"+E+"-"+F,G=x++,z=g*Math.PI/2;i?.at(N,B,O,z,()=>n(i,null,U,0,0,0,-1,!1,G));let V=t?.box(U,N,O,.455,.686,B,B+.846);t?.seat(U,N,O,B+.444,z,B,V,[[N-g*.643,O],[N-g*.643,O-.204],[N-g*.643,O+.204]],C?"体育馆高区端侧座":"体育馆端侧座")}}}if(!C)for(let k of[-1,1]){let w=k*1.26;s(y+"hoop-"+k,g*p,w,f+3*u,g*L,w,f+S*3*u,.958);for(let I=0;I<S;I++){let _=3*u*(I+1);o((p+(I+.5)*a)*g,f+_*.5,w,a-.012,_,.061,I%2?"#c29a6d":"#b98958")}}}}function l1(i,t,e){let n=t&&{box:(s,r,c,l,a,u,f,d)=>t.box(s,-c,r+4.52,a,l,u,f,d),sup:(s,r,c,l,a,u,f)=>t.sup(s,-c,r+4.52,a,l,u,f)},o=()=>$o(i,n,e);i?i.at(0,0,4.52,-Math.PI/2,o):o()}function $o(i,t,e){let{B:n,R:o,level:s,wall:r}=e(i,t),c=.024,l=.17,a=c+4*l,u=-20.74,f=-18.56,d=15.78,h=.292,m=7.965,A=2.12,x=m+A*.5,g=m-A*.5,C=["#d7ae7b","#d5a672","#cb9f70","#dcae79","#d6ae80","#cf9d69"],y="#945b36",b="#9e6f48",p="#443e38",S="#ffefd1",R="#a8ada9",L=(v,M,E,P,B,F,N,O)=>r("stage-"+v,M,(F+N)/2,E,P,N-F,B,O),T=(u+f)/2,D=f-u;s("stage-deck",T,0,D,d*2,a,"#c89b68",c);function k(v,M,E){n(f-.027,(c+a)/2,M,.068,a-c,E,C[2]),t?.box("stage-apron-"+v,f-.0165,M,.103,E,c,a);let P=Math.ceil(E/.39);for(let B=0;B<P;B++)n(f+.009,(a+c)/2,M+E*((B+.5)/P-.5),.011,a-c-.051,E/P-.006,C[(3*B+2)%5]);n(f+.016,a-.017,M,.038,.034,E,y)}k("middle",0,g*2);for(let v=0;v<13;v++)n(u+D*(v+.5)/13,a+.0018,0,D/13-.003,.0036,2*d-.008,C[(3*v+1)%5]);for(let v of[-1,1]){k(v,v*(d+x)/2,d-x),L("cheek-"+v,T,v*(d-.024),D,.056,c,a,C[1]);for(let M=0;M<4;M++){let E=f+(3.5-M)*h,P=c+(M+1)*l;s("stage-tread-"+v+"-"+M,E,v*m,h,A,P,C[(M+1)%5],c),n(E+h/2-.012,P+.002,v*m,.026,.004,A-.006,y),n(E+h/2+.003,P-.065,v*m,.006,.105,A-.013,C[2]);for(let B of[-1,1])L("riser-"+v+"-"+M+"-"+B,E,v*m+B*(A/2-.012),h-.003,.024,c,P,b)}}let w=8.316;L("back",-20.749,0,.162,2*d-.036,a,9.09,C[2]);let I="#eee1d4",_="#c5b09a";for(let[v,M]of[[2.319,3.209],[6.884,3.002]]){n(-20.651,v,0,.041,M,w*2,I),n(-20.624,v-M*.5+.079,0,.037,.151,w*2,_);for(let E of[-1,1])n(-20.132,v,E*8.249,1.075,M,.107,"#d9b887"),n(-20.586,v,E*6.185,.092,M,.085,"#ccbeac")}n(-19.983,4.02,0,1.42,.217,16.505,I),n(-19.898,8.319,0,1.572,.185,16.571,I),n(-19.345,4.694,0,.149,1.229,16.635,b);for(let v=-61;v<=61;v++)n(-19.258,4.705,v*.134,.042,1.215,.124,C[(v+66)%6]);n(-19.238,5.338,0,.091,.058,16.506,"#ad9a78"),o([-19.247,5.485,-8.222],[-19.247,5.485,8.222],.026,R);for(let v=-8;v<=8;v++)o([-19.247,5.337,v*1.015],[-19.247,5.484,v*1.015],.014,R);for(let v of[3.897,8.211])for(let M=-7;M<=7;M++){let E=M*1.073;n(-19.898,v,E,.179,.019,.179,"#fffaf0","light"),n(-20.618,v-.627,E,.043,.957,.836,M%2?"#f2e7d7":"#f2e6d9")}for(let v of[-1,1]){L("slat-column-"+v,-20.022,v*4.025,.778,1.025,a,8.42,"#986c42"),t?.box("stage-column-edge-"+v,-19.593,v*4.025,.082,1.025,a,8.42);for(let U=0;U<9;U++)n(-19.597,4.546,v*(3.553+U*.118),.088,7.679,.098,C[(U+3)%5]);for(let U=0;U<7;U++)n(-20.294+U*.135,4.551,v*8.185,.112,7.674,.064,C[(U+2)%5]);let M=(w+d)*.5,E=d-w;L("bay-"+v,-20.444,v*M,.535,E,a,3.376,C[2]);for(let U=0;U<35;U++)n(-20.158,1.202,v*(w+(U+.5)*E/35),.037,.97,E/35-.007,C[U%5]);for(let U of[8.533,13.205,15.536]){L("jamb-"+v+"-"+U,-20.064,v*U,.369,.317,a,3.354,b);for(let G=-1;G<=1;G++)n(-19.874,2.016,v*U+G*.096,.031,2.62,.086,C[G+2])}let P=(U,G,z,V,H,q)=>{n(U,G,z,.037,V,H,p,"metal"),n(U+.024,G,z,.016,V-.088,H-.063,q?"#7294a0":"#43474c","metal"),n(U+.041,G,z,.016,V-.108,H-.095,"#738693","glass");for(let Q of[-1,0,1])n(U+.056,G,z+Q*(H-.05)/2,.039,V,.028,p,"metal");for(let Q of[-1,1])n(U+.056,G+Q*(V-.05)/2,z,.039,.036,H,p,"metal")};for(let U of[9.453,10.861,12.269,14.367])P(-20.146,2.388,v*U,1.337,U===14.367?1.895:1.385,U===9.453);L("sill-"+v,-20.063,v*M,.231,E-.168,1.615,1.712,b),L("bay-lintel-"+v,-20.038,v*M,.273,E-.145,3.045,3.363,C[3]);let B=v*Math.atan(1.35/E),F=v*M,N=-19.661,O=Math.hypot(1.35,E);t?.box("stage-upper-wing-"+v,N,F,.322,O,3.36,8.721,B),i?.at(N,0,F,B,()=>{n(0,6.0405,0,.322,5.361,O,C[1]);for(let U=-20;U<=20;U++)n(.162,6.039,O*U/41,.014,5.34,O/41-.006,C[(U+25)%6]);for(let U of[-1,1]){let G=1.288*U;P(.182,6.053,G,3.652,2.216,!1);for(let z=-1;z<=1;z++)n(.249,6.053+z*.918,G,.034,.026,2.177,"#6c7172","metal");for(let z=0;z<3;z++)o([.253,4.26+z*1.214,G-1.031],[.253,5.403+z*1.214,G+1.023],.013,"#737b7c")}}),L("end-return-"+v,-19.645,v*(d-.084),2.119,.164,a,8.73,C[3]),n(-20.469,6.046,v*w,.51,5.336,.108,C[4]),n(-20.518,8.744,v*4.16,.617,.472,8.301,b)}for(let v of[-1,1])n(-19.72,8.891,v*11.997,2.11,.232,7.615,C[4]);n(-20.483,8.84,0,.229,.339,16.76,b),n(-18.682,8.401,0,.522,.177,31.735,C[2]),n(-18.382,8.399,0,.105,.168,31.73,C[4]),n(-18.411,8.301,0,.074,.052,31.753,y),n(-18.501,9.053,0,.278,.115,31.742,C[4]);for(let v=-19;v<=19;v++)n(-19.74,9.073,v*.422,1.566,.05,.412,v%2?"#eae2ce":"#f4eddb","light"),n(-19.974,8.743,v*.422,.046,.543,.415,"#eae4d5","light");for(let v=-14;v<14;v++){let M=v*.585,E=M+.585;o([-18.845,8.498,M],[-18.845,8.984,(M+E)/2],.021,"#927652"),o([-18.845,8.984,(M+E)/2],[-18.845,8.498,E],.022,"#927652"),v%2===0&&o([-20.359,8.946,M],[-18.829,8.989,M+.431],.023,"#a49e90")}for(let v of[-1,1])for(let M=0;M<5;M++){let E=v*(8.546+1.585*M);o([-19.788,8.839,E],[-18.558,8.517,E],.025,"#9e8862")}for(let v=-11;v<=11;v++){let M=v*1.314;o([-18.701,8.373,M],[-18.701,8.162,M],.024,p),o([-18.701,8.18,M],[-18.796,8.013,M],.104,"#303338"),o([-18.796,8.013,M],[-18.808,8.004,M],.084,v%3?"#a39578":S)}}function f1(i,t,e,n){let{B:o,level:s,rail:r,folded:c,wall:l}=e(i,t),{rise:a,endStart:u,upper:f,pitch:d,corner:h,turn:m,topZ:A,lip:x,base:g}=Be,C=d/3,y=11.175,b=y-.645*d,p=u-.645*d,S=y+4*d,R="#4283c3",L="#d4dfe0",T="#808c94",D="#a7b3b9",k="gallery-",w=223;function I(M,E,P,B,F){s(k+M,(E+P)/2,(B+F)/2,Math.abs(P-E),Math.abs(B-F),f,T,f-.205)}function _(M,E,P,B,F,N,O){r(k+M,E,P,B,F,N,O,M.includes("partition")?1.132:1.042,!1,M.endsWith("-front")?1.1325:M.endsWith("-partition")?.76:0)}function v(M,E,P,B){for(let F=0;F<=B*3;F++){let N=F===B*3,O=N?d*.645:C,U=f+(N?F:F+1)*a,G=b+F*C+O/2,z=(E+P)*.5,V=P-E;s(k+M+"-"+F,z,G,V,O,U,F%2?"#979c9f":"#878e90",f-.205),N||o(z,U+.003,G-.167,V-.086,.006,.032,L)}}for(let M of[-1,1]){let E=M+"-",P=14.531,B=16.931,F=19.631,N=20.735,O=-15.797,U=-14.073,G=-12.35,z=g+17*a;for(let[j,Z,tt,it,ut,At,le]of[["enter",P,F,U,G,17,g],["return",F,B,O,U,9,z]]){let fe=(tt-Z)/At,e1=(it+ut)*.5;for(let wt=0;wt<At;wt++){let n1=M*(Z+(wt+.5)*fe),i1=le+(wt+1)*a;s(k+E+j+"-"+wt,n1,e1,Math.abs(fe),ut-it,i1,wt%2?"#9da7ae":"#aeb7be",g),o(n1-.112*M*Math.sign(fe),i1+.003,e1,.022,.006,ut-it-.113,L)}for(let wt of[it,ut])_(E+j+"-"+wt,Z*M,wt,le+a,tt*M,wt,le+At*a)}s(k+E+"half-turn",(F+N)*.5*M,(O+G)*.5,N-F,G-O,z,T,g);for(let j of[O,G])_(E+"half-"+j,M*F,j,z,M*N,j,z);_(E+"half-edge",M*N,O,z,M*N,G,z),I(E+"return",15.78*M,B*M,O,U),I(E+"connector",h*M,B*M,U,A),_(E+"back",15.78*M,O,f,B*M,O,f),_(E+"outside",B*M,U,f,B*M,A,f),_(E+"ledge",h*M,U,f,15.78*M,U,f),_(E+"cheek",15.78*M,O,f,15.78*M,U,f),_(E+"transition",B*M,A,f,p*M,A,f),I(E+"front",h*M,p*M,A,b),I(E+"corner",p*M,17.2*M,m,b),_(E+"end",h*M,U,f,h*M,x,f),_(E+"join",17.2*M,m,f,17.2*M,b,f);let V=14.145,H="#5d6464",q="#ecebe6",Q=(j,Z,tt,it,ut,At,le,fe)=>l(k+E+j,Z*M,tt,it,ut,At,le,fe);Q("lower-screen",17.816,2.256,-12.269,5.912,4.462,.088,q),Q("upper-screen",17.816,7.771,-12.574,5.912,6.579,.095,q),o(M*17.816,4.459,-12.423,5.916,.057,.314,q),Q("header",V,9.16,-12.864,1.53,3.566,.101,q);for(let j of[-1,1])Q("jamb"+j,V+j*.698,6.082,-12.862,.071,2.609,.115,H),o(M*(V+j*.615),6.086,-13.048,.072,2.6,.412,"#424846","metal");o(M*V,7.388,-12.809,1.428,.082,.108,H,"metal"),o(M*V,7.644,-12.789,.436,.207,.052,"#1c634a"),o(M*V,7.644,-12.753,.128,.092,.023,"#c4f8ce","light");for(let j=-3;j<=3;j++){let Z=17.849+.724*j;o(Z*M,2.06,-12.185,.724,.937,.078,"#4a4949","metal"),o(Z*M,2.06,-12.134,.651,.864,.029,j%3===0?"#747d7d":"#b2c4ca","glass")}o(17.849*M,1.545,-12.16,5.139,.092,.165,"#b3aba1");let nt=(x+U)*.5,$=x-U;for(let j=0;j<17;j++){let Z=p+d*3.999*j/17,tt=p+d*3.999*(j+1)/17-.002,it=(ut,At)=>[M*ut,f+a+At+11*a*(ut-p)/(4*d),m-.024];c(it(Z,-.186),it(tt,-.186),it(tt,.942),it(Z,.942),[0,0,.048],["#bb8c58","#b88650","#c3996b"][j%3])}o(20.707*M,f+12*a+1.041,8.403,.066,2.064,1.597,"#c29668");for(let j of[-1,1])o(20.646*M,f+12*a+1.041,8.403+j*.763,.064,2.092,.083,"#62482e");o(20.665*M,f+12*a+2.088,8.403,.196,.118,1.746,"#7c5332"),o((h-.027)*M,f-.346,nt,.079,1.021,$,R),o((h-.073)*M,f+.16,nt,.064,.048,$,L,"metal"),o((h-.073)*M,f-.834,nt,.051,.035,$,"#315d93");for(let j=1;j<17;j++)o(M*(h-.069),f-.347,U+j*$/17,.011,.919,.014,"#396ea2")}I("long",-h,h,x,b),_("long-front",-h,x,f,h,x,f),o(0,f-.346,x-.027,h*2,1.021,.079,R),o(0,f+.16,x-.073,h*2,.048,.064,L,"metal"),o(0,f-.834,x-.073,h*2,.035,.051,"#315d93");for(let M=-10;M<=10;M++)o(M*1.245,f-.346,x-.071,.013,.917,.011,"#396ea2");for(let M of[-1,1]){let E=k+"lining-"+M;l(E,1.686*M,1.946,12.564,.048,3.836,7.374,R),o(1.648*M,.167,12.56,.029,.284,7.357,"#324052"),o(1.657*M,3.994,10.192,.041,.265,2.528,"#355774");for(let P=0;P<6;P++)o(1.658*M,2.072,8.95+1.25*P,.014,3.483,.02,"#235789");o(1.687*M,1.943,8.856,.078,3.838,.046,"#34485d","metal")}o(0,3.89,8.974,3.397,.074,.292,"#34485d","metal");for(let[M,[E,P]]of[[.74,8.28],[9.69,15.84]].entries())for(let B of[-1,1])I("apron-"+B+"-"+M,E*B,P*B,b,y);{for(let[P,[B,F]]of[[-17.2,-15.84],[-9.69,-8.28],[-.74,.74],[8.28,9.69],[15.84,17.2]].entries())v("1-aisle-"+P,B,F,4);for(let[P,B]of[-8.985,0,8.985].entries()){let F=f+a*12,N=P===1?2.42:2.048;l(k+"headwall-"+P,B,F+1.072,16.225,N,2.144,.087,"#c79e6e");for(let O=-5;O<=5;O++)o(B+N*O/11,F+1.021,16.171,N/11-.008,2.005,.021,["#c49a6a","#be925e","#cca477","#c79861"][(O+6)%4]);for(let O of[-1,1]){let U=B+O*(N-.095)/2;o(U,F+1.03,16.116,.112,2.072,.109,"#604427"),o(U,F+1.144,16.049,.052,1.866,.031,"#82552f")}o(B,F+2.085,16.04,N+.118,.156,.27,"#604427"),o(B,F+2.183,16.114,N+.208,.061,.425,"#b38350");for(let O=0;O<2;O++)o(B,F+.134+O*.404,16.141,N-.185,.042,.031,"#835636")}for(let P of[-1,1]){let B="1-"+P+"-",F=17.2*P;_(B+"outside",F,1*b,f+a,F,1*(y+3.36*d),f+12*a),_(B+"top",F,1*(y+3.36*d),f+12*a,F,1*S,f+12*a),_(B+"partition",P*8.28,1*(b-.038),f+a-.015,P*8.28,1*(y+3.36*d),f+12*a),_(B+"partition-top",P*8.28,1*(y+3.36*d),f+12*a,P*8.28,1*S,f+12*a);let N=P*8.28-.0265,O=b-.038,U=y+3.36*d,G=z=>f+a-.015+(11*a+.015)*Math.min(1,(z-O)/(U-O));for(let[z,V,H]of[[O,U,18],[U,S,3]]){for(let Q=0;Q<H;Q++){let nt=z+(V-z)*Q/H,$=z+(V-z)*(Q+1)/H-.002,j=(Z,tt)=>[N,G(Z)+tt,1*Z];c(j(nt,-.312),j($,-.312),j($,1.046),j(nt,1.046),[.053,0,0],["#b98655","#bf905f","#bd8c59","#c39768"][Q%4])}let q=(Q,nt)=>[N-.007,G(Q)+nt,1*Q];c(q(z,1.046),q(V,1.046),q(V,1.09),q(z,1.09),[.067,0,0],"#865937")}for(let z=0;z<4;z++){let V=y+z*d,H=f+(z+1)*3*a;for(let[q,[Q,nt,$]]of[[.74,8.28,10],[9.69,15.84,8]].entries()){let j=B+z+"-"+q,Z=P*(Q+nt)/2,tt=nt-Q;s(k+j,Z,1*(V+.5*d),tt,d,H,T,f-.205),o(Z,H-.28,1*(V-.009),tt-.014,.503,.018,z===0?R:"#9b8068"),o(Z,H-.042,1*(V-.02),tt-.009,.053,.027,L,"metal");for(let it=0;it<$;it++){let ut=P*(Q+(it+.5)*tt/$);n(i,t,"gym-tier-"+j+"-"+it,ut,H,1*(V+.937),-1,!1,w++)}}}}}}var jt="#9ba9ad",Te="#343944",ts="#fff7e6";var Et=Math.PI;function de(i,t){let e=(...l)=>i?.box(...l),n=(l,a,u,f=jt)=>i?.rod(l,a,u,f,"metal",7);function o(l,a,u,f,d,h,m,A,x="matte"){e(a,u,f,d,h,m,A,x),t?.box(l,a,f,d,m,u-h/2,u+h/2)}function s(l,a,u,f,d,h,m,A=0){h-A>.001&&e(a,(h+A)/2,u,f,h-A,d,m),t?.sup(l,a,u,f,d,h,A)}function r(l,a,u,f,d,h,m,A=.97,x=!1,g=0){let C=Math.hypot(d-a,h-u),y=Math.ceil(C/(d===a&&g>0?g:1.22)),b=[0];if(g>0&&d>a)for(let p=(Math.floor(a/g-.5)+1.5)*g;p<d;p+=g)b.push((p-a)/(d-a));else for(let p=1;p<y;p++)b.push(p/y);b.push(1);for(let p of b){let S=a+(d-a)*p,R=u+(h-u)*p,L=f+(m-f)*p;n([S,L-.045,R],[S,L+A,R],.023)}for(let p of[.31,.63,1])n([a,f+p*A,u],[d,m+p*A,h],p===1?.035:.015,p===1&&x?"#805038":jt);if(t)for(let p=0;p<y;p++){let S=(p+.5)/y,R=f+(m-f)*S,L=Math.abs(m-f)/y*.5;t.box("guard-"+l+"-"+p,a+(d-a)*S,u+(h-u)*S,Math.abs(d-a)/y+.068,Math.abs(h-u)/y+.068,R-L-.04,R+L+A+.04)}}function c(l,a,u,f,d,h,m="matte"){if(!i)return;let A=[l,a,u,f],x=A.map(g=>g.map((C,y)=>C+d[y]));i.q(l,a,u,f,h,m),i.q(x[3],x[2],x[1],x[0],h,m);for(let g=0;g<4;g++){let C=(g+1)%4;i.q(A[g],x[g],x[C],A[C],h,m)}}return{B:e,R:n,wall:o,level:s,rail:r,folded:c}}function Le(i,t,e,n,o,s,r,c,l){let a=r<0?0:Et,u=c?.71:.686,f=c?.537:.455,d=c?.461:.444;if(t){let C=t.box(e,n,s,u,f,o,o+(c?1.08:.846)),y=[0,-.125,.125].map(b=>[n+b,s+r*(c?.681:.643)]);t.seat(e,n,s,o+d,a,o,C,y,c?"立言软席":e.startsWith("gym-tier-")?"体育馆高区座":"体育馆看台座")}if(!i)return;let h=e.startsWith("gym-tier-"),m=(Math.imul(l+301,2654435761)>>>0^Math.imul(l*l+7,7919))>>>0,A=["#498bc6","#4282be","#407db9","#4d8ecb","#4482bf"][l%5],x=["#ee771f","#f07921","#ea671a","#f58327","#ee7021"][l%5],g=c?A:m%101<(h?37:88)?x:l%2?"#137bbf":"#3089ce";i.at(n,o,s,a,()=>{let{box:C,q:y}=i,b=c?.307:.272,p=c?1.034:.86,S=c?.49:.428;function R(L,T,D,k,w,I,_){let M=[[-L,T],[L,T],[L,D-.059],[L-.045,D],[-L+.045,D],[-L,D-.059]].map(([P,B])=>[P,B,k+(B-T)*_]),E=M.map(([P,B,F])=>[P,B,F+w]);for(let P=1;P<M.length-1;P++)i.tri(M[0],M[P+1],M[P],I),i.tri(E[0],E[P],E[P+1],I);for(let P=0;P<M.length;P++){let B=(P+1)%M.length;y(M[P],M[B],E[B],E[P],I)}}if(c){C(0,.202,.023,.46,.399,.305,"#656469","metal"),C(0,.045,.044,.5,.079,.355,"#858181","metal"),C(0,.345,-.027,.566,.076,.426,"#626970"),C(0,.419,-.048,.555,.084,.422,g),R(.301,.337,.968,.179,.047,"#626977",.068),R(.288,.459,p,.103,.085,g,.085),R(.257,.512,p-.027,.08,.03,["#5b96c7","#508bc5","#5088bd"][l%3],.085);let L=["#98bddd","#a0c2de","#94b8d7"][l%3],T=k=>{let w=k/4,I=.303*w,_=Math.abs(w),v=.011*Math.sin(l*1.534+w*5.04)+.024*_*_,M=.008*Math.sin(k*5.21+l*.916)*_*_+.003*Math.cos(k*1.87),E=_*_*_*_;return[[I,.858-v,.097+M],[I,.979-.025*E,.106+M*.5],[I-.015*w*E,1.034-.032*E,.125],[I-.037*w*E,1.051-.026*E,.164],[I-.022*w*E,1.045-.028*E,.214],[I-.011*w*E,1.021-.037*E,.248],[I,.985-.032*E,.25+M/2],[I,.866-v,.238+M]]},D=T(-4);for(let k=-4;k<=4;k++){let w=T(k);if(k>-4)for(let I=0;I<7;I++)y(D[I],D[I+1],w[I+1],w[I],L);if(Math.abs(k)===4){let I=[Math.sign(k)*.307,.951,.172];for(let _=0;_<7;_++)i.tri(I,w[k>0?_:_+1],w[k>0?_+1:_],_===0?"#80a6cb":L)}D=w}R(.204,.561,.802,.086,.01,"#568eb9",.085);for(let k of[-1,1])C(k*.319,.43,.059,.043,.373,.245,"#666b77","metal"),C(k*.223,.679,.088,.021,.226,.017,"#649dc6");for(let k of[-1,1])C(k*b,.427,.084,.051,.429,.119,Te,"metal"),C(k*b,.655,.007,.082,.062,.43,"#383d48")}else{C(0,.2,.077,.1,.377,.14,"#404859","metal"),C(0,.038,.042,.394,.065,.234,"#454d5a","metal"),C(0,.361,.033,.448,.093,.227,"#353f4b","metal");let L=[[-.222,.427,.187],[-.194,.452,.239],[.049,.444,.249],[.105,.465,.25],[.134,.542,.25],[.158,.777,.248],[.166,.818,.233],[.168,.84,.2],[.17,.846,.163]],T;for(let[D,k,w]of L){let I=k>.461,_=[],v=[];for(let M of[-1,0,1]){let E=Math.abs(M),P=w*M;_.push([P,k+(I?0:E*.011),D-(I?E*.028:0)]),v.push([P,k+(I?0:E*.011)-.026,D-(I?E*.028:0)+(I?.034:0)])}for(let M=0;M<2;M++)T?(y(T[0][M],_[M],_[M+1],T[0][M+1],g),y(T[1][M+1],v[M+1],v[M],T[1][M],g)):y(_[M],_[M+1],v[M+1],v[M],g);if(T)for(let M of[0,2])y(T[0][M],T[1][M],v[M],_[M],g);T=[_,v]}for(let D=0;D<2;D++)y(T[0][D],T[1][D],T[1][D+1],T[0][D+1],g)}})}function u1(i,t){let{B:e,R:n,wall:o,level:s,rail:r,folded:c}=de(i,t),l=25,a=25,u=9.7,f="#f4f1ec",d="#c3884c",h="#b3987d",m=["#b77840","#b27a47","#c48a50","#bf854b","#b77a41"];if(i)for(let y of[-1,1]){for(let b=0;b<38;b++)e(y*12.328,1.812,-12.13+b*.655,.087,3.624,.649,m[(b+Math.floor(b/4)*2)%5]);e(y*12.267,.084,0,.044,.168,24.6,"#855332");for(let b=0;b<9;b++){let p=-12.26+b*2.725,S=b%3===1?.27:.17;c([y*12.237,3.62,p],[y*12.237,3.62,p+2.71],[y*(12.23-S),9.51,p+2.71],[y*12.23,9.51,p],[y*.085,0,0],f)}for(let b of[-6,1.42]){e(y*12.248,1.44,b,.045,1.26,.76,"#a2a3a2");for(let p=0;p<12;p++)e(y*12.211,.91+p*.093,b,.029,.04,.704,"#ddd9d1")}}s("stage",0,-10.522,24.4,3.716,.76,"#c3976b"),o("screen-frame",0,4.19,-12.243,16.44,6.79,.17,"#272932"),e(0,4.325,-12.09,12.161,5.11,.125,"#c7d1d1"),e(0,4.33,-12.01,11.956,4.844,.051,"#d7e0dc"),e(0,7.472,-11.432,15.93,.561,.115,"#171821"),i?.label(0,7.485,-11.362,11.42,.453,"校 园 文 化 讲 堂    ·    交 流 与 分 享","#ff5551");for(let y=0;y<10;y++){let b=-11.953+y*.00196,p=2.04+y*.06;for(let S=0;S<24;S++){let R=T=>-5.921+T*.4934,L=T=>p+.205*Math.sin(.39*T-.09*y)+.126*Math.cos(.72*T-.15*y);n([R(S),L(S),b],[R(S+1),L(S+1),b],.011,y%2?"#629199":"#a3b5ae")}}i?.label(0,4.95,-11.914,8.7,1.13,"校园文化讲堂","#304c5b"),i?.label(0,3.82,-11.911,5.331,.399,"湄 园   /   学 术 交 流","#537580"),o("podium",-5.103,1.33,-10.946,.849,1.132,.542,"#633a29"),e(-5.103,1.927,-10.946,.98,.081,.654,"#794938"),e(-5.103,1.417,-10.661,.684,.75,.041,"#87503b"),e(-5.103,.837,-10.946,.943,.121,.604,"#4c3022"),n([-5.21,1.95,-10.91],[-5.27,2.266,-10.867],.014,Te),n([-5.27,2.266,-10.867],[-5.14,2.354,-10.751],.017,Te);for(let y=0;y<18;y++)e(0,.764,-12.275+(y+.5)*.199,24.39,.008,.197,["#d6af84","#dfbe95","#d5b189"][y%3]);for(let y of[-1,1]){for(let b=0;b<16;b++)e(y*(8.375+b*.233),4.08,-11.94,.203,6.627,.29+b%3*.035,b%2?"#242630":"#17181e");e(y*10.206,7.66,-11.965,3.9,.23,.45,Te);for(let b=0;b<4;b++)s("stage-tread-"+y+"-"+b,y*9.1,-7.16-(b+.5)*.376,1.86,.376,.19*(b+1),b%2?"#c7a378":"#d2ad85");r("stage-"+y,y*10.05,-7.18,.12,y*10.05,-8.818,.76,.874,!0),t?.box("side-screen-"+y,10.07*y,-10.97,2.845,.93,2.991,5.334);for(let b=3;b<23;b++)e(y*(.265+b*.521),2.081,12.328,.515,4.162,.069,m[b*3%5])}if(i){let y="#dbac72",b="#8d5637";for(let p of[-1,1]){for(let S=0;S<4;S++){let R=p*(8.01+.085*S);e(R,4.264,-11.287-.035*S,.086,6.989,.15,S%2?y:"#bc7e4d","metal")}e(p*8.352,4.242,-11.347,.066,6.962,.184,b,"metal"),i.at(p*10.07,4.162,-10.97,-p*.26,()=>{e(0,0,0,2.866,2.332,.16,"#292837"),e(0,0,.089,2.678,2.149,.024,"#dce5e4"),i.label(0,.14,.117,2.15,.369,"校园文化讲堂","#315469");for(let S=0;S<4;S++)e(0,-.61-.076*S,.113,1.707+S*.18,.044,.014,"#5b9297")}),i.at(p*6.88,3.865,-11.674,-p*.28,()=>{e(0,0,0,1.347,5.873,.107,"#1b202c"),e(0,0,.062,1.236,5.765,.022,"#31546b");for(let S=0;S<9;S++)e(-p*.094,-2.63+S*.141,.085,1.017-S*.071,.08,.018,"#64989b")});for(let S=0;S<10;S++){let R=p*(.421+S*.762);e(R,6.993,-11.472,.298,.223,.443,"#282832","metal"),e(R,6.898,-11.244,.236,.106,.025,"#ffeccc","light")}}e(0,7.931,-11.359,16.76,.195,.203,"#ce9457","metal"),e(0,8.08,-11.463,16.834,.104,.184,"#966739","metal");for(let p=0;p<3;p++)for(let S=0;S<63;S++){let R=(S-31)*.248;e(R,7.019+.149*p,-11.713-.132*p,.251,.177,.133+.059*Math.sin(S*2.01),S%2?"#343541":"#262931")}e(0,.402,-8.646,24.368,.697,.037,"#9d673e");for(let p=0;p<102;p++)e((p-50.5)*.238,.346,-8.62,.13,.481,.024,p%2?"#754932":"#82563b");e(0,.707,-8.581,24.36,.1,.102,"#daab72")}for(let y of[-1,1])for(let b of[.735,2.153]){let p=y*b,S=-9.15,R=p-.232,L=p+.232;c([R,.775,S+.183],[L,.775,S+.183],[L,1.004,S-.152],[R,1.004,S-.152],[0,-.099,-.039],"#22232c"),e(p,.826,S-.06,.465,.137,.245,"#1d1e23"),t?.box("monitor-"+y+"-"+b,p,S,.464,.366,.766,1.005)}for(let[y,b,p]of[[0,-7.955,5.111],[1,0,6.698],[2,7.955,5.111]]){e(b,.751,-3.825,p,.085,.526,"#985938"),e(b,.415,-3.825-.209,p-.045,.577,.092,"#693d2a"),e(b,.726,-3.825-.274,p+.011,.041,.026,"#b7874f");for(let R=0;R<4;R++)e(b+(R-1.5)*(p-.17)/3,.364,-3.825,.068,.728,.453,"#75432e"),R<3&&e(b+(R-1)*(p-.17)/3,.398,-3.825-.263,p/3-.117,.467,.028,"#7d4932");t?.box("longdesk-"+y,b,-3.825,p,.527,0,.796)}let A=[[-7.955,7],[0,10],[7.955,7]],x=4.54,g=1.38,C=0;for(let y of[!1,!0]){let b=y?1.22:-3.24,p=y?5:8;for(let S=0;S<p;S++){let R=b+S*g,L=(y?5.096:0)+(y?.392:.196)*S,T="rake-"+ +y+"-"+S;if(s(T,0,R+g/2,21.27,g,L,S%2?"#ad9882":"#b6a28e",y?4.685:0),y&&S<p-1)for(let D of[-1,1])s("inset-"+D+"-"+S,D*x,R+1.0235,1.421,.713,L+.196,"#cbbba5",L),e(D*x,L+.2,R+.689,1.392,.007,.043,"#fff4d7","light");(S||y)&&e(0,L-.036,R-.0045,21.248,.068,.009,"#d8c9ad");for(let D of[-1,1])e(D*x,L+.0045,R+.052,1.403,.008,.031,"#fff0ce","light");for(let D=0;D<3;D++){let[k,w]=A[D],I=!y&&D===1?9:w;for(let _=0;_<I;_++)Le(i,t,"aud-"+(y?"balcony":"floor")+"-"+S+"-"+D+"-"+_,k+(_-(I-1)/2)*.75,L,R+1.009,-1,!0,C++)}}}s("balcony-nose",0,.97,21.27,.5,5.096,f,4.735),s("balcony-landing",0,9.535,21.27,2.83,6.664,"#bda895",4.685),s("upper-back",0,11.668,24.492,1.436,6.664,"#bda895",4.685),e(0,4.672,5.861,21.24,.024,10.087,"#fffaf0");for(let y of[-1,1]){let b=[[0,.633,.048],[3.96,.633,.048],[5.065,.484,-.283],[8.79,.548,-.283],[10.63,.885,-.115]];for(let p=1;p<b.length;p++){let[S,R,L]=b[p-1],[T,D,k]=b[p],w=(M,E,P)=>[y*M,E,P],I=4.688+L*.61,_=4.688+k*.61;c(w(S,I,R),w(T,_,D),w(T,_+.615,D),w(S,I+.615,R),[0,0,.104],"#f9f5ee"),c(w(S,I,R),w(S,4.721,1.3),w(T,4.721,1.3),w(T,_,D),[0,.07,0],"#f5f3ed"),c(w(S,I+.617,R),w(S,5.085,1.11),w(T,5.085,1.11),w(T,_+.617,D),[0,-.07,0],"#fbf7ef");for(let M of[.72,1.018])n(w(S,I+M,R+.044),w(T,_+M,D+.044),M===.72?.012:.025,"#ad9f88");let v=Math.ceil((T-S)/.84);for(let M=0;M<v;M++){let E=(M+.5)/v,P=S+(T-S)*E,B=I+E*(_-I),F=R+(D-R)*E;n(w(P,B+.605,F+.043),w(P,B+1.025,F+.043),.014,jt),i&&i.cone(y*P,B-.002,F+.077,.068,.072,.022,"#faf5de","light",9)}}}t?.box("white-gallery-front",0,.745,21.254,.087,4.37,5.75);for(let y of[-1,1]){let b=y*11.44;for(let p=0;p<34;p++)s("side-"+y+"-"+p,b,.42+(p+.5)*(10.53/34),1.61,10.53/34,(p+1)*.196,p%2?"#b39982":"#a48d7c");r("side-climb-"+y,y*10.68,.42,.119,y*10.68,10.91,6.664,.976,!0),r("side-climb-wall-"+y,y*12.154,.42,.119,y*12.154,10.91,6.664,.976,!0),r("edge-side-"+y,y*10.588,.859,5.096,y*10.588,10.875,6.664,.916,!0);for(let p=0;p<7;p++)s("lower-return-"+y+"-"+p,x*y,7.8+(p+.5)*.459,1.626,.459,(7-p)*.196,h);for(let p of[-1,1])r("return-"+y+"-"+p,y*x+p*.827,7.834,1.372,y*x+p*.827,11.013,.072,.922,!0);if(r("rear-side-"+y,y*5.38,7.77,1.372,y*10.598,7.77,1.372,.927,!0),y>0)for(let p=0;p<6;p++){let S=1.52+p*1.697;for(let R=0;R<8;R++){let L=(R-3.5)*2.52;i?.cone(L,4.644,S,.076,.078,.034,ts,"light",10)}}}if(r("rear-center",-3.706,7.77,1.372,3.706,7.77,1.372,.927,!0),i&&i.solidPublicShell)for(let y=0;y<10;y++){let p=-12.167+y*2.449,S=8.922+.015*y;for(let R of[-1,0,1]){let L=R<0?-12.03:R===0?-7:7,T=R<0?-7:R===0?7:12.03,D=(w,I,_=0)=>{let v=Math.max(0,Math.abs(w)-7);return[w,S-v*(y<5?.202:.056)+I*.155+_,p+I-(y>=2&&y<=8?Math.max(0,1-Math.abs(y-4)*.22):0)*v*.236]},k=(w,I,_,v)=>c(D(L,w,v),D(L,I,v),D(T,I,v),D(T,w,v),[0,.067,0],_);k(0,.226,f,0),k(.246,y===4?1.868:.65,y===4?"#20202b":"#958a7b",y===4?.445:.107),k(y===4?1.909:.673,2.438,f,0);for(let w of[.232,y===4?1.898:.667]){let I=y===4?.525:.183;if(c(D(L,w,-.073),D(T,w,-.073),D(T,w,I),D(L,w,I),[0,0,.014],y===4?"#43434c":"#f4eee0"),y===4){for(let _=0;_<9;_++){let v=L+(T-L)*(_+.5)/9;n(D(v,.242,.16),D(v,1.898,.12),.031,"#33343b")}n(D(L,w,-.072),D(T,w,-.072),.034,"#c9c5bb")}}for(let w=0;w<(R?4:10);w++){let I=L+(T-L)*(w+.5)/(R?4:10);for(let _ of y===4?[.919,2.145]:[.462,1.56]){let[v,M,E]=D(I,_,y===4&&_<1?.13:_<.65?.054:-.029);y===4&&_<1?e(v,M+.045,E,.245,.243,.432,"#292931","metal"):(i.cone(v,M,E,.107,.11,.036,"#ddd9d3","metal",10),i.cone(v,M-.026,E,.089,.094,.02,"#fff8ea","light",10))}}}}}function h1(i,t){let{B:e,R:n,wall:o,level:s,rail:r,folded:c}=de(i,t),l=["#e1bf93","#dbb586","#dfbc90","#d8b484","#dfb98e","#e1bd93","#dcba90"],a="#547087",u="#667888",f=.024,d="#f5f4ef",h="#6d7982",m="#18416e";if(i){let{box:b,rod:p,stripe:S,arc:R,ring:L}=i;for(let D=0;D<93;D++){let k=-16.311+(D+.5)*.3508,w=-20.85,I=0;for(;w<20.82;){let _=Math.min(20.85,w+(I?2.71+Math.sin(D*.45+I*7.32)*.55:.72+D*.879%1*2.36));_-w>.005&&b((w+_)*.5,.012,k,_-w-.003,.024,.348,l[Math.floor(1009*Math.abs(Math.sin(D*9.019+I*2.31)))%7]),w=_,I++}}let T=(D,k,w,I,_=.052,v=.0255)=>S([D,k],[w,I],_,v,a);for(let D of[-1,1]){T(-14,D*7.5,14,D*7.5),T(D*14,-7.5,D*14,7.5);for(let _ of[-1,1]){T(D*14,_*2.45,D*8.18,_*2.45,.052,.026),T(D*14,_*6.63,D*11.18,_*6.63,.05,.026);for(let v=0;v<5;v++)T(D*(9.5+v*.78),_*2.47,D*(9.5+v*.78),_*2.69,.04,.026)}T(D*8.18,-2.45,D*8.18,2.45,.052,.026),R(D*8.18,0,1.8,0,2*Et,.044,.0266,a,52);let k=D<0?0:Et;R(D*12.409,0,6.743,k-1.39,k+1.39,.054,.0263,a,72),R(D*12.409,0,1.25,k-Et/2,k+Et/2,.044,.0263,a,32);let w=D*12.8,I=D*12.409;b(D*15.38,.32,0,1.88,.57,1.32,m),b(D*15.996,.85,0,.45,1.14,1.074,"#25538c");for(let _ of[-1,1]){b(D*15.35,.109,_*.661,1.25,.17,.08,"#323d49");for(let v of[-1,1])p([D*(15.35+v*.61),.118,_*.616],[D*(15.35+v*.61),.118,_*.713],.093,"#222d3b","metal",10);for(let v=0;v<2;v++)p([D*(15.45+v*.43),.58,_*.43],[D*(14.48+v*.38),3.25+v*.36,_*.37],.069,"#dcded8","metal",8);p([D*14.47,3.25,_*.37],[D*12.84,3.25,_*.46],.053,"#e6e8e6","metal",7),p([D*14.88,3.61,_*.37],[D*12.84,3.87,_*.46],.061,"#f2f2ec","metal",7),p([D*14.88,3.61,_*.37],[D*13.38,3.25,_*.38],.026,jt,"metal"),b(w,3.49,_*.89,.086,1.106,.052,m),b(w-D*.045,3.352,_*.3,.025,.443,.034,d,"metal")}b(D*14.568,1.06,0,.37,1.96,1.136,"#224879"),b(w,3.487,0,.069,1.08,1.77,"#b2cdd2","glass");for(let _ of[2.96,4.02])b(w-D*.015,_,0,.113,.063,1.84,m);for(let _ of[3.13,3.57])b(w-D*.054,_,0,.027,.035,.635,d);b(w+D*.085,4.127,0,.097,.209,.121,jt,"metal"),b(w+D*.085,4.452,0,.567,.468,.606,"#223746"),b(w-D*.201,4.457,0,.012,.372,.513,"#2e526f");for(let _ of[-1,1])b(w+D*.085,4.458,_*.306,.486,.371,.012,"#335f7c");L(I,3.077,0,.231,.036,.033,"#e36e2f","metal",26),b((I+w)*.5,3.075,0,.4,.036,.084,"#be5a3a");for(let _=0;_<12;_++){let v=(B,F,N)=>[I+B*Math.cos(F),N,B*Math.sin(F)],M=Et*_/6,E=M+Et/12,P=M+Et/6;for(let B of[M,P])p(v(.214,B,3.062),v(.155,E,2.856),.0084,d,"matte",4);p(v(.155,E,2.856),v(.123,P,2.67),.008,d,"matte",4)}}T(0,-7.5,0,7.5),R(0,0,1.802,0,2*Et,.052,.0263,a,56)}for(let b of[-1,1])t?.box("basket-board-"+b,12.8*b,0,.139,1.84,2.92,4.07);for(let b of[-1,1])t?.box("hoop-"+b,b*15.33,0,2.022,1.46,.024,2.055);let A=.183,x=1.243,g=8.792,C=0;for(let b of[1])for(let p of[-1,1]){let S=[[2.91,8.67,8],[10.025,15.835,8]];for(let[L,T,D]of[[0,1.71,2.91],[1,8.67,10.025],[2,15.835,17.12]]){let k=p*(T+D)/2,w=b+"-"+p+"-"+L;for(let I=0;I<15;I++){let _=.024+(I+1)*A,v=b*(g+x*((I+.5)/3-.645));s("aisle-"+w+"-"+I,k,v,D-T,x/3,_,I%2?"#53595f":"#4b5055",.024),e(k,_+.002,v-b*.166,D-T-.07,.004,.029,"#d3d9dd")}s("top-step-"+w,k,b*(g+x*(5-.645/2)),D-T,x*.645,2.769,"#828c95",.024),L!==2&&r("rake-"+w,p*(L===1?D-.025:T+.025),b*(g-.618),.179,p*(L===1?D-.025:T+.025),b*(g+x*4.355),2.769,.927)}for(let L=0;L<5;L++){let T=.024+A*3*(L+1),D=g+L*x;for(let[k,[w,I,_]]of S.entries()){let v=I-w,M=(w+I)*.5*p,E=b*(D+.5*x),P=b+"-"+p+"-"+L+"-"+k;s("stand-"+P,M,E,v,x,T,L%2?"#61686e":"#5c6267",.024),e(M,T-.28,b*(D-.019),v-.018,.509,.037,L<2?"#353b40":"#3e454a"),e(M,T-.039,b*(D-.044),v-.008,.066,.016,"#bec8cc","metal");for(let B=0;B<_;B++)Le(i,t,"gym-"+P+"-"+B,(w+(B+.5)*v/_)*p,T,b*(D+.937),-b,!1,C++)}}let R=b*(g+5*x+.66);s("bank-rear-"+b+"-"+p,p*9.415,R,15.41,1.32,2.769,h,.024),r("edge-"+b+"-"+p,1.735*p,b*(g+5*x),2.769,1.735*p,b*16.29,2.769,1.012),r("outer-"+b+"-"+p,17.131*p,b*g,.19,17.131*p,b*(g+5*x),2.769,1.02),r("outer-end-"+b+"-"+p,17.131*p,b*(g+5*x),2.769,17.131*p,b*16.32,2.769,1.02);for(let[L,[T,D]]of S.entries())r("lip-"+b+"-"+p+"-"+L,(T+.026)*p,b*(g-.123),.573,(D-.026)*p,b*(g-.123),.573,.839);for(let L=0;L<5;L++){let T=g+L*x;e(p*17.137,.024+(L+1)*A*1.5,b*(T+x/2),.032,(L+1)*A*3-.003,x-.011,L%2?"#b88451":"#ad7c4f")}}if(c1(i,t,de,Le),f1(i,t,de,Le),l1(i,t,de),!i)return;for(let b of[-1,1]){for(let p=0;p<35;p++){let S=(p-17)*.93;for(let R=0;R<9;R++)e(b*20.835,2.427+.959*R,S,.078,.946,.915,R%2?"#e0dfde":"#e7e6e4"),e(b*20.781,2.427+.959*R,S,.026,.765,.742,["#d8d8d7","#d0d2d4","#d7d8da"][(p+R)%3]);e(b*20.827,1.007,S,.082,1.918,.916,l[p%7])}for(let p=0;p<51;p++){let S=(p-25)*.812;b>0&&Math.abs(S)<1.75||b<0&&Math.abs(S)<15.82||(e(S,3.212,b*16.327,.806,6.32,.093,l[p*3%7]),e(S,6.437,b*16.327,.806,.115,.14,"#9c7a56"))}for(let p=0;p<85;p++){let S=(p-42)*.481;e(S,9.569,b*16.261,.462,.956,.199,l[p%7])}}if(!i.solidPublicShell)return;for(let b of[-1,1])for(let p=-2;p<=2;p++){let S=5.84*p;e(b*20.74,8.467,S,.047,2.56,1.48,"#d2ab7b");for(let L of[-.4,0,.4])e(b*20.7,8.467,S+L,.02,2.528,.019,"#ac794e");if(p===2)continue;let R=S+2.92;e(b*20.733,8.76,R,.062,1.725,4.18,"#7f959b","metal");for(let L=-2;L<=2;L++)e(b*20.687,8.775,R+L*.819,.028,1.604,.771,"#dee8ec","light");for(let L of[-.8,.09,.8])e(b*20.652,8.775+L,R,.048,.047,4.148,jt,"metal")}let y=(b,p,S,R)=>{for(let L of[-1,1]){let T=b+L*S/2,D=p+L*R/2;e(b,9.044,D,S+.42,.202,.445,"#b5834f"),e(T,9.044,p,.445,.202,R-.445,"#b5834f");for(let k=-2;k<=2;k++){let w=k*.084,I=k%2?"#d7b687":"#c59b6c";e(b,8.917,D+w,S+.425,.057,.069,I),e(T+w,8.917,p,.069,.057,R-.441,I)}for(let k of[-1,0,1]){let w=b+k*S*.401;n([w,9.14,D],[w,10.934,D],.018,d),i.rod([w,8.905,D],[w,8.777,D],.194,d,"matte",16),i.rod([w,8.78,D],[w,8.762,D],.123,"#a6a6a5","metal",16),e(T,8.827,p+k*R*.359,.302,.166,.288,"#31343b","metal"),e(T,8.736,p+k*R*.359,.238,.023,.171,"#faf7e7","light")}}};for(let b of[-5.187,5.187])y(0,b,24.68,7.793);for(let b=0;b<9;b++){let p=(b-4)*4.709;for(let S of[-1,1])n([p+S*.222,10.995,-16.249],[p+S*.222,10.995,16.249],.081,d);n([p,9.869,-16.249],[p,9.869,16.249],.081,d);for(let S=0;S<16;S++){let R=-16.24+S*2.03,L=R+1.015;for(let T of[-1,1])n([p,9.869,R],[p+T*.222,10.995,L],.039,d),n([p+T*.222,10.995,L],[p,9.869,R+2.03],.039,d)}for(let S=-3;S<=3;S++){let R=S*4.467;n([p,9.793,R],[p,9.434,R],.031,jt),e(p,9.38,R,.757,.11,.416,"#6f7778","metal"),e(p,9.32,R,.7,.029,.376,"#fffaf0","light")}}for(let b=0;b<14;b++)e(0,11.143,(b-6.5)*2.38,41.41,.132,.087,"#e5e6e7","metal");for(let b of[-1,1]){for(let p=0;p<34;p++)e(0,9.692,b*(10.049+p*.18),41.04,.124,.073,p%2?"#bd945e":"#d1ae80");for(let p=0;p<6;p++){let S=(p-2.5)*3.68;e(b*9.54,11.265,S,5.272,.053,3.599,"#e6f0f2","light"),e(b*9.54,11.218,S+1.831,5.426,.086,.059,"#879aa7","metal")}}}function d1(i,t,e){if(i==="hall"||i==="gym")return;let n=[];function o(s,r,c,l,a,u,f){n.push([s,r,c,l,a,u,f])}if(i==="gym"){o("north-back",-11.82,-9.683,1.24,11.82,-9.683,1.24);for(let s of[-11.82,-5.22,3.14,11.82])o("rake-"+s,s,-6.04,.14,s,-9.68,1.24);for(let s of[-1,1]){o("south-back-"+s,s*1.98,10.966,.35,s*12.58,10.966,.35);for(let r of[1.956,12.602])o("south-"+s+"-"+r,s*r,8.67,.17,s*r,10.965,.35)}}else if(i==="hall")for(let s of[-1,1])o("outer-"+s,s*7.862,-2.26,.046,s*7.862,7.17,1.586),o("inner-"+s,s*.663,-.472,.354,s*.663,7.18,1.586),o("stage-step-"+s,-5.42+s*1.219,-2.57,.21,-5.42+s*1.219,-3.51,.8);for(let[s,r,c,l,a,u,f]of n){let d=Math.hypot(a-r,u-c),h=Math.ceil(d/1.38);if(t){for(let m of[.255,.714,.995])t.rod([r,l+m,c],[a,f+m,u],m===.995?.032:.014,m===.995&&i==="hall"?"#875831":"#80959a","metal",8);for(let m=0;m<=h;m++){let A=r+(a-r)*m/h,x=c+(u-c)*m/h,g=l+(f-l)*m/h;t.rod([A,Math.max(0,g-.19),x],[A,g+.996,x],.025,"#8b989b","metal",7)}}e&&e("edge-guard-"+s,(r+a)/2,(c+u)/2,Math.abs(a-r)+.064,Math.abs(u-c)+.064,0,Math.max(l,f)+1.03)}}var es={library:[15.8,11.4,3.36,.18,-2.03,2.88],hall:[25,25,9.7,.22,0,3.12],gym:[42,33,11.5,.24,0,3.42],canteen:[18.3,13.8,3.36,.2,.65,2.4]};function Fe(i,t){let[e,n,o,s,r,c]=es[i],l=i==="canteen"&&String(t).toUpperCase()==="N13"?-.4:r,a=i==="canteen"&&t==="C01",u=[],f=[],d=i==="hall"?"#f4f1eb":i==="gym"?"#eae9e4":"#e1e4d8",h=i==="hall";function m(T,D=[]){let k=T==="left"||T==="right",w=T==="back"||T==="left"?1:-1,I=k?T==="left"?-e/2:e/2:T==="back"?-n/2:n/2,_=k?(n+s)/2:(e-s)/2,v=0;function M(B,F,N,O,U,G,z,V,H="matte",q={}){if(U<=1e-4||G<=1e-4||z<=1e-4)return;let Q={id:"shell-"+T+"-"+B+"-"+v++,side:T,role:B,x:k?I+w*O:F,z:k?F:I+w*O,y:N,w:k?z:U,d:k?U:z,h:G,color:V,material:H,...q};u.push(Q)}let E=D.slice().sort((B,F)=>B.u-F.u),P=-_;for(let B of E){let{u:F,w:N,y0:O,y1:U}=B,G=F-N/2,z=F+N/2;if(G<P-1e-4||z>_+1e-4||O<0||U>o)throw Error("Specimen facade openings overlap "+i+" "+T);M("wall-pier",(P+G)/2,o/2,0,G-P,o,s,d),M("wall-sill",F,O/2,0,N,O,s,d),M("wall-head",F,(o+U)/2,0,N,o-U,s,d);let V=B.door===!0,H=.06,q=U-O,Q=(O+U)/2,nt=B.glass!==!1&&!V,$=a?"#323736":h?"#9e795a":"#9ba9a1";for(let j of[-1,1]){let Z=j*(s/2-.019);for(let tt of[-1,1])M((V?"door":"window")+"-jamb",F+tt*(N/2-H/2),Q,Z,H,q,.038,$,"metal");M((V?"door":"window")+"-head",F,U-H/2,Z,N-2*H,H,.038,$,"metal"),V||M("window-sill-frame",F,O+H/2,Z,N-2*H,H,.038,$,"metal")}if(V)M("door-soffit",F,U-.019,0,N-.125,.038,s-.073,h?"#bba48a":"#becabe","metal");else{let j=O+H,Z=U-H,tt=N-2*H;M("projecting-sill",F,O-.03,.035,N+.09,.06,s+.072,h?"#b8a184":"#d0d6c7");let it=B.n||Math.max(2,Math.ceil(tt/1.48)),ut=tt/it;for(let At=1;At<it;At++)M("mullion",F-tt/2+At*ut,(j+Z)/2,0,.049,Z-j,.083,$,"metal");Z-j>1.1&&M("transom",F,j+(Z-j)*.26,0,tt,.042,.072,$,"metal"),nt&&M("embedded-glass",F,(j+Z)/2,0,tt,Z-j,.02,"#b0c7c2","transparent")}f.push({face:T,type:V?"door":"window",u:F,y0:O,y1:U,w:N,depth:s,glassThickness:nt?.02:0,clearWidth:N-.12}),P=z}M("wall-pier",(P+_)/2,o/2,0,_-P,o,s,d)}let A=(T,D,k,w,I)=>({u:T,w:D,y0:k,y1:w,n:I}),x=[],g=[],C=[];if(i==="library"&&(g=[A(-2,6.65,1.325,2.855,5)],x=[{u:.36,w:1.92,y0:0,y1:2.66,door:!0},A(4.14,5.03,1.315,2.885,4)]),i==="gym"){for(let T=0;T<5;T++)x.push(A(-16.08+T*8.04,7.15,6.55,9,6));for(let T=0;T<3;T++)g.push(A(-6.72+T*6.72,6.04,3.18,8.44,6))}i==="canteen"&&(g=a?[A(-4.55,3.55,.18,3.04,3),A(-.16,4.15,.18,3.04,3),A(4.46,4.03,.18,3.04,3)]:[A(-2.89,4.48,1.415,2.845,4)]);let y=i==="hall"?2.8:i==="gym"?3.03:2.56,b={u:l,w:c+.12,y0:0,y1:y,door:!0},p=(e-s)/2,S=.2,R=.21,L=[b];for(let[T,D]of[[-p+R,l-b.w/2-S],[l+b.w/2+S,p-R]]){let k=D-T;i==="hall"?(k*=.43,L.push(A((T+D)/2,k,6.08,7.62,4))):i==="gym"?L.push(A((T+D)/2,k,6.69,9.03,Math.ceil(k/1.55))):L.push(A((T+D)/2,k,a?.18:i==="canteen"?.79:.98,a?3.04:2.89,Math.ceil(k/1.56)))}return m("back",x),m("left",g),m("right",C),m("front",L),{kind:i,variant:t,thickness:s,boxes:u,holes:f,width:e,depth:n,height:o,doorClearWidth:c,doorClearHeight:y-.06}}function ke(i,t,e,n){let o=[];for(let s of n.boxes){if(s.material==="transparent"){o.push(s);continue}t?.box(s.x,s.y,s.z,s.w,s.h,s.d,s.color,s.material)}if(e){if(o.length){let s=[],r=new i.BoxGeometry(1,1,1),c=r.index?r.toNonIndexed():r,l=c.getAttribute("position");for(let d of o)for(let h=0;h<l.count;h++)s.push(d.x+l.getX(h)*d.w,d.y+l.getY(h)*d.h,d.z+l.getZ(h)*d.d);let a=new i.BufferGeometry;a.setAttribute("position",new i.Float32BufferAttribute(s,3));let u=new i.MeshBasicMaterial({color:"#a9c4be",transparent:!0,opacity:.15,side:i.FrontSide,depthWrite:!1}),f=new i.Mesh(a,u);f.name="嵌入式玻璃 · 20mm 双表面",e.add(f),c!==r&&c.dispose(),r.dispose()}e.userData.envelope={wallDepth:n.thickness,doorClearWidth:n.doorClearWidth,doorClearHeight:n.doorClearHeight,windowCount:n.holes.filter(s=>s.type==="window").length,construction:"模型常规墙厚；窗框双面、玻璃嵌入、实体窗台；非现场实测"}}}function p1(i,t,e){for(let n=0,o=i.length;n<o;n++){let s=Math.round(i[n]*1e4);t=Math.imul(t^s,16777619),e=Math.imul(e+s|0,1540483477)^e>>>16}return[t,e]}function Ue(...i){let t=-2128831035,e=1292456306,n=o=>{t=Math.imul(t^o,16777619),e=Math.imul(e+o|0,1540483477)^e>>>16};for(let o of i)for(let s of["matte","metal"]){let r=o[s];if(!r)continue;n(r.p.length/3),n(1),n(r.p.length/3);let c=t,l=e;[t,e]=p1(r.p,c,l),r.roll66=[c,l,t,e];for(let a=0;a<16;a++)n(a%5===0?1e5:0)}}var In={paper:"#eee9dc",cream:"#e7e4d6",oak:"#bd936b",oak2:"#a97e58",oak3:"#875f43",stone:"#c4c8c0",ink:"#364b4b",steel:"#7e8e8f",sky:"#cee1e1",milk:"#f2f3e6",taupe:"#9b8e80",line:"#f6f0d8"};function Ne(i,t,e,n,o,s,r=.64){let{box:c}=i;if(c(0,-.2,0,t+.34,.4,e+.34,"#7d857f"),c(0,-.045,0,t,.09,e,s),!i.solidPublicShell){c(0,n*.5,-e*.5,t+.16,n,.17,o);for(let l of[-1,1]){let a=e*r;c(l*t*.5,n*.5,-e*.5+a*.5,.15,n,a,o),c(l*t*.5,.14,e*(r-.5)+(e-a)*.5,.16,.28,e-a,"#bfc4ba")}c(0,.105,-e*.5+.11,t-.14,.21,.08,"#adb2a9")}}function ns(i,t,e,n,o,s=.76){let{box:r,rb:c}=i;c(t,s,e,n,.105,o,.07,In.oak),r(t,s-.092,e,n-.15,.105,o-.1,In.oak2);for(let l of[-1,1])for(let a of[-1,1])r(t+l*(n*.5-.18),s*.45,e+a*(o*.5-.15),.085,s*.88,.085,"#596662")}function Rn(i,t,e,n,o="#b08160",s="#657470"){let{at:r,rb:c,box:l,rod:a}=i;r(t,0,e,n,()=>{c(0,.438,0,.48,.087,.47,.068,o),l(0,.72,.181,.465,.33,.064,o);for(let u of[-1,1])for(let f of[-1,1])a([u*.18,.4,f*.16],[u*.225,.035,f*.21],.025,s,"metal",5);for(let u of[-1,1])a([u*.175,.43,.165],[u*.18,.8,.204],.019,s,"metal",5)})}function is(i,t,e,n,o=.66){i.rod([t,n,e],[t,n-.43,e],.016,"#6a726c","metal",5),i.cone(t,n-.5,e,o*.53,o*.29,.15,"#d3d7cc","metal",24),i.cone(t,n-.581,e,o*.47,o*.47,.018,"#fff2ce","light",24)}function Pn(i,t,e,n,o,s=!1){i.box(t,e,n,s?.095:o,.085,s?o:.095,"#a5b0a9","metal"),i.box(t,e-.047,n,s?.069:o-.025,.015,s?o-.025:.069,"#fff5d9","light")}function Bn(i,t,e,n,o,s="back",r=2.65,c=4){i.solidPublicShell||i.at(t,0,e,s==="left"?Math.PI/2:s==="right"?-Math.PI/2:0,()=>{i.box(0,r,0,n+.18,o+.17,.11,"#94aaa7","metal"),i.box(0,r,.077,n,o,.06,"#c9dbdb","glass");for(let l=0;l<c;l++){let a=-n*.5+(l+.5)*n/c;i.box(a,r+.13,.115,n/c-.085,o*.68,.015,l%2===0?"#cbdfe0":"#d6e4e2","glass")}for(let l=0;l<=c;l++)i.box(-n*.5+l*n/c,r,.145,.055,o,.055,"#e9ece1");i.box(0,r-.33*o,.141,n,.053,.045,"#c0cec6","metal"),i.box(0,r-o*.5-.069,.1,n+.25,.13,.33,"#d6d9ca")})}function os(i,t={}){let{box:e,rb:n,rod:o,at:s,cone:r,tri:c,arc:l}=i,a=15.8,u=11.4,f=t.roam?3.36:4.6;Ne(i,a,u,f,"#e8e4d8","#c8c7b8",.66);let d=1.14;for(let x=-u*.5+.12;x<u*.5;x+=d)e(0,.008,x,a-.12,.012,.012,"#b0b7ac");for(let x=-a*.5+.12;x<a*.5;x+=d)e(x,.008,0,.014,.012,u-.12,"#b8bcb1");Bn(i,-a*.5+.1,-2,6.65,t.roam?1.53:2.82,"left",t.roam?2.09:2.55,5),Bn(i,3.6,-u*.5+.13,6.32,t.roam?1.57:2.39,"back",t.roam?2.1:2.7,4);let h=["#466e67","#b09b67","#934e40","#7398a0","#dfbf90","#879083","#4e5b70","#cca381","#778d7d","#ab7257","#c5ac89","#637d83"];function m(x,g,C,y,b,p,S){s(x,0,g,C,()=>{n(0,.095,0,y,.16,.71,.045,"#81715b");for(let R of[-1,1])n(R*(y/2-.051),p*.5,0,.105,p,.76,.045,"#b78c62");e(0,p-.055,0,y,.11,.73,In.oak);for(let R=0;R<b;R++){let L=.22+R*(p-.29)/b;e(0,L,0,y-.18,.055,.63,"#98a4a0","metal");let T=-y/2+.15,D=y/2-.15,k=0;for(;T<D-.08;){let w=.075+.019*((k*7+R*3+S)%5),I=.226+.021*((k*3+R+S)%6);if((k+2*R+S)%9===0){T+=.115,k++;continue}let _=T+w*.5;if(_+w*.5>D)break;e(_,L+.028+I*.5,.126,w,I,.275,h[(k+4*R+S)%h.length]),e(_,L+.028+I*.5,-.16,w,I,.263,h[(k+7*R+S)%h.length]),k%3===0&&e(_,L+.15,.267,w*.61,.024,.008,"#d5c9ac"),T+=w+.009,k++}}})}m(-4.68,.92,0,3.05,5,2.14,2),m(-4.66,-1.51,0,3.06,5,2.14,7),m(-3.46,-4.48,0,5.3,5,2.14,4);for(let[x,g,C]of[[-4.68,.92,3.05],[-4.66,-1.51,3.06],[-3.46,-4.48,5.3]])for(let y of[-1,1]){e(x+y*(C/2+.004),1.66,g,.018,.29,.39,"#ddcfac");for(let b=1;b<C/1.13;b++)e(x-C/2+b*1.04,1.087,g+y*.321,.031,1.89,.042,"#dfded2","metal")}for(let x=0;x<4;x++)Pn(i,-4.05,3.159,-4.28+x*1.97,6.6);for(let x=0;x<6;x++){let g=-.94+x*.31,C=-5.82+(t.roam?x<3?-.26:.26:0)+1.13*Math.sin(g),y=3.74+.97*Math.cos(g);s(C,0,y,g,()=>{n(0,.35,0,.51,.43,.66,.09,"#a6ada3"),n(0,.67,.25,.5,.3,.18,.07,"#b1b9ae")})}o([-6.47,.02,-3.19],[-5.85,t.roam?3.31:4.53,-3.12],.175,"#b0b6ae","matte",18);function A(x,g,C,y){s(x,C,g,y,()=>{e(0,.02,0,.43,.04,.31,"#796958"),c([-.21,.047,-.147],[-.21,.048,.146],[0,.09,.145],"#f6ecd7"),c([-.21,.047,-.147],[0,.09,.145],[0,.09,-.147],"#efe5d0"),c([0,.09,-.147],[0,.09,.145],[.21,.047,.146],"#e2d7bf"),c([0,.09,-.147],[.21,.047,.146],[.21,.047,-.147],"#f1e7d1")})}for(let[x,g]of[[2.05,2.34],[2.32,-1.42]]){ns(i,x,g,4.36,1.36,.75);for(let C of[-1.41,0,1.41])Rn(i,x+C,g+(t.roam?1.06:.99),0,"#ae8866"),Rn(i,x+C,g-(t.roam?1.06:.99),Math.PI,"#ab8667");A(x-.79,g+.26,.808,-.2),A(x+1.1,g-.18,.808,.25),e(x+.31,.841,g+.27,.42,.05,.29,"#5f8177")}if(t.roam)for(let x of[-3.7,1.1,5])e(x,3.25,-.2,.41,.06,7.8,"#566064","metal");for(let x of[-3.7,1.1,5]){Pn(i,x,t.roam?3.013:3.88,-.2,7.6,!0);for(let g of[-3,2.55])o([x,t.roam?3.05:3.91,g],[x,t.roam?3.32:4.36,g],.012,"#89958a","metal",5)}i.label(-3.24,t.roam?2.59:3.03,-5.6,2.94,.47,"阅  览","#586359")}function ss(i){Ne(i,25,25,9.7,"#efece6","#dfcbae",.7),u1(i)}function rs(i){Ne(i,42,33,11.5,"#e9e8e1","#a88c6c",.72),h1(i)}function as(i,t={}){let{box:e,rb:n,rod:o,cone:s,ring:r,at:c,label:l}=i,a=18.3,u=13.8,f=t.roam?3.36:5.1;Ne(i,a,u,f,"#e9eadf","#c5ccbe",.64);for(let x=-5;x<=5;x++)e(x*1.52,.012,0,.012,.016,u-.15,"#aebbb0");for(let x=-4;x<=4;x++)e(0,.012,x*1.46,a-.16,.016,.015,"#b4c1b5");if(t.variant!=="N13"){s(-.96,.53,-2.44,2.57*.89,2.57*.93,1,"#36594e","matte",56),r(-.96,.2,-2.44,2.57*.923,.085,.095,"#6b8374","metal",56),s(-.96,1.075,-2.44,2.57+.07,2.57+.07,.154,"#f1efe3","matte",56),r(-.96,1.028,-2.44,2.57+.066,.056,.064,"#ced5c9","metal",56);for(let b=0;b<34;b++){let p=2*Math.PI*b/34,S=-.96+Math.cos(p)*2.57*.923,R=-2.44+Math.sin(p)*2.57*.923;o([S,.25,R],[S,.938,R],.022,"#607e69","matte",4)}for(let[b,p]of[[.15*Math.PI,"主 食"],[.49*Math.PI,"热 食"],[.84*Math.PI,"汤 档"],[1.23*Math.PI,"取 餐"],[1.7*Math.PI,"小 食"]]){let S=-.96+1.94*Math.cos(b),R=-2.44+1.94*Math.sin(b),L=Math.PI/2-b;c(S,0,R,L,()=>{e(0,1.19,0,1.11,.075,.5,"#9ba8a1","metal");for(let T of[-1,1])n(T*.258,1.249,0,.43,.068,.36,.066,"#ced2c5","metal"),n(T*.258,1.28,0,.35,.026,.29,.052,T<0?"#ba9e73":"#9baf75"),o([T*.48,1.2,.2],[T*.48,1.69,.11],.024,"#adbab3","metal",6);e(0,1.64,.12,1.09,.12,.041,"#c4d5d0","glass"),e(0,1.71,.1,1.11,.034,.09,"#a9b6ae","metal"),l(0,1.48,.242,.49,.14,p,"#3c5447","#e6e8d8")})}s(-.96,1.46,-2.44,.75,.72,.59,"#e1e3d7","matte",32),s(-.96,1.95,-2.44,.29,.25,.51,"#d5d7ca","matte",24);let y=t.roam?2.935:4.3;r(-.96,y,-2.44,3.2,.2,.18,"#ab8a63","matte",60),r(-.96,y-.102,-2.44,3.17,.139,.031,"#fff1c7","light",60),r(-.96,y+.1,-2.44,.69,.2,.18,"#8e785e","matte",40);for(let b=0;b<36;b++){let p=2*Math.PI*b/36;o([-.96+.72*Math.cos(p),y+.1,-2.44+.72*Math.sin(p)],[-.96+3.15*Math.cos(p),y+.085,-2.44+3.15*Math.sin(p)],.049,"#af9372","matte",5)}for(let b=0;b<4;b++){let p=b*Math.PI/2;o([-.96+2.65*Math.cos(p),y+.08,-2.44+2.65*Math.sin(p)],[-.96+2.65*Math.cos(p),t.roam?3.32:4.95,-2.44+2.65*Math.sin(p)],.018,"#7f9287","metal",5)}}else{i.rb(-.64,.5,-3.72,11.92,.95,1.32,.14,"#476756"),i.rb(-.64,1.034,-3.72,12.08,.135,1.52,.13,"#ecebe0");for(let x=0;x<4;x++){let g=-5.1+2.98*x;i.rb(g,1.132,-3.72,2.36,.08,.8,.08,"#aab5af","metal");for(let C of[-1,0,1])i.rb(g+C*.7,1.185,-3.72,.58,.073,.55,.08,C===0?"#c59e69":"#a5ad80");for(let C of[-1,1])i.rod([g+C*1.1,1.14,-3.12],[g+C*1.1,1.66,-3.27],.026,"#8faba5","metal",6);i.box(g,1.66,-3.3,2.36,.09,.052,"#c1d2cc","glass"),i.label(g,1.42,-3.076,.77,.16,["取 餐","热 菜","主 食","汤 点"][x],"#375143","#e0e5d1")}for(let x of[-4.89,-1.12,2.65]){i.box(x,3.085,-3.7,3.55,.15,1.81,"#b69d7c"),Pn(i,x,2.985,-3.39,3.07);for(let g of[-4.13,-3.13])i.rod([x,3.16,g],[x,3.31,g],.028,"#87968a","metal",5)}}for(let[x,g]of[[-5.3,"面 点"],[-1.68,"热 食"],[2.05,"汤 档"]])e(x,2.14,-6.71,3.35,2.29,.15,"#a5b2a6"),e(x,2.19,-6.62,2.99,1.58,.035,"#668279"),e(x,1.36,-6.44,3.33,.106,.48,"#e5e7db"),e(x,t.roam?2.92:3.23,-6.6,3.26,.4,.08,"#78917e"),l(x,t.roam?2.92:3.23,-6.548,1.04,.24,g,"#f3f2df");if(Bn(i,-9,-2.89,4.48,t.roam?1.43:2.35,"left",t.roam?2.13:2.98,4),t.variant!=="N13")for(let[x,g]of[[-5.96,1.93],[-1.51,2.09],[2.91,2.19],[-5.88,4.92],[-1.46,4.94],[2.94,4.94]]){n(x,.763,g,2.15,.101,.95,.09,"#e3dbbe"),e(x,.365,g,.23,.7,.28,"#87948b","metal"),n(x,.079,g,1.1,.105,.5,.06,"#8c9a91","metal");for(let C of[-1,1])for(let y of[-1,1])Rn(i,x+C*.55,g+y*(t.roam?.86:.76),y===1?0:Math.PI,C===y?"#bd7753":"#97a49a","#75877b")}else for(let[x,g]of[[-4.45,.73],[3.05,.73],[-4.45,4.04],[3.05,4.04]]){n(x,.762,g,4.55,.099,1.03,.1,"#caa983");for(let C of[-1,1])e(x+C*1.65,.35,g,.22,.67,.48,"#66806f","metal"),e(x+C*1.65,.058,g,1.05,.106,.69,"#849a89","metal");for(let C of[-1,1]){let y=g+C*.86;n(x,.44,y,4.31,.11,.41,.08,"#b28c63");for(let b of[-1,1])e(x+b*1.51,.218,y,.17,.39,.28,"#768c7c","metal")}}for(let[x,g]of[[-5.9,3.29],[-1.5,3.6],[3.25,3.75],[6.45,-1.5]])is(i,x,g,t.roam?3.33:4.59,1.15);let d=7.1,h=2.8;e(d,.62,h,1.84,1.18,.87,"#657f6d"),n(d,1.253,h,2.03,.106,1.03,.07,"#d4ddd1","metal");for(let x=0;x<5;x++)n(d-.38,1.337+x*.035,h+.07,.79,.034,.52,.065,x%2?"#a8b2a4":"#ced3bf");e(d,1.76,h-.39,1.79,.88,.065,"#466458"),l(d,1.8,h-.345,1.3,.28,"餐 盘 回 收","#f2eee0");for(let x of[-1,1])e(d+x*.68,.49,h+.453,.052,.82,.027,"#ccd4c9","metal");let m=6.33,A=4.44;for(let x=0;x<3;x++)n(m,.25+x*.33,A,1.23,.064,.61,.06,"#b7c1b7","metal");for(let x of[-1,1])for(let g of[-1,1])o([m+x*.55,.11,A+g*.24],[m+x*.55,1.06,A+g*.24],.028,"#9daea2","metal",6)}function cs(i,t,e){i.solidPublicShell=!!e.roam,{library:os,hall:ss,gym:rs,canteen:as}[t](i,e),d1(t,i,null)}function ls(i,t){let[e,n,o]={library:[15.8,11.4,3.36],hall:[25,25,9.7],gym:[42,33,11.5],canteen:[18.3,13.8,3.36]}[t];i.box(0,o-.041,0,e+.14,.08,n+.12,t==="hall"?"#edece4":"#e6e6dc");for(let s=-n/2+1.7;s<n/2-.25;s+=2.8)i.box(0,o-.088,s,e-.1,.013,.022,"#c9cdbf")}function m1(i,t,e){let n=[],o=qt(i,{userData:{}},n);cs(o,t,{roam:!0,variant:e}),ke(null,o,null,Fe(t,e));let s=qt(i,{userData:{}},[]);ls(s,t);let r=o.batches66();return Ue(s.batches66(),r),{labels:n,kind:t,variant:e,parts:r}}var kt="#f2eadb",Oe="#383939",fs="#ffba2d",pe="#22292b";function x1(i,t){let e=(...r)=>i?.box(...r),n=(...r)=>i?.rod(...r),o="hall-table-";for(let[r,c]of[-4.34,-1.455].entries())for(let[l,a]of[-6.38,-1.54,2.54,6.94].entries()){let u=o+r+"-"+l,f=l===3?2.42:2.64;t?.box(u,a,c,f,.751,0,.792),i?.rb(a,.744,c,f,.056,.75,.048,Oe),i?.rb(a,.781,c,f-.014,.022,.736,.044,"#f2dec2"),e(a+f*.5-.143,.793,c-.232,.14,.002,.135,"#dc9138");for(let d of[-1,1]){let h=a+d*(f*.5-.39);n([h,.06,c],[h,.714,c],.049,kt,"metal",9),n([h,.065,c-.784],[h,.065,c+.784],.044,kt,"metal",8),n([h,.686,c-.302],[h,.686,c+.302],.034,kt,"metal",8);for(let m of[-1,1]){let A=c+m*.762;n([h,.069,A],[h,.407,A],.038,kt,"metal",8),n([h,.35,c],[h,.68,c+m*.263],.024,kt,"metal",7),n([h,.002,A],[h,.066,A],.051,pe,"metal",8)}}for(let d of[-1,1]){let h=c+.762*d,m=u+"-"+d,A=f-.055;e(a,.397,h,A-.13,.047,.081,kt,"metal");let x=t?.box(m,a,h,A,.31,0,.466);for(let g of[-1,0,1]){let C=a+g*A/3,y=A/3-.032;i?.rb(C,.43,h,y,.045,.31,.029,Oe),i?.rb(C,.459,h,y,.013,.31,.029,d===1==(l%2===1)?r?fs:"#f7a63e":kt),t?.seat(m+"-"+g,C,h,.466,d===1?0:Math.PI,0,x,[[C,h+d*.676],[C-.223,h+d*.662],[C+.223,h+d*.662]],"桂园联排餐桌")}}}let s=["#43bf9c","#e78390","#f6bf44"];for(let[r,c]of[-5.86,-.12,5.62].entries()){let l=s[r],a=c-2.71,u=c+2.71;e(c,1.565,-6.756,5.435,3.065,.042,"#445053");for(let f=0;f<6;f++){let d=a+.46+f*.9;e(d,1.56,-6.718,.88,2.976,.036,f%2?"#35484c":"#374245")}for(let f of[a,c,u])e(f,.917,-6.594,.102,1.832,.219,l);for(let f of[c-1.355,c+1.355]){for(let d of[-1,1])n([f+d*1.384,1.79,-6.59],[f,2.656,-6.59],.079,l,"metal",8);n([f,2.55,-6.488],[f,2.163,-6.488],.01,Oe,"metal",6),i?.cone(f,2.076,-6.488,.152,.059,.164,l,"metal",22),i?.cone(f,1.994,-6.488,.135,.136,.008,"#ffedc4","light",22)}e(c,.246,-6.615,5.398,.492,.303,"#d5cbc1"),e(c,.674,-6.602,5.364,.414,.202,r===1?"#d2a69a":"#929d93");for(let f=0;f<76;f++)e(a+.082+.07*f,.675,-6.495,.011,.408,.016,r===1?"#af8479":"#737f78");t?.box("cove-"+r,c,-6.578,5.55,.425,0,3.28)}for(let[r,c]of[-3.04,2.33].entries()){n([-8.543,0,c],[-8.543-.309,3.293,c],.171,"#f8f6ee","matte",24);for(let a=0;a<6;a++)t?.box("angled-pier-"+r+"-"+a,-8.543-.309*(a+.5)/6,c,.4,.353,.548*a,.548*(a+1))}if(i){e(9.023,1.575,-.015,.037,3.135,13.499,"#dda541");for(let[r,c]of[[-3.78,-1.57],[4.73,-1.62]]){e(r,2.949,c,.589,.681,.59,"#303232");for(let l of[2.598,3.183])e(r,l,c,.605,.041,.602,"#bf995d","metal");for(let l=0;l<11;l++)e(r,2.654+l*.044,c,.597,.013,.597,"#4a4844","metal");for(let l of[-1,1])e(r+l*.281,1.877,c,.009,.608,.384,"#d8ddd3"),e(r+l*.288,1.925,c,.007,.48,.35,l>0?"#4394a6":"#8da555")}for(let r of[-6.12,-.46,4.71])for(let c of[-4.21,1.25]){e(r,3.153,c,.892,.243,.889,"#494b49","metal"),e(r,3.026,c,.887,.051,.887,kt),e(r,2.987,c,.57,.027,.57,"#aeafa4");for(let l of[-1,1])e(r+l*.369,2.998,c,.061,.017,.695,pe),e(r,2.998,c+l*.369,.696,.017,.061,pe);for(let l=-6;l<=6;l++)e(r,2.969,c+l*.041,.541,.011,.015,"#777b75","metal")}for(let r of[-8,-3.85,0,4,8])for(let c of[-5.87,-.86,2.51,5.97])i.cone(r,3.013,c,.135,.135,.094,Oe,"metal",20),i.cone(r,2.96,c,.128,.128,.016,"#fff3d8","light",20),n([r,3.04,c],[r,3.31,c],.015,pe,"metal",6);for(let[r,c,l]of[[-7.66,-2.34,.67],[-2.21,-3.09,.827],[1.43,-.12,.986],[6.87,-3.17,.97],[7.21,4.55,.852]]){for(let a=0;a<3;a++){let u=r+Math.cos(a*2.094)*l*.68,f=c+Math.sin(a*2.094)*l*.68;n([u,3.304,f],[u,2.902,f],.01,pe,"metal",5)}i.cone(r,2.856,c,l,l,.108,"#f6efd7","matte",40),i.ring(r,2.797,c,l-.063,.046,.016,"#fff3d4","light",48)}}}var ze=[322.357257529,234.466013486],Ge=[308.038500648,265.312379259],M1=Math.hypot(Ge[0]-ze[0],Ge[1]-ze[1]),g1=(Ge[0]-ze[0])/M1,b1=(Ge[1]-ze[1])/M1,A1=(i,t)=>(i*g1+t*b1)/(-i*b1+t*g1),$4=A1(-62.5,-22.3),tc=A1(-44.64,-15.6);var sc=[["松苑西","D11",261,-215.86,0,2],["松苑东","D11",270.33,-215.86,0,2],["竹苑西","D04",121.655,-209.33,0,1],["竹苑东","D04",128.85,-209.33,0,1],["梅苑西","D17",428.753857,-247.700225,Math.atan2(.336049992637,.941844149766),1],["梅苑东","D17",437.597773,-244.544715,Math.atan2(.336049992637,.941844149766),1],["菊苑北","N10",98.11,-81.55,-Math.PI/2,2],["菊苑南","N10",98.11,-78.02,-Math.PI/2,2],["兰苑西","N01",138.4,-159.12,Math.PI/2,4]];var v1=4.22;var hs=v1,ds=.119,dc=ds-hs;var ps=i=>113.93-(i-90.24)*.1199;var ms=[];for(let i=92;i<142;i+=8.15)for(let t=68;t<107;t+=8.48)t<ps(i)-2.5&&ms.push([i,t]);var Tn=new Map,w1=[],_1=[];function S1(i,t,e,n,o,s,r,c){i.push([t,e,n,o,s,r,c]);let l=t-o/2,a=t+o/2,u=n-r/2,f=n+r/2,d={x0:l,x1:a,z0:u,z1:f,y:e+s/2};for(let h=Math.floor(l);h<=Math.floor(a);h++)for(let m=Math.floor(u);m<=Math.floor(f);m++){let A=64*h+m;Tn.has(A)||Tn.set(A,[]),Tn.get(A).push(d)}}var C1=-30.5,ot=(...i)=>S1(_1,...i),me=(i,...t)=>S1(w1,i+C1,...t),xs=11948084,gs=2521461,E1=3623253,Ln=15198171;for(let i of[-7.7,7.7])me(0,.016,i,21.48,.02,15.25,7500919),ot(-19.643,.016,i,.377,.022,2.708,10002590),ot(-19.729,.026,i,.035,.005,2.708,E1);me(0,.031,7.7,15.63,.011,7.65,2658668);for(let i of[-1,1]){for(let t of[1.98,5.94,6.7])me(i*t,.04,7.7,.042,.005,6.14,Ln);for(let t of[2.59,3.05])me(0,.04,7.7+i*t,13.42,.005,.042,Ln);me(i*4.34,.04,7.7,4.72,.005,.042,Ln)}for(let i of[-1,1]){let t=i>0,e=t?xs:gs,n=t?19.35:-17.886,o=t?4.27:3.28,s=-21.23,r=20.76,c=(s+r)/2;ot(n,.016,c,o,.006,r-s,12369075),ot(n,.02,c,o-.32,.004,r-s-.008,13684936);for(let f=-20;f<21;f++)ot(n,.023,f,o-.319,.002,.011,10988457);for(let f of[-1,1])ot(n+f*1.18,.023,c,.011,.002,r-s-.01,10988457);let l=t?.91:0,a=t?18.32:-17.97,u=t?17.215:16.246;ot(n-l/2,.024,-21.9,o-l,.01,1.34,12830144),ot(i*(u+14.888)/2,.024,-22.521,u-14.888,.01,1.245,12830144),ot(a,.018,21.08,2.76,.016,.673,13158848),ot(a,.029,-.06,.118,.003,44.65,e),ot((a+15.09*i)/2,.029,-22.38,Math.abs(a)-15.09+.116,.003,.118,e);for(let f of t?[-.165]:[-7.7,7.7]){let d=t?17.055:-19.6;ot((a+d)/2,.029,f,Math.abs(d-a)-.09,.003,.117,e),ot((a+d)/2,.032,f-.115,Math.abs(d-a)-.09,.002,.032,E1)}ot(a,.032,22.63,.118,.004,.815,e),ot(a/2,.032,22.98,Math.abs(a),.004,.117,e)}ot(16.975,.04,-.165,.43,.041,3.585,12303284);ot(17.9925,.024,-22.691,1.555,.01,.242,12830144);ot(.69,.023,22.65,38.63,.012,2.51,13158848);var Ic=Number.isFinite;var Xt=28*Math.PI/180,Lc=Math.cos(Xt),Fc=Math.sin(Xt);var D1=-25.94,I1=3.65;var bs=7.79;var Ms=.298,kn=22,As=.84,ys=I1/kn,Fn=i=>bs+Ms*i+(i>10?As:0),kc=Array.from({length:kn-1},(i,t)=>({from:Fn(t),to:Fn(t+1),y:I1-(t+1)*ys})),Uc=Fn(kn-1);var zc=Math.cos(Xt),Gc=Math.sin(Xt),vs=22,Vc=80/vs;var Ut=Xt,$c=Math.cos(Ut),t5=Math.sin(Ut),ws=D1,_s=ws-5.2,Un=.805,B1=.3325,Ss=_s-32*B1-2*Un,Cs=3.65,R1=.444;var P1=i=>Ss+B1*i+(i>=10?Un:0)+(i>=21?Un:0),Es=i=>R1+(Cs-R1)*i/31,e5=Array.from({length:32},(i,t)=>({lo:P1(t),hi:P1(t+1),y:Es(t)}));var a5=Math.cos(Ut),c5=Math.sin(Ut);var Ds=[{z:7.7,kind:"badminton",title:"羽毛球馆",detail:"实拍局部 · 楼层与动线为游戏示意",color:1468769},{z:-7.7,kind:"pingpong",title:"乒乓球室",detail:"一楼用途有据 · 室内布置为游戏示意",color:2581641}];var Is=[],yt=(i,t,e,n,o,s=0)=>Is.push({x:i,z:t,w:e/2,d:n/2,h:o,b:s}),Rs=[];for(let i of[-11,-4.6])for(let t of[-6.4,0,6.4])Rs.push([t,i]),yt(t,i,2.78,1.62,.93);for(let i of[-15.4,0,15.4])yt(0,i,21.84,.16,7.18);yt(-10.8,0,.2,30.8,7.18);for(let{z:i}of Ds){for(let t of[-1,1])yt(10.8,i+t*4.55,.2,6.3,7.18);yt(10.8,i,.2,2.82,7.18,2.56);for(let t of[-1,1])for(let e of[-8.7,0,8.7])yt(e,i+t*5.77,.55,.5,3.3);for(let t of[-1,1])for(let e of[-5.9,5.9])yt(e,i+t*7.18,2.47,.68,1.02)}yt(0,7.7,.04,6.61,1.57,.77);for(let i of[-1,1])yt(0,7.7+i*3.43,.46,.64,1.58);yt(-.51,3.44,1.02,.83,2.26);yt(-4.08,2.42,1.57,.5,1.86);var Ps=1.7412500000000002;var Zt=i=>-66.4+i*Ps,T1=[0,10,21,31,48,58,69,77],Bs=[...T1.map(i=>({j:i,a:Zt(i),b:Zt(i+1),last:12})),{j:36,a:Zt(36),b:-1.37,last:9},{j:43,a:8.95,b:Zt(44),last:9}].sort((i,t)=>i.a-t.a),f5=[[11.82,2.04,10],[22.81,2.14,21],[33.09,2.82,31],[46.91,2.82,48],[57.19,2.14,58],[68.18,2.04,69]].map(([i,t,e])=>({j:e,a:Zt(i)-t*.5,b:Zt(i)+t*.5}));var Ls=1.535,Fs=.68,ks=.148,Us=.35,L1=13,b5=Ls+ks*L1,Ns=Fs+L1*Us,M5=Ns+5;var Nn=[-102.93,127.62],On=[-69.42,128.63],F1=[-69.42,104.35],Os=[Nn,On],zn=2.85,k1=1.18;function zs([i,t],[e,n]){let o=Math.hypot(e-i,n-t),s=(e-i)/o,r=(n-t)/o;return{x:i,z:t,u:s,v:r,length:o,point:(c,l=0)=>[i+s*c-r*l,t+r*c+s*l]}}var Gn=zs(...Os),S5=Gn.point(zn),C5=[[[-102.93,120.62],Nn,"brick"],[Nn,Gn.point(zn-k1-.24),"brick"],[Gn.point(zn+k1+.24),On,"brick"],[On,[-69.42,119.9],"brick"],[[-69.42,119.9],[-69.42,107.9],"lime"],[[-69.42,107.9],[-69.42,105.85],"door"],[[-69.42,105.85],F1,"lime"],[F1,[-70.38,100.28],"lime"],[[-70.38,100.28],[-73.65,97.22],"lime"],[[-73.65,97.22],[-79.5,95.93],"lime"],[[-79.5,95.93],[-86.5,95.93],"lime"]];var Nt=[-81.5,138.9],We=[-77.35,150],U1=[-89.827,138.107],Vn=Math.hypot(We[0]-Nt[0],We[1]-Nt[1]),N1=(We[0]-Nt[0])/Vn,O1=(We[1]-Nt[1])/Vn,Gs=.46;var Vs=(i,t)=>{let e=(i-Nt[0])*N1+(t-Nt[1])*O1,n=(t-Nt[1])*N1-(i-Nt[0])*O1;return Math.hypot(Math.max(-e,e-Vn,0),Math.max(Math.abs(n)-Gs*.5,0))},Ve=[[-96.5,134.3],[-74,134.3],[-67.8,141.1],[-83.6,173.7],[-96.2,173.7],[-101.5,154.5]],Ws=(i,t,e)=>{let[n,o]=Ve[i],[s,r]=Ve[(i+1)%Ve.length];return(s-n)*(e-o)-(r-o)*(t-n)};function z1(i,t,e=0){return i<-103-e||i>-67+e||t<133-e||t>175+e||Math.hypot(i-U1[0],t-U1[1])<.15?!1:Ve.every((n,o)=>Ws(o,i,t)>=0)||Vs(i,t)<e+.4}var H1=17*Math.PI/180,G1=Math.cos(H1),V1=Math.sin(H1);var Wn=18.8;var W1=[-12.75,14.35];var Hs=(i,t)=>[(i- -60.8)*G1-(t- -33.2)*V1,(i- -60.8)*V1+(t- -33.2)*G1],js=(i,t,e=0)=>Math.abs(i- -60.8)<26+e&&Math.abs(t- -33.2)<29+e,Xs=[[-6.3,6.3,-10.8,Wn],[-16,-6.3,9.95,Wn],[-9.65,-6.3,-2.2,9.95]];var Qs=(i,t,e=0)=>Xs.some(([n,o,s,r])=>i>=n-e&&i<=o+e&&t>=s-e&&t<=r+e);function j1(i,t,e=0){if(!js(i,t,e))return!1;let[n,o]=Hs(i,t);return Qs(n,o,e+.35)||n>=-1.5-e&&n<=3.5+e&&o>Wn&&o<24.8+e||Math.hypot(n-W1[0],o-W1[1])<5.8+e}var X1=437.7608559347046,Q1=-36.4425726901399,Y1=.333615323854485,q1=-.9427092954296501;var Ys=(i,t)=>[(i-X1)*Y1+(t-Q1)*q1,(t-Q1)*Y1-(i-X1)*q1];function Z1(i,t,e=0){let[n,o]=Ys(i,t);return n>=-e&&n<=210+e&&Math.abs(o)<=1.2+e||n>=He.a-e&&n<=He.b+e&&o>=He.west-e&&o<=He.east+e}var qs=3.8,Zs=14.6;var Js=1.6,P5=Js/2,Ks=[];for(let i=0,t=qs;i<27;i++){let e=i<2?7:i<13?10:3,n=t+e,o=n+(i<13?1.8:1.2);Ks.push({a:t,b:n,end:o,width:e,arch:i<13}),t=o}var He={a:5,b:60,west:-5.5,east:10};var B5=Zs-1.32;var $s=291.1574,tr=-78.494,ei=15.092,Xe=(i,t,e,n=Math.round(Math.abs(i-t)/4.5))=>Array.from({length:n+1},(o,s)=>{let r=(i+(t-i)*s/n)*Math.PI/180;return[$s+Math.cos(r)*e,tr+Math.sin(r)*e]}),Hn=Xe(-103.5,-58.5,ei+.032),jn=Xe(130.5,81,ei+.032),J1=(i,t,e)=>i+(t-i)*e,Xn=(i,t,e)=>[J1(i[0],t[0],e),J1(i[1],t[1],e)];var Qn=[Xn([259,-31.4],[266,-29.7],5/11),[266,-29.7],Xn([266,-29.7],[272.2,-24.8],3/12)],ni=[[285.22,-197.53,295.92,-197.15],[282.75,-191.79,292.78,-189.08],[278.15,-177.28,287.42,-174.68],[278.35,-164.2,287.2,-165.16],[278.96,-155.94,290.63,-156.24],[280.21,-148.41,290.42,-149.52],[282.61,-134,292.52,-135],[285,-118,293.6,-119],[286.56,-109.35,295.34,-110.68],[287.56,-101.22,298.22,-100],[...Hn[0],...Hn.at(-1)],[...jn[0],...jn.at(-1)],[280.75,-56,291.25,-54.55],[277,-45,285.5,-42.6],[272.4,-37.8,280.5,-34],[...Qn[0],...Qn[2]]],je=ni.map(i=>i.slice(0,2)),Yn=ni.map(i=>i.slice(2));var er=[[[282.15,-191.32],[292.86,-188.48]],[[277.63,-177.83],[288.01,-174.98]],Xe(-108,-54,14.97),Xe(135,76.5,14.97)],W5=er.flatMap(i=>i.slice(1).map((t,e)=>[i[e],t])),ii=[];for(let i=0;i<je.length-1;i++){if(i===1||i===10)continue;let t=i===11?jn:[je[i],Yn[i]],e=i===9?Hn:i===14?Qn:[je[i+1],Yn[i+1]],n=Math.max(t.length,e.length)-1,o=(s,r)=>s.length===2?Xn(...s,r/n):s[r];for(let s=0;s<n;s++)ii.push([o(t,s),o(t,s+1),o(e,s+1),o(e,s)])}var H5=ii.map(i=>{let t=i.map(o=>o[0]),e=i.map(o=>o[1]),n=i.map(([o,s],r)=>{let[c,l]=i[(r+1)%i.length],a=Math.hypot(c-o,l-s);return[(s-l)/a,(c-o)/a,o,s]});return{p:i,edges:n,x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...e),z1:Math.max(...e)}});var K1=new Map([[411,[275.35,-172.78]],[446,[297.96,-192.04]],[1192,[289.31,-46.63]],[1208,[262.72,-36.51]],[1228,[277.9,-61.41]]]);function oi(i,t){return K1.has(t)?[...K1.get(t),...i.slice(2)]:i}var si=[[276.27,-167.11],[289.81,-166.78],[292.95,-158.47],[276.71,-151.39],[294.13,-144.29],[278.74,-142.03],[295.97,-137.51],[281.73,-128.52],[296.31,-128.13],[282.73,-117.66],[297.79,-115.68],[284.71,-107.92],[299.71,-104.67],[284.27,-99.59],[278.11,-54.63],[293.04,-50.13],[274.57,-45.79],[269.06,-40.81]],ri=si.map(([i,t],e)=>[i,t,4.39+.58*Math.sin(e*2.24),1.13+.21*Math.cos(e*3.17),e%4===1?3:1,e*1.48,.95]),j5=si.flatMap(([i,t],e)=>[0,1,2].map(n=>{let o=e*.91+n*2*Math.PI/3;return[[i+.59*Math.cos(o),t+.59*Math.sin(o)],[i+.067*Math.cos(o),t+.067*Math.sin(o)]]}));var X5=[je,Yn].flatMap(i=>i.slice(1).flatMap((t,e)=>e===1||e===10?[]:[[i[e],t]]));var ui=[[-35.13,-22.41,-28.19,-21.04],[-38.55,-18.81,-25.41,-17.82],[-38.49,-12.27,-24.61,-11.72],[-37.61,-8.28,-24.46,-6.31],[-37.43,7.18,-25.16,9.11],[-37.14,15.18,-25.08,16.4],[-37.65,21.14,-25.54,22.33],[-38.39,27.79,-26.39,29.04],[-39.07,37.57,-27.83,39.27],[-39.91,45.86,-29.28,49.43],[-44.83,54.87,-34.76,59.49],[-51.59,64.29,-43.53,69.18],[-56.31,69.62,-46.79,73.85],[-59.37,75.22,-46.99,77.04],[-58.19,84.33,-47.74,83.57],[-56.35,91.14,-47.49,92.39],[-55.54,96.68,-48.74,96.82],[-55.3848,101.6936,-51.5368,102.0784]],xe=ui.map(i=>i.slice(0,2)),ge=ui.map(i=>i.slice(2));var ai=(i,t,e)=>i+(t-i)*e,ci=(i,t,e)=>[ai(i[0],t[0],e),ai(i[1],t[1],e)];var li=[xe[17],[-54.584,100.8876],[-53.336,101.0124],ge[17]],Jn=[];for(let i=0;i<16;i++)i!==3&&Jn.push([xe[i],ge[i],ge[i+1],xe[i+1]]);for(let i=0;i<3;i++)Jn.push([ci(xe[16],ge[16],i/3),ci(xe[16],ge[16],(i+1)/3),li[i+1],li[i]]);var $5=Jn.map(i=>{let t=i.map(o=>o[0]),e=i.map(o=>o[1]),n=i.map(([o,s],r)=>{let[c,l]=i[(r+1)%i.length],a=Math.hypot(c-o,l-s);return[(s-l)/a,(c-o)/a,o,s]});return{p:i,edges:n,x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...e),z1:Math.max(...e)}});var fi=new Map([[68,[-59.54,95.43]],[198,[-39.72,19.65]],[205,[-24.03,31.32]],[212,[-43.81,46.59]],[217,[-37.32,65.88]],[227,[-60.09,88.91]],[620,[-22.26,12.49]],[657,[-21.84,-10.23]],[658,[-41.35,-11.55]],[734,[-44.91,95.67]],[756,[-47.11,100.25]]]);function hi(i,t){return fi.has(t)?[...fi.get(t),...i.slice(2)]:i}var di=[[-40.42,14.19],[-23.07,18.69],[-40.62,26.98],[-23.78,24.41],[-41.52,35.7],[-26.66,43.49],[-29.12,53.06],[-32.95,60.79],[-47.05,54.86],[-55.41,65.2],[-42.77,75.56],[-60.98,77.72],[-45.26,80.88],[-61.12,83.15],[-22.89,-15.18],[-40.71,-17.64]],pi=di.map(([i,t],e)=>[i,t,4.23+.49*Math.sin(3.7*e),1.38+.21*Math.cos(e*2.4),e%4===1?3:1,e*2.71,.89]),tl=di.flatMap(([i,t],e)=>[0,1,2].map(n=>{let o=e*.79+n*2*Math.PI/3;return[[i+.63*Math.cos(o),t+.63*Math.sin(o)],[i+.063*Math.cos(o),t+.063*Math.sin(o)]]}));var mi=Array.from({length:13},(i,t)=>137.51+10*t),xi=i=>[-74.57,-84.62].flatMap(t=>i.map(e=>[e,t])),gi=xi(mi.slice(0,4)),Me=xi(mi.slice(4)).map(([i,t],e)=>[i,t,5.91+.72*Math.cos(2.83*e),1.68+.166*Math.cos(1.592*e),e%3?1:0,e*1.796,.88]);var bi=[[-551.6,-16,6.85,2.05,0,.48,.91],[-543.2,-19.8,7.55,2.23,2,2.15,.99],[-538.5,-21.6,5.33,1.79,1,4.24,.88],[-532.3,-25.2,8.65,2.26,0,5.93,.91],[-526.2,-26.1,9.72,2.66,2,3.19,.93],[-522,-24.8,4.34,1.52,3,4.82,.95],[-516.8,-25.5,8.51,2.47,0,2.09,.93],[-510.2,-25.4,7.21,2.05,2,.83,.89],[-505.4,-24.5,5.56,1.82,1,4.67,.91],[-502,-22.4,3.77,1.19,0,2.35,.92]],ol=[[-531.8,-20.2,19,7.1,-.32,1.12],[-510.3,-21.7,13,6.2,.1,.82],[-545,-12,10.2,5.5,-.43,.55]].map(([i,t,e,n,o,s])=>[i,t,Math.cos(o)/e,Math.sin(o)/e,-Math.sin(o)/n,Math.cos(o)/n,s]);var nr=new Map([[879,[337.3514,76.3628,6.303,1.891,1,3.9014,.953]],[812,[301.6515,65.3803,9.47,2.501,0,.3086,.996]],[1462,[311.8314,63.5594,5.689,1.762,1,1.063,1.052]],[978,[327.8621,-113.7063,8.299,2.509,1,3.448,.957]],[1124,[334.5032,-126.1263,9.258,1.565,2,1.7459,1.023]],[290,[319.9373,-84.9095,7.388,1.522,2,5.1028,.969]],[1504,[348.8034,-64.563,5.422,1.858,1,4.745,1.103]]]),Mi=(i,t)=>nr.get(t)??i;var Ai=[[64.27,-203.0066,3.45,.79,1,.0344,.76],[70.04,-203.1354,3.96,.86,0,3.189,.73],[75.46,-203.272,3.69,.83,1,3.176,.8],[81.57,-203.4025,4.04,.93,0,3.176,.76],[87.2,-203.5764,3.73,.91,1,.0644,.76],[92.36,-203.6942,4.28,.96,0,3.163,.76],[103.52,-203.9586,3.97,.97,1,.0644,.8],[108.17,-204.0988,4.22,1.03,0,3.176,.8],[112.71,-204.2352,3.84,1.06,1,.0644,.76]];var ir=new Map([[156,[408.6019,-152.5805,5.02,1.42,1,.5026,1.078]],[1032,[459.2891,-155.0189,2.51,.57,3,.4211,.87]],[1078,[437.1371,-142.4204,5.24,1.45,0,4.8606,.922]],[1097,[404.002,-175.1594,2.61,.59,3,2.4375,1.041]],[1148,[427.6265,-145.7607,5.4,1.56,1,4.007,1.018]],[1151,[418.5182,-148.9787,5.19,1.43,0,.3524,.964]]]),yi=(i,t)=>ir.get(t)??i,vi=[[406.3529,-175.4991,2.48,.574,3,.33,.934],[407.8993,-173.5246,2.61,.529,3,2.741,.934],[410.3262,-174.0178,2.37,.58,3,5.152,.934],[411.8961,-172.1092,2.53,.542,3,1.283,.934],[414.3182,-172.6784,2.48,.555,3,3.694,.934],[415.2289,-170.8564,2.61,.574,3,6.105,.934],[435.9011,-163.4168,2.37,.529,3,2.236,.934],[438.3111,-164.0115,2.53,.58,3,4.647,.934],[439.8144,-162.0949,2.48,.542,3,.778,.934],[442.2406,-162.7051,2.61,.555,3,3.189,.934],[443.6935,-160.6471,2.37,.574,3,5.6,.934],[446.1889,-161.2432,2.53,.529,3,1.731,.934],[447.6338,-159.2518,2.48,.58,3,4.142,.934],[450.0747,-159.8143,2.61,.542,3,.273,.934],[451.5653,-157.8915,2.37,.555,3,2.684,.934],[453.8946,-158.2602,2.53,.574,3,5.095,.934],[455.4706,-156.4875,2.48,.529,3,1.226,.934],[457.8261,-156.8999,2.61,.58,3,3.637,.934]];var Qe=(i,t,e)=>{let n=Math.cos(e),o=Math.sin(e);return(s,r)=>[i+n*s-o*r,t+o*s+n*r]},Jt=Qe(0,0,0),It=Qe(-116.5,207.1,2.063),Dt=Qe(-126.27,267.75,.424),ht=Qe(344.69,147.34,.312),or=new Map([[1257,[-125.346,231.427,...It(25.4,5.12)]],[202,[174.87,21.89,174.7,14.45]],[207,[160.11,28.81,160.88,33.21]],[311,[164.87,18.96,165.78,32.84]],[321,[170.59,30.2,170.6,32.85]],[627,[180.17,15.83,180.17,14.54]],[760,[178.066,27.69,175.1,32.92]],[843,[373.832,174.553,...ht(35.8,21.62)]],[888,[399.904,185.537,...ht(64.3,22.39)]],[947,[397.995,178.788,...ht(60.2,8.55)]],[959,[383.103,175.395,...ht(45.1,21.4)]],[668,[...ht(80.96,19.43),...ht(79,23.58)]]]);function wi(i,t){let e=or.get(t);return e&&Math.hypot(e[0]-i[0],e[1]-i[1])<.018?[e[2],e[3],...i.slice(2)]:i}var Ae=(i,t,e,n,o)=>[[t,e],[n,e],[n,o],[t,o]].map(s=>i(...s)),sr=[{id:"L01",f:Jt,rows:[[165.73,20.42,-1,7,2.62],[159.55,26.42,1,10,2.55]],pads:[Ae(Jt,159.35,15.25,185.22,31.57),[Jt(159.03,14.164),Jt(165.48,13.977),Jt(165.25,15.25),Jt(159.35,15.25)]],post:[169.58,14.53,0],route:[[162.4,11.8],[162.4,23.42],[184.1,23.42]]},{id:"G06",f:It,rows:[[7,-3,1,7,2.59],[36,-3,1,8,2.59],[7,-9,-1,7,2.59],[36,-9,-1,8,2.59]],pads:[Ae(It,6.55,-14.22,57.6,2.25),[It(29.28,2.25),It(35.18,2.25),It(35.18,11.579),It(29.28,12.208)],[It(57.6,-3),It(57.6,-9),Dt(-11,1.32),Dt(-16.95,7.05)],[Dt(-16.95,7.05),Dt(-11,1.32),Dt(.6,1.32),Dt(.6,7.05)]],post:[36.41,7.11,0],route:[[31.6,13.6],[31.6,-6],[8,-6],[56,-6]]},{id:"G06-S",f:Dt,rows:[[6.68,7.05,1,10,2.55]],pads:[Ae(Dt,.6,1.32,33.5,7.05),Ae(Dt,6.45,7.05,33.5,12.2)],route:[[1,4.1],[32.8,4.1]]},{id:"A08",f:ht,rows:[[26.41,15.11,-1,15,2.56]],pads:[Ae(ht,26.13,9.96,65.07,15.11),[ht(26.13,15.11),ht(65.07,15.11),ht(83.699,15.11),ht(83.325,20.81),ht(26.13,20.81)]],post:[78.36,13.6,Math.PI/2],route:[[85.5,17.8],[28,17.8]]}],ll=sr.map(({f:i,pads:t,rows:e})=>{let n=t.flat(),o=n.map(u=>u[0]),s=n.map(u=>u[1]),[r,c]=i(0,0),[l,a]=i(1,0);return{minX:Math.min(...o),maxX:Math.max(...o),minZ:Math.min(...s),maxZ:Math.max(...s),x:r,z:c,c:l-r,d:a-c,rows:e,pads:t}});var Ye=166.55,_i=118,Si=176,ye=-2.48,rr=.574,Ei=7,dl=ye-rr*Ei,Ci=-20.85,pl=Ei*.096;var Di=[[[_i,-78],[Ye,-78],[Ye,ye],[_i,ye]],[[Ye,Ci],[Si,Ci],[Si,ye],[Ye,ye]]],ar=[[124.98,131.3,-58.91,-51.33],[131.3,144.02,-61.71,-51.33],...[-36,-22.6,-9.78].map(i=>[124.77,130.94,i-2.99,i+2.99])],qe=[],cr=[];for(let i of[-27,-35,-43])for(let t of[137,145,153])qe.push([t,i]);qe.push(...gi);for(let[i,t]of[...qe,...Me])ar.push([i-1.04,i+1.04,t-1.04,t+1.04]);for(let i of[-50.15,-48.35])for(let t=0;t<5;t++)cr.push([145.1+t*3.7,i]);var Kn=[[128.03,-55.92,9.6,3.35,2,.9,.97],...[-36,-22.6,-9.78].map((i,t)=>[127.9,i,8.8+.6*t,2.86,2,t*1.7,1]),...qe.map(([i,t],e)=>[i,t,6.9+.91*Math.sin(7*e),1.64+.17*Math.cos(1.6*e),e%3?2:1,e*.76,.84])],ml=[...Kn,...Me];var $n=[[243,-1.25,253.3,-.1],[238.2,2.33,252.3,5.44],[232.94,16.55,247.2,19.43],[231.65,21.6,245.53,24.6],[229.22,26.6,242.66,30.31],[227.2,33.4,240.1,37],[225.45,39.6,238.68,43.18],[224.02,46.72,237.31,51.29],[220.4,52.7,235.6,58.95],[218.57,58.27,232.74,64.92],[215.81,64.74,227.05,68.53],[211,70.4,223.4,72.4],[203.6,74.28,222.64,76.28],[198.36,76.91,222.8,78.69],[196.1,80.45,222.86,80.45]],mt=$n.map(i=>i.slice(0,2)),xt=$n.map(i=>i.slice(2)),Ii=(i,t)=>[...mt.slice(i,t+1),...xt.slice(i,t+1).reverse()],Ze=[[218.65,80.45],[222.86,80.45],[222.75,87],[222.52,92],[222.15,95.225],[218.65,95.225]],lr=[mt[1],xt[1],xt[2],mt[2]],Al=[{y:.77,outline:[...Ii(0,5),[250,-.25]]},{y:.225,outline:Ii(5,8)},{y:-.596,outline:[...mt.slice(8),Ze[0],...Ze.slice(3).reverse(),Ze[2],...xt.slice(8).reverse()]}],ve=$n.slice(1).flatMap((i,t)=>t===1?[]:[[mt[t],xt[t],xt[t+1],mt[t+1]]]),Ri=[(mt[1][0]+xt[1][0])*.5,(mt[1][1]+xt[1][1])*.5];ve.splice(0,1,[mt[0],[250,-.25],Ri,mt[1]],[[250,-.25],xt[0],xt[1],Ri]);ve.push(Ze);var yl=[[mt[1],xt[1]],[mt[2],xt[2]],[[195.74,80.66],[218.46,80.66]],[[218.46,80.66],[218.46,95.44]],[[218.46,95.44],[222.58,95.44]]];function Pi(i){return i.map(([t,e],n)=>{let[o,s]=i[(n+1)%i.length],r=Math.hypot(o-t,s-e),c=(e-s)/r,l=(o-t)/r;return(a,u)=>c*(a-t)+l*(u-e)})}var fr=ve.map(i=>{let t=i.map(n=>n[0]),e=i.map(n=>n[1]);return{x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...e),z1:Math.max(...e),edges:Pi(i)}}),ur=Pi(lr);function Bi(i,t){return ur.every(e=>e(i,t)>=-1e-6)}function t0(i,t,e=0){if(i<196-e||i>254+e||t<-1.26-e||t>95.23+e)return!1;for(let n of fr)if(!(i<n.x0-e||i>n.x1+e||t<n.z0-e||t>n.z1+e)&&n.edges.every(o=>o(i,t)>=-e))return!0;return!1}function Ti(i){let t=[],e=[[222,25],[218,30],[213,34],[207,42],[205,48],[201,54],[197.6,60],[200,63],[224,32],[219,38],[215,42],[211,47],[209,53],[206,60],[202.7,66],[199,71],[221,44],[218,48],[215,53],[211.2,58.1],[207.6,63],[205,71],[213,63.4],[217,56.6],[225,25],[220,20],[215,25],[210,26],[209,32],[203,39],[201,45],[203.3,49.9],[241.2,43.2],[228.9,71.8],[225.6,81.4],[226.12,90],[234.4,63.6],[237.1,60.3]];for(let[n,[o,s]]of e.entries()){if(t0(o,s,1.25)||[...i,...t].some(([c,l])=>(o-c)**2+(s-l)**2<10.3))continue;let r=Math.sin(o*16.8+s*2.1);t.push([o,s,n<32?10.9+r*2.3:6.72+r,2.08+r*.27,n<32?2:1,n*2.4,.91+.12*r])}return t}var e0={extent:[-751.2315046496356,-550.640252523132,766.5384953503644,553.1897474768681],trees:[[102.4,265,7.47,1.663,1,5.5289,1.022],[102.4,274,7.465,1.835,1,6.0752,1.007],[102.4,283,7.009,1.918,0,5.9319,1.086],[102.4,292,7.65,1.71,1,5.9158,.947],[102.4,301,8.698,1.844,1,.0504,1.05],[102.4,318,6.858,1.82,1,2.2068,.984],[102.4,327,7.238,2.084,1,2.1419,1.021],[102.4,336,7.959,1.623,1,5.1677,.972],[102.4,345,8.909,1.897,1,4.0702,1],[109.3,265,7.768,1.702,0,6.1115,.92],[109.3,274,7.627,1.934,1,2.0663,.887],[109.3,283,7.376,1.986,1,1.7472,1.053],[109.3,292,7.284,1.69,1,5.4056,.87],[109.3,301,8.119,2.093,1,5.9424,.906],[109.3,318,8.135,2.128,1,2.7413,1.012],[109.3,327,6.727,1.821,1,5.9144,1.025],[109.3,336,8.165,1.8,0,.4198,.87],[109.3,345,9.115,1.619,1,2.5471,.911],[130.5,265,8.891,2.126,1,4.3458,.944],[130.5,274,8.138,2.063,1,3.3545,1.016],[130.5,283,8.574,1.706,1,4.1898,1.101],[130.5,292,8.472,1.939,1,5.4988,1.122],[130.5,301,7.429,1.884,1,4.1728,1.045],[130.5,318,6.834,1.611,0,2.8942,.996],[130.5,327,6.817,1.668,1,4.7681,.998],[130.5,336,8.474,1.73,1,1.2731,1],[130.5,345,6.956,1.662,1,2.1704,1.078],[137.4,265,8.083,2.025,1,1.5728,.984],[137.4,274,6.48,1.643,1,2.16,1.111],[137.4,283,7.299,1.598,1,3.0049,.992],[137.4,292,8.607,1.9,0,5.4668,1.067],[137.4,301,8.438,1.991,1,1.968,1.012],[137.4,318,8.758,2.009,1,5.4979,1.073],[137.4,327,8.945,1.62,1,5.0096,.949],[137.4,336,9.098,2.101,1,5.8274,1.135],[137.4,345,8.798,2.042,1,2.2584,1.095],[109.3,220.75,6.498,1.485,1,2.0855,1.014],[96.14,213.52,5.456,1.652,1,3.2831,1.064],[135.9,216.14,6.679,1.785,3,4.6189,1.016],[143.5,210.73,5.912,1.826,1,1.4931,1.018],[171.8,160,12.5,3.6,2,.0906,1.135],[166,157,4.6,1.7,0,3.6635,1.109],[200,180,7.3,2.6,0,2.96,1.022],[201,176.4,5.4,1.6,0,1.6941,1.047],[196.6,182.4,4.3,1.8,2,4.6144,.988],[61.433,189.74,7.96,2.23,0,3.4994,.899],[71.457,188.114,8.4,3.07,0,4.0044,1.036],[80.257,187.05,4.89,1.86,0,3.6814,1.097],[152.654,202.883,7.01,3.08,2,4.6253,.982],[206.165,175.233,8.43,1.95,0,5.0964,1.081],[192.045,100.891,6.21,2.08,0,2.0598,1.059],[182.469,105.214,5.09,2.42,0,.3873,.947],[174.364,110.914,4.29,2.47,2,4.0719,1.009],[162.998,115.513,6.8,2.29,0,2.7413,.971],[91.439,124.494,8.63,2.5,2,3.2755,1.026],[81.627,129.306,6.37,2.72,2,5.8995,1.045],[69.081,136.542,6.95,2.93,0,1.1476,.965],[179.322,164.004,4.07,2.14,0,1.9658,.911],[169.378,165.286,7.69,2.69,0,5.6458,1.082],[-60.587,113.899,5.32,2.87,2,2.2161,.926],[-60.412,126.721,6.24,2.32,0,5.2363,.981],[-59.553,137.158,6.05,2.09,0,.6162,.957],[-8.163,184.204,6.33,2.29,0,3.5666,.89],[3.18,187.127,8.98,2.89,2,3.0274,.941],[12.761,188.441,8.46,2.97,0,4.6993,1.103],[-23.05,103.917,7.01,2.33,0,1.3775,1.017],[-33.341,103.292,6.28,1.9,0,1.7523,.87],[-42.69,101.682,5.37,2.05,2,1.8101,.885],[-51.565,96.773,8.26,2.28,0,3.4065,.927],[-59.897,100.825,7.23,2.3,0,5.9084,.992],[240.39,-369.83,7.336,2.038,2,1.767,1.095],[322.38,-372.51,7.165,2.059,1,.2914,1.122],[344.8,-372.49,4.35,1.82,0,4.9989,1.131],[196.78,-363.17,7.39,2.06,0,2.2506,.961],[211.87,-363.18,6.3,2.22,0,2.7197,.914],[356.22,-362.55,7.244,1.634,2,2.7104,.971],[131.05,-352.92,5.75,1.88,1,2.9147,1.124],[148.17,-352.88,6.982,1.926,2,3.258,.904],[168.34,-356.76,6.73,1.95,0,4.144,.936],[184.88,-353.02,5.16,2.17,0,5.2004,1.1],[223.31,-354.24,8.004,1.918,1,4.4738,.871],[237.6,-352.97,6.014,2.425,1,2.8933,1.134],[367.1,-352.26,9.498,1.729,2,3.4867,.972],[384.43,-353.98,6.497,2.444,1,4.8883,1.006],[115.73,-343.54,4.96,2.71,0,3.3002,.933],[157.75,-343.07,6.796,2.472,1,.2346,1.067],[285.235,-345.566,7.29,2.77,0,1.1207,.918],[348.34,-344.68,8.636,2.35,1,1.2969,.974],[52.26,-336.35,8.109,2.055,2,4.8415,1.003],[72.52,-335.37,5.29,1.852,1,5.9818,1.09],[86.95,-335.29,5.566,2.472,1,2.507,.893],[131.46,-337.82,6.94,2.52,0,1.4968,.94],[174.96,-336.32,4.48,2.72,0,3.1694,1.034],[363.91,-334.51,7.762,1.946,1,4.6496,1.114],[381.64,-336.18,7.41,2.04,3,5.3944,.925],[97.36,-327.85,4.31,2.26,0,4.2608,1.076],[140.34,-328.04,5.46,2.05,0,2.2094,.936],[161.48,-328.46,6.2,1.79,0,1.1879,.894],[185.92,-328.14,7.67,1.927,1,3.3748,.89],[393.59,-329.74,6.54,1.76,0,4.9009,.918],[427.73,-329.01,5.865,2.19,1,2.5758,.872],[43.41,-319.99,4.24,1.85,0,4.3628,1.016],[193.18,-317.43,6.69,2.32,0,4.7036,1.041],[373.43,-320.25,5.21,2.18,0,5.0142,1.044],[438.64,-321.16,8.383,1.701,1,.0848,1.126],[453.07,-321.04,6.3,1.84,0,3.5465,.997],[206.49,-308.86,5.796,2.171,1,5.5979,1.03],[363.53,-307.86,5.497,2.087,1,6.272,.939],[445.63,-310.26,5.96,2.77,0,3.1749,1.123],[460.93,-310.33,5.531,2.557,1,5.5004,1.051],[42.27,-299.56,6.75,2.002,1,1.6856,1.059],[197.04,-300.1,6.15,2.65,0,4.3359,1.086],[221.27,-302.09,6.095,2.425,1,2.553,1.026],[453.05,-298.95,6.39,2.18,0,.2086,.902],[473.58,-301.83,7.821,2.116,2,4.1903,1.034],[113.29,-292.46,7.383,2.275,1,5.677,1.114],[131.44,-291.66,5.567,2.227,2,.2601,.888],[465.36,-291.99,7.095,2.359,1,5.7512,1.073],[483.04,-290.75,8.685,1.574,2,5.7591,1.031],[516.51,-289.77,6.566,1.889,1,4.6752,.925],[40.93,-280.73,6.13,2.77,0,1.3633,1.072],[54.68,-283.95,6.19,2.01,0,3.5859,.885],[358.16,-281.64,7.63,2.31,0,1.8415,1.055],[496.58,-281.89,8.199,2.51,1,.5108,1.138],[282.54,-273.81,7.01,1.84,0,.5592,1.133],[321.81,-275.36,6.11,2.71,0,3.5744,.989],[465.26,-275.01,9.982,2.004,2,4.315,.986],[479.66,-274.55,6.23,1.98,0,1.332,1.012],[509.11,-273.76,5.02,2.15,0,1.5372,.888],[44.22,-266.26,5.61,2.01,0,1.3651,.98],[438.52,-266.13,8.567,1.591,2,.7722,.896],[452.23,-265.37,5.48,2.78,0,.841,.953],[492.22,-267.36,5.843,1.858,2,.3055,1.11],[523.88,-264.61,7.48,2.62,0,2.9882,.95],[41.46,-254.07,6.612,2.115,1,5.1509,.995],[62.35,-256.87,7.061,2.134,1,4.1874,.979],[276.79,-253.91,6.52,1.79,0,6.1053,.985],[464.48,-255.28,4.51,2.66,0,3.812,1.1],[481.26,-254.04,6.65,2.49,0,.1679,.963],[499.61,-254.81,5.9,1.76,0,5.5309,1.022],[454.57,-245.83,4.39,2.46,0,2.2595,.908],[515.32,-247.04,7.55,2.28,3,.6587,.958],[36.78,-236.45,6.773,2.087,1,3.6747,1.088],[48.215,-235.162,6.38,2.02,0,5.5005,1.059],[294.74,-240.35,6.9,2.06,0,3.9894,.912],[466.757,-233.261,5.42,2.23,3,2.7385,1.001],[505.49,-238.37,9.275,2.21,2,5.9761,.951],[45.66,-223.03,7.417,2.106,1,.3877,.937],[499.33,-219.6,7.187,2.19,1,4.9022,1.098],[291.11,-212.48,7.939,2.107,2,4.7207,1.113],[35.38,-204.28,4.876,2.294,1,2.0093,.966],[477.87,-190.28,7.31,2.45,0,4.8462,1.075],[36.61,-185.46,8.921,2.116,2,2.0697,1.073],[476.11,-185.77,4.887,2.068,1,2.9397,1.048],[59.38,-157.43,6.052,1.746,2,4.5454,1.002],[80.24,-160.23,4.28,2.16,0,.7712,.952],[408.66,-157.77,10.048,1.78,2,.5026,1.078],[-338.98,-148.61,6.45,2.59,0,3.1259,.876],[300.71,-148.84,5.79,2.64,0,1.872,.879],[340.05,-148.71,6.981,2.435,1,.0219,.894],[464.86,-155.82,5.646,2.331,1,5.7133,.951],[330.97,-140.08,6.53,2.53,0,2.7248,.872],[304.33,-129.64,5.278,2.359,1,1.3988,1.105],[470.21,-133.57,6.406,2.262,2,5.6503,.91],[-261.05,-120.78,7.65,2.71,0,3.4058,.956],[330.07,-120.24,6.95,2.71,3,4.9051,1.109],[-244.67,-114.04,6.301,1.6,2,5.3143,.943],[300.57,-112.9,5.968,2.378,1,.3964,.924],[-206.78,-94.92,8.502,1.909,2,4.5284,1.098],[-190.29,-88.34,7.31,2.374,2,.707,.968],[-249.81,-77.11,7.49,2.7,0,2.308,.968],[535.94,-70.2,5.08,2.32,0,4.6172,.926],[-454.38,-49.27,5.152,1.692,1,5.9441,1.014],[-196.1,-49.55,4.48,2.67,0,1.0729,.955],[-19.68,-49.05,5.48,2.77,0,2.7416,1.073],[527.78,-50.01,4.98,1.9,3,4.3859,.932],[-181.08,-44.01,5.54,1.76,0,2.3724,.939],[-45.76,-42.97,6.831,2.604,1,4.2301,.89],[312.09,-43.16,6.812,1.789,2,5.4501,.941],[-205.97,-34.94,7.21,2.41,0,2.6815,.871],[-171.34,-34.17,5.98,1.673,1,2.1043,.891],[-481.479,-23.93,7.072,2.124,1,.0707,1.073],[-191.12,-25.07,9.615,2.202,2,4.9292,.907],[-47.62,-23.78,4.79,2.58,0,6.0634,1],[276.13,-22.39,7.48,2.66,0,4.6837,1.091],[311.41,-23.31,6.79,2.31,0,2.6868,.927],[-180.6,-15.81,6.95,2.57,0,1.9523,1.03],[-163.54,-15.01,5.83,2.49,3,5.2403,.955],[-106.32,-13.37,7.302,2.059,1,2.141,.952],[-63.32,-16.78,5.4,1.98,0,3.2665,.927],[514.24,-17.27,5.76,2.55,0,2.4398,.987],[-136.01,-7.04,4.65,2.11,0,1.5687,.954],[257.63,-6.76,6.84,2.42,0,1.0781,.984],[273.51,-8.88,7.682,2.557,1,4.5576,1.041],[300.25,-10.41,8.786,2.294,1,.3461,.892],[318.84,3.25,7.087,1.918,2,5.2844,.932],[508.85,.13,5.37,1.76,0,.1379,.883],[302.68,10.81,6.981,2.35,1,.6663,.914],[-36.85,18.54,7.68,2.69,0,3.6774,.928],[34.49,21.9,5.739,1.72,1,.8057,.976],[60.59,18.89,4.43,1.88,3,2.3795,1.009],[80.82,20.34,6.164,2.557,1,1.134,1.106],[174.87,21.89,7.297,1.582,2,4.5714,1.072],[195.56,20,5.612,2.604,1,4.4363,.964],[214.59,18.48,5.65,2.68,0,2.6389,1.127],[-27.22,30.16,6.8,1.99,0,5.0155,1.02],[67.99,29.06,5.52,1.79,0,1.3603,.934],[160.11,28.81,5.15,2.09,0,2.194,1.119],[185.82,28.88,7.74,2.55,0,5.2088,1.102],[230.16,31.39,4.59,2.39,3,5.4141,1.08],[500.33,30.05,7.09,1.99,0,5.8876,1.001],[-116.96,37.45,6.04,2.42,0,4.4468,.967],[-37.78,49.15,7.781,1.901,2,5.6322,.878],[223.48,47.97,4.887,1.72,1,1.6884,1.135],[-117.81,53.6,7.5,1.95,0,.2908,1.075],[231.18,58.1,6.15,2.42,3,1.5445,1.123],[416.58,55,8.176,2.566,1,1.0856,.938],[-45.94,65.81,5.4,2.74,0,5.0067,1.075],[-10.19,66.23,5.51,2.62,0,1.5447,1.11],[214.73,63.07,4.52,2.2,3,5.0765,.965],[-124,72.82,4.54,2.01,0,3.1295,.906],[214.39,75.36,7.647,2.51,1,.3412,1.053],[482.92,72.81,6.96,2.54,0,4.4205,1.107],[-36.5,84.94,5.88,1.8,0,5.4669,1.048],[-364.92,93.08,8.816,2.262,2,3.2614,.966],[-114.89,91.28,5.692,1.72,1,3.901,.944],[-79.91,91.95,5.739,2.594,1,4.9651,1.035],[-56.92,89.51,5.89,1.79,0,6.1423,1.114],[465.02,118.03,4.35,2.53,0,.7989,.945],[-90.12,126.2,7.072,2.463,1,5.8437,1.067],[-79.88,127.45,7.1,2.52,0,3.8335,1.114],[-322.21,136.02,4.4,2.26,0,5.3333,1.112],[-81,135.93,6.072,2.576,1,4.2043,.88],[282.82,134.17,4.21,2.01,0,4.0937,1.123],[-160.39,154.84,8.96,2.331,2,2.8516,1.087],[-331.76,171.96,5.87,2.64,0,4.8299,.946],[-314.27,180.03,6.05,2.06,0,1.6866,1.124],[433.82,201.07,7.77,2.52,0,1.7089,1.02],[-279.9,205.52,7.417,2.397,1,1.8059,1.139],[-269.83,214.81,4.6,2.38,0,1.9486,.876],[-27.09,217.94,8.36,1.748,1,5.5274,1.124],[239.68,214.96,5.531,2.171,1,5.6814,1.005],[256.15,214.72,4.44,2.48,0,2.2582,.988],[428.01,218.82,5.92,2.76,0,3.3409,1.017],[409.96,269.42,7.831,2.322,1,3.0889,.994],[401.86,280.49,6.91,2.5,0,4.9407,1.083],[49.93,304.116,7.19,2.16,0,2.2351,1.106],[391.77,304.62,5.2,2.31,3,3.7636,.944],[384.69,321.9,7.406,2.162,1,.8782,.971],[375.4,331.94,5.39,1.79,0,1.0217,.923],[345.04,357.19,7.774,2.547,1,2.6283,1.035],[338.73,369.94,10.087,2.064,2,4.5284,.966],[363.73,369.22,9.393,2.21,2,4.1571,1.097],[353.57,377.63,8.027,1.993,1,1.2495,1.082],[283.13,387.73,8.038,1.711,1,.4907,1.038],[310.77,385.98,6.58,2.03,0,1.9284,.985],[329.39,385.87,8.315,1.899,1,1.4632,1.037],[363.83,388.31,6.013,2.15,2,4.8435,.972],[345.12,393.62,6.7,2.67,0,6.1454,.891],[275.17,401.35,6.106,2.303,1,1.7458,1.127],[292.38,404.58,5.612,1.833,1,1.6901,1.13],[311.22,405.95,6.268,2.425,1,1.9868,1.119],[328.28,402.91,7.73,2.4,3,4.4359,1.112],[356.11,401.45,4.95,1.86,3,3.4949,1.096],[335.87,412.9,6.48,2.4,0,5.7343,.922],[-25.82,356.69,4.703,1.382,1,5.9464,.907],[77.46,380.04,4.542,1.382,1,3.1614,.917],[255.38,409.1,5.68,1.62,0,3.6543,1.003],[267.37,385.99,5.19,1.81,0,3.6941,.977],[264.82,405.67,6.336,1.814,1,1.1607,.874],[300.46,-253.82,7.637,1.901,2,1.4363,.875],[384.33,-255.63,7.1,2.45,0,.096,1.025],[552.39,-241.6,6.78,2.75,0,2.2585,.883],[293.17,-232.95,6.864,1.969,2,4.3791,1.03],[312.13,-190.51,7.939,1.763,2,3.3225,1.106],[228.23,-179,6.21,2.57,0,2.7516,1.061],[314.39,-187.5,6.164,1.673,1,3.536,1.136],[300.13,-167,5.071,2.275,1,5.6617,1.066],[47.64,-153.19,5.738,1.909,2,.4069,1.008],[334.67,-144.79,5.27,1.89,0,3.6268,1.105],[33.96,-143.75,7.04,2.58,0,1.8677,1.139],[315.14,-150.62,7.4,2.35,0,3.4324,.909],[7.54,-122.49,5.33,2.79,0,4.8897,.996],[310.64,-133.65,6.54,1.96,0,.3055,1.137],[-362.38,-138.16,4.38,2.79,0,2.4506,.987],[-343.28,-136.86,7.36,2.09,0,4.9736,1.116],[-6.15,-109.35,7.926,2.021,2,.2301,1.052],[308.12,-117.85,5.81,1.77,0,3.7985,.933],[325.06,-102.12,6.095,2.049,1,6.2523,1.091],[303.94,-97.9,6.02,2.27,0,3.121,1.114],[321.32,-83.47,7.388,1.522,2,5.1028,.969],[535.27,-89.06,6.891,2.227,2,6.2372,.934],[511.26,-81.71,7.705,1.955,1,.6796,.961],[-190.81,-50.97,5.79,1.94,0,6.0794,.967],[295.71,-59.88,4.92,2.5,0,4.7893,1.047],[316.45,-59.16,7.73,2.39,0,1.7449,1.017],[-132.51,-49.84,7.51,2.416,1,.5094,1.036],[-156.95,-34.65,5.48,2.08,0,2.2062,1.083],[-112.43,-42.32,5.68,2.13,0,4.7254,.894],[-71.19,-31.74,5.72,2.1,0,.9113,.97],[519.35,-29.78,4.43,1.8,0,1.7157,.967],[283.25,-23.46,8.073,1.974,1,4.7905,1.065],[-150.24,-8.48,7.78,2.72,0,1.6859,.892],[294.51,-5.64,6.73,2.68,3,1.953,.98],[220.73,-4.2,4.85,2.46,0,3.9147,1.042],[243.42,-.36,4.51,1.81,0,5.0781,.951],[5.81,16.63,8.257,1.748,1,3.695,.986],[24.01,18.19,6.43,2.23,3,.2301,1.015],[48.35,17.75,6.072,1.805,1,4.2691,1.031],[70.43,18.46,6.45,2.36,0,3.5139,1.043],[148.93,20.56,6.84,2.07,3,1.0899,.978],[164.87,18.96,6.13,2.75,0,2.793,1.129],[186.76,18.39,6.065,1.711,2,5.168,.899],[230.69,21.73,6.93,2.63,3,.2964,.998],[264.67,4.86,5.842,2.068,1,3.5337,.918],[288.22,11.01,6.91,2.54,0,.813,1.01],[502.38,14.21,5.725,2.116,2,2.2071,1.008],[250.65,24.68,5.635,2.557,1,5.7264,.873],[384.04,24.14,6.118,1.772,2,6.0134,1.055],[44.07,26.92,7.05,2.54,0,.3039,1.054],[153.31,30.15,5.739,2.594,1,1.8329,1.024],[170.59,30.2,7.694,1.871,1,.1176,.945],[492.2,42.67,6.17,2.219,2,1.8126,.995],[487.83,58.1,5.45,1.86,0,5.1313,.961],[47.5,73.69,9.78,2.39,0,4.3648,1.018],[479.44,80.08,5,2.3,3,.2049,1.017],[-308.23,98.27,7.56,2.03,0,.0352,1.07],[-302.92,92.89,8.912,2.557,1,.3528,1.086],[475.46,92.73,6.26,2.62,0,5.1035,.909],[-451.59,97.57,5.014,2.632,1,1.473,.917],[-312.91,101.39,6.394,2.218,1,6.126,.899],[447.87,102.21,6.095,1.654,1,5.5739,1.09],[461.2,126.98,5.394,1.73,1,.4972,1.13],[-306.47,145.53,7.611,1.746,2,3.3962,1.102],[454.48,146.69,7.1,2.09,0,2.4498,.877],[-141.29,167.71,6.95,2.66,3,4.1742,.998],[448.93,162.9,5.96,2.08,0,5.1057,1.034],[210.54,170.89,6.589,2.15,2,2.0167,.992],[441.28,182.72,6.014,1.899,1,2.5773,.915],[320.749,188.11,5.82,2.79,0,4.3278,.878],[-194.32,224.22,6.658,1.927,1,6.0688,1.102],[299.58,236.81,6.957,1.908,1,3.2425,1.023],[419.75,237.07,5.54,2.27,0,1.5928,1.024],[412.02,254.3,6.44,2.275,1,1.3367,1.079],[379.14,268.46,6.566,2.416,1,4.7067,.998],[156.09,285.83,7.18,2.45,0,1.287,.899],[372.97,286.54,5.497,2.359,1,5.8124,1.069],[362.2,311.68,5.73,2.14,0,2.6853,1.133],[158.42,331.12,6.29,2.623,1,4.3049,.92],[330.937,363.731,8.211,2.03,1,4.3162,1.042],[-160.59,278.92,8.774,1.927,1,4.5356,.965],[-152.42,285.32,6.12,1.77,0,1.2407,.88],[-143.68,292.16,5.76,1.83,0,.9105,1.038],[-134.12,298.68,6.14,1.89,0,.6776,.908],[-125.61,303.99,7.24,1.62,0,.4379,1.03],[-116.41,309.74,9.196,1.746,2,3.9534,.944],[-107,315.05,8.594,1.806,2,6.0564,1.096],[-96.22,320.79,6.77,1.67,0,5.1355,.923],[-86.97,325.71,5.91,1.56,0,3.8732,.941],[-76.5,330.46,9.773,1.462,2,5.4627,1.104],[-66.49,334.88,6.9,1.99,0,2.0399,.889],[78.6,347.12,7.912,1.654,1,2.6698,.959],[1.41,337.01,8.671,1.955,1,4.8704,.961],[-8.17,335.21,7.694,1.871,1,1.4586,.915],[-19.62,333.07,8.567,1.889,1,2.3199,.925],[-30,329.4,8.521,1.833,1,5.3058,1.022],[-39.9,325.6,7.78,1.59,0,4.3925,.961],[-50.52,321.36,7.728,1.542,1,5.968,.957],[-60.18,316.81,7.785,1.871,1,6.047,1.039],[-70.64,311.87,7.54,2,0,2.2834,1.076],[-80.92,306.8,7.981,1.56,1,2.3766,1.106],[-89.61,302.29,7.729,1.746,2,2.7954,1.051],[-102.176,297.853,6.66,1.85,0,2.9144,.895],[-109.26,291.61,5.96,1.5,0,2.5414,1.006],[-119.43,285.43,5.48,2.08,0,2.6147,.994],[-127.76,280.37,5.38,1.79,0,1.635,.93],[-137.13,273.82,8.176,1.805,1,3.3171,.988],[308.217,372.991,7.25,1.63,0,2.5911,.913],[317.338,369.977,6.95,1.64,0,1.9476,.901],[352.87,324.81,7.624,2.012,1,3.9994,.938],[354.95,315.42,5.97,1.52,0,6.2014,1.094],[344.88,309.47,7.89,2.05,0,1.1314,1.132],[287.05,353.22,5.9,2.06,0,1.344,.908],[276.04,355.22,9.445,1.462,2,6.1474,1.046],[264.43,355.46,7.808,1.316,2,6.0172,1.091],[254.28,355.07,7.452,1.419,1,3.2547,1.131],[242.74,354.49,7.49,1.82,0,1.9436,.881],[232.75,353.4,7.4,1.89,0,.199,1.095],[221.8,352.2,7.81,1.68,0,2.1534,1.028],[209.89,350.89,5.52,1.89,0,5.3298,1.1],[199.72,349.59,6.18,1.69,0,2.9242,1.121],[156.08,344.57,5.75,1.56,0,5.2208,1.131],[-77.6,-30.1,6.39,1.91,0,.3787,1.131],[-70.31,-38.72,10.139,1.625,2,2.1048,1.083],[-62.95,-47.87,9.052,1.419,2,1.8625,1.117],[-56.55,-55.99,6.106,1.974,1,3.1094,1.138],[-48.96,-65.3,7.939,1.737,2,2.4408,1.01],[-42.88,-72.54,6.03,1.88,0,1.0622,1.024],[-34.99,-81.7,7.48,1.62,0,2.3188,.927],[-27.58,-90.09,8.291,1.974,1,2.9149,1.073],[-18.719,-99.811,9.301,1.686,2,.6624,.903],[-12.59,-106.11,6.313,1.57,1,5.7034,.981],[11.79,-128.63,5.51,1.51,0,1.4689,.905],[20.33,-135.66,7.314,1.645,1,2.6533,1.102],[65.99,-165.86,7.567,1.654,1,3.4297,.902],[75.63,-170.16,7.141,1.842,1,1.4598,1.069],[86.41,-173.8,8.809,1.626,1,4.8218,1.005],[129.46,-180.76,8.625,1.504,1,2.8541,.975],[220.032,-178.057,6.934,1.466,1,3.8988,1.092],[240.942,-177.427,7.78,1.78,0,3.7213,.968],[272.16,-176.89,8.487,1.532,1,3.8747,1.001],[281.7,-174.35,6.463,1.739,1,.6485,.913],[293.46,-170.95,7.682,1.523,1,2.1227,.877],[314.65,-164.28,6.957,1.936,1,2.4643,1.13],[334.29,-157.72,5.36,1.91,0,4.7669,.927],[345.46,-153.84,10.022,1.729,2,1.7962,1.101],[356.29,-150,7.62,1.91,0,3.2752,.871],[365.55,-146.61,7.165,1.579,1,3.4107,1.014],[376.12,-142.72,7.17,1.76,0,1.4837,.973],[387.1,-138.59,6.87,1.87,0,.9981,.992],[396.58,-135,6.624,1.711,1,5.2577,.971],[407.32,-130.83,6.77,1.54,0,4.8241,1.074],[418.06,-126.59,7.406,1.795,1,4.5087,1.097],[427.1,-122.98,5.42,1.54,0,1.8699,.875],[437.39,-118.71,8.28,1.805,1,.7824,1.112],[448.07,-114.27,7.57,2,0,.9392,1.121],[477.83,-101.85,6.992,1.946,1,2.5712,1.021],[489.24,-97.08,7.14,1.73,0,2.3559,.903],[498.33,-93.26,7.33,1.86,0,5.6505,1.132],[509.33,-88.65,7.13,1.523,1,4.0715,1.097],[525.81,-100.25,8.694,1.965,1,3.7524,1.006],[519.792,-100.397,7.49,2.03,0,4.3667,1.004],[512.571,-103.257,7.4,2.08,0,4.6965,.988],[529.909,-104.443,7.58,1.64,0,.7943,.998],[484.92,-118.1,7.991,1.557,2,4.7421,.907],[474.65,-122.52,8.648,1.88,1,4.3008,.912],[474.87,-127.39,7.244,1.772,2,4.8671,1.138],[449.07,-133.32,7.18,1.5,0,2.6545,.901],[444.74,-135.15,6.969,1.777,1,2.8484,1.013],[435.31,-139.06,7.23,1.69,0,3.3501,.891],[423.9,-143.69,10.31,1.78,2,2.7802,1.023],[414.27,-147.55,9.681,1.557,2,1.2264,.986],[404.13,-151.56,6.37,1.99,0,4.5528,1.081],[394.47,-155.33,5.33,2.03,0,4.6523,1.03],[322.01,-181.82,7.15,1.97,0,1.4036,.981],[300.227,-188.524,7.912,1.871,1,1.9732,.872],[289.92,-191.79,8.13,1.908,1,.7246,1.109],[278.85,-194.75,7.16,2,0,2.7684,1.089],[103.13,-195.86,7.165,1.466,1,5.7212,.954],[93.04,-194.08,6.01,1.53,0,4.2483,1.036],[81.55,-191.46,8.268,1.645,1,5.8572,1.089],[71.63,-188.45,7.35,1.84,0,.4209,.87],[61.67,-184.51,8.073,1.88,1,.6641,.878],[51.69,-179.62,10.074,1.496,2,1.2434,.944],[41.88,-173.89,8.97,1.974,1,3.0565,.975],[33.69,-168.36,7.992,1.805,1,2.6565,1.058],[24.87,-161.99,7.61,1.71,0,4.1985,1.001],[15.58,-154.84,7.65,1.75,0,5.9804,1.093],[6.44,-147.4,7.89,1.69,0,3.9203,.944],[-1.66,-140.49,7.72,1.87,0,4.3402,1.011],[-9.27,-133.69,6.578,1.983,1,4.8989,1.006],[-17.86,-125.61,7.42,1.66,0,.2376,1.01],[-25.22,-118.34,8.13,1.476,1,1.9456,.986],[-33.45,-109.75,5.96,2.03,0,.54,1.078],[-40.85,-101.65,7.81,2.13,0,4.8748,1.107],[-47.76,-93.92,6.94,1.99,0,3.6631,1.137],[-55.29,-85.38,7.09,1.93,0,2.9207,1.011],[-62.72,-76.79,10.323,1.479,2,3.3224,.981],[-69.88,-68.34,6.97,1.77,0,2.3155,.956],[-76.71,-60.14,6.647,1.476,1,4.8393,1.129],[-83.28,-52.44,6.97,1.64,0,4.0522,1.031],[-90.53,-44.49,9.367,1.35,2,.3697,.949],[-99,-37.4,8.797,1.842,1,.6512,.949],[-120.45,-42.75,7,2.02,0,2.1773,1.1],[-141.07,-50.89,5.83,1.66,0,3.1261,1.046],[-151.59,-55.21,7.53,1.71,0,5.6533,1.021],[-161.42,-59.31,7.35,1.88,0,.4462,1.097],[-172.04,-63.85,6.474,1.466,1,5.2097,1.09],[-182.37,-68.47,6.428,1.579,1,2.3159,1.046],[-191.19,-72.53,9.864,1.488,2,1.2412,.977],[-202.24,-77.91,8.383,1.495,1,1.4327,1.075],[-210.68,-82.15,6.62,1.56,0,5.2792,1.131],[-221.84,-87.89,8.895,1.591,2,2.3019,.899],[-230.14,-92.38,8.418,1.598,1,5.7291,.879],[-240.87,-98.13,6.67,1.73,0,.1891,.973],[-250.22,-103,7.728,1.419,1,1.4973,.988],[-260,-107.92,6.382,1.889,1,2.8742,1.139],[-270.19,-112.86,6.53,1.94,0,4.8221,1.098],[-280.13,-117.41,7.51,1.692,1,.0157,1.009],[-290.15,-121.6,7.808,1.673,1,5.1584,.935],[-300.64,-125.5,8.291,1.918,1,6.2164,1.008],[-311.12,-128.9,9.943,1.393,2,2.8752,1.1],[-320.73,-131.55,6.233,1.457,1,4.2915,1.036],[-332.18,-134.04,7.302,1.965,1,1.296,.876],[-353.39,-136.21,6.198,1.532,1,5.9057,.938],[-425.22,-111.81,8.973,1.849,2,4.8492,1.101],[-414.7,-95.06,5.71,2.08,0,2.1048,1.072],[-378.76,-115.21,7.785,1.485,1,2.0024,1.031],[-368.96,-117.02,8.594,1.333,2,.6284,1.117],[-335.39,-116.33,6.11,1.68,0,.3045,1.129],[-325.29,-114.14,5.86,2.14,0,1.3994,1.063],[-314.07,-110.97,6.187,1.513,1,2.6004,1.124],[-303.26,-107.3,8.28,1.495,1,4.7767,.912],[-293.08,-103.33,7.958,1.701,1,4.0252,.897],[-272.87,-94.2,8.556,1.739,1,3.4358,1.016],[-254.68,-85.03,8.633,1.436,2,4.6952,.987],[-244.33,-79.59,6.71,1.61,0,4.6024,1.013],[-235.29,-74.7,7.01,1.79,0,2.9975,.945],[-225.49,-69.51,8.832,1.438,1,2.3429,1.113],[-205.55,-59.36,8.211,1.683,1,2.4388,1.039],[-164.74,-40.43,5.93,1.62,0,2.458,.938],[-144.91,-31.72,5.74,1.8,0,5.4272,1.119],[-135.75,-27.75,7.58,1.91,0,5.7189,.974],[-125.34,-23.29,7.578,1.974,1,4.1046,1.099],[-446.06,-62.91,8.476,2.012,1,5.6677,1.117],[-447.66,-52.86,9.55,1.815,2,.5446,.965],[-448.68,-42.24,7.544,1.711,1,2.2598,1.087],[-449.22,-30.28,6.716,1.513,1,1.2974,.894],[-449.433,-17.465,6.187,1.965,1,5.735,1.047],[-449.19,-9.37,6.716,1.598,1,1.779,1.068],[-453.162,15.433,7.022,1.496,2,1.0654,1.052],[-451.585,25.058,7.41,1.85,0,4.4526,.905],[-447.34,35.6,5.42,1.87,0,.2325,1.098],[-446.1,46.45,5.46,2.14,0,5.4221,.963],[-444.09,57.43,9.073,1.918,1,3.2879,1.007],[-441.12,67.66,5.75,2.12,0,5.3175,.881],[-436.43,77.5,7.107,1.88,1,5.4035,1.014],[-334.38,157.96,8.268,2.002,1,3.8836,1.003],[-325.63,163.92,7.072,1.513,1,2.4651,1.124],[-316.05,170.37,8.554,1.84,2,6.2385,.882],[-306.43,176.8,7.475,1.57,1,5.6113,.937],[-298.03,182.33,9.288,1.462,2,2.2111,1.041],[-287.91,188.97,6.118,1.448,1,2.3785,.905],[-278.66,194.97,6.911,1.466,1,5.842,1.054],[-270.51,200.23,7.73,2.1,0,.8014,.902],[-261.05,206.26,6.96,1.75,0,1.5962,.955],[-251.16,212.58,7.72,2.03,0,1.6232,1.063],[-241.94,218.45,7.965,1.832,2,4.3845,.975],[-233.02,224.13,7.3,1.65,0,2.4598,1.037],[-223.67,230.07,7.42,1.72,0,3.7095,.999],[-214.25,236.05,8.844,1.495,1,3.3177,.897],[-204.65,242.13,9.027,1.636,1,4.0269,.992],[-196.38,247.36,5.91,2.02,0,1.3538,1.052],[-186.45,253.82,7.09,1.96,0,5.6795,.938],[-178.18,259.48,6.41,1.61,0,4.3527,1.012],[-144.98,267.98,7.038,1.72,1,1.1444,.931],[-150.93,258.82,7.53,1.94,0,2.7672,.966],[-167.09,244.45,7.187,1.617,1,1.2072,1.088],[-176.82,237.95,8.36,1.513,1,.6141,.91],[-185.65,232.41,7.762,1.946,1,1.6153,1.053],[-204.44,220.96,7.394,1.814,1,2.8903,.92],[-213.49,215.36,8.533,1.626,1,5.21,.954],[-223.8,208.9,8.855,1.711,1,6.2378,1.121],[-231.75,203.88,6.19,1.84,0,2.172,.959],[-315.26,149.69,6.141,1.983,1,4.3482,1.122],[-333.76,137.46,7.4,2.02,0,1.6946,1.079],[-342.87,131.49,7.958,2.002,1,2.0894,.929],[-370.38,113.78,8.935,1.495,1,2.8852,1.021],[-379.73,107.91,7.33,2.13,0,5.5016,.989],[-388.81,101.95,8.648,1.852,1,.496,.903],[-397.98,95.43,6.02,1.84,0,5.5304,.881],[-406.24,88.76,7.912,1.448,1,5.5765,.948],[-414.04,80.51,7.86,1.96,0,4.459,.927],[-420.52,71.1,7.751,1.532,1,.7384,.929],[-425.36,61.14,8.337,1.607,1,2.0645,.943],[-428.07,50.88,7.8,1.93,0,.3885,1.019],[-429.8,39.81,8.816,1.496,2,4.5237,.927],[-430.75,28.83,9.668,1.625,2,.8977,.936],[-431.33,18.54,6.819,1.777,1,.3207,1.09],[-431.82,6.68,7.452,2.012,1,1.0505,.883],[-432.11,-3.97,5.97,2.06,0,3.2484,1.085],[-432.27,-14.45,5.97,1.73,0,2.6516,1.05],[-432.28,-26.75,7.808,1.806,2,5.107,.94],[-431.94,-36.5,7.66,1.73,0,2.5448,.958],[-431.09,-47.62,8.429,1.786,1,3.8144,1.136],[-429.57,-58.41,7.02,1.91,0,1.9894,1.066],[-426.98,-69.45,6.313,1.495,1,3.093,1.074],[-423.69,-80.39,7.958,1.936,1,1.7037,.966],[-147.26,247.2,6.36,1.54,0,4.2226,1.102],[-142.83,236.85,7.739,2.002,1,.0232,.9],[-138.83,227.06,7.86,1.367,2,.1249,.911],[-134.85,216.96,8.303,1.711,1,1.0245,.993],[-130.41,205.4,8.934,1.522,2,1.3376,.906],[-127.14,196.61,6.59,2.13,0,4.9097,1.116],[-123.11,185.46,8.878,1.767,1,3.9028,1.104],[-115.97,165.15,7.371,1.993,1,2.2953,1.001],[-112.5,154.93,8.614,1.598,1,2.4015,.994],[-93.03,92.35,7.038,1.889,1,3.9151,1.022],[-90.12,81.77,5.92,2.03,0,.1558,1.039],[-87.25,71.32,6.48,1.76,0,1.9191,1.133],[-84.51,61.41,9.445,1.634,2,1.2396,1.08],[-81.24,49.61,6.04,2.13,0,4.4503,1.027],[-78.41,39.4,8.636,1.908,1,2.725,.927],[-75.7,28.7,9.013,1.324,2,5.4708,1.071],[-73.64,18.02,6.773,1.513,1,3.0494,1.04],[-77.41,-13.24,10.244,1.471,2,.108,1.043],[-83.26,-23.78,6.94,2.07,0,4.2242,1.097],[-96.63,-3.49,5.57,2.02,0,3.1692,.907],[-92.32,7.05,5.58,1.69,0,.8632,.892],[-92.15,17.63,7.889,1.457,1,2.3651,1.082],[-93.87,27.96,7.5,1.79,0,2.0737,1.125],[-96.8,39.44,6.198,1.617,1,3.9275,1.04],[-99.43,49.22,7.55,1.82,0,1.9398,1.047],[-102.25,59.65,6.68,1.8,0,.1196,1.025],[-105.19,70.48,7.29,2.06,0,.5581,1.093],[-108.44,82.37,9.314,1.703,2,2.4799,.983],[-114.1,102.37,6.152,1.579,1,1.5879,.916],[-134.82,166.04,8.464,1.739,1,5.0168,1.123],[-138.54,176.59,5.81,2.1,0,5.9565,1.051],[-142.32,187.04,6.59,1.833,1,1.1483,.885],[-146.03,196.94,7.65,1.93,0,3.9465,1.036],[-150.12,207.54,7.751,1.889,1,2.0276,1.092],[-153.99,217.22,5.37,1.85,0,1.5683,.958],[-158.07,227,7.965,1.445,2,3.4802,1.118],[-162.89,237.7,7.17,2.06,0,2.1316,1.043],[-169.95,270.31,5.3,1.83,0,4.3653,.996],[-72.77,9.39,9.851,1.419,2,.9607,.881],[-61.02,7.38,7.3,2.02,0,1.0157,1.022],[-50.04,7.63,8.901,1.607,1,5.9379,1.108],[-39.78,8.73,8.889,1.429,1,3.05,1.024],[-29.03,10.35,5.64,1.61,0,4.7898,.878],[-16.85,12.08,6.359,1.871,1,1.9125,.883],[-6.03,13.4,7.682,1.429,1,2.0614,1.094],[15.38,15.14,5.53,1.58,0,3.4978,1.015],[92.21,17.23,7.291,1.589,1,4.1866,1.035],[102.92,17.24,8.004,1.57,1,5.8797,1.027],[158.39,16.28,7.624,1.457,1,1.9067,1.123],[180.17,15.83,7.04,2.09,0,4.1305,1.005],[202.47,16.01,7.32,1.77,0,3.3161,1.125],[224.1,17.47,6.47,1.62,0,2.509,.875],[256.99,24.68,6.56,1.51,0,.645,1.002],[391.53,72.06,7.166,1.686,2,3.2213,.976],[401.91,75.44,9.668,1.746,2,5.8973,1.105],[412.71,79.02,8.319,1.514,2,3.7855,1.006],[422.51,82.33,6.681,1.767,1,1.62,.967],[433.72,85.67,5.38,2.04,0,.5187,.888],[443.36,87.85,8.395,1.607,1,2.3067,1.104],[455.47,71.04,7.257,1.333,2,5.676,1.025],[444.92,70.01,6.819,1.617,1,5.4119,.949],[435.22,67.6,6.79,1.88,0,3.435,.911],[423.65,63.86,8.935,1.683,1,5.2149,.891],[413.41,60.37,6.58,1.51,0,.3965,.926],[403.16,56.95,7.04,1.69,0,2.6251,.961],[393.34,53.74,7.14,1.92,0,.1392,1.091],[329.76,31.44,7.53,1.77,0,3.0157,.959],[319.99,27.81,8.119,1.983,1,3.6241,.962],[310.32,24.23,6.693,1.899,1,5.8639,.997],[298.82,20,6.59,1.57,0,3.8963,.916],[257.99,4.89,5.88,2.14,0,2.5697,.912],[214.56,-2.41,8.257,1.842,1,1.1379,1.131],[203.98,-2.95,5.57,1.56,0,.9222,.992],[71.62,-2.03,8.13,1.476,1,1.12,.923],[28.01,-3.16,6.095,1.899,1,5.3053,.93],[16.95,-3.8,6.18,1.92,0,6.0843,.893],[6.25,-4.59,7.624,1.598,1,2.7687,.926],[-4.42,-5.53,6.198,1.636,1,4.9265,1.028],[-15.59,-6.9,7.67,2.01,0,5.3299,.894],[-26.87,-8.54,5.54,1.81,0,1.1434,1.103],[-38.14,-10.21,8.682,1.73,1,3.2817,.953],[-48.11,-11.33,8.947,1.677,2,6.1126,.974],[-70.11,-11.29,8.291,1.504,1,.0639,1.001],[443.156,121.352,7.049,1.824,1,3.4434,.932],[439.24,129.09,8.004,1.6,2,2.2626,.89],[435.96,137.94,6.221,1.448,1,1.0577,.945],[432.07,148.42,8.135,1.316,2,1.1855,.932],[428.04,159.07,7.866,1.626,1,6.1984,.889],[423.85,170.02,6.93,1.5,0,3.9574,.909],[419.867,182.275,8.567,1.636,1,.3691,1.125],[415.78,190.68,6.18,1.57,0,2.3923,1.081],[407.76,210.66,7.38,1.76,0,1.7218,.902],[403.54,221.01,5.6,1.97,0,5.8915,.949],[399.44,230.81,8.498,1.457,1,4.6267,.998],[394.98,241.37,8.165,1.504,1,1.5655,1.112],[390.89,250.91,8.777,1.333,2,3.2537,1.07],[386.22,261.77,10.113,1.6,2,2.3046,1.04],[377.41,282.1,6.59,1.69,0,.8211,1.012],[368.69,301.62,6.49,2.08,0,1.4838,1.018],[338.75,359.333,7.17,1.92,0,3.3394,1.018],[356.81,346.1,7.23,1.71,0,3.6922,1],[364.94,339.1,6.89,1.83,0,5.501,1.023],[378.19,321.25,6.4,2.06,0,1.3662,.939],[382.96,312.64,7.187,1.758,1,3.0257,.975],[392.6,292.05,6.38,1.8,0,1.7012,1.067],[400.98,272.95,6,1.71,0,.9549,.909],[405.88,261.62,7.406,1.419,1,.3691,.891],[414.48,241.52,7.63,1.75,0,5.8325,1.085],[422.62,222.04,8.74,1.513,1,5.5869,.939],[426.8,211.89,7.578,1.504,1,2.6912,.903],[435.06,191.47,7.09,1.63,0,.2307,1.086],[443.13,171.11,8.774,1.73,1,1.6649,1.111],[454.97,140.19,7.89,1.7,0,5.2243,.976],[466.6,108.45,8.176,1.654,1,4.1406,.997],[470.39,97.85,8.521,1.711,1,4.2472,1.062],[488.22,48.06,7.59,1.814,1,1.113,.983],[503.38,5.73,7.677,1.806,2,.8155,1.053],[514.23,-24.67,6.73,1.74,0,1.9122,.925],[521.8,-46.08,8.004,1.824,1,6.1493,.985],[525.23,-56.21,7.394,2.002,1,5.7411,1.128],[528.38,-66.15,6.704,1.842,1,1.9982,1.065],[531.32,-76.57,8.935,1.786,1,5.0458,1.014],[490.97,-13.3,9.288,1.643,2,5.054,1.032],[487.37,-3.43,8.556,1.617,1,2.5134,.877],[483.66,6.7,6.11,2.06,0,6.1878,1.021],[479.59,17.75,5.31,1.7,0,3.5202,.894],[476.27,26.71,6.256,1.654,1,3.5599,1.029],[472,38.19,8.153,1.748,1,2.0341,.973],[468.53,47.64,8.004,1.786,1,3.5511,.888],[464.55,58.46,7.58,1.83,0,3.7878,1.106],[298.5,-13.96,6.15,1.5,0,4.2484,.896],[303.11,-24.11,6.79,1.56,0,5.8342,.966],[307.02,-33.33,7.11,1.71,0,3.5654,1.014],[318.43,-76.02,7.958,1.485,1,.1655,1.029],[323.34,-108.62,8.843,1.832,2,.714,1.099],[326.96,-130.81,5.56,2.07,0,1.3482,1.044],[314.02,-143,9.05,1.833,1,6.1696,.962],[272.1,2.64,8.085,2.021,1,3.0153,1.125],[257.11,31.63,8.188,1.376,2,3.6132,.876],[242.48,63.02,6.957,1.429,1,5.3293,.922],[238.57,71.75,9.027,1.842,1,4.3282,.943],[204.72,187.27,7.785,1.861,1,.6607,.937],[165.52,222.35,8.79,1.686,2,1.1019,1.052],[-63.141,142.048,7.785,2.571,0,1.1606,.878],[80.069,133.46,7.12,2.242,0,4.1744,.997],[195.409,199.579,9.909,4.099,0,5.6225,1.128],[158.604,105.634,10.455,1.852,2,1.1307,.889],[-71.366,144.199,6.373,1.982,1,5.1163,.961],[-67.703,105.759,7.367,3.171,0,3.2693,.883],[-24.155,94.168,8.144,2.715,0,1.5723,1.036],[-3.097,186.279,8.805,1.424,2,5.6129,.88],[-63.5,134.744,8.782,2.239,1,5.0871,1.026],[17.075,188.26,11.928,1.766,2,4.5558,.969],[69.377,120.111,10.17,2.78,2,3.2618,.996],[61.039,204.216,11.639,1.64,2,.8593,1.003],[-40.198,92.25,6.746,2.371,0,.2316,1.041],[-55.314,99.745,10.664,1.855,2,6.1917,.892],[69.699,204.272,9.055,3.725,0,2.0409,1.078],[218.644,175.55,6.933,1.746,1,3.5432,1.015],[226.489,112.684,9.01,3.147,0,6.1422,.915],[207.749,69.806,9.568,4.282,0,3.1889,1.09],[192.07,91.755,10.257,1.46,2,1.7281,1.114],[101.246,122.631,9.99,2.39,2,2.2476,1.066],[-70.298,140.089,7.259,2.155,1,1.4882,1.041],[76.332,184.043,6.364,1.865,1,5.3497,1.037],[233.282,122.876,7.112,3.112,0,4.2883,1.138],[48.874,121.826,10.33,2.39,2,5.0166,1.092],[66.474,192.956,9.737,4.037,0,5.0744,.947],[167.816,115.981,6.04,1.454,1,.3094,1.11],[-45.408,86.981,9.966,1.817,2,4.5667,1.072],[213.605,162.47,11.349,2.251,2,3.8912,.952],[167.561,169.032,11.641,2.117,2,.1765,.879],[230.884,133.29,10.166,3.41,0,4.9541,.932],[40.939,124.236,8.94,2.39,2,.1321,.978],[201.376,197.383,6.162,1.902,1,2.3074,.919],[-30.25,87.338,10.767,1.63,2,5.4664,.967],[170.612,207.627,9.759,3.177,0,3.2139,.934],[74.268,135.822,6.54,1.672,1,6.0376,.889],[-48.93,101.232,8.808,3.564,0,3.2172,.989],[-18.205,93.017,10.463,1.778,2,3.7229,.944],[12.552,78.88,10.148,4.119,0,5.1498,.939],[46.926,83.107,8.827,3.442,0,.7252,.873],[178.066,27.69,6.086,2.723,3,3.1742,.924],[198.789,29.304,7.836,2.589,0,4.1264,1.052],[52.483,115.463,10.54,2.39,2,.0934,.889],[39.17,118.083,10.09,3.73,2,4.174,.899],[187.68,36.226,11.5,2.136,2,3.9209,1.139],[86.918,24.823,6.983,1.965,1,2.743,.997],[170.123,97.325,4.86,2.008,3,2.6867,.881],[144.509,15.815,8.194,3.377,0,5.7769,1.01],[16.658,63.505,5.811,2.089,3,4.4077,1.067],[76.251,66.092,8.55,1.206,2,1.6953,1.047],[78.725,78.25,7.159,2.672,0,3.059,.928],[110.633,23.035,9.095,3.651,0,4.115,.916],[83.378,87.977,6.756,2.208,0,2.3462,.94],[34.791,30.441,9.708,4.158,0,4.7507,1.081],[42.806,112.196,8.89,2.39,2,4.3088,.94],[39.505,73.434,9.33,1.312,2,5.7455,1.043],[15.483,48.461,8.549,3.723,0,5.2652,.885],[61.813,116.532,9.18,3.14,2,2.5946,1.063],[201.178,69.161,8.559,2.604,1,2.8268,1.038],[155.78,221.543,6.65,1.701,1,.0851,1.098],[87.59,325.31,10.155,3.831,0,2.4132,1.126],[172.666,227.469,8.076,2.276,1,2.1463,1.096],[40.026,271.469,6.959,2.201,1,.9074,1.112],[78.049,204.471,6.921,1.494,1,.8375,.991],[14.617,246.342,6.542,1.901,1,2.5165,.98],[19.282,269.157,6.625,1.991,1,2.12,.877],[156.314,240.967,8.839,2.547,1,5.5615,.908],[81.107,247.849,8.956,2.227,1,5.2005,.962],[87.492,342.434,6.178,1.454,1,.9718,1.081],[66.955,219.468,8.802,2.816,1,1.0424,.988],[161.274,207.252,6.161,1.744,1,2.8232,.907],[81.831,229.998,7.548,2.424,1,3.3198,.963],[76.685,313.307,7.137,1.931,1,4.06,1.078],[195.712,228.182,9.869,3.684,0,1.1383,.881],[27.734,272.326,7.994,2.388,1,3.5214,1.06],[60.454,227.206,6.823,2.558,0,1.3044,1.003],[193.869,262.382,9.34,2.922,0,1.6451,1.023],[66.878,309.538,7.811,2.329,1,3.8103,1.138],[201.439,274.73,7.789,1.747,1,5.0751,.894],[74.622,248.891,5.329,1.881,3,3.2939,1.083],[57.149,270.274,5.581,2.232,3,3.9695,.879],[160.512,277.087,4.593,1.588,3,4.3445,1.123],[34.482,311.999,3.917,1.674,3,.911,1.076],[21.919,261.695,6.106,1.437,1,5.9662,.907],[156.211,294.155,5.066,2.116,3,2.2442,.883],[156.928,305.024,7.544,2.209,1,4.2177,.95],[181.191,225.07,7.465,2.374,0,3.3117,1.077],[214.468,260.301,7.323,1.776,1,2.4894,.89],[13.092,220.89,4.372,1.823,3,.6703,1.073],[70.118,299.561,7.384,2.325,1,4.5851,1.015],[187.849,269.139,7.217,1.73,1,5.183,1.025],[365.045,261.854,7.421,2.157,1,.8644,.871],[315.609,74.881,9.47,2.501,0,.3086,.996],[387.844,244.02,9.798,4.396,0,2.436,.872],[268.056,173.939,8.115,2.551,0,.3967,1.124],[225.187,86.088,7.761,1.878,1,.2278,.916],[376.349,165.733,9.532,3.008,0,2.8638,1.053],[462.239,67.175,4.387,1.949,3,2.4845,1.033],[337.894,80.03,3.633,1.367,3,.2662,1.108],[381.097,117.168,6.267,1.628,1,.6411,1.006],[380.395,256.309,5.712,2.372,3,2.6956,.962],[271.819,64.064,7.446,1.833,1,4.5175,1.063],[245.109,278.729,6.752,1.44,1,3.2662,1.101],[225.412,61.186,7.354,2.729,0,5.4626,1.028],[229.716,199.102,10.548,1.539,2,.6079,1.116],[354.929,265.062,9.047,2.748,1,4.7554,1.043],[257.617,194.701,5.993,1.595,3,5.7079,1.106],[274.79,107.421,4.216,1.699,3,4.6263,.985],[428.716,98.112,4.251,1.496,3,5.3893,1.054],[229.046,274.443,7.711,2.299,1,.2875,.888],[260.766,200.21,6.266,1.753,1,1.6321,.889],[369.34,268.693,8.176,2.012,1,5.8018,.958],[343.904,164.524,4.037,1.458,3,3.9188,.991],[435.274,108.658,6.834,2.582,0,4.6763,.913],[236.91,65.144,13.398,2.542,2,4.7198,1.008],[305.388,89.549,7.024,1.587,1,2.079,1.085],[390.643,80.227,8.329,2.029,1,2.5897,1.011],[273.757,251.945,13.172,2.124,2,2.688,1.022],[270.395,56.039,7.015,2.013,1,5.8446,.981],[255.952,223.919,8.067,2.692,0,3.6061,1.088],[301.146,194.245,6.414,1.559,1,1.5676,1.064],[268.676,127.295,7.031,2.459,0,2.1521,.925],[430.308,127.238,10.012,2.301,0,2.5626,1.051],[373.832,174.553,11.883,2.308,2,2.2733,.908],[402.367,85.66,7.464,2.367,1,.1575,.997],[357.146,157.007,9.525,3.07,0,5.6987,.91],[307.105,64.738,7.67,2.393,1,5.3275,1.094],[259.824,124.972,9.723,3.166,0,4.8134,1.036],[247.913,165.256,6.862,2.862,0,.8634,.884],[314.662,241.394,12.746,2.313,2,3.5221,.925],[396.701,49.105,3.804,1.375,3,2.0326,1.127],[255.924,130.484,10.165,3.938,0,.2205,1.09],[234.941,51.09,6.667,1.874,1,4.3798,1.057],[260.094,236.271,4.549,1.705,3,3.1461,.963],[279.553,208.434,6.038,1.681,1,5.6046,1.088],[301.438,187.972,7.791,2.625,0,.7246,.933],[331.336,157.324,6.676,1.645,1,4.0147,1.05],[260.249,283.909,8.22,1.941,1,5.0758,1.095],[247.244,49.13,8.353,1.999,1,3.5288,.88],[329.513,202.607,7.293,2.067,1,2.1141,.963],[222.827,40.815,8.191,2.184,1,4.6235,1.072],[341.851,209.963,6.307,1.803,1,1.4648,1.076],[383.252,72.057,7.251,2.274,1,4.402,1.082],[263.275,59.006,8.916,2.456,1,.6146,1.103],[400.476,291.474,9.162,4.025,0,5.381,.973],[341.785,130.023,11.77,1.742,2,3.2834,1.081],[304.731,250.523,8.321,2.36,1,3.0266,1.127],[306.145,110.292,6.146,2.492,3,1.2269,.965],[225.608,104.227,8.613,1.942,1,.3131,1.06],[369.39,254.101,8.665,1.552,2,.8832,.939],[302.924,58.805,9.528,3.946,0,1.8764,1.118],[244.633,268.58,8.232,2.677,1,1.4377,1.092],[354.978,91.832,6.08,2.412,3,3.3227,.945],[232.075,191.366,12.859,2.126,2,5.453,1.121],[226.453,93.469,4.538,1.782,3,5.439,1.113],[263.477,103.345,6.954,2.727,0,5.9762,.883],[339.999,248.977,5.928,1.321,1,5.4873,.916],[434.712,58.345,4.837,1.884,3,3.4322,.948],[333.793,152.287,11.99,1.932,2,2.4335,1.076],[331.975,72.804,6.303,1.891,1,3.9014,.953],[248.638,202.192,8,1.821,1,4.5243,.939],[329.332,245.214,8.945,2.791,0,.0473,.878],[224.204,266.803,10.435,1.854,2,4.612,1.135],[295.404,277.619,9.461,2.472,0,3.6377,1.014],[361.718,92.812,9.484,2.365,0,.6604,.95],[330.061,270.476,7.349,1.968,1,3.0918,1.069],[266.994,152.291,8.944,2.82,0,6.2101,.917],[296.7,250.899,4.95,1.869,3,2.1336,.887],[399.904,185.537,3.844,1.666,3,1.7336,.939],[241.31,221.573,7.593,2.769,0,1.6988,1.071],[404.434,176.756,4.92,1.816,3,3.4854,1.124],[382.6,78.695,7.672,2.664,0,.3717,.982],[242.908,204.504,7.013,2.176,0,5.2808,.965],[250.893,264.585,6.301,2.047,1,.709,.955],[278.815,44.198,6.491,1.501,1,4.2395,.935],[245.396,38.875,10.233,1.478,2,.931,1.109],[231.286,90.569,6.308,1.82,1,1.4809,.927],[334.722,94.291,9.008,3.562,0,.2109,1.132],[245.513,171.43,12.99,2.524,2,3.6451,1.062],[293.256,59.928,8.748,2.735,1,4.6392,1.002],[232.907,264.929,6.019,1.576,1,1.0144,1.057],[236.582,251.751,8.175,2.663,0,5.0194,.97],[313.125,218.752,3.53,1.509,3,4.2603,.956],[360.215,272.272,8.833,2.674,1,1.2669,.936],[346.759,115.647,8.92,2.004,1,2.7229,.98],[408.787,42.927,7.743,1.838,1,.5397,.939],[322.075,76.655,4.392,1.929,3,6.0528,.93],[344.632,203.12,7.094,3.148,0,3.1784,.993],[349.106,268.776,8.182,2.329,1,6.1678,1.127],[234.938,270.368,10.001,1.897,2,5.8499,1.128],[336.817,85.702,9.134,3.746,0,3.5786,1.087],[420.797,48.75,9.897,3.271,0,4.6788,.875],[235.583,99.823,8.267,3.705,0,.1247,.953],[284.827,44.636,4.481,1.584,3,4.638,1.124],[423.997,229.198,6.816,2.89,0,2.162,1.083],[295.283,268.005,6.412,1.63,1,4.1833,1.027],[382.593,167.293,10.53,1.686,2,2.0314,1.074],[291.759,263.057,8.493,2.76,1,1.0332,1.002],[238.036,287.614,7.373,2.699,0,5.9275,1.054],[244.501,290.231,6.102,1.541,1,1.6274,.924],[300.46,109.008,8.617,2.996,0,2.8317,1.128],[262.484,178.327,8.584,2.337,1,2.2505,.914],[221.169,225.676,7.262,2.081,1,3.1887,1.032],[283.262,55.639,8.611,2.559,1,3.0243,.944],[411.624,246.381,7.756,1.873,1,1.12,1.14],[366.534,161.581,10.178,1.793,2,1.962,1.071],[323.09,204.319,6.549,1.431,1,6.1893,.887],[246.004,218.387,7.316,2.592,0,4.3226,1.012],[231.176,78.287,7.944,2.725,0,6.2301,.977],[269.364,279.031,9.571,4.219,0,6.119,.96],[287.983,81.455,7.376,1.743,1,2.4552,1.049],[330.619,252.735,9.078,2.574,1,6.2186,1.065],[348.101,263.07,7.756,2.31,1,5.6441,.932],[323.366,258.243,8.833,2.47,1,2.8354,1.117],[392.232,226.876,12.91,2.43,2,.0272,1.011],[274.051,200.692,11.41,1.975,2,3.1867,.975],[372.638,119.946,8.241,3.004,0,3.2261,.954],[257.325,233.01,5.537,2.317,3,2.9215,.951],[358.746,289.864,7.46,2.319,1,2.8531,1.122],[411.922,93.624,7.021,1.78,1,.5588,1.001],[221.116,283.392,8.084,2.932,0,2.5377,1.049],[257.748,271.178,11.682,1.681,2,.9366,1.035],[320.93,240.617,8.543,3.302,0,2.248,.888],[265.554,208.821,8.735,2.268,1,3.833,1.037],[282.214,108.969,6.725,2.816,0,4.3047,1.026],[456.122,132.68,6.791,1.572,1,5.3467,1.044],[226.709,254.325,5.138,2.135,3,.0359,.933],[397.995,178.788,7.12,1.552,1,4.3261,1.11],[351.862,250.873,4.843,1.88,3,.1037,.872],[277.881,172.492,8.155,1.469,2,3.6313,1.01],[308.931,244.163,7.97,2.196,1,2.3598,1.03],[275.942,245.271,7.186,1.848,1,6.2383,1.064],[348.744,289.913,5.964,1.266,1,4.1646,1.139],[284.97,231.946,13.153,2.021,2,.4759,.949],[288.424,159.349,6.64,1.396,1,.3324,1.055],[441.453,97.681,6.163,1.687,1,3.9928,1.028],[348.965,215.044,9.101,3.159,0,5.5994,.946],[428.821,133.092,8.615,2.892,0,5.1319,.917],[394.265,41.143,8.748,1.855,1,.3772,1.112],[383.103,175.395,11.954,2.183,2,4.5071,1.057],[283.94,270.606,8.683,1.294,2,5.4668,.927],[266.032,227.877,9.559,1.697,2,.4446,1.073],[328.562,94.205,8.835,2.349,0,4.7092,.983],[355.778,211.184,7.969,1.937,1,6.0845,1.079],[284.15,221.49,8.217,2.848,0,.4976,.91],[362.352,169.418,6.414,1.63,1,2.0079,.986],[255.941,110.891,9.219,1.814,2,1.9075,.879],[298.994,85.68,7.454,1.956,1,2.2295,1.019],[442.969,109.546,9.043,2.237,1,1.5207,.972],[294.251,208.145,3.527,1.334,3,1.7263,1.115],[241.917,242.943,7.372,2.736,0,4.7184,1.109],[46.153,-215.624,8.9,2.257,1,5.6657,1.015],[373.512,-357.67,7.514,3.156,0,2.6467,1.091],[298.327,-243.56,7.433,2.188,1,3.6025,1.037],[237.626,-136.11,10.139,2.469,0,1.2663,1.106],[374.114,-290.724,8.735,2.826,1,6.2454,1.061],[335.758,-351.553,6.744,2.195,1,.3695,1.121],[212.384,-349.605,8.025,2.128,1,2.0625,1.106],[330.384,-104.895,8.299,2.509,1,3.448,.957],[118.481,-297.016,8.2,1.755,1,1.681,1.109],[333.621,-282.319,8.973,2.982,0,1.5476,1.036],[498.21,-262.306,7.028,1.59,1,2.6121,.925],[150.582,-117.788,8.192,3.441,0,4.3093,.954],[219.434,-337.056,8.851,1.439,2,5.0388,.928],[486.068,-268.551,8.554,3.195,0,3.1815,1.128],[306.558,-309.314,9.558,3.006,0,4.7361,1.116],[333.365,-149.816,7.309,2.369,1,1.8179,1.089],[248.503,-157.113,8.63,3.795,0,3.3946,.931],[464.847,-214.431,7.585,2.143,1,6.2146,1.103],[422.942,-270.84,8.347,1.649,2,1.4448,.936],[98.249,-293.899,6.131,1.549,1,.6242,.944],[83.413,-259.907,6.79,2.676,0,5.0864,.95],[97.465,-229.675,9.59,3.662,0,.9274,.987],[250.273,-279.792,5.902,1.567,1,2.2711,1.063],[241.837,-172.212,8.604,2.365,1,3.32,.914],[420.893,-336.049,7.47,3.079,0,3.8018,1.017],[236.536,-309.328,7.278,2.011,1,.8651,1.136],[138.278,-353.643,8.72,2.35,1,.2404,1.01],[130.233,-296.786,7.375,2.076,1,.765,.871],[438.534,-326.691,8.634,1.851,1,.9288,.882],[133.323,-155.313,6.853,1.89,1,1.1444,.888],[179.156,-120.414,6.126,1.29,1,.4405,.92],[209.954,-233.646,7.154,2.232,0,1.3212,.972],[341.378,-349.625,8.211,2.172,1,.6995,.951],[445.2,-235.22,8.11,2.038,1,5.8818,.974],[300.27,-119.319,7.419,2.395,1,2.476,.946],[340.98,-287.195,9.445,4.061,0,1.4012,1.095],[206.914,-337.654,6.297,1.621,1,.1187,1.1],[260.272,-344.686,8.122,2.573,1,1.502,1.025],[474.11,-180.35,9.982,4.304,0,4.5749,1.125],[167.542,-337.218,8.036,2.291,1,3.0483,.991],[186.005,-278.887,7.669,1.734,1,3.5497,.914],[486.732,-122.476,9.057,1.693,1,6.1345,.97],[339.511,-318.618,6.204,2.01,1,3.708,.884],[159.364,-294.93,8.502,1.832,1,5.7794,1.076],[329.999,-274.724,9.44,2.989,0,3.1513,.968],[118.791,-230.219,7.421,1.585,1,3.8419,1.042],[64.586,-299.11,7.768,3.491,0,.9848,.922],[395.541,-161.898,6.57,2.146,1,.1045,1.101],[486.983,-169.138,11.772,1.791,2,4.5631,1.101],[433.397,-269.455,7.033,2.198,1,2.559,1.117],[192.05,-335.456,6.896,1.975,1,2.0905,1.067],[300.265,-302.011,8.121,2.368,1,2.3235,.936],[237.003,-361.327,6.213,1.377,1,2.1188,.946],[451.33,-140.06,8.629,2.019,1,4.6727,.895],[202.623,-176.477,9.813,3.362,0,4.1318,1.034],[138.309,-246.292,7.066,1.486,1,4.7159,.89],[183.101,-131.188,8.338,2.383,1,4.5502,1.046],[408.881,-224.186,8.425,2.65,0,4.7632,.959],[414.812,-281.531,6.724,1.489,1,1.9155,.985],[131.067,-310.573,7.318,2.309,1,.7892,.898],[44.114,-294.133,8.208,2.286,1,5.9049,.955],[461.27,-154.95,12.849,2.165,2,.4211,.87],[114.119,-270.701,8.409,1.771,1,1.6012,.943],[135.756,-256.219,10.119,1.888,0,5.2284,1.127],[306.803,-274.554,9.073,3.185,0,5.1888,.906],[210.002,-272.229,7.661,1.952,1,3.3264,1.068],[180.012,-320.581,8.669,2.833,1,4.4164,.933],[494.43,-212.08,6.942,2.021,1,1.193,.962],[405.202,-248.308,7.403,2.31,1,4.3129,.92],[431.809,-248.491,5.923,1.617,1,5.9825,1.008],[441.987,-288.162,10.107,4.03,0,6.028,.944],[205.775,-302.369,8.651,1.421,2,5.0259,.88],[65.06,-222.21,6.012,1.42,1,1.655,1.03],[395.279,-319.278,8.032,1.776,1,3.3826,.964],[480.684,-135.635,12.326,1.919,2,1.9769,1.103],[48.55,-193.894,6.537,2.131,1,6.0053,.878],[313.659,-269.452,8.412,2.279,1,.785,1.092],[82.406,-236.299,7.972,2.24,1,2.4888,.979],[75.272,-193.841,8.097,3.178,0,2.71,.894],[285.762,-279.395,6.519,1.429,1,6.1389,1.069],[75.566,-297.943,6.924,2.152,1,2.8089,.923],[140.176,-277.33,6.9,1.592,1,.9774,1.103],[194.124,-247.419,9.44,1.507,2,.4177,1.105],[87.035,-296.983,7.594,2.41,0,1.6466,.903],[350.674,-359.497,6.941,1.585,1,3.3905,.944],[185.912,-358.677,9.906,1.858,2,1.8837,.899],[189.072,-244.227,7.739,2.115,1,2.6193,1.043],[156.43,-219.692,7.601,2.089,1,4.2499,.973],[53.805,-146.518,6.771,1.673,1,6.1525,.887],[386.473,-330.33,7.191,2.28,1,1.5083,.891],[64.667,-287.03,8.935,2.78,1,.152,1.121],[455.824,-108.468,8.605,1.391,2,3.2428,.917],[476.947,-229.704,7.966,1.683,1,1.6356,1.116],[265.102,-167.348,10.617,2.119,2,2.2955,1.071],[435.29,-288.966,8.092,2.458,1,.6936,.89],[475.84,-144.373,8.546,3.81,0,3.9971,.925],[464.693,-286.579,9.023,2.671,1,3.0919,1.089],[74.04,-140.616,7.686,2.239,1,5.9869,1.026],[497.627,-302.175,8.881,3.641,0,4.3006,1],[349.607,-270.847,8.811,2.75,1,5.8562,.974],[455.316,-242.984,12.861,2.156,2,.9257,1.109],[351.472,-298.239,6.225,1.677,1,2.8772,1.024],[420.876,-312.417,7.021,1.878,1,.6505,.99],[386.593,-253.101,8.84,3.612,0,2.0904,1.107],[92.055,-262.658,9.68,4.212,0,1.2071,.954],[311.25,-314.384,7.323,1.933,1,6.1425,.899],[200.123,-309.27,8.739,2.292,1,4.6663,1.075],[441.5,-152.193,9.151,3.129,0,4.8606,.922],[457.845,-266.071,6.788,1.703,1,3.3991,.962],[173.001,-294.218,8.805,1.861,1,.5889,.932],[251.389,-303.93,7.696,2.15,1,4.0274,.946],[230.891,-337.126,8.577,2.485,1,1.9128,.879],[116.267,-306.85,8.568,2.124,0,.0039,1.101],[54.481,-115.005,7.775,1.787,1,4.1403,1.053],[277.127,-302.335,12.936,2.225,2,2.7316,1.041],[178.346,-293.091,7.754,2.701,0,2.126,1.059],[449.152,-281.276,9.395,3.793,0,5.3849,1.075],[227.275,-362.82,5.929,1.716,1,1.9853,1.079],[340.289,-293.555,10.681,1.827,2,4.3749,1.001],[176.522,-128.44,9.871,1.467,2,6.2066,.885],[281.885,-243.865,6.06,1.65,1,.424,1.112],[297.341,-281.694,5.954,1.341,1,.2125,.916],[56.395,-298.069,9.998,1.59,2,3.1995,1.109],[245.694,-276.891,7.887,2.122,1,1.5061,.944],[479.962,-267.108,8.669,2.79,1,2.7671,1.113],[182.999,-154.168,7.571,2.053,1,.1312,.983],[403.779,-170.636,8.11,1.785,1,2.4375,1.041],[281.482,-235.243,10.076,3.484,0,1.3915,.982],[212.068,-355.46,8.291,2.158,1,4.5704,.969],[72.448,-164.296,6.523,1.797,1,3.8785,1.043],[202.888,-130.026,8.819,1.629,2,1.3595,1.014],[483.088,-145.824,8.766,2.565,1,3.3592,.955],[455.862,-220.324,8.432,2.372,1,4.4201,.997],[154.964,-132.351,13.262,2.331,2,3.3176,1.049],[190.315,-229.263,8.614,2.197,1,3.5115,.911],[53.681,-158.598,11.29,2.141,2,2.2056,1.131],[492.084,-257.923,7.399,2.266,1,4.7856,.937],[367.028,-359.747,7.989,1.937,1,.5566,.981],[495.42,-294.305,9.579,3.114,0,2.6369,.881],[46.766,-206.049,8.549,2.452,1,2.764,.984],[151.128,-339.024,5.976,1.365,1,1.6843,1.088],[473.02,-187.96,8.626,2.749,1,4.6913,.875],[432.26,-303.054,7.934,2.339,1,5.0974,.963],[266.777,-324.835,7.85,2.207,1,.7088,1.111],[316.603,-304.773,9.04,2.76,1,.4879,1.14],[234.651,-124.547,6.354,1.896,1,4.2924,1.049],[449.146,-260.582,8.78,2.665,1,2.0015,.899],[410.861,-319.347,7.503,2.211,1,4.5929,1.098],[228.487,-302.473,8,2.501,0,5.444,.973],[92.765,-156.951,7.003,1.703,1,5.1834,1.042],[163.744,-118.13,8.971,1.563,2,2.3782,.871],[55.5,-189.631,6.576,1.974,1,3.0995,.907],[403.321,-280.526,7.599,3.206,0,2.5915,1.054],[338.766,-118.436,9.258,1.565,2,1.7459,1.023],[58.172,-332.931,7.092,1.796,1,2.4447,.965],[44.773,-236.284,7.947,2.74,0,3.0796,1.074],[497.694,-269.383,9.028,3.323,0,.4895,.898],[127.326,-121.386,11.088,2.193,2,2.5076,.986],[485.256,-307.032,7.619,2.423,1,3.5711,1.082],[104.548,-261.244,8.662,1.365,2,3.7352,.994],[136.045,-344.723,6.701,1.529,1,2.44,.931],[333.929,-312.632,7.356,2.632,0,5.051,1.023],[211.762,-210.424,6.04,1.59,1,1.6802,1.121],[200.553,-340.144,7.714,1.653,1,1.824,1.074],[401.603,-131.002,8.51,2.289,1,1.9605,.898],[93.522,-175.46,7.538,1.932,1,3.6602,1.107],[113.54,-297.948,6.959,2.231,0,1.7527,.934],[373.594,-332.983,7.673,2.067,1,3.4352,1.006],[483.086,-153.727,6.706,2.33,0,3.721,.971],[492.08,-285.345,7.813,2.255,1,5.0859,.903],[352.052,-321.224,6.337,1.64,1,5.8209,.915],[385.197,-291.814,6.134,1.778,1,1.3226,1.124],[223.107,-263.943,7.521,1.775,0,2.7597,.931],[258.97,-134.841,7.321,1.767,1,5.7992,.949],[134.686,-167.243,10.387,1.955,2,2.4145,.911],[484.092,-296.052,6.968,2.582,0,4.889,.934],[374.142,-338.07,11.66,1.623,2,1.7668,1.029],[430.696,-145.102,6.82,1.89,1,4.007,1.018],[61.825,-141.022,8.757,2.805,1,5.2746,1.014],[120.824,-343.061,8.855,3.466,0,5.3993,.961],[422.82,-160.037,8.783,2.975,0,.3524,.964],[490.177,-157.153,8.074,2.065,1,2.6203,1.031],[81.15,-112.63,7.971,2.524,0,4.4003,1.101],[143.04,-288.59,9.094,2.306,1,2.2497,.873],[95.735,-235.333,6.912,2.457,0,2.0094,1.012],[76.409,-230.152,8.403,3.379,0,4.5947,1.133],[311.589,-277.615,11.426,1.664,2,4.8288,.872],[48.149,-311.462,9.244,3.595,0,.0643,1.02],[292.429,-260.368,6.984,1.952,1,5.9155,1.108],[65.511,-191.956,6.616,1.79,1,3.8041,.876],[356.741,-303.938,12.29,2.362,2,4.5056,1.113],[192.606,-354.16,9.233,3.702,0,2.6518,.949],[190.37,-258.321,9.07,2.448,1,1.9323,1.056],[476.19,-259.154,8.44,1.88,1,2.8273,1.003],[445.667,-189.866,9.403,3.703,0,3.6395,1.057],[147.923,-280.085,12.076,2.184,2,5.2569,.946],[57.979,-324.688,8.054,2.262,1,.0116,1.104],[492.472,-171.241,8.604,3.393,0,.5207,.898],[345.19,-143.088,8.185,1.43,2,.552,1.021],[226.79,-277.124,6.957,1.977,1,1.5268,1.101],[296.651,-343.045,6.72,2.78,0,6.0566,.945],[73.159,-8.37,5.348,2.305,3,3.5687,1.065],[3.383,-13.456,6.703,1.481,1,.5285,.912],[59.953,-119.348,7.501,2.866,0,1.5123,.929],[140.408,-118.402,7.299,2.151,1,5.7829,1.026],[91.82,-117.18,8.336,2.95,0,1.0299,1.024],[30.884,-75.944,4.873,1.699,3,1.0813,.998],[13.599,-73.311,6.626,1.813,1,1.0476,.901],[95.31,-79.039,7.314,1.851,1,4.6419,.899],[249.954,-12.656,8.634,1.972,1,3.684,1.118],[267.51,-45.565,6.185,1.661,1,5.176,1.024],[5.059,-114.632,7.123,2.05,1,3.4788,1.117],[55.595,-49.883,6.777,1.538,1,6.1373,1.03],[222.063,-129.108,4.729,2.062,3,3.9393,.968],[267.128,-53.07,8.389,2.148,1,1.0661,.989],[129.411,-142.448,9.506,2.48,0,3.2998,1.099],[244.28,-123.087,4.391,1.967,3,5.0047,1.129],[47.236,-70.745,9.887,2.847,0,4.0584,1.051],[214.57,-153.582,8.981,1.973,0,.8844,.888],[-2.73,-84.02,6.843,1.994,1,2.2639,.883],[237.239,-7.419,5.047,1.842,3,1.1156,.976],[284.524,-46.569,9.43,3.036,0,3.3765,1.05],[231.323,-130.434,7.519,1.697,1,.0645,1.104],[257.287,-21.96,8.881,2.089,1,3.4357,.973],[159.3,-126.422,8.777,2.678,1,5.8592,.933],[33.398,-113.626,7.128,1.912,1,2.5264,1.026],[197.003,-151.563,6.766,2.125,0,3.735,1.06],[84.263,-148.709,4.23,1.66,3,1.8823,.928],[54.999,-5.35,7.994,2.185,1,5.9707,1.089],[266.047,-154.226,8.974,3.016,0,2.8934,.97],[32.851,-49.463,7.447,2.004,1,1.0527,.884],[-4.47,-36.148,6.05,2.387,3,1.5144,.875],[7.598,-106.437,6.986,2.378,0,1.7246,1.002],[23.163,-39.129,7.802,2.762,0,4.4229,1.015],[-2.955,-49.943,7.081,2.031,0,2.5485,1.126],[90.354,-41.924,4.059,1.813,3,5.1799,.999],[79.239,-121.41,6.395,1.664,1,.6045,1.101],[266.542,-35.136,9.451,3.307,0,4.2156,.901],[277.931,-30.957,3.725,1.413,3,5.789,.998],[267.332,-24.327,5.384,2.404,3,1.4779,.986],[40.79,-8.993,5.944,1.529,1,4.975,.926],[-6.541,-69.608,7.429,3.264,0,3.9886,1.044],[250.754,-99.343,7.763,2.831,0,4.2392,.944],[229.271,-6.183,8.527,2.39,1,5.3088,.885],[230.384,-120.1,8.175,2.496,1,3.7888,.993],[223.806,-10.58,3.831,1.689,3,2.2397,.965],[43.788,-115.891,7.303,2.958,0,.9554,1.06],[169.522,-130.487,8.078,2.115,1,4.2686,.887],[-14.357,-75.054,6.603,1.658,1,.4622,1.022],[127.553,-147.079,6.314,1.489,1,2.1642,.902],[216.621,-99.27,7.042,2.289,1,2.1049,1.073],[260.248,-48.056,6.322,2.005,1,1.4616,1.126],[234.673,.36,4.999,2.06,3,.3311,1.052],[58.701,-75.963,7.108,2.319,1,2.1511,1.016],[53.719,-38.475,5.322,2.371,3,1.9471,1.044],[211.677,-131.247,9.748,3.078,0,5.4419,1.067],[125.928,-130.358,7.526,2.161,1,1.0362,.913],[286.33,-60.849,7.868,1.992,1,2.9673,1.048],[89.015,-83.686,8.326,3.583,0,2.9201,.925],[9.42,-34.02,10.171,2.315,0,.7388,1.074],[94.016,-51.909,7.101,1.695,1,4.0249,1.021],[248.599,-128.472,8.624,2.843,0,5.9656,.938],[-285.919,-127.407,6.608,2.165,1,5.6068,1.046],[-503.961,-1.335,6.841,1.895,1,4.3113,.97],[-198.042,-28.193,8.677,3.9,0,3.1661,1.125],[-430.913,108.256,7.965,2.481,1,3.4775,1.122],[-338.811,169.486,8.57,1.225,2,1.2526,.875],[-295.005,-70.754,12.94,2.382,2,3.3841,1.018],[-67.13,215.163,9.083,1.409,2,2.826,.937],[-249.988,-66.346,8.167,3.287,0,6.2158,1.129],[-97.958,12.487,6.985,1.974,1,4.3323,1.069],[-406.569,-98.785,9.098,3.268,0,4.0487,.914],[-384.504,85.836,6.765,1.545,1,5.375,1.029],[-215.781,-99.107,8.672,3.849,0,.7672,1.015],[-87.765,210.279,9.052,2.803,1,3.1322,1.08],[-399.568,77.989,7.798,1.811,1,1.1684,.961],[-339.137,91.104,8.363,2.433,1,4.7721,1.009],[-64.521,44.383,9.043,2.87,1,3.9612,1.016],[-193.986,138.103,8.685,3.145,0,5.2301,.893],[-81.286,225.502,6.746,2.69,0,2.167,.989],[-169.54,225.864,7.474,1.615,1,5.4424,.98],[-290.34,-81.866,9.289,3.145,0,4.8727,.916],[-108.564,198.467,7.006,1.538,1,.5958,.99],[-124.554,42.421,7.606,3.411,0,4.4461,1.136],[-107.022,45.35,7.348,2.891,0,4.8037,1.022],[-284.6,-15.644,8.971,3.335,0,4.8676,.892],[-125.346,231.427,6.084,1.684,1,4.5061,1.118],[-301.614,107.318,13.194,1.873,2,.9541,.887],[-270.603,39.472,6.461,1.662,1,2.6887,.951],[-311.26,73.881,9.748,1.549,2,5.19,.982],[-318.608,113.543,11.533,1.904,2,4.5927,.939],[-183.704,221.474,8.154,2.583,1,2.0465,.969],[239.169,57.301,7.861,1.941,2,5.3787,1.021],[235.848,60.114,10.991,1.475,2,1.0314,.925],[233.966,70.983,12.079,1.815,1,4.1437,1.051],[237.298,75.774,8.285,1.919,2,3.7791,1.04],[234.986,81.163,7.82,1.732,2,3.438,1.135],[230.211,84.851,10.027,1.457,2,4.3607,1.115],[231.374,106.501,8.235,1.55,2,5.0338,.963],[227.434,123.591,9.183,1.804,2,.5249,1.06],[228.402,128.412,10.775,2.188,1,5.412,.999],[227.355,136.349,7.014,1.674,1,1.2382,1.04],[225.514,141.484,9.671,1.456,1,1.886,.935],[224.119,146.06,7.311,2.224,1,1.4932,.877],[223.008,150.64,11.02,1.326,2,.8061,.884],[221.415,157.617,11.538,1.465,1,1.8875,1.013],[219.442,164.159,7.835,1.93,1,5.7891,.906],[215.137,166.634,10.23,1.457,2,5.0889,1.064],[211.272,177.14,11.152,1.524,2,3.6178,1.107],[208.981,180.866,11.893,1.751,2,3.5797,.887],[203.496,182.692,12.056,1.419,2,3.7334,1.039],[199.921,187.257,12.612,1.772,1,2.9841,.927],[173.935,116.61,7.134,1.627,1,1.3043,1.126],[197.558,15.903,12.661,1.544,2,3.7074,.871],[207.335,19.012,12.311,2.149,1,.5167,.909],[222.251,23.443,7.401,1.765,1,5.1005,.9],[227.353,26.277,7.375,2.243,0,.8191,.916],[232.137,27.692,6.935,1.813,2,.1566,1.12],[225.988,30.817,8.009,2.267,0,1.4349,1.111],[229.11,36.433,7.611,2.123,0,5.2739,1.076],[227.543,44.109,7.317,1.379,0,.7345,.988],[226.507,51.245,9.386,1.387,2,4.6434,.984],[220.158,55.424,13.198,1.796,2,3.3914,1.14],[82.234,251.992,11.836,1.71,1,4.2081,1.137],[83.043,263.272,12.592,2.032,1,1.1954,1.114],[84.251,267.997,8.549,2.243,0,5.396,.926],[84.359,275.567,7.201,1.606,2,2.0536,1.077],[82.365,281.689,7.411,2.141,2,5.5518,1.102],[83.23,290.761,7.083,1.91,2,2.4531,.991],[82.669,299.964,8.146,1.69,0,2.4886,.884],[82.813,312.316,11.825,1.869,1,6.0623,1.094],[82.186,316.463,8.586,2.222,2,4.0271,1.04],[86.15,335.38,7.812,1.89,0,1.1103,.914],[153.709,246.791,10.664,1.582,0,.5451,.948],[155.194,251.488,10.267,1.935,2,4.7693,1.059],[156.745,268.856,8.228,1.462,1,2.2275,1.082],[157.217,274.411,6.984,1.558,1,.8089,1.056],[157.004,280.076,11.559,1.742,0,3.7679,.931],[157.95,312.258,10.957,1.466,2,5.9815,1.017],[156.726,322.042,11.143,1.839,0,3.4859,.985],[157.341,338.701,10.232,1.733,1,2.842,.943],[47.806,-227.677,6.416,1.671,2,2.7041,1.146],[50.242,-253.608,6.39,1.101,0,2.5918,.972],[52.553,-263.339,5.439,1.432,0,6.0484,1.12],[55.564,-279.205,6.572,1.335,0,5.5196,1.1],[56.128,-287.605,6.344,1.069,0,.1351,1.136],[56.6,-293.706,5.872,1.582,1,2.6513,1.035],[57.315,-316.361,5.208,1.741,1,1.3409,1.105],[56.462,-220.481,6.323,1.711,2,5.0378,1.079],[56.171,-227.8,4.611,1.379,2,2.5886,.935],[65.757,-326.527,7.21,1.225,0,2.3457,1.149],[197.752,-211.979,7.413,1.334,1,.1039,1.143],[194.634,-255.923,4.474,1.814,1,.8194,1.019],[194.798,-262.097,4.736,1.4,1,3.3269,1.066],[193.236,-279.031,6.479,1.267,0,4.5198,1.043],[191.658,-289.232,7.233,1.424,1,2.9923,.812],[185.627,-316.378,6.754,1.698,0,3.1842,.835],[184.865,-322.488,5.743,1.829,1,3.5261,.898],[206.271,-209.875,4.688,1.152,0,.5367,.823],[204.537,-228.395,6.198,1.507,1,2.6805,.98],[203.228,-237.017,6.238,1.199,0,3.327,.873],[202.149,-260.388,7.202,1.643,0,2.5765,.916],[201.562,-276.986,6.894,1.131,1,6.1202,.923],[200.463,-285.734,7.377,1.595,2,4.9978,1.093],[210.896,-277.748,6.751,1.176,1,.134,1.002],[234.942,-276.531,7.119,1.101,3,2.8876,.934],[255.861,-278.261,4.949,1.778,2,2.2456,.952],[274.75,-279.396,7.169,1.461,1,2.4398,1.109],[281.491,-278.604,4.671,1.772,0,2.2773,1.032],[290.264,-278.928,5.196,1.663,1,4.3008,1.099],[327.135,-305.482,6.912,1.753,1,3.7999,1.026],[334.293,-318.453,5.493,1.715,2,3.6947,1.115],[128.395,-241.893,5.554,1.358,0,4.9291,1.042],[205.064,-244.966,5.988,1.1,0,2.823,.825],[215.163,-244.816,4.651,1.521,0,4.5276,.886],[252.167,-245.414,4.591,1.527,2,3.9172,1.074],[195.028,-236.798,4.617,1.454,0,4.8125,.876],[215.51,-236.491,7.376,1.322,1,2.3455,1.034],[235.978,-236.658,7.071,1.345,0,3.8981,.913],[250.991,-236.964,6.46,1.416,2,.2601,1.099],[51.723,-273.91,4.477,1.435,2,4.9247,.923],[85.606,-271.783,6.955,1.534,0,.2197,.911],[102.773,-271.31,5.073,1.299,0,1.9386,.87],[192.05,-273.817,6.794,1.764,1,2.4473,1.13],[74.316,-264.314,5.42,1.231,0,4.4936,1.12],[83.684,-263.822,6.904,1.315,2,5.6264,.89],[110.661,-263.215,6.047,1.163,0,4.5495,.975],[187.473,-265.171,6.592,1.14,2,.8636,.82],[56.193,-305.613,6.548,1.8,0,.2295,.846],[94.904,-305.993,5.483,1.73,1,.8612,1.149],[108.583,-306.104,6.824,1.201,1,1.6175,1.028],[133.295,-303.78,4.911,1.385,1,5.1226,.862],[213.505,-309.598,6.865,1.41,1,1.0417,.945],[224.01,-310.203,7.469,1.248,1,2.4273,.917],[273.12,-310.215,4.798,1.311,0,5.3154,.837],[281.375,-310.062,7.417,1.101,2,3.4724,1.006],[93.386,-298.455,4.565,1.121,1,.882,.889],[99.924,-297.824,6.126,1.61,1,3.8635,.981],[214.596,-302.297,5.481,1.314,1,3.1265,.955],[232.301,-302.596,5.747,1.532,1,1.4751,1.099],[241.706,-302.661,5.122,1.309,2,3.7144,.869],[285.598,-302.442,5.211,1.383,3,1.1257,.982],[165.22,-222.546,6.15,1.378,1,2.9506,.833],[173.338,-222.333,5.294,1.098,2,1.5003,.849],[182.412,-221.993,6.474,1.305,0,2.3762,1.08],[292.226,-250.31,4.832,1.367,2,3.314,.905],[287.474,-242.816,7.445,1.599,1,.6079,.876],[475.212,-240.238,5.145,1.379,2,.1469,1.094],[492.004,-234.27,5.534,1.371,0,2.7482,.82],[386.277,-258.93,5.481,1.386,2,1.5621,.982],[412.612,-245.143,5.839,1.533,2,5.2632,1.108],[460.54,-241.5,7.372,1.74,1,3.2771,.89],[489.114,-226.016,4.604,1.687,1,4.4601,.885],[496.829,-223.433,6.027,1.36,0,4.3001,.943],[337.511,-277.408,5.526,1.8,3,3.3555,1.053],[415.794,-241.977,5.819,1.493,1,1.6418,.837],[487.35,-221.02,5.72,1.529,2,6.0295,1.091],[493.32,-215.56,5.073,1.693,1,.9441,1.092],[331.03,-270.771,5.776,1.831,2,4.1311,.899],[338.158,-261.803,5.668,1.197,1,5.56,1.007],[424.668,-229.785,5.166,1.693,0,2.3512,.893],[432.583,-227.426,5.218,1.306,0,1.2135,.856],[442.232,-223.441,7.499,1.58,1,2.2268,.965],[451.087,-220.634,7.403,1.752,0,1.1021,.903],[345.04,-336.861,4.592,1.307,2,3.7595,.989],[370.019,-328.556,4.763,1.497,1,1.53,1.076],[378.48,-326.68,7.128,1.316,1,5.1978,1.053],[386.291,-323.48,6.026,1.47,0,6.0783,1.056],[404.198,-318.431,7.474,1.459,0,4.1949,1.057],[414.125,-312.53,6.235,1.788,1,6.2217,1.07],[418.892,-304.599,7.232,1.592,1,6.1937,.926],[429.958,-289.435,7.427,1.829,1,2.5625,1.125],[277.244,-316.772,7.43,1.205,0,2.5408,1.069],[284.741,-317.587,5.817,1.356,3,.7374,1.107],[291.121,-317.322,5.446,1.4,1,5.9752,1.039],[305.232,-317.756,7.209,1.477,1,1.0378,.957],[353.51,-325.865,5.486,1.165,0,1.3982,1.087],[369.564,-320.448,6.928,1.788,1,1.2798,.857],[381.654,-285.909,4.892,1.398,1,5.9139,1.055],[398.755,-326.386,6.015,1.431,0,2.1671,.989],[381.063,-260.771,7.288,1.527,1,2.8781,.965],[391.212,-284.797,4.863,1.588,0,3.5959,.912],[511.929,-235.373,5.527,1.09,0,6.2144,.828],[495.77,-218.7,6.691,1.507,0,3.0609,1.089],[491.29,-218.61,6.477,1.524,1,2.4834,.897],[501.31,-179.48,4.814,1.376,0,1.9593,1.047],[490.269,-174.679,5.237,1.755,1,2.7215,.828],[481.784,-158.069,6.555,1.208,3,.3495,.901],[479.059,-152.299,5.838,1.172,0,.9223,.977],[469.843,-126.523,6.721,1.221,0,2.5382,.989],[506.89,-246.01,5.847,1.263,1,2.0703,.876],[502.56,-231.557,7.338,1.624,0,1.9067,.865],[497.032,-214.74,4.72,1.834,0,2.4439,.838],[472.83,-176.36,5.905,1.15,1,.4249,.939],[466.67,-159.3,5.755,1.433,1,1.8939,.81],[478.87,-139.43,7.365,1.383,1,3.6829,.998],[516.4,-221.27,5.293,1.786,0,1.4843,.86],[535.208,-195.2,6.326,1.498,0,1.9422,.885],[552.268,-189.172,5.321,1.716,2,2.5685,.81],[559.576,-187.323,5.528,1.626,0,3.614,1.03],[505.77,-177.77,4.737,1.284,3,.2245,.976],[12.864,-123.718,6.269,1.079,0,3.974,1.148],[87.102,-123.137,7.249,1.315,0,3.9975,.842],[94.369,-122.457,4.966,1.601,1,6.1589,1.002],[68.981,-112.046,7.258,1.089,3,5.8956,.844],[16.982,-107.459,7.375,1.358,0,4.6166,1.036],[47.976,-105.546,6.176,1.725,3,2.971,.826],[56.575,-104.831,4.536,1.304,1,1.3051,1.09],[64.477,-104.532,6.115,1.126,1,1.9644,1.125],[82.053,-105.761,6.625,1.766,1,2.9057,.885],[14.26,-48.38,4.55,1.257,2,1.0771,.863],[21.512,-48.294,4.862,1.099,2,3.7087,1.097],[28.607,-48.684,5.616,1.314,1,1.2848,1.088],[61.819,-49.957,5.745,1.399,2,.0394,.956],[78.043,-49.769,4.768,1.447,2,5.168,.824],[87.28,-50.315,6.397,1.431,1,5.443,.963],[14.569,-39.382,5.481,1.682,0,5.1601,1.103],[48.449,-40.635,5.899,1.628,2,1.0864,1.129],[61.851,-40.542,4.966,1.126,0,2.8193,1.115],[77.256,-41.028,6.099,1.826,0,2.8694,.868],[83.864,-41.7,6.562,1.134,1,5.5856,.812],[-15.779,-36.755,7.463,1.573,0,.8127,.962],[-16.735,-81.628,4.895,1.451,0,3.3212,1.027],[-6.933,-44.505,7.447,1.33,1,5.3746,1.016],[233.845,-177.48,5.693,1.496,2,1.3494,.811],[194.52,-139.022,5.964,1.602,1,4.0926,1.138],[248.12,-136.686,7.288,1.852,2,5.8521,1.109],[131.079,-133.433,6.683,1.695,2,1.9512,1.119],[190.578,-130.406,6.624,1.791,0,4.7832,.854],[243.108,-128.08,4.923,1.723,2,.7995,.926],[445.619,112.774,6.381,1.191,1,1.6874,.869],[317.568,66.077,5.689,1.762,1,1.063,1.052],[280.935,66.303,6.697,1.208,2,3.4239,.873],[261.257,69.323,5.884,1.202,0,.0216,.974],[268.011,71.26,4.494,1.105,1,1.4468,1.082],[275.248,73.791,5.227,1.32,1,6.0456,1.006],[285.349,124.973,6.178,1.208,1,2.4478,.82],[299.493,129.083,5.821,1.558,1,1.8497,1.096],[409.511,170.167,6.2,1.706,1,5.7701,.896],[417.444,172.664,4.722,1.7,0,3.3691,.948],[295.32,137.166,7.101,1.097,1,.4727,1.024],[339.36,151.868,5.317,1.763,1,.0375,1.07],[347.189,155.078,5.131,1.104,1,1.3211,.911],[386.58,170.086,7.295,1.753,3,2.6794,.872],[393.709,172.243,5.574,1.367,1,6.2531,.995],[410.079,178.168,6.416,1.6,1,1.2109,.957],[303.332,172.756,5.15,1.585,2,1.6285,1.039],[394.922,214.314,6.679,1.396,1,1.1738,.937],[401.953,216.012,7.059,1.643,0,4.3877,1.092],[309.289,253.157,7.486,1.851,1,4.9364,1.092],[318.638,256.19,6.09,1.249,1,3.2288,.917],[336.811,263.051,6.033,1.741,3,1.7457,.897],[345.731,266.884,7.322,1.573,0,3.154,.937],[312.317,264.606,4.765,1.63,2,2.4978,1.143],[352.318,280.137,5,1.634,1,.5348,.974],[361.511,283.515,6.912,1.654,1,2.0675,.816],[267.203,301.959,6.551,1.418,0,4.5258,.863],[261.448,298.66,7.387,1.737,1,.5146,.983],[253.218,295.495,6.19,1.105,0,3.258,.886],[238.355,283.103,4.789,1.795,1,3.7806,.821],[235.13,276.869,7.238,1.154,0,4.6492,.973],[268.967,293.471,6.379,1.269,2,5.2804,.935],[256.895,287.681,5.255,1.566,2,5.3674,.969],[250.264,285.104,5.249,1.287,1,2.9868,1.102],[247.399,261.736,6.533,1.585,1,2.0235,1.134],[308.627,-2.179,6.596,1.192,0,1.9671,1.103],[315.742,-19.228,7.352,1.351,0,2.402,1.041],[321.699,-34.668,7.093,1.25,0,5.4712,1.029],[325.411,-52.027,5.54,1.438,0,1.8416,1.144],[333.72,-68.127,4.573,1.636,1,2.8799,.938],[316.151,.188,6.98,1.493,2,5.829,1.078],[326.304,-26.1,6.27,1.376,0,.8929,.975],[337.302,-59.972,4.57,1.363,0,4.8577,.815],[347.886,-75.257,5.422,1.858,1,4.745,1.103],[303.12,-14.196,4.561,1.49,0,1.3642,.863],[347.541,-7.542,6.068,1.666,0,3.0094,1.075],[372.976,2.021,6.434,1.775,0,4.6621,.911],[283.989,14.975,5.501,1.659,0,1.2116,1.077],[295.797,4.166,5.934,1.797,2,1.8627,1.053],[302.21,-1.808,6.302,1.82,1,1.7593,.822],[353.118,100.418,6.244,1.443,1,1.8241,1.049],[350.069,106.561,7.27,1.679,0,1.6049,1.048],[345.407,120.799,7.135,1.338,2,4.4243,1.119],[338.938,137.343,5.684,1.13,0,.1901,.964],[330.745,162.804,6.547,1.778,2,3.3399,.944],[318.768,194.388,7.214,1.422,0,2.1518,.832],[309.551,212.224,5.566,1.267,1,1.4255,1.114],[69.337,270.586,5.151,1.171,2,3.9555,1.004],[35.914,269.901,5.57,1.484,1,1.4211,.852],[-19.754,262.359,7.18,1.473,0,3.7977,.888],[-28.333,260.008,5.647,1.594,2,2.8096,1.111],[-57.112,247.571,5.041,1.063,1,2.4882,1.101],[-62.625,244.904,5.559,1.098,0,5.5438,1.034],[35.535,260.983,6.087,1.334,0,4.6746,.994],[29.272,261.099,7.143,1.405,1,3.1856,1.122],[-58.774,238.634,6.373,1.167,0,.5794,.901],[-64.399,234.686,5.777,1.481,1,.1218,.974],[78.884,302.944,6.268,1.246,2,5.2147,.825],[55.009,311.365,4.694,1.379,0,5.4686,1.034],[26.448,312.581,4.792,1.828,1,3.647,.961],[15.876,313.179,6.444,1.63,0,3.1379,.959],[-46.73,299.047,6.054,1.699,1,.4703,.817],[34.668,304.655,6.212,1.3,1,1.9022,.985],[27.143,304.932,6.634,1.47,3,1.0822,1.012],[-32.541,294.407,4.538,1.481,1,3.0183,1.036],[15.189,227.936,6.838,1.119,0,5.4537,.86],[14.55,256.001,4.624,1.555,1,3.7762,.912],[14.968,271.308,5.167,1.552,1,1.184,1.025],[14.885,289.143,6.735,1.673,1,.6998,.979],[14.328,306.051,4.583,1.064,1,5.3674,.932],[10.613,331.044,7.41,1.118,2,1.8587,.978],[6.579,227.523,5.171,1.189,1,3.8032,.971],[1.145,329.677,6.864,1.683,0,4.926,.952],[-42.154,228.043,6.603,1.519,2,3.202,1.017],[-44.148,242.764,5.565,1.187,0,3.7373,1.083],[-45.863,261.514,5.635,1.786,1,3.8291,1.041],[-47.441,269.942,4.974,1.181,0,4.5797,1.004],[-52.479,249.985,5.992,1.686,1,.0268,.919],[-54.409,266.638,4.981,1.577,2,.6536,1.05],[204.156,261.06,7.37,1.433,0,3.2437,1.077],[210.375,260.953,4.834,1.485,0,2.0904,.967],[230.772,255.837,7.148,1.622,1,4.059,.93],[161.762,267.229,6.867,1.476,1,5.7242,1.001],[170.392,269.85,6.792,1.383,2,5.6115,1.028],[177.999,271.699,5.457,1.288,2,2.0461,1.139],[215.691,269.814,6.357,1.078,1,1.8579,.881],[264.383,246.931,6.037,1.167,1,5.6673,1.145],[225.242,272.041,5.309,1.551,1,.6176,.9],[-469.22,-32.367,6.846,1.54,2,5.8007,.862],[-464.148,-20.644,4.62,1.269,1,.999,1.091],[-458.502,-13.311,5.215,1.46,2,.5532,1.145],[-401.432,-105.259,5.686,1.721,1,5.5879,.975],[-395.78,-107.824,6.082,1.634,1,5.7802,1.099],[-395.805,-99.836,6.221,1.375,3,.8,.93],[-387.158,-102.04,6.089,1.215,1,6.1032,1.097],[-380.202,-105.888,6.756,1.133,3,3.0344,.926],[-373.141,-111.229,5.003,1.297,3,4.8398,.914],[-290.673,-64.559,4.965,1.495,2,2.465,1.094],[-290.134,-54.828,6.027,1.203,2,.8249,1.008],[-289.285,-39.391,5.83,1.393,1,5.4079,1.117],[-289.265,-32.129,4.463,1.833,1,5.0019,.966],[-288.296,27.534,4.707,1.546,3,6.2761,1.12],[-288.689,35.818,5.426,1.675,0,5.1907,.994],[-287.569,55.31,7.022,1.838,1,.4331,1.079],[-89.869,130.252,5.531,1.535,1,3.803,.852],[-89.827,138.107,5.729,1.116,0,2.9419,.856],[-98.954,31.077,5.951,1.484,2,1.9949,.964],[-98.103,123.914,4.983,1.204,1,2.14,1.1],[-97.812,138.784,7.03,1.599,2,1.7417,.957],[39.349,109.427,10.68,2.539,2,5.8512,.977],[43.056,108.048,11,2.371,2,5.0534,1.059],[46.369,108.727,9.04,2.806,2,.986,1.074],[49.692,108.034,11.84,2.569,2,2.3317,1.103],[52.318,109.555,11.29,2.549,2,3.4022,1.049],[56.257,109.413,9.86,2.427,2,5.5932,.84],[59.695,109.52,12.27,2.013,2,.3002,1.046],[63.343,108.139,8.99,2.748,2,4.2521,.923],[40.023,112.979,10.26,2.698,2,3.5445,1.012],[46.887,111.778,10.5,2.761,2,3.4248,.887],[51.354,112.752,10.15,2.368,2,4.3606,.906],[54.431,112.743,8.47,2.087,2,1.9863,.945],[57.664,112.94,10.33,2.788,2,.1072,.942],[61.153,112.592,12.76,2.75,2,.2317,.988],[64.886,113.356,8.49,2.359,2,2.1437,1.056],[42.41,115.868,12.35,2.64,0,.801,1.069],[46.539,116.76,8.64,2.244,2,5.1595,.875],[49.675,117.243,10.83,2.427,2,5.3616,.948],[55.362,116.948,8.26,2.576,2,2.1006,1.089],[58.55,115.753,9.18,2.684,0,.6878,.953],[66.049,116.89,11.23,2.164,2,.1594,1.08],[70.099,117.292,10.41,2.57,2,5.4995,.995],[41.397,120.785,10.94,1.977,2,2.5186,1.103],[44.54,119.831,12.01,2.282,2,1.4225,.931],[51.453,119.752,12.28,2.798,2,.8126,.873],[54.269,121.158,9.68,2.15,2,3.9472,1.089],[57.917,120.145,9.19,2.033,2,2.1911,1.101],[61.506,120.605,12.39,2.524,2,3.1946,1.115],[64.404,120.342,12.77,2.11,2,1.5806,1.095],[45.767,123.767,11.87,2.413,2,1.8198,1.057],[52.764,124.533,11.05,2.368,2,6.1806,1.1],[55.71,123.839,8.34,1.998,2,.6951,1.114],[66.323,124.276,11.36,2.903,2,1.3537,.959],[69.688,125.172,11.03,2.206,2,.2572,1.025],[72.512,123.488,12.17,2.743,2,4.632,1.045],[43.45,125.755,7.18,3.019,0,4.3269,.947],[48.169,126.976,6.82,2.188,2,3.4027,1.054],[41.964,128.932,7.58,2.503,2,4.4503,1.015],[45.438,129.031,6.04,3.055,0,5.4344,.855],[51.086,129.21,7.15,2.074,2,6.2699,1.039],[55.911,129.18,5.62,3.318,0,1.3913,.862],[75.405,124.115,7.46,2.095,2,.2778,.907],[86.022,124.644,8.37,3.455,0,.0609,.894],[67.458,127.579,7.37,2.678,2,2.7012,1.003],[71.704,127.995,7.43,2.266,2,1.6769,.945],[75.112,128.24,10.23,2.853,2,2.9745,1.01],[78.561,127.976,9.48,2.374,2,4.522,.952],[84.329,127.07,10.71,2.074,2,3.1461,1.097],[87.299,127.277,7.31,2.027,2,3.4159,.86],[66.465,131.922,10.22,2.348,2,3.5426,1.069],[69.818,131.914,8.49,2.408,2,4.0895,.884],[73.323,130.644,10.56,2.733,2,6.0888,.959],[76.547,131.866,6.81,2.75,0,.9462,.883],[71.174,134.455,9.7,3.008,0,6.0942,.934],[77.875,135.428,8.85,2.729,2,1.9055,.89],[108.683,119.949,8.1,2.381,2,2.8838,1.104],[111.886,118.7,9.58,2.497,2,5.396,.893],[115.493,118.791,9.23,2.991,0,3.5171,.841],[88.96,123.013,7.77,3.007,0,1.3465,1.006],[94.75,121.985,7.76,2.64,2,1.0326,.997],[98.041,122.886,9.1,2.906,0,3.108,1.085],[104.188,122.73,8.82,2.854,2,.0158,1.04],[94.439,125.074,9.54,2.319,2,6.2401,.941],[-339.949,147.0202,6.69,2.078,0,0,.95],[-345.1867,143.5193,7.308,1.965,1,4.8,.95],[-350.1751,140.1852,7.298,1.792,1,3.3168,.95],[-358.4889,134.6282,6.67,1.812,0,1.8336,.95],[-364.3086,130.7384,6.062,1.996,1,.3504,.95],[-369.297,127.4042,6.093,2.074,1,5.1504,.95],[-377.6108,121.8473,6.731,1.932,0,3.6673,.95],[-384.2619,117.4018,7.327,1.778,1,2.1841,.95],[-392.5758,111.8448,7.276,1.838,1,.7009,.95],[-398.3955,107.955,6.629,2.024,0,5.5009,.95],[-404.2153,104.0651,6.044,2.064,1,4.0177,.95],[-410.8664,99.6196,6.116,1.899,1,2.5345,.95],[-416.6861,95.7298,6.772,1.771,0,1.0513,.95],[-426.6627,89.0614,7.344,1.867,1,5.8513,.95],[-433.3138,84.6159,7.252,2.047,1,4.3681,.95],[-440.7963,79.6147,6.588,2.047,0,2.885,.95],[-448.2788,74.6134,6.028,1.867,1,1.4018,.95]],distantTrees:[[-451.1,-546,2.6464,7.5,8],[-438.3,-545,3.1997,8.6,3],[-358.2,-545.3,5.0029,5.9,10],[-342.2,-547.6,3.5463,6.6,8],[-329.5,-544.5,6.4035,8.6,5],[-320.1,-543.3,7.7881,9.2,1],[-281.4,-545.4,6.7951,8.1,2],[-267.3,-543.6,8.9898,8.9,1],[-249.9,-545.8,6.8627,10,9],[-238.4,-547.2,5.4513,6,10],[-223.6,-546.1,6.7944,7.1,7],[-196.2,-546.3,6.7352,7.4,7],[-184.7,-546.1,7.0124,7.9,8],[-169.3,-546.6,6.3888,8,6],[-159.3,-545.7,7.4407,8.7,4],[-147.4,-546,7.0165,8.8,9],[-128.4,-549.4,2.7769,8.1,9],[-119.1,-545.1,7.7669,9.8,9],[-102.9,-549.4,2.5873,10,5],[-88.8,-547.7,4.3875,9.4,9],[-78.1,-542.9,9.2395,7.6,9],[-65.1,-548.7,3.0242,9.3,3],[-53.5,-546,5.5195,9.4,1],[-34.7,-549.2,2.1921,7.8,8],[-21.1,-545.2,5.0199,7.6,6],[-10.6,-546.9,3.6755,6.1,0],[3.6,-546.5,3.4507,8.5,10],[14.6,-544.7,4.5484,8.8,10],[32.4,-546.1,3.0349,8.5,1],[46,-542.9,4.734,6.7,5],[54.4,-545.5,3.0772,6.5,4],[84.3,-543.2,3.299,8.5,1],[97.4,-543.4,3.0014,6.6,0],[111.1,-543.2,2.7322,8,9],[123.3,-544.5,2.1539,8.3,8],[136.6,-544,2.1122,9.8,9],[232.3,-543.7,2.2653,6.2,9],[271.1,-543.1,3.2492,7.2,5],[362.8,-543,6.1692,6.6,0],[407.4,-547.8,3.437,9.6,7],[420.5,-543,7.9623,7.5,6],[431,-547.7,3.8355,9.2,5],[441.9,-548,3.574,9,10],[457.6,-542.9,8.9412,6,3],[471.1,-543,9.0554,7.1,10],[485.1,-545.4,6.6239,7.5,9],[501.1,-544.3,7.8948,6.1,6],[512,-548,3.8783,9.4,7],[525.3,-543.4,8.7733,8.8,5],[538.1,-546.4,5.3765,8.5,9],[551.9,-545.7,6.0835,6.3,2],[566.2,-548.5,3.0184,6.8,0],[580.6,-544.4,6.9418,9.6,0],[595.1,-547.8,3.3484,9.2,7],[605.4,-546,4.901,7.4,8],[621.3,-545.1,5.0603,8.8,8],[630.1,-545.2,4.9494,7,3],[647.8,-546.2,3.6098,6.6,6],[685.2,-544.9,3.6548,7.4,3],[698.4,-545.4,2.9448,7.2,9],[713.5,-542.9,3.8209,5.9,4],[-570.9,-534.7,2.5934,8.9,2],[-450.1,-535,7.4259,9.1,7],[-436.2,-530.8,10.3874,6.9,8],[-374.8,-534.5,12.0986,9.2,9],[-356.9,-535.7,12.7429,6.7,5],[-345.3,-534.2,14.4448,7.5,10],[-332.4,-534.3,15.6376,7.5,11],[-315.1,-535.5,15.3802,9.9,11],[-290.8,-530.6,21.6256,9.7,11],[-279.8,-531.9,21.3419,9.5,5],[-265.8,-532.9,20.8036,9,2],[-248.7,-529.9,25.3606,6.6,1],[-236.3,-531.5,23.8834,8.4,8],[-224.9,-531.9,24.0555,9.6,3],[-208.5,-533,22.9989,6.7,9],[-200.8,-530.3,26.5262,6,6],[-144.1,-532,24.1302,8.5,7],[-128.7,-534.2,21.0602,7.3,8],[-120,-530.7,24.8466,9.8,7],[-104,-530.2,24.777,6.2,9],[-89.8,-530.3,23.4945,7.7,3],[-76.6,-531.1,21.9491,6.4,1],[-53.7,-529.5,21.9184,6.1,2],[-24.3,-529.5,19.1613,6.4,3],[-9.2,-532.7,14.5729,6.6,2],[1.2,-533.1,13.9378,9.5,8],[15.1,-530.9,13.9673,8.8,5],[27.2,-536,9.979,7.7,5],[46.2,-531.8,10.8029,7.6,10],[55.4,-535.4,8.4993,8.4,6],[86.1,-532.6,7.9153,7.9,5],[95.5,-535.2,6.0489,6.6,10],[138.4,-530.4,6.317,9,8],[152.4,-534.9,4.4774,5.9,10],[166.5,-534.7,4.4008,7.9,6],[205.3,-533.9,4.6034,8.6,6],[219.3,-530,5.8901,6.3,11],[230,-529.5,6.4242,7,9],[285.6,-532.6,8.0911,9.7,3],[310.1,-534.3,8.9094,6.1,10],[363.9,-533.2,13.2879,7.4,9],[375.8,-534.2,12.9126,6.2,1],[394.5,-535.4,13.5297,6.6,10],[404,-530.5,18.0025,7.9,3],[419.9,-529.5,20.384,7.2,7],[429.3,-533.7,16.8174,6.3,4],[444.8,-529.7,21.7623,6.3,1],[455.4,-534.7,17.0873,7.2,10],[472.7,-533.6,19.0187,9.9,0],[483.2,-535.3,17.2795,6.4,7],[501.5,-534.2,18.8285,7.5,1],[513.3,-532.1,21.0605,6,7],[525.7,-532.7,20.2733,9.8,11],[541,-533.5,19.1346,7.4,5],[552.2,-530.6,21.8339,9.3,0],[564.9,-534,17.9594,10,5],[579.6,-532.6,18.392,6.2,10],[593.6,-532.2,18.2472,9.9,3],[609,-531,18.146,7.9,11],[620.7,-535.8,13.2408,9.3,0],[630.4,-531.3,16.1648,5.8,0],[644.9,-532.1,14.7187,7.5,10],[658.6,-532.2,13.0561,8,7],[675.8,-534.9,10.1991,8.3,10],[684.8,-533.1,10.3581,7,9],[701.4,-532.9,9.5958,9.9,3],[714.6,-533.9,7.8954,6.8,8],[724.9,-534.4,6.802,6,8],[736.8,-531.3,4.8767,6.1,6],[752.5,-533.7,-.07,6.7,7],[-637.8,-517.4,2.2254,7.8,1],[-614.8,-517,2.9075,6.6,5],[-598.9,-521.3,3.2022,7,3],[-583.7,-518.6,4.0537,5.8,9],[-571.8,-516.3,4.7481,9.2,0],[-520.1,-517.5,7.6209,9.3,2],[-493.7,-520,9.1373,9.1,11],[-467.5,-517.8,11.6067,8.3,2],[-450.4,-518.1,13.094,7.5,3],[-435.7,-518.9,14.2672,9.6,1],[-426.2,-520.9,14.8336,7.8,2],[-369.5,-521.9,20.5537,9.7,2],[-356.1,-522.5,21.8784,7.7,4],[-343.2,-520.2,23.759,7,4],[-329.8,-519.2,25.3754,8.8,7],[-318.7,-520.2,26.3187,5.9,9],[-302.8,-519.5,28.1313,9.2,10],[-288.1,-519.3,29.606,9.9,9],[-278.4,-518.3,30.7235,6,6],[-266.8,-521.8,31.0104,9.9,3],[-250.4,-518.1,33.0075,9.9,1],[-239.4,-522.1,32.925,6.9,9],[-226.9,-522.2,33.6045,6.8,11],[-208,-522,34.4934,9.6,7],[-199,-516.8,35.772,7.3,2],[-146.4,-517.2,35.4175,8.2,0],[-128,-518.9,34.3806,5.8,5],[-119.5,-519.6,33.7951,7.8,11],[-105.8,-516.6,33.3918,7.2,9],[-90.4,-522.7,31.1925,6.7,9],[-78.2,-522.7,30.1097,8.1,1],[-48,-518.2,27.4527,10,11],[-7.3,-518.7,22.5433,7.9,1],[4.1,-520.8,20.9097,6.1,5],[18.4,-522,19.1037,7.7,0],[32.3,-519.2,17.6545,8.9,8],[43.4,-521.6,16.2507,5.8,1],[97.6,-517.6,11.2104,9.3,2],[107.9,-521.6,10.1853,6.3,10],[121.6,-519.3,9.4651,6.7,6],[134.3,-517.6,8.8187,8.3,0],[147.9,-522.2,8.0545,7.3,10],[161.7,-518.9,7.7168,8.2,3],[202.3,-521.2,7.3914,6.2,0],[218.1,-522.5,7.6,7.4,4],[282.3,-520.3,-.07,8.2,1],[297.7,-521.3,12.7004,9.5,0],[376.4,-518.3,21.8157,8.1,1],[390.9,-520.8,22.9004,8,1],[403.4,-522.3,23.9231,7.9,11],[420,-516.3,27.1903,8.4,6],[432.3,-517,28.2276,7.1,6],[446.4,-520.4,28.3545,6.7,1],[455.4,-517.2,30.0126,8.9,3],[475.1,-522,29.6037,8.3,10],[486.7,-521.6,30.2007,8.8,8],[501.3,-519,31.4261,8.4,2],[511.5,-516.2,32.456,7,8],[524.6,-520.9,30.7836,7.8,7],[539.7,-521.2,30.3384,9.9,9],[549,-521.8,29.8056,8.8,2],[562.7,-518,30.3929,9.5,10],[575.8,-520.5,28.6545,8.8,11],[593.6,-521.4,26.9515,9.4,8],[608.2,-519.1,26.2448,6,3],[621.1,-517.9,25.1038,6.6,6],[634.4,-519.3,23.3353,7.7,4],[644.1,-522.7,21.441,9.1,11],[657.4,-521.2,20.2049,7.3,7],[675.5,-521,18.0541,7,0],[686.3,-522,16.6369,9.7,1],[698.8,-518.7,15.6485,9.2,2],[715.4,-518.9,13.775,9.2,4],[739.3,-516.8,7.716,5.8,6],[754,-522.1,-.07,9.5,2],[-655.5,-503.6,2.2231,6.2,2],[-636.9,-507.8,2.6563,5.9,7],[-626.3,-507.4,3.0884,7.6,5],[-612.3,-508,3.5325,7.4,6],[-600.9,-507.2,4.1302,6.5,3],[-583.5,-505.6,5.0153,8.8,11],[-544.3,-508.7,7.062,6.1,3],[-529.8,-503.3,8.5933,9.1,5],[-518.7,-505.4,9.2358,9.2,6],[-503.7,-508.4,9.9485,6.3,10],[-490.5,-504,11.6888,9.9,3],[-478.9,-505.9,12.3728,7,9],[-463.1,-506.1,13.8888,9.7,11],[-453.3,-506.6,14.6851,8.6,2],[-439.4,-504.8,16.4328,6.5,3],[-425,-504,18.0015,8.5,1],[-412.1,-507.2,18.8612,7.7,5],[-398.1,-505.6,20.6514,5.9,6],[-387.3,-505.4,21.9434,7.3,5],[-370.5,-508.7,23.1336,7.5,1],[-360.5,-505.8,24.8746,9.3,10],[-345.1,-508.4,26.0313,7.8,2],[-333.3,-505.9,27.8746,9.9,10],[-315.6,-503.2,30.3216,7.6,3],[-306,-505,30.9351,6.7,8],[-290.1,-506.7,32.1418,7.9,0],[-280,-505.9,33.2194,8.8,3],[-261.7,-508,34.3063,7.5,5],[-250.9,-507.7,35.1433,7.2,5],[-239.1,-503.7,36.7761,7.2,10],[-221.4,-506.1,37.1563,9.4,5],[-132.5,-509.3,36.2701,7,9],[-117.7,-503.8,36.1996,6.2,1],[-101.6,-505.5,34.7239,8.5,2],[-88.7,-503.4,33.8015,6.7,9],[-60.7,-506.9,30.3511,8.6,4],[-51.4,-503.4,29.7551,9.7,9],[-36.8,-503.6,27.8158,7.2,8],[-20.8,-509,25.2317,7.1,7],[-12.9,-504.2,24.6899,6.3,11],[2,-508.5,22.3507,7.6,2],[18.7,-508.7,20.1597,7.1,3],[33.1,-503.4,18.8187,7.5,6],[42,-505.7,17.5007,8.9,7],[58.8,-503,15.8004,6.1,3],[151.1,-504.1,8.7963,9,2],[161.1,-503.1,8.4899,6.9,3],[176.4,-506.1,8.1731,9.6,6],[189,-505,8.1396,6.7,11],[206.4,-507.2,8.3101,9.7,8],[218.6,-505.8,8.7407,9.9,2],[389.5,-503.3,26.9754,6.5,2],[405.9,-508.7,27.6649,10,5],[418.2,-504.6,30.2045,7.6,1],[429.5,-506.9,30.7239,9.4,4],[446.3,-503.8,33.3351,7.1,5],[460.3,-505.6,33.8489,6.4,10],[474.8,-505.4,34.8529,5.8,11],[488.3,-507.9,34.6265,6.8,1],[495.7,-507.5,35.0019,6.9,10],[510.3,-503.8,36.4948,6.6,8],[527.4,-502.7,36.6604,9.5,9],[537.1,-507.7,34.8179,6.4,8],[553.6,-509,33.5981,8.3,1],[566.9,-504.1,34.3216,7.8,11],[576.1,-505,33.219,5.9,9],[592.8,-507.1,31.1164,8.6,11],[607.9,-508.1,29.1448,7.4,1],[619.4,-505.2,28.6469,7.6,3],[630.1,-507,26.694,8,8],[644,-504,25.7399,6.6,1],[662.6,-507.9,22.2832,6.3,2],[674.3,-506.9,20.9299,7,7],[687.2,-507.2,19.0179,6,8],[701.6,-506.4,17.3168,7.5,2],[715.8,-505,15.5989,7.7,7],[725.4,-506.9,13.3254,7.7,10],[741.7,-505.9,7.3291,9,2],[752,-505.6,-.07,6.6,8],[-664.7,-492.6,2.2767,6.2,1],[-655.9,-495.5,2.4637,8.2,11],[-642.3,-494.1,3.0064,9,3],[-628.5,-495.9,3.4987,9.4,7],[-615.1,-493.2,4.2294,8.9,7],[-597.1,-493.4,5.1154,9.5,10],[-548.2,-494.4,8.1457,8.9,5],[-531.6,-493,9.5531,8.3,3],[-521.8,-489.4,10.6985,7.8,7],[-503.3,-492.4,11.9636,8.8,5],[-493.8,-489.3,13.1743,6.9,8],[-481.6,-495.4,13.5851,6.2,5],[-468.1,-490.1,15.5804,6.5,11],[-453.8,-494.6,16.4922,7.7,9],[-435.8,-489.4,18.996,9.4,2],[-428.5,-492.5,19.392,9.6,1],[-398.3,-491.6,22.8315,8.2,1],[-385.9,-491.1,24.3146,8.5,11],[-372.9,-492.6,25.6018,7.7,1],[-356.5,-495.3,27.2454,6,11],[-343.2,-491.1,28.9872,6.3,11],[-331.8,-489.9,30.3398,8.5,0],[-315.8,-490.5,31.8928,8.4,11],[-302.9,-489.9,33.2653,9.1,4],[-291.1,-494.9,34.1628,9.4,1],[-275.8,-491.4,35.5854,8.2,8],[-264.8,-490.5,36.3914,7.8,6],[-237.3,-491.2,38.0643,7.8,3],[-223.8,-494,38.7929,8.6,8],[-199.3,-495.3,39.5629,9.5,10],[-182,-491.1,39.3969,9.1,7],[-115.5,-491.7,36.7117,7.4,0],[-48.4,-491.2,29.7191,8.3,7],[-34.1,-494,28.0543,6,0],[-25.4,-494.9,26.989,9.3,4],[-9.1,-493.9,24.732,6.3,11],[3.1,-495.2,23.1951,6.5,5],[19.8,-495.1,20.9458,6.8,7],[28.6,-491.6,19.6234,8.7,6],[40.7,-492,18.1424,7.6,1],[58.3,-490.1,15.9809,6.6,3],[67.5,-493.9,15.1354,6.4,6],[111.5,-490.4,11.1097,7.1,5],[127.1,-494.5,10.1318,7.2,3],[136.9,-493.4,9.6118,8.3,6],[152,-492,9.0379,7.9,4],[167.1,-490.7,8.7378,9.8,8],[179.5,-492.2,8.5934,9.9,9],[192,-493.8,8.6576,9.2,6],[205.3,-491.5,8.9402,8.7,10],[219.9,-494,9.4301,10,5],[294.8,-495.2,15.4936,8.1,11],[311.4,-494.7,17.5865,6.3,6],[322.9,-495.6,19.0158,10,8],[336.7,-491.8,21.2483,7.1,1],[351,-491.4,23.3335,10,10],[392.7,-494.4,29.0974,9.9,11],[404.3,-493.8,30.8005,7.8,0],[415.6,-491.8,32.4541,7.8,9],[429.1,-492,34.07,8.8,9],[442.6,-489.4,35.8655,6.9,7],[458.4,-491,37.1674,8.3,9],[469,-491,37.8955,9.8,8],[483.9,-496,38.0648,9.6,11],[496.6,-493.7,38.8272,7.7,11],[513,-495.1,38.9317,6.2,5],[523.4,-491.8,39.2973,7.3,10],[540.2,-494.7,38.4386,8.8,11],[551.3,-493.6,38.0153,6.3,7],[565.1,-489.7,37.6603,6.3,8],[580.1,-489.3,36.3299,6.2,6],[590.7,-490,35.1882,8.6,1],[603.1,-491.5,33.4891,9.7,10],[620.4,-490.7,31.3311,7.2,1],[630,-493.8,29.6521,9,2],[646.9,-494.6,27.1389,7.5,3],[656.2,-492.6,25.9653,7.7,6],[670.4,-495.9,23.5765,6.8,0],[684,-493.4,21.7339,6.2,4],[700,-490.5,19.5265,9.5,6],[712.9,-493.1,17.5158,6.9,7],[725.6,-490.3,14.8336,7.5,7],[737,-494.1,10.2077,6.7,10],[753.8,-492,-.07,9.6,10],[-651.7,-477,3.2903,7.9,6],[-640.2,-477.1,3.7528,6.6,4],[-629.1,-481.4,4.1716,7.8,4],[-610.8,-477.3,5.2764,7.2,9],[-548.8,-480.9,9.3019,7,7],[-504.7,-477.8,13.3781,8.2,3],[-489.7,-477.6,14.8999,6.5,9],[-481.9,-481.2,15.2028,9.5,3],[-462.5,-476,17.8334,9.5,6],[-455.4,-476.3,18.5183,7.3,8],[-425.6,-479.1,21.3118,8.3,10],[-411.8,-479.7,22.7352,8.6,6],[-395.3,-480.8,24.4,6.4,3],[-383.2,-480.4,25.7502,7.8,8],[-361.4,-476.3,28.4268,7.3,4],[-343.6,-477,30.1598,8.1,6],[-332.6,-476.1,31.2224,8.5,6],[-316.2,-476,32.777,8.7,4],[-301.9,-478.3,33.8477,7.6,1],[-289.5,-479.3,34.8393,9.2,1],[-281,-481.5,35.2878,9.9,10],[-250.8,-477.3,37.216,5.9,2],[-240,-478.5,37.8511,9,8],[-224,-477.7,38.26,7.2,1],[-213.8,-481.7,38.7809,6.9,4],[-160.3,-482.5,38.4786,9.8,3],[-145.4,-481.1,37.6602,7,7],[-116,-476.7,35.4627,9.5,0],[-104.3,-478.5,34.7,8.6,9],[-48.8,-478.7,28.7423,7,3],[-35.7,-481.8,27.3502,8.1,8],[-23.8,-477.7,25.5013,7.5,4],[-12.2,-480.5,24.2394,7,2],[6.4,-478,21.6355,9,11],[15.5,-480.2,20.6293,8.5,8],[31.1,-476,18.4087,9,11],[60.1,-480.1,15.3501,7.4,10],[69.8,-477.8,14.2695,7.7,1],[85.6,-476,12.7004,6.8,7],[96.9,-477.1,11.8562,9.2,2],[113.2,-477.7,10.6813,9.8,4],[122.5,-476.9,10.1378,10,0],[138.5,-480.7,9.3782,8.6,1],[151.5,-482.2,8.9832,9.8,4],[161.4,-476.6,8.6464,9.4,2],[177.4,-480.2,8.6618,8.2,2],[193.8,-480.3,8.7898,7.9,7],[203.5,-481.1,9.0625,6.2,6],[217.6,-476.5,9.5832,7.9,2],[268.3,-476.7,13.4371,7.9,8],[282.9,-480.7,14.9611,6,3],[295.5,-476.7,16.5607,7.1,9],[314.1,-476.4,19.1539,6.5,11],[322.5,-477.8,20.1772,7.8,11],[337.4,-476.6,22.5932,5.8,10],[353.1,-481.6,24.5068,9.3,11],[392.7,-481,30.603,8.2,6],[404.6,-476.7,32.7735,9.7,2],[431.2,-476.1,36.3894,9.5,6],[444.1,-480.3,37.2828,7.2,1],[461.6,-482.1,38.6404,5.8,5],[473.1,-482.2,39.4573,9.1,6],[487,-477.9,40.8127,5.8,11],[496.7,-481.5,40.6126,6.2,8],[511.3,-476.9,41.6091,8.8,7],[525.8,-482,40.7019,7.5,8],[537,-481.8,40.4893,7,11],[552.8,-481.5,39.659,8.8,5],[563,-478.4,39.4801,9.7,4],[577.8,-480.6,37.6764,8,11],[590.1,-479.6,36.6276,8.3,11],[603.3,-476.3,35.3855,10,10],[616.2,-476.3,33.7558,7.8,1],[634.3,-478.2,30.7506,9.1,2],[644,-477,29.4727,8.7,5],[661.4,-479.4,26.3951,8.3,9],[672.1,-478.9,24.8121,6.3,11],[684.1,-477.4,22.9768,7.1,1],[701.6,-476.2,20.3469,8.1,3],[712.6,-479,18.4133,7.8,11],[724,-482.4,15.9876,7.9,11],[736.8,-477,10.8664,6.4,8],[753,-479.2,-.07,8.9,11],[-653.2,-464.1,3.7321,6.8,1],[-642.7,-469.2,3.9493,9.6,5],[-627.7,-464.5,5.031,8.2,6],[-614.6,-463.3,5.8619,8.1,11],[-587.7,-466.5,7.4563,7.4,8],[-481.7,-467,16.928,10,1],[-464.1,-468.1,18.6254,9,3],[-453.5,-468.8,19.6388,8.3,11],[-438.4,-465.8,21.6194,6.1,3],[-427.9,-462.8,23.1052,9.2,8],[-411.6,-464.7,24.5713,7.2,2],[-396.5,-464.5,26.1201,8.3,10],[-387.7,-464.4,27.0537,6.2,8],[-371.1,-465.8,28.4993,9.1,5],[-344.8,-469.2,30.6881,10,3],[-328.4,-465.3,32.375,8.5,0],[-320.7,-467.8,32.8351,7.2,0],[-263.6,-466.3,36.5474,9,7],[-251.5,-465.3,37.0407,8.1,7],[-236.4,-468,37.666,9.1,4],[-222.4,-465.6,37.8437,8.8,2],[-213.2,-465.1,37.9244,7.7,1],[-142.6,-468,36.4276,7.5,5],[-128,-462.7,34.7728,8.5,11],[-119.2,-466.8,34.6955,7.6,8],[-106.4,-467.1,33.7381,6.2,5],[-49.2,-465.2,27.4676,9.6,8],[-34.4,-467,25.86,9.4,2],[-23.6,-467.3,24.5937,7.6,1],[-9.1,-466.6,22.6784,8.1,2],[2.7,-467.2,21.306,8.6,6],[16.5,-465.2,19.3761,6.8,5],[32.3,-464.6,17.4843,6.6,4],[59.7,-468.2,14.8231,7.7,7],[68.2,-465,13.7757,9.6,6],[84,-467.7,12.4851,9.3,4],[97.8,-464.7,11.2582,6.9,2],[107.6,-468.9,10.7541,9.3,2],[123.6,-462.7,9.647,6.7,11],[137.4,-462.9,9.0765,9.9,11],[149.6,-464.9,8.7899,6.6,0],[160.8,-463,8.4776,9.6,4],[179.2,-464.5,8.556,9.7,0],[194,-463.8,8.7836,6.7,1],[204,-465.9,9.0978,6.5,7],[214.4,-466.6,9.4239,8.4,2],[244.9,-465.6,11.2966,8.4,3],[259.1,-466.8,12.666,6,0],[268.2,-465.2,13.497,7.7,7],[286.9,-469.1,15.8045,10,2],[294.6,-464.3,16.5659,8.1,6],[312.7,-464.2,19.0895,9.4,8],[336.2,-466.6,22.7239,7.2,0],[354.5,-466.7,25.9534,6.8,5],[362.8,-462.6,27.5448,6.2,1],[377.7,-464.1,29.8481,8.5,1],[402.6,-468.4,33.3918,8,4],[432.6,-465.7,37.8019,8.3,10],[443.4,-466.8,38.8918,6.2,9],[455.2,-464.4,40.4399,8.6,7],[469.2,-463.8,41.5945,6.3,3],[488.2,-468.4,42.1873,8.4,7],[497.3,-466.1,42.7675,8.5,11],[511.3,-463.1,43.4164,6.6,6],[524.8,-463.6,43.194,8.3,9],[536.2,-464.7,42.8519,8.7,1],[553.5,-464.8,41.8578,6.2,11],[567.4,-465,40.7597,6,5],[576.7,-462.7,40.0716,6.6,1],[591.5,-468.3,37.8519,6.7,0],[604.4,-463.5,36.6631,9.3,3],[620.5,-467.1,34.1079,6.9,11],[635.3,-464,32.1013,8,3],[646.7,-464.1,30.2287,8.5,5],[659.5,-465.7,27.9955,5.8,8],[672.1,-468.1,25.7134,7.8,5],[684.1,-462.9,24.0537,8.5,10],[697.7,-463.1,21.7993,8.6,4],[712.8,-468.9,19.0989,7,3],[729.5,-468.4,14.4045,8,5],[736.7,-462.8,11.4463,9.4,1],[752.2,-463.2,-.07,7.9,5],[-654.7,-449.6,4.3224,7.6,1],[-625.3,-452.3,5.9302,9,0],[-601.1,-455.2,7.4187,9.3,10],[-588.4,-450.3,8.6631,8.8,0],[-547.2,-454.6,11.9693,7,6],[-505.2,-450.1,16.6407,6.8,7],[-490.4,-451.6,18.05,7,4],[-478.7,-450,19.4728,7,11],[-465.9,-449.4,20.9362,8.3,11],[-449.2,-452.6,22.2642,5.9,9],[-442,-452.1,23.0836,8.8,4],[-413.2,-453.1,25.8343,7.5,8],[-397,-453.2,27.4572,9.6,9],[-374,-454.2,29.5246,8.1,10],[-355.6,-452.5,31.1444,8.1,8],[-345.7,-454.1,31.8257,6.8,7],[-331.5,-453,32.7858,8.7,8],[-317.5,-452.1,33.8571,9.4,4],[-278,-453.2,35.6787,7.9,1],[-267.5,-450.1,36.2149,8.3,10],[-248.1,-451,36.4993,9.1,8],[-209.3,-453.4,36.9054,6.2,4],[-160.2,-453.6,35.5172,9.3,4],[-133.3,-453.8,33.9593,6.9,2],[-119.4,-451.1,32.4974,8.1,8],[-51,-453.9,26.1566,8.1,2],[-37.3,-452.7,24.4561,9.5,1],[-22.1,-450,22.3164,8.7,11],[-9.5,-452.6,21.2142,9.9,3],[2.1,-449.3,19.4489,9.1,10],[19,-454.6,18.1097,8,11],[32.7,-452.4,16.3627,7.7,3],[44.7,-451.3,15.0541,6.9,4],[57.3,-449.3,13.6362,6.5,6],[80.8,-451.8,11.7754,8.6,5],[97,-451.8,10.6873,8.8,2],[111.3,-452.6,9.8141,8.2,6],[124.4,-451,9.1968,9.1,10],[134.8,-452.8,8.7761,6.4,9],[149.1,-453.3,8.5795,6.3,0],[161.8,-450.9,8.2631,7.9,5],[175.7,-455.8,8.491,8.3,1],[189.9,-451.1,8.5664,8,0],[206.7,-449.4,9.0552,6.6,2],[215.7,-449.2,9.3425,7.6,1],[247,-449.8,11.003,7.1,4],[260.1,-451.6,12.1922,8,9],[287.3,-453.9,15.3403,9.1,3],[295.5,-451.2,16.2541,6.1,6],[310.7,-452.1,18.4476,9.5,2],[376.6,-451.8,30.5272,7.9,3],[401.7,-453.6,34.5836,9.1,1],[419.2,-451.5,37.3836,9.2,4],[445.2,-450.5,40.8347,9,6],[455.7,-453,41.7147,8.2,6],[472.3,-449.9,43.4179,6.5,0],[486.5,-454.3,43.775,9.2,8],[498.7,-450.6,44.6582,6.1,10],[511.1,-453.9,44.5179,8.7,0],[528.1,-453.5,44.3254,8.9,0],[539.4,-455,43.7828,9.7,9],[553.5,-450,43.5194,6,6],[566.6,-451.5,42.3515,5.9,6],[581.8,-453.2,40.5858,6.2,7],[591.7,-453.8,39.3716,6.7,8],[605.8,-455.8,37.2037,6.5,9],[616.9,-452.9,35.9943,6.2,4],[630.8,-455.2,33.5475,7.7,4],[646,-452.3,31.3642,8.5,4],[661.1,-450.7,28.8534,8.1,0],[674.6,-455.4,26.191,8.1,2],[688.7,-454.1,23.8239,9.4,7],[698.5,-451,22.3873,8,4],[710.3,-449.2,20.5134,6.8,5],[723.9,-455,17.4366,6,2],[740.3,-450.2,10.2037,9.7,10],[751.7,-454.5,-.07,6.2,4],[-705.9,-437.3,2.2888,7.8,2],[-666.2,-439.6,4.1545,6.2,2],[-653.9,-439.6,4.797,6.5,10],[-641.3,-441,5.4627,7,3],[-623.5,-437.4,6.9,7.3,4],[-614.8,-437.2,7.5631,10,5],[-600.4,-440.3,8.4951,6.8,11],[-555.9,-439,12.7088,7.7,0],[-544.6,-438.8,13.8331,7.5,0],[-502.6,-440.7,18.1444,9.2,10],[-495.5,-440.6,18.9272,8.9,1],[-476.7,-437.8,21.3907,6.3,9],[-466.5,-437.9,22.4795,6.6,6],[-451.5,-441.2,23.5821,6.5,10],[-411.5,-439,27.8933,6.1,10],[-401.4,-440.9,28.5706,9.2,5],[-369,-440.3,31.3157,6.6,10],[-318.9,-439,34.3515,6.7,2],[-305.6,-438.8,34.9194,7.4,10],[-288.2,-436.7,35.3239,9.3,8],[-274.7,-438.5,35.7806,6.8,1],[-237.6,-437.1,35.7881,7.6,7],[-208,-437.9,35.359,8,4],[-160.5,-441.3,33.9392,8.3,8],[-143.5,-436.8,32.1101,9.3,0],[-128.2,-442,31.8828,6.2,4],[-114.6,-436.2,29.8433,8.5,8],[-77.6,-439.1,26.8731,9.9,5],[-66.9,-441.5,26.1351,6.6,8],[-47.8,-437.5,23.5258,6.5,2],[-38.9,-437.5,22.5258,9.1,11],[-20.6,-438.8,20.7515,8.8,5],[-8.6,-441.1,19.7,9.9,0],[.3,-438,18.3403,6,1],[14,-436.8,16.7832,9.7,2],[27.3,-441.9,15.941,9,11],[46.2,-439.8,13.8175,8.1,5],[53.5,-440.8,13.2045,7.1,7],[73,-439.3,11.4354,7,5],[83.2,-438.7,10.5944,6.1,3],[100.1,-438,9.3836,9.3,11],[111.3,-440.1,8.9988,9.5,1],[122,-441.1,8.6662,9.6,3],[137.1,-439.2,7.9239,8.7,5],[153.4,-439.8,7.75,6.5,10],[161.3,-439.5,7.6187,6.4,5],[176.3,-438.8,7.6623,8.1,0],[189.4,-436.1,7.4444,6.4,7],[203.6,-439.7,8.3228,7.5,2],[217.1,-439.6,8.6664,7.5,1],[246.7,-436.5,9.2646,8.5,8],[284.2,-439.4,13.4888,9.4,3],[295.6,-437.7,14.3265,8.4,10],[378.9,-440.7,30.841,8.7,1],[441.9,-441.8,41.2254,6.3,3],[455.5,-437.8,43.1318,6.8,3],[469.4,-439.1,44.1965,6.5,6],[482.2,-438.8,45.2157,6.8,0],[499.6,-440.6,45.7366,9.4,0],[513.1,-436.4,46.2821,8.4,1],[523.5,-437.2,46.0642,6.2,5],[537.4,-436.4,45.7739,9.5,0],[550.4,-437.5,44.9,9.8,2],[564.9,-438.3,43.7813,10,10],[576.7,-437.6,42.5836,9.5,6],[591,-437,41.0067,7.7,1],[603.4,-437.6,39.197,6.7,7],[620.9,-438,36.531,8.7,5],[635,-439.9,34.1539,7.6,6],[648,-439.2,31.9735,9.3,8],[662.2,-441.5,29.3716,6.8,1],[669.4,-437.1,28.3101,8.1,8],[686.7,-436.9,25.1795,6.5,6],[702.2,-439.6,22.3422,6,10],[712,-439.6,20.6966,6.7,7],[725.6,-440.1,17.2549,6.6,8],[741.3,-439,10.1201,8.4,3],[753,-442.3,-.07,6.5,0],[-707.7,-424.3,2.5514,5.9,0],[-690.1,-426.8,3.3985,6.2,4],[-681.1,-423.1,3.9791,6.4,10],[-666.7,-422.5,4.7694,8.6,0],[-640.6,-427.5,6.2284,9.4,3],[-601.1,-427.5,9.491,7.8,4],[-574,-426,12.2302,8.2,7],[-561,-427,13.3859,8.7,11],[-530.6,-422.5,17.3075,8.4,8],[-517.1,-429.1,18.1011,6.9,8],[-493.1,-423.7,21.6149,6.2,6],[-480.4,-427,22.5515,7.9,9],[-466.3,-427.2,24.0981,9.4,1],[-454.7,-428.5,25.1451,7.8,0],[-399.8,-424.1,30.9351,9.6,3],[-385.9,-427.3,31.4617,6.1,7],[-358.1,-425.2,33.3746,9.8,5],[-347.8,-426,33.9892,9.6,6],[-329,-422.9,34.7347,10,7],[-320.6,-426.5,34.9451,9,10],[-306.9,-427.9,34.9832,6.4,11],[-290.1,-428.5,35.4041,7.5,0],[-281.2,-427.4,35.3168,9.6,8],[-200.4,-427.5,33.8297,8.5,9],[-183.5,-427.3,33.1351,9.2,7],[-141,-426.3,30.2276,6.6,7],[-133.2,-423.7,29.2687,9.4,6],[-118.6,-426.2,28.4806,9.7,11],[-101.9,-422.7,26.4843,6.8,8],[-89.8,-428.9,26.3821,6.9,8],[-78.8,-426.4,24.9045,7.5,3],[-63.3,-424,23.0067,7,4],[-47.7,-426.4,21.7865,8.9,1],[-37.1,-424.5,20.4168,6.3,0],[-22.7,-428,19.4261,7.5,1],[-10.4,-427.3,18.1507,7.9,10],[2.4,-424,16.3683,9.2,8],[16.4,-423.2,14.9608,5.9,9],[29,-425.1,13.9026,7.4,9],[40.3,-426.6,13.0164,8.2,4],[55.6,-426.5,11.5302,6.5,11],[71.4,-424.8,9.9978,6.4,3],[84.2,-429.1,9.4884,6.3,6],[99.2,-423.6,7.8858,9.4,5],[108.6,-425.2,7.4977,7.6,4],[122.6,-428.1,7.2347,8.6,11],[134.4,-425.1,6.4578,9.8,11],[151.3,-429,6.5321,5.9,8],[160.9,-426.2,6.0817,6.1,11],[175.6,-423.1,5.6683,9.4,8],[190,-426.7,6.2213,8.7,9],[206.8,-428,6.6284,6.5,8],[215.8,-422.6,6.0396,7.4,9],[245.6,-424,7.0739,7.4,6],[260.9,-424,7.769,9.6,2],[282.2,-424.6,9.494,9.8,11],[300.3,-426.7,11.8171,7.8,4],[365.2,-424.3,20.6843,8.5,6],[379.5,-426.1,25.5604,9.8,1],[446.6,-424,43.0481,7,5],[460.9,-423.6,44.6037,9.4,11],[472.5,-426.7,45.3773,6.3,8],[482.3,-423.1,46.3914,9.3,6],[500.2,-423.1,47.1261,8.2,3],[510.1,-428.2,46.9694,9.3,4],[525,-428.5,46.7235,7.2,7],[537,-428.7,46.4026,8.4,4],[555.6,-425.2,45.5075,6.5,4],[565.4,-428.1,44.4866,6.2,9],[578.1,-426.6,43.1769,6.2,7],[593.5,-428.7,41.2004,8.2,6],[605.8,-424.8,39.6724,8.1,4],[617.5,-425.4,37.8994,8.6,10],[632.9,-423,35.4562,9.1,5],[649.2,-426,32.4772,10,5],[659.4,-425.8,30.6243,7.9,5],[669.8,-423.1,28.9146,7.9,0],[688.7,-422.9,25.3981,9.5,1],[698.3,-428.3,23.4668,8.6,9],[710.6,-427.6,21.3384,6.8,5],[728.1,-422.8,16.6373,8,2],[736.8,-424.1,12.4384,7.2,11],[751.9,-426.5,-.07,7.7,9],[-709.8,-414.1,2.6004,6.1,9],[-690.6,-415.4,3.7233,8,3],[-681.5,-413.3,4.2774,8.1,7],[-663.7,-409.9,5.5454,7.6,7],[-639.5,-410.8,7.2609,7.9,8],[-545.3,-414.9,16.464,9.1,8],[-532.4,-415.4,17.9552,6.3,8],[-520.3,-413.9,19.6474,7.7,8],[-476.1,-412.3,25.1913,7.7,0],[-465.1,-413.2,26.2878,9.5,7],[-399.6,-411.9,32.5135,8.9,5],[-387.7,-415.3,32.9,8,9],[-370.3,-411.8,34.1994,8.7,2],[-343.5,-412,35.1084,7.5,6],[-333.5,-413.9,35.27,5.9,0],[-316.8,-409.4,35.5899,6.5,0],[-304,-412.7,35.5856,6.6,5],[-278.3,-415.7,35.3741,8.9,9],[-266.5,-414.5,35.077,10,6],[-254.6,-411.9,34.5909,8.6,0],[-234.9,-412.1,33.831,6.2,2],[-156.3,-410.6,28.9375,9,8],[-141,-414.7,28.4084,7.2,0],[-133.1,-414.9,27.8003,9.6,4],[-114.4,-410.3,25.4727,7.5,7],[-102.2,-413,24.867,7,4],[-89.6,-409.8,23.1403,6.2,6],[-74.2,-413.5,22.3506,8.2,0],[-61.1,-410.8,20.6449,8.4,2],[-47.1,-413.5,19.7393,9.5,0],[-33.8,-411.1,18.0438,6.8,7],[-25.8,-411.4,17.1594,8.4,2],[-9.7,-415.5,16.3158,9.3,8],[4.9,-411.1,13.77,6.2,2],[15.1,-410.3,12.6147,7.3,9],[27.7,-415.6,12.8251,6.3,9],[40.4,-409.1,10.1797,7.9,4],[56.1,-414.5,10.0518,7.4,9],[68.5,-414.2,8.9325,9.5,3],[83.9,-409.1,6.9257,7.3,8],[99.5,-412.2,6.4407,6.2,5],[111.4,-414.5,6.1719,8.5,5],[123.9,-415.4,5.7749,8.8,3],[138.7,-409.5,4.552,8.8,8],[151.3,-409.1,4.2297,6.6,6],[160.8,-413.4,4.5693,7.6,0],[179.9,-409.2,3.9557,9.5,8],[191.5,-411.5,4.1658,6.2,9],[200.8,-415,4.746,6,5],[218.3,-411.4,4.2321,6.2,6],[229.2,-411.4,4.4315,9.9,1],[246.8,-413.8,5.2019,8.8,9],[260.8,-410.7,5.0683,8.2,3],[272.4,-410.6,5.3701,9.1,3],[287.3,-410.4,6.3458,7.3,0],[296.5,-414.2,7.9517,8.6,5],[309,-412.6,8.4652,8.8,1],[321.6,-413.6,9.8126,10,0],[335.2,-414.3,11.3069,8.1,8],[352.6,-413.2,13.2354,9.7,11],[362,-411.6,14.732,9.8,2],[379.4,-412,19.333,8.1,1],[392.7,-410.1,22.9805,7.5,7],[406.9,-414.8,30.4764,9.5,1],[418.1,-409.5,31.8671,9.9,4],[434.1,-413.7,39.6706,9.3,5],[442.6,-414.1,41.376,9.6,11],[460.2,-412.2,44.612,6,11],[474.5,-411.1,45.7449,7.8,7],[486.5,-409.2,47.0314,8.4,4],[497.5,-414.7,47.5484,8.4,6],[514.3,-409.2,48.0527,6.3,11],[523.9,-413.8,47.7578,9.3,5],[540.7,-412.4,47.2322,7.4,6],[550.1,-411.6,46.6599,8.5,3],[564.1,-410.5,45.6641,7.6,8],[575.8,-413.4,44.2675,6.5,2],[591.2,-411.6,42.4901,9.1,11],[608,-409.4,40.1113,9.2,10],[616.2,-412.1,38.7944,6.2,8],[632.2,-410.7,36.1045,8.8,6],[648.2,-409.6,33.3118,7.5,11],[660.3,-410.2,31.0863,9.2,6],[671.5,-409.8,29.0341,7.7,9],[685.4,-414.1,26.3603,6.5,10],[700.5,-409.5,23.6695,7.1,1],[713.6,-410.9,21.344,5.9,10],[723.9,-415.2,18.8508,9.6,2],[738.1,-411.2,12.0837,8.1,7],[752.9,-415.5,-.07,9.9,2],[-719.9,-396.1,2.2472,9.2,5],[-705.7,-396.4,3.3064,8.2,1],[-690.5,-395.7,4.3099,6.2,5],[-681.9,-398,4.7951,7.2,10],[-663.5,-402,5.8618,6.3,0],[-651.6,-399.2,6.9191,6.2,5],[-638.3,-395.8,8.1638,9.5,2],[-602.4,-396.8,11.7162,9,5],[-547.8,-398.6,18.0929,9.2,11],[-534.4,-400.8,19.4766,7.6,6],[-503.2,-396.4,24.1647,6.6,1],[-422.7,-401.2,32.2085,8.6,1],[-413.4,-399.1,33.2093,6.5,3],[-401,-399,34.1899,7.2,3],[-382.7,-397.7,35.2146,6.2,11],[-347.7,-397.5,36.3491,7.6,10],[-333.4,-401.6,35.9175,8.6,8],[-318.9,-395.7,36.3788,7.1,4],[-304.2,-397.3,35.8012,9.5,11],[-262.9,-396.3,34.3461,8.9,11],[-253.9,-399.5,33.8255,8.8,6],[-237.1,-397.9,32.9378,7.5,4],[-200.1,-396.5,30.2022,8.1,3],[-158.5,-397,27.0461,7.3,4],[-129.7,-398.7,24.8247,6.9,1],[-120.5,-397.7,23.836,8,10],[-106.3,-398.4,22.7341,9.9,0],[-93,-396.9,21.235,7.6,10],[-73.9,-399.5,19.9587,6,1],[-63.1,-397.2,18.6355,8.5,6],[-52.8,-401.7,18.3959,6,5],[-37.4,-396.6,16.2479,6.7,9],[-25.7,-399.7,15.4351,9.9,10],[-10.5,-399.2,13.0367,8.8,10],[4.5,-398.3,11.1668,9.8,9],[18.9,-396.2,8.6924,8.5,5],[30.4,-397.1,7.972,9.2,10],[42.9,-399.5,7.7892,6.1,0],[56.5,-396.7,6.0951,6.2,7],[69.7,-396.1,5.3692,6.2,10],[108.4,-399.9,4.112,9.2,8],[122.5,-401,3.9449,9.2,6],[138.1,-395.7,2.752,6.4,6],[148.2,-396.6,2.7192,6.9,7],[167.2,-399.3,2.7789,6.6,1],[177.8,-400.2,2.8175,8,10],[193,-400,2.6846,8.8,6],[205.2,-396.8,2.1405,9,8],[216.8,-396.4,2.0635,8.5,11],[228,-398.5,2.2031,8.3,10],[242.6,-400.8,2.7027,9.5,9],[261,-397,1.9466,9.5,11],[269,-398.6,2.5778,9.4,7],[287.3,-398.6,2.987,9.6,10],[297.7,-402.1,4.4963,8.8,8],[311.8,-402.3,5.0801,9.7,5],[324.1,-398.6,4.597,6.2,6],[335.4,-400.6,5.5963,7.2,6],[349.5,-401.8,7.7047,8.2,9],[363.1,-399.7,9.7084,6.9,0],[377.3,-400.6,13.6007,7.3,4],[394.8,-396.5,16.7819,6.5,7],[404.8,-398.4,21.1717,6.5,7],[417.1,-397.3,24.742,9.7,6],[432.4,-401.2,32.6615,8.9,8],[445,-401.1,36.8972,8.4,2],[456.6,-396.1,37.606,8.9,7],[488.5,-396.1,46.1748,9.7,7],[499.2,-401.7,48.0077,8.4,11],[514.8,-397.8,48.3887,8,9],[528.7,-401.3,48.1075,8.5,9],[538.7,-398.7,47.8213,6.4,3],[551.6,-399.5,46.9279,8,4],[563.8,-398.2,46.0663,8.9,6],[582,-396.4,44.0829,6.9,10],[592,-399,42.7512,7.8,1],[602.6,-397,41.2686,9.3,6],[619.5,-400.5,38.561,7.6,3],[631.9,-398.6,36.4352,8.5,9],[642.9,-396.4,34.5972,8.7,7],[657.4,-399.5,31.8223,8.3,10],[674.2,-398.9,28.7345,7.4,11],[684.7,-396.5,26.8204,8,1],[697.8,-399,24.3498,6.6,0],[711.9,-398.5,21.8337,6.6,11],[725.9,-401.6,18.0725,6.5,4],[742.9,-398.3,9.8394,7.4,1],[755.1,-401.7,-.07,8.3,10],[-722.7,-382.8,2.2345,6.9,1],[-705.7,-383.2,3.581,6.3,2],[-690.8,-386.1,4.5869,8.2,1],[-679.7,-384.1,5.3657,5.8,6],[-664.4,-384.6,6.4799,5.9,11],[-652.7,-385.7,7.391,6.7,3],[-561.3,-385.9,17.6357,9.2,6],[-441.5,-385.1,32.8179,6.3,10],[-423.6,-386.1,34.2403,9.1,1],[-410.2,-385.9,35.2642,8.2,11],[-397.5,-386.3,35.93,5.9,6],[-382.4,-387.4,36.4979,7.3,5],[-374.9,-386.1,36.8925,7,11],[-361.3,-386.1,37.0784,8,5],[-345.3,-388.7,37.0313,8.8,8],[-333.9,-386.5,37.0448,6.2,8],[-315.9,-384,36.6399,9.2,3],[-306.1,-388.9,36.256,8,10],[-275.7,-388.5,34.8724,9.1,9],[-262.3,-384,33.7791,9.9,11],[-254.5,-382.5,33.1657,7.6,4],[-234.8,-382.3,31.5228,6.1,5],[-195.5,-386.8,28.758,8.1,6],[-106.5,-383.6,20.3183,8.9,9],[-89.2,-382.5,18.5746,9,10],[-78.1,-386.4,18.1604,7.6,4],[-66.7,-388.4,17.4739,9.4,3],[-47.9,-386.5,15.5683,7.4,4],[-33.9,-382.4,13.7504,5.8,11],[-26.3,-383.6,13.0806,7.9,1],[-12.6,-384.8,11.0201,7,8],[5.2,-388.2,9.0522,7.2,0],[16.7,-383.5,6.6149,7.2,7],[26.9,-382.4,5.1209,8.7,9],[363,-387.9,-.07,7.4,2],[376.4,-382.3,5.7037,8.2,9],[393.9,-382.5,9.6299,6.9,9],[404.6,-382.8,12.7761,5.8,4],[415.6,-383.8,16.8567,9.2,1],[429.3,-382.6,20.7127,6.3,1],[445.9,-385.2,28.2261,8.1,10],[461.2,-383,32.264,6.2,9],[485.9,-385.2,42.75,6.1,5],[499.1,-388.1,46.3287,8.7,8],[510.1,-384.1,46.4239,8.6,5],[526.3,-383.4,47.1907,7.1,10],[538.4,-388.1,48.1015,9.1,7],[549.9,-387.3,47.3172,7.8,9],[565.3,-388.5,46.1231,6.6,0],[581.4,-387.5,44.3097,6.6,4],[590.4,-386.9,43.206,7.4,2],[609.1,-384,40.4384,9.2,5],[617.8,-384.8,39.104,8.1,10],[635.3,-387,36.0567,9.8,4],[643,-386.8,34.6888,6,1],[661.2,-385.9,31.2933,8.5,4],[671.8,-385.3,29.3112,6.8,4],[685.7,-388.1,26.7388,8.3,2],[698.1,-385.1,24.4254,7.5,11],[709.9,-387.4,22.3291,6.7,6],[729.5,-384.5,16.4642,9,8],[736.9,-384.4,12.8466,7.2,2],[752.5,-386.2,-.07,7.6,7],[-708.3,-373.6,3.6319,9.3,4],[-694.1,-374,4.6892,6.2,7],[-548.5,-369.9,20.9861,7.2,9],[-529.6,-369.5,23.7336,7.2,2],[-489.1,-369.2,29.5071,5.9,9],[-463.4,-369.8,32.5634,9.9,6],[-437.4,-372.5,34.8612,7.7,4],[-422.2,-373.7,35.9239,6,9],[-414.5,-370,36.8955,7.5,4],[-357.9,-372.1,38.1866,7,6],[-342.7,-370.3,38.2239,9.1,0],[-331.2,-373.7,37.5978,9.9,6],[-302,-375.3,36.2705,6.9,3],[-276,-369.8,34.3451,8,4],[-263.5,-374.7,33.597,9.1,10],[-251.4,-373.3,32.4082,9.2,3],[-209.5,-369.2,28.1987,7.6,0],[-197.1,-369.8,26.9078,6.5,10],[-184.3,-374.9,26.3149,8.6,7],[-170,-372.4,24.5429,7.6,8],[-160.2,-374,23.8892,9.5,1],[-119.4,-373.3,19.856,6.4,11],[-104.8,-369.5,17.9627,6.3,8],[-92.7,-374.5,17.7071,6.4,9],[-75.8,-372.7,15.9269,6.7,6],[-61,-369.6,14.2489,6.9,9],[-52.7,-374.2,14.1974,9.4,3],[-34.6,-369.5,11.8865,7.7,8],[-23.4,-369.6,10.4284,5.8,1],[-7.8,-374.8,8.3828,8.9,0],[2.7,-371.2,6.2108,9,6],[19.4,-375.4,4.8418,9.5,8],[32.9,-372.1,3.1067,9.6,10],[483.9,-371.1,32.5974,9.3,4],[500.6,-373.3,39.1142,7.2,10],[510.1,-371.1,39.8754,9.3,11],[522.2,-371.5,43.6888,5.9,0],[537.8,-369.2,44.7254,9.7,3],[551.5,-373.9,47.0097,9.9,11],[562.4,-373.6,46.2239,6.8,7],[580.9,-374.6,44.2213,8.9,8],[593.3,-372.9,42.6164,5.9,9],[608.8,-368.9,40.2582,7.6,6],[617.8,-370.2,38.8861,7,5],[630.5,-373.6,36.7489,6.3,0],[648.7,-372.7,33.4888,9.6,4],[662.3,-372,30.9843,6.2,5],[673.5,-373.4,28.9052,10,6],[689.5,-375.5,25.9358,6.5,1],[701.9,-373.5,23.6582,6.2,11],[714.3,-371.1,21.4194,7.2,5],[726,-371.8,18.0746,6.1,2],[741.1,-375.3,10.7597,5.9,5],[753.7,-371.8,-.07,6.9,6],[-709,-360.3,3.7404,9.8,7],[-667.3,-360.4,7.131,9.6,5],[-650.2,-361.6,8.6174,6.8,5],[-556.9,-356.1,20.8805,7.3,4],[-548.7,-359.8,21.8225,6,0],[-477.4,-358.8,32.1546,6.3,5],[-466.8,-360.4,33.2645,7.5,6],[-439.3,-359.2,36.2469,6.8,11],[-427.5,-360.8,37.1535,8.5,2],[-412.2,-357.7,38.3778,8,11],[-356,-360.8,39.1702,7.8,1],[-345.3,-357.8,39.0014,7.7,0],[-331.2,-359.8,38.3958,7,9],[-316.1,-355.8,37.5529,9.4,0],[-303.1,-357.4,36.6615,6.1,3],[-293.8,-356.1,35.9301,7.1,7],[-280.4,-360.9,34.74,6.7,2],[-267.9,-355.8,33.423,8.3,10],[-211.5,-358.7,27.3966,6.4,8],[-197.3,-360.7,26.0506,9.3,9],[-186.8,-357.4,24.5425,8.4,2],[-145.8,-357.5,20.1906,7.3,6],[-127.7,-357.4,18.3491,9.8,5],[-116.5,-358.1,17.3934,7.4,4],[-105.7,-360,16.6481,6.1,4],[-91.2,-360.4,15.4546,6.2,6],[-80,-359.3,14.3712,7.3,6],[-63.4,-361,13.2303,7.5,4],[-50.1,-357.1,11.6169,8.4,1],[-40,-361.4,11.2348,7.5,5],[-25.2,-358.6,9.3754,8.8,6],[-12.3,-360.5,7.1036,9.4,11],[3.7,-360.9,4.4315,8.4,8],[16.6,-358.6,2.6966,7.1,0],[469.4,-360.5,20.5165,9.7,8],[482.2,-356.6,22.1916,8.3,4],[497.2,-359.3,28.9448,8.1,5],[514,-355.6,31.6698,8.6,9],[523.1,-361.2,38.3403,6.2,11],[537.1,-361.5,42.4843,10,11],[553.7,-359.2,43.0417,6.5,1],[568.4,-361.5,44.9557,9.6,1],[580.1,-356.5,42.3975,6.1,10],[593.7,-356.6,41.9088,8.4,0],[607.1,-356.9,40.1376,7.4,7],[616.2,-356,38.7086,6.4,1],[632.5,-355.8,35.9135,8.2,7],[647,-355.8,33.3778,7.4,1],[658.8,-359.4,31.3763,9.3,3],[671.8,-361.6,29.0897,9.6,8],[685.5,-361.7,26.5371,8.4,6],[698,-358.5,24.1404,8.7,5],[714.7,-362.1,21.2581,6.8,5],[729.2,-358.1,16.42,8.9,3],[738.9,-358.3,11.7163,8,0],[753.6,-361.4,-.07,7.3,1],[-719.5,-346.3,2.9682,7.6,2],[-709.5,-345.9,3.9464,9.9,0],[-690.4,-343.1,5.6775,9.8,6],[-682.6,-345.3,6.2766,7.7,5],[-668.8,-346.3,7.3573,7.5,10],[-650,-342.9,9.3357,9.4,10],[-636.9,-343.7,-.07,5.9,9],[-559.6,-348.3,20.9715,6.5,4],[-478.3,-346,33.2478,5.8,5],[-467.6,-348,34.3765,9.5,5],[-453.5,-345.4,36.2207,7.2,0],[-436.2,-347.9,37.5634,8.8,2],[-399.7,-342.3,40.2674,8.4,4],[-384.9,-343.2,40.3596,8.2,4],[-343.4,-347.6,39.3775,8.3,6],[-331.5,-345.1,38.7444,7.7,8],[-320,-348,38.092,5.8,4],[-305.9,-343.8,36.871,6.4,6],[-290,-348.5,35.4621,6.1,6],[-278.2,-343.3,34.0777,9.9,0],[-266.3,-345,32.8965,6.6,7],[-254.5,-348.3,31.4983,9.9,1],[-227.1,-347.5,28.2681,8.8,5],[-213.2,-343.4,26.3588,6.4,6],[-196,-345.2,24.2839,7,5],[-183,-345.9,22.8827,9.7,11],[-167.7,-342.8,20.7386,8.4,6],[-144.8,-347.8,18.8873,7.1,5],[-128,-347.2,17.1116,7.7,2],[-115,-342.2,15.2324,6.6,6],[-107.2,-342.4,14.5356,7.1,0],[-88.6,-344.5,13.2067,8.8,1],[-76.4,-346.3,12.4471,8,1],[-66.9,-348.7,12.0435,6.8,6],[-49,-342.6,9.776,7.6,11],[-36,-344.6,8.7989,9.3,5],[-20.7,-346.4,7.1791,6.6,3],[-8.2,-342.9,4.8342,9.6,8],[1.3,-342.7,3.231,9.8,8],[468.7,-347.4,11.4558,7.1,8],[487.6,-343.1,14.7123,9.4,1],[499.9,-342.2,17.9116,8.6,0],[514,-345.4,24.526,8.8,2],[525.4,-343.9,26.7933,8,8],[536,-347.9,32.7048,8.1,3],[550.9,-343.2,33.1585,5.9,9],[565.2,-343.3,35.6802,6,6],[580.8,-348.4,40.2285,8.7,11],[593.9,-346.7,39.3624,7.1,10],[602.9,-347.4,40.0806,7,5],[616.4,-343,38.0419,7.5,2],[634.4,-342.5,34.9839,9,5],[647.8,-342.6,32.6413,9.9,2],[658.7,-343.1,30.7115,7.7,1],[670.1,-343.3,28.6536,8.5,11],[686.6,-346.7,25.8263,9.7,9],[699.2,-344.9,23.476,7,2],[716.1,-348.4,20.6482,5.8,10],[740.7,-345.4,10.7465,8.1,0],[754.8,-348.4,-.07,8,11],[-720.3,-328.8,3.0437,6.5,5],[-703.7,-332.9,4.6433,5.9,9],[-693.2,-328.8,5.6444,7.5,3],[-681.3,-332,6.5978,9,1],[-664,-331.7,8.1683,8.7,4],[-639.7,-331.8,10.7299,6.2,9],[-624,-331,12.6254,6.4,10],[-562.5,-331.9,21.4511,8.7,5],[-548,-331,23.8165,9,3],[-480.7,-334.3,33.9183,6.8,11],[-467.4,-332.9,35.6082,7,2],[-450.7,-334,37.4254,8.6,1],[-424.4,-331.1,39.647,9.4,9],[-410.6,-332.5,40.3817,8.7,1],[-397.9,-330.7,40.8732,7.7,9],[-385.2,-331.7,40.9914,8.9,0],[-341.7,-331.1,39.7231,7.5,8],[-334.6,-334.8,39.328,6.7,6],[-320,-333.1,38.2556,8.9,1],[-308.1,-332.3,37.1097,5.9,3],[-292.9,-333.5,35.6045,7.1,4],[-280.2,-334.2,34.1675,6,9],[-214,-333.3,25.6279,7,3],[-196,-334.8,23.3826,8.7,8],[-182.3,-330.6,21.2418,9.1,3],[-160.4,-332.6,18.8328,8.9,8],[-145.5,-330.2,16.9698,7.9,9],[-116.5,-335.3,14.5549,7.2,2],[-102.8,-334,13.1672,8.1,2],[-89.6,-332.9,11.9276,6.9,10],[-79.7,-332.1,11.0358,6.7,10],[-66.9,-329.4,9.8582,6.5,7],[-52,-331.5,8.9021,7,10],[-35,-333.7,7.508,6.1,0],[-23.7,-335.2,6.3746,9.4,0],[-13.3,-334.1,4.7425,8.9,2],[5.5,-330.7,2.2455,9.4,1],[485.6,-332,-.07,9.6,8],[499.1,-329.3,-.07,8.8,10],[510.1,-334.4,15.7664,8.8,10],[522.9,-332.7,18.3627,6.6,9],[542.1,-334.1,24.6119,6.3,9],[549.8,-329.5,23.5448,8.4,7],[568.2,-331.3,29.1224,7.7,5],[579.9,-335.3,33.9735,7.5,11],[589.2,-332.9,34.3351,6.4,5],[607.7,-334.4,36.5664,6.9,0],[618.6,-330.4,35.923,8.1,10],[629.8,-332.5,35.1047,7.1,5],[648.2,-331.5,31.9765,6.9,7],[658.3,-330.5,30.1041,9.3,10],[670.4,-332.4,28.081,9.9,2],[685.9,-331.5,25.2813,9,5],[701.5,-333.5,22.6743,7.8,4],[716.3,-332.2,20.0806,9.2,9],[740.6,-330.8,10.4914,7.3,9],[750.9,-331.2,-.07,6.3,10],[-721.7,-319.7,2.9361,7.3,5],[-706,-317.4,4.5323,10,4],[-693,-318.9,5.7354,8.5,11],[-663.9,-316.2,8.3597,9.4,10],[-655.8,-319.3,9.1713,7.1,4],[-642.2,-318.4,10.6127,8.5,6],[-623,-318.8,13.0179,7.3,9],[-611.8,-319,14.4739,9.6,0],[-597.3,-321.9,16.4451,7.3,6],[-543.2,-320.6,24.9388,6,7],[-532,-318.1,26.8422,6.1,9],[-493.6,-316.1,32.8571,8.7,3],[-478.2,-315.6,34.9828,9,8],[-464.9,-321.8,36.3302,9.9,10],[-424.4,-321.1,40.0201,7.7,3],[-409.2,-319.5,40.7996,9,4],[-400.3,-321.4,41.1071,9.7,2],[-388.3,-318.4,41.2304,5.9,10],[-347.5,-319.1,40.2011,7.2,10],[-330.8,-317.1,38.8377,6.4,1],[-318.1,-321.1,37.8709,8.7,9],[-307.2,-317.2,36.6332,9.4,2],[-293.5,-319.4,35.2642,8.9,5],[-275.8,-321.8,33.0571,9.5,2],[-197.4,-319.2,22.1691,7.3,11],[-171.6,-319.2,18.8597,9.2,0],[-133.3,-315.5,14.1899,9.5,10],[-114.2,-320.5,12.8407,9.2,11],[-103.8,-317.4,11.5881,7,11],[-92.4,-318.2,10.7328,9.4,8],[-78.7,-320.8,9.8724,5.9,6],[-61.1,-318.4,8.4403,7.1,3],[-49.9,-319.5,7.6466,7,8],[-38.7,-319.4,6.6728,7.7,10],[-25.5,-320.1,5.4642,6.7,9],[-11.5,-317.3,3.7194,6.5,9],[.3,-318.6,2.209,9.8,7],[500.6,-320.9,-.07,7.6,2],[514.2,-321.8,8.9276,9.3,1],[525.3,-315.4,7.7146,7.7,8],[541.7,-317.8,13.7201,9.5,1],[553,-318.2,16.9358,9.3,3],[565.7,-317.4,19.4817,8.9,1],[578.1,-320.5,24.2295,6.7,5],[593.6,-320.4,27.4403,9.1,4],[602.9,-315.4,26.4549,7.1,0],[617.4,-319.1,30.4941,8.6,0],[634.3,-316.6,32.7647,7,8],[647.2,-318.9,31.0429,8.3,8],[659,-316.3,29.0049,6.9,1],[673.9,-319.7,26.6877,8.1,5],[685.6,-318.8,24.666,7.7,11],[696.4,-320.3,22.8399,8.6,4],[710.8,-319,20.4616,6,1],[740.6,-320.5,10.3377,7.3,11],[753.3,-318.9,-.07,9.1,9],[-705,-305.9,4.6618,6.6,11],[-693.6,-304.4,5.7366,7.5,9],[-663.5,-305.5,8.4571,7.3,8],[-655.1,-306.2,9.3373,7.6,5],[-637.6,-306.6,11.3007,6.8,7],[-625.6,-302.5,12.7925,7.7,3],[-609.5,-307.9,14.9918,9,1],[-600,-306.4,16.3276,8.2,1],[-582.9,-304,18.8545,9.2,1],[-547.5,-305.4,24.5597,7.9,7],[-531.6,-308.4,27.1604,6.4,7],[-493.8,-304.4,32.9657,9.6,7],[-480.3,-302.9,34.8041,6.6,4],[-468.5,-302.4,36.1858,8.1,10],[-454,-307.3,37.9489,8,9],[-436.1,-302.6,39.394,7.2,7],[-423.3,-305.6,40.3343,6.5,8],[-412.9,-303.4,40.7179,8.7,8],[-400.6,-307.9,41.2176,6.4,1],[-383.4,-303.5,40.8387,9.4,11],[-370.7,-308.1,41.1813,6.7,1],[-359.2,-308.2,40.7146,6.8,3],[-341.9,-304.3,39.4478,9,6],[-328.8,-307.8,38.5813,7.4,6],[-317.1,-304,37.206,6.4,7],[-305.1,-303.9,35.8993,9.3,0],[-293.8,-302.6,34.5265,7.7,0],[-275,-306,32.2231,6.8,4],[-222.6,-302.9,24.4668,8.4,10],[-171.9,-302.2,-.07,8.3,8],[-146.8,-303,14.5403,7.9,7],[-131.9,-307.3,13.2746,9.5,10],[-118.9,-303.8,11.7261,9.6,4],[-102.2,-302.7,10.1545,6.6,2],[-87.8,-308.1,9.3821,6,5],[-76.7,-306.6,8.456,8,1],[-64.1,-306.3,7.5896,7.2,10],[-47.3,-308.6,6.4868,7.3,4],[-37.2,-306,5.4712,8.5,4],[-25.7,-307.6,4.5828,9.6,6],[-11.5,-306.7,3.0228,6.7,3],[537.8,-304.2,-.07,8.8,10],[563.4,-306.1,12.0272,6.6,2],[581.2,-302.9,14.1698,9.9,6],[594,-303.2,17.6873,6.1,3],[605.2,-307.2,22.2306,9.3,10],[617.8,-303.2,23.3183,6.9,1],[631.5,-302.4,25.8469,9.1,7],[645.1,-304.2,29.3403,7.1,9],[659.4,-302,27.634,5.9,10],[675.6,-304.4,25.3914,7.4,10],[684.9,-306.8,24,8.4,3],[697.3,-302.3,21.6399,8.5,10],[712.7,-302.8,19.2582,6.1,10],[737.3,-308.4,11.3881,8.6,7],[752.6,-303.9,-.07,6.7,3],[-708.7,-293.6,4.2876,8.5,4],[-696.1,-291.6,5.5313,8,1],[-677.4,-292.6,7.078,6.6,5],[-667.2,-289,8.009,7.3,1],[-610.6,-291.3,14.7119,8.7,9],[-548.4,-295,24.2984,6.9,3],[-533.7,-290.4,26.6,8.3,1],[-519.5,-290.6,28.8276,9.2,2],[-503.7,-290.9,31.269,8.2,8],[-495.3,-289.8,32.4396,6.9,6],[-466,-289.4,36.156,7.7,0],[-449.2,-289.5,37.8772,8.3,7],[-439.3,-292.4,38.7657,6.3,6],[-422.6,-294.1,39.9683,8.3,6],[-408.9,-292.5,40.4903,6.3,5],[-399.8,-295.3,40.6672,7.8,1],[-382.9,-294.3,39.9137,7.4,11],[-371.5,-291.8,39.7224,6.3,0],[-355.5,-295.1,39.8784,9.8,3],[-343.9,-293.4,39.0418,7.6,10],[-331.2,-295.2,38.0261,5.9,3],[-319,-289.1,36.5362,9.3,1],[-305.2,-291.1,35.0593,7.4,10],[-292.3,-290.5,33.5067,6.7,0],[-279.2,-292,31.7989,8.5,11],[-267.7,-288.8,30.0022,9.4,5],[-240,-293.1,26.2481,6.9,0],[-223.7,-288.9,23.4862,6.2,2],[-147.4,-290.9,13.6142,9.8,9],[-129.9,-292.4,11.8575,6.2,9],[-114.5,-289.1,10.0925,6.3,2],[-62.4,-293.6,6.6224,7.1,6],[-48.3,-292.5,5.5512,6.1,2],[-39.2,-289.3,4.6546,8,8],[-22.2,-294.8,3.5981,8.3,0],[-11.4,-294.6,2.6959,8.7,4],[581.1,-294.4,9.5489,7.4,6],[591.9,-292,10.9772,9.2,10],[608.1,-289.2,14.4795,9.5,8],[619.6,-295.3,20.0515,7.9,5],[631.3,-289.8,20.2031,6.9,1],[643.8,-293.2,24.2907,8.1,7],[661.3,-290.6,26.2799,9.6,8],[672,-292.6,24.8571,6.7,8],[683.9,-290.5,22.9295,7.8,0],[700.8,-293.7,20.5078,6.7,2],[711.3,-294.8,19.0052,8,2],[727.3,-289.6,14.8179,7.2,9],[739.8,-289.5,9.7746,9.4,5],[754.8,-293.7,-.07,8.7,2],[-706.5,-275.5,4.3978,9.8,10],[-690.2,-281.8,5.9932,7.6,4],[-679.9,-278.4,6.7751,6.5,8],[-547.3,-277.1,23.9655,7,0],[-532.6,-281.5,26.5772,8.5,9],[-521.7,-279.4,28.1281,7.2,9],[-505.7,-278.8,30.492,5.9,5],[-493.6,-278.8,32.2077,6.3,4],[-451.4,-278.3,35.9426,7,10],[-436.5,-278.2,37.132,7,11],[-424.4,-281.9,38.8707,6.6,9],[-411.9,-281.4,39.0879,8.8,1],[-399.9,-278.4,37.2019,6.6,10],[-388.1,-279.2,36.9026,7.4,0],[-375,-279.7,36.6886,7.5,0],[-361.5,-278,36.0266,9,6],[-341.7,-275.6,36.7217,9.2,9],[-332.2,-279.9,36.7889,8.7,2],[-319.4,-275.8,35.026,5.8,11],[-302.5,-280.3,33.9702,9.9,11],[-292.4,-277.8,32.4651,8.8,0],[-275.6,-280.6,30.4457,8.2,6],[-237.4,-279.5,24.7409,7.6,4],[-224,-281.2,22.9001,6,1],[-213.7,-280.7,21.3419,6,2],[-197,-278.7,18.7966,8.5,6],[-142.1,-278.8,12.0735,10,6],[-129.8,-281.8,11.0042,6.9,6],[-115.3,-277.2,9.3218,8.3,7],[-104.1,-276.7,8.3176,6.1,5],[-89.5,-281.1,7.4828,8.2,3],[-79.8,-279.1,6.6869,6.2,7],[-62.3,-279.8,5.692,7.4,9],[-48.5,-278.8,4.7708,7.6,11],[-36.2,-279.3,3.8682,6.6,1],[-26.4,-279.9,3.1824,5.9,7],[592.4,-281.4,5.6215,6.8,7],[605,-279.5,8.7623,7.8,8],[618.9,-276.6,11.9558,6.7,3],[633.3,-275.4,15.1333,8.8,4],[645.5,-280.2,19.511,9.7,3],[659.8,-278.5,21.8375,7.2,1],[671.2,-277.4,23.2104,6.6,11],[688.5,-279.4,21.2638,8.5,10],[700.4,-275.7,19.2866,9.1,9],[715.5,-280.4,17.3799,8.6,7],[725.8,-279.2,14.943,7.5,9],[740.6,-277.3,8.9361,9.8,8],[755.3,-278,-.07,6.5,0],[-718.4,-262.4,3.1075,9.4,11],[-703.7,-265.7,4.5341,6.5,8],[-691.1,-264.5,5.64,9.5,7],[-683.1,-266.2,6.2923,8.9,6],[-664.3,-262.5,7.8564,7.7,0],[-585.5,-268.4,17.6261,6,8],[-574,-268.5,19.3255,8.3,4],[-559.9,-263.8,21.2625,6.4,1],[-546.1,-265.1,23.3981,7.1,6],[-532.6,-263.5,25.3987,9.6,9],[-520.2,-266.6,27.4044,7.8,6],[-503.2,-262.1,29.5748,6.3,8],[-494.6,-261.9,30.715,7.2,2],[-478.2,-266,33.1425,9.5,9],[-454.9,-266.4,35.2729,6.3,6],[-401.9,-263.7,28.8101,8.9,4],[-384.9,-266.3,27.8693,9.6,6],[-357.6,-262.3,26.7754,9.5,7],[-346,-266.1,30.2058,10,4],[-333.7,-268.1,34.4042,6.6,0],[-319.8,-266.6,33.0664,8.1,1],[-307,-268.5,33.209,8.5,10],[-294.6,-264.9,31.3595,9.6,10],[-279.3,-268.5,29.6876,6.2,5],[-262.8,-266.6,27.1869,6.7,5],[-251.7,-262.3,25.162,5.9,3],[-222.4,-268,21.4254,6.4,6],[-209.7,-264.7,19.3045,6.1,2],[-196.8,-263.3,17.4341,7,10],[-155.5,-264.7,12.4816,6,9],[-144.5,-268.4,11.6021,9,4],[-132,-264.9,10.0374,8.5,8],[-118.3,-265.1,8.8758,9,5],[-103.2,-264.3,7.5107,9.4,10],[-89.1,-264.5,6.5204,7.6,11],[-74.4,-263.8,5.5452,6.4,11],[-65,-267.9,5.2737,7.7,4],[-49.1,-262.8,4.0536,6.1,10],[-34.2,-263.7,3.1341,6.8,2],[-24.1,-266.9,2.5582,8.1,5],[603.8,-267.3,3.5015,6.7,8],[622.2,-265.4,8.5303,9.5,8],[635.7,-266.3,12.8618,6.9,2],[645.5,-266.5,15.3454,9.1,4],[662.6,-268.5,20.0483,8.5,6],[675.4,-263.4,19.9752,6.5,0],[685.5,-262.9,19.8968,5.9,4],[700.5,-266.5,18.5151,7.6,6],[714.5,-267.2,16.6393,8.7,11],[727.4,-267.7,13.5984,7.6,9],[738.2,-268.5,9.7055,8.8,8],[753.7,-262.6,-.07,7.7,8],[-718.8,-248.7,2.8973,7.3,6],[-705.7,-249.7,4.1278,7.2,0],[-679.7,-251.3,6.2612,7.3,3],[-666.1,-252.5,7.4097,9.7,3],[-629.4,-253.7,11.3097,9.1,7],[-611.8,-252,13.3295,8.5,0],[-546.2,-250.3,22.3172,7.4,5],[-530.9,-248.7,24.3082,8.1,3],[-522.1,-254.6,26.2653,8.3,10],[-507.9,-248.7,27.0608,9.6,10],[-413.8,-250.4,23.5067,7.5,11],[-395.9,-252.6,21.287,6.3,6],[-384.3,-255.1,21.0076,8.9,6],[-368.8,-254.7,20.5854,9.5,7],[-357.7,-250.9,20.0119,8.4,8],[-345.2,-255.1,24.2877,7.8,0],[-330.2,-252.8,27.4466,7.6,1],[-316.2,-248.6,29.422,9,5],[-306.1,-248.9,29.6649,6.5,6],[-290.4,-253,29.4302,10,2],[-261.7,-253.7,25.65,6.7,8],[-252.3,-253,24.2362,6.7,8],[-239.2,-250.1,22.078,7.7,10],[-225.4,-249.6,20.0657,5.8,10],[-210.7,-254.7,18.5155,7.6,7],[-169.7,-253.9,13.2403,6.6,8],[-154.8,-252.9,11.5321,9.9,6],[-141.4,-252.8,10.1257,7,10],[-131,-250.4,8.9966,9.8,2],[-114.9,-254.4,7.8515,7.3,2],[-103.7,-249,6.7108,7.7,8],[-92.3,-251.1,6.0257,9.7,2],[-78.2,-251.5,5.1328,8.2,3],[-61.8,-248.7,4.1821,8.8,3],[-47.3,-250.1,3.4605,9.2,7],[-34.2,-253.6,2.7179,6.5,3],[-24.1,-252.7,2.1209,8,4],[635.2,-254.6,8.963,7.1,0],[645.2,-252.8,11.7675,8.5,9],[657.4,-255.1,15.2597,7.7,7],[671.6,-252.6,17.9672,6,7],[684.8,-248.9,17.6713,9.5,8],[699.4,-254,17.6593,7.6,11],[713.4,-254.8,15.8354,7.3,7],[723.5,-250.6,13.8944,9.7,8],[739.3,-252.3,8.4627,9.3,1],[752.3,-249.3,-.07,6.6,4],[-683,-238.5,5.6552,8,5],[-668.9,-237.9,6.7224,7.9,7],[-651.4,-239.6,8.3063,6.3,2],[-543.9,-239.2,21.5435,8.2,9],[-531.9,-236.3,22.9321,8.2,10],[-522.3,-235.1,24.0291,6.4,3],[-508.7,-236.4,25.6728,9.2,9],[-411.2,-241.4,17.7821,9.1,8],[-399.8,-235.3,11.9576,8.5,11],[-384.3,-239.3,11.5158,9.3,11],[-373.5,-235.8,8.822,8.3,9],[-355.1,-238.8,14.3981,8,6],[-330.8,-240.2,22.2056,6.4,0],[-315.1,-240.4,26.3925,8.1,4],[-304.7,-241,28.5291,7.4,3],[-277.6,-241.7,26.2351,7,4],[-262.8,-241.3,24.2418,9.6,11],[-249,-241.3,22.4149,7.6,1],[-222,-240.7,18.6743,6.9,6],[-172.4,-238.1,12.3634,7.2,11],[-157.6,-239.9,10.8657,8.9,9],[-145.3,-240.1,9.7276,7.2,1],[-130.9,-237.5,8.1705,9.9,7],[-114.1,-240.3,6.9937,9.3,0],[-106.7,-240.7,6.4254,7.5,1],[-92,-236.7,5.3239,9.9,11],[-73.9,-238.8,4.3716,8.5,2],[-61.8,-235.2,3.6687,9.9,11],[-53.7,-240.4,3.449,6.6,4],[-37.2,-235.5,2.401,7.9,7],[634.9,-240.6,7.9783,8.6,6],[643.6,-236,10.3138,7.8,7],[660,-238.1,14.3724,5.9,11],[670.9,-238.3,16.6306,9.7,2],[685.9,-239.4,16.7892,8.8,8],[698.6,-240.4,16.525,7,9],[710.3,-238.5,15.0381,7.2,5],[725.8,-235.9,12.1313,7.8,8],[741.1,-238.9,7.4679,9.1,8],[750.4,-240.8,-.07,8.8,3],[-679.3,-222.3,5.4662,8.1,3],[-668,-223.4,6.2771,8.9,6],[-651.7,-223.4,7.6279,8.1,11],[-638.7,-224.3,8.8136,6.1,4],[-560.3,-222,17.5674,7.1,0],[-542.8,-227.3,20.5296,6.2,8],[-535.3,-224.8,20.8253,10,8],[-515.8,-227.1,23.4446,7.9,5],[-508.3,-225.5,23.2018,9.2,8],[-494.8,-224.3,21.0725,5.9,6],[-453.4,-226.3,16.9525,5.9,11],[-437.6,-223.2,12.884,8,5],[-427.5,-224.6,12.0891,8.5,8],[-409.6,-223.7,8.4879,7.3,4],[-397.2,-227.8,-.07,10,7],[-387.3,-224.6,-.07,9.4,7],[-370.9,-227,-.07,6.4,4],[-361.2,-224,-.07,8.6,4],[-328.6,-227.1,17.1866,9.6,10],[-319.2,-228.1,20.5083,9.6,7],[-278.4,-224,23.4916,8.7,6],[-264.2,-222.5,21.7941,6.2,2],[-248.8,-225.1,20.3478,9.4,2],[-226.2,-222.9,17.2805,9.2,11],[-212.2,-228.4,16.1015,7.7,2],[-184,-226.9,12.6858,8.1,11],[-171,-222.7,10.9645,9,3],[-155.6,-227.2,9.7652,7.1,9],[-144.4,-222.8,8.4567,9.3,6],[-130.9,-225.4,7.4788,6.6,11],[-117.1,-223.5,6.3121,10,0],[-101.6,-226.7,5.3892,9.4,9],[-87.7,-225.2,4.5031,9.2,1],[-78,-224.5,3.9784,6.3,11],[-61.8,-222.8,3.2127,5.9,5],[-50.8,-225.2,2.7914,8.7,2],[631.8,-222.4,6.6213,7.4,8],[648,-222.3,10.9147,9.1,10],[656.2,-223.4,12.8419,7.2,7],[669.7,-227.2,15.6697,8.7,0],[685.6,-221.9,15.1814,7.4,7],[700,-228.1,15.2466,8,4],[710.6,-223.5,13.7155,6.4,3],[728.7,-223.4,10.6087,6.6,11],[738.1,-226.5,7.7437,6.7,11],[752.4,-223.3,-.07,9.8,0],[-722.4,-213.6,2.1041,6.7,9],[-680.8,-209.9,4.9217,8.8,9],[-669.6,-210.2,5.6693,6.9,2],[-653.6,-212.4,6.8881,9.9,2],[-642.2,-210.8,7.7896,9.6,3],[-628.3,-210.5,9.0187,6.8,11],[-602.3,-212.6,11.7159,7,1],[-559,-209.1,16.3124,7.9,1],[-548.5,-210.7,17.6659,9.4,7],[-535.1,-209.4,18.7879,8.1,11],[-516.6,-213.9,18.6959,9.1,3],[-504.8,-211.3,17.4843,7,10],[-492.5,-214.1,16.1801,6.4,9],[-478.9,-209.7,12.598,9,10],[-463.1,-213.6,12.1779,5.8,7],[-441.8,-211.5,7.9962,9,5],[-422.6,-209.4,4.4751,7.5,5],[-414.3,-211.5,4.8237,9.4,10],[-333.5,-213.6,10.9313,9.1,11],[-275.6,-213.7,20.9865,7.7,2],[-263.9,-211.6,19.4935,6.9,2],[-252.6,-213.1,19.2569,8.3,3],[-238.7,-209.1,17.0363,7.6,10],[-223.7,-214.2,16.0091,6.8,6],[-208,-210.5,13.7498,8.6,2],[-200,-208.5,12.6936,5.9,0],[-184.4,-215,11.6483,9.6,7],[-168,-211.6,9.8084,7.4,0],[-159.5,-212.1,9.0007,7.7,6],[-146.5,-214.8,8.1732,7.8,8],[-133.9,-211.7,6.8509,6.3,2],[-119.3,-211.4,5.9068,8.1,5],[-107.1,-210.1,4.9602,8.6,3],[-88.3,-208.4,3.9017,9.2,0],[-64.8,-214.4,3.0953,9.1,2],[-51.5,-210.9,2.3944,9.1,2],[635.9,-214.9,8.3071,6.4,7],[644.5,-211.3,10.8235,8.8,9],[662.2,-211.7,14.1433,8.6,5],[675.6,-211.5,15.053,6.4,3],[685.1,-211.3,14.3418,7.4,1],[700.3,-209,13.5528,8.7,9],[714.4,-214.8,12.6384,6.7,4],[727.2,-213.8,10.3199,8.6,8],[739.8,-210.7,6.7496,7.3,6],[753.1,-213.5,-.07,7.7,10],[-717,-197.9,2.1803,9,3],[-695.6,-196.3,3.6078,9.6,11],[-677,-200.9,4.8578,7.2,1],[-669.3,-196.3,5.1228,6.4,8],[-615,-197.5,9.3847,8.7,7],[-601.8,-201,10.9358,9.3,9],[-583.9,-197.7,12.3243,7.9,11],[-561.6,-196.7,14.5832,7.6,9],[-548.5,-197.8,16.1176,7.9,8],[-530.3,-199.1,16.7157,9.2,5],[-517.3,-199.1,15.503,6.8,8],[-504,-200.8,13.8425,7.9,9],[-478,-199.5,8.5261,7.5,11],[-468.3,-196.6,6.422,8.7,10],[-449.9,-195.5,-.07,7,0],[-439.1,-200.3,-.07,7.5,4],[-330.7,-201.6,8.3925,8.1,9],[-288.6,-199.2,16.5567,6.1,4],[-280.4,-195.7,15.2507,7.1,1],[-266.4,-199.8,16.8108,6.1,1],[-252.3,-196.8,15.2045,5.9,9],[-238.5,-196.5,14.7104,7.6,6],[-222.1,-199.2,13.756,9,4],[-197.2,-197.7,11.3242,8.2,11],[-182.1,-196.6,9.8604,8.6,5],[-170.7,-200.7,9.1302,6.4,10],[-156.7,-197,7.7526,6.5,7],[-146.7,-195.5,6.8925,8.3,2],[-132.4,-195.1,5.8332,7.4,2],[-114,-201.5,5.0019,6.7,7],[-101.7,-200.6,4.2843,6.5,2],[-90.1,-200.2,3.6664,8.4,8],[-66.5,-198.9,2.5765,8.7,4],[620,-197.9,5.217,8.7,5],[633.8,-196.6,8.8026,8.8,5],[648.9,-195.6,11.4343,7.5,7],[656.5,-198.1,13.0007,8.2,3],[672.9,-199.8,14.8881,8.5,10],[688.2,-195.3,13.3433,6.4,9],[699.5,-199.8,12.8493,7.3,4],[714.2,-195,11.0649,9.3,11],[723.1,-199.3,10.3791,7.3,1],[741.9,-198.2,5.4813,6.9,4],[750.4,-197.5,-.07,9.4,10],[-708.1,-186.4,2.471,9.3,0],[-692.8,-181.7,3.3078,9.6,6],[-681.2,-188.1,4.0817,8.7,6],[-628.1,-185.2,7.3493,9,8],[-614.2,-187.5,8.7011,8.5,6],[-601.8,-182.7,9.3146,7.3,3],[-589.3,-184.9,10.6332,7.7,1],[-556.7,-186,13.7859,6.7,9],[-544.5,-183.5,14.5934,7.7,8],[-535.1,-184.8,15.3101,6.3,8],[-521.4,-187.3,13.4638,9.7,0],[-503.5,-182.3,9.7679,6.1,4],[-490.5,-188.2,8.016,8.8,1],[-481.9,-187.2,6.1037,8.7,0],[-333.8,-182.2,3.2474,6.2,1],[-304.5,-187.3,9.6194,6.4,3],[-293.6,-187.8,12.0187,7.8,10],[-275.4,-185.5,11.4448,8.4,6],[-263.8,-183,10.5713,6,6],[-254.2,-184.5,11.2384,9.6,2],[-235.1,-185.2,11.2448,8,11],[-226.3,-183.6,10.9403,6,4],[-208.3,-184.6,10.2915,9.6,8],[-194.8,-185.4,9.971,6.9,6],[-181.6,-182.9,8.6075,6.1,4],[-169.9,-182.7,7.7601,8.6,1],[-158.2,-185.6,7.0396,9.7,9],[-145.4,-182.5,6.0078,8.3,0],[-127.9,-181.6,4.8593,8.4,1],[-107.1,-183.6,3.8586,7.6,0],[-92.4,-184.5,3.2922,8.4,10],[-77.6,-183,2.5149,8.9,3],[-66.5,-187.3,2.1049,8.7,2],[620.1,-182.4,6.3182,7.2,2],[631.3,-183.2,8.5266,5.9,3],[648.7,-185.4,11.5507,8,4],[660.8,-185.6,12.7448,6.2,1],[674.7,-183.6,13.3985,7.3,11],[685.9,-186.5,12.7269,5.8,2],[698,-182.4,11.4351,6.8,10],[714.8,-185,10.2604,9.2,1],[726.8,-183.2,8.3769,6.5,10],[739.8,-183.3,5.5709,8.7,11],[753.3,-184.3,-.07,7.5,6],[-705.7,-172.1,2.3487,6.9,3],[-696.2,-173.2,2.8772,7.5,4],[-679.8,-174.4,3.7026,9.7,11],[-668.8,-172.2,4.1381,9,9],[-651.4,-171.4,5.0511,6.1,4],[-640.2,-169.3,5.5537,6.6,2],[-628.5,-171.2,6.4657,7,3],[-611.7,-172.7,7.7433,8.1,10],[-602.4,-173.3,8.5257,8.3,5],[-583.5,-174.8,10.1664,7.3,1],[-542.8,-172.9,13.4622,7.8,5],[-531.4,-174.9,13.4317,7.5,11],[-517.8,-174.9,11.2496,5.9,7],[-507.2,-170.1,9.2444,8.1,5],[-493.5,-173.3,6.1,9.9,8],[-478.9,-171.2,-.07,8.8,1],[-331.2,-174.4,-.07,7.9,0],[-319.1,-173.4,4.1679,8.7,1],[-301.9,-174.3,6.2101,5.8,5],[-292.9,-174.4,6.9672,5.9,10],[-279.3,-170.1,6.1966,8.1,8],[-261.5,-171.7,7.0545,9,7],[-253.6,-170.6,6.9049,8.5,2],[-238.2,-173.2,7.7381,7.9,6],[-223.9,-169.3,7.2869,5.9,7],[-213,-169.4,7.5416,7.9,10],[-194.4,-172.6,7.992,9.5,6],[-185.8,-168.2,7.1903,8.9,3],[-169.3,-173.5,6.875,7,9],[-156.1,-170.4,5.9541,5.8,11],[-143.9,-172.6,5.2869,8.3,8],[-104.3,-174.4,3.3601,9,11],[-89,-174.8,2.75,6.9,4],[-74.9,-174.6,2.1332,5.8,5],[644.6,-169.2,10.9985,6.2,5],[659.1,-172.8,12.2343,7.1,10],[671,-169.8,12.5071,7.1,0],[688.5,-174.2,11.4873,9.5,11],[702.7,-172.2,10.2209,7.5,0],[711.4,-168.9,9.2851,9.7,4],[725.3,-172.6,8.0754,6.2,7],[742.8,-170.5,4.2332,6.4,2],[750.9,-172.4,-.07,6.9,11],[-706.9,-160.8,1.9861,6.7,4],[-693.2,-161.3,2.6672,7.1,10],[-680.5,-156.8,2.9761,7.1,1],[-664.1,-160.7,3.8765,8.8,0],[-650.4,-158.3,4.4228,8.6,8],[-637.8,-156.7,5.0209,6.1,6],[-623.3,-156.2,5.7709,7,11],[-610.6,-155.8,6.5679,6.4,5],[-598.3,-157,7.3873,6.8,8],[-584.3,-157.5,8.4366,9.1,3],[-560.9,-155.2,9.8604,7.1,7],[-542.6,-158.8,11.5862,9.5,4],[-534.2,-156.5,11.5299,6.1,4],[-521.4,-156.9,10.4373,7.1,6],[-502.7,-159.2,7.831,9,4],[-489.8,-161.4,5.4246,9.6,1],[-477,-157.2,-.07,7.2,8],[-306.9,-160.3,1.8743,6.5,8],[-289.9,-160.4,3.3194,8.1,7],[-276,-159.9,3.7205,8.3,10],[-265.9,-160.6,4.1933,6.6,0],[-248.5,-156.3,3.8672,6.1,9],[-239,-154.9,3.769,9.4,4],[-227.7,-158.9,5.0985,6,9],[-196.7,-156.4,5.2759,6.5,10],[-184.5,-160,5.8134,8.3,8],[-172.7,-155,4.9739,8.4,1],[-155.2,-157.7,4.7231,6.2,5],[-143.7,-160.1,4.6679,7,5],[-133.1,-160.7,4.0795,5.8,7],[-116.8,-158.5,3.3545,5.9,1],[-100.7,-160.6,2.6519,9.4,3],[603.7,-159.4,3.8306,8.9,8],[616.7,-161.4,6.4821,6.4,8],[646.7,-160.8,10.8731,6.1,0],[659.1,-157.5,10.8239,9.5,8],[669.9,-156.8,11.3239,6.4,7],[687,-159.2,10.3231,9.5,8],[700,-160.3,9.4418,9.1,4],[714.8,-159.3,8.3612,6,6],[724.9,-155.6,7.0037,9.3,6],[736.9,-158.7,5.1075,7.1,10],[751.3,-157.6,-.07,7.5,1],[-695.7,-146.1,2.171,6.5,5],[-678.1,-145.2,2.7234,6.1,4],[-666.3,-143.5,3.0452,9.2,9],[-651.8,-142.6,3.6339,6.5,8],[-637.9,-142.5,4.2051,7.1,8],[-625.4,-144.9,5.0031,7.3,3],[-615.3,-143.2,5.4075,6.7,11],[-597.9,-144.6,6.4964,7.4,2],[-588.7,-142.6,6.8615,9.7,6],[-558.9,-145.5,8.894,8.2,2],[-543.6,-144.6,9.821,9.4,11],[-533.5,-144.2,10.2064,8.8,6],[-519.9,-144.4,9.1248,7.2,4],[-505.4,-141.9,7.6619,8.1,6],[-492.9,-147.9,5.6535,8.4,10],[-222.5,-145.6,2.7812,8.6,7],[-211.9,-141.6,2.697,8.6,11],[-197.4,-143.2,3.1873,5.9,5],[-183.2,-145.8,3.6816,9.6,5],[-172.6,-143,3.4195,6.4,1],[-159.4,-142.5,3.3824,9.5,7],[-147.3,-141.7,3.2188,9.3,3],[-130.3,-147.8,3.3542,9.5,0],[-117.3,-147.5,2.8557,6.1,9],[-105,-144.2,2.2611,9.8,0],[606.5,-142.2,4.98,6.1,10],[620.1,-145.1,7.2603,9.5,1],[634,-144.9,9.3873,7.7,9],[648.9,-143.6,10.1966,6.7,10],[658.3,-147.7,10.5652,8.5,5],[670.1,-146.8,10.3902,9.1,4],[687,-145.9,9.1394,9.5,9],[696.8,-144.9,8.4052,7,2],[715.8,-142.6,7.0914,8.6,5],[727.5,-142.1,5.9223,7.2,11],[738.5,-141.9,4.0521,7.1,9],[-682.3,-133.7,2.1959,8.2,3],[-664.9,-128.6,2.5847,7.3,4],[-650.9,-131.3,3.124,7.4,6],[-641.3,-128.5,3.3966,9.1,4],[-627.6,-129.7,3.9662,8,1],[-612.4,-130.3,4.716,9.8,11],[-584,-133.7,6.3719,6.5,1],[-574.2,-133.5,6.8051,9,10],[-562.2,-132.9,7.4858,7.2,11],[-520.3,-128.6,8.3459,9.6,0],[-506.1,-128.3,7.3301,9.7,2],[-495.6,-132.6,6.3228,6.9,8],[-477.1,-132,3.6167,7.2,7],[-173.5,-130.2,2.1647,6.3,10],[-155.5,-130.4,2.264,8.9,8],[-143.3,-132.3,2.455,6.8,7],[-131.8,-133.7,2.4136,6,3],[-119.6,-131.6,2.1652,7.5,3],[609,-130.2,5.5737,8.7,2],[620.6,-129.7,7.376,7.2,11],[634.7,-130.4,8.9517,5.8,7],[648.9,-131.1,9.6355,9.3,10],[671.8,-129.7,8.7644,6.4,1],[685.8,-132,8.2354,6.9,0],[700.5,-129.4,7.1089,9,7],[715.5,-131.6,6.4513,8.1,9],[729,-128.2,4.8878,9.8,1],[740.9,-131.1,3.429,6.6,6],[-665.1,-121,2.3172,8.2,4],[-650.3,-118.7,2.6731,6.2,1],[-638.5,-115.8,2.8963,9.9,8],[-629.2,-115.4,3.2116,8.3,9],[-586.7,-115.7,4.8709,9.3,11],[-573.5,-117.3,5.5537,7.6,7],[-544.9,-121.2,7.1941,8.8,8],[-529.2,-119.7,7.3993,9.7,8],[-520,-120.1,7.4037,8.9,8],[-505.2,-117.9,6.8358,7.8,4],[-492.7,-120.7,5.619,8.2,11],[-477.4,-116,3.9146,9.1,11],[-468.5,-120.7,2.6631,6.5,11],[592,-120,3.2746,6.6,7],[608.1,-120.5,5.7451,8.6,9],[656.3,-116.7,8.494,9.1,10],[675.8,-117.7,7.6037,9.9,8],[683.8,-118,7.2049,9.5,1],[699.7,-117.3,6.3985,9,4],[711.9,-119.7,5.8866,7.3,5],[725.4,-116.2,4.8287,7,6],[740.6,-114.9,2.8463,9.3,2],[-642.6,-105.8,2.416,8.5,11],[-626.2,-107.1,2.9209,8.1,9],[-573.7,-102.7,4.4343,9.5,6],[-562,-106.1,5.1722,8.5,7],[-533.7,-106,6.1362,9.9,11],[-517.3,-101.5,5.594,6,1],[-508.8,-105.3,5.8478,7.2,9],[-492.6,-102.3,4.5896,6.1,9],[-477.5,-103.7,3.3257,9.3,3],[-466,-102.3,2.3567,7,6],[607.1,-105.6,5.3698,6.5,5],[618.1,-104.2,6.6381,9.7,0],[659.1,-105.8,7.5343,9.2,0],[671,-103.5,6.7713,8.7,11],[685.6,-104.7,6.2616,8.4,2],[698.7,-107,5.7825,9.9,1],[709.7,-102.9,5.1119,9.1,0],[723.6,-102.9,4.3716,6.4,8],[736.9,-106.3,3.147,9.5,10],[-624.7,-88.6,2.2142,7,0],[-615.3,-94.5,2.6938,9.2,10],[-600.9,-89.3,2.8167,7.4,9],[-587.7,-92.4,3.302,7.3,11],[-571.2,-91.1,3.7725,9.4,4],[-557.6,-88.5,3.8685,7.7,6],[-521.3,-92.2,4.7027,8,6],[-503.5,-89.7,4.0382,7.3,2],[-480.6,-93,3.0289,6.3,4],[590.3,-91.1,3.5975,9.5,0],[605.2,-88.5,5.1096,7.7,9],[621.3,-89.7,6.1921,8.6,5],[629.9,-90.9,6.5674,8.8,0],[646.7,-91.1,6.8131,6.5,5],[659.3,-89,6.2092,7.8,9],[683.2,-92.4,5.5154,9.3,8],[696.9,-88,4.7425,5.9,0],[711.3,-91.4,4.4023,9.7,4],[725.8,-94.1,3.7686,9.6,9],[740.9,-93.8,2.1865,9.1,1],[-611.6,-77.9,2.073,7.6,1],[-601.5,-76.5,2.2038,5.9,7],[-584,-75.7,2.5717,7.7,1],[-571.8,-75.2,2.8205,6.9,3],[-558.3,-77.1,3.1854,6,0],[-543.7,-75.8,3.1109,8.8,8],[-533.8,-77,3.3774,10,6],[-519.3,-80.2,3.3844,8.7,8],[-505.2,-75.5,2.5821,8,9],[592.4,-77.1,3.8144,9.6,4],[607.3,-81.2,5.126,7.2,0],[619.9,-74.7,5.7326,8.9,7],[633.5,-80.4,5.9416,9.5,1],[648.3,-76.5,5.7307,8.4,1],[658.6,-79.5,5.6305,7.3,11],[671.6,-75.2,4.8962,7.2,9],[683.4,-76.1,4.6013,8.8,10],[700.1,-77.3,4.086,9.8,10],[714.4,-76.9,3.6349,6.5,8],[725.5,-79.3,3.1943,7.4,2],[-573.8,-64,2.194,7,9],[-558.1,-61.7,2.2495,7.4,5],[-545.1,-62.7,2.3004,6.7,4],[-529.4,-66.6,2.3866,7.5,11],[577.7,-63.4,2.4381,8.3,1],[591.5,-61.8,3.5761,9,2],[605.4,-64.6,4.6664,8.2,1],[622.2,-64.2,5.258,7.9,1],[634,-62.2,5.0502,7.8,4],[648.5,-64.3,4.9631,9.4,0],[658.3,-67.6,4.8306,7.4,9],[670.5,-62,4.2112,6.1,0],[683.1,-64.2,3.9612,8.8,10],[698.6,-66.4,3.6082,8.1,3],[715.3,-61.5,2.9451,7.7,7],[727.3,-63,2.4963,8.9,2],[603.5,-48.2,3.9612,9.1,1],[622.5,-49.7,4.5628,8.3,0],[631,-52.2,4.4837,6.4,10],[643.1,-51.2,4.3075,8.3,1],[656.9,-53.8,4.203,7.2,7],[671.7,-54.2,3.806,7.7,4],[685.8,-49,3.2381,7.7,7],[701.3,-50.3,2.8937,8.5,11],[709.7,-53.6,2.841,8.6,6],[726.9,-49.5,2.0653,8.1,8],[595.6,-35.8,3.206,7.5,0],[617.6,-37.9,4.1334,9.6,5],[634.3,-35.2,3.6484,8.6,0],[644.3,-35,3.4358,7.7,9],[656.6,-34.7,3.2104,6.6,0],[671.6,-39,3.1187,7.7,0],[683.4,-37.8,2.8142,8.4,5],[699,-40.3,2.5631,9.7,9],[714.5,-38.7,2.1743,8.7,1],[577,-23.1,2.1664,6.5,3],[590.1,-23.5,2.8746,7.9,7],[619.2,-21.3,3.2423,7.9,9],[633.8,-27,3.2924,8.1,11],[642.8,-25,3.0104,6.7,8],[688.9,-23.5,2.2108,8.6,5],[696.3,-23.2,2.044,7.3,8],[580.5,-8,2.1699,7.8,9],[618.3,-10.4,2.7865,6.9,2],[633.8,-13.9,2.6704,7.5,7],[647,-8.5,2.3317,6.8,1],[580.9,4.5,1.9135,6.8,7],[592.7,3.8,2.251,6.2,5],[607.4,4.4,2.1827,9.8,4],[616.5,4.6,2.2382,6,11],[633.3,5.1,2.0936,7.7,4]],reliefPosition:[[-751.2,-.2,-550.6],[-724.4,-.2,-550.6],[-724.4,.3,-523.9],[-751.2,-.2,-523.9],[-724.4,-.2,-550.6],[-697.7,-.2,-550.6],[-697.7,.7,-523.9],[-724.4,.3,-523.9],[-697.7,-.2,-550.6],[-670.9,-.2,-550.6],[-670.9,1.1,-523.9],[-697.7,.7,-523.9],[-670.9,-.2,-550.6],[-644.1,-.1,-550.6],[-644.1,1.7,-523.9],[-670.9,1.1,-523.9],[-644.1,-.1,-550.6],[-617.3,-.1,-550.6],[-617.3,2.4,-523.9],[-644.1,1.7,-523.9],[-617.3,-.1,-550.6],[-590.5,-.1,-550.6],[-590.5,3.3,-523.9],[-617.3,2.4,-523.9],[-590.5,-.1,-550.6],[-563.7,0,-550.6],[-563.7,4.4,-523.9],[-590.5,3.3,-523.9],[-563.7,0,-550.6],[-537,0,-550.6],[-537,5.8,-523.9],[-563.7,4.4,-523.9],[-537,0,-550.6],[-510.2,.1,-550.6],[-510.2,7.4,-523.9],[-537,5.8,-523.9],[-510.2,.1,-550.6],[-483.4,.2,-550.6],[-483.4,9.3,-523.9],[-510.2,7.4,-523.9],[-483.4,.2,-550.6],[-456.6,.3,-550.6],[-456.6,11.5,-523.9],[-483.4,9.3,-523.9],[-456.6,.3,-550.6],[-429.8,.4,-550.6],[-429.8,13.9,-523.9],[-456.6,11.5,-523.9],[-429.8,.4,-550.6],[-403,.5,-550.6],[-403,16.6,-523.9],[-429.8,13.9,-523.9],[-376.3,.6,-550.6],[-349.5,.8,-550.6],[-349.5,22.3,-523.9],[-376.3,19.4,-523.9],[-349.5,.8,-550.6],[-322.7,.9,-550.6],[-322.7,25.1,-523.9],[-349.5,22.3,-523.9],[-322.7,.9,-550.6],[-295.9,1,-550.6],[-295.9,27.9,-523.9],[-322.7,25.1,-523.9],[-295.9,1,-550.6],[-269.1,1.2,-550.6],[-269.1,30.4,-523.9],[-295.9,27.9,-523.9],[-269.1,1.2,-550.6],[-242.3,1.3,-550.6],[-242.3,32.4,-523.9],[-269.1,30.4,-523.9],[-242.3,1.3,-550.6],[-215.5,1.3,-550.6],[-215.5,33.9,-523.9],[-242.3,32.4,-523.9],[-215.5,1.3,-550.6],[-188.8,1.4,-550.6],[-188.8,34.7,-523.9],[-215.5,33.9,-523.9],[-188.8,1.4,-550.6],[-162,1.4,-550.6],[-162,34.7,-523.9],[-188.8,34.7,-523.9],[-162,1.4,-550.6],[-135.2,1.4,-550.6],[-135.2,34,-523.9],[-162,34.7,-523.9],[-135.2,1.4,-550.6],[-108.4,1.3,-550.6],[-108.4,32.5,-523.9],[-135.2,34,-523.9],[-108.4,1.3,-550.6],[-81.6,1.2,-550.6],[-81.6,30.3,-523.9],[-108.4,32.5,-523.9],[-81.6,1.2,-550.6],[-54.8,1.1,-550.6],[-54.8,27.6,-523.9],[-81.6,30.3,-523.9],[-54.8,1.1,-550.6],[-28.1,.9,-550.6],[-28.1,24.6,-523.9],[-54.8,27.6,-523.9],[-28.1,.9,-550.6],[-1.3,.8,-550.6],[-1.3,21.3,-523.9],[-28.1,24.6,-523.9],[-1.3,.8,-550.6],[25.5,.6,-550.6],[25.5,18.1,-523.9],[-1.3,21.3,-523.9],[25.5,.6,-550.6],[52.3,.5,-550.6],[52.3,15.1,-523.9],[25.5,18.1,-523.9],[52.3,.5,-550.6],[79.1,.4,-550.6],[79.1,12.4,-523.9],[52.3,15.1,-523.9],[79.1,.4,-550.6],[105.9,.3,-550.6],[105.9,10.2,-523.9],[79.1,12.4,-523.9],[105.9,.3,-550.6],[132.6,.2,-550.6],[132.6,8.6,-523.9],[105.9,10.2,-523.9],[132.6,.2,-550.6],[159.4,.1,-550.6],[159.4,7.5,-523.9],[132.6,8.6,-523.9],[159.4,.1,-550.6],[186.2,.1,-550.6],[186.2,7.1,-523.9],[159.4,7.5,-523.9],[186.2,.1,-550.6],[213,.1,-550.6],[213,7.3,-523.9],[186.2,7.1,-523.9],[213,.1,-550.6],[239.8,.2,-550.6],[239.8,8.3,-523.9],[213,7.3,-523.9],[239.8,.2,-550.6],[266.6,.2,-550.6],[266.6,9.8,-523.9],[239.8,8.3,-523.9],[266.6,.2,-550.6],[293.4,.3,-550.6],[293.4,11.9,-523.9],[266.6,9.8,-523.9],[293.4,.3,-550.6],[320.1,.4,-550.6],[320.1,14.4,-523.9],[293.4,11.9,-523.9],[320.1,.4,-550.6],[346.9,.5,-550.6],[346.9,17.3,-523.9],[320.1,14.4,-523.9],[346.9,.5,-550.6],[373.7,.7,-550.6],[373.7,20.2,-523.9],[346.9,17.3,-523.9],[373.7,.7,-550.6],[400.5,.8,-550.6],[400.5,23.2,-523.9],[373.7,20.2,-523.9],[400.5,.8,-550.6],[427.3,.9,-550.6],[427.3,25.8,-523.9],[400.5,23.2,-523.9],[427.3,.9,-550.6],[454.1,1,-550.6],[454.1,27.9,-523.9],[427.3,25.8,-523.9],[454.1,1,-550.6],[480.8,1,-550.6],[480.8,29.3,-523.9],[454.1,27.9,-523.9],[480.8,1,-550.6],[507.6,1.1,-550.6],[507.6,30,-523.9],[480.8,29.3,-523.9],[507.6,1.1,-550.6],[534.4,1,-550.6],[534.4,29.7,-523.9],[507.6,30,-523.9],[534.4,1,-550.6],[561.2,1,-550.6],[561.2,28.7,-523.9],[534.4,29.7,-523.9],[561.2,1,-550.6],[588,.9,-550.6],[588,26.8,-523.9],[561.2,28.7,-523.9],[588,.9,-550.6],[614.8,.8,-550.6],[614.8,24.4,-523.9],[588,26.8,-523.9],[614.8,.8,-550.6],[641.5,.7,-550.6],[641.5,21.5,-523.9],[614.8,24.4,-523.9],[641.5,.7,-550.6],[668.3,.6,-550.6],[668.3,18.4,-523.9],[641.5,21.5,-523.9],[668.3,.6,-550.6],[695.1,.4,-550.6],[695.1,15.3,-523.9],[668.3,18.4,-523.9],[695.1,.4,-550.6],[721.9,.3,-550.6],[721.9,12.4,-523.9],[695.1,15.3,-523.9],[721.9,.3,-550.6],[748.7,.2,-550.6],[748.7,4.9,-523.9],[721.9,12.4,-523.9],[-751.2,-.2,-523.9],[-724.4,.3,-523.9],[-724.4,.5,-497.1],[-751.2,-.2,-497.1],[-724.4,.3,-523.9],[-697.7,.7,-523.9],[-697.7,1.3,-497.1],[-724.4,.5,-497.1],[-697.7,.7,-523.9],[-670.9,1.1,-523.9],[-670.9,1.9,-497.1],[-697.7,1.3,-497.1],[-670.9,1.1,-523.9],[-644.1,1.7,-523.9],[-644.1,2.8,-497.1],[-670.9,1.9,-497.1],[-644.1,1.7,-523.9],[-617.3,2.4,-523.9],[-617.3,3.9,-497.1],[-644.1,2.8,-497.1],[-617.3,2.4,-523.9],[-590.5,3.3,-523.9],[-590.5,5.2,-497.1],[-617.3,3.9,-497.1],[-590.5,3.3,-523.9],[-563.7,4.4,-523.9],[-563.7,6.8,-497.1],[-590.5,5.2,-497.1],[-563.7,4.4,-523.9],[-537,5.8,-523.9],[-537,8.7,-497.1],[-563.7,6.8,-497.1],[-537,5.8,-523.9],[-510.2,7.4,-523.9],[-510.2,10.8,-497.1],[-537,8.7,-497.1],[-510.2,7.4,-523.9],[-483.4,9.3,-523.9],[-483.4,13.2,-497.1],[-510.2,10.8,-497.1],[-483.4,9.3,-523.9],[-456.6,11.5,-523.9],[-456.6,15.9,-497.1],[-483.4,13.2,-497.1],[-456.6,11.5,-523.9],[-429.8,13.9,-523.9],[-429.8,18.7,-497.1],[-456.6,15.9,-497.1],[-429.8,13.9,-523.9],[-403,16.6,-523.9],[-403,21.7,-497.1],[-429.8,18.7,-497.1],[-403,16.6,-523.9],[-376.3,19.4,-523.9],[-376.3,24.8,-497.1],[-403,21.7,-497.1],[-376.3,19.4,-523.9],[-349.5,22.3,-523.9],[-349.5,27.9,-497.1],[-376.3,24.8,-497.1],[-349.5,22.3,-523.9],[-322.7,25.1,-523.9],[-322.7,30.9,-497.1],[-349.5,27.9,-497.1],[-322.7,25.1,-523.9],[-295.9,27.9,-523.9],[-295.9,33.7,-497.1],[-322.7,30.9,-497.1],[-295.9,27.9,-523.9],[-269.1,30.4,-523.9],[-269.1,36.1,-497.1],[-295.9,33.7,-497.1],[-269.1,30.4,-523.9],[-242.3,32.4,-523.9],[-242.3,38,-497.1],[-269.1,36.1,-497.1],[-242.3,32.4,-523.9],[-215.5,33.9,-523.9],[-215.5,39.3,-497.1],[-242.3,38,-497.1],[-215.5,33.9,-523.9],[-188.8,34.7,-523.9],[-188.8,39.9,-497.1],[-215.5,39.3,-497.1],[-188.8,34.7,-523.9],[-162,34.7,-523.9],[-162,39.6,-497.1],[-188.8,39.9,-497.1],[-162,34.7,-523.9],[-135.2,34,-523.9],[-135.2,38.5,-497.1],[-162,39.6,-497.1],[-135.2,34,-523.9],[-108.4,32.5,-523.9],[-108.4,36.7,-497.1],[-135.2,38.5,-497.1],[-108.4,32.5,-523.9],[-81.6,30.3,-523.9],[-81.6,34.1,-497.1],[-108.4,36.7,-497.1],[-81.6,30.3,-523.9],[-54.8,27.6,-523.9],[-54.8,31,-497.1],[-81.6,34.1,-497.1],[-54.8,27.6,-523.9],[-28.1,24.6,-523.9],[-28.1,27.5,-497.1],[-54.8,31,-497.1],[-28.1,24.6,-523.9],[-1.3,21.3,-523.9],[-1.3,23.9,-497.1],[-28.1,27.5,-497.1],[-1.3,21.3,-523.9],[25.5,18.1,-523.9],[25.5,20.3,-497.1],[-1.3,23.9,-497.1],[25.5,18.1,-523.9],[52.3,15.1,-523.9],[52.3,16.9,-497.1],[25.5,20.3,-497.1],[52.3,15.1,-523.9],[79.1,12.4,-523.9],[79.1,14,-497.1],[52.3,16.9,-497.1],[79.1,12.4,-523.9],[105.9,10.2,-523.9],[105.9,11.6,-497.1],[79.1,14,-497.1],[105.9,10.2,-523.9],[132.6,8.6,-523.9],[132.6,9.8,-497.1],[105.9,11.6,-497.1],[132.6,8.6,-523.9],[159.4,7.5,-523.9],[159.4,8.8,-497.1],[132.6,9.8,-497.1],[159.4,7.5,-523.9],[186.2,7.1,-523.9],[186.2,8.5,-497.1],[159.4,8.8,-497.1],[186.2,7.1,-523.9],[213,7.3,-523.9],[213,9,-497.1],[186.2,8.5,-497.1],[213,7.3,-523.9],[239.8,8.3,-523.9],[239.8,10.4,-497.1],[213,9,-497.1],[293.4,11.9,-523.9],[320.1,14.4,-523.9],[320.1,18.5,-497.1],[293.4,15.2,-497.1],[320.1,14.4,-523.9],[346.9,17.3,-523.9],[346.9,22.2,-497.1],[320.1,18.5,-497.1],[346.9,17.3,-523.9],[373.7,20.2,-523.9],[373.7,26.1,-497.1],[346.9,22.2,-497.1],[373.7,20.2,-523.9],[400.5,23.2,-523.9],[400.5,29.9,-497.1],[373.7,26.1,-497.1],[400.5,23.2,-523.9],[427.3,25.8,-523.9],[427.3,33.2,-497.1],[400.5,29.9,-497.1],[427.3,25.8,-523.9],[454.1,27.9,-523.9],[454.1,36,-497.1],[427.3,33.2,-497.1],[454.1,27.9,-523.9],[480.8,29.3,-523.9],[480.8,37.8,-497.1],[454.1,36,-497.1],[480.8,29.3,-523.9],[507.6,30,-523.9],[507.6,38.7,-497.1],[480.8,37.8,-497.1],[507.6,30,-523.9],[534.4,29.7,-523.9],[534.4,38.4,-497.1],[507.6,38.7,-497.1],[534.4,29.7,-523.9],[561.2,28.7,-523.9],[561.2,37,-497.1],[534.4,38.4,-497.1],[561.2,28.7,-523.9],[588,26.8,-523.9],[588,34.6,-497.1],[561.2,37,-497.1],[588,26.8,-523.9],[614.8,24.4,-523.9],[614.8,31.4,-497.1],[588,34.6,-497.1],[614.8,24.4,-523.9],[641.5,21.5,-523.9],[641.5,27.7,-497.1],[614.8,31.4,-497.1],[641.5,21.5,-523.9],[668.3,18.4,-523.9],[668.3,23.8,-497.1],[641.5,27.7,-497.1],[668.3,18.4,-523.9],[695.1,15.3,-523.9],[695.1,19.8,-497.1],[668.3,23.8,-497.1],[695.1,15.3,-523.9],[721.9,12.4,-523.9],[721.9,16,-497.1],[695.1,19.8,-497.1],[721.9,12.4,-523.9],[748.7,4.9,-523.9],[748.7,5.6,-497.1],[721.9,16,-497.1],[-751.2,-.2,-497.1],[-724.4,.5,-497.1],[-724.4,.8,-470.4],[-751.2,-.2,-470.4],[-724.4,.5,-497.1],[-697.7,1.3,-497.1],[-697.7,1.9,-470.4],[-724.4,.8,-470.4],[-697.7,1.3,-497.1],[-670.9,1.9,-497.1],[-670.9,2.7,-470.4],[-697.7,1.9,-470.4],[-670.9,1.9,-497.1],[-644.1,2.8,-497.1],[-644.1,3.8,-470.4],[-670.9,2.7,-470.4],[-644.1,2.8,-497.1],[-617.3,3.9,-497.1],[-617.3,5.2,-470.4],[-644.1,3.8,-470.4],[-617.3,3.9,-497.1],[-590.5,5.2,-497.1],[-590.5,6.9,-470.4],[-617.3,5.2,-470.4],[-590.5,5.2,-497.1],[-563.7,6.8,-497.1],[-563.7,8.9,-470.4],[-590.5,6.9,-470.4],[-563.7,6.8,-497.1],[-537,8.7,-497.1],[-537,11.1,-470.4],[-563.7,8.9,-470.4],[-537,8.7,-497.1],[-510.2,10.8,-497.1],[-510.2,13.6,-470.4],[-537,11.1,-470.4],[-510.2,10.8,-497.1],[-483.4,13.2,-497.1],[-483.4,16.3,-470.4],[-510.2,13.6,-470.4],[-483.4,13.2,-497.1],[-456.6,15.9,-497.1],[-456.6,19.1,-470.4],[-483.4,16.3,-470.4],[-456.6,15.9,-497.1],[-429.8,18.7,-497.1],[-429.8,21.9,-470.4],[-456.6,19.1,-470.4],[-429.8,18.7,-497.1],[-403,21.7,-497.1],[-403,24.8,-470.4],[-429.8,21.9,-470.4],[-403,21.7,-497.1],[-376.3,24.8,-497.1],[-376.3,27.6,-470.4],[-403,24.8,-470.4],[-376.3,24.8,-497.1],[-349.5,27.9,-497.1],[-349.5,30.2,-470.4],[-376.3,27.6,-470.4],[-349.5,27.9,-497.1],[-322.7,30.9,-497.1],[-322.7,32.6,-470.4],[-349.5,30.2,-470.4],[-322.7,30.9,-497.1],[-295.9,33.7,-497.1],[-295.9,34.8,-470.4],[-322.7,32.6,-470.4],[-295.9,33.7,-497.1],[-269.1,36.1,-497.1],[-269.1,36.5,-470.4],[-295.9,34.8,-470.4],[-269.1,36.1,-497.1],[-242.3,38,-497.1],[-242.3,37.7,-470.4],[-269.1,36.5,-470.4],[-242.3,38,-497.1],[-215.5,39.3,-497.1],[-215.5,38.4,-470.4],[-242.3,37.7,-470.4],[-215.5,39.3,-497.1],[-188.8,39.9,-497.1],[-188.8,38.4,-470.4],[-215.5,38.4,-470.4],[-188.8,39.9,-497.1],[-162,39.6,-497.1],[-162,37.7,-470.4],[-188.8,38.4,-470.4],[-162,39.6,-497.1],[-135.2,38.5,-497.1],[-135.2,36.4,-470.4],[-162,37.7,-470.4],[-135.2,38.5,-497.1],[-108.4,36.7,-497.1],[-108.4,34.4,-470.4],[-135.2,36.4,-470.4],[-108.4,36.7,-497.1],[-81.6,34.1,-497.1],[-81.6,31.8,-470.4],[-108.4,34.4,-470.4],[-81.6,34.1,-497.1],[-54.8,31,-497.1],[-54.8,28.8,-470.4],[-81.6,31.8,-470.4],[-54.8,31,-497.1],[-28.1,27.5,-497.1],[-28.1,25.5,-470.4],[-54.8,28.8,-470.4],[-28.1,27.5,-497.1],[-1.3,23.9,-497.1],[-1.3,22.1,-470.4],[-28.1,25.5,-470.4],[-1.3,23.9,-497.1],[25.5,20.3,-497.1],[25.5,18.7,-470.4],[-1.3,22.1,-470.4],[25.5,20.3,-497.1],[52.3,16.9,-497.1],[52.3,15.7,-470.4],[25.5,18.7,-470.4],[52.3,16.9,-497.1],[79.1,14,-497.1],[79.1,13,-470.4],[52.3,15.7,-470.4],[79.1,14,-497.1],[105.9,11.6,-497.1],[105.9,10.9,-470.4],[79.1,13,-470.4],[105.9,11.6,-497.1],[132.6,9.8,-497.1],[132.6,9.4,-470.4],[105.9,10.9,-470.4],[132.6,9.8,-497.1],[159.4,8.8,-497.1],[159.4,8.6,-470.4],[132.6,9.4,-470.4],[159.4,8.8,-497.1],[186.2,8.5,-497.1],[186.2,8.6,-470.4],[159.4,8.6,-470.4],[186.2,8.5,-497.1],[213,9,-497.1],[213,9.4,-470.4],[186.2,8.6,-470.4],[213,9,-497.1],[239.8,10.4,-497.1],[239.8,11,-470.4],[213,9.4,-470.4],[266.6,12.4,-497.1],[293.4,15.2,-497.1],[293.4,16.6,-470.4],[266.6,13.5,-470.4],[293.4,15.2,-497.1],[320.1,18.5,-497.1],[320.1,20.3,-470.4],[293.4,16.6,-470.4],[320.1,18.5,-497.1],[346.9,22.2,-497.1],[346.9,24.5,-470.4],[320.1,20.3,-470.4],[346.9,22.2,-497.1],[373.7,26.1,-497.1],[373.7,28.7,-470.4],[346.9,24.5,-470.4],[373.7,26.1,-497.1],[400.5,29.9,-497.1],[400.5,32.9,-470.4],[373.7,28.7,-470.4],[400.5,29.9,-497.1],[427.3,33.2,-497.1],[427.3,36.7,-470.4],[400.5,32.9,-470.4],[427.3,33.2,-497.1],[454.1,36,-497.1],[454.1,39.7,-470.4],[427.3,36.7,-470.4],[454.1,36,-497.1],[480.8,37.8,-497.1],[480.8,41.7,-470.4],[454.1,39.7,-470.4],[480.8,37.8,-497.1],[507.6,38.7,-497.1],[507.6,42.6,-470.4],[480.8,41.7,-470.4],[507.6,38.7,-497.1],[534.4,38.4,-497.1],[534.4,42.3,-470.4],[507.6,42.6,-470.4],[534.4,38.4,-497.1],[561.2,37,-497.1],[561.2,40.8,-470.4],[534.4,42.3,-470.4],[561.2,37,-497.1],[588,34.6,-497.1],[588,38.1,-470.4],[561.2,40.8,-470.4],[588,34.6,-497.1],[614.8,31.4,-497.1],[614.8,34.7,-470.4],[588,38.1,-470.4],[614.8,31.4,-497.1],[641.5,27.7,-497.1],[641.5,30.6,-470.4],[614.8,34.7,-470.4],[641.5,27.7,-497.1],[668.3,23.8,-497.1],[668.3,26.2,-470.4],[641.5,30.6,-470.4],[668.3,23.8,-497.1],[695.1,19.8,-497.1],[695.1,21.8,-470.4],[668.3,26.2,-470.4],[695.1,19.8,-497.1],[721.9,16,-497.1],[721.9,17.6,-470.4],[695.1,21.8,-470.4],[721.9,16,-497.1],[748.7,5.6,-497.1],[748.7,6.2,-470.4],[721.9,17.6,-470.4],[-751.2,-.2,-470.4],[-724.4,.8,-470.4],[-724.4,1.2,-443.6],[-751.2,-.2,-443.6],[-724.4,.8,-470.4],[-697.7,1.9,-470.4],[-697.7,2.5,-443.6],[-724.4,1.2,-443.6],[-697.7,1.9,-470.4],[-670.9,2.7,-470.4],[-670.9,3.7,-443.6],[-697.7,2.5,-443.6],[-670.9,2.7,-470.4],[-644.1,3.8,-470.4],[-644.1,5.1,-443.6],[-670.9,3.7,-443.6],[-644.1,3.8,-470.4],[-617.3,5.2,-470.4],[-617.3,6.9,-443.6],[-644.1,5.1,-443.6],[-617.3,5.2,-470.4],[-590.5,6.9,-470.4],[-590.5,9,-443.6],[-617.3,6.9,-443.6],[-590.5,6.9,-470.4],[-563.7,8.9,-470.4],[-563.7,11.4,-443.6],[-590.5,9,-443.6],[-563.7,8.9,-470.4],[-537,11.1,-470.4],[-537,14,-443.6],[-563.7,11.4,-443.6],[-537,11.1,-470.4],[-510.2,13.6,-470.4],[-510.2,16.9,-443.6],[-537,14,-443.6],[-510.2,13.6,-470.4],[-483.4,16.3,-470.4],[-483.4,19.8,-443.6],[-510.2,16.9,-443.6],[-483.4,16.3,-470.4],[-456.6,19.1,-470.4],[-456.6,22.7,-443.6],[-483.4,19.8,-443.6],[-456.6,19.1,-470.4],[-429.8,21.9,-470.4],[-429.8,25.5,-443.6],[-456.6,22.7,-443.6],[-429.8,21.9,-470.4],[-403,24.8,-470.4],[-403,28.1,-443.6],[-429.8,25.5,-443.6],[-403,24.8,-470.4],[-376.3,27.6,-470.4],[-376.3,30.5,-443.6],[-403,28.1,-443.6],[-376.3,27.6,-470.4],[-349.5,30.2,-470.4],[-349.5,32.5,-443.6],[-376.3,30.5,-443.6],[-349.5,30.2,-470.4],[-322.7,32.6,-470.4],[-322.7,34.1,-443.6],[-349.5,32.5,-443.6],[-322.7,32.6,-470.4],[-295.9,34.8,-470.4],[-295.9,35.3,-443.6],[-322.7,34.1,-443.6],[-295.9,34.8,-470.4],[-269.1,36.5,-470.4],[-269.1,36.1,-443.6],[-295.9,35.3,-443.6],[-269.1,36.5,-470.4],[-242.3,37.7,-470.4],[-242.3,36.4,-443.6],[-269.1,36.1,-443.6],[-242.3,37.7,-470.4],[-215.5,38.4,-470.4],[-215.5,36.3,-443.6],[-242.3,36.4,-443.6],[-215.5,38.4,-470.4],[-188.8,38.4,-470.4],[-188.8,35.6,-443.6],[-215.5,36.3,-443.6],[-162,37.7,-470.4],[-135.2,36.4,-470.4],[-135.2,32.7,-443.6],[-162,34.4,-443.6],[-135.2,36.4,-470.4],[-108.4,34.4,-470.4],[-108.4,30.6,-443.6],[-135.2,32.7,-443.6],[-108.4,34.4,-470.4],[-81.6,31.8,-470.4],[-81.6,28,-443.6],[-108.4,30.6,-443.6],[-81.6,31.8,-470.4],[-54.8,28.8,-470.4],[-54.8,25.2,-443.6],[-81.6,28,-443.6],[-54.8,28.8,-470.4],[-28.1,25.5,-470.4],[-28.1,22.2,-443.6],[-54.8,25.2,-443.6],[-28.1,25.5,-470.4],[-1.3,22.1,-470.4],[-1.3,19.2,-443.6],[-28.1,22.2,-443.6],[-1.3,22.1,-470.4],[25.5,18.7,-470.4],[25.5,16.3,-443.6],[-1.3,19.2,-443.6],[25.5,18.7,-470.4],[52.3,15.7,-470.4],[52.3,13.6,-443.6],[25.5,16.3,-443.6],[52.3,15.7,-470.4],[79.1,13,-470.4],[79.1,11.4,-443.6],[52.3,13.6,-443.6],[79.1,13,-470.4],[105.9,10.9,-470.4],[105.9,9.6,-443.6],[79.1,11.4,-443.6],[105.9,10.9,-470.4],[132.6,9.4,-470.4],[132.6,8.5,-443.6],[105.9,9.6,-443.6],[132.6,9.4,-470.4],[159.4,8.6,-470.4],[159.4,8.1,-443.6],[132.6,8.5,-443.6],[159.4,8.6,-470.4],[186.2,8.6,-470.4],[186.2,8.4,-443.6],[159.4,8.1,-443.6],[186.2,8.6,-470.4],[213,9.4,-470.4],[213,9.2,-443.6],[186.2,8.4,-443.6],[213,9.4,-470.4],[239.8,11,-470.4],[239.8,10.2,-443.6],[213,9.2,-443.6],[239.8,11,-470.4],[266.6,13.5,-470.4],[266.6,12.5,-443.6],[239.8,10.2,-443.6],[266.6,13.5,-470.4],[293.4,16.6,-470.4],[293.4,15.7,-443.6],[266.6,12.5,-443.6],[293.4,16.6,-470.4],[320.1,20.3,-470.4],[320.1,19.5,-443.6],[293.4,15.7,-443.6],[320.1,20.3,-470.4],[346.9,24.5,-470.4],[346.9,23.8,-443.6],[320.1,19.5,-443.6],[346.9,24.5,-470.4],[373.7,28.7,-470.4],[373.7,30.6,-443.6],[346.9,23.8,-443.6],[373.7,28.7,-470.4],[400.5,32.9,-470.4],[400.5,35.3,-443.6],[373.7,30.6,-443.6],[400.5,32.9,-470.4],[427.3,36.7,-470.4],[427.3,39.3,-443.6],[400.5,35.3,-443.6],[427.3,36.7,-470.4],[454.1,39.7,-470.4],[454.1,42.6,-443.6],[427.3,39.3,-443.6],[454.1,39.7,-470.4],[480.8,41.7,-470.4],[480.8,44.8,-443.6],[454.1,42.6,-443.6],[480.8,41.7,-470.4],[507.6,42.6,-470.4],[507.6,45.8,-443.6],[480.8,44.8,-443.6],[507.6,42.6,-470.4],[534.4,42.3,-470.4],[534.4,45.4,-443.6],[507.6,45.8,-443.6],[534.4,42.3,-470.4],[561.2,40.8,-470.4],[561.2,43.8,-443.6],[534.4,45.4,-443.6],[561.2,40.8,-470.4],[588,38.1,-470.4],[588,41,-443.6],[561.2,43.8,-443.6],[588,38.1,-470.4],[614.8,34.7,-470.4],[614.8,37.2,-443.6],[588,41,-443.6],[614.8,34.7,-470.4],[641.5,30.6,-470.4],[641.5,32.9,-443.6],[614.8,37.2,-443.6],[641.5,30.6,-470.4],[668.3,26.2,-470.4],[668.3,28.2,-443.6],[641.5,32.9,-443.6],[668.3,26.2,-470.4],[695.1,21.8,-470.4],[695.1,23.4,-443.6],[668.3,28.2,-443.6],[695.1,21.8,-470.4],[721.9,17.6,-470.4],[721.9,18.9,-443.6],[695.1,23.4,-443.6],[721.9,17.6,-470.4],[748.7,6.2,-470.4],[748.7,6.7,-443.6],[721.9,18.9,-443.6],[-751.2,-.2,-443.6],[-724.4,1.2,-443.6],[-724.4,1.6,-416.8],[-751.2,-.2,-416.8],[-724.4,1.2,-443.6],[-697.7,2.5,-443.6],[-697.7,3.3,-416.8],[-724.4,1.6,-416.8],[-697.7,2.5,-443.6],[-670.9,3.7,-443.6],[-670.9,4.7,-416.8],[-697.7,3.3,-416.8],[-670.9,3.7,-443.6],[-644.1,5.1,-443.6],[-644.1,6.5,-416.8],[-670.9,4.7,-416.8],[-644.1,5.1,-443.6],[-617.3,6.9,-443.6],[-617.3,8.7,-416.8],[-644.1,6.5,-416.8],[-617.3,6.9,-443.6],[-590.5,9,-443.6],[-590.5,11.2,-416.8],[-617.3,8.7,-416.8],[-590.5,9,-443.6],[-563.7,11.4,-443.6],[-563.7,14.1,-416.8],[-590.5,11.2,-416.8],[-563.7,11.4,-443.6],[-537,14,-443.6],[-537,17.2,-416.8],[-563.7,14.1,-416.8],[-537,14,-443.6],[-510.2,16.9,-443.6],[-510.2,20.5,-416.8],[-537,17.2,-416.8],[-510.2,16.9,-443.6],[-483.4,19.8,-443.6],[-483.4,23.7,-416.8],[-510.2,20.5,-416.8],[-483.4,19.8,-443.6],[-456.6,22.7,-443.6],[-456.6,26.7,-416.8],[-483.4,23.7,-416.8],[-456.6,22.7,-443.6],[-429.8,25.5,-443.6],[-429.8,29.4,-416.8],[-456.6,26.7,-416.8],[-429.8,25.5,-443.6],[-403,28.1,-443.6],[-403,31.7,-416.8],[-429.8,29.4,-416.8],[-403,28.1,-443.6],[-376.3,30.5,-443.6],[-376.3,33.5,-416.8],[-403,31.7,-416.8],[-376.3,30.5,-443.6],[-349.5,32.5,-443.6],[-349.5,34.7,-416.8],[-376.3,33.5,-416.8],[-349.5,32.5,-443.6],[-322.7,34.1,-443.6],[-322.7,35.4,-416.8],[-349.5,34.7,-416.8],[-322.7,34.1,-443.6],[-295.9,35.3,-443.6],[-295.9,35.6,-416.8],[-322.7,35.4,-416.8],[-295.9,35.3,-443.6],[-269.1,36.1,-443.6],[-269.1,35.3,-416.8],[-295.9,35.6,-416.8],[-269.1,36.1,-443.6],[-242.3,36.4,-443.6],[-242.3,34.6,-416.8],[-269.1,35.3,-416.8],[-242.3,36.4,-443.6],[-215.5,36.3,-443.6],[-215.5,33.6,-416.8],[-242.3,34.6,-416.8],[-215.5,36.3,-443.6],[-188.8,35.6,-443.6],[-188.8,32.1,-416.8],[-215.5,33.6,-416.8],[-188.8,35.6,-443.6],[-162,34.4,-443.6],[-162,30.4,-416.8],[-188.8,32.1,-416.8],[-162,34.4,-443.6],[-135.2,32.7,-443.6],[-135.2,28.3,-416.8],[-162,30.4,-416.8],[-135.2,32.7,-443.6],[-108.4,30.6,-443.6],[-108.4,26.1,-416.8],[-135.2,28.3,-416.8],[-108.4,30.6,-443.6],[-81.6,28,-443.6],[-81.6,23.6,-416.8],[-108.4,26.1,-416.8],[-81.6,28,-443.6],[-54.8,25.2,-443.6],[-54.8,21,-416.8],[-81.6,23.6,-416.8],[-54.8,25.2,-443.6],[-28.1,22.2,-443.6],[-28.1,18.3,-416.8],[-54.8,21,-416.8],[-28.1,22.2,-443.6],[-1.3,19.2,-443.6],[-1.3,15.8,-416.8],[-28.1,18.3,-416.8],[-1.3,19.2,-443.6],[25.5,16.3,-443.6],[25.5,13.3,-416.8],[-1.3,15.8,-416.8],[25.5,16.3,-443.6],[52.3,13.6,-443.6],[52.3,10.8,-416.8],[25.5,13.3,-416.8],[52.3,13.6,-443.6],[79.1,11.4,-443.6],[79.1,8.5,-416.8],[52.3,10.8,-416.8],[79.1,11.4,-443.6],[105.9,9.6,-443.6],[105.9,6.7,-416.8],[79.1,8.5,-416.8],[105.9,9.6,-443.6],[132.6,8.5,-443.6],[132.6,5.6,-416.8],[105.9,6.7,-416.8],[132.6,8.5,-443.6],[159.4,8.1,-443.6],[159.4,5,-416.8],[132.6,5.6,-416.8],[159.4,8.1,-443.6],[186.2,8.4,-443.6],[186.2,4.9,-416.8],[159.4,5,-416.8],[186.2,8.4,-443.6],[213,9.2,-443.6],[213,5.1,-416.8],[186.2,4.9,-416.8],[213,9.2,-443.6],[239.8,10.2,-443.6],[239.8,5.6,-416.8],[213,5.1,-416.8],[239.8,10.2,-443.6],[266.6,12.5,-443.6],[266.6,6.7,-416.8],[239.8,5.6,-416.8],[266.6,12.5,-443.6],[293.4,15.7,-443.6],[293.4,8.6,-416.8],[266.6,6.7,-416.8],[293.4,15.7,-443.6],[320.1,19.5,-443.6],[320.1,10.9,-416.8],[293.4,8.6,-416.8],[320.1,19.5,-443.6],[346.9,23.8,-443.6],[346.9,13.5,-416.8],[320.1,10.9,-416.8],[346.9,23.8,-443.6],[373.7,30.6,-443.6],[373.7,19.8,-416.8],[346.9,13.5,-416.8],[373.7,30.6,-443.6],[400.5,35.3,-443.6],[400.5,29.1,-416.8],[373.7,19.8,-416.8],[400.5,35.3,-443.6],[427.3,39.3,-443.6],[427.3,39.6,-416.8],[400.5,29.1,-416.8],[427.3,39.3,-443.6],[454.1,42.6,-443.6],[454.1,44.5,-416.8],[427.3,39.6,-416.8],[454.1,42.6,-443.6],[480.8,44.8,-443.6],[480.8,46.8,-416.8],[454.1,44.5,-416.8],[480.8,44.8,-443.6],[507.6,45.8,-443.6],[507.6,47.9,-416.8],[480.8,46.8,-416.8],[507.6,45.8,-443.6],[534.4,45.4,-443.6],[534.4,47.5,-416.8],[507.6,47.9,-416.8],[534.4,45.4,-443.6],[561.2,43.8,-443.6],[561.2,45.8,-416.8],[534.4,47.5,-416.8],[561.2,43.8,-443.6],[588,41,-443.6],[588,42.8,-416.8],[561.2,45.8,-416.8],[588,41,-443.6],[614.8,37.2,-443.6],[614.8,38.9,-416.8],[588,42.8,-416.8],[614.8,37.2,-443.6],[641.5,32.9,-443.6],[641.5,34.4,-416.8],[614.8,38.9,-416.8],[641.5,32.9,-443.6],[668.3,28.2,-443.6],[668.3,29.5,-416.8],[641.5,34.4,-416.8],[668.3,28.2,-443.6],[695.1,23.4,-443.6],[695.1,24.5,-416.8],[668.3,29.5,-416.8],[695.1,23.4,-443.6],[721.9,18.9,-443.6],[721.9,19.8,-416.8],[695.1,24.5,-416.8],[721.9,18.9,-443.6],[748.7,6.7,-443.6],[748.7,7,-416.8],[721.9,19.8,-416.8],[-751.2,-.2,-416.8],[-724.4,1.6,-416.8],[-724.4,2,-390.1],[-751.2,-.2,-390.1],[-724.4,1.6,-416.8],[-697.7,3.3,-416.8],[-697.7,4,-390.1],[-724.4,2,-390.1],[-697.7,3.3,-416.8],[-670.9,4.7,-416.8],[-670.9,5.7,-390.1],[-697.7,4,-390.1],[-670.9,4.7,-416.8],[-644.1,6.5,-416.8],[-644.1,7.9,-390.1],[-670.9,5.7,-390.1],[-644.1,6.5,-416.8],[-617.3,8.7,-416.8],[-617.3,10.5,-390.1],[-644.1,7.9,-390.1],[-617.3,8.7,-416.8],[-590.5,11.2,-416.8],[-590.5,13.5,-390.1],[-617.3,10.5,-390.1],[-590.5,11.2,-416.8],[-563.7,14.1,-416.8],[-563.7,16.9,-390.1],[-590.5,13.5,-390.1],[-563.7,14.1,-416.8],[-537,17.2,-416.8],[-537,20.4,-390.1],[-563.7,16.9,-390.1],[-537,17.2,-416.8],[-510.2,20.5,-416.8],[-510.2,24.1,-390.1],[-537,20.4,-390.1],[-510.2,20.5,-416.8],[-483.4,23.7,-416.8],[-483.4,27.6,-390.1],[-510.2,24.1,-390.1],[-483.4,23.7,-416.8],[-456.6,26.7,-416.8],[-456.6,30.7,-390.1],[-483.4,27.6,-390.1],[-456.6,26.7,-416.8],[-429.8,29.4,-416.8],[-429.8,33.3,-390.1],[-456.6,30.7,-390.1],[-429.8,29.4,-416.8],[-403,31.7,-416.8],[-403,35.3,-390.1],[-429.8,33.3,-390.1],[-403,31.7,-416.8],[-376.3,33.5,-416.8],[-376.3,36.5,-390.1],[-403,35.3,-390.1],[-376.3,33.5,-416.8],[-349.5,34.7,-416.8],[-349.5,37,-390.1],[-376.3,36.5,-390.1],[-349.5,34.7,-416.8],[-322.7,35.4,-416.8],[-322.7,36.8,-390.1],[-349.5,37,-390.1],[-322.7,35.4,-416.8],[-295.9,35.6,-416.8],[-295.9,35.9,-390.1],[-322.7,36.8,-390.1],[-295.9,35.6,-416.8],[-269.1,35.3,-416.8],[-269.1,34.6,-390.1],[-295.9,35.9,-390.1],[-269.1,35.3,-416.8],[-242.3,34.6,-416.8],[-242.3,32.8,-390.1],[-269.1,34.6,-390.1],[-242.3,34.6,-416.8],[-215.5,33.6,-416.8],[-215.5,30.8,-390.1],[-242.3,32.8,-390.1],[-215.5,33.6,-416.8],[-188.8,32.1,-416.8],[-188.8,28.6,-390.1],[-215.5,30.8,-390.1],[-188.8,32.1,-416.8],[-162,30.4,-416.8],[-162,26.3,-390.1],[-188.8,28.6,-390.1],[-162,30.4,-416.8],[-135.2,28.3,-416.8],[-135.2,23.9,-390.1],[-162,26.3,-390.1],[-135.2,28.3,-416.8],[-108.4,26.1,-416.8],[-108.4,21.5,-390.1],[-135.2,23.9,-390.1],[-108.4,26.1,-416.8],[-81.6,23.6,-416.8],[-81.6,19,-390.1],[-108.4,21.5,-390.1],[-81.6,23.6,-416.8],[-54.8,21,-416.8],[-54.8,16.7,-390.1],[-81.6,19,-390.1],[-54.8,21,-416.8],[-28.1,18.3,-416.8],[-28.1,14.4,-390.1],[-54.8,16.7,-390.1],[-28.1,18.3,-416.8],[-1.3,15.8,-416.8],[-1.3,10.3,-390.1],[-28.1,14.4,-390.1],[-1.3,15.8,-416.8],[25.5,13.3,-416.8],[25.5,6.5,-390.1],[-1.3,10.3,-390.1],[25.5,13.3,-416.8],[52.3,10.8,-416.8],[52.3,4.8,-390.1],[25.5,6.5,-390.1],[52.3,10.8,-416.8],[79.1,8.5,-416.8],[79.1,3.6,-390.1],[52.3,4.8,-390.1],[79.1,8.5,-416.8],[105.9,6.7,-416.8],[105.9,2.7,-390.1],[79.1,3.6,-390.1],[105.9,6.7,-416.8],[132.6,5.6,-416.8],[132.6,2.1,-390.1],[105.9,2.7,-390.1],[132.6,5.6,-416.8],[159.4,5,-416.8],[159.4,1.7,-390.1],[132.6,2.1,-390.1],[159.4,5,-416.8],[186.2,4.9,-416.8],[186.2,1.5,-390.1],[159.4,1.7,-390.1],[186.2,4.9,-416.8],[213,5.1,-416.8],[213,1.2,-390.1],[186.2,1.5,-390.1],[213,5.1,-416.8],[239.8,5.6,-416.8],[239.8,.8,-390.1],[213,1.2,-390.1],[239.8,5.6,-416.8],[266.6,6.7,-416.8],[266.6,.6,-390.1],[239.8,.8,-390.1],[266.6,6.7,-416.8],[293.4,8.6,-416.8],[293.4,1,-390.1],[266.6,.6,-390.1],[293.4,8.6,-416.8],[320.1,10.9,-416.8],[320.1,1.5,-390.1],[293.4,1,-390.1],[320.1,10.9,-416.8],[346.9,13.5,-416.8],[346.9,2.2,-390.1],[320.1,1.5,-390.1],[346.9,13.5,-416.8],[373.7,19.8,-416.8],[373.7,7.9,-390.1],[346.9,2.2,-390.1],[373.7,19.8,-416.8],[400.5,29.1,-416.8],[400.5,15.5,-390.1],[373.7,7.9,-390.1],[400.5,29.1,-416.8],[427.3,39.6,-416.8],[427.3,24.5,-390.1],[400.5,15.5,-390.1],[427.3,39.6,-416.8],[454.1,44.5,-416.8],[454.1,34.4,-390.1],[427.3,24.5,-390.1],[454.1,44.5,-416.8],[480.8,46.8,-416.8],[480.8,44.4,-390.1],[454.1,34.4,-390.1],[480.8,46.8,-416.8],[507.6,47.9,-416.8],[507.6,48.7,-390.1],[480.8,44.4,-390.1],[507.6,47.9,-416.8],[534.4,47.5,-416.8],[534.4,48.4,-390.1],[507.6,48.7,-390.1],[534.4,47.5,-416.8],[561.2,45.8,-416.8],[561.2,46.6,-390.1],[534.4,48.4,-390.1],[561.2,45.8,-416.8],[588,42.8,-416.8],[588,43.6,-390.1],[561.2,46.6,-390.1],[588,42.8,-416.8],[614.8,38.9,-416.8],[614.8,39.7,-390.1],[588,43.6,-390.1],[614.8,38.9,-416.8],[641.5,34.4,-416.8],[641.5,35,-390.1],[614.8,39.7,-390.1],[641.5,34.4,-416.8],[668.3,29.5,-416.8],[668.3,30,-390.1],[641.5,35,-390.1],[668.3,29.5,-416.8],[695.1,24.5,-416.8],[695.1,25,-390.1],[668.3,30,-390.1],[695.1,24.5,-416.8],[721.9,19.8,-416.8],[721.9,20.2,-390.1],[695.1,25,-390.1],[721.9,19.8,-416.8],[748.7,7,-416.8],[748.7,7.1,-390.1],[721.9,20.2,-390.1],[-751.2,-.2,-390.1],[-724.4,2,-390.1],[-724.4,2.3,-363.3],[-751.2,-.2,-363.3],[-724.4,2,-390.1],[-697.7,4,-390.1],[-697.7,4.7,-363.3],[-724.4,2.3,-363.3],[-697.7,4,-390.1],[-670.9,5.7,-390.1],[-670.9,6.7,-363.3],[-697.7,4.7,-363.3],[-670.9,5.7,-390.1],[-644.1,7.9,-390.1],[-644.1,9.1,-363.3],[-670.9,6.7,-363.3],[-644.1,7.9,-390.1],[-617.3,10.5,-390.1],[-617.3,12.1,-363.3],[-644.1,9.1,-363.3],[-617.3,10.5,-390.1],[-590.5,13.5,-390.1],[-590.5,15.5,-363.3],[-617.3,12.1,-363.3],[-590.5,13.5,-390.1],[-563.7,16.9,-390.1],[-563.7,19.3,-363.3],[-590.5,15.5,-363.3],[-563.7,16.9,-390.1],[-537,20.4,-390.1],[-537,23.3,-363.3],[-563.7,19.3,-363.3],[-537,20.4,-390.1],[-510.2,24.1,-390.1],[-510.2,27.3,-363.3],[-537,23.3,-363.3],[-510.2,24.1,-390.1],[-483.4,27.6,-390.1],[-483.4,31,-363.3],[-510.2,27.3,-363.3],[-483.4,27.6,-390.1],[-456.6,30.7,-390.1],[-456.6,34.2,-363.3],[-483.4,31,-363.3],[-456.6,30.7,-390.1],[-429.8,33.3,-390.1],[-429.8,36.8,-363.3],[-456.6,34.2,-363.3],[-429.8,33.3,-390.1],[-403,35.3,-390.1],[-403,38.5,-363.3],[-429.8,36.8,-363.3],[-403,35.3,-390.1],[-376.3,36.5,-390.1],[-376.3,39.2,-363.3],[-403,38.5,-363.3],[-376.3,36.5,-390.1],[-349.5,37,-390.1],[-349.5,39,-363.3],[-376.3,39.2,-363.3],[-349.5,37,-390.1],[-322.7,36.8,-390.1],[-322.7,38,-363.3],[-349.5,39,-363.3],[-322.7,36.8,-390.1],[-295.9,35.9,-390.1],[-295.9,36.2,-363.3],[-322.7,38,-363.3],[-295.9,35.9,-390.1],[-269.1,34.6,-390.1],[-269.1,33.8,-363.3],[-295.9,36.2,-363.3],[-269.1,34.6,-390.1],[-242.3,32.8,-390.1],[-242.3,31.2,-363.3],[-269.1,33.8,-363.3],[-242.3,32.8,-390.1],[-215.5,30.8,-390.1],[-215.5,28.3,-363.3],[-242.3,31.2,-363.3],[-215.5,30.8,-390.1],[-188.8,28.6,-390.1],[-188.8,25.4,-363.3],[-215.5,28.3,-363.3],[-188.8,28.6,-390.1],[-162,26.3,-390.1],[-162,22.6,-363.3],[-188.8,25.4,-363.3],[-162,26.3,-390.1],[-135.2,23.9,-390.1],[-135.2,19.8,-363.3],[-162,22.6,-363.3],[-135.2,23.9,-390.1],[-108.4,21.5,-390.1],[-108.4,17.3,-363.3],[-135.2,19.8,-363.3],[-108.4,21.5,-390.1],[-81.6,19,-390.1],[-81.6,15,-363.3],[-108.4,17.3,-363.3],[-81.6,19,-390.1],[-54.8,16.7,-390.1],[-54.8,12.8,-363.3],[-81.6,15,-363.3],[-54.8,16.7,-390.1],[-28.1,14.4,-390.1],[-28.1,10.4,-363.3],[-54.8,12.8,-363.3],[-28.1,14.4,-390.1],[-1.3,10.3,-390.1],[-1.3,5.2,-363.3],[-28.1,10.4,-363.3],[-1.3,10.3,-390.1],[25.5,6.5,-390.1],[25.5,1.9,-363.3],[-1.3,5.2,-363.3],[25.5,6.5,-390.1],[52.3,4.8,-390.1],[52.3,.8,-363.3],[25.5,1.9,-363.3],[105.9,2.7,-390.1],[132.6,2.1,-390.1],[132.6,-.2,-363.3],[105.9,-.1,-363.3],[132.6,2.1,-390.1],[159.4,1.7,-390.1],[159.4,-.2,-363.3],[132.6,-.2,-363.3],[373.7,7.9,-390.1],[400.5,15.5,-390.1],[400.5,1.4,-363.3],[373.7,-.2,-363.3],[400.5,15.5,-390.1],[427.3,24.5,-390.1],[427.3,8.7,-363.3],[400.5,1.4,-363.3],[427.3,24.5,-390.1],[454.1,34.4,-390.1],[454.1,17.2,-363.3],[427.3,8.7,-363.3],[454.1,34.4,-390.1],[480.8,44.4,-390.1],[480.8,26.3,-363.3],[454.1,17.2,-363.3],[480.8,44.4,-390.1],[507.6,48.7,-390.1],[507.6,35.2,-363.3],[480.8,26.3,-363.3],[507.6,48.7,-390.1],[534.4,48.4,-390.1],[534.4,43.2,-363.3],[507.6,35.2,-363.3],[534.4,48.4,-390.1],[561.2,46.6,-390.1],[561.2,46.2,-363.3],[534.4,43.2,-363.3],[561.2,46.6,-390.1],[588,43.6,-390.1],[588,43.3,-363.3],[561.2,46.2,-363.3],[588,43.6,-390.1],[614.8,39.7,-390.1],[614.8,39.3,-363.3],[588,43.3,-363.3],[614.8,39.7,-390.1],[641.5,35,-390.1],[641.5,34.7,-363.3],[614.8,39.3,-363.3],[641.5,35,-390.1],[668.3,30,-390.1],[668.3,29.8,-363.3],[641.5,34.7,-363.3],[668.3,30,-390.1],[695.1,25,-390.1],[695.1,24.8,-363.3],[668.3,29.8,-363.3],[695.1,25,-390.1],[721.9,20.2,-390.1],[721.9,20,-363.3],[695.1,24.8,-363.3],[721.9,20.2,-390.1],[748.7,7.1,-390.1],[748.7,7,-363.3],[721.9,20,-363.3],[-751.2,-.2,-363.3],[-724.4,2.3,-363.3],[-724.4,2.6,-336.6],[-751.2,-.2,-336.6],[-724.4,2.3,-363.3],[-697.7,4.7,-363.3],[-697.7,5.2,-336.6],[-724.4,2.6,-336.6],[-697.7,4.7,-363.3],[-670.9,6.7,-363.3],[-670.9,7.4,-336.6],[-697.7,5.2,-336.6],[-670.9,6.7,-363.3],[-644.1,9.1,-363.3],[-644.1,10.1,-336.6],[-670.9,7.4,-336.6],[-563.7,19.3,-363.3],[-537,23.3,-363.3],[-537,25.4,-336.6],[-563.7,21.1,-336.6],[-510.2,27.3,-363.3],[-483.4,31,-363.3],[-483.4,33.5,-336.6],[-510.2,29.6,-336.6],[-483.4,31,-363.3],[-456.6,34.2,-363.3],[-456.6,36.8,-336.6],[-483.4,33.5,-336.6],[-456.6,34.2,-363.3],[-429.8,36.8,-363.3],[-429.8,39.2,-336.6],[-456.6,36.8,-336.6],[-429.8,36.8,-363.3],[-403,38.5,-363.3],[-403,40.7,-336.6],[-429.8,39.2,-336.6],[-403,38.5,-363.3],[-376.3,39.2,-363.3],[-376.3,41,-336.6],[-403,40.7,-336.6],[-376.3,39.2,-363.3],[-349.5,39,-363.3],[-349.5,40.3,-336.6],[-376.3,41,-336.6],[-349.5,39,-363.3],[-322.7,38,-363.3],[-322.7,38.6,-336.6],[-349.5,40.3,-336.6],[-322.7,38,-363.3],[-295.9,36.2,-363.3],[-295.9,36.1,-336.6],[-322.7,38.6,-336.6],[-295.9,36.2,-363.3],[-269.1,33.8,-363.3],[-269.1,33,-336.6],[-295.9,36.1,-336.6],[-269.1,33.8,-363.3],[-242.3,31.2,-363.3],[-242.3,29.6,-336.6],[-269.1,33,-336.6],[-242.3,31.2,-363.3],[-215.5,28.3,-363.3],[-215.5,26.1,-336.6],[-242.3,29.6,-336.6],[-215.5,28.3,-363.3],[-188.8,25.4,-363.3],[-188.8,22.6,-336.6],[-215.5,26.1,-336.6],[-188.8,25.4,-363.3],[-162,22.6,-363.3],[-162,19.4,-336.6],[-188.8,22.6,-336.6],[-162,22.6,-363.3],[-135.2,19.8,-363.3],[-135.2,16.5,-336.6],[-162,19.4,-336.6],[-135.2,19.8,-363.3],[-108.4,17.3,-363.3],[-108.4,13.9,-336.6],[-135.2,16.5,-336.6],[-108.4,17.3,-363.3],[-81.6,15,-363.3],[-81.6,11.6,-336.6],[-108.4,13.9,-336.6],[-81.6,15,-363.3],[-54.8,12.8,-363.3],[-54.8,9.6,-336.6],[-81.6,11.6,-336.6],[-54.8,12.8,-363.3],[-28.1,10.4,-363.3],[-28.1,7.1,-336.6],[-54.8,9.6,-336.6],[-28.1,10.4,-363.3],[-1.3,5.2,-363.3],[-1.3,3,-336.6],[-28.1,7.1,-336.6],[-1.3,5.2,-363.3],[25.5,1.9,-363.3],[25.5,.2,-336.6],[-1.3,3,-336.6],[454.1,17.2,-363.3],[480.8,26.3,-363.3],[480.8,8.2,-336.6],[454.1,.3,-336.6],[480.8,26.3,-363.3],[507.6,35.2,-363.3],[507.6,16.5,-336.6],[480.8,8.2,-336.6],[507.6,35.2,-363.3],[534.4,43.2,-363.3],[534.4,24.3,-336.6],[507.6,16.5,-336.6],[534.4,43.2,-363.3],[561.2,46.2,-363.3],[561.2,31.1,-336.6],[534.4,24.3,-336.6],[561.2,46.2,-363.3],[588,43.3,-363.3],[588,36.4,-336.6],[561.2,31.1,-336.6],[588,43.3,-363.3],[614.8,39.3,-363.3],[614.8,38,-336.6],[588,36.4,-336.6],[614.8,39.3,-363.3],[641.5,34.7,-363.3],[641.5,33.5,-336.6],[614.8,38,-336.6],[641.5,34.7,-363.3],[668.3,29.8,-363.3],[668.3,28.7,-336.6],[641.5,33.5,-336.6],[668.3,29.8,-363.3],[695.1,24.8,-363.3],[695.1,23.9,-336.6],[668.3,28.7,-336.6],[695.1,24.8,-363.3],[721.9,20,-363.3],[721.9,19.3,-336.6],[695.1,23.9,-336.6],[721.9,20,-363.3],[748.7,7,-363.3],[748.7,6.8,-336.6],[721.9,19.3,-336.6],[-751.2,-.2,-336.6],[-724.4,2.6,-336.6],[-724.4,2.7,-309.8],[-751.2,-.2,-309.8],[-724.4,2.6,-336.6],[-697.7,5.2,-336.6],[-697.7,5.4,-309.8],[-724.4,2.7,-309.8],[-697.7,5.2,-336.6],[-670.9,7.4,-336.6],[-670.9,7.7,-309.8],[-697.7,5.4,-309.8],[-670.9,7.4,-336.6],[-644.1,10.1,-336.6],[-644.1,10.5,-309.8],[-670.9,7.7,-309.8],[-644.1,10.1,-336.6],[-617.3,13.3,-336.6],[-617.3,13.9,-309.8],[-644.1,10.5,-309.8],[-617.3,13.3,-336.6],[-590.5,17,-336.6],[-590.5,17.7,-309.8],[-617.3,13.9,-309.8],[-590.5,17,-336.6],[-563.7,21.1,-336.6],[-563.7,22,-309.8],[-590.5,17.7,-309.8],[-563.7,21.1,-336.6],[-537,25.4,-336.6],[-537,26.3,-309.8],[-563.7,22,-309.8],[-537,25.4,-336.6],[-510.2,29.6,-336.6],[-510.2,30.7,-309.8],[-537,26.3,-309.8],[-510.2,29.6,-336.6],[-483.4,33.5,-336.6],[-483.4,34.6,-309.8],[-510.2,30.7,-309.8],[-483.4,33.5,-336.6],[-456.6,36.8,-336.6],[-456.6,37.8,-309.8],[-483.4,34.6,-309.8],[-456.6,36.8,-336.6],[-429.8,39.2,-336.6],[-429.8,40.2,-309.8],[-456.6,37.8,-309.8],[-429.8,39.2,-336.6],[-403,40.7,-336.6],[-403,41.4,-309.8],[-429.8,40.2,-309.8],[-403,40.7,-336.6],[-376.3,41,-336.6],[-376.3,41.5,-309.8],[-403,41.4,-309.8],[-376.3,41,-336.6],[-349.5,40.3,-336.6],[-349.5,40.4,-309.8],[-376.3,41.5,-309.8],[-349.5,40.3,-336.6],[-322.7,38.6,-336.6],[-322.7,38.2,-309.8],[-349.5,40.4,-309.8],[-322.7,38.6,-336.6],[-295.9,36.1,-336.6],[-295.9,35.3,-309.8],[-322.7,38.2,-309.8],[-295.9,36.1,-336.6],[-269.1,33,-336.6],[-269.1,31.7,-309.8],[-295.9,35.3,-309.8],[-269.1,33,-336.6],[-242.3,29.6,-336.6],[-242.3,27.9,-309.8],[-269.1,31.7,-309.8],[-242.3,29.6,-336.6],[-215.5,26.1,-336.6],[-215.5,24,-309.8],[-242.3,27.9,-309.8],[-215.5,26.1,-336.6],[-188.8,22.6,-336.6],[-188.8,20.2,-309.8],[-215.5,24,-309.8],[-188.8,22.6,-336.6],[-162,19.4,-336.6],[-162,16.8,-309.8],[-188.8,20.2,-309.8],[-162,19.4,-336.6],[-135.2,16.5,-336.6],[-135.2,13.8,-309.8],[-162,16.8,-309.8],[-135.2,16.5,-336.6],[-108.4,13.9,-336.6],[-108.4,11.2,-309.8],[-135.2,13.8,-309.8],[-108.4,13.9,-336.6],[-81.6,11.6,-336.6],[-81.6,9,-309.8],[-108.4,11.2,-309.8],[-81.6,11.6,-336.6],[-54.8,9.6,-336.6],[-54.8,7.2,-309.8],[-81.6,9,-309.8],[-54.8,9.6,-336.6],[-28.1,7.1,-336.6],[-28.1,4.9,-309.8],[-54.8,7.2,-309.8],[-28.1,7.1,-336.6],[-1.3,3,-336.6],[-1.3,2,-309.8],[-28.1,4.9,-309.8],[-1.3,3,-336.6],[25.5,.2,-336.6],[25.5,0,-309.8],[-1.3,2,-309.8],[507.6,16.5,-336.6],[534.4,24.3,-336.6],[534.4,6.5,-309.8],[507.6,-.2,-309.8],[534.4,24.3,-336.6],[561.2,31.1,-336.6],[561.2,13.5,-309.8],[534.4,6.5,-309.8],[561.2,31.1,-336.6],[588,36.4,-336.6],[588,19.4,-309.8],[561.2,13.5,-309.8],[588,36.4,-336.6],[614.8,38,-336.6],[614.8,25.7,-309.8],[588,19.4,-309.8],[614.8,38,-336.6],[641.5,33.5,-336.6],[641.5,31.1,-309.8],[614.8,25.7,-309.8],[641.5,33.5,-336.6],[668.3,28.7,-336.6],[668.3,27,-309.8],[641.5,31.1,-309.8],[668.3,28.7,-336.6],[695.1,23.9,-336.6],[695.1,22.5,-309.8],[668.3,27,-309.8],[695.1,23.9,-336.6],[721.9,19.3,-336.6],[721.9,18.2,-309.8],[695.1,22.5,-309.8],[721.9,19.3,-336.6],[748.7,6.8,-336.6],[748.7,6.4,-309.8],[721.9,18.2,-309.8],[-751.2,-.2,-309.8],[-724.4,2.7,-309.8],[-724.4,2.7,-283],[-751.2,-.2,-283],[-724.4,2.7,-309.8],[-697.7,5.4,-309.8],[-697.7,5.4,-283],[-724.4,2.7,-283],[-697.7,5.4,-309.8],[-670.9,7.7,-309.8],[-670.9,7.6,-283],[-697.7,5.4,-283],[-670.9,7.7,-309.8],[-644.1,10.5,-309.8],[-644.1,10.4,-283],[-670.9,7.6,-283],[-644.1,10.5,-309.8],[-617.3,13.9,-309.8],[-617.3,13.7,-283],[-644.1,10.4,-283],[-617.3,13.9,-309.8],[-590.5,17.7,-309.8],[-590.5,17.5,-283],[-617.3,13.7,-283],[-590.5,17.7,-309.8],[-563.7,22,-309.8],[-563.7,21.7,-283],[-590.5,17.5,-283],[-563.7,22,-309.8],[-537,26.3,-309.8],[-537,26,-283],[-563.7,21.7,-283],[-537,26.3,-309.8],[-510.2,30.7,-309.8],[-510.2,30.2,-283],[-537,26,-283],[-510.2,30.7,-309.8],[-483.4,34.6,-309.8],[-483.4,34,-283],[-510.2,30.2,-283],[-483.4,34.6,-309.8],[-456.6,37.8,-309.8],[-456.6,37.1,-283],[-483.4,34,-283],[-456.6,37.8,-309.8],[-429.8,40.2,-309.8],[-429.8,39.3,-283],[-456.6,37.1,-283],[-429.8,40.2,-309.8],[-403,41.4,-309.8],[-403,40.4,-283],[-429.8,39.3,-283],[-403,41.4,-309.8],[-376.3,41.5,-309.8],[-376.3,38.8,-283],[-403,40.4,-283],[-376.3,41.5,-309.8],[-349.5,40.4,-309.8],[-349.5,39,-283],[-376.3,38.8,-283],[-349.5,40.4,-309.8],[-322.7,38.2,-309.8],[-322.7,36.6,-283],[-349.5,39,-283],[-322.7,38.2,-309.8],[-295.9,35.3,-309.8],[-295.9,33.5,-283],[-322.7,36.6,-283],[-295.9,35.3,-309.8],[-269.1,31.7,-309.8],[-269.1,29.8,-283],[-295.9,33.5,-283],[-269.1,31.7,-309.8],[-242.3,27.9,-309.8],[-242.3,25.8,-283],[-269.1,29.8,-283],[-242.3,27.9,-309.8],[-215.5,24,-309.8],[-215.5,21.8,-283],[-242.3,25.8,-283],[-215.5,24,-309.8],[-188.8,20.2,-309.8],[-188.8,18,-283],[-215.5,21.8,-283],[-162,16.8,-309.8],[-135.2,13.8,-309.8],[-135.2,11.6,-283],[-162,14.6,-283],[-135.2,13.8,-309.8],[-108.4,11.2,-309.8],[-108.4,9,-283],[-135.2,11.6,-283],[-108.4,11.2,-309.8],[-81.6,9,-309.8],[-81.6,7,-283],[-108.4,9,-283],[-81.6,9,-309.8],[-54.8,7.2,-309.8],[-54.8,5.4,-283],[-81.6,7,-283],[-54.8,7.2,-309.8],[-28.1,4.9,-309.8],[-28.1,3.4,-283],[-54.8,5.4,-283],[-28.1,4.9,-309.8],[-1.3,2,-309.8],[-1.3,1.3,-283],[-28.1,3.4,-283],[-1.3,2,-309.8],[25.5,0,-309.8],[25.5,-.1,-283],[-1.3,1.3,-283],[561.2,13.5,-309.8],[588,19.4,-309.8],[588,4.9,-283],[561.2,-.2,-283],[588,19.4,-309.8],[614.8,25.7,-309.8],[614.8,13.2,-283],[588,4.9,-283],[614.8,25.7,-309.8],[641.5,31.1,-309.8],[641.5,19.4,-283],[614.8,13.2,-283],[641.5,31.1,-309.8],[668.3,27,-309.8],[668.3,24.5,-283],[641.5,19.4,-283],[668.3,27,-309.8],[695.1,22.5,-309.8],[695.1,20.6,-283],[668.3,24.5,-283],[695.1,22.5,-309.8],[721.9,18.2,-309.8],[721.9,16.6,-283],[695.1,20.6,-283],[721.9,18.2,-309.8],[748.7,6.4,-309.8],[748.7,5.8,-283],[721.9,16.6,-283],[-751.2,-.2,-283],[-724.4,2.7,-283],[-724.4,2.5,-256.3],[-751.2,-.2,-256.3],[-724.4,2.7,-283],[-697.7,5.4,-283],[-697.7,5,-256.3],[-724.4,2.5,-256.3],[-697.7,5.4,-283],[-670.9,7.6,-283],[-670.9,7.1,-256.3],[-697.7,5,-256.3],[-670.9,7.6,-283],[-644.1,10.4,-283],[-644.1,9.7,-256.3],[-670.9,7.1,-256.3],[-644.1,10.4,-283],[-617.3,13.7,-283],[-617.3,12.9,-256.3],[-644.1,9.7,-256.3],[-617.3,13.7,-283],[-590.5,17.5,-283],[-590.5,16.4,-256.3],[-617.3,12.9,-256.3],[-590.5,17.5,-283],[-563.7,21.7,-283],[-563.7,20.3,-256.3],[-590.5,16.4,-256.3],[-563.7,21.7,-283],[-537,26,-283],[-537,24.3,-256.3],[-563.7,20.3,-256.3],[-537,26,-283],[-510.2,30.2,-283],[-510.2,28.2,-256.3],[-537,24.3,-256.3],[-510.2,30.2,-283],[-483.4,34,-283],[-483.4,31.8,-256.3],[-510.2,28.2,-256.3],[-483.4,34,-283],[-456.6,37.1,-283],[-456.6,34.6,-256.3],[-483.4,31.8,-256.3],[-456.6,37.1,-283],[-429.8,39.3,-283],[-429.8,30.3,-256.3],[-456.6,34.6,-256.3],[-429.8,39.3,-283],[-403,40.4,-283],[-403,24.6,-256.3],[-429.8,30.3,-256.3],[-403,40.4,-283],[-376.3,38.8,-283],[-376.3,20.5,-256.3],[-403,24.6,-256.3],[-376.3,38.8,-283],[-349.5,39,-283],[-349.5,23.6,-256.3],[-376.3,20.5,-256.3],[-349.5,39,-283],[-322.7,36.6,-283],[-322.7,30.9,-256.3],[-349.5,23.6,-256.3],[-322.7,36.6,-283],[-295.9,33.5,-283],[-295.9,30.6,-256.3],[-322.7,30.9,-256.3],[-295.9,33.5,-283],[-269.1,29.8,-283],[-269.1,27,-256.3],[-295.9,30.6,-256.3],[-269.1,29.8,-283],[-242.3,25.8,-283],[-242.3,23.2,-256.3],[-269.1,27,-256.3],[-242.3,25.8,-283],[-215.5,21.8,-283],[-215.5,19.3,-256.3],[-242.3,23.2,-256.3],[-215.5,21.8,-283],[-188.8,18,-283],[-188.8,15.7,-256.3],[-215.5,19.3,-256.3],[-162,14.6,-283],[-135.2,11.6,-283],[-135.2,9.7,-256.3],[-162,12.5,-256.3],[-135.2,11.6,-283],[-108.4,9,-283],[-108.4,7.4,-256.3],[-135.2,9.7,-256.3],[-108.4,9,-283],[-81.6,7,-283],[-81.6,5.5,-256.3],[-108.4,7.4,-256.3],[-81.6,7,-283],[-54.8,5.4,-283],[-54.8,4.1,-256.3],[-81.6,5.5,-256.3],[-54.8,5.4,-283],[-28.1,3.4,-283],[-28.1,2.4,-256.3],[-54.8,4.1,-256.3],[-28.1,3.4,-283],[-1.3,1.3,-283],[-1.3,.8,-256.3],[-28.1,2.4,-256.3],[-1.3,1.3,-283],[25.5,-.1,-283],[25.5,-.2,-256.3],[-1.3,.8,-256.3],[588,4.9,-283],[614.8,13.2,-283],[614.8,2.5,-256.3],[588,-.2,-256.3],[614.8,13.2,-283],[641.5,19.4,-283],[641.5,11.1,-256.3],[614.8,2.5,-256.3],[641.5,19.4,-283],[668.3,24.5,-283],[668.3,18.3,-256.3],[641.5,11.1,-256.3],[668.3,24.5,-283],[695.1,20.6,-283],[695.1,18.4,-256.3],[668.3,18.3,-256.3],[695.1,20.6,-283],[721.9,16.6,-283],[721.9,14.8,-256.3],[695.1,18.4,-256.3],[721.9,16.6,-283],[748.7,5.8,-283],[748.7,5.2,-256.3],[721.9,14.8,-256.3],[-751.2,-.2,-256.3],[-724.4,2.5,-256.3],[-724.4,2.2,-229.5],[-751.2,-.2,-229.5],[-724.4,2.5,-256.3],[-697.7,5,-256.3],[-697.7,4.5,-229.5],[-724.4,2.2,-229.5],[-697.7,5,-256.3],[-670.9,7.1,-256.3],[-670.9,6.3,-229.5],[-697.7,4.5,-229.5],[-670.9,7.1,-256.3],[-644.1,9.7,-256.3],[-644.1,8.6,-229.5],[-670.9,6.3,-229.5],[-644.1,9.7,-256.3],[-617.3,12.9,-256.3],[-617.3,11.4,-229.5],[-644.1,8.6,-229.5],[-617.3,12.9,-256.3],[-590.5,16.4,-256.3],[-590.5,14.6,-229.5],[-617.3,11.4,-229.5],[-590.5,16.4,-256.3],[-563.7,20.3,-256.3],[-563.7,18,-229.5],[-590.5,14.6,-229.5],[-563.7,20.3,-256.3],[-537,24.3,-256.3],[-537,21.6,-229.5],[-563.7,18,-229.5],[-537,24.3,-256.3],[-510.2,28.2,-256.3],[-510.2,25,-229.5],[-537,21.6,-229.5],[-510.2,28.2,-256.3],[-483.4,31.8,-256.3],[-483.4,22.3,-229.5],[-510.2,25,-229.5],[-483.4,31.8,-256.3],[-456.6,34.6,-256.3],[-456.6,19,-229.5],[-483.4,22.3,-229.5],[-456.6,34.6,-256.3],[-429.8,30.3,-256.3],[-429.8,14.6,-229.5],[-456.6,19,-229.5],[-429.8,30.3,-256.3],[-403,24.6,-256.3],[-403,9.2,-229.5],[-429.8,14.6,-229.5],[-403,24.6,-256.3],[-376.3,20.5,-256.3],[-376.3,4.4,-229.5],[-403,9.2,-229.5],[-376.3,20.5,-256.3],[-349.5,23.6,-256.3],[-349.5,10.5,-229.5],[-376.3,4.4,-229.5],[-349.5,23.6,-256.3],[-322.7,30.9,-256.3],[-322.7,20.1,-229.5],[-349.5,10.5,-229.5],[-322.7,30.9,-256.3],[-295.9,30.6,-256.3],[-295.9,26.8,-229.5],[-322.7,20.1,-229.5],[-295.9,30.6,-256.3],[-269.1,27,-256.3],[-269.1,23.5,-229.5],[-295.9,26.8,-229.5],[-269.1,27,-256.3],[-242.3,23.2,-256.3],[-242.3,20.1,-229.5],[-269.1,23.5,-229.5],[-242.3,23.2,-256.3],[-215.5,19.3,-256.3],[-215.5,16.6,-229.5],[-242.3,20.1,-229.5],[-215.5,19.3,-256.3],[-188.8,15.7,-256.3],[-188.8,13.4,-229.5],[-215.5,16.6,-229.5],[-188.8,15.7,-256.3],[-162,12.5,-256.3],[-162,10.5,-229.5],[-188.8,13.4,-229.5],[-162,12.5,-256.3],[-135.2,9.7,-256.3],[-135.2,8,-229.5],[-162,10.5,-229.5],[-135.2,9.7,-256.3],[-108.4,7.4,-256.3],[-108.4,5.9,-229.5],[-135.2,8,-229.5],[-108.4,7.4,-256.3],[-81.6,5.5,-256.3],[-81.6,4.3,-229.5],[-108.4,5.9,-229.5],[-81.6,5.5,-256.3],[-54.8,4.1,-256.3],[-54.8,3.1,-229.5],[-81.6,4.3,-229.5],[-54.8,4.1,-256.3],[-28.1,2.4,-256.3],[-28.1,1.7,-229.5],[-54.8,3.1,-229.5],[-28.1,2.4,-256.3],[-1.3,.8,-256.3],[-1.3,.5,-229.5],[-28.1,1.7,-229.5],[-1.3,.8,-256.3],[25.5,-.2,-256.3],[25.5,-.2,-229.5],[-1.3,.5,-229.5],[614.8,2.5,-256.3],[641.5,11.1,-256.3],[641.5,9.4,-229.5],[614.8,.8,-229.5],[641.5,11.1,-256.3],[668.3,18.3,-256.3],[668.3,15.8,-229.5],[641.5,9.4,-229.5],[668.3,18.3,-256.3],[695.1,18.4,-256.3],[695.1,15.9,-229.5],[668.3,15.8,-229.5],[695.1,18.4,-256.3],[721.9,14.8,-256.3],[721.9,12.9,-229.5],[695.1,15.9,-229.5],[721.9,14.8,-256.3],[748.7,5.2,-256.3],[748.7,4.5,-229.5],[721.9,12.9,-229.5],[-751.2,-.2,-229.5],[-724.4,2.2,-229.5],[-724.4,1.8,-202.8],[-751.2,-.2,-202.8],[-724.4,2.2,-229.5],[-697.7,4.5,-229.5],[-697.7,3.7,-202.8],[-724.4,1.8,-202.8],[-697.7,4.5,-229.5],[-670.9,6.3,-229.5],[-670.9,5.3,-202.8],[-697.7,3.7,-202.8],[-670.9,6.3,-229.5],[-644.1,8.6,-229.5],[-644.1,7.2,-202.8],[-670.9,5.3,-202.8],[-644.1,8.6,-229.5],[-617.3,11.4,-229.5],[-617.3,9.6,-202.8],[-644.1,7.2,-202.8],[-617.3,11.4,-229.5],[-590.5,14.6,-229.5],[-590.5,12.2,-202.8],[-617.3,9.6,-202.8],[-590.5,14.6,-229.5],[-563.7,18,-229.5],[-563.7,15.1,-202.8],[-590.5,12.2,-202.8],[-563.7,18,-229.5],[-537,21.6,-229.5],[-537,18.1,-202.8],[-563.7,15.1,-202.8],[-537,21.6,-229.5],[-510.2,25,-229.5],[-510.2,15.6,-202.8],[-537,18.1,-202.8],[-510.2,25,-229.5],[-483.4,22.3,-229.5],[-483.4,10.1,-202.8],[-510.2,15.6,-202.8],[-483.4,22.3,-229.5],[-456.6,19,-229.5],[-456.6,6.2,-202.8],[-483.4,10.1,-202.8],[-456.6,19,-229.5],[-429.8,14.6,-229.5],[-429.8,1.9,-202.8],[-456.6,6.2,-202.8],[-429.8,14.6,-229.5],[-403,9.2,-229.5],[-403,-.2,-202.8],[-429.8,1.9,-202.8],[-349.5,10.5,-229.5],[-322.7,20.1,-229.5],[-322.7,11.2,-202.8],[-349.5,2.8,-202.8],[-322.7,20.1,-229.5],[-295.9,26.8,-229.5],[-295.9,17.9,-202.8],[-322.7,11.2,-202.8],[-295.9,26.8,-229.5],[-269.1,23.5,-229.5],[-269.1,17.9,-202.8],[-295.9,17.9,-202.8],[-269.1,23.5,-229.5],[-242.3,20.1,-229.5],[-242.3,16.6,-202.8],[-269.1,17.9,-202.8],[-242.3,20.1,-229.5],[-215.5,16.6,-229.5],[-215.5,13.7,-202.8],[-242.3,16.6,-202.8],[-215.5,16.6,-229.5],[-188.8,13.4,-229.5],[-188.8,10.9,-202.8],[-215.5,13.7,-202.8],[-188.8,13.4,-229.5],[-162,10.5,-229.5],[-162,8.5,-202.8],[-188.8,10.9,-202.8],[-162,10.5,-229.5],[-135.2,8,-229.5],[-135.2,6.4,-202.8],[-162,8.5,-202.8],[-135.2,8,-229.5],[-108.4,5.9,-229.5],[-108.4,4.7,-202.8],[-135.2,6.4,-202.8],[-108.4,5.9,-229.5],[-81.6,4.3,-229.5],[-81.6,3.3,-202.8],[-108.4,4.7,-202.8],[-81.6,4.3,-229.5],[-54.8,3.1,-229.5],[-54.8,2.3,-202.8],[-81.6,3.3,-202.8],[-54.8,3.1,-229.5],[-28.1,1.7,-229.5],[-28.1,1.1,-202.8],[-54.8,2.3,-202.8],[-28.1,1.7,-229.5],[-1.3,.5,-229.5],[-1.3,.3,-202.8],[-28.1,1.1,-202.8],[-1.3,.5,-229.5],[25.5,-.2,-229.5],[25.5,-.2,-202.8],[-1.3,.3,-202.8],[614.8,.8,-229.5],[641.5,9.4,-229.5],[641.5,10.7,-202.8],[614.8,3.8,-202.8],[641.5,9.4,-229.5],[668.3,15.8,-229.5],[668.3,15.5,-202.8],[641.5,10.7,-202.8],[668.3,15.8,-229.5],[695.1,15.9,-229.5],[695.1,13.5,-202.8],[668.3,15.5,-202.8],[695.1,15.9,-229.5],[721.9,12.9,-229.5],[721.9,10.9,-202.8],[695.1,13.5,-202.8],[721.9,12.9,-229.5],[748.7,4.5,-229.5],[748.7,3.8,-202.8],[721.9,10.9,-202.8],[-751.2,-.2,-202.8],[-724.4,1.8,-202.8],[-724.4,1.4,-176],[-751.2,-.2,-176],[-724.4,1.8,-202.8],[-697.7,3.7,-202.8],[-697.7,2.9,-176],[-724.4,1.4,-176],[-697.7,3.7,-202.8],[-670.9,5.3,-202.8],[-670.9,4.2,-176],[-697.7,2.9,-176],[-670.9,5.3,-202.8],[-644.1,7.2,-202.8],[-644.1,5.7,-176],[-670.9,4.2,-176],[-644.1,7.2,-202.8],[-617.3,9.6,-202.8],[-617.3,7.6,-176],[-644.1,5.7,-176],[-617.3,9.6,-202.8],[-590.5,12.2,-202.8],[-590.5,9.7,-176],[-617.3,7.6,-176],[-590.5,12.2,-202.8],[-563.7,15.1,-202.8],[-563.7,12,-176],[-590.5,9.7,-176],[-563.7,15.1,-202.8],[-537,18.1,-202.8],[-537,14.4,-176],[-563.7,12,-176],[-537,18.1,-202.8],[-510.2,15.6,-202.8],[-510.2,10.1,-176],[-537,14.4,-176],[-510.2,15.6,-202.8],[-483.4,10.1,-202.8],[-483.4,3.6,-176],[-510.2,10.1,-176],[-483.4,10.1,-202.8],[-456.6,6.2,-202.8],[-456.6,-.2,-176],[-483.4,3.6,-176],[-349.5,2.8,-202.8],[-322.7,11.2,-202.8],[-322.7,4.5,-176],[-349.5,-.2,-176],[-322.7,11.2,-202.8],[-295.9,17.9,-202.8],[-295.9,7.3,-176],[-322.7,4.5,-176],[-295.9,17.9,-202.8],[-269.1,17.9,-202.8],[-269.1,7.9,-176],[-295.9,7.3,-176],[-269.1,17.9,-202.8],[-242.3,16.6,-202.8],[-242.3,8.2,-176],[-269.1,7.9,-176],[-242.3,16.6,-202.8],[-215.5,13.7,-202.8],[-215.5,8.8,-176],[-242.3,8.2,-176],[-215.5,13.7,-202.8],[-188.8,10.9,-202.8],[-188.8,8.5,-176],[-215.5,8.8,-176],[-188.8,10.9,-202.8],[-162,8.5,-202.8],[-162,6.6,-176],[-188.8,8.5,-176],[-162,8.5,-202.8],[-135.2,6.4,-202.8],[-135.2,4.9,-176],[-162,6.6,-176],[-135.2,6.4,-202.8],[-108.4,4.7,-202.8],[-108.4,3.6,-176],[-135.2,4.9,-176],[-108.4,4.7,-202.8],[-81.6,3.3,-202.8],[-81.6,2.5,-176],[-108.4,3.6,-176],[-81.6,3.3,-202.8],[-54.8,2.3,-202.8],[-54.8,1.2,-176],[-81.6,2.5,-176],[-54.8,2.3,-202.8],[-28.1,1.1,-202.8],[-28.1,.4,-176],[-54.8,1.2,-176],[-28.1,1.1,-202.8],[-1.3,.3,-202.8],[-1.3,0,-176],[-28.1,.4,-176],[-1.3,.3,-202.8],[25.5,-.2,-202.8],[25.5,-.2,-176],[-1.3,0,-176],[614.8,3.8,-202.8],[641.5,10.7,-202.8],[641.5,11.1,-176],[614.8,5.7,-176],[641.5,10.7,-202.8],[668.3,15.5,-202.8],[668.3,13.3,-176],[641.5,11.1,-176],[668.3,15.5,-202.8],[695.1,13.5,-202.8],[695.1,11.1,-176],[668.3,13.3,-176],[695.1,13.5,-202.8],[721.9,10.9,-202.8],[721.9,8.9,-176],[695.1,11.1,-176],[721.9,10.9,-202.8],[748.7,3.8,-202.8],[748.7,3.1,-176],[721.9,8.9,-176],[-751.2,-.2,-176],[-724.4,1.4,-176],[-724.4,1,-149.2],[-751.2,-.2,-149.2],[-724.4,1.4,-176],[-697.7,2.9,-176],[-697.7,2.2,-149.2],[-724.4,1,-149.2],[-697.7,2.9,-176],[-670.9,4.2,-176],[-670.9,3.1,-149.2],[-697.7,2.2,-149.2],[-670.9,4.2,-176],[-644.1,5.7,-176],[-644.1,4.3,-149.2],[-670.9,3.1,-149.2],[-644.1,5.7,-176],[-617.3,7.6,-176],[-617.3,5.7,-149.2],[-644.1,4.3,-149.2],[-617.3,7.6,-176],[-590.5,9.7,-176],[-590.5,7.3,-149.2],[-617.3,5.7,-149.2],[-590.5,9.7,-176],[-563.7,12,-176],[-563.7,9,-149.2],[-590.5,7.3,-149.2],[-563.7,12,-176],[-537,14.4,-176],[-537,10.8,-149.2],[-563.7,9,-149.2],[-537,14.4,-176],[-510.2,10.1,-176],[-510.2,8.4,-149.2],[-537,10.8,-149.2],[-510.2,10.1,-176],[-483.4,3.6,-176],[-483.4,4.1,-149.2],[-510.2,8.4,-149.2],[-322.7,4.5,-176],[-295.9,7.3,-176],[-295.9,0,-149.2],[-322.7,-.2,-149.2],[-295.9,7.3,-176],[-269.1,7.9,-176],[-269.1,1.2,-149.2],[-295.9,0,-149.2],[-269.1,7.9,-176],[-242.3,8.2,-176],[-242.3,2.4,-149.2],[-269.1,1.2,-149.2],[-242.3,8.2,-176],[-215.5,8.8,-176],[-215.5,3.5,-149.2],[-242.3,2.4,-149.2],[-215.5,8.8,-176],[-188.8,8.5,-176],[-188.8,4,-149.2],[-215.5,3.5,-149.2],[-188.8,8.5,-176],[-162,6.6,-176],[-162,4,-149.2],[-188.8,4,-149.2],[-162,6.6,-176],[-135.2,4.9,-176],[-135.2,3.6,-149.2],[-162,4,-149.2],[-135.2,4.9,-176],[-108.4,3.6,-176],[-108.4,2.6,-149.2],[-135.2,3.6,-149.2],[-108.4,3.6,-176],[-81.6,2.5,-176],[-81.6,1.3,-149.2],[-108.4,2.6,-149.2],[-81.6,2.5,-176],[-54.8,1.2,-176],[-54.8,.4,-149.2],[-81.6,1.3,-149.2],[-54.8,1.2,-176],[-28.1,.4,-176],[-28.1,0,-149.2],[-54.8,.4,-149.2],[588,-.2,-176],[614.8,5.7,-176],[614.8,6.6,-149.2],[588,1.2,-149.2],[614.8,5.7,-176],[641.5,11.1,-176],[641.5,10.7,-149.2],[614.8,6.6,-149.2],[641.5,11.1,-176],[668.3,13.3,-176],[668.3,10.7,-149.2],[641.5,10.7,-149.2],[668.3,13.3,-176],[695.1,11.1,-176],[695.1,8.8,-149.2],[668.3,10.7,-149.2],[695.1,11.1,-176],[721.9,8.9,-176],[721.9,7.1,-149.2],[695.1,8.8,-149.2],[721.9,8.9,-176],[748.7,3.1,-176],[748.7,2.4,-149.2],[721.9,7.1,-149.2],[-751.2,-.2,-149.2],[-724.4,1,-149.2],[-724.4,.7,-122.5],[-751.2,-.2,-122.5],[-724.4,1,-149.2],[-697.7,2.2,-149.2],[-697.7,1.5,-122.5],[-724.4,.7,-122.5],[-697.7,2.2,-149.2],[-670.9,3.1,-149.2],[-670.9,2.2,-122.5],[-697.7,1.5,-122.5],[-670.9,3.1,-149.2],[-644.1,4.3,-149.2],[-644.1,3,-122.5],[-670.9,2.2,-122.5],[-644.1,4.3,-149.2],[-617.3,5.7,-149.2],[-617.3,4,-122.5],[-644.1,3,-122.5],[-617.3,5.7,-149.2],[-590.5,7.3,-149.2],[-590.5,5.2,-122.5],[-617.3,4,-122.5],[-590.5,7.3,-149.2],[-563.7,9,-149.2],[-563.7,6.4,-122.5],[-590.5,5.2,-122.5],[-563.7,9,-149.2],[-537,10.8,-149.2],[-537,7.7,-122.5],[-563.7,6.4,-122.5],[-537,10.8,-149.2],[-510.2,8.4,-149.2],[-510.2,7.6,-122.5],[-537,7.7,-122.5],[-510.2,8.4,-149.2],[-483.4,4.1,-149.2],[-483.4,4.7,-122.5],[-510.2,7.6,-122.5],[-483.4,4.1,-149.2],[-456.6,-.2,-149.2],[-456.6,1,-122.5],[-483.4,4.7,-122.5],[-242.3,2.4,-149.2],[-215.5,3.5,-149.2],[-215.5,.3,-122.5],[-242.3,-.2,-122.5],[-215.5,3.5,-149.2],[-188.8,4,-149.2],[-188.8,1.1,-122.5],[-215.5,.3,-122.5],[-188.8,4,-149.2],[-162,4,-149.2],[-162,1.5,-122.5],[-188.8,1.1,-122.5],[-162,4,-149.2],[-135.2,3.6,-149.2],[-135.2,1.6,-122.5],[-162,1.5,-122.5],[-135.2,3.6,-149.2],[-108.4,2.6,-149.2],[-108.4,1.4,-122.5],[-135.2,1.6,-122.5],[-108.4,2.6,-149.2],[-81.6,1.3,-149.2],[-81.6,.5,-122.5],[-108.4,1.4,-122.5],[-81.6,1.3,-149.2],[-54.8,.4,-149.2],[-54.8,0,-122.5],[-81.6,.5,-122.5],[588,1.2,-149.2],[614.8,6.6,-149.2],[614.8,6.8,-122.5],[588,2.7,-122.5],[614.8,6.6,-149.2],[641.5,10.7,-149.2],[641.5,9.7,-122.5],[614.8,6.8,-122.5],[641.5,10.7,-149.2],[668.3,10.7,-149.2],[668.3,8.3,-122.5],[641.5,9.7,-122.5],[668.3,10.7,-149.2],[695.1,8.8,-149.2],[695.1,6.9,-122.5],[668.3,8.3,-122.5],[695.1,8.8,-149.2],[721.9,7.1,-149.2],[721.9,5.5,-122.5],[695.1,6.9,-122.5],[721.9,7.1,-149.2],[748.7,2.4,-149.2],[748.7,1.9,-122.5],[721.9,5.5,-122.5],[-724.4,.7,-122.5],[-697.7,1.5,-122.5],[-697.7,.9,-95.7],[-724.4,.4,-95.7],[-697.7,1.5,-122.5],[-670.9,2.2,-122.5],[-670.9,1.4,-95.7],[-697.7,.9,-95.7],[-670.9,2.2,-122.5],[-644.1,3,-122.5],[-644.1,2,-95.7],[-670.9,1.4,-95.7],[-644.1,3,-122.5],[-617.3,4,-122.5],[-617.3,2.7,-95.7],[-644.1,2,-95.7],[-617.3,4,-122.5],[-590.5,5.2,-122.5],[-590.5,3.4,-95.7],[-617.3,2.7,-95.7],[-590.5,5.2,-122.5],[-563.7,6.4,-122.5],[-563.7,4.3,-95.7],[-590.5,3.4,-95.7],[-563.7,6.4,-122.5],[-537,7.7,-122.5],[-537,5.2,-95.7],[-563.7,4.3,-95.7],[-537,7.7,-122.5],[-510.2,7.6,-122.5],[-510.2,5,-95.7],[-537,5.2,-95.7],[-510.2,7.6,-122.5],[-483.4,4.7,-122.5],[-483.4,3.4,-95.7],[-510.2,5,-95.7],[-483.4,4.7,-122.5],[-456.6,1,-122.5],[-456.6,1.3,-95.7],[-483.4,3.4,-95.7],[-188.8,1.1,-122.5],[-162,1.5,-122.5],[-162,.1,-95.7],[-188.8,-.2,-95.7],[-162,1.5,-122.5],[-135.2,1.6,-122.5],[-135.2,.3,-95.7],[-162,.1,-95.7],[-135.2,1.6,-122.5],[-108.4,1.4,-122.5],[-108.4,.4,-95.7],[-135.2,.3,-95.7],[-108.4,1.4,-122.5],[-81.6,.5,-122.5],[-81.6,0,-95.7],[-108.4,.4,-95.7],[588,2.7,-122.5],[614.8,6.8,-122.5],[614.8,6.4,-95.7],[588,3.4,-95.7],[614.8,6.8,-122.5],[641.5,9.7,-122.5],[641.5,7.3,-95.7],[614.8,6.4,-95.7],[641.5,9.7,-122.5],[668.3,8.3,-122.5],[668.3,6.3,-95.7],[641.5,7.3,-95.7],[668.3,8.3,-122.5],[695.1,6.9,-122.5],[695.1,5.2,-95.7],[668.3,6.3,-95.7],[695.1,6.9,-122.5],[721.9,5.5,-122.5],[721.9,4.2,-95.7],[695.1,5.2,-95.7],[721.9,5.5,-122.5],[748.7,1.9,-122.5],[748.7,1.4,-95.7],[721.9,4.2,-95.7],[-697.7,.9,-95.7],[-670.9,1.4,-95.7],[-670.9,.8,-69],[-697.7,.5,-69],[-670.9,1.4,-95.7],[-644.1,2,-95.7],[-644.1,1.2,-69],[-670.9,.8,-69],[-644.1,2,-95.7],[-617.3,2.7,-95.7],[-617.3,1.6,-69],[-644.1,1.2,-69],[-617.3,2.7,-95.7],[-590.5,3.4,-95.7],[-590.5,2.1,-69],[-617.3,1.6,-69],[-590.5,3.4,-95.7],[-563.7,4.3,-95.7],[-563.7,2.7,-69],[-590.5,2.1,-69],[-563.7,4.3,-95.7],[-537,5.2,-95.7],[-537,2.7,-69],[-563.7,2.7,-69],[-537,5.2,-95.7],[-510.2,5,-95.7],[-510.2,2.1,-69],[-537,2.7,-69],[-510.2,5,-95.7],[-483.4,3.4,-95.7],[-483.4,.9,-69],[-510.2,2.1,-69],[-483.4,3.4,-95.7],[-456.6,1.3,-95.7],[-456.6,-.2,-69],[-483.4,.9,-69],[-135.2,.3,-95.7],[-108.4,.4,-95.7],[-108.4,-.1,-69],[-135.2,-.2,-69],[561.2,-.2,-95.7],[588,3.4,-95.7],[588,3.5,-69],[561.2,.9,-69],[588,3.4,-95.7],[614.8,6.4,-95.7],[614.8,5.6,-69],[588,3.5,-69],[614.8,6.4,-95.7],[641.5,7.3,-95.7],[641.5,5.4,-69],[614.8,5.6,-69],[641.5,7.3,-95.7],[668.3,6.3,-95.7],[668.3,4.6,-69],[641.5,5.4,-69],[668.3,6.3,-95.7],[695.1,5.2,-95.7],[695.1,3.8,-69],[668.3,4.6,-69],[695.1,5.2,-95.7],[721.9,4.2,-95.7],[721.9,3,-69],[695.1,3.8,-69],[721.9,4.2,-95.7],[748.7,1.4,-95.7],[748.7,1,-69],[721.9,3,-69],[-724.4,.2,-69],[-697.7,.5,-69],[-697.7,.2,-42.2],[-724.4,0,-42.2],[-697.7,.5,-69],[-670.9,.8,-69],[-670.9,.4,-42.2],[-697.7,.2,-42.2],[-644.1,1.2,-69],[-617.3,1.6,-69],[-617.3,.9,-42.2],[-644.1,.6,-42.2],[-617.3,1.6,-69],[-590.5,2.1,-69],[-590.5,1.2,-42.2],[-617.3,.9,-42.2],[-590.5,2.1,-69],[-563.7,2.7,-69],[-563.7,1.2,-42.2],[-590.5,1.2,-42.2],[-563.7,2.7,-69],[-537,2.7,-69],[-537,1,-42.2],[-563.7,1.2,-42.2],[-537,2.7,-69],[-510.2,2.1,-69],[-510.2,.5,-42.2],[-537,1,-42.2],[-510.2,2.1,-69],[-483.4,.9,-69],[-483.4,-.2,-42.2],[-510.2,.5,-42.2],[561.2,.9,-69],[588,3.5,-69],[588,3.2,-42.2],[561.2,1.4,-42.2],[588,3.5,-69],[614.8,5.6,-69],[614.8,4.4,-42.2],[588,3.2,-42.2],[614.8,5.6,-69],[641.5,5.4,-69],[641.5,3.8,-42.2],[614.8,4.4,-42.2],[641.5,5.4,-69],[668.3,4.6,-69],[668.3,3.3,-42.2],[641.5,3.8,-42.2],[668.3,4.6,-69],[695.1,3.8,-69],[695.1,2.7,-42.2],[668.3,3.3,-42.2],[695.1,3.8,-69],[721.9,3,-69],[721.9,2.1,-42.2],[695.1,2.7,-42.2],[721.9,3,-69],[748.7,1,-69],[748.7,.6,-42.2],[721.9,2.1,-42.2],[561.2,1.4,-42.2],[588,3.2,-42.2],[588,2.7,-15.4],[561.2,1.4,-15.4],[588,3.2,-42.2],[614.8,4.4,-42.2],[614.8,3,-15.4],[588,2.7,-15.4],[614.8,4.4,-42.2],[641.5,3.8,-42.2],[641.5,2.6,-15.4],[614.8,3,-15.4],[641.5,3.8,-42.2],[668.3,3.3,-42.2],[668.3,2.2,-15.4],[641.5,2.6,-15.4],[668.3,3.3,-42.2],[695.1,2.7,-42.2],[695.1,1.8,-15.4],[668.3,2.2,-15.4],[695.1,2.7,-42.2],[721.9,2.1,-42.2],[721.9,1.4,-15.4],[695.1,1.8,-15.4],[721.9,2.1,-42.2],[748.7,.6,-42.2],[748.7,.4,-15.4],[721.9,1.4,-15.4],[561.2,1.4,-15.4],[588,2.7,-15.4],[588,2.1,11.3],[561.2,1.3,11.3],[588,2.7,-15.4],[614.8,3,-15.4],[614.8,2,11.3],[588,2.1,11.3],[614.8,3,-15.4],[641.5,2.6,-15.4],[641.5,1.8,11.3],[614.8,2,11.3],[641.5,2.6,-15.4],[668.3,2.2,-15.4],[668.3,1.5,11.3],[641.5,1.8,11.3],[668.3,2.2,-15.4],[695.1,1.8,-15.4],[695.1,1.2,11.3],[668.3,1.5,11.3],[695.1,1.8,-15.4],[721.9,1.4,-15.4],[721.9,.9,11.3],[695.1,1.2,11.3],[721.9,1.4,-15.4],[748.7,.4,-15.4],[748.7,.2,11.3],[721.9,.9,11.3],[534.4,.3,11.3],[561.2,1.3,11.3],[561.2,1.1,38.1],[534.4,.4,38.1],[561.2,1.3,11.3],[588,2.1,11.3],[588,1.4,38.1],[561.2,1.1,38.1],[588,2.1,11.3],[614.8,2,11.3],[614.8,1.3,38.1],[588,1.4,38.1],[614.8,2,11.3],[641.5,1.8,11.3],[641.5,1.1,38.1],[614.8,1.3,38.1],[641.5,1.8,11.3],[668.3,1.5,11.3],[668.3,.9,38.1],[641.5,1.1,38.1],[668.3,1.5,11.3],[695.1,1.2,11.3],[695.1,.7,38.1],[668.3,.9,38.1],[695.1,1.2,11.3],[721.9,.9,11.3],[721.9,.6,38.1],[695.1,.7,38.1],[721.9,.9,11.3],[748.7,.2,11.3],[748.7,.1,38.1],[721.9,.6,38.1],[534.4,.4,38.1],[561.2,1.1,38.1],[561.2,.8,64.8],[534.4,.4,64.8],[561.2,1.1,38.1],[588,1.4,38.1],[588,.9,64.8],[561.2,.8,64.8],[588,1.4,38.1],[614.8,1.3,38.1],[614.8,.8,64.8],[588,.9,64.8],[614.8,1.3,38.1],[641.5,1.1,38.1],[641.5,.6,64.8],[614.8,.8,64.8],[641.5,1.1,38.1],[668.3,.9,38.1],[668.3,.5,64.8],[641.5,.6,64.8],[668.3,.9,38.1],[695.1,.7,38.1],[695.1,.4,64.8],[668.3,.5,64.8],[695.1,.7,38.1],[721.9,.6,38.1],[721.9,.3,64.8],[695.1,.4,64.8],[534.4,.4,64.8],[561.2,.8,64.8],[561.2,.5,91.6],[534.4,.3,91.6],[561.2,.8,64.8],[588,.9,64.8],[588,.5,91.6],[561.2,.5,91.6],[588,.9,64.8],[614.8,.8,64.8],[614.8,.4,91.6],[588,.5,91.6],[614.8,.8,64.8],[641.5,.6,64.8],[641.5,.3,91.6],[614.8,.4,91.6],[641.5,.6,64.8],[668.3,.5,64.8],[668.3,.3,91.6],[641.5,.3,91.6],[668.3,.5,64.8],[695.1,.4,64.8],[695.1,.2,91.6],[668.3,.3,91.6],[695.1,.4,64.8],[721.9,.3,64.8],[721.9,.1,91.6],[695.1,.2,91.6],[721.9,.3,64.8],[748.7,0,64.8],[748.7,-.1,91.6],[721.9,.1,91.6],[534.4,.3,91.6],[561.2,.5,91.6],[561.2,.2,118.3],[534.4,.2,118.3],[561.2,.5,91.6],[588,.5,91.6],[588,.2,118.3],[561.2,.2,118.3],[614.8,.4,91.6],[641.5,.3,91.6],[641.5,.1,118.3],[614.8,.2,118.3],[641.5,.3,91.6],[668.3,.3,91.6],[668.3,.1,118.3],[641.5,.1,118.3],[668.3,.3,91.6],[695.1,.2,91.6],[695.1,0,118.3],[668.3,.1,118.3]],reliefIndex:[0,2,1,0,3,2,4,6,5,4,7,6,8,10,9,8,11,10,12,14,13,12,15,14,16,18,17,16,19,18,20,22,21,20,23,22,24,26,25,24,27,26,28,30,29,28,31,30,32,34,33,32,35,34,36,38,37,36,39,38,40,42,41,40,43,42,44,46,45,44,47,46,48,50,49,48,51,50,52,54,53,52,55,54,56,58,57,56,59,58,60,62,61,60,63,62,64,66,65,64,67,66,68,70,69,68,71,70,72,74,73,72,75,74,76,78,77,76,79,78,80,82,81,80,83,82,84,86,85,84,87,86,88,90,89,88,91,90,92,94,93,92,95,94,96,98,97,96,99,98,100,102,101,100,103,102,104,106,105,104,107,106,108,110,109,108,111,110,112,114,113,112,115,114,116,118,117,116,119,118,120,122,121,120,123,122,124,126,125,124,127,126,128,130,129,128,131,130,132,134,133,132,135,134,136,138,137,136,139,138,140,142,141,140,143,142,144,146,145,144,147,146,148,150,149,148,151,150,152,154,153,152,155,154,156,158,157,156,159,158,160,162,161,160,163,162,164,166,165,164,167,166,168,170,169,168,171,170,172,174,173,172,175,174,176,178,177,176,179,178,180,182,181,180,183,182,184,186,185,184,187,186,188,190,189,188,191,190,192,194,193,192,195,194,196,198,197,196,199,198,200,202,201,200,203,202,204,206,205,204,207,206,208,210,209,208,211,210,212,214,213,212,215,214,216,218,217,216,219,218,220,222,221,220,223,222,224,226,225,224,227,226,228,230,229,228,231,230,232,234,233,232,235,234,236,238,237,236,239,238,240,242,241,240,243,242,244,246,245,244,247,246,248,250,249,248,251,250,252,254,253,252,255,254,256,258,257,256,259,258,260,262,261,260,263,262,264,266,265,264,267,266,268,270,269,268,271,270,272,274,273,272,275,274,276,278,277,276,279,278,280,282,281,280,283,282,284,286,285,284,287,286,288,290,289,288,291,290,292,294,293,292,295,294,296,298,297,296,299,298,300,302,301,300,303,302,304,306,305,304,307,306,308,310,309,308,311,310,312,314,313,312,315,314,316,318,317,316,319,318,320,322,321,320,323,322,324,326,325,324,327,326,328,330,329,328,331,330,332,334,333,332,335,334,336,338,337,336,339,338,340,342,341,340,343,342,344,346,345,344,347,346,348,350,349,348,351,350,352,354,353,352,355,354,356,358,357,356,359,358,360,362,361,360,363,362,364,366,365,364,367,366,368,370,369,368,371,370,372,374,373,372,375,374,376,378,377,376,379,378,380,382,381,380,383,382,384,386,385,384,387,386,388,390,389,388,391,390,392,394,393,392,395,394,396,398,397,396,399,398,400,402,401,400,403,402,404,406,405,404,407,406,408,410,409,408,411,410,412,414,413,412,415,414,416,418,417,416,419,418,420,422,421,420,423,422,424,426,425,424,427,426,428,430,429,428,431,430,432,434,433,432,435,434,436,438,437,436,439,438,440,442,441,440,443,442,444,446,445,444,447,446,448,450,449,448,451,450,452,454,453,452,455,454,456,458,457,456,459,458,460,462,461,460,463,462,464,466,465,464,467,466,468,470,469,468,471,470,472,474,473,472,475,474,476,478,477,476,479,478,480,482,481,480,483,482,484,486,485,484,487,486,488,490,489,488,491,490,492,494,493,492,495,494,496,498,497,496,499,498,500,502,501,500,503,502,504,506,505,504,507,506,508,510,509,508,511,510,512,514,513,512,515,514,516,518,517,516,519,518,520,522,521,520,523,522,524,526,525,524,527,526,528,530,529,528,531,530,532,534,533,532,535,534,536,538,537,536,539,538,540,542,541,540,543,542,544,546,545,544,547,546,548,550,549,548,551,550,552,554,553,552,555,554,556,558,557,556,559,558,560,562,561,560,563,562,564,566,565,564,567,566,568,570,569,568,571,570,572,574,573,572,575,574,576,578,577,576,579,578,580,582,581,580,583,582,584,586,585,584,587,586,588,590,589,588,591,590,592,594,593,592,595,594,596,598,597,596,599,598,600,602,601,600,603,602,604,606,605,604,607,606,608,610,609,608,611,610,612,614,613,612,615,614,616,618,617,616,619,618,620,622,621,620,623,622,624,626,625,624,627,626,628,630,629,628,631,630,632,634,633,632,635,634,636,638,637,636,639,638,640,642,641,640,643,642,644,646,645,644,647,646,648,650,649,648,651,650,652,654,653,652,655,654,656,658,657,656,659,658,660,662,661,660,663,662,664,666,665,664,667,666,668,670,669,668,671,670,672,674,673,672,675,674,676,678,677,676,679,678,680,682,681,680,683,682,684,686,685,684,687,686,688,690,689,688,691,690,692,694,693,692,695,694,696,698,697,696,699,698,700,702,701,700,703,702,704,706,705,704,707,706,708,710,709,708,711,710,712,714,713,712,715,714,716,718,717,716,719,718,720,722,721,720,723,722,724,726,725,724,727,726,728,730,729,728,731,730,732,734,733,732,735,734,736,738,737,736,739,738,740,742,741,740,743,742,744,746,745,744,747,746,748,750,749,748,751,750,752,754,753,752,755,754,756,758,757,756,759,758,760,762,761,760,763,762,764,766,765,764,767,766,768,770,769,768,771,770,772,774,773,772,775,774,776,778,777,776,779,778,780,782,781,780,783,782,784,786,785,784,787,786,788,790,789,788,791,790,792,794,793,792,795,794,796,798,797,796,799,798,800,802,801,800,803,802,804,806,805,804,807,806,808,810,809,808,811,810,812,814,813,812,815,814,816,818,817,816,819,818,820,822,821,820,823,822,824,826,825,824,827,826,828,830,829,828,831,830,832,834,833,832,835,834,836,838,837,836,839,838,840,842,841,840,843,842,844,846,845,844,847,846,848,850,849,848,851,850,852,854,853,852,855,854,856,858,857,856,859,858,860,862,861,860,863,862,864,866,865,864,867,866,868,870,869,868,871,870,872,874,873,872,875,874,876,878,877,876,879,878,880,882,881,880,883,882,884,886,885,884,887,886,888,890,889,888,891,890,892,894,893,892,895,894,896,898,897,896,899,898,900,902,901,900,903,902,904,906,905,904,907,906,908,910,909,908,911,910,912,914,913,912,915,914,916,918,917,916,919,918,920,922,921,920,923,922,924,926,925,924,927,926,928,930,929,928,931,930,932,934,933,932,935,934,936,938,937,936,939,938,940,942,941,940,943,942,944,946,945,944,947,946,948,950,949,948,951,950,952,954,953,952,955,954,956,958,957,956,959,958,960,962,961,960,963,962,964,966,965,964,967,966,968,970,969,968,971,970,972,974,973,972,975,974,976,978,977,976,979,978,980,982,981,980,983,982,984,986,985,984,987,986,988,990,989,988,991,990,992,994,993,992,995,994,996,998,997,996,999,998,1e3,1002,1001,1e3,1003,1002,1004,1006,1005,1004,1007,1006,1008,1010,1009,1008,1011,1010,1012,1014,1013,1012,1015,1014,1016,1018,1017,1016,1019,1018,1020,1022,1021,1020,1023,1022,1024,1026,1025,1024,1027,1026,1028,1030,1029,1028,1031,1030,1032,1034,1033,1032,1035,1034,1036,1038,1037,1036,1039,1038,1040,1042,1041,1040,1043,1042,1044,1046,1045,1044,1047,1046,1048,1050,1049,1048,1051,1050,1052,1054,1053,1052,1055,1054,1056,1058,1057,1056,1059,1058,1060,1062,1061,1060,1063,1062,1064,1066,1065,1064,1067,1066,1068,1070,1069,1068,1071,1070,1072,1074,1073,1072,1075,1074,1076,1078,1077,1076,1079,1078,1080,1082,1081,1080,1083,1082,1084,1086,1085,1084,1087,1086,1088,1090,1089,1088,1091,1090,1092,1094,1093,1092,1095,1094,1096,1098,1097,1096,1099,1098,1100,1102,1101,1100,1103,1102,1104,1106,1105,1104,1107,1106,1108,1110,1109,1108,1111,1110,1112,1114,1113,1112,1115,1114,1116,1118,1117,1116,1119,1118,1120,1122,1121,1120,1123,1122,1124,1126,1125,1124,1127,1126,1128,1130,1129,1128,1131,1130,1132,1134,1133,1132,1135,1134,1136,1138,1137,1136,1139,1138,1140,1142,1141,1140,1143,1142,1144,1146,1145,1144,1147,1146,1148,1150,1149,1148,1151,1150,1152,1154,1153,1152,1155,1154,1156,1158,1157,1156,1159,1158,1160,1162,1161,1160,1163,1162,1164,1166,1165,1164,1167,1166,1168,1170,1169,1168,1171,1170,1172,1174,1173,1172,1175,1174,1176,1178,1177,1176,1179,1178,1180,1182,1181,1180,1183,1182,1184,1186,1185,1184,1187,1186,1188,1190,1189,1188,1191,1190,1192,1194,1193,1192,1195,1194,1196,1198,1197,1196,1199,1198,1200,1202,1201,1200,1203,1202,1204,1206,1205,1204,1207,1206,1208,1210,1209,1208,1211,1210,1212,1214,1213,1212,1215,1214,1216,1218,1217,1216,1219,1218,1220,1222,1221,1220,1223,1222,1224,1226,1225,1224,1227,1226,1228,1230,1229,1228,1231,1230,1232,1234,1233,1232,1235,1234,1236,1238,1237,1236,1239,1238,1240,1242,1241,1240,1243,1242,1244,1246,1245,1244,1247,1246,1248,1250,1249,1248,1251,1250,1252,1254,1253,1252,1255,1254,1256,1258,1257,1256,1259,1258,1260,1262,1261,1260,1263,1262,1264,1266,1265,1264,1267,1266,1268,1270,1269,1268,1271,1270,1272,1274,1273,1272,1275,1274,1276,1278,1277,1276,1279,1278,1280,1282,1281,1280,1283,1282,1284,1286,1285,1284,1287,1286,1288,1290,1289,1288,1291,1290,1292,1294,1293,1292,1295,1294,1296,1298,1297,1296,1299,1298,1300,1302,1301,1300,1303,1302,1304,1306,1305,1304,1307,1306,1308,1310,1309,1308,1311,1310,1312,1314,1313,1312,1315,1314,1316,1318,1317,1316,1319,1318,1320,1322,1321,1320,1323,1322,1324,1326,1325,1324,1327,1326,1328,1330,1329,1328,1331,1330,1332,1334,1333,1332,1335,1334,1336,1338,1337,1336,1339,1338,1340,1342,1341,1340,1343,1342,1344,1346,1345,1344,1347,1346,1348,1350,1349,1348,1351,1350,1352,1354,1353,1352,1355,1354,1356,1358,1357,1356,1359,1358,1360,1362,1361,1360,1363,1362,1364,1366,1365,1364,1367,1366,1368,1370,1369,1368,1371,1370,1372,1374,1373,1372,1375,1374,1376,1378,1377,1376,1379,1378,1380,1382,1381,1380,1383,1382,1384,1386,1385,1384,1387,1386,1388,1390,1389,1388,1391,1390,1392,1394,1393,1392,1395,1394,1396,1398,1397,1396,1399,1398,1400,1402,1401,1400,1403,1402,1404,1406,1405,1404,1407,1406,1408,1410,1409,1408,1411,1410,1412,1414,1413,1412,1415,1414,1416,1418,1417,1416,1419,1418,1420,1422,1421,1420,1423,1422,1424,1426,1425,1424,1427,1426,1428,1430,1429,1428,1431,1430,1432,1434,1433,1432,1435,1434,1436,1438,1437,1436,1439,1438,1440,1442,1441,1440,1443,1442,1444,1446,1445,1444,1447,1446,1448,1450,1449,1448,1451,1450,1452,1454,1453,1452,1455,1454,1456,1458,1457,1456,1459,1458,1460,1462,1461,1460,1463,1462,1464,1466,1465,1464,1467,1466,1468,1470,1469,1468,1471,1470,1472,1474,1473,1472,1475,1474,1476,1478,1477,1476,1479,1478,1480,1482,1481,1480,1483,1482,1484,1486,1485,1484,1487,1486,1488,1490,1489,1488,1491,1490,1492,1494,1493,1492,1495,1494,1496,1498,1497,1496,1499,1498,1500,1502,1501,1500,1503,1502,1504,1506,1505,1504,1507,1506,1508,1510,1509,1508,1511,1510,1512,1514,1513,1512,1515,1514,1516,1518,1517,1516,1519,1518,1520,1522,1521,1520,1523,1522,1524,1526,1525,1524,1527,1526,1528,1530,1529,1528,1531,1530,1532,1534,1533,1532,1535,1534,1536,1538,1537,1536,1539,1538,1540,1542,1541,1540,1543,1542,1544,1546,1545,1544,1547,1546,1548,1550,1549,1548,1551,1550,1552,1554,1553,1552,1555,1554,1556,1558,1557,1556,1559,1558,1560,1562,1561,1560,1563,1562,1564,1566,1565,1564,1567,1566,1568,1570,1569,1568,1571,1570,1572,1574,1573,1572,1575,1574,1576,1578,1577,1576,1579,1578,1580,1582,1581,1580,1583,1582,1584,1586,1585,1584,1587,1586,1588,1590,1589,1588,1591,1590,1592,1594,1593,1592,1595,1594,1596,1598,1597,1596,1599,1598,1600,1602,1601,1600,1603,1602,1604,1606,1605,1604,1607,1606,1608,1610,1609,1608,1611,1610,1612,1614,1613,1612,1615,1614,1616,1618,1617,1616,1619,1618,1620,1622,1621,1620,1623,1622,1624,1626,1625,1624,1627,1626,1628,1630,1629,1628,1631,1630,1632,1634,1633,1632,1635,1634,1636,1638,1637,1636,1639,1638,1640,1642,1641,1640,1643,1642,1644,1646,1645,1644,1647,1646,1648,1650,1649,1648,1651,1650,1652,1654,1653,1652,1655,1654,1656,1658,1657,1656,1659,1658,1660,1662,1661,1660,1663,1662,1664,1666,1665,1664,1667,1666,1668,1670,1669,1668,1671,1670,1672,1674,1673,1672,1675,1674,1676,1678,1677,1676,1679,1678,1680,1682,1681,1680,1683,1682,1684,1686,1685,1684,1687,1686,1688,1690,1689,1688,1691,1690,1692,1694,1693,1692,1695,1694,1696,1698,1697,1696,1699,1698,1700,1702,1701,1700,1703,1702,1704,1706,1705,1704,1707,1706,1708,1710,1709,1708,1711,1710,1712,1714,1713,1712,1715,1714,1716,1718,1717,1716,1719,1718,1720,1722,1721,1720,1723,1722,1724,1726,1725,1724,1727,1726,1728,1730,1729,1728,1731,1730,1732,1734,1733,1732,1735,1734,1736,1738,1737,1736,1739,1738,1740,1742,1741,1740,1743,1742,1744,1746,1745,1744,1747,1746,1748,1750,1749,1748,1751,1750,1752,1754,1753,1752,1755,1754,1756,1758,1757,1756,1759,1758,1760,1762,1761,1760,1763,1762,1764,1766,1765,1764,1767,1766,1768,1770,1769,1768,1771,1770,1772,1774,1773,1772,1775,1774,1776,1778,1777,1776,1779,1778,1780,1782,1781,1780,1783,1782,1784,1786,1785,1784,1787,1786,1788,1790,1789,1788,1791,1790,1792,1794,1793,1792,1795,1794,1796,1798,1797,1796,1799,1798,1800,1802,1801,1800,1803,1802,1804,1806,1805,1804,1807,1806,1808,1810,1809,1808,1811,1810,1812,1814,1813,1812,1815,1814,1816,1818,1817,1816,1819,1818,1820,1822,1821,1820,1823,1822,1824,1826,1825,1824,1827,1826,1828,1830,1829,1828,1831,1830,1832,1834,1833,1832,1835,1834,1836,1838,1837,1836,1839,1838,1840,1842,1841,1840,1843,1842,1844,1846,1845,1844,1847,1846,1848,1850,1849,1848,1851,1850,1852,1854,1853,1852,1855,1854,1856,1858,1857,1856,1859,1858,1860,1862,1861,1860,1863,1862,1864,1866,1865,1864,1867,1866,1868,1870,1869,1868,1871,1870,1872,1874,1873,1872,1875,1874,1876,1878,1877,1876,1879,1878,1880,1882,1881,1880,1883,1882,1884,1886,1885,1884,1887,1886,1888,1890,1889,1888,1891,1890,1892,1894,1893,1892,1895,1894,1896,1898,1897,1896,1899,1898,1900,1902,1901,1900,1903,1902,1904,1906,1905,1904,1907,1906,1908,1910,1909,1908,1911,1910,1912,1914,1913,1912,1915,1914,1916,1918,1917,1916,1919,1918,1920,1922,1921,1920,1923,1922,1924,1926,1925,1924,1927,1926,1928,1930,1929,1928,1931,1930,1932,1934,1933,1932,1935,1934,1936,1938,1937,1936,1939,1938,1940,1942,1941,1940,1943,1942,1944,1946,1945,1944,1947,1946,1948,1950,1949,1948,1951,1950,1952,1954,1953,1952,1955,1954,1956,1958,1957,1956,1959,1958,1960,1962,1961,1960,1963,1962,1964,1966,1965,1964,1967,1966,1968,1970,1969,1968,1971,1970,1972,1974,1973,1972,1975,1974,1976,1978,1977,1976,1979,1978,1980,1982,1981,1980,1983,1982,1984,1986,1985,1984,1987,1986,1988,1990,1989,1988,1991,1990,1992,1994,1993,1992,1995,1994,1996,1998,1997,1996,1999,1998,2e3,2002,2001,2e3,2003,2002,2004,2006,2005,2004,2007,2006,2008,2010,2009,2008,2011,2010,2012,2014,2013,2012,2015,2014,2016,2018,2017,2016,2019,2018,2020,2022,2021,2020,2023,2022,2024,2026,2025,2024,2027,2026,2028,2030,2029,2028,2031,2030,2032,2034,2033,2032,2035,2034,2036,2038,2037,2036,2039,2038,2040,2042,2041,2040,2043,2042,2044,2046,2045,2044,2047,2046,2048,2050,2049,2048,2051,2050,2052,2054,2053,2052,2055,2054,2056,2058,2057,2056,2059,2058,2060,2062,2061,2060,2063,2062,2064,2066,2065,2064,2067,2066,2068,2070,2069,2068,2071,2070,2072,2074,2073,2072,2075,2074,2076,2078,2077,2076,2079,2078,2080,2082,2081,2080,2083,2082,2084,2086,2085,2084,2087,2086,2088,2090,2089,2088,2091,2090,2092,2094,2093,2092,2095,2094,2096,2098,2097,2096,2099,2098,2100,2102,2101,2100,2103,2102,2104,2106,2105,2104,2107,2106,2108,2110,2109,2108,2111,2110,2112,2114,2113,2112,2115,2114,2116,2118,2117,2116,2119,2118,2120,2122,2121,2120,2123,2122,2124,2126,2125,2124,2127,2126,2128,2130,2129,2128,2131,2130,2132,2134,2133,2132,2135,2134,2136,2138,2137,2136,2139,2138,2140,2142,2141,2140,2143,2142,2144,2146,2145,2144,2147,2146,2148,2150,2149,2148,2151,2150,2152,2154,2153,2152,2155,2154,2156,2158,2157,2156,2159,2158,2160,2162,2161,2160,2163,2162,2164,2166,2165,2164,2167,2166,2168,2170,2169,2168,2171,2170,2172,2174,2173,2172,2175,2174,2176,2178,2177,2176,2179,2178,2180,2182,2181,2180,2183,2182,2184,2186,2185,2184,2187,2186,2188,2190,2189,2188,2191,2190,2192,2194,2193,2192,2195,2194,2196,2198,2197,2196,2199,2198,2200,2202,2201,2200,2203,2202,2204,2206,2205,2204,2207,2206,2208,2210,2209,2208,2211,2210,2212,2214,2213,2212,2215,2214,2216,2218,2217,2216,2219,2218,2220,2222,2221,2220,2223,2222,2224,2226,2225,2224,2227,2226,2228,2230,2229,2228,2231,2230,2232,2234,2233,2232,2235,2234,2236,2238,2237,2236,2239,2238,2240,2242,2241,2240,2243,2242,2244,2246,2245,2244,2247,2246,2248,2250,2249,2248,2251,2250,2252,2254,2253,2252,2255,2254,2256,2258,2257,2256,2259,2258,2260,2262,2261,2260,2263,2262,2264,2266,2265,2264,2267,2266,2268,2270,2269,2268,2271,2270,2272,2274,2273,2272,2275,2274,2276,2278,2277,2276,2279,2278,2280,2282,2281,2280,2283,2282,2284,2286,2285,2284,2287,2286,2288,2290,2289,2288,2291,2290,2292,2294,2293,2292,2295,2294,2296,2298,2297,2296,2299,2298,2300,2302,2301,2300,2303,2302,2304,2306,2305,2304,2307,2306,2308,2310,2309,2308,2311,2310,2312,2314,2313,2312,2315,2314,2316,2318,2317,2316,2319,2318,2320,2322,2321,2320,2323,2322,2324,2326,2325,2324,2327,2326,2328,2330,2329,2328,2331,2330,2332,2334,2333,2332,2335,2334,2336,2338,2337,2336,2339,2338,2340,2342,2341,2340,2343,2342,2344,2346,2345,2344,2347,2346,2348,2350,2349,2348,2351,2350,2352,2354,2353,2352,2355,2354,2356,2358,2357,2356,2359,2358,2360,2362,2361,2360,2363,2362,2364,2366,2365,2364,2367,2366,2368,2370,2369,2368,2371,2370,2372,2374,2373,2372,2375,2374,2376,2378,2377,2376,2379,2378,2380,2382,2381,2380,2383,2382,2384,2386,2385,2384,2387,2386,2388,2390,2389,2388,2391,2390,2392,2394,2393,2392,2395,2394,2396,2398,2397,2396,2399,2398,2400,2402,2401,2400,2403,2402,2404,2406,2405,2404,2407,2406,2408,2410,2409,2408,2411,2410,2412,2414,2413,2412,2415,2414,2416,2418,2417,2416,2419,2418,2420,2422,2421,2420,2423,2422,2424,2426,2425,2424,2427,2426,2428,2430,2429,2428,2431,2430,2432,2434,2433,2432,2435,2434,2436,2438,2437,2436,2439,2438,2440,2442,2441,2440,2443,2442,2444,2446,2445,2444,2447,2446,2448,2450,2449,2448,2451,2450,2452,2454,2453,2452,2455,2454,2456,2458,2457,2456,2459,2458,2460,2462,2461,2460,2463,2462,2464,2466,2465,2464,2467,2466,2468,2470,2469,2468,2471,2470,2472,2474,2473,2472,2475,2474,2476,2478,2477,2476,2479,2478,2480,2482,2481,2480,2483,2482,2484,2486,2485,2484,2487,2486,2488,2490,2489,2488,2491,2490,2492,2494,2493,2492,2495,2494,2496,2498,2497,2496,2499,2498,2500,2502,2501,2500,2503,2502,2504,2506,2505,2504,2507,2506,2508,2510,2509,2508,2511,2510,2512,2514,2513,2512,2515,2514,2516,2518,2517,2516,2519,2518,2520,2522,2521,2520,2523,2522,2524,2526,2525,2524,2527,2526,2528,2530,2529,2528,2531,2530,2532,2534,2533,2532,2535,2534,2536,2538,2537,2536,2539,2538,2540,2542,2541,2540,2543,2542,2544,2546,2545,2544,2547,2546,2548,2550,2549,2548,2551,2550,2552,2554,2553,2552,2555,2554,2556,2558,2557,2556,2559,2558,2560,2562,2561,2560,2563,2562,2564,2566,2565,2564,2567,2566,2568,2570,2569,2568,2571,2570,2572,2574,2573,2572,2575,2574,2576,2578,2577,2576,2579,2578,2580,2582,2581,2580,2583,2582,2584,2586,2585,2584,2587,2586,2588,2590,2589,2588,2591,2590,2592,2594,2593,2592,2595,2594,2596,2598,2597,2596,2599,2598,2600,2602,2601,2600,2603,2602,2604,2606,2605,2604,2607,2606,2608,2610,2609,2608,2611,2610,2612,2614,2613,2612,2615,2614,2616,2618,2617,2616,2619,2618,2620,2622,2621,2620,2623,2622,2624,2626,2625,2624,2627,2626,2628,2630,2629,2628,2631,2630,2632,2634,2633,2632,2635,2634,2636,2638,2637,2636,2639,2638,2640,2642,2641,2640,2643,2642,2644,2646,2645,2644,2647,2646,2648,2650,2649,2648,2651,2650,2652,2654,2653,2652,2655,2654,2656,2658,2657,2656,2659,2658,2660,2662,2661,2660,2663,2662,2664,2666,2665,2664,2667,2666,2668,2670,2669,2668,2671,2670,2672,2674,2673,2672,2675,2674,2676,2678,2677,2676,2679,2678,2680,2682,2681,2680,2683,2682,2684,2686,2685,2684,2687,2686,2688,2690,2689,2688,2691,2690,2692,2694,2693,2692,2695,2694,2696,2698,2697,2696,2699,2698,2700,2702,2701,2700,2703,2702,2704,2706,2705,2704,2707,2706,2708,2710,2709,2708,2711,2710,2712,2714,2713,2712,2715,2714,2716,2718,2717,2716,2719,2718,2720,2722,2721,2720,2723,2722,2724,2726,2725,2724,2727,2726,2728,2730,2729,2728,2731,2730,2732,2734,2733,2732,2735,2734,2736,2738,2737,2736,2739,2738,2740,2742,2741,2740,2743,2742,2744,2746,2745,2744,2747,2746,2748,2750,2749,2748,2751,2750,2752,2754,2753,2752,2755,2754,2756,2758,2757,2756,2759,2758,2760,2762,2761,2760,2763,2762,2764,2766,2765,2764,2767,2766,2768,2770,2769,2768,2771,2770,2772,2774,2773,2772,2775,2774,2776,2778,2777,2776,2779,2778,2780,2782,2781,2780,2783,2782,2784,2786,2785,2784,2787,2786,2788,2790,2789,2788,2791,2790,2792,2794,2793,2792,2795,2794,2796,2798,2797,2796,2799,2798,2800,2802,2801,2800,2803,2802,2804,2806,2805,2804,2807,2806,2808,2810,2809,2808,2811,2810,2812,2814,2813,2812,2815,2814,2816,2818,2817,2816,2819,2818,2820,2822,2821,2820,2823,2822,2824,2826,2825,2824,2827,2826,2828,2830,2829,2828,2831,2830,2832,2834,2833,2832,2835,2834,2836,2838,2837,2836,2839,2838,2840,2842,2841,2840,2843,2842,2844,2846,2845,2844,2847,2846,2848,2850,2849,2848,2851,2850,2852,2854,2853,2852,2855,2854,2856,2858,2857,2856,2859,2858,2860,2862,2861,2860,2863,2862,2864,2866,2865,2864,2867,2866,2868,2870,2869,2868,2871,2870,2872,2874,2873,2872,2875,2874,2876,2878,2877,2876,2879,2878,2880,2882,2881,2880,2883,2882,2884,2886,2885,2884,2887,2886,2888,2890,2889,2888,2891,2890,2892,2894,2893,2892,2895,2894,2896,2898,2897,2896,2899,2898,2900,2902,2901,2900,2903,2902,2904,2906,2905,2904,2907,2906,2908,2910,2909,2908,2911,2910,2912,2914,2913,2912,2915,2914,2916,2918,2917,2916,2919,2918,2920,2922,2921,2920,2923,2922,2924,2926,2925,2924,2927,2926,2928,2930,2929,2928,2931,2930,2932,2934,2933,2932,2935,2934,2936,2938,2937,2936,2939,2938,2940,2942,2941,2940,2943,2942,2944,2946,2945,2944,2947,2946,2948,2950,2949,2948,2951,2950,2952,2954,2953,2952,2955,2954,2956,2958,2957,2956,2959,2958,2960,2962,2961,2960,2963,2962,2964,2966,2965,2964,2967,2966,2968,2970,2969,2968,2971,2970,2972,2974,2973,2972,2975,2974,2976,2978,2977,2976,2979,2978,2980,2982,2981,2980,2983,2982,2984,2986,2985,2984,2987,2986,2988,2990,2989,2988,2991,2990,2992,2994,2993,2992,2995,2994,2996,2998,2997,2996,2999,2998,3e3,3002,3001,3e3,3003,3002,3004,3006,3005,3004,3007,3006,3008,3010,3009,3008,3011,3010,3012,3014,3013,3012,3015,3014,3016,3018,3017,3016,3019,3018,3020,3022,3021,3020,3023,3022,3024,3026,3025,3024,3027,3026,3028,3030,3029,3028,3031,3030,3032,3034,3033,3032,3035,3034,3036,3038,3037,3036,3039,3038,3040,3042,3041,3040,3043,3042],qa:{inCampus:763,byStreet:421,inWells:36,beyondCampus:2052,lockedBuildings:64,newCount:1313,placement:"已校准铺装与绿地约束，树种、冠幅与数量为游戏估计"},basis:"轮廓沿用 V10。行道树及树池按航拍 008、010、012、整体003 作密度推估，色系参考校方规划。",description26:"DJI 0274 20.504–27.995 and 0275 4.004–9.993. Inferred grove. Individual trees not surveyed."};var dr=6.3700000000000045,_l=-16.95+dr,pr=4.394,mr=2.624,Sl=pr-mr,Li=199,Fi=250,ki=-22.88,Ui=-5.65,Ni=[[Li,ki],[Fi,ki],[Fi,Ui],[Li,Ui]];var i0=[[250,-31.4],[259,-31.4],[266,-29.7],[272.2,-24.8],[274.6,-18.6],[274,-11],[271,-4.7],[266,-1.1],[261,.25],[250,-.25]],Je=[[250,-15.2],[250,-.25],[243,-1.25],[239.6,-3.8],[239.6,-15.2]],kl=[...i0,...Je.slice(2),Je[0]],n0=i=>i.map(([t,e],n)=>{let[o,s]=i[(n+1)%i.length],r=Math.hypot(o-t,s-e),c=(e-s)/r,l=(o-t)/r;return(a,u)=>(a-t)*c+(u-e)*l}),gr=[n0(i0),n0(Je)];function o0(i,t,e=0){return i<239.6-e||i>274.6+e||t<-31.4-e||t>.25+e?!1:gr.some(n=>n.every(o=>o(i,t)>=-e))}var Ol=[i0,Je,Ni,...Di,...ve].map(i=>{let t=i.map(n=>n[0]),e=i.map(n=>n[1]);return{minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...e),maxZ:Math.max(...e),clip:n0(i)}});var Oi=.17,Ql=Math.sqrt(1-Oi*Oi);var Qt=.17,Ke=Math.sqrt(1-Qt*Qt),r0=224.35,a0=134.2,Jl=-Math.asin(Qt),zi=(i,t)=>[r0-Qt*i+Ke*t,a0+Ke*i+Qt*t],br=(i,t)=>[Ke*(t-a0)-Qt*(i-r0),Ke*(i-r0)+Qt*(t-a0)];var Kl=[[234.1461917116273,130.95920156329092],[232.77315344758668,138.16911199926315],[231.4893284785866,143.5321872729893]].map(([i,t])=>br(i,t));function Gi(i){if(i[0]<225||i[0]>231||i[1]<128||i[1]>142)return i;let t=i[0]===228.402?[-6.17,6.6]:i[0]===227.355?[7.08,5.95]:i[0]===230.884?[-8.88,4.77]:i[0]===225.514?[8.84,2.23]:null;return t?[...zi(...t),...i.slice(2)]:i}var Mr=-153.3187430524778;var Ar=[Mr,124.7840185912042],Vi=[-141.5151017827346,124.86496780500629],Wi=[-129.28712643119727,123.72184978739176],yr=[-126.7,111.52],c0=(i,t)=>(t[1]-i[1])/(t[0]-i[0]),vr=c0(Ar,Vi),wr=c0(Vi,Wi),_r=1/c0(Wi,yr),Hi=.296,Sr=.362,t6=Hi*Math.hypot(1,vr),e6=Hi*Math.hypot(1,wr),n6=Sr*Math.hypot(1,_r);var ji=[[[51.9044,-38.7206],[51.8879,-38.8161],[51.8428,-38.9018],[51.7733,-38.9693],[51.6865,-39.0122],[51.5906,-39.0261],[21.6838,-38.653],[21.5827,-38.6347],[21.493,-38.5843],[21.4248,-38.5073],[21.3855,-38.4123],[20.1471,-33.0066],[20.1412,-32.9032],[20.1696,-32.8036],[20.2293,-32.719],[20.3136,-32.6587],[20.413,-32.6295],[37.2446,-30.643],[37.2956,-30.6412],[51.7104,-31.3258],[51.8035,-31.3448],[51.8864,-31.391],[51.9515,-31.4602],[51.9925,-31.5458],[52.0057,-31.6399]],[[-21.6667,-31.5487],[-21.5317,-31.572],[-21.4119,-31.6384],[-21.3206,-31.7406],[-21.2682,-31.8671],[-21.2603,-32.0039],[-22.385,-42.153],[-22.4155,-42.2691],[-22.4785,-42.3714],[-22.5683,-42.4511],[-22.6774,-42.5014],[-22.7964,-42.5178],[-22.915,-42.4991],[-23.0231,-42.4468],[-38.0039,-32.2527],[-38.0984,-32.1635],[-38.1602,-32.0491],[-38.1831,-31.9212],[-38.1649,-31.7925],[-38.1073,-31.676],[-38.0161,-31.5834],[-37.9005,-31.524],[-37.7721,-31.5037]],[[-3.2254,-51.414],[-2.7341,-51.0639],[-2.156,-50.8915],[.1877,-50.5966],[.4533,-50.5826],[11.9945,-50.8081],[12.1848,-50.8217],[15.1497,-51.1891],[15.775,-51.384],[19.2111,-53.1779],[19.8039,-53.6689],[22.0448,-56.508],[22.3021,-56.9479],[22.4289,-57.4415],[23.4997,-66.922],[23.4618,-67.5522],[23.2132,-68.1325],[22.783,-68.5947],[22.2219,-68.8842],[19.6421,-69.6933],[18.8825,-69.7657],[17.5494,-69.6134],[16.8392,-69.3792],[-4.2904,-57.1954],[-4.7461,-56.8243],[-5.0616,-56.3284],[-5.4962,-55.3179],[-5.6353,-54.7891],[-5.6127,-54.2427],[-5.4306,-53.7271],[-5.105,-53.2878]],[[48.3545,-52.3673],[48.3832,-52.2791],[48.436,-52.2029],[48.5084,-52.145],[48.5943,-52.1103],[50.1058,-51.7429],[50.2096,-51.735],[50.3105,-51.761],[50.3977,-51.8179],[50.462,-51.8999],[50.4965,-51.9981],[50.4977,-52.1022],[48.2151,-67.0153],[48.1867,-67.1067],[48.1325,-67.1855],[48.0575,-67.2448],[47.9683,-67.2793],[47.8729,-67.2859],[46.1785,-67.1483],[46.076,-67.1225],[45.9875,-67.0646],[45.9227,-66.9811],[45.8886,-66.8811],[45.889,-66.7754]]];var Xi=Math.cos(28*Math.PI/180),Qi=Math.sin(28*Math.PI/180),Cr=-206.3711,Er=174.1,Dr=(i,t)=>[Cr+Xi*i-Qi*t,Er+Qi*i+Xi*t],l6=ji.map(i=>{let t=i.map(n=>n[0]),e=i.map(n=>n[1]);return{r:i,l:Math.min(...t),u:Math.max(...t),n:Math.min(...e),f:Math.max(...e)}});var _t=(i,t,e,n,o,s)=>[...Dr(i,t),e,n,o,s,.91];function Yi(i,t){return t===234?_t(33.44,-36.98,4.73,1.54,1,1.33):t===335?_t(51.23,-37.06,4.48,1.42,1,2.5):i}var qi=[...[46.91,42.6,38.08,29.2,24.5].map((i,t)=>_t(i,-37.04+.14*Math.sin(2*t),4.2+.47*Math.cos(t*1.44),1.25+.11*(t%3),1,1.73*t)),_t(-26.1,-38.53,4.26,1.24,1,.58),_t(-27.02,-34.19,4.31,1.42,1,1.45),_t(-34.86,-32.65,3.58,1.08,0,.31),_t(18.31,-63.57,6.58,2.34,2,2.84),_t(49.06,-54.56,3.66,1.21,1,1.21),_t(48.2,-59.64,3.42,1.17,1,2.57),_t(47.33,-64.79,3.68,1.24,1,1.83)];var Ir={643:[391.5275,56.9056],850:[385.7648,55.0496],862:[381.0393,65.9276],891:[386.6538,67.723],631:[391.1144,69.3265],836:[395.8881,71.064]};function Zi(i,t){let e=Ir[t];return e?[...e,...i.slice(2)]:i}var Ji=[[161,47.74],[165.94,47.58],[170.69,47.55],[175.42,47.41],[179.7,47.42],[180,42.62],[179.72,37.58],[179.57,32.82],[179.92,52.5],[179.96,57.66],[179.92,62.74],[179.88,67.87],[179.82,73.01]];var Ki=Math.cos(Ut),$i=Math.sin(Ut);function Rr([i,t,e,n]){if(i>204.1&&i<235.8&&t>-22.88&&t<-8.3||t0(i,t,.98)||Bi(i,t)||z1(i,t,n)||j1(i,t,n*.75)||o0(i,t,.65)||Z1(i,t,n*.72))return!1;let o=i+206.3711,s=t-174.1,r=o*Ki+s*$i,c=s*Ki-o*$i;return!(Math.abs(r)<=16&&c>=-44&&c<=-25)}var to=new Map([[833,[435.905,108.933]],[841,[264.989,119.151]],[884,[353.356,116.193]],[942,[322.18,248.87]],[883,[291.687,283.851]],[929,[285.698,290.391]],[837,[280.287,243.878]],[960,[287.689,269.008]],[871,[280.083,295.077]],[893,[275.119,293.684]],[941,[277.057,299.084]],[857,[272.709,301.755]],[822,[264.588,305.152]],[1493,[259.487,302.375]],[1494,[253.028,301.412]],[1489,[250.025,297.936]],[1495,[236.381,262.102]],[1492,[269.782,294.147]],[801,[188.76,274.52]],[1553,[194.964,270.822]],[1554,[198.404,261.865]],[1555,[205.068,273.68]],[174,[-23.33,-49.05]],[1219,[-18.06,-71.1]],[1452,[-15.96,-35.22]],[1453,[-17.59,-82.62]],[1212,[-3.94,-70.81]],[1454,[-4.84,-44.505]],[1179,[95.31,-74.039]],[1008,[258.16,-337.28]],[1114,[253.4,-330.1]],[1028,[404.962,-224.57]],[1040,[431.038,-251.886]],[1155,[90.935,-234.733]],[271,[380.73,-256.23]],[1380,[390.677,-256.33]],[587,[-90.63,92.35]],[980,[342.84,-278.84]],[1006,[345.64,-286.81]],[1047,[316.36,-278.77]],[1089,[342.41,-294.16]],[1128,[126.45,-154.5]],[1186,[127.26,-165.15]],[1458,[129.06,-171.2]],[1175,[146.18,-130.55]]]),eo=e0.trees.map(Zi).map(wi).map(Mi).map((i,t)=>{if(to.has(t))return[...to.get(t),...i.slice(2)];let[e,n]=i;return e===395.541&&n===-161.898?[393.2922,-175.9122,...i.slice(2)]:e===403.779&&n===-170.636?[404.002,-175.1594,...i.slice(2)]:e===233.845&&n===-177.48?[235.64,-177.76,...i.slice(2)]:e===-339.137&&n===91.104?[-338.89,96.05,...i.slice(2)]:e===-311.26&&n===73.881?[-306.436,85.888,...i.slice(2)]:i}).map(yi).map(hi).map(oi).map(Yi).map(Gi),tn=eo.filter(Rr),Pr=Ji.map(([i,t],e)=>[i,t,7.25+.86*Math.sin(e*3.7),2.42+.31*Math.cos(e*4.28),e%3?2:1,e*1.51,.91]),Br=[[-22.94,-86.52,3.22,.98,1,1.803,.88],[-23.58,-78.85,3.74,1.04,0,2.172,.84],[-22.97,-69.04,3.47,1.23,0,1.23,.89],[-23.14,-63.41,4.53,1.37,1,.88,.83],[-22.82,-56.04,3.45,.89,1,2.36,.84],[-23.22,-40.11,3.01,1.09,0,2.77,.84],[-22.85,-31.79,4.02,1.08,1,.75,.88],[-23.51,-25.04,3.24,.98,0,2.17,.83],[-17.01,-56.68,3.14,.87,1,1.28,.8],[-16.62,-46.23,4.74,1.42,0,1.055,.84],[-16.93,-25.17,3.26,1.2,1,1.682,.78],[-17.38,-63.88,3.91,.8,0,.24,.83]],Tr=[[15.35,66.92],[15.1,70.31],[15.24,73.85],[15.55,77.18],[15.46,80.82],[15.11,84.36],[14.3,60.45],[14.7,57.08],[11.95,68.46],[11.57,72.17],[11.9,75.38],[11.86,82.65],[11.56,86.04],[11.78,63.82]].map(([i,t],e)=>[i,t,8.46+(83-t)*.081+.92*Math.sin(e*3.91),1.94+.29*Math.cos(e*2.44),2,e*2.13,.86+.12*Math.cos(e*4.17)]),no=[...Ti(tn),...Kn,...Pr,...vi,...Ai,...Br,...Tr,...bi,...pi,...Me,...ri,...qi];tn.push(...no);var L6={...e0,trees:tn,sourceIndex:new Map([...eo,...no].map((i,t)=>[i,t]))},l0=new Map,$e=i=>Math.floor(i/4),Lr=(i,t)=>i*2048+t,Fr=[.05448,.0688,.10162,.06035];for(let[i,t,e,n,o,,s]of tn){let r=n*Fr[o]*Math.max(1,s),c=r+.5;for(let l=$e(i-c);l<=$e(i+c);l++)for(let a=$e(t-c);a<=$e(t+c);a++){let u=Lr(l,a);l0.has(u)||l0.set(u,[]),l0.get(u).push({x:i,z:t,radius:r,height:e*.58})}}var kr=0,U6=(globalThis.navigator?.deviceMemory<=4||globalThis.matchMedia?.("(pointer:coarse)").matches?2:5)*1048576;globalThis.addEventListener?.("online",()=>kr++);var Ur=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,6,6,6,6,9,9,6,6,6,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,6,6,6,9,9,6,6,6,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,6,6,6,9,9,6,6,6,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,5,5,9,9,9,9,9,9,6,9,9,9,5,5,1,1,1,1,1,1,1,1,1,1,5,5,5,9,9,9,9,9,9,9,9,9,9,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,5,5,5,9,9,9,9,9,9,9,9,9,9,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,6,9,9,6,9,9,9,9,9,9,9,9,9,9,9,9,9,5,5,1,2,2,2,1,5,5,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,5,5,1,1,1,1,1,1,0,1,1,1,1,1,1,5,5,9,9,9,9,9,9,9,9,9,12,9,9,9,9,9,9,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,5,6,9,9,12,12,15,16,16,16,16,16,15,15,15,9,9,9,5,6,6,2,2,2,6,6,5,9,9,12,15,15,15,13,16,16,13,15,15,15,12,9,9,5,5,5,1,1,1,1,1,0,1,1,1,1,1,5,5,5,9,9,12,15,15,15,13,16,16,15,15,15,15,12,9,9,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,6,6,6,9,12,12,15,15,16,21,16,21,21,15,15,15,12,9,9,6,6,6,2,2,2,6,6,6,9,12,12,15,15,15,21,16,16,21,15,15,18,12,12,9,6,6,6,1,1,1,1,1,0,1,1,1,1,1,6,6,6,9,12,12,18,15,15,21,16,16,21,15,15,15,12,12,9,6,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,5,9,9,12,15,15,15,21,23,20,25,23,27,23,18,21,18,15,15,15,9,9,9,6,9,6,9,9,9,15,15,15,18,21,20,23,27,27,23,20,21,21,15,15,15,12,9,9,5,5,1,1,1,0,1,1,1,5,5,9,9,12,15,15,15,21,21,20,23,27,27,23,20,21,18,15,15,15,9,9,9,5,5,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,5,5,9,12,15,18,21,18,24,25,29,29,29,29,29,25,25,21,21,21,18,15,10,9,6,10,6,9,10,15,18,21,23,21,25,27,29,29,29,29,23,25,24,18,21,18,15,12,9,5,5,1,1,2,1,2,1,1,5,5,9,12,15,18,21,18,24,25,23,29,29,29,29,27,25,21,23,21,18,15,9,9,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,6,9,9,15,13,16,20,23,25,28,31,37,36,39,35,39,33,29,28,25,23,18,16,16,13,13,16,10,13,16,16,18,23,25,28,29,33,39,35,39,42,33,29,26,25,23,18,16,13,15,9,9,6,2,2,1,2,2,6,9,9,15,13,16,18,23,25,26,29,33,42,39,35,39,33,29,28,25,23,18,16,15,12,9,9,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,5,6,9,9,15,15,19,23,26,32,35,40,44,48,50,52,47,40,39,33,30,26,21,18,16,16,13,16,13,16,16,18,24,26,30,33,40,44,48,47,48,48,44,40,35,30,26,23,16,15,15,9,9,6,6,2,1,2,6,6,9,9,15,15,16,23,26,30,35,40,44,48,48,47,48,40,40,33,30,26,23,18,15,15,9,9,5,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,5,6,9,12,18,18,25,30,35,39,41,46,60,59,61,63,61,51,44,43,37,34,28,23,18,18,13,16,16,21,19,26,30,35,37,39,46,55,56,61,61,59,55,46,41,37,35,30,25,18,18,12,9,6,6,2,1,2,6,6,9,12,18,18,25,30,35,37,41,46,55,59,61,61,56,55,46,39,37,34,30,25,18,18,12,9,5,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,6,6,10,13,18,21,25,33,37,43,51,66,73,81,85,88,80,75,55,46,40,36,28,26,19,19,16,17,16,22,22,26,32,37,41,48,56,72,80,88,88,81,72,57,50,41,37,32,25,21,18,13,10,6,7,3,2,3,7,6,10,13,18,21,25,32,37,41,50,57,72,81,88,88,80,72,56,48,41,35,30,25,21,18,13,10,6,6,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,9,10,13,18,23,28,34,41,47,54,62,86,105,111,112,112,111,96,68,58,49,44,37,33,26,27,24,22,24,29,27,33,40,46,51,58,71,105,111,112,112,111,105,81,61,51,47,40,32,26,23,18,13,10,10,3,2,3,10,10,13,18,23,26,32,40,47,51,61,81,105,111,112,112,111,105,71,58,51,45,38,32,26,23,18,13,9,9,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,9,10,15,18,26,28,36,41,54,64,87,173,173,173,173,173,173,173,115,70,58,46,38,33,31,27,24,24,24,29,29,33,42,53,61,73,155,173,173,173,173,173,173,173,84,61,54,41,32,28,23,18,15,10,10,6,2,6,10,10,15,18,23,28,32,41,54,61,84,173,173,173,173,173,173,173,137,73,61,52,40,32,28,23,18,15,9,9,6,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,9,10,16,24,31,35,42,50,63,80,104,173,173,173,173,173,173,173,124,88,67,54,46,40,36,32,25,26,25,34,34,41,50,56,71,98,155,173,173,173,173,173,173,173,100,71,57,49,41,33,29,19,16,10,10,6,2,6,10,10,16,19,29,33,41,49,57,71,100,173,173,173,173,173,173,173,137,98,71,55,48,41,33,29,19,16,9,9,6,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,13,13,21,24,33,35,46,55,67,87,112,173,173,173,173,173,173,173,131,96,76,62,49,40,38,34,32,30,32,36,36,45,52,64,78,100,155,173,173,173,173,173,173,173,108,78,66,52,45,35,29,24,18,13,13,7,3,7,13,13,18,24,29,35,45,52,66,83,108,173,173,173,173,173,173,173,137,100,78,62,50,45,35,29,24,18,13,13,6,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,13,13,21,24,33,36,50,61,74,89,113,173,173,173,173,173,173,173,131,97,82,67,56,46,41,34,32,32,32,36,37,49,60,68,85,106,155,173,173,173,173,173,173,173,109,85,69,59,49,36,29,24,21,13,13,10,3,10,13,13,21,24,29,36,49,59,69,87,109,173,173,173,173,173,173,173,137,106,85,67,58,49,36,29,24,21,13,13,9,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,13,13,22,29,37,43,53,66,77,92,114,173,173,173,173,173,173,173,131,102,82,73,56,48,46,39,33,32,33,41,42,50,60,74,85,106,155,173,173,173,173,173,173,173,109,89,76,59,50,42,33,24,21,13,13,10,3,10,13,13,21,24,33,42,50,59,76,89,109,173,173,173,173,173,173,173,137,106,85,72,58,50,42,33,24,21,13,13,9,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,13,16,24,29,37,43,58,66,82,94,116,173,173,173,173,173,173,173,131,106,85,73,60,48,46,39,39,37,39,41,42,55,65,74,92,108,155,173,173,173,173,173,173,173,111,92,76,64,55,42,33,29,24,16,14,10,3,10,14,16,24,29,33,42,55,64,76,92,111,173,173,173,173,173,173,173,137,108,92,72,61,55,42,33,29,24,16,13,9,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,10,16,16,24,29,38,46,58,67,82,98,116,173,173,173,173,173,173,173,131,106,85,76,61,52,51,42,39,37,39,44,47,55,66,79,92,108,155,173,173,173,173,173,173,173,111,92,80,65,55,46,34,29,24,16,16,10,3,10,16,16,24,29,34,46,55,65,80,92,111,173,173,173,173,173,173,173,137,108,92,76,63,55,46,34,29,24,16,16,10,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,24,29,42,46,58,72,83,98,116,173,173,173,173,173,173,173,131,106,86,76,62,53,51,42,39,37,39,48,47,55,70,79,92,108,155,173,173,173,173,173,173,173,112,92,80,70,55,46,38,29,24,16,16,11,4,11,16,16,24,29,38,46,55,70,80,92,112,173,173,173,173,173,173,173,137,108,92,76,67,55,46,38,29,24,16,16,10,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,42,47,62,72,83,98,116,173,173,173,173,173,173,173,131,106,91,76,64,53,51,44,41,40,41,48,47,56,70,79,95,108,155,173,173,173,173,173,173,173,112,95,80,70,59,46,38,31,27,17,17,11,4,11,17,17,27,31,38,46,59,70,80,95,112,173,173,173,173,173,173,173,137,108,95,76,67,55,46,38,31,27,16,16,10,3,2,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,42,47,62,72,83,98,116,173,173,173,173,173,173,173,131,107,91,77,64,57,51,44,41,42,41,48,47,60,70,79,95,109,155,173,173,173,173,173,173,173,112,95,81,70,59,46,38,31,27,17,17,11,4,11,17,17,27,31,38,46,59,70,81,95,112,173,173,173,173,173,173,173,137,109,95,76,67,59,46,38,32,27,16,16,10,3,2,3,2,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,42,48,62,72,86,98,116,173,173,173,173,173,173,173,131,107,91,80,64,57,53,44,42,42,42,48,49,60,70,83,95,109,155,173,173,173,173,173,173,173,112,95,84,70,59,48,38,31,27,17,17,11,4,11,17,17,27,31,38,48,59,70,84,95,112,173,173,173,173,173,173,173,137,109,95,80,67,59,48,39,32,27,16,16,10,3,2,3,2,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,44,48,62,72,86,98,117,173,173,173,173,173,173,173,131,107,91,80,64,57,53,46,42,42,42,50,49,60,70,83,95,109,155,173,173,173,173,173,173,173,114,95,84,70,59,48,41,31,27,17,17,11,4,11,17,17,27,31,41,48,59,70,84,95,114,173,173,173,173,173,173,173,137,109,95,80,67,59,48,41,32,27,16,16,10,3,3,3,2,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,44,48,62,74,86,98,117,173,173,173,173,173,173,173,131,107,91,80,65,57,53,46,42,42,42,50,49,59,71,83,95,109,155,173,173,173,173,173,173,173,114,95,84,72,59,48,41,31,27,17,17,11,4,11,17,17,27,31,41,48,59,72,84,95,114,173,173,173,173,173,173,173,137,109,95,80,67,59,48,41,32,27,17,17,14,7,3,7,6,6,1,1,1,1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,32,44,48,62,74,86,98,117,173,173,173,173,173,173,173,131,107,91,80,66,57,53,46,42,42,42,50,49,59,73,83,95,109,155,173,173,173,173,173,173,173,114,95,84,72,59,48,41,32,27,17,17,11,4,11,17,17,27,32,41,48,59,72,84,95,114,173,173,173,173,173,173,173,137,109,95,80,69,59,48,41,35,30,20,17,14,7,3,7,6,6,6,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,32,44,48,62,74,86,98,117,173,173,173,173,173,173,173,131,107,91,80,66,57,53,46,42,42,42,50,49,59,73,83,95,109,155,173,173,173,173,173,173,173,114,95,84,72,59,48,41,32,27,17,17,11,4,11,17,17,27,32,41,48,59,72,84,95,114,173,173,173,173,173,173,173,137,109,95,80,69,59,48,41,35,30,20,17,14,8,5,8,6,6,7,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,44,48,62,74,86,98,117,173,173,173,173,173,173,173,131,107,91,80,65,57,53,46,42,42,42,50,49,59,71,83,95,109,155,173,173,173,173,173,173,173,114,95,84,70,59,48,41,31,27,17,17,11,4,11,17,17,27,31,41,48,59,70,84,95,114,173,173,173,173,173,173,173,137,109,95,80,67,59,51,44,34,30,20,18,17,12,11,12,11,7,7,6,6,6,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,44,48,62,72,86,98,117,173,173,173,173,173,173,173,131,107,91,80,64,57,53,46,42,42,42,50,49,60,70,83,95,109,155,173,173,173,173,173,173,173,114,95,84,70,59,48,41,31,27,17,17,11,4,11,17,17,27,31,41,48,59,70,84,95,114,173,173,173,173,173,173,173,137,109,95,80,68,59,51,44,35,30,23,24,17,13,12,13,11,13,11,10,7,6,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,42,48,62,72,86,98,116,173,173,173,173,173,173,173,131,107,91,80,64,57,53,44,42,42,42,48,49,60,70,83,95,109,155,173,173,173,173,173,173,173,112,95,84,70,59,48,38,31,27,17,17,11,4,11,17,17,27,31,38,48,59,70,84,95,112,173,173,173,173,173,173,173,137,109,95,82,70,62,51,41,39,35,23,24,18,14,14,14,12,13,11,16,13,9,6,10,6,6,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,42,47,62,72,83,98,116,173,173,173,173,173,173,173,131,107,91,77,64,57,51,44,41,42,41,48,47,60,70,79,95,109,155,173,173,173,173,173,173,173,112,95,81,70,59,46,38,31,27,17,17,11,4,11,17,17,27,31,38,46,59,70,81,95,112,173,173,173,173,173,173,173,138,109,95,79,70,62,49,42,40,35,24,28,28,19,27,19,26,17,15,17,14,10,7,10,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,27,31,42,47,62,72,83,98,116,173,173,173,173,173,173,173,131,106,91,76,64,53,51,44,41,38,41,48,47,56,70,79,95,108,155,173,173,173,173,173,173,173,112,95,80,70,55,46,38,31,27,17,17,11,4,11,17,17,27,31,38,46,55,70,80,95,112,173,173,173,173,173,173,173,138,109,95,78,70,58,53,46,41,36,31,37,34,26,31,26,30,20,23,20,15,16,13,10,6,6,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,10,16,16,24,29,42,46,58,72,83,98,116,173,173,173,173,173,173,173,131,106,86,76,62,53,51,42,39,37,39,48,47,55,70,79,92,108,155,173,173,173,173,173,173,173,112,92,80,70,55,46,38,29,24,16,16,11,4,11,16,16,24,29,38,46,55,70,80,92,112,173,173,173,173,173,173,173,138,109,94,80,70,58,54,47,44,41,34,43,45,40,42,40,38,33,26,26,21,19,14,11,7,10,6,6,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,10,16,16,24,29,38,46,58,67,82,98,116,173,173,173,173,173,173,173,131,106,85,76,61,52,51,42,39,37,39,44,47,55,66,79,92,108,155,173,173,173,173,173,173,173,111,92,80,65,55,46,34,29,24,16,16,10,3,10,16,16,24,29,34,46,55,65,80,92,111,173,173,173,173,173,173,173,138,109,94,80,66,62,58,45,46,45,42,52,51,53,54,58,47,42,35,31,24,22,19,16,13,10,6,6,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,13,16,24,29,37,43,58,66,77,94,116,173,173,173,173,173,173,173,131,106,85,73,60,48,46,39,39,37,39,41,42,50,65,74,92,108,155,173,173,173,173,173,173,173,111,92,76,64,55,42,33,29,24,16,14,10,3,10,14,16,24,29,33,42,55,64,76,92,111,173,173,173,173,173,173,173,138,109,95,78,65,59,55,49,51,50,48,59,81,93,99,93,85,57,41,37,31,28,23,18,14,11,7,6,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,13,13,22,29,37,43,53,61,77,92,114,173,173,173,173,173,173,173,131,102,82,73,56,48,46,39,33,32,33,41,42,50,60,74,85,106,155,173,173,173,173,173,173,173,109,85,76,59,50,42,33,24,21,13,13,10,3,10,13,13,21,24,33,42,50,59,76,87,109,173,173,173,173,173,173,173,138,108,90,79,65,62,58,51,52,55,58,88,173,173,173,173,173,98,53,45,35,29,24,22,19,11,10,10,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,13,13,21,24,33,36,50,61,71,89,113,173,173,173,173,173,173,173,131,97,82,67,56,46,41,34,32,32,32,36,37,49,60,68,85,106,155,173,173,173,173,173,173,173,109,85,69,59,49,36,29,24,21,13,13,10,3,10,13,13,21,24,29,36,49,59,69,87,109,173,173,173,173,173,173,173,138,108,90,74,65,62,58,53,59,63,83,125,173,173,173,173,173,135,80,61,43,36,32,24,19,11,10,10,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,13,13,21,24,33,35,46,55,67,82,112,173,173,173,173,173,173,173,131,95,76,62,49,40,38,34,32,30,32,36,36,45,52,64,78,99,155,173,173,173,173,173,173,173,108,78,64,52,45,35,29,24,18,13,13,7,3,7,13,13,18,24,29,35,45,52,64,78,108,173,173,173,173,173,173,173,138,102,84,70,59,58,56,55,66,75,89,125,173,173,173,173,173,135,86,68,51,39,32,24,20,12,11,10,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,9,10,16,19,27,35,42,50,63,73,104,173,173,173,173,173,173,173,124,88,67,54,46,40,32,27,25,26,25,31,30,41,50,56,71,90,155,173,173,173,173,173,173,173,93,71,57,49,41,30,25,19,16,10,10,6,2,6,10,10,16,19,25,30,41,49,57,71,93,173,173,173,173,173,173,173,138,95,78,64,60,59,57,56,63,76,88,128,173,173,173,173,173,135,91,69,55,43,38,29,25,12,14,14,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,9,10,15,18,26,28,36,41,49,64,87,173,173,173,173,173,173,173,115,70,58,45,38,33,31,27,24,24,24,29,29,33,42,48,61,72,155,173,173,173,173,173,173,173,84,61,49,41,32,28,23,18,15,10,10,6,2,6,10,10,15,18,23,28,32,41,49,61,84,173,173,173,173,173,173,173,138,77,68,57,53,51,55,58,68,79,92,128,173,173,173,173,173,135,91,73,59,50,43,29,26,13,14,14,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,9,10,13,18,23,28,34,40,46,52,57,85,105,111,111,111,110,95,63,53,48,42,37,33,26,27,24,22,24,29,27,33,40,44,49,53,66,104,110,111,111,110,104,76,55,50,46,40,32,26,23,18,13,10,10,3,2,3,10,10,13,18,23,26,32,40,46,50,56,76,104,110,111,112,111,105,67,58,57,53,52,55,58,60,68,79,92,128,173,173,173,173,173,135,91,75,61,50,44,33,30,13,14,14,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,6,6,10,13,18,21,25,33,37,43,51,66,70,77,81,82,78,75,55,46,40,36,28,26,19,19,16,17,16,22,22,26,32,37,41,46,56,70,78,84,84,78,70,56,50,41,37,32,25,21,18,13,10,6,7,3,2,3,7,6,10,13,18,21,25,32,37,41,50,57,70,78,84,85,79,71,57,52,52,49,45,49,52,57,69,78,90,126,173,173,173,173,173,135,92,75,64,55,44,34,31,15,17,17,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,5,6,9,12,18,18,23,28,33,34,41,46,60,59,61,63,56,51,44,38,32,30,26,23,18,18,13,16,16,21,19,23,28,33,32,38,46,55,56,61,61,56,55,46,41,32,33,28,23,18,18,12,9,6,6,2,1,2,6,6,9,12,18,18,23,28,33,32,41,46,55,56,61,62,56,55,47,44,43,45,43,47,55,60,69,81,90,126,173,173,173,173,173,135,92,78,64,55,48,34,31,15,17,17,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,5,6,9,9,15,15,19,23,26,32,35,40,44,48,50,47,47,39,39,33,28,26,21,18,16,16,13,16,13,16,16,16,24,26,30,33,39,44,48,47,47,48,44,40,35,30,26,23,16,15,15,9,9,6,6,2,1,2,6,6,9,9,15,15,16,23,26,30,35,40,44,48,47,47,49,41,40,39,41,40,39,42,54,58,67,81,90,124,173,173,173,173,173,135,92,78,64,55,48,34,31,16,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,6,9,9,15,13,16,20,23,25,28,31,37,36,39,35,39,33,29,28,25,23,18,16,16,13,13,16,10,13,13,16,18,23,25,23,29,33,39,35,39,36,33,29,26,25,23,18,16,13,12,9,9,6,2,2,1,2,2,6,9,9,15,13,16,18,23,25,26,29,33,37,39,35,40,34,30,30,37,40,37,43,52,56,71,81,89,124,173,173,173,173,173,135,92,78,66,58,48,36,33,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,5,5,9,9,12,15,16,18,24,25,29,29,29,29,29,25,25,21,16,18,15,13,10,9,6,10,6,9,10,13,15,16,18,21,25,27,29,29,29,29,23,25,24,18,16,15,12,9,9,5,5,1,1,2,1,2,1,1,5,5,9,9,12,15,16,18,24,25,23,29,29,29,30,28,26,28,29,34,35,41,50,54,68,79,89,124,173,173,173,173,173,135,93,81,66,58,48,36,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,5,9,9,12,15,15,15,21,23,20,25,23,27,23,18,21,18,15,15,15,9,9,9,6,6,6,9,9,9,15,15,15,18,21,20,23,27,27,23,20,21,21,15,15,15,9,9,9,5,5,1,1,1,0,1,1,1,5,5,9,9,12,15,15,15,21,21,20,23,27,27,24,21,22,25,28,34,35,39,50,54,68,79,89,124,173,173,173,173,173,135,93,81,66,58,48,36,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,6,6,6,9,12,12,15,15,16,21,16,21,21,15,15,15,12,9,9,6,6,6,2,2,2,6,6,6,9,12,12,15,15,15,21,16,16,21,15,15,18,12,12,9,6,6,6,1,1,1,1,1,0,1,1,1,1,1,6,6,6,9,12,12,18,15,15,21,16,16,22,16,17,23,26,31,30,37,49,53,67,77,89,124,173,173,173,173,173,135,93,81,66,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,5,6,9,9,9,9,12,13,16,16,16,13,12,12,12,9,9,9,5,6,2,2,2,2,6,6,5,9,9,9,12,12,12,13,16,16,13,12,12,9,9,9,9,5,5,5,1,1,1,1,1,0,1,1,1,1,1,5,5,5,9,9,9,9,12,12,13,16,16,16,13,14,20,23,29,30,36,49,53,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,6,9,9,6,9,9,9,9,9,9,9,9,9,9,9,9,9,5,1,1,2,2,2,1,5,5,9,9,9,9,9,9,9,9,9,9,9,9,9,6,9,9,5,5,1,1,1,1,1,0,0,0,1,1,1,1,1,5,5,9,9,6,9,9,9,9,9,10,14,10,11,18,23,29,30,36,49,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,5,5,9,9,9,9,9,9,6,9,9,9,5,5,1,1,1,1,1,1,1,1,1,1,5,5,5,9,9,9,9,9,9,9,9,9,9,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,5,5,5,9,9,9,9,9,10,11,10,11,17,20,26,25,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,5,5,5,6,9,9,6,5,5,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,5,6,9,9,6,5,5,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,5,5,6,9,10,7,7,8,12,18,24,25,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,2,3,3,4,12,18,24,25,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,2,3,3,4,12,18,24,25,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,2,3,3,4,12,18,24,25,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,2,3,3,4,11,17,24,24,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,24,24,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,23,24,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,23,24,34,47,51,68,78,89,124,173,173,173,173,173,135,93,81,68,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,23,24,34,47,51,66,77,89,124,173,173,173,173,173,135,93,81,66,58,50,39,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,5,5,6,9,9,9,9,6,5,5,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,23,24,34,45,49,66,77,89,124,173,173,173,173,173,135,93,81,66,58,48,36,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,5,6,9,9,9,12,9,9,9,9,9,9,6,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,23,24,34,45,49,66,77,88,124,173,173,173,173,173,135,93,78,66,58,48,36,34,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,6,5,9,9,9,12,9,10,12,9,9,9,10,9,12,10,9,9,9,5,5,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,23,24,33,45,49,66,77,88,124,173,173,173,173,173,135,92,78,66,58,48,36,33,19,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,6,5,9,9,9,15,12,13,18,16,16,15,18,12,15,10,9,9,9,5,5,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,11,17,21,22,31,45,49,63,77,88,124,173,173,173,173,173,135,92,78,64,55,48,34,31,16,17,17,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,5,6,9,12,12,18,15,17,21,21,21,21,21,17,18,13,12,9,9,5,5,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,11,17,20,22,31,41,46,63,77,88,124,173,173,173,173,173,135,92,78,64,55,44,34,31,15,17,17,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,5,5,9,9,12,15,18,15,21,23,24,26,26,26,26,30,24,23,16,15,15,15,12,9,5,5,5,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,11,14,18,22,31,41,46,63,73,88,124,173,173,173,173,173,135,92,75,64,55,44,34,31,13,14,14,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,5,9,9,12,15,18,18,23,26,27,30,35,35,30,34,28,26,19,18,15,15,12,9,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,11,14,18,21,30,41,45,57,73,88,124,173,173,173,173,173,135,91,75,61,50,44,33,30,13,14,14,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,6,12,12,15,20,23,25,32,35,40,42,44,44,47,42,35,35,28,25,20,18,15,12,6,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,10,14,18,21,27,36,43,57,71,88,124,173,173,173,173,173,135,91,73,59,50,43,29,26,13,14,14,3,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,5,9,9,15,15,20,21,27,29,36,45,54,52,55,55,55,54,45,39,32,29,21,20,18,15,9,9,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,3,10,14,17,20,27,36,39,51,67,84,119,173,173,173,173,173,135,91,69,55,43,38,29,25,12,14,14,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,5,9,12,15,15,23,27,33,37,41,53,68,74,74,72,74,68,59,45,39,35,27,23,21,15,12,12,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,3,7,11,15,15,21,30,32,51,64,83,119,173,173,173,173,173,135,86,68,51,36,32,24,20,12,11,10,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,6,10,13,16,19,26,32,39,43,52,77,92,96,97,97,96,91,85,68,47,41,32,28,24,16,13,13,10,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,6,10,14,14,21,30,32,43,50,69,119,173,173,173,173,173,135,72,61,43,36,32,24,19,11,10,10,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,9,9,15,18,21,26,32,38,42,52,79,172,172,172,172,172,172,172,172,118,68,49,39,34,30,23,18,18,12,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,6,10,14,8,15,22,25,35,41,50,71,155,155,155,155,155,88,53,45,35,29,24,18,14,11,10,10,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,9,9,12,15,22,28,32,42,50,76,116,173,173,173,173,173,173,173,173,172,86,64,46,35,28,24,17,15,9,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,7,11,8,14,20,22,29,32,37,50,74,90,90,90,82,55,39,34,29,27,22,17,14,11,7,6,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,6,9,10,13,16,22,32,40,50,62,81,116,173,173,173,173,173,173,173,173,172,92,67,55,42,34,30,17,15,10,9,6,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,6,10,7,13,19,17,24,28,32,42,45,52,54,58,44,40,35,31,24,22,19,16,13,10,6,6,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,9,12,12,18,21,22,29,40,49,66,84,119,173,173,173,173,173,173,173,173,172,97,74,57,48,30,27,21,21,12,12,9,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,6,10,7,7,14,14,22,23,23,33,40,39,42,39,38,33,26,26,21,19,14,11,7,10,6,6,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,9,9,9,16,21,22,35,38,50,68,87,119,173,173,173,173,173,173,173,173,172,99,74,57,44,35,26,21,21,9,9,9,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,6,6,6,13,13,15,17,20,27,28,25,30,25,30,20,23,20,15,16,13,10,6,6,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,9,9,9,16,21,22,35,38,50,68,87,119,173,173,173,173,173,173,173,173,172,99,75,57,44,35,26,21,21,9,9,9,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,6,6,6,7,7,14,14,12,17,22,19,26,19,25,17,15,17,14,10,7,10,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,9,12,12,18,21,22,29,40,45,66,84,116,173,173,173,173,173,173,173,173,172,99,74,57,42,30,27,21,21,12,12,9,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,6,6,6,6,6,13,13,10,12,11,13,13,13,11,13,11,16,13,9,6,10,6,6,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,6,9,10,13,16,22,27,38,50,62,81,116,173,173,173,173,173,173,173,173,172,93,67,55,40,27,24,17,15,10,9,6,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,2,6,6,7,7,10,12,10,12,11,12,10,13,11,10,7,6,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,9,9,12,15,22,28,32,42,50,69,116,173,173,173,173,173,173,173,173,172,86,64,46,35,28,24,17,15,9,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,6,6,6,6,6,3,10,11,10,11,10,7,7,6,6,6,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,9,9,15,18,21,23,30,36,41,52,68,136,136,136,136,136,136,136,136,99,59,49,37,32,28,21,18,18,12,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,6,6,6,2,6,7,3,7,6,6,7,6,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,6,10,13,16,18,26,30,37,40,48,72,85,86,92,93,92,86,79,54,44,39,30,26,23,16,13,13,10,6,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,6,6,6,1,6,6,1,6,6,6,6,6,6,1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,5,9,12,18,18,23,27,33,37,41,52,61,67,70,68,67,65,58,45,39,35,27,23,21,18,12,12,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,1,6,6,1,6,6,6,1,1,1,1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,5,5,9,9,15,15,20,21,27,29,36,44,50,48,53,53,53,50,44,39,32,29,21,20,18,15,9,9,9,5,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,6,12,12,15,20,23,25,30,30,38,40,41,41,39,40,32,34,26,25,20,18,15,12,6,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,0,1,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,5,5,9,9,12,15,18,18,23,26,27,28,35,35,29,32,28,26,19,18,15,15,12,9,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,0,1,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,5,5,9,9,12,15,18,15,21,23,24,26,26,26,26,30,24,23,16,15,15,15,12,9,5,5,5,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,5,6,9,12,12,18,15,17,21,21,21,21,21,17,18,13,12,9,9,5,5,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,6,5,9,9,9,15,12,13,18,16,16,15,18,12,15,10,9,9,9,5,5,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,5,6,9,9,10,12,9,9,9,10,9,9,6,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,5,5,9,9,9,12,9,9,9,9,9,9,5,5,5,5,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,5,5,6,9,9,9,9,6,5,5,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]);var io=Math.cos(.601),oo=Math.sin(.601),Nr=(i,t)=>[-41.38+io*i+oo*t,112.65+oo*i-io*t],so=i=>i.map(t=>Nr(...t)),b8=so([[-21,-3.96],[-11.2,-4.28],[1.04,-4.58],[15.28,-4.45],[15.28,-2.04],[1.06,-2.18],[-11.1,-1.89],[-21,-1.57]]),M8=so([[-20.72,3.66],[-20.72,17.9],[-19.65,18.94],[-11.65,18.94],[-11.65,14.82],[-9.4,14.82],[-9.4,18.94],[16.57,18.94],[17.44,17.95],[17.44,4.63],[16.28,2.38],[3.65,2.38],[2.38,1.12],[2.38,-4.57],[-4.06,-4.46],[-4.06,1.16],[-5.24,2.38],[-19.4,2.38]]);var en=4.68,u0=54,nn=61,Or=42.195,Kt=-.192,$t=-.044,ro=.737,Rt=(i,t)=>[t*Math.sin(i),Or+t*Math.cos(i)],f0=(i,t,e)=>Array.from({length:e+1},(n,o)=>i+(t-i)*o/e),lo=[f0(-ro,Kt,32),f0(Kt,$t,9),f0($t,ro,46)],on=lo.flatMap((i,t)=>i.slice(t?1:0)),h0=[[Rt(Kt,u0),Rt($t,u0)],[Rt(Kt,nn),Rt($t,nn)],[[-14.8,108.16],[-7.3,111.63]],[[-18.63,113.89],[-11.77,118.02]],[[-24.02,120.09],[-17.42,124.33]],[[-29.6,124.97],[-23.1,129.35]]],ao=[36.55,47.8,74.44,77.46],zr=36.88;function co(i,t,e){let n=i.reduce((a,u)=>a+u,0),o=en/n,s=zr,r=-en,c=[],l=[[ao[0],r],[s-t,r]];for(let a=0;a<i.length;a++)for(let u=0;u<i[a];u++){let f=s,d=-en+(c.length+1)*o;r=d,s+=t,u===i[a]-1&&(l.push([f,d]),a+1===i.length?s=ao[1]:s+=e,l.push([a+1===i.length?s:s-t,d])),c.push([f,s,d])}return{steps:c,rails:l,counts:i,dy:o}}var Gr=[co([15,13,11],.232,.5),co([11,11,6],.31,.726)];var _8=[...on.map(i=>Rt(i,50.7)),...on.slice().reverse().map(i=>Rt(i,nn))],S8=[...h0.slice(1).map(i=>i[0]),...h0.slice(1).reverse().map(i=>i[1]),...lo[1].slice(1,-1).reverse().map(i=>Rt(i,nn-.19))],Vr=[[-49,55.5],[49,55.5],[49,65],[36.55,65],[36.55,77.46],[36.55,82.2],...on.slice().reverse().filter(i=>i<=Kt||i>=$t-1e-8).map(i=>Rt(i,u0)),[-36.55,82.2],[-36.55,77.46],[-36.55,65],[-49,65]];var fo=-.64,J8=Math.cos(fo),K8=Math.sin(fo);var jr=91.66584184,Xr=192.2635124,uo=.8277808988,ho=.5610514982,Ct=2.4,po=.32,mo=.44,x0=.106,g0=.044,xo=6.4,Qr=.204571042665,Mo=4.286982838193,go=6.271058610804,d0=i=>g0+(4-i)*x0,sn=([i,t,e])=>[jr+uo*i+ho*t,e,Xr+ho*i-uo*t],m0=i=>i*i*(3-2*i),rn=[0,.12,.28,.45,.62,.78,.9,1],p0=[0,.13,.27,.41,.56,.71,.86,1],Yr=[13092542,13289665,12960957,13158336],bo=[12106938,12238267,12239036,12173243],qr=10263442,Ot=(i,t)=>{let e=i/8;return[Ct*(2*e-1),-(go+(Mo-go)*e)*(1-t),g0+4*x0*m0(t)]},St=(i,t)=>[Ct+i*xo,Qr*i*xo-Mo*(1-t),g0+4*x0*m0(t)*(1-m0(i))],Zr=[],Jr=[];function we(i,t,e,n,o,s=!0){if(Zr.push([sn(i),sn(t),sn(e),sn(n),o]),!!s)for(let[r,c,l]of[[i,t,e],[i,e,n]]){let a=c[0]-r[0],u=c[1]-r[1],f=l[0]-r[0],d=l[1]-r[1],h=1/(a*d-f*u);Jr.push({x:r[0],z:r[1],y:r[2],au:d*h,av:-f*h,bu:-u*h,bv:a*h,ya:c[2]-r[2],yb:l[2]-r[2],l:Math.min(r[0],c[0],l[0]),h:Math.max(r[0],c[0],l[0]),a:Math.min(r[1],c[1],l[1]),b:Math.max(r[1],c[1],l[1])})}}function zt(i,t,e=qr){we(t,i,[i[0],i[1],-.05],[t[0],t[1],-.05],e,!1)}for(let i=1;i<rn.length;i++){let t=rn[i-1],e=rn[i];for(let n=0;n<8;n++)we(Ot(n,t),Ot(n+1,t),Ot(n+1,e),Ot(n,e),bo[(n*3+i)%4]),i===1&&zt(Ot(n,t),Ot(n+1,t));zt(Ot(0,e),Ot(0,t));for(let n=1;n<p0.length;n++){let o=p0[n-1],s=p0[n];we(St(o,t),St(s,t),St(s,e),St(o,e),bo[(n+i*3)%4]),i===1&&zt(St(o,t),St(s,t)),i===rn.length-1&&zt(St(s,e),St(o,e))}zt(St(1,t),St(1,e))}for(let i=0;i<=4;i++){let t=d0(i),e=i?po+(i-1)*mo:0,n=po+i*mo,o=i===4?[e,n]:[e,n-.065,n-.043,n];for(let s=1;s<o.length;s++){let r=o[s-1],c=o[s];for(let l=0;l<8;l++){let a=Ct*(l/4-1),u=Ct*((l+1)/4-1),f=s===2?9604741:s===3?14539989:Yr[(l+3*i)%4];we([a,r,t],[u,r,t],[u,c,t],[a,c,t],f)}zt([-Ct,c,t],[-Ct,r,t]),zt([Ct,r,t],[Ct,c,t])}for(let s=0;s<8;s++){let r=Ct*(s/4-1),c=Ct*((s+1)/4-1);i<4?we([r,n,t],[c,n,t],[c,n,d0(i+1)],[r,n,d0(i+1)],10000271,!1):zt([c,n,t],[r,n,t])}}var Ao=Math.atan2(33.45,99.33),Af=Math.cos(Ao),yf=Math.sin(Ao);var Kr=1.8,$r=1.41,ta=18,vf=Kr+$r*ta;var na=i=>167.24+(i+63.39)*1.12/41.25,ia=i=>na(i)-.27-1.492*(1-((i- -54.085)/5.45)**2),vo=Array.from({length:13},(i,t)=>{let e=-59.25+t*10.330000000000004/12;return[ia(e),e]}),Vf=vo.slice(1).map(([i,t],e)=>{let[n,o]=vo[e],s=Math.hypot(i-n,t-o);return{x:n,z:o,X:i,Z:t,length:s,c:(i-n)/s,s:(t-o)/s}});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var k0=0,U0=1,N0=2,O0=3,z0=4,G0=5,V0=6,W0=7;var H0=300;var S0=1e3,Se=1001,C0=1002;var Lo=1006;var Fo=1008;var ko=1009;var Uo=1023;var Ee=2300,dn=2301,un=2302,E0=2400,D0=2401,I0=2402;var j0="",bt="srgb",R0="srgb-linear",P0="linear",hn="srgb";var Ce=2e3,B0=2001;function T0(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var wo={},pn=null;function lt(...i){let t="THREE."+i.shift();pn?pn("warn",t,...i):console.warn(t,...i)}function st(...i){let t="THREE."+i.shift();pn?pn("error",t,...i):console.error(t,...i)}function L0(...i){let t=i.join(" ");t in wo||(wo[t]=!0,lt(...i))}var De=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let o=n[t];if(o!==void 0){let s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}},at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var L7=Math.PI/180,oa=180/Math.PI;function X0(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(at[i&255]+at[i>>8&255]+at[i>>16&255]+at[i>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[n&255]+at[n>>8&255]+at[n>>16&255]+at[n>>24&255]).toLowerCase()}function J(i,t,e){return Math.max(t,Math.min(e,i))}function sa(i,t){return(i%t+t)%t}function b0(i,t,e){return(1-e)*i+e*t}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=J(this.x,t.x,e.x),this.y=J(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=J(this.x,t,e),this.y=J(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(J(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,c){let l=n[o+0],a=n[o+1],u=n[o+2],f=n[o+3],d=s[r+0],h=s[r+1],m=s[r+2],A=s[r+3];if(c<=0){t[e+0]=l,t[e+1]=a,t[e+2]=u,t[e+3]=f;return}if(c>=1){t[e+0]=d,t[e+1]=h,t[e+2]=m,t[e+3]=A;return}if(f!==A||l!==d||a!==h||u!==m){let x=l*d+a*h+u*m+f*A;x<0&&(d=-d,h=-h,m=-m,A=-A,x=-x);let g=1-c;if(x<.9995){let C=Math.acos(x),y=Math.sin(C);g=Math.sin(g*C)/y,c=Math.sin(c*C)/y,l=l*g+d*c,a=a*g+h*c,u=u*g+m*c,f=f*g+A*c}else{l=l*g+d*c,a=a*g+h*c,u=u*g+m*c,f=f*g+A*c;let C=1/Math.sqrt(l*l+a*a+u*u+f*f);l*=C,a*=C,u*=C,f*=C}}t[e]=l,t[e+1]=a,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,o,s,r){let c=n[o],l=n[o+1],a=n[o+2],u=n[o+3],f=s[r],d=s[r+1],h=s[r+2],m=s[r+3];return t[e]=c*m+u*f+l*h-a*d,t[e+1]=l*m+u*d+a*f-c*h,t[e+2]=a*m+u*h+c*d-l*f,t[e+3]=u*m-c*f-l*d-a*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,o=t._y,s=t._z,r=t._order,c=Math.cos,l=Math.sin,a=c(n/2),u=c(o/2),f=c(s/2),d=l(n/2),h=l(o/2),m=l(s/2);switch(r){case"XYZ":this._x=d*u*f+a*h*m,this._y=a*h*f-d*u*m,this._z=a*u*m+d*h*f,this._w=a*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+a*h*m,this._y=a*h*f-d*u*m,this._z=a*u*m-d*h*f,this._w=a*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-a*h*m,this._y=a*h*f+d*u*m,this._z=a*u*m+d*h*f,this._w=a*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-a*h*m,this._y=a*h*f+d*u*m,this._z=a*u*m-d*h*f,this._w=a*u*f+d*h*m;break;case"YZX":this._x=d*u*f+a*h*m,this._y=a*h*f+d*u*m,this._z=a*u*m-d*h*f,this._w=a*u*f-d*h*m;break;case"XZY":this._x=d*u*f-a*h*m,this._y=a*h*f-d*u*m,this._z=a*u*m+d*h*f,this._w=a*u*f+d*h*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],c=e[5],l=e[9],a=e[2],u=e[6],f=e[10],d=n+c+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-a)*h,this._z=(r-o)*h}else if(n>c&&n>f){let h=2*Math.sqrt(1+n-c-f);this._w=(u-l)/h,this._x=.25*h,this._y=(o+r)/h,this._z=(s+a)/h}else if(c>f){let h=2*Math.sqrt(1+c-n-f);this._w=(s-a)/h,this._x=(o+r)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-c);this._w=(r-o)/h,this._x=(s+a)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(J(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,o=t._y,s=t._z,r=t._w,c=e._x,l=e._y,a=e._z,u=e._w;return this._x=n*u+r*c+o*a-s*l,this._y=o*u+r*l+s*c-n*a,this._z=s*u+r*a+n*l-o*c,this._w=r*u-n*c-o*l-s*a,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,o=t._y,s=t._z,r=t._w,c=this.dot(t);c<0&&(n=-n,o=-o,s=-s,r=-r,c=-c);let l=1-e;if(c<.9995){let a=Math.acos(c),u=Math.sin(a);l=Math.sin(l*a)/u,e=Math.sin(e*a)/u,this._x=this._x*l+n*e,this._y=this._y*l+o*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+o*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_o.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_o.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,c=t.z,l=t.w,a=2*(r*o-c*n),u=2*(c*e-s*o),f=2*(s*n-r*e);return this.x=e+l*a+r*f-c*u,this.y=n+l*u+c*a-s*f,this.z=o+l*f+s*u-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=J(this.x,t.x,e.x),this.y=J(this.y,t.y,e.y),this.z=J(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=J(this.x,t,e),this.y=J(this.y,t,e),this.z=J(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,o=t.y,s=t.z,r=e.x,c=e.y,l=e.z;return this.x=o*l-s*c,this.y=s*r-n*l,this.z=n*c-o*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return M0.copy(this).projectOnVector(t),this.sub(M0)}reflect(t){return this.sub(M0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(J(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},M0=new et,_o=new Lt,X=class i{constructor(t,e,n,o,s,r,c,l,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,c,l,a)}set(t,e,n,o,s,r,c,l,a){let u=this.elements;return u[0]=t,u[1]=o,u[2]=c,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,o=e.elements,s=this.elements,r=n[0],c=n[3],l=n[6],a=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],A=o[0],x=o[3],g=o[6],C=o[1],y=o[4],b=o[7],p=o[2],S=o[5],R=o[8];return s[0]=r*A+c*C+l*p,s[3]=r*x+c*y+l*S,s[6]=r*g+c*b+l*R,s[1]=a*A+u*C+f*p,s[4]=a*x+u*y+f*S,s[7]=a*g+u*b+f*R,s[2]=d*A+h*C+m*p,s[5]=d*x+h*y+m*S,s[8]=d*g+h*b+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],c=t[5],l=t[6],a=t[7],u=t[8];return e*r*u-e*c*a-n*s*u+n*c*l+o*s*a-o*r*l}invert(){let t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],c=t[5],l=t[6],a=t[7],u=t[8],f=u*r-c*a,d=c*l-u*s,h=a*s-r*l,m=e*f+n*d+o*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=f*A,t[1]=(o*a-u*n)*A,t[2]=(c*n-o*r)*A,t[3]=d*A,t[4]=(u*e-o*l)*A,t[5]=(o*s-c*e)*A,t[6]=h*A,t[7]=(n*l-a*e)*A,t[8]=(r*e-n*s)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,c){let l=Math.cos(s),a=Math.sin(s);return this.set(n*l,n*a,-n*(l*r+a*c)+r+t,-o*a,o*l,-o*(-a*r+l*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(A0.makeScale(t,e)),this}rotate(t){return this.premultiply(A0.makeRotation(-t)),this}translate(t,e){return this.premultiply(A0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},A0=new X,So=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Co=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ra(){let i={enabled:!0,workingColorSpace:R0,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===hn&&(o.r=Bt(o.r),o.g=Bt(o.g),o.b=Bt(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===hn&&(o.r=oe(o.r),o.g=oe(o.g),o.b=oe(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===j0?P0:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return L0("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return L0("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[R0]:{primaries:t,whitePoint:n,transfer:P0,toXYZ:So,fromXYZ:Co,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:n,transfer:hn,toXYZ:So,fromXYZ:Co,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var gt=ra();function Bt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oe(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var te,mn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{te===void 0&&(te=T0("canvas")),te.width=t.width,te.height=t.height;let o=te.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),n=te}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=T0("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Bt(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bt(e[n]/255)*255):e[n]=Bt(e[n]);return{data:e,width:t.width,height:t.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},aa=0,xn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aa++}),this.uuid=X0(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,c=o.length;r<c;r++)o[r].isDataTexture?s.push(y0(o[r].image)):s.push(y0(o[r]))}else s=y0(o);n.url=s}return e||(t.images[this.uuid]=n),n}};function y0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mn.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var ca=0,v0=new et,se=class i extends De{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Se,o=Se,s=Lo,r=Fo,c=Uo,l=ko,a=i.DEFAULT_ANISOTROPY,u=j0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=X0(),this.name="",this.source=new xn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(v0).x}get height(){return this.source.getSize(v0).y}get depth(){return this.source.getSize(v0).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){lt(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==H0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case S0:t.x=t.x-Math.floor(t.x);break;case Se:t.x=t.x<0?0:1;break;case C0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case S0:t.y=t.y-Math.floor(t.y);break;case Se:t.y=t.y<0?0:1;break;case C0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};se.DEFAULT_IMAGE=null;se.DEFAULT_MAPPING=H0;se.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(t,e,n,o,s,r,c,l,a,u,f,d,h,m,A,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,c,l,a,u,f,d,h,m,A,x)}set(t,e,n,o,s,r,c,l,a,u,f,d,h,m,A,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=o,g[1]=s,g[5]=r,g[9]=c,g[13]=l,g[2]=a,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=m,g[11]=A,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,o=1/ee.setFromMatrixColumn(t,0).length(),s=1/ee.setFromMatrixColumn(t,1).length(),r=1/ee.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),c=Math.sin(n),l=Math.cos(o),a=Math.sin(o),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=r*u,h=r*f,m=c*u,A=c*f;e[0]=l*u,e[4]=-l*f,e[8]=a,e[1]=h+m*a,e[5]=d-A*a,e[9]=-c*l,e[2]=A-d*a,e[6]=m+h*a,e[10]=r*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,m=a*u,A=a*f;e[0]=d+A*c,e[4]=m*c-h,e[8]=r*a,e[1]=r*f,e[5]=r*u,e[9]=-c,e[2]=h*c-m,e[6]=A+d*c,e[10]=r*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,m=a*u,A=a*f;e[0]=d-A*c,e[4]=-r*f,e[8]=m+h*c,e[1]=h+m*c,e[5]=r*u,e[9]=A-d*c,e[2]=-r*a,e[6]=c,e[10]=r*l}else if(t.order==="ZYX"){let d=r*u,h=r*f,m=c*u,A=c*f;e[0]=l*u,e[4]=m*a-h,e[8]=d*a+A,e[1]=l*f,e[5]=A*a+d,e[9]=h*a-m,e[2]=-a,e[6]=c*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,h=r*a,m=c*l,A=c*a;e[0]=l*u,e[4]=A-d*f,e[8]=m*f+h,e[1]=f,e[5]=r*u,e[9]=-c*u,e[2]=-a*u,e[6]=h*f+m,e[10]=d-A*f}else if(t.order==="XZY"){let d=r*l,h=r*a,m=c*l,A=c*a;e[0]=l*u,e[4]=-f,e[8]=a*u,e[1]=d*f+A,e[5]=r*u,e[9]=h*f-m,e[2]=m*f-h,e[6]=c*u,e[10]=A*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(la,t,fa)}lookAt(t,e,n){let o=this.elements;return dt.subVectors(t,e),dt.lengthSq()===0&&(dt.z=1),dt.normalize(),Gt.crossVectors(n,dt),Gt.lengthSq()===0&&(Math.abs(n.z)===1?dt.x+=1e-4:dt.z+=1e-4,dt.normalize(),Gt.crossVectors(n,dt)),Gt.normalize(),an.crossVectors(dt,Gt),o[0]=Gt.x,o[4]=an.x,o[8]=dt.x,o[1]=Gt.y,o[5]=an.y,o[9]=dt.y,o[2]=Gt.z,o[6]=an.z,o[10]=dt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,o=e.elements,s=this.elements,r=n[0],c=n[4],l=n[8],a=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],A=n[6],x=n[10],g=n[14],C=n[3],y=n[7],b=n[11],p=n[15],S=o[0],R=o[4],L=o[8],T=o[12],D=o[1],k=o[5],w=o[9],I=o[13],_=o[2],v=o[6],M=o[10],E=o[14],P=o[3],B=o[7],F=o[11],N=o[15];return s[0]=r*S+c*D+l*_+a*P,s[4]=r*R+c*k+l*v+a*B,s[8]=r*L+c*w+l*M+a*F,s[12]=r*T+c*I+l*E+a*N,s[1]=u*S+f*D+d*_+h*P,s[5]=u*R+f*k+d*v+h*B,s[9]=u*L+f*w+d*M+h*F,s[13]=u*T+f*I+d*E+h*N,s[2]=m*S+A*D+x*_+g*P,s[6]=m*R+A*k+x*v+g*B,s[10]=m*L+A*w+x*M+g*F,s[14]=m*T+A*I+x*E+g*N,s[3]=C*S+y*D+b*_+p*P,s[7]=C*R+y*k+b*v+p*B,s[11]=C*L+y*w+b*M+p*F,s[15]=C*T+y*I+b*E+p*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],c=t[5],l=t[9],a=t[13],u=t[2],f=t[6],d=t[10],h=t[14],m=t[3],A=t[7],x=t[11],g=t[15];return m*(+s*l*f-o*a*f-s*c*d+n*a*d+o*c*h-n*l*h)+A*(+e*l*h-e*a*d+s*r*d-o*r*h+o*a*u-s*l*u)+x*(+e*a*f-e*c*h-s*r*f+n*r*h+s*c*u-n*a*u)+g*(-o*c*u-e*l*f+e*c*d+o*r*f-n*r*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],c=t[5],l=t[6],a=t[7],u=t[8],f=t[9],d=t[10],h=t[11],m=t[12],A=t[13],x=t[14],g=t[15],C=f*x*a-A*d*a+A*l*h-c*x*h-f*l*g+c*d*g,y=m*d*a-u*x*a-m*l*h+r*x*h+u*l*g-r*d*g,b=u*A*a-m*f*a+m*c*h-r*A*h-u*c*g+r*f*g,p=m*f*l-u*A*l-m*c*d+r*A*d+u*c*x-r*f*x,S=e*C+n*y+o*b+s*p;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=C*R,t[1]=(A*d*s-f*x*s-A*o*h+n*x*h+f*o*g-n*d*g)*R,t[2]=(c*x*s-A*l*s+A*o*a-n*x*a-c*o*g+n*l*g)*R,t[3]=(f*l*s-c*d*s-f*o*a+n*d*a+c*o*h-n*l*h)*R,t[4]=y*R,t[5]=(u*x*s-m*d*s+m*o*h-e*x*h-u*o*g+e*d*g)*R,t[6]=(m*l*s-r*x*s-m*o*a+e*x*a+r*o*g-e*l*g)*R,t[7]=(r*d*s-u*l*s+u*o*a-e*d*a-r*o*h+e*l*h)*R,t[8]=b*R,t[9]=(m*f*s-u*A*s-m*n*h+e*A*h+u*n*g-e*f*g)*R,t[10]=(r*A*s-m*c*s+m*n*a-e*A*a-r*n*g+e*c*g)*R,t[11]=(u*c*s-r*f*s-u*n*a+e*f*a+r*n*h-e*c*h)*R,t[12]=p*R,t[13]=(u*A*o-m*f*o+m*n*d-e*A*d-u*n*x+e*f*x)*R,t[14]=(m*c*o-r*A*o-m*n*l+e*A*l+r*n*x-e*c*x)*R,t[15]=(r*f*o-u*c*o+u*n*l-e*f*l-r*n*d+e*c*d)*R,this}scale(t){let e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,c=t.y,l=t.z,a=s*r,u=s*c;return this.set(a*r+n,a*c-o*l,a*l+o*c,0,a*c+o*l,u*c+n,u*l-o*r,0,a*l-o*c,u*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){let o=this.elements,s=e._x,r=e._y,c=e._z,l=e._w,a=s+s,u=r+r,f=c+c,d=s*a,h=s*u,m=s*f,A=r*u,x=r*f,g=c*f,C=l*a,y=l*u,b=l*f,p=n.x,S=n.y,R=n.z;return o[0]=(1-(A+g))*p,o[1]=(h+b)*p,o[2]=(m-y)*p,o[3]=0,o[4]=(h-b)*S,o[5]=(1-(d+g))*S,o[6]=(x+C)*S,o[7]=0,o[8]=(m+y)*R,o[9]=(x-C)*R,o[10]=(1-(d+A))*R,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){let o=this.elements,s=ee.set(o[0],o[1],o[2]).length(),r=ee.set(o[4],o[5],o[6]).length(),c=ee.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],vt.copy(this);let a=1/s,u=1/r,f=1/c;return vt.elements[0]*=a,vt.elements[1]*=a,vt.elements[2]*=a,vt.elements[4]*=u,vt.elements[5]*=u,vt.elements[6]*=u,vt.elements[8]*=f,vt.elements[9]*=f,vt.elements[10]*=f,e.setFromRotationMatrix(vt),n.x=s,n.y=r,n.z=c,this}makePerspective(t,e,n,o,s,r,c=Ce,l=!1){let a=this.elements,u=2*s/(e-t),f=2*s/(n-o),d=(e+t)/(e-t),h=(n+o)/(n-o),m,A;if(l)m=s/(r-s),A=r*s/(r-s);else if(c===Ce)m=-(r+s)/(r-s),A=-2*r*s/(r-s);else if(c===B0)m=-r/(r-s),A=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return a[0]=u,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=f,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=A,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,o,s,r,c=Ce,l=!1){let a=this.elements,u=2/(e-t),f=2/(n-o),d=-(e+t)/(e-t),h=-(n+o)/(n-o),m,A;if(l)m=1/(r-s),A=r/(r-s);else if(c===Ce)m=-2/(r-s),A=-(r+s)/(r-s);else if(c===B0)m=-1/(r-s),A=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return a[0]=u,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=f,a[9]=0,a[13]=h,a[2]=0,a[6]=0,a[10]=m,a[14]=A,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ee=new et,vt=new Tt,la=new et(0,0,0),fa=new et(1,1,1),Gt=new et,an=new et,dt=new et,Eo=new Tt,Do=new Lt,Ie=class i{constructor(t=0,e=0,n=0,o=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let o=t.elements,s=o[0],r=o[4],c=o[8],l=o[1],a=o[5],u=o[9],f=o[2],d=o[6],h=o[10];switch(e){case"XYZ":this._y=Math.asin(J(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-J(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,h),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(J(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-J(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(J(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,a),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,h));break;case"XZY":this._z=Math.asin(-J(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Do.setFromEuler(this),this.setFromQuaternion(Do,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ie.DEFAULT_ORDER="XYZ";var gn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ua=0,Io=new et,ne=new Lt,Pt=new Tt,cn=new et,_e=new et,ha=new et,da=new Lt,Ro=new et(1,0,0),Po=new et(0,1,0),Bo=new et(0,0,1),To={type:"added"},pa={type:"removed"},ie={type:"childadded",child:null},w0={type:"childremoved",child:null},re=class i extends De{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=X0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new Ie,n=new Lt,o=new et(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Tt},normalMatrix:{value:new X}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ne.setFromAxisAngle(t,e),this.quaternion.multiply(ne),this}rotateOnWorldAxis(t,e){return ne.setFromAxisAngle(t,e),this.quaternion.premultiply(ne),this}rotateX(t){return this.rotateOnAxis(Ro,t)}rotateY(t){return this.rotateOnAxis(Po,t)}rotateZ(t){return this.rotateOnAxis(Bo,t)}translateOnAxis(t,e){return Io.copy(t).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ro,t)}translateY(t){return this.translateOnAxis(Po,t)}translateZ(t){return this.translateOnAxis(Bo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cn.copy(t):cn.set(t,e,n);let o=this.parent;this.updateWorldMatrix(!0,!1),_e.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pt.lookAt(_e,cn,this.up):Pt.lookAt(cn,_e,this.up),this.quaternion.setFromRotationMatrix(Pt),o&&(Pt.extractRotation(o.matrixWorld),ne.setFromRotationMatrix(Pt),this.quaternion.premultiply(ne.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(st("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(To),ie.child=t,this.dispatchEvent(ie),ie.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pa),w0.child=t,this.dispatchEvent(w0),w0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(To),ie.child=t,this.dispatchEvent(ie),ie.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_e,t,ha),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_e,da,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(c=>({...c})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let a=0,u=l.length;a<u;a++){let f=l[a];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,a=this.material.length;l<a;l++)c.push(s(t.materials,this.material[l]));o.material=c}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];o.animations.push(s(t.animations,l))}}if(e){let c=r(t.geometries),l=r(t.materials),a=r(t.textures),u=r(t.images),f=r(t.shapes),d=r(t.skeletons),h=r(t.animations),m=r(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=o,n;function r(c){let l=[];for(let a in c){let u=c[a];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let o=t.children[n];this.add(o.clone())}return this}};re.DEFAULT_UP=new et(0,1,0);re.DEFAULT_MATRIX_AUTO_UPDATE=!0;re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var No={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vt={h:0,s:0,l:0},ln={h:0,s:0,l:0};function _0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,gt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,o=gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,gt.colorSpaceToWorking(this,o),this}setHSL(t,e,n,o=gt.workingColorSpace){if(t=sa(t,1),e=J(e,0,1),n=J(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=_0(r,s,t+1/3),this.g=_0(r,s,t),this.b=_0(r,s,t-1/3)}return gt.colorSpaceToWorking(this,o),this}setStyle(t,e=bt){function n(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=o[1],c=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:lt("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bt){let n=No[t.toLowerCase()];return n!==void 0?this.setHex(n,e):lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bt(t.r),this.g=Bt(t.g),this.b=Bt(t.b),this}copyLinearToSRGB(t){return this.r=oe(t.r),this.g=oe(t.g),this.b=oe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bt){return gt.workingToColorSpace(ct.copy(this),t),Math.round(J(ct.r*255,0,255))*65536+Math.round(J(ct.g*255,0,255))*256+Math.round(J(ct.b*255,0,255))}getHexString(t=bt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=gt.workingColorSpace){gt.workingToColorSpace(ct.copy(this),e);let n=ct.r,o=ct.g,s=ct.b,r=Math.max(n,o,s),c=Math.min(n,o,s),l,a,u=(c+r)/2;if(c===r)l=0,a=0;else{let f=r-c;switch(a=u<=.5?f/(r+c):f/(2-r-c),r){case n:l=(o-s)/f+(o<s?6:0);break;case o:l=(s-n)/f+2;break;case s:l=(n-o)/f+4;break}l/=6}return t.h=l,t.s=a,t.l=u,t}getRGB(t,e=gt.workingColorSpace){return gt.workingToColorSpace(ct.copy(this),e),t.r=ct.r,t.g=ct.g,t.b=ct.b,t}getStyle(t=bt){gt.workingToColorSpace(ct.copy(this),t);let e=ct.r,n=ct.g,o=ct.b;return t!==bt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Vt),this.setHSL(Vt.h+t,Vt.s+e,Vt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vt),t.getHSL(ln);let n=b0(Vt.h,ln.h,e),o=b0(Vt.s,ln.s,e),s=b0(Vt.l,ln.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ct=new rt;rt.NAMES=No;function Oo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function ft(i){let t={};for(let e=0;e<i.length;e++){let n=Oo(i[e]);for(let o in n)t[o]=n[o]}return t}function fn(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ma(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yt=class{constructor(t,e,n,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,o=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<o)){for(let c=n+2;;){if(o===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=o,o=e[++n],t<o)break t}r=e.length;break e}if(!(t>=s)){let c=e[1];t<c&&(n=2,s=c);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(o=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let c=n+r>>>1;t<e[c]?r=c:n=c+1}if(o=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,o)}return this.interpolate_(n,s,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o;for(let r=0;r!==o;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bn=class extends Yt{constructor(t,e,n,o){super(t,e,n,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:E0,endingEnd:E0}}intervalChanged_(t,e,n){let o=this.parameterPositions,s=t-2,r=t+1,c=o[s],l=o[r];if(c===void 0)switch(this.getSettings_().endingStart){case D0:s=t,c=2*e-n;break;case I0:s=o.length-2,c=e+o[s]-o[s+1];break;default:s=t,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case D0:r=t,l=2*n-e;break;case I0:r=1,l=n+o[1]-o[0];break;default:r=t-1,l=e}let a=(n-e)*.5,u=this.valueSize;this._weightPrev=a/(e-c),this._weightNext=a/(l-n),this._offsetPrev=s*u,this._offsetNext=r*u}interpolate_(t,e,n,o){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-e)/(o-e),A=m*m,x=A*m,g=-d*x+2*d*A-d*m,C=(1+d)*x+(-1.5-2*d)*A+(-.5+d)*m+1,y=(-1-h)*x+(1.5+h)*A+.5*m,b=h*x-h*A;for(let p=0;p!==c;++p)s[p]=g*r[u+p]+C*r[a+p]+y*r[l+p]+b*r[f+p];return s}},Mn=class extends Yt{constructor(t,e,n,o){super(t,e,n,o)}interpolate_(t,e,n,o){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,u=(n-e)/(o-e),f=1-u;for(let d=0;d!==c;++d)s[d]=r[a+d]*f+r[l+d]*u;return s}},An=class extends Yt{constructor(t,e,n,o){super(t,e,n,o)}interpolate_(t){return this.copySampleValue_(t-1)}},pt=class{constructor(t,e,n,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fn(e,this.TimeBufferType),this.values=fn(n,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fn(t.times,Array),values:fn(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(n.interpolation=o)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new An(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bn(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ee:e=this.InterpolantFactoryMethodDiscrete;break;case dn:e=this.InterpolantFactoryMethodLinear;break;case un:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ee;case this.InterpolantFactoryMethodLinear:return dn;case this.InterpolantFactoryMethodSmooth:return un}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,o=e.length;n!==o;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,o=e.length;n!==o;++n)e[n]*=t}return this}trim(t,e){let n=this.times,o=n.length,s=0,r=o-1;for(;s!==o&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==o){s>=r&&(r=Math.max(r,1),s=r-1);let c=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*c,r*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,o=this.values,s=n.length;s===0&&(st("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let c=0;c!==s;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(r!==null&&r>l){st("KeyframeTrack: Out of order keys.",this,c,l,r),t=!1;break}r=l}if(o!==void 0&&ma(o))for(let c=0,l=o.length;c!==l;++c){let a=o[c];if(isNaN(a)){st("KeyframeTrack: Value is not a valid number.",this,c,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),o=this.getInterpolation()===un,s=t.length-1,r=1;for(let c=1;c<s;++c){let l=!1,a=t[c],u=t[c+1];if(a!==u&&(c!==1||a!==t[0]))if(o)l=!0;else{let f=c*n,d=f-n,h=f+n;for(let m=0;m!==n;++m){let A=e[f+m];if(A!==e[d+m]||A!==e[h+m]){l=!0;break}}}if(l){if(c!==r){t[r]=t[c];let f=c*n,d=r*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++r}}if(s>0){t[r]=t[s];for(let c=s*n,l=r*n,a=0;a!==n;++a)e[l+a]=e[c+a];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,o=new n(this.name,t,e);return o.createInterpolant=this.createInterpolant,o}};pt.prototype.ValueTypeName="";pt.prototype.TimeBufferType=Float32Array;pt.prototype.ValueBufferType=Float32Array;pt.prototype.DefaultInterpolation=dn;var Wt=class extends pt{constructor(t,e,n){super(t,e,n)}};Wt.prototype.ValueTypeName="bool";Wt.prototype.ValueBufferType=Array;Wt.prototype.DefaultInterpolation=Ee;Wt.prototype.InterpolantFactoryMethodLinear=void 0;Wt.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends pt{constructor(t,e,n,o){super(t,e,n,o)}};yn.prototype.ValueTypeName="color";var vn=class extends pt{constructor(t,e,n,o){super(t,e,n,o)}};vn.prototype.ValueTypeName="number";var wn=class extends Yt{constructor(t,e,n,o){super(t,e,n,o)}interpolate_(t,e,n,o){let s=this.resultBuffer,r=this.sampleValues,c=this.valueSize,l=(n-e)/(o-e),a=t*c;for(let u=a+c;a!==u;a+=4)Lt.slerpFlat(s,0,r,a-c,r,a,l);return s}},Re=class extends pt{constructor(t,e,n,o){super(t,e,n,o)}InterpolantFactoryMethodLinear(t){return new wn(this.times,this.values,this.getValueSize(),t)}};Re.prototype.ValueTypeName="quaternion";Re.prototype.InterpolantFactoryMethodSmooth=void 0;var Ht=class extends pt{constructor(t,e,n){super(t,e,n)}};Ht.prototype.ValueTypeName="string";Ht.prototype.ValueBufferType=Array;Ht.prototype.DefaultInterpolation=Ee;Ht.prototype.InterpolantFactoryMethodLinear=void 0;Ht.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends pt{constructor(t,e,n,o){super(t,e,n,o)}};_n.prototype.ValueTypeName="vector";var Sn=class{constructor(t,e,n){let o=this,s=!1,r=0,c=0,l,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&o.onStart!==void 0&&o.onStart(u,r,c),s=!0},this.itemEnd=function(u){r++,o.onProgress!==void 0&&o.onProgress(u,r,c),r===c&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(u){o.onError!==void 0&&o.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return a.push(u,f),this},this.removeHandler=function(u){let f=a.indexOf(u);return f!==-1&&a.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=a.length;f<d;f+=2){let h=a[f],m=a[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zo=new Sn,Cn=class{constructor(t){this.manager=t!==void 0?t:zo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Q0="\\[\\]\\.:\\/",xa=new RegExp("["+Q0+"]","g"),Y0="[^"+Q0+"]",ga="[^"+Q0.replace("\\.","")+"]",ba=/((?:WC+[\/:])*)/.source.replace("WC",Y0),Ma=/(WCOD+)?/.source.replace("WCOD",ga),Aa=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Y0),ya=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Y0),va=new RegExp("^"+ba+Ma+Aa+ya+"$"),wa=["material","materials","bones","map"],F0=class{constructor(t,e,n){let o=n||K.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,o=this._bindings[n];o!==void 0&&o.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let o=this._targetGroup.nCachedObjects_,s=n.length;o!==s;++o)n[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},K=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xa,"")}static parseTrackName(t){let e=va.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=n.nodeName&&n.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let s=n.nodeName.substring(o+1);wa.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,o),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let c=s[r];if(c.name===e||c.uuid===e)return c;let l=n(c.children);if(l)return l}return null},o=n(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)t[e++]=n[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,o=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===a){a=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let r=t[o];if(r===void 0){let a=e.nodeName;st("PropertyBinding: Trying to update property for track: "+a+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};K.Composite=F0;K.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};K.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};K.prototype.GetterByBindingType=[K.prototype._getValue_direct,K.prototype._getValue_array,K.prototype._getValue_arrayElement,K.prototype._getValue_toArray];K.prototype.SetterByBindingTypeAndVersioning=[[K.prototype._setValue_direct,K.prototype._setValue_direct_setNeedsUpdate,K.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[K.prototype._setValue_array,K.prototype._setValue_array_setNeedsUpdate,K.prototype._setValue_array_setMatrixWorldNeedsUpdate],[K.prototype._setValue_arrayElement,K.prototype._setValue_arrayElement_setNeedsUpdate,K.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[K.prototype._setValue_fromArray,K.prototype._setValue_fromArray_setNeedsUpdate,K.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F7=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ca=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ea=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Da=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ia=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ra=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pa=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ba=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ta=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,La=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fa=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ka=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ua=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Na=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Oa=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,za=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ga=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Va=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ha=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ja=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xa=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qa=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ya=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qa=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Za=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ja=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ka=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$a=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e2="gl_FragColor = linearToOutputTexel( gl_FragColor );",n2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,s2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,g2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,b2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,S2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,G2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,t3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,l3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,f3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,h3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,p3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,b3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,A3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,P3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,L3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,U3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,O3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,j3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,q3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t4=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e4=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,n4=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Y={alphahash_fragment:Sa,alphahash_pars_fragment:Ca,alphamap_fragment:Ea,alphamap_pars_fragment:Da,alphatest_fragment:Ia,alphatest_pars_fragment:Ra,aomap_fragment:Pa,aomap_pars_fragment:Ba,batching_pars_vertex:Ta,batching_vertex:La,begin_vertex:Fa,beginnormal_vertex:ka,bsdfs:Ua,iridescence_fragment:Na,bumpmap_pars_fragment:Oa,clipping_planes_fragment:za,clipping_planes_pars_fragment:Ga,clipping_planes_pars_vertex:Va,clipping_planes_vertex:Wa,color_fragment:Ha,color_pars_fragment:ja,color_pars_vertex:Xa,color_vertex:Qa,common:Ya,cube_uv_reflection_fragment:qa,defaultnormal_vertex:Za,displacementmap_pars_vertex:Ja,displacementmap_vertex:Ka,emissivemap_fragment:$a,emissivemap_pars_fragment:t2,colorspace_fragment:e2,colorspace_pars_fragment:n2,envmap_fragment:i2,envmap_common_pars_fragment:o2,envmap_pars_fragment:s2,envmap_pars_vertex:r2,envmap_physical_pars_fragment:g2,envmap_vertex:a2,fog_vertex:c2,fog_pars_vertex:l2,fog_fragment:f2,fog_pars_fragment:u2,gradientmap_pars_fragment:h2,lightmap_pars_fragment:d2,lights_lambert_fragment:p2,lights_lambert_pars_fragment:m2,lights_pars_begin:x2,lights_toon_fragment:b2,lights_toon_pars_fragment:M2,lights_phong_fragment:A2,lights_phong_pars_fragment:y2,lights_physical_fragment:v2,lights_physical_pars_fragment:w2,lights_fragment_begin:_2,lights_fragment_maps:S2,lights_fragment_end:C2,logdepthbuf_fragment:E2,logdepthbuf_pars_fragment:D2,logdepthbuf_pars_vertex:I2,logdepthbuf_vertex:R2,map_fragment:P2,map_pars_fragment:B2,map_particle_fragment:T2,map_particle_pars_fragment:L2,metalnessmap_fragment:F2,metalnessmap_pars_fragment:k2,morphinstance_vertex:U2,morphcolor_vertex:N2,morphnormal_vertex:O2,morphtarget_pars_vertex:z2,morphtarget_vertex:G2,normal_fragment_begin:V2,normal_fragment_maps:W2,normal_pars_fragment:H2,normal_pars_vertex:j2,normal_vertex:X2,normalmap_pars_fragment:Q2,clearcoat_normal_fragment_begin:Y2,clearcoat_normal_fragment_maps:q2,clearcoat_pars_fragment:Z2,iridescence_pars_fragment:J2,opaque_fragment:K2,packing:$2,premultiplied_alpha_fragment:t3,project_vertex:e3,dithering_fragment:n3,dithering_pars_fragment:i3,roughnessmap_fragment:o3,roughnessmap_pars_fragment:s3,shadowmap_pars_fragment:r3,shadowmap_pars_vertex:a3,shadowmap_vertex:c3,shadowmask_pars_fragment:l3,skinbase_vertex:f3,skinning_pars_vertex:u3,skinning_vertex:h3,skinnormal_vertex:d3,specularmap_fragment:p3,specularmap_pars_fragment:m3,tonemapping_fragment:x3,tonemapping_pars_fragment:g3,transmission_fragment:b3,transmission_pars_fragment:M3,uv_pars_fragment:A3,uv_pars_vertex:y3,uv_vertex:v3,worldpos_vertex:w3,background_vert:_3,background_frag:S3,backgroundCube_vert:C3,backgroundCube_frag:E3,cube_vert:D3,cube_frag:I3,depth_vert:R3,depth_frag:P3,distanceRGBA_vert:B3,distanceRGBA_frag:T3,equirect_vert:L3,equirect_frag:F3,linedashed_vert:k3,linedashed_frag:U3,meshbasic_vert:N3,meshbasic_frag:O3,meshlambert_vert:z3,meshlambert_frag:G3,meshmatcap_vert:V3,meshmatcap_frag:W3,meshnormal_vert:H3,meshnormal_frag:j3,meshphong_vert:X3,meshphong_frag:Q3,meshphysical_vert:Y3,meshphysical_frag:q3,meshtoon_vert:Z3,meshtoon_frag:J3,points_vert:K3,points_frag:$3,shadow_vert:t4,shadow_frag:e4,sprite_vert:n4,sprite_frag:i4},W={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},Go={basic:{uniforms:ft([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:ft([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new rt(0)}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:ft([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:ft([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:ft([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new rt(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:ft([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:ft([W.points,W.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:ft([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:ft([W.common,W.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:ft([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:ft([W.sprite,W.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distanceRGBA:{uniforms:ft([W.common,W.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distanceRGBA_vert,fragmentShader:Y.distanceRGBA_frag},shadow:{uniforms:ft([W.lights,W.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Go.physical={uniforms:ft([Go.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var wx=new Float32Array(16),_x=new Float32Array(9),Sx=new Float32Array(4);var Cx={[k0]:U0,[N0]:V0,[z0]:W0,[O0]:G0,[U0]:k0,[V0]:N0,[W0]:z0,[G0]:O0};var Ex=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);var o4=[["兰苑","N",1,[3,2,4,1,5],[1,1,-1,1,-1]],["菊苑","N",6,[4,5,3,6,2,7,1],[-1,1,-1,1,-1,1,-1]],["竹苑","D",1,[4,3,2,1,5,6,7],[1,1,1,1,-1,-1,-1]],["松苑","D",8,[7,3,2,1,6,5,4],[1,1,1,1,-1,-1,-1]],["梅苑","D",15,[4,3,2,1],[1,1,-1,-1]]],Vo={};for(let[i,t,e,n,o]of o4)n.forEach((s,r)=>{if(!s)return;let c=t+String(e+r).padStart(2,"0");Vo[c]={group:i,number:s,sign:o[r],title:i+s+"号楼",source:c==="D03"?"DJI_0119.MP4":t==="N"?"DJI_0278.MP4":"DJI_0117.MP4"}});var zx=4.7+3.75+1.58,Gx=-7.03-3.75;var Vx=Math.PI/2;function Wo(i,t,e,n,o,s,r){return Array.from({length:o},(c,l)=>({x0:i,x1:t,a:e+(n-e)*l/o,b:e+(n-e)*(l+1)/o,y:s+(r-s)*(l+1)/o}))}var Ho=[[.38,3.215,0,3.24*.5],[4.735,7.57,3.24*.5,3.24]],Hx=Ho.flatMap(([i,t,e,n])=>Wo(1.17,5.85,i,t,9,e,n)),jx=Ho.flatMap(([i,t,e,n])=>Wo(-5.85,1.17,i,t,5,e,n));var q0=17.466,Qx=q0-2.48,Yx=[{to:(i,t)=>[-i,q0-t],from:(i,t)=>[-i,q0-t],angle:Math.PI},{to:(i,t)=>[t-10.6,-i],from:(i,t)=>[-t,i+10.6],angle:Math.PI/2},{to:(i,t)=>[i,t-10.6],from:(i,t)=>[i,t+10.6],angle:0}];var s4=[4.8,5.92,7.04,8.16],r4=[8.98,10.29],jo=-12.236,a4=Array.from({length:5},(i,t)=>5.13+1.056*t),Zx=[...s4.map(i=>[i,jo,.102,.633,1.55]),...r4.map(i=>[i,jo,.069,.435,1.79]),[6.59,-5.606,3.66,.095,4.65],[2.91,-9.8,.062,4.24,4.65],[3.36,-12.154,.263,.263,1.43],[8.538,-11.4,.263,.263,1.43],...a4.map(i=>[i,-6.04,.49,.31,1.39])],c4=[[-6.56,2.07],[-10.19,2.43],[-11.44,4.09],[-12.38,4.09],[-13.32,4.09],[-14.26,4.09],[-15.2,4.09],[-16.14,4.09],[-17.08,4.09]],Jx=[[-8.368,2.77,1.427,.357,1.024],[-14.43,4.658,4.1,.084,3.74],...c4.map(([i,t],e)=>[i,t,.226,.226,e>1?.884:1.84])];var Xo=Math.atan2(4.46,55.8),bg=Math.cos(Xo),Mg=Math.sin(Xo);var l4={D01:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-26.8466,-5.1353],[-25.8034,7.3271],[26.8466,5.1353],[25.8034,-7.3271]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.248,sig:"1y65319"},D02:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-22.3819,-5.1393],[-21.3387,7.3234],[22.3819,5.1393],[21.3387,-7.3234]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.25,sig:"1q3ewj9"},D03:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-27.4037,-5.1349],[-26.3605,7.3274],[27.3998,5.1349],[26.3659,-7.3274]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.247,sig:"2sthcv"},D04:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-32.4196,-5.1319],[-31.3857,7.3302],[32.4234,5.1319],[31.3802,-7.3302]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.245,sig:"ta2vs3"},D05:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-25.1717,-5.1367],[-24.1285,7.3258],[25.1717,5.1367],[24.1285,-7.3258]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.248,sig:"1czz70t"},D06:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-26.2887,-5.1358],[-25.2455,7.3267],[26.2849,5.1358],[25.251,-7.3267]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.248,sig:"1il1y6f"},D07:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-26.8437,-5.1353],[-25.8005,7.327],[26.8398,5.1353],[25.806,-7.327]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.247,sig:"14twkwv"},D08:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-24.0568,-5.1377],[-23.0136,7.3249],[24.0568,5.1377],[23.0136,-7.3249]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.249,sig:"10h9wlp"},D09:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-27.9615,-5.1296],[-26.9184,7.3228],[27.9615,5.1296],[26.9184,-7.3228]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.242,sig:"1a5sl69"},D10:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-26.8466,-5.1353],[-25.8034,7.3271],[26.8466,5.1353],[25.8034,-7.3271]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.248,sig:"1y65319"},D11:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-24.61,-5.1371],[-23.5761,7.3254],[24.6138,5.1372],[23.5706,-7.3254]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.248,sig:"1v68r0f"},D12:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-36.3265,-5.1301],[-35.2927,7.3318],[36.3265,5.1301],[35.2927,-7.3318]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.244,sig:"sl55yd"},D13:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-30.7467,-5.1328],[-29.7129,7.3294],[30.7467,5.1328],[29.7129,-7.3294]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.246,sig:"l1malx"},D14:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-29.6335,-5.1335],[-28.5904,7.3288],[29.6297,5.1335],[28.5958,-7.3288]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[0,0],clear:6.246,sig:"mi85rn"},D15:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-19.3691,-15.5915],[-26.7369,-1.922],[20.3583,15.5854],[26.6632,1.9296]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-15.577,-5.948],clear:7.662,sig:"t5i7lx"},D16:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-24.2693,-17.8315],[-32.7002,-4.1418],[25.5316,16.7094],[31.814,4.1446]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-20.919,-8.184],clear:7.76,sig:"ezi1hl"},D17:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-30.0075,-17.8291],[-36.2966,-5.2697],[29.8054,18.946],[37.1695,5.2738]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[25.977,9.455],clear:7.593,sig:"yf0gfn"},D18:{ys:[0,3.24,6.48,9.72,12.96,16.2],cap:19.44,key:"dStrip",b:[3.24,3.24,3.24,3.24,3.24,3.24],m:[{parts:[{o:[[-28.9457,-18.3717],[-34.1936,-4.7348],[27.4788,17.2699],[33.7662,4.714]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-23.376,-8.581],clear:7.258,sig:"1eyy83p"},D19:{ys:[0,3.35,6.7,10.05],cap:13.4,key:"dCourt",b:[3.35,3.35,3.35,3.35],m:[{parts:[{o:[[-46.6408,-25.8534],[-60.8302,12.3043],[-4.7725,33.1733],[-1.0329,23.1058],[-44.2932,7.0057],[-37.4322,-11.4265],[5.8271,4.6732],[9.4075,-4.9941]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[-51.433,7.981],clear:7.206,sig:"11vhbq5"},D20:{ys:[0,3.35,6.7,10.05],cap:13.4,key:"dCourt",b:[3.35,3.35,3.35,3.35],m:[{parts:[{o:[[-48.8236,-24.5995],[-60.8201,12.4352],[-2.5414,32.2095],[.6151,22.4649],[-44.335,7.2148],[-38.5213,-10.7205],[6.4093,4.5297],[9.4545,-4.8254]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[-51.624,7.785],clear:7.311,sig:"19iy1s0"},D21:{ys:[0,3.35,6.7,10.05],cap:13.4,key:"dCourt",b:[3.35,3.35,3.35,3.35],m:[{parts:[{o:[[-48.8498,-23.1946],[-60.8303,11.6153],[-2.5566,30.2846],[.5838,21.1647],[-44.3662,6.7647],[-38.5365,-10.1656],[6.3939,4.2446],[9.4234,-4.5255]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[-51.568,6.907],clear:7.204,sig:"pgowv7"},N01:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-26.2217,5.7565],[27.6324,3.8387],[26.6993,-5.7197],[-27.8983,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-21.499,.778],clear:4.801,sig:"37hhi7"},N02:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-23.8199,5.7565],[25.2277,3.8387],[24.3019,-5.7197],[-25.496,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-12.716,.514],clear:4.804,sig:"1spx291"},N03:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-24.7811,5.7526],[26.192,3.8348],[25.2589,-5.7158],[-26.4577,-3.798]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-19.157,.738],clear:4.799,sig:"1f8gtv3"},N04:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-25.2604,5.7526],[26.6682,3.8348],[25.7424,-5.7158],[-26.9365,-3.798]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-19.922,.751],clear:4.801,sig:"1vvosbd"},N05:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-26.2236,5.7526],[27.6314,3.8348],[26.7056,-5.7158],[-27.8997,-3.798]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-21.501,.778],clear:4.797,sig:"144bi3d"},N06:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-30.0616,5.7565],[31.4723,3.8387],[30.5392,-5.7197],[-31.7382,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-11.862,.389],clear:4.798,sig:"1pniwvv"},N07:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-20.9412,5.7526],[22.3521,3.8348],[21.419,-5.7158],[-22.6178,-3.798]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-13.922,.633],clear:4.804,sig:"j5z5mz"},N08:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-20.464,5.7565],[21.8747,3.8387],[20.9416,-5.7197],[-22.1406,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-9.503,.448],clear:4.807,sig:"pub97f"},N09:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-21.9021,5.7565],[23.3099,3.8387],[22.3841,-5.7197],[-23.5782,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-10.849,.476],clear:4.805,sig:"1p9m3vp"},N10:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-22.861,5.7565],[24.2688,3.8387],[23.343,-5.7197],[-24.5371,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-16.435,.686],clear:4.805,sig:"y7k32x"},N11:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-20.9412,5.7526],[22.3521,3.8348],[21.419,-5.7158],[-22.6178,-3.798]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-13.922,.633],clear:4.804,sig:"j5z5mz"},N12:{ys:[0,3.25,6.5,9.75,13,16.25],cap:19.5,key:"nStrip",b:[3.25,3.25,3.25,3.25,3.25,3.25],m:[{parts:[{o:[[-21.9021,5.7565],[23.3099,3.8387],[22.3841,-5.7197],[-23.5782,-3.8019]],h:[]}],safe:null}],idx:[0,1,1,1,1,1],lc:[-10.849,.476],clear:4.805,sig:"1p9m3vp"},N13:{ys:[0,5.6,8.55,11.6],cap:14.97,key:"nHall",b:[5.26,5.92,8.5,8.68,10.6,11.56,12.7,14.97],m:[{parts:[{o:[[-33.8311,14.6717],[34.2297,12.7472],[32.1227,-14.5603],[-34.6641,-12.6358]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[13.642,-.348],clear:13.672,sig:"16de9qn"},A01:{ys:[0,4.5,8.05,11.6],cap:15.15,key:"teach",b:[4.5,3.55,3.55,3.55],m:[{parts:[{o:[[-58.7413,10.1967],[39.4217,43.2536],[59.0808,-10.2047],[-41.2651,-44.3614],[-51.1167,-12.6283]],h:[[[3.1325,-11.9413],[-.8056,-.3722],[-31.2993,-10.752],[-27.3612,-22.3211]]]}],safe:[[-14.0834,25.2355],[39.4217,43.2536],[59.0808,-10.2047],[-14.0834,-35.1091],[-14.0834,-17.8015],[3.1325,-11.9413],[-.8056,-.3722],[-14.0834,-4.8918]]}],idx:[0,1,1,1],lc:[23.527,9.917],clear:26.418,sig:"181or3b"},A02:{ys:[0,4.5,8.05,11.6],cap:15.15,key:"teach",b:[4.5,3.55,3.55,3.55],m:[{parts:[{o:[[-24.1447,14.0951],[11.5053,25.972],[27.8649,-25.247],[-7.7867,-37.1148],[-15.3968,-14.3041]],h:[[[12.1969,-14.886],[5.7678,4.4271],[-8.0195,-.1625],[-1.5905,-19.4757]]]}],safe:[[-24.1447,14.0951],[2.0887,22.8348],[2.0887,3.2023],[-8.0195,-.1625],[-1.5905,-19.4757],[2.0887,-18.2509],[2.0887,-33.8274],[-7.7867,-37.1148],[-15.3968,-14.3041]]}],idx:[0,1,1,1],lc:[5.372,13.958],clear:9.459,sig:"i0gcdw"},A03:{ys:[0,4.5,8.05],cap:11.6,key:"teach",b:[4.5,3.55,3.55],m:[{parts:[{o:[[-50.1874,-18.2253],[-5.6681,-4.8815],[-12.7219,19.7648],[-52.9349,5.2593],[-56.9646,16.3115],[-2.4035,32.6603],[9.5306,-8.5066],[-46.2978,-26.0044]],h:[]}],safe:null}],idx:[0,1,1],lc:[-7.158,23.913],clear:6.94,sig:"cyrfwt"},L01:{ys:[0,5.31387,9.39838,13.48289,17.5674,21.6519,25.73641,29.82092],cap:36.61003,key:"library",b:[5.489497563892599,9.574004892054004,13.658512220215407,17.74301954837681,21.827526876538215,25.91203420469962,29.996541532861023,34.081048861022424,38.16555618918383,42.25006351734523],m:[{parts:[{o:[[-21.3406,26.5717],[6.392,23.3465],[23.5452,2.6072],[21.3191,-25.2507],[-25.1623,-21.3869]],h:[]}],safe:null}],idx:[0,1,1,1,1,1,1,1],lc:[-1.517,-1.465],clear:21.812,sig:"e1tziy"},L02:{ys:[0],cap:18.4,key:"aud",b:[18.4,19.5,22.75],m:[],idx:[0],lc:null,clear:null,sig:"33wpsb"},A04:{ys:[0,4.5,8.05,11.6,15.15],cap:18.7,key:"teach",b:[4.5,3.55,3.55,3.55,3.55],m:[{parts:[{o:[[-43.0464,-17.14],[-11.8765,-8.24],[-18.8768,19.7611],[-52.34,8.6168],[-56.5368,27.4602],[2.5527,47.1372],[17.8765,-16.3067],[-36.8031,-33.7885]],h:[]}],safe:null}],idx:[0,1,1,1,1],lc:[-7.634,28.486],clear:14.231,sig:"laywqz"},A05:{ys:[0,4.5,8.05],cap:11.6,key:"teach",b:[4.5,3.55,3.55],m:[{parts:[{o:[[-3.1545,-14.9299],[28.1794,-5.9859],[23.2434,6.3541],[-3.6528,-2.6013],[-7.394,3.0106],[31.4166,15.9347],[39.9381,-9.6301],[-1.2235,-22.6193]],h:[]}],safe:null}],idx:[0,1,1],lc:[28.013,8.953],clear:5.431,sig:"1r07ll5"},A06:{ys:[0,4.5,8.05],cap:11.6,key:"teach",b:[4.5,3.55,3.55],m:[{parts:[{o:[[-37.4647,-22.6385],[-2.1047,-13.806],[-11.5677,7.4622],[-45.0716,-3.6958],[-48.9711,4.1032],[1.0991,21.5019],[11.8722,-10.7884],[-31.838,-28.2568]],h:[]}],safe:null}],idx:[0,1,1],lc:[-3.933,10.526],clear:8.221,sig:"rp1qbl"},A07:{ys:[0,4.5,8.05],cap:11.6,key:"teach",b:[4.5,3.55,3.55],m:[{parts:[{o:[[1.1957,-19.2643],[32.0965,-10.4411],[24.8956,6.361],[-6.3407,-4.7841],[-10.3276,5.1831],[37.5185,20.3944],[46.1149,-9.6589],[6.8461,-24.9148]],h:[]}],safe:null}],idx:[0,1,1],lc:[32.114,9.976],clear:8.061,sig:"1h63o65"},A08:{ys:[0,4.5,8.05,11.6,15.15],cap:18.7,key:"teach",b:[4.5,3.55,3.55,3.55,3.55],m:[{parts:[{o:[[-42.6886,-22.7314],[-13.5031,-13.7605],[-23.0005,5.2129],[-51.9484,-3.6881],[-60.4533,19.6742],[7.5181,41.5814],[27.239,-21.9006],[-38.4687,-43.7835]],h:[]}],safe:null}],idx:[0,1,1,1,1],lc:[-5.731,15.941],clear:20.26,sig:"7t7ijl"},A09:{ys:[0,4.5,8.05,11.6,15.15],cap:18.7,key:"teach",b:[4.5,3.55,3.55,3.55,3.55],m:[{parts:[{o:[[-54.6885,-20.4875],[-12.1345,-4.8244],[-21.5263,18.6288],[-59.3843,5.2777],[-63.5496,21.9019],[-2.1652,43.8039],[19.7156,-15.2212],[-52.5979,-39.3028]],h:[]}],safe:null}],idx:[0,1,1,1,1],lc:[1.664,-6.369],clear:13.849,sig:"1aor4hr"},A10:{ys:[0,4.5,8.05,11.6],cap:15.15,key:"teach",b:[4.5,3.55,3.55,3.55],m:[{parts:[{o:[[-27.2799,20.695],[-67.3275,20.695],[-67.3275,48.435],[-12.3755,48.435],[11.869,28.6148],[29.4536,-19.6889],[-13.9362,-34.8519]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[1.383,-5.968],clear:21.642,sig:"167xgqu"},G01:{ys:[0,3.7375,7.475,11.2125],cap:14.95,key:"gWings",b:[[14.95,4],[15.8,4]],m:[{parts:[{o:[[-25.935,-8.9089],[-25.1714,5.6618],[-24.9065,10.716],[26.055,8.0452],[25.1407,-9.4012],[-20.3067,-7.0194],[-20.4209,-9.1978]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[-13.445,1.368],clear:8.735,sig:"1rv4nwb"},G02:{ys:[0,3.825,7.65,11.475],cap:15.3,key:"gWings",b:[[15.3,4],[16.05,4]],m:[{parts:[{o:[[-25.9008,-7.9954],[-25.7076,-5.7871],[-26.268,-5.7381],[-24.629,12.9952],[26.872,8.4894],[25.2331,-10.2438],[-23.2417,-6.0028],[-23.4349,-8.2112]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[.302,1.376],clear:9.402,sig:"fwreg4"},G03:{ys:[0,3.93,7.86,11.79],cap:15.72,key:"gWings",b:[[15.72,4],[17.12,4],[16.4,4]],m:[{parts:[{o:[[26.8162,9.0123],[25.2551,-13.3124],[18.336,-12.8286],[18.439,-11.3554],[-22.1222,-8.5191],[-22.2814,-10.7958],[-26.5259,-10.499],[-27.7162,2.594],[-27.0454,12.1865],[19.8559,8.9069],[19.8971,9.4962]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[8.177,-.456],clear:10.155,sig:"1arxour"},G04:{ys:[0,3.695,7.39,11.085],cap:14.78,key:"gWings",b:[[14.78,4],[15.65,4],[12.65,3]],m:[{parts:[{o:[[-26.0712,-7.2013],[-25.3722,6.1375],[-25.1626,10.1359],[18.1446,7.8663],[18.1562,8.0887],[25.6395,7.6965],[25.6279,7.4741],[25.9073,7.4594],[25.0569,-8.7658],[-16.3503,-6.5957],[-16.4086,-7.7076]],h:[]}],safe:null},{parts:[{o:[[-26.0712,-7.2013],[-25.3722,6.1375],[-25.1626,10.1359],[25.9073,7.4594],[25.0569,-8.7658],[-16.3503,-6.5957],[-16.4086,-7.7076]],h:[]}],safe:null}],idx:[0,1,1,2],lc:[-17.137,1.497],clear:8.131,sig:"96myrt"},G05:{ys:[0,4.025,8.05,12.075],cap:16.1,key:"gWings",b:[[16.1,4],[14.8,4],[15.34,4],[13.05,3]],m:[{parts:[{o:[[-33.8902,9.9937],[-32.797,9.9364],[-31.9479,26.1384],[31.138,22.8322],[30.145,3.8852],[33.7888,3.6942],[32.464,-21.5846],[17.9132,-20.822],[19.0781,1.4055],[-18.7686,3.389],[-20.1981,-23.8882],[8.6606,-25.4007],[8.041,-37.2225],[-36.0244,-34.9131],[-35.4104,-23.1968],[-35.629,-23.1853]],h:[]}],safe:null},{parts:[{o:[[-33.8902,9.9937],[-32.797,9.9364],[-31.9479,26.1384],[31.138,22.8322],[29.9851,.8339],[-18.7686,3.389],[-20.1981,-23.8882],[8.6606,-25.4007],[8.041,-37.2225],[-36.0244,-34.9131],[-35.4104,-23.1968],[-35.629,-23.1853]],h:[]}],safe:null}],idx:[0,1,1,2],lc:[-21.267,14.331],clear:11.224,sig:"14bz233"},G06:{ys:[0,3.73,7.46,11.19],cap:14.92,key:"gWings",b:[[14.92,4],[11.85,3],[12.45,3]],m:[{parts:[{o:[[40.6331,-17.4244],[6.4651,-32.637],[1.7544,-24.0811],[2.1271,-23.9151],[-7.8907,-1.4147],[-9.0697,-1.9396],[-13.8847,8.8751],[49.9295,37.287],[54.7445,26.4724],[6.6833,5.0741],[16.7012,-17.4264],[36.6746,-8.5336]],h:[]}],safe:null},{parts:[{o:[[-13.8847,8.8751],[49.9295,37.287],[54.7445,26.4724],[-9.0697,-1.9396]],h:[]}],safe:null}],idx:[0,1,1,2],lc:[20.43,17.674],clear:5.919,sig:"1502ufb"},G07:{ys:[0,3.61667,7.23333],cap:10.85,key:"gHigh",b:[[10.85,3],[10.86,3],[12.94,3],[48.92,12],[32,7]],m:[{parts:[{o:[[4.1359,-34.4226],[-38.5064,-34.4226],[-38.5064,-23.193],[-4.4788,-23.193],[-4.4788,23.193],[-34.7099,23.193],[-34.7099,34.271],[4.5108,34.271],[4.5108,23.193],[3.9952,23.193],[3.9952,-23.193],[4.1359,-23.193]],h:[]}],safe:null}],idx:[0,1,1],lc:[-1.434,28.368],clear:5.903,sig:"beuml"},W01:{ys:[0],cap:16.8,key:"gym",b:[17.45,17.71,21.61],m:[],idx:[0],lc:null,clear:null,sig:"1jsyj2r"},W02:{ys:[0],cap:6.6,key:"stand",b:[12.75],m:[],idx:[0],lc:null,clear:null,sig:"k8lpol"},W03:{ys:[0,5.4],cap:7.95,key:"teach",b:[5.4,2.55],m:[{parts:[{o:[[-30.5824,32.6626],[33.4247,10.6117],[53.1336,-11.2652],[33.4484,-54.9667],[-52.4559,-24.1576]],h:[]}],safe:null}],idx:[0,1],lc:[15.497,-15.792],clear:30.803,sig:"1u45cu4"},W04:{ys:[0,3.55],cap:6.5,key:"teachHold",b:[3.55,2.95],m:[{parts:[{o:[[-9.2077,14.6998],[3.8672,1.6346],[41.2928,-2.7649],[37.1548,-17.2477],[6.5028,-19.435],[-26.0694,-4.2483]],h:[]}],safe:null}],idx:[0,1],lc:[-8.768,-.723],clear:10.506,sig:"1xnunhf"},W05:{ys:[0,4.55],cap:7.5,key:"teach",b:[4.55,2.95],m:[{parts:[{o:[[-64.319,-12.6107],[19.7211,31.5793],[41.4999,11.9959],[39.2903,-47.4001],[9.1521,-51.7027],[2.4077,-18.0303],[-25.0426,-31.7452],[-60.0311,-40.4826]],h:[]}],safe:null}],idx:[0,1],lc:[16.182,2.029],clear:24.333,sig:"19ef3bh"},X01:{ys:[0],cap:3.64,key:"shelter",b:[3.64],m:[],idx:[0],lc:null,clear:null,sig:"a7illh"},C01:{ys:[0,4.18,8.36,12.54],cap:16.81,key:"drum",b:[4.18,8.36,12.54,16.72],m:[{parts:[{o:[[-1.8396,1.1355],[-1.6942,-.6217],[-1.8223,-2.4071],[-2.2217,-4.1904],[-2.8857,-5.9409],[-3.8028,-7.6287],[-4.9574,-9.225],[-6.3297,-10.7024],[-7.8962,-12.0356],[-9.6302,-13.2019],[-11.5019,-14.1812],[-13.4793,-14.9569],[-15.5286,-15.5157],[-17.6148,-15.8479],[-19.7021,-15.9479],[-21.7548,-15.8141],[-23.7378,-15.4486],[-25.6172,-14.8577],[-27.3608,-14.0516],[-28.9387,-13.0441],[-30.3241,-11.8523],[-31.4931,-10.4967],[-32.4258,-9.0005],[-33.1062,-7.3892],[-33.5227,-5.6905],[-33.6681,-3.9334],[-33.54,-2.1479],[-33.1406,-.3647],[-32.4766,1.3858],[-31.5595,3.0737],[-30.4049,4.6699],[-29.0326,6.1473],[-27.466,7.4806],[-25.7321,8.6469],[-23.8604,9.6262],[-21.883,10.4019],[-19.8336,10.9606],[-17.7475,11.2929],[-15.6602,11.3929],[-13.6075,11.259],[-11.6245,10.8935],[-9.7451,10.3027],[-8.0015,9.4966],[-6.4236,8.4891],[-5.0382,7.2973],[-3.8692,5.9417],[-2.9365,4.4455],[-2.2561,2.8342]],h:[]}],safe:null}],idx:[0,1,1,1],lc:[-17.681,-2.278],clear:13.338,sig:"ko4nwr"},X02:{ys:[0],cap:3.49,key:"shelter",b:[3.49],m:[],idx:[0],lc:null,clear:null,sig:"1qzygqt"},X03:{ys:[0],cap:2.7,key:"blank",b:[2.7],m:[],idx:[0],lc:null,clear:null,sig:"1it6x5x"},X04:{ys:[0],cap:3.05,key:"shelter",b:[3.05],m:[],idx:[0],lc:null,clear:null,sig:"qp07ij"},X05:{ys:[0],cap:3.05,key:"shelter",b:[3.05],m:[],idx:[0],lc:null,clear:null,sig:"17vn8v9"}},Qo={teach:["v7b/teaching/plans.js: plans[id].levels, H, roof[].h","v7b/teaching/model.js: level-by-level opaque and glazed bands"],dStrip:["v7b/dorms/profiles.js: family/layers","v7b/dorms/model.js: nFloor=cfg.layers; non-court step=3.24"],dCourt:["v7b/dorms/profiles.js: family=court, layers=4","v7b/dorms/model.js: white courtyard, step=3.35; preserve concave roof/profile"],nStrip:["v7b/central/model.js: dorm(), levels=6, rise=3.25; continuous repeated bands","v7b/central/profiles.json: design-group reference only"],nHall:["用户直接说明：荔园四层。N13与荔园为两栋对照排除，不作具名外观。","v7b/central/model.js: canteen(); podium 5.26–5.92, north window lines 8.68 / 11.56, roof 14.97. RC2 exterior trim follows the three upper load surfaces."],gWings:["v7b/annex/model.js: frame()/mass(); four bands in primary wing, unlike lower wings; modeled body polygons"],gHigh:["v7b/annex/model.js: G07 mass(...10.85,3), tower mass(10.85,48.92,12); use lower wings only"],library:["v7/L01/model.js: W/56 scale, glazing/slab bands 1.40 + 4.07·j, recessed roof and cantilever underside","v7/L01/README.md: ZIAD elevations 018/019 and section 020; approximately eight above-ground usable layers in design"],drum:["v7b/landmarks/model.js: C01 main widening drum, four 4.18-high art bands; different two-storey east wing"],aud:["v7/L02/model.js: rear/front/middle roofs at different elevations; vertical/recess details are not slab counts"],gym:["v7/W01/model.js: eave()/crown(), deep truss, long open court; facade stair canopy is not a full storey"],stand:["v7b/landmarks/model.js: W02 open stepped seating and canopy; rows are not floors"],blank:["v7b/annex/model.js: X03 is only a covered outline; no verified enclosed room"],shelter:["v7b/annex/model.js: one roof/canopy; no evidence for upper floors"]};Qo.teachHold=Qo.teach;var yg=Object.freeze(Object.keys(l4).sort());var Z0=[-83.602,-81.55,-78.02,-75.968],J0=[];for(let[i,t]of Z0.entries()){let e=i===1||i===2;J0.push([97.014,t,.436,e?.201:.446,4.526,"pier"])}for(let i of[Z0[0],Z0[3]])J0.push([98.043,i,1.635,.446,4.526,"pier"]);for(let[i,t]of[[-83.103,.552],[-79.785,.989],[-76.467,.552]])J0.push([98.11,i,.104,t,1.046,"rail"]);var $0=[{id:"D08",datum:13.358,high:2.79,p:[[248.41,-319.34],[251.77,-319.34],[251.77,-324.17],[249.56046,-324.17],[249.83,-320.95],[248.41,-320.88402]],windows:{0:[[.274,.424,1.028,1.913,1],[.523,.673,1.028,1.913,1]],1:[[.284,.37,.568,2.277,1],[.453,.539,.568,2.277,1]]}},{id:"D09",datum:11.913,high:2.79,p:[[259.46,-283.584],[263.13,-283.584],[263.13,-288.37],[260.73115,-288.37],[260.99,-285.28],[259.46,-285.21885]],windows:{0:[[.274,.424,1.028,1.913,1],[.523,.673,1.028,1.913,1]],1:[[.284,.37,.568,2.277,1],[.453,.539,.568,2.277,1]]}},{id:"D10",datum:10.661,high:2.876,p:[[257.02,-247.721],[261.07,-247.721],[261.07,-252.75],[258.49632,-252.75],[258.76,-249.6],[257.02,-249.52757]],windows:{0:[[.274,.424,1.028,1.913,1],[.523,.673,1.028,1.913,1]],1:[[.284,.37,.568,2.277,1],[.453,.539,.568,2.277,1]]}},{id:"D12",datum:14.4,high:2.79,p:[[259.59,-351.575],[263.86,-351.575],[263.86,-353.34411],[262.1,-353.29],[261.85527,-356.24],[259.59,-356.24]],windows:{0:[[.274,.424,1.028,1.913,1],[.523,.673,1.028,1.913,1]],5:[[.284,.37,.568,2.277,1],[.453,.539,.568,2.277,1]]}},{id:"D13",datum:12.933,high:2.79,p:[[271.553,-317.906],[275.21,-317.906],[275.21,-319.91085],[273.26,-319.84],[272.9796,-323.22],[271.553,-323.22]],windows:{0:[[.274,.424,1.028,1.913,1],[.523,.673,1.028,1.913,1]],5:[[.284,.37,.568,2.277,1],[.453,.539,.568,2.277,1]]}},{id:"D14",datum:11.288,high:2.876,p:[[273.17,-282.299],[277.377,-282.299],[277.377,-284.23078],[275.5,-284.16],[275.34179,-286.05],[273.17,-286.05]],windows:{0:[[.274,.424,1.028,1.913,1],[.523,.673,1.028,1.913,1]],5:[[.284,.37,.568,2.277,1],[.453,.539,.568,2.277,1]]}},{id:"D04",datum:9.77,high:3.12,p:[[115.68,-204.62],[120.17,-204.62],[120.88,-205.68],[120.88,-209.56],[120.1,-209.56],[120.39,-206.09],[115.68,-205.92]],windows:{0:[[.378,.499,1.14,1.991,1],[.569,.69,1.14,1.991,1]],2:[[.052,.634,.865,2.04,3]]}},{id:"D07",datum:10.06,high:2.92,p:[[130.69,-224.91],[134.92,-224.91],[134.92,-227.38],[132.645,-227.283],[132.32,-231.08],[130.69,-231.08]],windows:{0:[[.15,.284,1.045,1.9,1],[.351,.485,1.045,1.9,1]]}},{id:"D11-W",datum:9.47,high:2.935,p:[[255.68,-214.898],[258.56,-214.898],[259.5,-215.65],[259.5,-219.45],[257.285,-219.45],[257.655,-215.025],[255.68,-214.935]],windows:{1:[[.295,.997,.821,2.151,2]],2:[[.002,.581,.821,2.151,3]]}},{id:"D11-E",datum:9.14,high:3.09,p:[[271.83,-216.472],[272.715,-215.76],[278.47,-215.76],[278.47,-220.198],[271.83,-220.198]],windows:{0:[[.006,.788,.91,2.248,2]],1:[[.563,.953,.516,2.592,11,"grille"]],4:[[.374,.994,.91,2.248,3]]}}],K0=-209.33,Yo=122.805,qo=127.688,u4=[],t1=(i,t,e,n)=>{let o=i.map(r=>r[0]),s=i.map(r=>r[1]);u4.push({p:i,x0:Math.min(...o),x1:Math.max(...o),z0:Math.min(...s),z1:Math.max(...s),lo:t,hi:e,name:n})},Ft=(i,t,e,n,...o)=>t1([[i-e/2,t+n/2],[i+e/2,t+n/2],[i+e/2,t-n/2],[i-e/2,t-n/2]],...o),h4=[];for(let i of $0.filter(t=>t.id==="D09"||t.id==="D10")){let[t,e]=i.p[2],n=i.datum,o=i.id==="D09"?1:-1,s=(a,u,f,d,h,m,A)=>{h4.push([a,n+u,f,d,h,m,A]),Ft(a,f,d,m,n+u-h/2,n+u+h/2,i.id+" 门檐")},r=4.527+o*.162,c=t-1.435,l=e-r*.5;s(c,2.749,l,2.796,.25,r,16052199),s(c,2.937,l,2.848,.135,r+.039,10307388),s(c,3.01,l,2.685,.026,r-.118,12088420),s(c,1.145,e-r+.127,2.681,3.007,.264,15657439),s(t-.167,1.151,e-.111,.267,2.99,.218,16250091)}for(let i of $0)t1(i.p,i.datum-1.1,i.datum+i.high+.145,i.id);function d4(i,t){let[e,n]=i.p[t],[o,s]=i.p[(t+1)%i.p.length],r=Math.hypot(o-e,s-n),c=(o-e)/r,l=(s-n)/r,a=(u,f)=>[e+c*u-l*f,n+l*u+c*f];for(let[u,f,d,h,m,A]of i.windows[t])if(A!=="grille")for(let[x,g,C,y]of[[d-.109,d+.007,.196,.084],[h-.027,h+.086,.114,.074],[d,h,.063,.051]]){let b=r*u-y,p=r*f+y;t1([a(b,-.019),a(b,C),a(p,C),a(p,-.019)],x+i.datum,g+i.datum,i.id+" 窗套")}}for(let i of $0)if(i.id.startsWith("D11"))for(let t of Object.keys(i.windows))d4(i,+t);Ft(257.159,-214.8865,1.684,.023,10.04,11.73,"松苑圆章");Ft(274.327,-215.736,1.833,.048,9.68,11.49,"松苑字牌");Ft(277.077,-215.7472,2.37,.026,9.65,11.75,"松苑格栅");for(let[i,t]of[[Yo,1],[qo,-1]])Ft(i,K0,.706,.712,9.14,13.07,"竹苑砖柱"),Ft(i+t*.568,K0,.489,.187,9.74,11.328,"竹苑收拢门架");Ft((Yo+qo)/2,K0,9.29,3.69,12.823,13.37,"竹苑门廊");Ft(131.814,-209.33,4.288,.242,8.73,11.1,"竹苑短围栏");Ft(278.5,-215.259,.226,1.102,8.26,11.024,"松苑护栏收口");var Zo=(i,t)=>Array.from({length:t},(e,n)=>i+String(n+1).padStart(2,"0")),m4=Object.freeze([...Zo("D",18),...Zo("N",12)]),x4=Object.freeze(["C01","N13"]),HM=new Set([...m4,...x4,"W04"]);var jM=Object.freeze(["A01","A02","A04","A08","A09","A10","G04","G05"]),XM=Object.freeze(["G01","G02","G03"]);var AA=new URL("./",import.meta.url),yA=globalThis.__start56||new Map;delete globalThis.__start56;var vA=globalThis.__guard56||fetch.bind(globalThis);delete globalThis.__guard56;var wA=new AbortController;var _A=globalThis.__jobs56||new Map;delete globalThis.__jobs56;var GA=Object.freeze({E:{id:"R5-E",title:"校方迎新特辑／桂园餐厅具名外观",url:"https://hxgcx.mzwu.edu.cn/2025/0917/c450a110576/page.htm",use:"只确认圆楼与餐厅名称，不用于推断室内位置。"},F:{id:"R5-F",title:"校方信息工程系／粽香传廉韵 香囊寄赤诚（2025-05-30）",url:"https://xxgcx.mzwu.edu.cn/2025/0530/c1651a108390/page.htm",use:"正文点名桂园；图1、2的落地窗和木黄色椅子，末图的黑顶、盘灯、镂空球灯、白吊扇和深色窗框。"},G:{id:"GAME",title:"既有虚拟餐厅坐席及可回身范围",use:"只继承游戏使用功能，不代表实际家具、数量或位置。"}}),M4={chair:["窗边木黄色餐椅","座椅","弯木靠背、圆角独立座面和细管四腿","蜂蜜木黄 / 深灰架","R5-F/图1、2","可坐，继承原席位锚点；椅背曲率和支架推估。"],table:["浅色餐桌","餐桌","双T脚窄餐桌与封边","浅暖灰 / 木边 / 黑脚","GAME","给既有四席提供餐桌，桌面、支架为游戏补配。"],window:["落地玻璃窗","窗","窄基座、独立竖向分格","微青低透明度玻璃","R5-F/图1、2","窗面能透景、不可穿过；高度、跨数、开启方式不作实测判断。"],frame:["深色窗框","窗框","外框、细竖梃和上部横梃","深炭灰金属","R5-F/末图","只框定玻璃洞口，实体框不与墙体一起透明。"],"open-ceiling":["黑色开放顶棚","天花","可见梁腹、吊杆、管线与暗色楼板底","炭黑、暖灰黑","R5-F/末图","游戏化开放顶棚；非实景管线布置图。"],"disc-pendant":["圆盘吊灯","灯具","薄盘双圈与吊杆","米白漫射罩 / 暗色上盖","R5-F/末图","圆形吊灯类别有据；尺寸和布置推估。"],"globe-pendant":["金色镂空球形吊灯","灯具","经线细笼、交叠斜圈与可见中央灯芯","拉丝金 / 暖白","R5-F/末图","依据末图球形镂空轮廓；非四宫格的交叉线条灯。"],fan:["白色吊扇","吊扇","三叶渐宽翼片、吊杆与圆形电机仓","哑白 / 珍珠灰","R5-F/末图","观察支持白色吊扇，叶数与规格为游戏推估。"]},VA=Object.freeze(Object.fromEntries(Object.entries(M4).map(([i,[t,e,n,o,s,r]])=>[i,{key:"guiyuan."+i,localKey:i,title:t,category:e,geometryVariant:n,materialVariant:o,sourceId:s,usage:r}]))),WA=Object.freeze([[-5.96,1.82],[-1.51,1.82],[2.91,1.82],[-5.88,5.1],[-1.46,5.1],[2.94,5.1]]),HA=Object.freeze({camera:[6.55,1.66,5.28],target:[-4.7,1.95,1.74],fov:66}),ae=i=>Math.cos(i),ce=i=>Math.sin(i),En=Math.PI*2;function A4(i,t,e){let{box:n,rb:o,rod:s,ring:r,cone:c,tri:l,q:a,at:u}=i;if(t==="chair"){let f=e?.cool?"#969d9d":e?.orange?"#d28146":"#c7994b",d="#aa7737",h="#55564f";o(0,.46,0,.473,.043,.457,.072,f),o(0,.435,0,.449,.019,.437,.059,d);for(let m of[-1,1])for(let A of[-1,1])s([m*.192,.42,A*.165],[m*.219,.032,A*.2],.016,h,"metal",7),c(m*.219,.022,A*.2,.018,.017,.023,"#44443c","matte",8);for(let m of[-1,1])s([m*.174,.417,.153],[m*.174,.737,.172],.015,h,"metal",7);for(let m=0;m<8;m++){let A=-1+m/4,x=A+.25,g=(C,y,b)=>[C*.228,y?.875-.032*C*C:.596+.028*C*C,.195-.042*C*C+(y?.017:0)+(b?0:.025)];if(a(g(A,0,1),g(A,1,1),g(x,1,1),g(x,0,1),f),a(g(A,0,0),g(x,0,0),g(x,1,0),g(A,1,0),"#bd8c43"),a(g(A,1,1),g(A,1,0),g(x,1,0),g(x,1,1),"#d9b169"),a(g(A,0,1),g(x,0,1),g(x,0,0),g(A,0,0),d),m===0||m===7){let C=m?x:A;a(g(C,0,0),g(C,1,0),g(C,1,1),g(C,0,1),d)}}}if(t==="table"){let f=(g,C,y)=>{let b=[];for(let[p,S,R]of[[g/2-y,C/2-y,0],[-g/2+y,C/2-y,90],[-g/2+y,-C/2+y,180],[g/2-y,-C/2+y,270]])for(let L=0;L<=3;L++){let T=(R+L*30)*Math.PI/180;b.push([p+y*ae(T),S+y*ce(T)])}return b},d=f(2.15,.95,.07),h=f(2.14,.94,.067),m=.814,A=.7425,x=(g,C)=>[g[0],C,g[1]];for(let g=0;g<d.length;g++){let C=(g+1)%d.length,y=d[g],b=d[C],p=h[g],S=h[C];a(x(y,A),x(y,m),x(b,m),x(b,A),"#b28958"),a(x(y,m),x(p,m),x(S,m),x(b,m),"#b28958"),l([0,m,0],x(S,m),x(p,m),"#ded3af"),l([0,A,0],x(y,A),x(b,A),"#b28958")}for(let g of[-1,1])n(g*.702,.39,0,.074,.75,.075,"#454a45","metal"),o(g*.702,.045,0,.13,.052,.68,.045,"#555a54","metal"),n(g*.702,.727,0,.095,.045,.63,"#54594f","metal");n(0,.708,0,1.51,.06,.06,"#5d6258","metal")}if(t==="open-ceiling"){n(0,-.021,0,18.42,.042,13.9,"#303333");for(let f=-4;f<=4;f++){let d=f*2.04;n(d,-.081,0,.075,.115,13.83,"#424745","metal"),n(d,-.14,0,.14,.025,13.83,"#383c3a","metal")}for(let f=-2;f<=2;f++)n(0,-.168,f*2.39,18.28,.068,.088,"#333837","metal");for(let f=0;f<3;f++)s([-8.91,-.23,-5.29+f*.17],[8.91,-.23,-5.29+f*.17],f===0?.06:.035,"#555a55","metal",8);for(let f=-3;f<=3;f++)s([f*2.19,-.03,-5.15],[f*2.19,-.291,-5.15],.012,"#858b80","metal"),n(f*2.19,-.289,-5.13,.04,.023,.54,"#73796f","metal")}if(t==="disc-pendant"&&(c(0,-.036,0,.058,.078,.072,"#494c48","metal",18),s([0,-.036,0],[0,-.391,0],.01,"#414541","metal",6),c(0,-.408,0,.368,.132,.09,"#c0c4b8","metal",40),r(0,-.448,0,.354,.033,.031,"#ebe8db","metal",40),c(0,-.459,0,.346,.346,.012,"#fff3d6","light",40)),t==="globe-pendant"){let h="#b58c40",m="#d1a953";c(0,-.022,0,.059,.075,.044,"#655744","metal",12),s([0,-.015,0],[0,-.61+.315+.024,0],.011,"#716247","metal",6),c(0,-.61+.303,0,.059,.037,.074,m,"metal",12);for(let A=0;A<10;A++){let x=A*En/10,g=C=>[.315*ae(C)*ae(x),-.61+.315*ce(C),.315*ae(C)*ce(x)];for(let C=0;C<10;C++)s(g(-1.45+C*.29),g(-1.45+(C+1)*.29),.0075,A%2?h:m,"metal",5)}for(let A of[-.67,0,.67])r(0,-.61+.315*ce(A),0,.315*ae(A),.013,.013,m,"metal",36);for(let A of[-1,1]){let x=g=>[.315*ae(g),-.61+A*.315*.63*ce(g),.24462899999999999*ce(g)];for(let g=0;g<28;g++)s(x(g*En/28),x((g+1)*En/28),.008,h,"metal",5)}c(0,-.61+.13,0,.041,.03,.065,"#8b723c","metal",12)}if(t==="fan"){let f="#e4e5d9";c(0,-.023,0,.12,.105,.046,"#dddfd4","metal",20),s([0,-.05,0],[0,-.255,0],.028,"#c6cbc2","metal",8),c(0,-.27,0,.17,.12,.1,f,"metal",28),c(0,-.337,0,.122,.165,.055,"#dedfd2","matte",28),c(0,-.372,0,.054,.09,.03,"#b3bbae","metal",20);for(let d=0;d<3;d++)u(0,0,0,.49+d*En/3,()=>{let h=[[.105,-.329,-.038],[.29,-.321,-.074],[.687,-.308,-.031],[.816,-.301,.024],[.809,-.309,.079],[.711,-.33,.122],[.316,-.348,.076],[.116,-.347,.032]],m=A=>[A[0],A[1]-.015,A[2]];for(let A=1;A<h.length-1;A++)l(h[0],h[A],h[A+1],f),l(m(h[0]),m(h[A+1]),m(h[A]),"#d7dbcf");for(let A=0;A<h.length;A++){let x=h[A],g=h[(A+1)%h.length];a(x,g,m(g),m(x),"#d0d6ca")}})}}var y4=new Set(["window-jamb","window-head","window-sill-frame","mullion","transom","embedded-glass"]);function v4(i){return{...i,boxes:i.boxes.filter(t=>!y4.has(t.role))}}function w4(i){let t="#aba99c",e=(l,a,u,f,d)=>i.q([l,0,a],[l,0,f],[u,0,f],[u,0,a],d),o=[[-9.27,-7.005],[-9.27,7.005],[9.27,7.005],[9.27,-7.005]];for(let l=0;l<4;l++){let[a,u]=o[l],[f,d]=o[(l+1)%4];i.q([a,-.2775,u],[a,0,u],[f,0,d],[f,-.2775,d],t)}i.q([-9.27,-.2775,-7.005],[9.27,-.2775,-7.005],[9.27,-.2775,7.005],[-9.27,-.2775,7.005],t),e(-9.27,-7.005,9.27,-6.9,t),e(-9.27,6.9,9.27,7.005,t),e(-9.27,-6.9,-9.15,6.9,t),e(9.15,-6.9,9.27,6.9,t);let s=18.3/16,r=13.8/12,c=.004;for(let l=0;l<12;l++){let a=-6.9+l*r,u=a+r;e(-9.15,a,9.15,a+c,t),e(-9.15,u-c,9.15,u,t);for(let f=0;f<16;f++){let d=-9.15+f*s,h=d+s;e(d,a+c,d+c,u-c,t),e(h-c,a+c,h,u-c,t),e(d+c,a+c,h-c,u-c,["#c8c7b8","#cbc9bb","#c7c5b7"][(f*5+l*7)%3])}}for(let[l,a]of[[-3.78,-1.57],[4.73,-1.62]]){i.box(l,1.645,a,.55,3.29,.55,"#b5a380"),i.box(l,.146,a,.61,.292,.61,"#60584c");for(let u=0;u<4;u++)i.box(l,.45+u*.66,a,.562,.012,.562,"#887d68")}for(let l of[-7.2,-2.8,1.6,6])i.box(l,3.19,-.3,.17,.22,12.7,"#2b2c2b","metal");x1(i,null)}function Jo(i){let t=()=>qt(i,{userData:{}},[]),e=t(),n={};w4(e),ke(null,e,null,v4(Fe("canteen","C01")));let o=e.batches66();Ue(o);for(let s of["table","chair","cool","orange","disc-pendant","globe-pendant","fan","open-ceiling"]){let r=t();A4(r,s==="cool"||s==="orange"?"chair":s,{cool:s==="cool",orange:s==="orange"}),n[s]=r.batches66()}return{kind:"canteen",variant:"C01",labels:[],parts:o,items:n}}var Ko={C01:["canteen","C01"],W01:["gym","gym"],L02:["hall","hall"],L01:["library","library"],N13:["canteen","N13"]};self.onmessage=({data:i})=>{let t=performance.now();if(Object.hasOwn(Ko,i))try{let e=i==="C01"?Jo({Color:ue,Vector3:he}):m1({Color:ue,Vector3:he},...Ko[i]),n=[];for(let s of[e.parts,...Object.values(e.items||{})])for(let{p:r,c,normal:l}of Object.values(s))n.push(r.buffer,c.buffer,l.buffer);let o=n.reduce((s,r)=>s+r.byteLength,0);postMessage({id:i,packet:e,ms:Math.round(performance.now()-t),bytes:o},n)}catch(e){postMessage({id:i,fail:String(e.message||e).slice(0,132)})}};
