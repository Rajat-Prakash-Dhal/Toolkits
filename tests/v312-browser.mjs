import assert from 'node:assert/strict';
import fs from 'node:fs';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const page=await browser.newPage({acceptDownloads:true,viewport:{width:1366,height:768}});
const base=process.env.ToolKits_URL||'http://127.0.0.1:4173/';
const exportBtn=page.getByRole('button',{name:'Export workspace backup',exact:true}),restoreBtn=page.getByRole('button',{name:'Restore backup',exact:true}),picker=page.getByLabel('Backup file (JSON, up to 140 MB)'),ack=page.getByLabel('Replace current workspace settings and project files with this backup');
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(base+'#workspace');await page.getByRole('heading',{name:'Your workspace'}).waitFor();
 await page.getByRole('button',{name:'Create project'}).waitFor();
 await page.getByLabel('New project name').fill('Backup test project');await page.getByRole('button',{name:'Create project'}).click();
 await page.locator('main input[type=file]').first().setInputFiles({name:'saved.txt',mimeType:'text/plain',buffer:Buffer.from('backup file content')});
 await page.getByRole('button',{name:'Add files',exact:true}).click();await page.getByText('Files saved locally.',{exact:true}).waitFor();
 await page.goto(base+'#storage');await exportBtn.waitFor();assert.equal(await restoreBtn.isDisabled(),true);
 const dl=page.waitForEvent('download');await exportBtn.click();const downloaded=await dl;assert.equal(downloaded.suggestedFilename(),'ToolKits-workspace.json');const json=fs.readFileSync(await downloaded.path());const data=JSON.parse(json);
 assert.ok(data.assets.some(a=>a.name==='saved.txt'&&Buffer.from(a.data,'base64').toString()==='backup file content'));
 await picker.setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});await page.getByText(/Cannot restore this backup/).waitFor();assert.equal(await restoreBtn.isDisabled(),true);
 await picker.setInputFiles({name:'good.json',mimeType:'application/json',buffer:json});await page.getByText('Backup validated',{exact:true}).waitFor();assert.equal(await restoreBtn.isDisabled(),true);
 await ack.check();await page.getByRole('button',{name:'Clear selection',exact:true}).click();assert.equal(await restoreBtn.isDisabled(),true);assert.equal(await ack.isChecked(),false);
 await picker.setInputFiles({name:'good.json',mimeType:'application/json',buffer:json});await page.getByText('Backup validated',{exact:true}).waitFor();await ack.check();
 await page.evaluate(()=>localStorage.setItem('ToolKits:notes',JSON.stringify([{id:'temporary',title:'Temporary',body:'Remove'}])));
 await restoreBtn.click();await page.waitForFunction(()=>!localStorage.getItem('ToolKits:notes'));await page.getByRole('heading',{name:'Storage & data'}).waitFor();
 await page.getByRole('button',{name:'Project files',exact:true}).click();await page.getByText('saved.txt',{exact:true}).waitFor();
 await page.goto(base+'#workspace');await exportBtn.waitFor();await restoreBtn.waitFor();
 assert.deepEqual(errors,[]);console.log('PASS storage export, invalid backup rejection, confirmation clearing, restore and existing workspace entry point');
}finally{await browser.close()}
