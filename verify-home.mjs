// Run with the local site up, Chrome installed and playwright-core available.
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright-core');
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome',headless:true});
try{
 const p=await b.newPage();p.setDefaultTimeout(4500);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 await p.clock.install();
 for(let width of [1280,768,390]){
 await p.setViewportSize({width,height:940});
 await p.goto('http://localhost:3000/?demo=git');
 await p.locator('.gh-art').scrollIntoViewIfNeeded();
 await p.waitForTimeout(850);
 for(let [k,n,selector]of [['git',7,'.gh-state'],['docker',6,'#feedback-docker'],['linux',4,'#feedback-linux'],['otel',5,'#lab-feedback']]){
 await p.locator('#choose-'+k).evaluate(b=>b.click());
 const panel=p.locator('#demo-'+k);
 const control=panel.locator('[data-run-demo],#payment');
 await panel.locator('.course-stage,.lab-results').scrollIntoViewIfNeeded();
 await p.waitForTimeout(200);
 const status=panel.locator(selector);
 const start=await status.textContent();
 assert.equal(await panel.locator('button:visible').filter({hasText:/reiniciar|repetir/i}).count(),0);
 await control.evaluate(b=>b.click());await p.clock.fastForward(5000);
 assert.equal(await status.textContent(),start);
 await control.evaluate(b=>b.click());
 const values=[];
 for(let j=0;j<n;j++){
 await p.clock.fastForward(4700);
 values.push(await status.textContent());
 }
 console.log(width,k,new Set(values).size,values.at(-1)===start);
 assert.equal(new Set(values).size,n);assert.equal(values.at(-1),start);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 }
 assert.deepEqual(errors,[]);
}finally{await b.close()}