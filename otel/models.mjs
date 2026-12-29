import vm from 'node:vm';
import {readFileSync,writeFileSync} from 'node:fs';
import * as jsyaml from 'js-yaml';
const window={};
vm.runInNewContext(readFileSync('collector-model.js','utf8'),{window,jsyaml:{...jsyaml,dump:o=>jsyaml.dump(structuredClone(o))}});
for(const mode of ['debug','datadog','grafana','dynatrace','prometheus','jaeger','split','fanout']){
  const config=jsyaml.load(window.collectorTemplate(mode));
  if(mode==='prometheus')for(const signal of ['logs','traces']) config.service.pipelines[signal]={receivers:['otlp'],processors:['batch'],exporters:['debug']};
  if(mode==='debug') config.exporters.debug.verbosity='detailed';
  const yaml=jsyaml.dump(config);
  const result=window.validateCollector(yaml);
  if(!result.ok) throw Error(result.message);
  writeFileSync('otel/'+mode+'.yaml',yaml);
}
