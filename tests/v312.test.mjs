import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeBackup,canRestoreBackup,BACKUP_MAX_BYTES,validateBackup} from '../src/lib/workspace-core.mjs';
const backup={version:3,settings:{
 'ToolKits:workspace-v3':JSON.stringify({projects:[{id:'default',name:'Personal',capture:false},{id:'p2',name:'Second',capture:true}]}),
 'ToolKits:active-project':'"p2"',
 'ToolKits:project:p2:doc-library:invoice':JSON.stringify({active:'d1',drafts:[{id:'d1',name:'Invoice',content:{'Invoice number':'A-1'}}]})
},assets:[{id:'f1',project:'p2',name:'test.txt',type:'text/plain',source:'import',created:1,data:'aGVsbG8='}]};
test('backup preview counts all projects, stored files and saved draft records without mutating payload',()=>{
 const original=structuredClone(backup);
 assert.deepEqual(summarizeBackup(backup),{projects:2,files:1,settings:3});
 assert.deepEqual(backup,original);
 assert.equal(validateBackup(backup),backup);
 assert.equal(Buffer.from(backup.assets[0].data,'base64').toString(),'hello');
});
test('backup preview supports legacy v3 workspace without a project manifest',()=>{
 assert.deepEqual(summarizeBackup({version:3,settings:{'ToolKits:notes':'[]'},assets:[]}),{projects:1,files:0,settings:1});
});
test('invalid backup cannot produce validated preview',()=>{
 for(const bad of [null,{...backup,version:2},{...backup,settings:{'foreign:key':'0'}},{...backup,assets:[backup.assets[0],backup.assets[0]]},{...backup,assets:[{...backup.assets[0],data:'???'}]},{...backup,assets:[{...backup.assets[0],data:'a=bc'}]},{...backup,settings:{'ToolKits:reset-in-progress':'1'}},{...backup,settings:{'ToolKits:notes':'bad JSON'}}]){
  assert.throws(()=>summarizeBackup(bad));
 }
});
test('restore requires validated preview and explicit confirmation, no concurrent operation',()=>{
 const info=summarizeBackup(backup);
 assert.equal(canRestoreBackup(info,true,false,false),true);
 assert.equal(canRestoreBackup(info,false,false,false),false);
 assert.equal(canRestoreBackup(null,true,false,false),false);
 assert.equal(canRestoreBackup(info,true,true,false),false);
 assert.equal(canRestoreBackup(info,true,false,true),false);
 assert.equal(BACKUP_MAX_BYTES,140*1048576);
});
