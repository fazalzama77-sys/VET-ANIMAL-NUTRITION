// Headless Chrome. Exercise both native full screen and the viewport fallback.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const base=process.argv[2]||'http://127.0.0.1:5794/VET-ANIMAL-NUTRITION/';
assert.match(base,/^http:\/\/(localhost|127\.0\.0\.1):\d+\//);
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try {
 for(const fallback of [false,true]){
   const p=await browser.newPage({hasTouch:true,serviceWorkers:'block',viewport:{width:390,height:844}});
   p.setDefaultTimeout(4500);
   const errors=[];
   p.on('pageerror',e=>errors.push(String(e)));
   await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
   if(fallback)await p.addInitScript(()=>Object.defineProperty(document,'fullscreenEnabled',{value:false}));
   await p.goto(base+'#/topic/u3-t08');
   const btn=a=>p.locator('[data-nr='+a+']');
   await btn('start').tap();
   await btn('expand').tap();
   if(!fallback)await p.waitForFunction(()=>document.fullscreenElement);
   const clock=()=>p.locator('.nr progress').evaluate(el=>el.value);
   await p.waitForTimeout(1250);
   assert.ok(await clock()>=1);
   await btn('play').tap();
   const reading=await clock();
   await btn('expand').tap();
   await p.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.nr-expanded'));
   assert.equal(await clock(),reading);
   await btn('more').tap();await btn('explore').tap();
   await btn('expand').tap();
   if(!fallback)await p.waitForFunction(()=>document.fullscreenElement);
   const box=p.locator('.nr-player');
   for(const [width,height] of [[390,844],[844,390],[1366,768],[320,650]]){
     await p.setViewportSize({width,height});
     await p.waitForTimeout(180);
     const size=await box.boundingBox();
     console.log(fallback?'viewport':'native',width,size);
     assert.ok(Math.abs(size.width-width)<2&&Math.abs(size.height-height)<2&&Math.abs(size.y)<2);
     assert.ok(await box.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
     if(process.argv[3]&&!fallback)await p.screenshot({path:path.join(process.argv[3],'expand'+width+'.png')});
   }
   await p.locator('.nr-adjust input').tap();
   assert.equal(await clock(),48);
   await btn('expand').tap();
   await p.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.nr-expanded'));
   assert.equal(await p.locator('.nr-adjust input').isChecked(),false);
   await btn('expand').tap();
   if(fallback)await p.keyboard.press('Escape');
   else {await p.waitForFunction(()=>document.fullscreenElement);await p.evaluate(()=>document.exitFullscreen());}
   await p.waitForFunction(()=>!document.querySelector('.nr-expanded'));
   await btn('expand').tap();await btn('more').tap();await btn('finish').tap();
   await p.waitForSelector('.nr-expanded .nr-plate');
   await btn('exit').tap();
   await p.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.nr-expanded'));
   await btn('start').tap();await btn('expand').tap();
   await p.evaluate(()=>location.hash='#/topic/u1-t04');
   await p.waitForSelector('[data-topic=u1-t04] [data-nr=start]');
   await p.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.nr-expanded'));
   assert.deepEqual(errors,[]);
   await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
