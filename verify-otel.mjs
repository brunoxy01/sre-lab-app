import assert from 'node:assert/strict';
import http from 'node:http';
const signals = new Set();
const receiver = http.createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (Buffer.concat(chunks).includes('coffee-checkout')) signals.add(req.url);
  res.writeHead(200, {'Content-Type':'application/x-protobuf'}).end();
});
await new Promise(resolve => receiver.listen(0,'127.0.0.1',resolve));
Object.assign(process.env, {
  OTEL_EXPORTER_OTLP_ENDPOINT:'http://127.0.0.1:'+receiver.address().port,
  OTEL_EXPORTER_OTLP_PROTOCOL:'http/protobuf',
  OTEL_METRIC_EXPORT_INTERVAL:'1000'
});
try {
  await import('./verify-coffee.mjs');
  await (await import('./coffee/telemetry.mjs')).shutdown();
  assert.deepEqual([...signals].sort(), ['/v1/logs','/v1/metrics','/v1/traces']);
  console.log('OTLP OK', [...signals]);
} finally {receiver.close();}
