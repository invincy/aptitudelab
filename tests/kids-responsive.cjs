const {settle}=require('./kids-browser-utils.cjs');
/* Uses the host's existing Playwright installation; no project runtime dependency. */
const browserType=require('playwright')[process.env.BROWSER_ENGINE||'chromium'];const fs=require('node:fs');const assert=require('node:assert/strict');const {spawn}=require('node:child_process');
(async()=>{const server=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','inherit']});await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject);});let browser;try{browser=await browserType.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});const reports=[];fs.mkdirSync('artifacts/review',{recursive:true});
 for(const [name,width,height] of [['tiny-phone',320,568],['short-phone',360,640],['small-phone',360,740],['phone',390,844],['tablet',768,1024],['tablet-landscape',1024,768],['laptop',1366,768],['desktop',1366,900]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{localStorage.setItem('aptitudelab-count-sound','off');});
  for(const locale of ['en','hi','gu'])for(const id of ['home','count','add','subtract','multiply']){
   await page.goto('http://127.0.0.1:4173/kids.html'+(id==='home'?'':'?lab='+id));await page.locator(id==='home'?'.kid-lab-card':'#activity-primary').first().waitFor();
   while(await page.locator('html').getAttribute('lang')!==locale)await page.locator('#kid-language').click();await settle(page);await page.screenshot({path:`artifacts/review/${name}-${locale}-${id}.png`,fullPage:true});
   const geometry=await page.evaluate(()=>({window:{w:innerWidth,h:innerHeight},document:{w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight},main:{h:document.querySelector('main').clientHeight,scroll:document.querySelector('main').scrollHeight},footer:(document.querySelector('.lesson-controls')||document.querySelector('.home-bottom')).getBoundingClientRect().toJSON(),toys:[...document.querySelectorAll('#activity-stage button')].map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))}));
   assert.ok(geometry.document.w<=width+1&&geometry.document.h<=height+2,`${name}/${locale}/${id}: document overflow`);assert.ok(geometry.main.scroll<=geometry.main.h+2,`${name}/${locale}/${id}: main scroll`);assert.ok(geometry.footer.bottom<=height+1,`${name}/${locale}/${id}: footer clipped`);
   if(id!=='home'){for(let i=0;i<8;i++){if((await page.locator('#activity-primary').innerText()).includes('→'))break;await page.locator('#activity-primary').click();}await settle(page);await page.screenshot({path:`artifacts/review/${name}-${locale}-${id}-complete.png`,fullPage:true});
    const result=await page.locator('#activity-equation').innerText();await page.locator('#replay').click();await page.locator('#kid-language').click();await page.locator('#replay').click();await page.locator('.back-control').click();reports.push({name,locale,id,geometry,result});
   }else reports.push({name,locale,id,geometry});
  }assert.deepEqual(errors,[]);reports.push({name,errors});await page.close();
 }fs.writeFileSync('artifacts/review/geometry.json',JSON.stringify(reports,null,2));console.log(JSON.stringify({views:reports.filter(r=>r.geometry).length,viewports:8,languages:3,overflow:reports.filter(r=>r.geometry&&(r.geometry.document.w>r.geometry.window.w+1||r.geometry.document.h>r.geometry.window.h+2)).length,errors:reports.flatMap(r=>r.errors??[])}));
 }finally{await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
