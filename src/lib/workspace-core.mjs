export const VERSION=3;
export const DEFAULT_PROJECT='default';
export const GLOBAL_KEYS=new Set(['theme','favorites','recent','workspace-v3','active-project','sidebar-collapsed','offline-packs']);
export function scopedKey(key,project=DEFAULT_PROJECT){return 'ToolKits:'+(project===DEFAULT_PROJECT||GLOBAL_KEYS.has(key)?key:'project:'+project+':'+key)}
export function accepts(name,type,accept=''){return !accept||accept.split(',').map(x=>x.trim().toLowerCase()).some(x=>x.endsWith('/*')?type.toLowerCase().startsWith(x.slice(0,-1)):x.startsWith('.')?name.toLowerCase().endsWith(x):type.toLowerCase()===x)}
export function addTab(tabs,id,max=8){return tabs.includes(id)?tabs:tabs.length>=max?[...tabs.slice(1),id]:[...tabs,id]}
export function validateBackup(x){
 if(!x||x.version!==VERSION||!x.settings||typeof x.settings!=='object'||Array.isArray(x.settings)||!Array.isArray(x.assets)||x.assets.length>500)throw Error('Invalid workspace backup.');
 for(const [k,v] of Object.entries(x.settings)){if(!k.startsWith('ToolKits:')||k==='ToolKits:reset-in-progress'||typeof v!=='string')throw Error('Invalid settings entry.');JSON.parse(v)}
 let total=0;for(const a of x.assets){if(!a||typeof a.id!=='string'||typeof a.project!=='string'||typeof a.name!=='string'||typeof a.type!=='string'||typeof a.source!=='string'||typeof a.created!=='number'||typeof a.data!=='string'||(a.data.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(a.data)))throw Error('Invalid file entry.');total+=a.data.length;if(total>140e6)throw Error('Backup exceeds size limit.')}
 const w=JSON.parse(x.settings['ToolKits:workspace-v3']||'null');if(w&&(!Array.isArray(w.projects)||!w.projects.some(p=>p.id===DEFAULT_PROJECT)||w.projects.some(p=>typeof p.id!=='string'||typeof p.name!=='string'||typeof p.capture!=='boolean')))throw Error('Invalid projects.');
 const ids=new Set(x.assets.map(a=>a.id));if(ids.size!==x.assets.length)throw Error('Duplicate file IDs.');
 const active=JSON.parse(x.settings['ToolKits:active-project']||'"default"');if(typeof active!=='string'||(active!==DEFAULT_PROJECT&&!w?.projects.some(p=>p.id===active)))throw Error('Invalid active project.');
 for(const [k,v] of Object.entries(x.settings)){const value=JSON.parse(v);if((k.endsWith('workspace-tabs')||k==='ToolKits:favorites'||k==='ToolKits:recent')&&(!Array.isArray(value)||value.some(z=>typeof z!=='string')))throw Error('Invalid tool list.');}
 return x;
}

export const BACKUP_MAX_BYTES=140*1048576;
export function summarizeBackup(raw){
 const b=validateBackup(raw),workspace=JSON.parse(b.settings['ToolKits:workspace-v3']||'null');
 return {projects:workspace?.projects.length??1,files:b.assets.length,settings:Object.keys(b.settings).length};
}
export function canRestoreBackup(summary,ack,checking,busy){
 return Boolean(summary&&ack&&!checking&&!busy);
}
