const {settle}=require('./kids-browser-utils.cjs');
const browserType=require('playwright')[process.env.BROWSER_ENGINE||'chromium'];const fs=require('node:fs');const {spawn}=require('node:child_process');const assert=require('node:assert/strict');
(async()=>{const server=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','inherit']});await new Promise((r,j)=>{server.stdout.once('data',r);server.once('error',j);});let browser;try{
 browser=await browserType.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||process.env.CHROMIUM_EXECUTABLE});const catalog=await import('../dist/kids-catalog.js'),labs=catalog.labs.filter(l=>!process.env.KIDS_ACTIVITIES||process.env.KIDS_ACTIVITIES.split(',').includes(l.id));const reports=[];fs.mkdirSync('artifacts/review',{recursive:true});
 const errors=[];for(const [width,height] of JSON.parse(process.env.KIDS_VIEWPORTS||'[[390,844]]')){const page=await browser.newPage({viewport:{width,height}});page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>localStorage.setItem('aptitudelab-count-sound','off'));
 for(const locale of ['en','hi','gu'])for(const l of labs){
  await page.goto('http://127.0.0.1:4173/kids.html?lab='+l.id);await page.locator('#activity-primary').waitFor();
  for(let j=0;j<3&&await page.locator('html').getAttribute('lang')!==locale;j++)await page.locator('#kid-language').click();
  const metrics=await page.evaluate(()=>({scroll:document.querySelector('main').scrollHeight-document.querySelector('main').clientHeight,horizontal:document.documentElement.scrollWidth-innerWidth,primary:document.querySelector('#activity-primary').getBoundingClientRect().toJSON(),lang:document.documentElement.lang}));assert.ok(metrics.horizontal<=1,l.id+' horizontal overflow');assert.ok(metrics.scroll<=2,`${l.id}/${locale}/${width}x${height}: initial view needs scrolling`);
  if(l.id==='subitize'){await page.locator('#activity-primary').click();await page.locator('[data-action=CHOOSE][data-value="4"]').click();}
  else if(l.id==='patterns')await page.locator('[data-action=CHOOSE][data-value="1"]').click();
  else for(let i=0;i<16;i++){if((await page.locator('#activity-primary').innerText()).includes('→'))break;await page.locator('#activity-primary').click();}
  const after=await page.evaluate(()=>({scroll:document.querySelector('main').scrollHeight-document.querySelector('main').clientHeight,horizontal:document.documentElement.scrollWidth-innerWidth}));assert.ok(after.horizontal<=1&&after.scroll<=2,`${l.id}/${locale}/${width}x${height}: completed view overflows`);
  const finished=await page.locator('#activity-primary').innerText();assert.ok(finished.includes('→'),`${l.id} / ${locale} never completed: ${finished}`);
  await settle(page);
  if(locale==='gu'||['lines','soroban','fractions','regroup','mental'].includes(l.id))await page.screenshot({path:`artifacts/review/${width}x${height}-${locale}-${l.id}-finished.png`,fullPage:true});
  if(l.id==='count'){await page.locator('#replay').click();const same=page.locator('[data-action=TOUCH][data-index="0"]');for(let i=0;i<12;i++)await same.dispatchEvent('click');assert.equal(await page.locator('#activity-equation').innerText(),'1');}
  await page.locator('#replay').click();await page.locator('#show-idea').click();await page.keyboard.press('Escape');assert.equal(await page.locator('#explanation').isVisible(),false);await page.locator('.back-control').click();assert.equal(await page.locator('.kid-lab-card').count(),4);reports.push({viewport:[width,height],locale,id:l.id,metrics,finished});
 }await page.close();}
 assert.deepEqual(errors,[]);fs.writeFileSync('artifacts/review/'+(process.env.KIDS_REPORT||'all-activities')+'.json',JSON.stringify(reports,null,2));console.log(JSON.stringify({passed:reports.length,errors,scrolling:reports.filter(r=>r.metrics.scroll>2).map(r=>({viewport:r.viewport,locale:r.locale,id:r.id,scroll:r.metrics.scroll}))},null,2));
 }finally{await browser?.close();server.kill();}})().catch(e=>{console.error(e);process.exitCode=1;});
