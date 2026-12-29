import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const dt=['DT_OTLP_ENDPOINT','DT_PLATFORM_TOKEN'];
const gf=['GRAFANA_OTLP_ENDPOINT','GRAFANA_OTLP_AUTH'];
const modes={debug:[],prometheus:[],jaeger:[],datadog:['DD_SITE','DD_API_KEY'],dynatrace:dt,grafana:gf,split:[...dt,...gf],fanout:[...dt,...gf]};
const [mode,action='up']=process.argv.slice(2);
if(!Object.hasOwn(modes,mode)&&mode!=='down') throw Error('Escolha '+Object.keys(modes).join(', ')+' ou down');
const root=fileURLToPath(new URL('../', import.meta.url));
const keys=modes[mode]||[];
if(action!=='check') for(const key of keys){
  if(!process.env[key]) throw Error('Configure no Codespaces Secrets e reinicie o ambiente. Falta '+key);
  if(key.endsWith('_ENDPOINT')&&!process.env[key].startsWith('https://'))throw Error('Use HTTPS em '+key);
}
const services={
 coffee:{environment:{OTEL_EXPORTER_OTLP_ENDPOINT:'http://collector:4318',OTEL_EXPORTER_OTLP_PROTOCOL:'http/protobuf',OTEL_METRIC_EXPORT_INTERVAL:'5000'},depends_on:['collector']},
 collector:{image:'otel/opentelemetry-collector-contrib:0.128.0',environment:keys,
  command:['--config=/etc/otelcol-contrib/config.yaml'],
  volumes:['./otel/'+(mode==='down'?'debug':mode)+'.yaml:/etc/otelcol-contrib/config.yaml:ro']}
};
if(['prometheus','split','fanout'].includes(mode)) services.prometheus={image:'prom/prometheus:v3.4.1',ports:['127.0.0.1:9090:9090'],volumes:['./otel/scrape.yaml:/etc/prometheus/prometheus.yml:ro']};
if(mode==='jaeger')services.jaeger={image:'jaegertracing/all-in-one:1.68.0',ports:['127.0.0.1:16686:16686']};
const args=mode==='down'?['down','--remove-orphans']:action==='check'?['config','--quiet']:['up','-d','--build','--remove-orphans','--force-recreate'];
const result=spawnSync('docker',['compose','-p','sre-coffee-otel','-f','compose.yaml','-f','-',...args],{cwd:root,input:JSON.stringify({services}),stdio:['pipe','inherit','inherit']});
if(result.error)throw result.error;
process.exitCode=result.status??1;
