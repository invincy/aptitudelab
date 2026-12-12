/* Uses the host's existing Playwright installation; no project runtime dependency. */
const {chromium}=require('playwright');const fs=require('node:fs');const {spawn}=require('node:child_process');
(async()=>{const server=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','inherit']});await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject);});const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});const reports=[];fs.mkdirSync('artifacts/review',{recursive:true});
 for(const [name,width,height] of [['tiny-phone',320,568],['short-phone',360,640],['small-phone',360,740],['phone',390,844],['tablet',768,1024],['desktop',1366,900]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{localStorage.setItem('aptitudelab-count-sound','off');});
  for(const id of ['home','count','add','subtract','multiply']){
   await page.goto('http://127.0.0.1:4173/kids.html'+(id==='home'?'':'?lab='+id));await page.locator(id==='home'?'.kid-lab-card':'#activity-primary').first().waitFor();
   await page.screenshot({path:`artifacts/review/${name}-${id}.png`,fullPage:true});
   const geometry=await page.evaluate(()=>({window:{w:innerWidth,h:innerHeight},document:{w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight},main:{h:document.querySelector('main').clientHeight,scroll:document.querySelector('main').scrollHeight},footer:(document.querySelector('.lesson-controls')||document.querySelector('.home-bottom')).getBoundingClientRect().toJSON(),toys:[...document.querySelectorAll('#activity-stage button')].map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))}));
   if(id!=='home'){for(let i=0;i<8;i++){if((await page.locator('#activity-primary').innerText()).includes('→'))break;await page.locator('#activity-primary').click();}await page.screenshot({path:`artifacts/review/${name}-${id}-complete.png`,fullPage:true});
    const result=await page.locator('#activity-equation').innerText();await page.locator('#replay').click();await page.locator('#kid-language').click();await page.locator('#replay').click();await page.locator('.back-control').click();reports.push({name,id,geometry,result});
   }else reports.push({name,id,geometry});
  }reports.push({name,errors});await page.close();
 }fs.writeFileSync('artifacts/review/geometry.json',JSON.stringify(reports,null,2));await browser.close();server.kill();console.log(JSON.stringify(reports.map(r=>r.geometry?{name:r.name,id:r.id,overflow:r.geometry.document.w>r.geometry.window.w||r.geometry.document.h>r.geometry.window.h+2,mainScroll:r.geometry.main.scroll>r.geometry.main.h+2,footerBottom:r.geometry.footer.bottom,result:r.result}:r),null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
