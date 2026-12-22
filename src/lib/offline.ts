export type Pack={id:string;files:string[];bytes:number};
export type OfflineManifest={version:string;shell:string[];packs:Pack[]};
export async function offlineManifest():Promise<OfflineManifest>{const r=await fetch(new URL('offline-manifest.json',document.baseURI));if(!r.ok)throw Error('Offline packs require a production build.');return r.json()}
const url=(s:string)=>new URL(s,document.baseURI).href;
export async function packReady(m:OfflineManifest,p:Pack){const cache=await caches.open(m.version);return (await Promise.all(p.files.map(f=>cache.match(url(f))))).every(Boolean)}
export async function downloadPack(m:OfflineManifest,p:Pack,progress:(n:number)=>void){const c=await caches.open(m.version);for(let i=0;i<p.files.length;i++){const u=url(p.files[i]);if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw Error('Failed to download '+p.files[i]);await c.put(u,r)}progress(Math.round((i+1)/p.files.length*100))}}
export async function clearOptional(m:OfflineManifest){const c=await caches.open(m.version),shell=new Set(m.shell.map(url));for(const req of await c.keys())if(!shell.has(req.url))await c.delete(req)}
