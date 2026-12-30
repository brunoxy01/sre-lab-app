// Run with the local site up, Chrome installed and playwright-core available.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const errors=[];
let count=0;
const b=await chromium.launch({channel:'chrome',headless:true});
try{
 const page=await b.newPage({reducedMotion:'no-preference'});
 page.on('pageerror',e=>errors.push(e.message));
 for(let k of ['linux','docker','git','otel']){
 await page.goto('http://localhost:3000/laboratorio.html?modulo='+k);
 const report=await page.evaluate(()=>{
 let total=0,bad=[],overflow=[],generic=[];
 const length=document.querySelectorAll("#step-list button").length;
 for(let i=0;i<length;i++){
 document.querySelectorAll('#step-list button')[i].click();
 if(Number(document.querySelector('#step-list [aria-current]').dataset.step)!==i)throw Error('wrong step '+i);
 const root=document.querySelector('.lesson-motion');
 const panel=root.querySelector('.motion-scene');
 if(panel.querySelector('.concept-node:not(.destinations)')&&!panel.querySelector('.destinations'))generic.push(i+1);
 root.querySelector('[data-motion=play]').click();
 for(let phase=0;phase<3;phase++){
 if(phase) {
 root.querySelectorAll('.story-tabs button')[phase].click();

 }
 if(Number(root.dataset.phase)!==phase)throw Error('wrong frame');
 const svg=panel.querySelector('svg');
 const list=panel.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().duration>300);
 if(!list.length)bad.push([i+1,phase+1]);
 for(const a of list) a.currentTime=100;
 const before=list.map(a=>{const s=getComputedStyle(a.effect.target);return [s.opacity,s.transform,s.strokeDashoffset,s.filter].join(' ')});
 for(const a of list)a.currentTime=1500;
 if(list.length&&!list.some((a,j)=>{const s=getComputedStyle(a.effect.target);return [s.opacity,s.transform,s.strokeDashoffset,s.filter].join(' ')!==before[j]}))bad.push([i+1,phase+1,'unchanged']);
 const rect=svg.getBoundingClientRect();
 for(const t of svg.querySelectorAll('text')){
 const r=t.getBoundingClientRect();
 if(r.right>rect.right+3||r.left<rect.left-3)overflow.push([i+1,t.textContent]);
 }
 total++;
 }
 }
 return {total,bad,generic,overflow:overflow.slice(0,5)}
 });
 console.log(k,report);
 count+=report.total;
 assert.deepEqual(report.bad,[]);
 assert.deepEqual(report.generic,[]);
 assert.deepEqual(report.overflow,[]);
 }
 assert.equal(count,303);
 assert.deepEqual(errors,[]);
}finally{await b.close()}