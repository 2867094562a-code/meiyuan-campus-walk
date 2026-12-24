const starter=['L01','L02','W01'], mods=new Map();export const sampleIds=starter;
export async function registerSamples(){
 await Promise.all(starter.map(async id=>{const mod=await import('./'+id+'/model.js');mods.set(id,mod)}));
 const plan=await(await fetch(new URL('../v7b/active.json',import.meta.url),{cache:'no-store'})).json();
 await Promise.all(plan.batches.map(async batch=>{const base=new URL('../v7b/'+batch+'/',import.meta.url);
 const [md,rows]=await Promise.all([import(new URL('model.js',base).href),fetch(new URL('catalog.json',base)).then(r=>r.json())]);
 if(!Array.isArray(rows)||typeof md.build!=='function')throw Error('无效建筑分组 '+batch);
 for(const row of rows){if(mods.has(row.id))throw Error('重复建筑 '+row.id);mods.set(row.id,md)}}));}
export function createRegistered(T,h){const md=mods.get(h.id);if(!md)return null;const o=md.build(T,h);if(!o?.isObject3D)throw Error('模型无根组件 '+h.id);
 o.name='V7/'+h.id;o.userData.v7Sample=h.id;o.userData.publicExterior=true;return o}
