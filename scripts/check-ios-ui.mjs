import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';import{readFile}from'node:fs/promises';import{extname}from'node:path';
// Run after npm run build. Fixtures only modify routed responses, never www or saves on a user page.
const engine=process.argv[2]??'both';
if(!['both','webkit','chrome'].includes(engine))throw Error('Choose webkit, chrome or both.');
for(const [name,type] of [['webkit',webkit],['chrome',chromium]].filter(([name])=>engine==='both'||engine===name)){
 const browser=await type.launch(name==='chrome'&&process.platform==='win32'?{executablePath:process.env.CHROME_EXECUTABLE??'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']}:{});
 try{const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:2});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('http://test/**',async r=>{const path=decodeURIComponent(new URL(r.request().url()).pathname);try{let body=await readFile('www'+path);if(path==='/app.js')body=Buffer.from(body.toString().replace('function renderScore(snapshot) {',`window.__testResult=(total)=>renderScore({state:'ended',reason:'cleared',total,targetCount:8,fallenCount:8,bestCombo:8,comboCount:8,comboBonus:240,targets:[]}); function renderScore(snapshot) {`));if(/^\/level-[23]\.js$/.test(path))body=Buffer.from(body.toString().replace('function finish(snapshot) {',`window.__testRoomResult=()=>finish({...scorer.snapshot(),reason:'cleared',total:9999}); function finish(snapshot) {`));await r.fulfill({body,contentType:({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json'})[extname(path)]??'application/octet-stream'});}catch{await r.fulfill({status:404})}});
 await p.goto('http://test/play.html');await p.locator('#start:not([disabled])').waitFor({timeout:60000});
 await p.locator('#home-achievements').click();const book=p.locator('#achievement-book[open]');await book.waitFor();
 const box=await book.boundingBox();assert.ok(box.height>350&&box.width>300,JSON.stringify(box));
 const badge=book.locator('.achievement-page').first().locator('img.achievement-badge');await badge.evaluate(e=>e.decode());assert.ok((await badge.boundingBox()).height>100);
 await book.locator('#achievement-next').click();assert.equal(await book.locator('#achievement-page-number').textContent(),'2 / 7');
 await p.waitForTimeout(260);
 assert.equal(await book.locator('.achievement-page').nth(1).getAttribute('aria-hidden'),'false');
 await p.screenshot({path:`artifacts/ios-achievements-${name}.png`});
 await p.setViewportSize({width:844,height:390});const landscape=await book.boundingBox();assert.ok(landscape.height>200&&landscape.height<390);
 await p.setViewportSize({width:390,height:844});await book.getByRole('button',{name:'Back',exact:true}).click();
 for(const reduced of ['no-preference','reduce']){
  await p.emulateMedia({reducedMotion:reduced});await p.evaluate(()=>window.__testResult(400));
  await p.waitForFunction(()=>document.querySelectorAll('#result-confetti span').length===24);
  await p.waitForTimeout(230);
  const state=await p.locator('#result-confetti span').first().evaluate(e=>({width:e.getBoundingClientRect().width,opacity:Number(getComputedStyle(e).opacity),animation:getComputedStyle(e).animationName,spread:e.style.getPropertyValue('--spread')}));
  assert.ok(state.width>1&&state.opacity>0,JSON.stringify(state));assert.match(state.spread,/px$/);
  assert.equal(state.animation,reduced==='reduce'?'result-confetti-fade':'result-confetti-pop');
  await p.screenshot({path:`artifacts/ios-confetti-${name}-${reduced}.png`});
  await p.locator('#result').evaluate(e=>e.close());
 }
 await p.evaluate(()=>window.__testResult(20));await p.waitForTimeout(100);assert.equal(await p.locator('#result-confetti span').count(),0);
 for(const level of [2,3]){
  await p.goto(`http://test/level-${level}.html`);await p.waitForFunction(()=>document.body.dataset.gameState==='playing',{},{timeout:60000});
  await p.emulateMedia({reducedMotion:'no-preference'});await p.evaluate(()=>window.__testRoomResult());
  await p.waitForFunction(()=>document.querySelectorAll('#result-confetti span').length===24);await p.waitForTimeout(200);
  assert.ok(await p.locator('#result-confetti span').first().evaluate(e=>Number(getComputedStyle(e).opacity))>0);
  await p.locator('#result').evaluate(e=>e.close());
  await p.locator('#pause-restart').evaluate(e=>e.click());
  assert.equal(await p.locator('#result-confetti span').count(),0);
 }
 assert.deepEqual(errors,[]);console.log(`PASS ${name}: real game loads, achievement modal/badges/pages render in portrait and landscape, three-star confetti visible in both motion preferences, low ratings have no confetti`);
 }finally{await browser.close();}
}
