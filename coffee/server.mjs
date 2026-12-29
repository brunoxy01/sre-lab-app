const telemetry = process.env.OTEL_EXPORTER_OTLP_ENDPOINT ? await import('./telemetry.mjs') : null;
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
import {products,priceOrder} from './catalog.mjs';
const root=new URL('./',import.meta.url),allowed=new Set(['index.html','checkout.html','coffee.css','coffee.js','catalog.mjs','favicon.svg']);let requests=0,failures=0;
export const server=http.createServer(async(req,res)=>{
 const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
 try{const pathname=new URL(req.url,'http://localhost').pathname;
 if(req.method==='GET'&&pathname==='/api/health')return json(200,{service:'bean-and-byte',status:'ok'});
 if(req.method==='GET'&&pathname==='/api/products')return json(200,products);
 if(req.method==='GET'&&pathname==='/metrics'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end(`# HELP coffee_checkout_requests_total Checkout attempts\n# TYPE coffee_checkout_requests_total counter\ncoffee_checkout_requests_total ${requests}\n# HELP coffee_checkout_errors_total Checkout failures\n# TYPE coffee_checkout_errors_total counter\ncoffee_checkout_errors_total ${failures}\n`);}
 if(req.method==='POST'&&pathname==='/api/checkout'){let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>16384)return json(413,{error:'Payload too large'});}let input;try{input=JSON.parse(body);if(!input||typeof input!=='object'||!['pix','card'].includes(input.payment)||typeof input.fault!=='boolean')throw new Error('Invalid input');var totals=priceOrder(input.items,input.delivery);}catch{return json(400,{error:'Pedido inválido. Confira itens, entrega e pagamento.'});}const finish=telemetry?.begin();requests++;const failed=input.fault;if(failed)failures++;await new Promise(resolve=>setTimeout(resolve,failed?1000:120));const event={trace_id:randomUUID().replaceAll('-',''),order_id:randomUUID().slice(0,8),status:failed?503:201,severity:failed?'ERROR':'INFO',service:'coffee-checkout',message:failed?'payment provider timeout':'payment approved',...totals,synthetic:false};finish?.(event);console.log(JSON.stringify({timestamp:new Date().toISOString(),...event}));return json(event.status,event);}
 if(req.method!=='GET')return json(405,{error:'Method not allowed'});
 const name=pathname==='/'?'index.html':pathname.slice(1);if(!allowed.has(name))return json(404,{error:'Not found'});const data=await readFile(new URL(name,root));res.writeHead(200,{'Content-Type':name.endsWith('svg')?'image/svg+xml':name.endsWith('html')?'text/html; charset=utf-8':name.endsWith('css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(data);
 }catch{json(500,{error:'Internal server error'});}
});
if(process.argv[1]===fileURLToPath(import.meta.url))server.listen(Number(process.env.PORT)||8080,process.env.HOST||'127.0.0.1',()=>console.log('Bean & Byte disponível na porta '+(process.env.PORT||8080)));
