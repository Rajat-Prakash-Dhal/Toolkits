import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1366,height:768}});
const base=process.env.ToolKits_URL||'http://127.0.0.1:4173/';
page.on('dialog',d=>d.accept());
const visible=()=>page.locator('.tool-tab-content:not([hidden])');
const button=name=>visible().getByRole('button',{name,exact:true});
const route=async id=>{await page.goto(base+'#'+id);await visible().waitFor()};
try{
 await page.goto(base);await page.evaluate(()=>{localStorage.setItem('ToolKits:extra:invoice',JSON.stringify({'Invoice number':'LEGACY-001'}));localStorage.setItem('ToolKits:doc-style:invoice',JSON.stringify({template:'minimal',font:'Georgia',margin:'20',size:'12',currency:'USD'}))});
 await route('invoice');const number=visible().getByLabel('Invoice number');await number.waitFor();assert.equal(await number.inputValue(),'LEGACY-001');
 const picker=visible().getByLabel('Saved documents');const first=await picker.inputValue();
 await button('New document').click();assert.equal(await number.inputValue(),'');await number.fill('NEW-002');await picker.selectOption(first);assert.equal(await number.inputValue(),'LEGACY-001');
 await page.reload();await number.waitFor();assert.equal(await number.inputValue(),'LEGACY-001');await button('Clear document').click();assert.equal(await number.inputValue(),'');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('ToolKits:doc-style:invoice')).font),'Georgia');
 const second=await picker.locator('option').nth(1).getAttribute('value');await picker.selectOption(second);assert.equal(await number.inputValue(),'NEW-002');
 await route('json');await visible().getByLabel('Input',{exact:true}).fill('{"a":1}');await button('Run tool').click();await visible().locator('.output').getByText(/"a": 1/).waitFor();await button('Reset tool').click();assert.equal(await visible().getByLabel('Input',{exact:true}).inputValue(),'');await route('invoice');assert.equal(await number.inputValue(),'NEW-002');
 await route('resume');await visible().getByLabel('Full name').fill('Test person');await button('New resume').click();assert.equal(await visible().getByLabel('Full name').inputValue(),'');
 await route('flowchart');await button('New diagram').click();assert.equal(await visible().locator('.diagram-node').count(),0);await button('Add node').click();assert.equal(await visible().locator('.diagram-node').count(),1);await button('Clear canvas').click();assert.equal(await visible().locator('.diagram-node').count(),0);await button('Undo').click();assert.equal(await visible().locator('.diagram-node').count(),1);
 console.log('PASS draft migration, clear/new/switch, reload, formatting, reset isolation, resume and diagram controls');
}finally{await browser.close()}
