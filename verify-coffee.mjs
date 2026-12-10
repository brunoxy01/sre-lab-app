import assert from 'node:assert/strict';
import {server} from './coffee/server.mjs';
import {priceOrder} from './coffee/catalog.mjs';
const items=[{id:'cerrado',qty:2,grind:'Em grãos'}];
assert.equal(priceOrder(items).total,8180);
assert.equal(priceOrder(items,'pickup').total,6980);
assert.equal(priceOrder([{...items[0],qty:5}]).shipping,0);
assert.throws(()=>priceOrder([{...items[0],qty:-1}]));
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port;
try {
 assert.equal((await fetch(url+'/api/health')).status,200);
 assert.equal((await fetch(url+'/')).status,200);
 assert.match((await fetch(url+'/catalog.mjs')).headers.get('content-type'),/javascript/);
 for(const fault of [false,true]){
 const response=await fetch(url+'/api/checkout',{method:'POST',body:JSON.stringify({items,delivery:'standard',payment:'pix',fault,total:1})});
 assert.equal(response.status,fault?503:201);
 const data=await response.json();assert.equal(data.total,8180);assert.match(data.trace_id,/^[a-f0-9]{32}$/);
 }
 assert.equal((await fetch(url+'/api/checkout',{method:'POST',body:'{"items":[]}'})).status,400);
 assert.match(await (await fetch(url+'/metrics')).text(),/coffee_checkout_errors_total 1/);
 assert.equal((await fetch(url+'/server.mjs')).status,404);
 console.log('PASS: total calculado no servidor, frete, limite de quantidade, sucesso, falha, saúde, métricas e arquivos privados.');
}finally{server.close();server.closeAllConnections();}
