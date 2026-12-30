(() => {
 const {accent,ink,muted,good,bad,blue,t,box,dot,path,anim,flow,win,list,terminal,chart,scenes}=window.lessonStage;
 function pipeline(targets,p,pull=false){
   const names=['TRACES','MÉTRICAS','LOGS'];
   const colors=[blue,good,accent];
   const rack=box(185,19,180,229,'#101b21','#45555b',18)+t(275,52,'Collector',ink,21,'middle');
   return rack+t(506,42,pull?'Destinos':'Destinos',muted,16,'middle')+targets.map((dest,i)=>{
     const y=87+i*62,c=colors[i];
     const route=pull&&i===1?':8889':i===1?'metrics':i===2?'logs':'traces';
     return t(14,y+6,names[i],c,16)+flow('M110 '+y+'H195',c)+
       anim('pop',box(200,y-19,149,39,'#213137',c)+t(274,y+6,route,ink,17,'middle'),i*.32)+
       (pull&&i===1?
        flow('M426 '+(y-10)+'H350',blue)+path('M360 133l-9 6 9 6',blue)+
        flow('M350 '+(y+10)+'H426',c)+path('M416 153l9 6-9 6',c):
        flow('M350 '+y+'H426',c))+
       box(427,y-19,163,39,i===p?'#28383d':'#0b1418',i===p?c:'#364a50')+
       anim('rise',t(509,y+6,dest,c,Math.min(18,250/dest.length),'middle'),1+i*.25);
   }).join('');
 }
 function trend(name,units,values,p){
   const points=values.map((v,i)=>[55+i*43,215-v*1.27]);
   const idx=[2,6,11][p], [x,y]=points[idx];
   return win(16,12,568,245,name)+[0,50,100].map(n=>path('M55 '+(215-n*1.27)+'H553','#27383d',1)).join('')+
     anim('grow',path('M'+points.map(v=>v.join(' ')).join(' L'),blue,4))+
     path('M'+x+' '+y+'V217',muted,1)+anim('breathe',dot(x,y,9,accent))+
     t(54,242,'Antes',muted)+t(298,242,'Carga',muted,18,'middle')+t(554,242,'Depois',muted,18,'end')+
     t(Math.min(486,x+5),y-14,values[idx]+units);
 }
 function code(name,lines,focus){
   return win(18,10,564,248,name)+lines.map((line,i)=>{
     const x=65+line.match(/^ */)[0].length*13,y=80+32*i;
     return (i===focus?anim('grow',box(x-7,y-21,558-x,28,'#423627')):'')+
        t(34,y,i+1,muted,15)+anim('rise',t(x,y,line.trim(),i===focus?accent:ink,17),i*.18);
   }).join('');
 }
 function pullScene(p,live){
   return t(300,36,live?'Pedidos · série temporal':'Scrape · ciclo de coleta',ink,22,'middle')+
     box(15,67,151,131,'#15242a',blue)+t(90,123,'Collector',blue,18,'middle')+t(90,157,':8889',ink,21,'middle')+
     box(434,67,151,131,'#15242a',good)+t(510,123,'Prometheus',good,18,'middle')+t(510,157,':9090',ink,21,'middle')+
     flow('M433 106H166',blue)+path('M181 97l-14 9 14 9',blue,3)+t(300,89,'GET /metrics',blue,18,'middle')+
     flow('M166 157H433',good)+path('M418 148l14 9-14 9',good,3)+t(300,189,'amostras',good,18,'middle')+
     anim('rise',t(300,239,[live?'O contador agora marca 9.':'Collector expõe as séries.','Prometheus inicia a consulta.',live?'Duas leituras, 8 → 9.':'Prometheus armazena as amostras.'][p],ink,18,'middle'));
 }
 function queue(p,collector){
   return t(35,53,collector?'limite RAM':'SDK',blue,18)+t(296,53,'batch',accent,20,'middle')+t(554,53,collector?'exporter':'OTLP',good,18,'end')+
     box(176,74,242,128,'#131f23','#657276',14)+
     [0,1,2,3,4,5].map(i=>anim('pop',box(193+i%3*71,90+Math.floor(i/3)*52,64,40,['#315e70','#554931','#345343'][i%3])+t(225+i%3*71,116+Math.floor(i/3)*52,'#0'+(i+1),ink,16,'middle'),i*.35)).join('')+
     flow('M38 136H175',blue)+flow('M420 136H565',good)+
     t(300,242,[collector?'Sob pressão, a entrada pode ser recusada.':'Recurso · service.name = checkout','Agrupar por tempo ou tamanho','Enviar um lote ao destino'][p],ink,19,'middle');
 }
 scenes.otel=(i,p,story)=>{
   const routes={
     24:['Jaeger','Prometheus','Loki'],25:['Dynatrace','Dynatrace','Dynatrace'],
     26:['Tempo','Mimir','Loki'],27:['debug','Prometheus','debug'],
     28:['Dynatrace','Prometheus','Grafana'],29:['DT + Grafana','Prometheus','DT + Grafana'],
     32:['debug','debug','debug'],33:['debug','Prometheus','debug'],
     35:['Datadog','Datadog','Datadog'],37:['Tempo','Mimir','Loki'],
     38:['Dynatrace','Prometheus','Grafana'],39:['DT + Grafana','Prometheus','DT + Grafana']
   };
   if(i===2||i===19){
     const python=i===19;
     return win(18,12,564,246,python?'Python · instrumentação automática':'Node.js · instrumentação automática')+
       anim('rise',t(47,94,python?'opentelemetry-instrument':'node --require …/register',p===0?accent:ink,21))+
       flow('M57 108V147',blue)+t(85,138,python?'service.name = checkout':'Carregar app.js com o SDK ativo',p===1?accent:muted,18)+
       anim('grow',box(48,161,484,33,'#1c4352',blue),.45)+
       t(64,184,'HTTP · POST /checkout',ink,18)+
       t(47,235,python?'Confira o span HTTP no destino.':'payment.charge exige um span próprio.',p===2?accent:muted,17);
   }
   if(i===1)return code('Resource · checkout',['service.name: checkout','deployment.environment.name: lab','', 'consulta','  service.name = checkout','  ambiente = lab'],[0,1,5][p]);
   if(i===5)return code('collector.yaml',['receivers:','  otlp: {protocols: {grpc: {}}}','processors: {batch: {}}','exporters: {debug: {}}','service:','  pipelines: …'],[1,2,5][p]);
   if(i===8)return trend('CPU · utilização','%',[23,22,24,35,59,73,82,80,75,54,36,28],p);
   if(i===9)return chart('Memória · exemplo de 2 GiB',[['Ocupada','1,2 GiB',.6],['Disponível','800 MiB',.39],['Eventos OOM','0',0]],p);
   if(i===10)return chart('Disco · medidas independentes',[['Espaço','65%',.65],['Inodes','12%',.12],['Escrita · escala até 100 ms','85 ms',.85]],p);
   if(i===11)return p===2?chart('Histograma · pedidos por duração',[['Até 100 ms','8',.8],['101 a 300 ms','4',.4],['Acima de 300 ms','1',.1]],2):trend(p?'Gauge · fila de pedidos':'Counter · pedidos acumulados','',p?[25,33,49,65,85,78,60,43,58,41,22,8]:[5,9,16,26,37,44,55,67,71,80,87,96],p);
   if(i===12)return code('YAML · trechos de uma pipeline',['receivers:','  otlp:','    protocols:','      http: {}','exporters: {debug: {}}','… traces: {exporters: [debug]}'],[0,2,5][p]);
   if(i===13)return code('YAML · '+['recuo de 1 espaço','referência ausente','referência corrigida'][p],
     ['exporters:',p?'  debug: {}':' debug: {}','service:','  pipelines:','    traces:',p===1?'      exporters: [ausente]':'      exporters: [debug]'],p===0?1:5);
   if(i===14)return terminal('Inventário do Collector',['Core   /   otlp · batch · debug','Contrib   /   filelog · hostmetrics','Modelo YAML × componentes instalados','Conferir distribuição e versão'],p);
   if(i===15)return terminal('HTTP · entrega OTLP',['POST  /v1/traces','Host: collector:4318','Content-Type: application/x-protobuf','200 OK · lote aceito'],[2,1,0][p]);
   if(i===16)return chart('hostmetrics · amostra ilustrativa',[['CPU','24%',.24],['RAM','60%',.60],['Filesystem','40%',.4]],p);
   if(i===17)return terminal('filelog · app.log',['01  INFO    checkout iniciado','02  ERROR   pagamento recusado','03  INFO    nova tentativa','offset → posição de leitura'],[0,1,3][p]);
   if(i===18||i===22)return queue(p,i===22);
   if(i===21)return code('Política de remoção',['payment.charge', '  pedido: 137',p?'  [atributo removido]':'  card_number: dado fictício','  status: error','',p===2?'exportado sem o número':'revisão antes de exportar'],[2,2,5][p]);
   if(i===23)return win(14,10,572,252,'Cardinalidade · um ponto por série')+Array.from({length:p===1?50:1},(_,k)=>anim('pop',dot(57+54*(k%10),81+29*Math.floor(k/10),9,p===1?bad:good),k*.035)).join('')+t(40,245,p===1?'50 valores de user.id → 50 séries':'1 rota /products/:id → 1 série');
   if(i===30)return terminal('Respostas do exporter',['401 / 403   Acesso negado','404               Rota não encontrada','429               Limite de requisições','200               Envio aceito'],p);
   if(i===36)return chart('Temporalidade · contador de pedidos',[['Primeira coleta','8',8/11],['Segunda coleta','11',1],['Delta · 11 − 8','+3',3/11]],p);
   if([29,39].includes(i))return ''; // dedicated branching diagram
   if(i===27||i===33)return pullScene(p,i===33);
   if(i===32)return terminal('debug · mesma compra, três sinais',['service.name = coffee-checkout','span payment.charge · trace 9fd2','log timeout · trace 9fd2','contador de pedidos +1'],[0,1,2][p]);
   if(i===25||i===26||i===35){
     const auth={
       25:['Dynatrace','DT_OTLP_ENDPOINT','Bearer · DT_PLATFORM_TOKEN','métricas → delta → OTLP'],
       26:['Grafana Cloud','GRAFANA_OTLP_ENDPOINT','Basic · GRAFANA_OTLP_AUTH','Tempo · Mimir · Loki'],
       35:['Datadog','DD_SITE','DD_API_KEY','coffee-checkout · trace 9fd2']
     }[i];
     if(p<2)return terminal('Collector → '+auth[0],[auth[1],auth[2],auth[3],'Somente referências, sem valores reais.'],p);
   }
   if(routes[i])return pipeline(routes[i],i===38?[0,2,1][p]:[25,26,35].includes(i)?-1:p,routes[i][1]==='Prometheus');
   return '';
 };

})();
