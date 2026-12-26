import delta from './data/roadUpdate45.json' with {type:'json'};
// Runtime deltas only. The original scene and both gate forecourts remain fixed.
const installed=new WeakSet();
export function installRoads45(S){
 if(!S||!Array.isArray(S.land)||!Array.isArray(S.gameLampLayout)||installed.has(S))return S;
 const lights=S.gameLampLayout;
 // Keep the south bridge footway clear. The shared records drive the
 // visible pole, the pedestrian obstacle, local light and the night map.
 const bridgeLight=[29,[-31.52,6.76],[-42.4,7.34,1.4149]];
 const eastBridgeLight=[78,[293.25,-187.6],[294.60,-189.50,-1.8692]];
 const verge54=[
  [38,[247.936,52.336],[252.741,54.003,-0.3339]],
  [39,[236.91,83.41],[245.198,84.777,-0.16342]],
  [44,[235.74,118.8],[242.102,119.349,-0.08615]],
  [40,[222.77,147.71],[236.204,151.742,-0.29156]],
  [41,[212.73,179.06],[221.573,184.926,-0.58573]],
  [42,[192.1,204.08],[192.08,210.509,-1.35099]],
  [43,[169.07,219.15],[169.114,221.129,1.59322]],
  [107,[277.51,-0.2],[288.224,-0.038,2.68166]]
 ];
 for(const [i,[x,z],[u,v,a]] of [...delta.lamps,bridgeLight,eastBridgeLight,...verge54]){
  const lamp=lights[i];
  if(!lamp||lamp[0]!==x||lamp[1]!==z)continue;
  const block=S.propBlocks?.find(p=>p.role==='streetLight'&&p.x===x&&p.z===z);
  if(block){block.x=u;block.z=v}
  lights[i]=[u,v,a]
 }
 // Game estimates along the pedestrian axes. Keep light, collision and baking IDs in lockstep.
 const walks54=[
  [-105.679,123.67,2.84067],
  [-20.395,8.334,1.44852],
  [122.0,-71.16,1.57],
  [152.0,-71.16,1.57],
  [182.0,-71.16,1.57],
  [212.0,-71.16,1.57],
  [242.0,-71.16,1.57],
  [272.0,-71.16,1.57],
  [38.889,30.519,3.12],
  [38.0,59.0,3.12],
  [38.0,87.0,3.12],
  [21.0,112.0,0.02],
  [59.0,48.67,-1.48],
  [88.0,46.176,-1.48],
  [114.0,43.94,-1.48],
  [327.0,-60.3,1.32],
  [355.0,-51.0,1.32],
  [384.0,-41.0,1.32],
  [411.0,-36.2,1.32],
  [99.2,290.0,0],
  [99.2,263.0,0],
  [99.2,235.0,0],
  [333.862,87.481,-0.28],
  [324.138,118.519,-0.28],
  [319.4,149.0,-0.28],
  [304.0,179.0,-0.28],
  [294.279,204.807,-0.28]
 ];
 if(lights.length===151&&S.propBlocks){
  for(const [x,z,a] of walks54){
   lights.push([x,z,a]);
   S.propBlocks.push({x,z,w:.31,d:.31,H:6.65,y:0,role:'streetLight'})
  }
 }
 for(const area of S.land){
  const parts=delta.parts[area.id];
  if(Array.isArray(parts))area.parts=structuredClone(parts)
 }
 for(const area of delta.add){
  if(!S.land.some(t=>t.id===area.id))S.land.push(structuredClone(area))
 }
 installed.add(S);
 return S
}
