import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const context=await browser.newContext(),page=await context.newPage();
const base=process.env.ToolKits_URL||'http://127.0.0.1:4173/';
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(base);const github=page.getByRole('link',{name:/ToolKits on GitHub/});await github.waitFor();
 assert.equal(await github.getAttribute('href'),'https://github.com/Rajat-Prakash-Dhal/Toolkits');
 await page.getByRole('button',{name:'Toggle theme'}).waitFor();
 const card=page.locator('.card-open').filter({hasText:'JSON formatter'});await card.waitFor();const href=await card.getAttribute('href');assert.match(href,/tools\/json\.html/);
 await card.click();await page.getByRole('heading',{name:'JSON formatter',exact:true}).waitFor();assert.match(page.url(),/#json$/);
 await page.goto(new URL(href,base).href);await page.getByRole('heading',{name:'JSON formatter',exact:true}).waitFor();
 await page.locator('.tool-tab-content:not([hidden]) textarea').first().fill('{"x":1}');
 const canonical=page.locator('link[rel=canonical]');assert.match(await canonical.getAttribute('href'),/tools\/json\.html$/);
 assert.equal(await page.evaluate(()=>new URL('./sw.js',document.baseURI).href),new URL('sw.js',base).href);
 assert.deepEqual(errors,[]);console.log('PASS GitHub link, hash routing, direct tool URL and canonical');
}finally{await browser.close()}
