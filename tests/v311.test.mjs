import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createLibrary,validLibrary,draftAction} from '../src/lib/drafts-core.mjs';
import {resetPolicy,resetLabels} from '../src/lib/tool-reset.mjs';
test('migration preserves initial document and active selection across serialization',()=>{
 const old={'Invoice number':'A-1','Tax percentage':'18'};
 const state=createLibrary(old,'first');
 assert.equal(validLibrary(state),true);
 assert.deepEqual(JSON.parse(JSON.stringify(state)).drafts[0].content,old);
});
test('new, switch, edit, clear and delete only the active draft',()=>{
 const first=createLibrary({name:'old'},'a');
 let s=draftAction(first,{type:'new',id:'b',name:'Draft 2',content:{}});
 assert.deepEqual(s.drafts[0].content,{name:'old'});
 s=draftAction(s,{type:'edit',content:{name:'other'}});
 s=draftAction(s,{type:'rename',name:'Other'});
 s=draftAction(s,{type:'switch',id:'a'});
 s=draftAction(s,{type:'edit',content:{}});
 assert.deepEqual(s.drafts[1],{id:'b',name:'Other',content:{name:'other'}});
 s=draftAction(s,{type:'delete'});
 assert.equal(s.active,'b');
 assert.equal(s.drafts.length,1);
 assert.equal(draftAction(s,{type:'delete'}),s);
 assert.deepEqual(first.drafts[0].content,{name:'old'});
});
test('malformed draft libraries rejected and unknown switches ignored',()=>{
 assert.equal(validLibrary(null),false);
 assert.equal(validLibrary({active:'x',drafts:[]}),false);
 const s=createLibrary({},'a');
 assert.equal(validLibrary({...s,active:'missing'}),false);
 assert.equal(validLibrary({...s,drafts:[s.drafts[0],s.drafts[0]]}),false);
 assert.equal(draftAction(s,{type:'switch',id:'missing'}),s);
});
test('all registered tools have an intentional reset route, persistent types excluded from generic reset',()=>{
 const source=readFileSync(new URL('../src/lib/registry.ts',import.meta.url),'utf8');
 const records=source.split('\n').filter(line=>line.includes('...group(')).flatMap(line=>{
 const category=line.match(/group\('([^']+)'/)[1];
 return [...line.matchAll(/\['([^']+)','([^']+)'/g)].map(([,id,name])=>({category,id,name}));
 });
 assert.equal(records.length,118);assert.equal(new Set(records.map(t=>t.id)).size,118);
 for(const t of records){const p=resetPolicy(t);assert.ok(p==='built-in'||resetLabels[p],t.id)}
 for(const id of ['invoice','resume','whiteboard','local-models','test-case','bug-report','incident-report','test-data','notes','flowchart'])assert.equal(resetPolicy(records.find(t=>t.id===id)),'built-in',id);
 for(const id of ['flashcards','tasks'])assert.equal(resetPolicy(records.find(t=>t.id===id)),'view');
 for(const id of ['image-ocr','pdf-merge','background-remove','video-compress','audio-trim','zip-create','encrypt','checksum'])assert.equal(resetPolicy(records.find(t=>t.id===id)),'files');
});
