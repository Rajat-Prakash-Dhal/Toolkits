import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {tools} from '../src/lib/registry.ts';
const root=new URL('../dist/',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,root),'utf8');
const has=fs.existsSync(new URL('sitemap.txt',root));
const app=fs.readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
test('header provides accessible GitHub link and tool links support SPA and direct navigation',()=>{
 assert.match(app,/href="https:\/\/github\.com\/Rajat-Prakash-Dhal\/Toolkits" target="_blank" rel="noopener noreferrer"/);
 assert.match(app,/aria-label="ToolKits on GitHub/);
 assert.match(app,/className="card-open" href=\{'.\/tools\/'\+t.id\+'\.html'\}/);
 assert.match(app,/document\.documentElement\.dataset\.toolRoute/);
});
test('all 118 real tool pages have unique canonical links and content; homepage links include every page',{skip:!has},()=>{
 const home=read('index.html'),sitemap=read('sitemap.txt').trim().split(/\r?\n/);
 const base=home.match(/rel="canonical" href="([^"]+)"/)[1];
 assert.equal(sitemap.length,tools.length+1);
assert.equal(new Set(sitemap).size,sitemap.length);
 assert.ok(sitemap.includes(base));
 assert.match(home,/<h1>ToolKits — Free online browser tools<\/h1>/);
 assert.match(home,/application\/ld\+json/);
 for(const t of tools){
  const file='tools/'+t.id+'.html',html=read(file),link=new URL(file,base).href;
  assert.ok(home.includes('href="./'+file+'"'),t.id);
  assert.ok(html.includes('data-tool-route="'+t.id+'"'),t.id);
  assert.ok(html.includes('<base href="../">'),t.id);
  assert.ok(html.includes('rel="canonical" href="'+link+'"'),t.id);
  assert.ok(sitemap.includes(link),t.id);
  assert.match(html,/<h1>.+?<\/h1>/);
  assert.match(html,/name="robots" content="index, follow"/);
  const script=html.match(/<script type="module" crossorigin src="([^"]+)"/)[1];
  assert.ok(fs.existsSync(new URL(script,root)),t.id);
 }
 assert.equal(new Set(tools.map(t=>t.id)).size,118);
});
test('service worker at repository subpath serves direct tool HTML instead of cached home; visited tool HTML works offline',{skip:!has},async()=>{
 const base='https://example.github.io/Toolkits/',events={},stores=new Map();let online=true;
 const norm=x=>new URL(typeof x==='string'?x:x.url,base).href;
 const network=async x=>{if(!online)throw Error('offline');const u=new URL(norm(x)),f=u.pathname.slice(new URL(base).pathname.length)||'index.html';return new Response(read(f))};
 const caches={async keys(){return [...stores.keys()]},async open(n){if(!stores.has(n))stores.set(n,new Map());const map=stores.get(n);return {async addAll(files){for(const f of files)map.set(norm(f),await network(f))},async match(x){return map.get(norm(x))?.clone()},async put(x,r){map.set(norm(x),r.clone())}}},async delete(n){return stores.delete(n)}};
 const self={registration:{scope:base},location:{origin:new URL(base).origin},clients:{claim:async()=>{}},addEventListener:(n,f)=>events[n]=f};
 vm.runInNewContext(read('sw.js'),{self,caches,fetch:network,URL,Promise});
 let p;events.install({waitUntil:x=>p=x});await p;
 function nav(path){let promise;events.fetch({request:{url:norm(path),method:'GET',mode:'navigate',headers:new Headers()},respondWith:x=>promise=x});return promise}
 const file='tools/pdf-merge.html';assert.match(await(await nav(file)).text(),/data-tool-route="pdf-merge"/);
 online=false;
 assert.match(await(await nav(file)).text(),/data-tool-route="pdf-merge"/);
 assert.match(await(await nav('./')).text(),/Free online browser tools/);
 assert.equal(nav('https://example.github.io/Other/'),undefined);
});
