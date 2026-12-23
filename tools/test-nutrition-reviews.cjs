// Run with local Chrome and playwright-core against an isolated loopback server.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const origin=process.argv[2]||'http://127.0.0.1:5794/VET-ANIMAL-NUTRITION/';
assert.match(origin,/^http:\/\/(localhost|127\.0\.0\.1):\d+\//);
const out=process.argv[3];
if(out)fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const ctx=await browser.newContext({hasTouch:true,serviceWorkers:'block',viewport:{width:360,height:800}});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push(m.text())});
 page.setDefaultTimeout(6000);
 await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
 await page.addInitScript(()=>{
    localStorage.setItem('vanut-deep-guide-seen','1');
    // Drive only the review animation clock, leaving app navigation on real time.
    const raf=window.requestAnimationFrame, cancel=window.cancelAnimationFrame;
    let callback;
    window.requestAnimationFrame=f=>{
      if(f.name!=='tick'||!new Error().stack.includes('nutrition-review.js'))return raf.call(window,f);
      callback=f;return -7;
    };
    window.cancelAnimationFrame=id=>{if(id===-7)callback=null;else cancel.call(window,id);};
    window.advanceReview=t=>{const next=callback;callback=null;next?.(t);return !!callback;};
 });
 await page.goto(origin+'#/topic/u1-t14');
 const ids=await page.evaluate(()=>{
   const keys=Object.keys(syllabus.topicById);
   if(keys.length!==97||Object.keys(nutritionStories).length!==97)throw Error('Count mismatch');
   for(const id of keys){
     const story=nutritionStories[id];
     if(!story?.change?.mark||story.id!==id)throw Error(id);
   }
   if(new Set(keys.map(id=>nutritionStories[id].question)).size!==97)throw Error('Duplicate question');
   return keys;
 });
 const dims=[[320,680],[360,800],[390,844],[768,1024],[1366,768],[844,390]];
 for(const [n,id] of ids.entries()){
   const [width,height]=dims[n%dims.length];
   await page.setViewportSize({width,height});
   await page.evaluate(({id,n})=>{
     store.setTheme(n%2?'dark':'light');
     document.documentElement.dataset.theme=n%2?'dark':'light';
     location.hash='#/topic/'+id;
   },{id,n});
   await page.waitForSelector('[data-topic="'+id+'"] [data-nr=start]');
   const result=await page.evaluate(id=>{
     const root=document.querySelector('.nr');
     const get=a=>root.querySelector('[data-nr='+a+']'), click=a=>get(a).click();
     const check=(v,msg)=>{if(!v)throw Error(id+' '+msg);};
     const capture=()=>root.querySelector('.nr-art').innerHTML;
     const old=JSON.stringify([store.getRead(),store.getNotes(),store.getHighlights(),store.getBookmarks()]);
     check(root.querySelectorAll('[data-nr=start]').length===1,'launch count');
     check(!!root.querySelector('.study-visual')===id.startsWith('u'),'old activity');
     const frames=[];
     click('start');
     const start=performance.now();
     for(const t of [0,6,20,34,48,65,75,82,90]){
       const running=advanceReview(start+t*1000+.1);
       check(running===(t<90),'clock '+t);
       check(root.querySelector('progress').value>=t,'progress '+t);
       if(t===75)check(root.querySelector('.nr-copy').textContent.includes(nutritionStories[id].recall),'recall');
       if(t<90)frames.push(capture());
       check(root.scrollWidth<=root.clientWidth+2,'overflow at '+t);
     }
     check(new Set(frames).size>=4,'stage changes');
     check(root.querySelector('.nr-plate')&&capture().includes(nutritionStories[id].answer.replaceAll('&','&amp;')),'answer');
     const plate=capture();
     check(!advanceReview(start+130000)&&capture()===plate,'hold');
     click('play');click('play');check(get('play').textContent==='Play','pause');
     click('next');click('back');check(get('back').disabled,'back');
     click('more');click('explore');
     const input=root.querySelector('.nr-adjust input');
     const trial=[];
     for(const value of [Number(input.min),Number(input.max)]){
       if(input.type==='checkbox')input.checked=!!value;else input.value=value;
       input.dispatchEvent(new Event('input',{bubbles:true}));
       trial.push(capture());
       check(get('play').textContent==='Play','manual control');
     }
     check(trial[0]!==trial[1],'model inactive');
     check(!/NaN|="undefined"|Infinity/.test(plate+trial.join('')),'invalid value');
     click('more');click('finish');check(capture()===plate,'jump');
     click('more');click('replay');check(get('play').textContent==='Pause','replay');
     click('exit');check(document.activeElement===get('start'),'focus');
     check(old===JSON.stringify([store.getRead(),store.getNotes(),store.getHighlights(),store.getBookmarks()]),'user state');
     return frames;
   },id);
   if(out)fs.writeFileSync(path.join(out,id+'.json'),JSON.stringify(result));
   if(n%20===0)console.log(n+1,id,width);
 }
 assert.deepEqual(errors,[]);
 console.log('All 97 routes passed, simulated 90 seconds per route.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
