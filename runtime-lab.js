(() => {
  const section = document.createElement('section');
  section.className = 'runtime-lab';
  document.querySelector('.lesson-motion').after(section);
  const previous = window.renderWorkbench;
  const repo = 'brunoxy01/sre-lab-app';
  const link = (url,label) => `<a class="button primary" target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`;
  const dt = 'DT_OTLP_ENDPOINT (URL base OTLP HTTPS) e DT_PLATFORM_TOKEN (token de plataforma com ingestão)';
  const gf = 'GRAFANA_OTLP_ENDPOINT (URL base OTLP HTTPS) e GRAFANA_OTLP_AUTH (valor Base64 após Basic)';
  const modes = {
    debug:['Collector local','Confira os lotes com docker logs sre-coffee-otel-collector-1. Procure payment.charge e o código HTTP.'],
    prometheus:['Prometheus','Abra a porta 9090. Consulte coffee_checkout_requests_total e compare os valores antes e depois de repetir uma compra.'],
    jaeger:['Jaeger','Abra a porta 16686. Busque o serviço coffee-checkout e compare as durações dos spans payment.charge.'],
    datadog:['Datadog','Procure o serviço coffee-checkout e relacione o span payment.charge ao evento de erro.','DD_SITE (domínio da região, sem https://) e DD_API_KEY'],
    dynatrace:['Dynatrace','Filtre os traces por coffee-checkout. Compare a duração dos dois pagamentos e localize o erro 503.',dt],
    grafana:['Grafana Cloud','Compare o trace em Tempo, os eventos em Loki e a contagem de compras na fonte de métricas.',gf],
    split:['Separar sinais','Confira traces no Dynatrace, logs no Grafana Cloud e métricas no Prometheus pela porta 9090.',dt+' e '+gf],
    fanout:['Replicar sinais','Localize o mesmo trace nos dois serviços. Confira as métricas na porta 9090. A replicação pode elevar o custo de ingestão.',dt+' e '+gf]
  };
  window.renderWorkbench = function() {
    previous?.();
    section.hidden = !['git','otel'].includes(moduleKey);
    if(section.hidden) return;
    document.querySelector('.codespace-card').hidden=true;
    section.innerHTML='<span class="eyebrow">PRÁTICA REAL · GITHUB CODESPACES</span>';
    if(moduleKey==='git'){
      section.innerHTML+=`<h3>Entregue uma mudança no seu fork</h3><p>Crie sua cópia uma única vez. No seu repositório, abra Code → Codespaces e crie o ambiente em main. Confira com git remote -v se origin aponta para a sua conta antes de enviar commits. Os modelos de CI e Pages ficam em examples/github.</p>${link('https://github.com/'+repo+'/fork','Criar meu fork')}`;
    } else {
      section.innerHTML+=`<h3>Da cafeteria ao seu backend</h3>
        <p>O terminal desta página simula os comandos. Para gerar dados reais, abra o projeto no GitHub e execute o comando abaixo na raiz do Codespace. Se a cafeteria da aula de Docker ainda estiver rodando, use <code>docker compose down</code> antes.</p>
        <label>Ir para a prática do destino <select>${Object.entries(modes).map(([k,[name]])=>`<option value="${k}">${name}</option>`).join('')}</select></label>
        <div class="route-info"></div>${link('https://codespaces.new/'+repo,'Abrir projeto no Codespaces')}`;
      const select=section.querySelector('select');
      const mode=curriculum.otel.steps[current][2].match(/node otel\/lab.mjs (\w+)/)?.[1] || 'debug';
      if(!curriculum.otel.steps[current][2].startsWith('node otel/lab.mjs ')){
        select.add(new Option('Escolha uma aula de envio','',true,true),0);
        select.options[0].disabled=true;
      }else select.value=mode;
      function show(){
        const key=select.value||mode;
        const [name,verify,secrets]=modes[key];
        section.querySelector('.route-info').innerHTML=`<p>${secrets?'Configure em GitHub → Settings → Codespaces → Secrets e reinicie o ambiente. Use apenas dados fictícios. Pode haver cobrança por ingestão. <strong>'+secrets+'</strong>. Nunca cole credenciais no editor do site.':'Este destino roda dentro do ambiente e dispensa credenciais externas.'}</p>
        <pre>node otel/lab.mjs ${key}</pre><p>Abra a porta privada 8080 em Ports. Faça uma compra e simule uma falha. Aguarde alguns segundos para o envio dos lotes. ${verify}</p>
        <details><summary>Arquivos e encerramento</summary><p>Veja coffee/telemetry.mjs e otel/${key}.yaml no projeto. Para encerrar os serviços, execute o comando abaixo e pare o Codespace no GitHub.</p><pre>node otel/lab.mjs down</pre></details>`;
      }
      select.onchange=()=>{
        const index=curriculum.otel.steps.findIndex(step=>step[2]==='node otel/lab.mjs '+select.value);
        if(index<0)return;
        document.querySelector('#step-list [data-step="'+index+'"]').click();
        document.querySelector('.lesson-motion').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      };
      show();
    }
    section.insertAdjacentHTML('beforeend',`<a target="_blank" rel="noopener noreferrer" href="https://github.com/codespaces">Retomar ambiente ↗</a><p>Confira a franquia e quem paga antes de criar. Mantenha as portas privadas e pare o Codespace ao terminar. O armazenamento pode continuar gerando custos.</p>`);
  };
  window.renderWorkbench();
})();