import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';
const root='dist', manifest=JSON.parse(fs.readFileSync(root+'/.vite/manifest.json','utf8'));
const walk=d=>fs.existsSync(d)?fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]):[];
const rel=p=>p.slice(root.length+1);
const all=walk(root).filter(p=>!p.includes('/.vite/')&&!p.endsWith('/sw.js')&&!p.endsWith('/offline-manifest.json')).map(rel);
const version='omnikit-app-v3-'+createHash('sha256').update(fs.readFileSync('scripts/prepare-offline.mjs')).update(all.sort().map(f=>f+':'+createHash('sha256').update(fs.readFileSync(root+'/'+f)).digest('hex')).join('\n')).digest('hex').slice(0,16);
function deps(key,includeDynamic=false,seen=new Set()){if(seen.has(key)||!manifest[key])return [];seen.add(key);const a=manifest[key];return [a.file,...(a.css||[]),...(a.assets||[]),...(a.imports||[]).flatMap(k=>deps(k,includeDynamic,seen)),...(includeDynamic&&!a.isEntry?(a.dynamicImports||[]).flatMap(k=>deps(k,true,seen)):[])]}
const entry=Object.keys(manifest).find(k=>manifest[k].isEntry);
const shell=[...new Set(['./','index.html','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest','offline-manifest.json',...deps(entry)])];
const groups={diagram:['Diagram'],resume:['Resume'],image:['Image','AdvancedImage','Ocr'],pdf:['Pdf','PdfExtras','Ocr'],video:['Video','Extra'],audio:['Audio'],developer:['Developer'],everyday:['Everyday'],data:['Data','Extra'],privacy:['Privacy','Extra'],productivity:['Productivity'],device:['Device'],files:['Files'],qa:['Extra'],education:['Extra'],writing:['Extra'],documents:['Documents'],models:['Models'],workspace:['../Workspace']};
const packs=Object.entries(groups).map(([id,names])=>{const files=new Set(names.flatMap(n=>deps(n==='../Workspace'?'src/Workspace.tsx':'src/tools/'+n+'.tsx',true)));if(id==='pdf'||id==='image')for(const f of all.filter(f=>f.startsWith('pdf-assets/')||/pdf\.worker|segment\.worker/.test(f)))files.add(f);if(id==='developer')for(const f of all.filter(f=>f.includes('regex-worker')))files.add(f);if(['image','pdf','video','audio','files'].includes(id))for(const f of all.filter(f=>f.startsWith('examples/')))files.add(f);for(const f of shell)files.delete(f);const list=[...files];if(!list.length)throw Error('Missing pack: '+id);return {id,files:list,bytes:list.reduce((s,f)=>s+fs.statSync(root+'/'+f).size,0)}});
fs.writeFileSync(root+'/offline-manifest.json',JSON.stringify({version,shell,packs},null,2));
fs.writeFileSync(root+'/sw.js',`const CACHE=${JSON.stringify(version)},SHELL=${JSON.stringify(shell)};const MODELS=['omnikit-models-v1','omnikit-ocr-v1'];let resetting=false;
self.addEventListener('message',e=>{if(e.data?.type==='OMNIKIT_RESET'){resetting=true;e.ports?.[0]?.postMessage('paused')}});
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('omnikit-')&&k!==CACHE&&!MODELS.includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(resetting||r.method!=='GET'||u.origin!==self.location.origin||r.headers.has('range'))return;
if(u.pathname.includes('/models/')||u.pathname.includes('/ocr/')){e.respondWith((async()=>{for(const key of MODELS){const c=await caches.open(key),hit=await c.match(r);if(hit)return hit}return fetch(r)})());return;}
if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>(await c.match('index.html'))||fetch(r)));return;}
if(!/\\/(assets|examples|pdf-assets)\\//.test(u.pathname)&&!SHELL.some(f=>new URL(f,self.registration.scope).href===u.href))return;
e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&!resetting)await c.put(r,res.clone());return res;}));});
`);
const files=walk(root);const large=files.filter(p=>fs.statSync(p).size>25*1024*1024);if(large.length)throw Error('Assets exceed 25 MiB: '+large);console.log('Static files:',files.length,'Packs:',packs.length,'Cache:',version);
