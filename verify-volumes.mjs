// Run with localhost:3000, Chrome and playwright-core. No Docker resources required.
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright-core');
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await b.newPage({reducedMotion:'reduce'});
const errors=[]; p.on('pageerror',e=>errors.push(e.message));
p.setDefaultTimeout(4500);
for(let width of [1280,390]){
 await p.setViewportSize({width,height:920});
 await p.goto('http://localhost:3000/laboratorio.html?modulo=docker');
 await p.locator('#step-list button').nth(5).evaluate(b=>b.click());
 const cmds=(await p.locator('#command').textContent()).split('\n');
 assert.equal(cmds.length,4);
 for(let n=0;n<3;n++){
  await p.locator('.story-tabs button').nth(n).evaluate(b=>b.click());
  assert.equal(await p.locator('.story-command').textContent(),n===0?cmds.slice(0,2).join('\n'):cmds[n+1]);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const scene=await p.locator('.motion-scene').textContent();
  assert.match(scene,[/coffee-data/,/Container A/,/Container B/][n]);
 }
 await p.locator('#terminal-input').fill(cmds.join('\n'));
 await p.locator('#terminal-input').press('Enter');
 assert.match(await p.locator('#output').textContent(),/Saída do container B: pedido-42/);
 assert(await p.locator('#validate').isEnabled());
 console.log('OK',width);
}
assert.deepEqual(errors,[]);
}finally{await b.close()}