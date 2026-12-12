const browserType=require('playwright')[process.env.BROWSER_ENGINE||'chromium'];const fs=require('node:fs');const {spawn}=require('node:child_process');const assert=require('node:assert/strict');
(async()=>{const server=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','inherit']});await new Promise((r,j)=>{server.stdout.once('data',r);server.once('error',j);});let browser;try{
 browser=await browserType.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||process.env.CHROMIUM_EXECUTABLE});const {labs,challenges}=await import('../dist/kids-catalog.js');const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>localStorage.setItem('aptitudelab-count-sound','off'));let checked=0;
 for(const l of labs){await page.goto('http://127.0.0.1:4173/kids.html?lab='+l.id);await page.locator('#activity-primary').waitFor();
  if(l.id==='patterns')await page.locator('[data-action=CHOOSE][data-value="1"]').click();
  else if(l.id==='subitize')await page.locator('[data-action=CHOOSE][data-value="4"]').click();
  else for(let n=0;n<16&&!((await page.locator('#activity-primary').innerText()).includes('→'));n++)await page.locator('#activity-primary').click();
  await page.locator('#activity-primary').click();await page.locator('[data-kid-answer], [data-touch-star]').first().waitFor();
  for(const q of challenges[l.id]){
   while(await page.locator('[data-touch-star]:not(:disabled)').count())await page.locator('[data-touch-star]:not(:disabled)').first().click();
   if(checked===0){await page.locator(`[data-kid-answer="${(q.answer+1)%3}"]`).click();await page.locator('#check-kid-answer').click();assert.equal(await page.locator('.kid-feedback.retry').isVisible(),true);await page.locator('#kid-hint').click();}
   await page.locator(`[data-kid-answer="${q.answer}"]`).click();await page.locator('#check-kid-answer').click();assert.equal(await page.locator('.kid-feedback.good').isVisible(),true);await page.locator('#next-challenge').click();checked++;
  }
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('aptitudelab-kids-v1')));assert.equal(saved.results[l.id].tried,5);assert.equal(saved.results[l.id].correct,l.id==='count'?4:5);
 }
 assert.equal(checked,150);assert.deepEqual(errors,[]);await page.reload();const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('aptitudelab-kids-v1')));assert.equal(Object.keys(saved.results).length,30);
 fs.writeFileSync('artifacts/review/practice.json',JSON.stringify({checked,saved,errors},null,2));console.log(JSON.stringify({passedQuestions:checked,savedResults:Object.keys(saved.results).length,errors}));
 }finally{await browser?.close();server.kill();}})().catch(e=>{console.error(e);process.exitCode=1;});
