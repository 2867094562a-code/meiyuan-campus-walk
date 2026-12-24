import {addGates as legacy} from './gate-base-v51.js';
import {buildNameWall} from './v6-namewall.js';
import {buildSecondGate,gateAngle36} from './v6-secondary.js';
export function addGates(S,ctx){
 const U={...S,gates:(S.gates||[]).map(x=>x.id==='GATE-SECOND'?{...x,art:[]}:x.id==='GATE-MAIN'?{...x,art:(x.art||[]).filter(p=>!['stone','sign'].includes(p.role))}:x)};
 legacy(U,ctx);
 const a=S.gates?.find(g=>g.id==='GATE-MAIN')?.art?.find(p=>p.role==='sign');
 if(a){const m=buildNameWall(ctx.T,ctx.scene,[a.x,.197,a.z]);m.scale.setScalar(S.front23?.scale||1);m.userData.fixedDatum=S.grade22?.at(...[a.x,a.z])??0;m.userData.source='public silhouette; optional local vector relief';}
 const g=S.gates?.find(x=>x.id==='GATE-SECOND');
 if(g?.c){const m=buildSecondGate(ctx.T,S);m.position.set(g.c[0],0,g.c[1]);m.rotation.y=gateAngle36;ctx.scene.add(m);}
}
