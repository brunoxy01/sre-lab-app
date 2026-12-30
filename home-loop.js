(() => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const $=selector=>document.querySelector(selector);
  const linux=[
    ['$ pwd\n/home/aluno\n$ cd /var/log && ls\napp.log  system.log','Localizamos os registros da aplicação.'],
    ['$ tail -n 1 app.log\nERROR permission denied: /opt/app/config.yml','O serviço não consegue ler o arquivo de configuração.'],
    ['$ sudo chown root:app /opt/app/config.yml\n$ sudo chmod 640 /opt/app/config.yml','O grupo app ganhou permissão de leitura.'],
    ['$ sudo systemctl restart app\n$ systemctl is-active app\nactive','O serviço voltou a ficar ativo após o ajuste.']
  ];
  function linuxFrame(n){
    const out=$('#linux-output');
    out.textContent=linux.slice(0,n+1).map(row=>row[0]).join('\n\n');
    out.scrollTop=out.scrollHeight;
    $('#feedback-linux').textContent=linux[n][1];
    $('#linux-service').className='service-state '+(n===3?'healthy':'warning');
    $('#linux-service').textContent='● app.service · '+(n===3?'ativo':'parado');
  }
  const dockerMotion=$('#demo-docker .lesson-motion');
  function dockerFrame(n){
    const phase=n<2?n:2;
    dockerMotion.setHomePhase(phase);
    $('#build-progress').style.width=[16,70,100,100,100,100][n]+'%';
    $('#docker-command').textContent=n<2?'docker compose build':n===5?'docker compose ps':'docker compose up -d';
    $('.compose-topology').classList.toggle('network-active',n===5);
    ['db','api','web'].forEach((service,i)=>{
      const el=$('[data-container="'+service+'"]');
      const running=n>=2+i;
      el.classList.toggle('container-running',running);
      el.querySelector('small').textContent=running?'running':'aguardando';
    });
    $('#docker-network').textContent=n===5?'● MyApp ↔ API ↔ database':'Rede privada do Compose';
    $('#feedback-docker').textContent=['Preparando o código da cafeteria.','Construindo a imagem da aplicação.','Banco de dados iniciado.','API conectada ao banco.','MyApp está no ar.','Os três serviços se comunicam pela rede do Compose.'][n];
  }
  let request=0;
  const failure=$('#failure');
  const flow=[...document.querySelectorAll('[data-flow]')];
  const rows=[...document.querySelectorAll('#demo-otel .trace-row')];
  function otelFrame(n){
    if(!n)request++;
    const error=failure.checked;
    const finished=n===4;
    const stages=[
      ['A requisição saiu da loja.','INFO storefront: POST /checkout'],
      ['O checkout está reservando o pedido.','INFO checkout: reservando pedido'],
      error?['O pagamento excedeu o tempo limite.','ERROR payment: provider timeout']:['O serviço aprovou a compra.','INFO payment: approved'],
      ['O Collector recebeu os sinais da operação.','INFO collector: exportando trace e logs']
    ];
    $('.lab-results').classList.toggle('running',!finished);
    $('.lab-results').classList.toggle('failed',error&&finished);
    $('#status').textContent=finished?(error?'Erro · HTTP 500':'Sucesso · HTTP 200'):'Enviando requisição…';
    $('#status').style.color=error&&finished?'#f0a78c':'';
    $('#status').classList.toggle('green',!(error&&finished));
    $('#logs').textContent=stages.slice(0,n+1).map(([,log])=>'[demo-'+request+'] '+log).join('\n');
    $('#trace-caption').textContent=n<2?'Aguardando o pagamento…':'payment.charge · '+(error?'ERROR · 342':'OK · 128')+' ms · trace demo-'+request;
    $('#lab-feedback').textContent=finished?(error?'Falha no pagamento. Desative a falha para comparar as tentativas.':'Compra concluída. Ative a falha para observar um timeout.'):stages[n][0];
    flow.forEach((el,i)=>{
      const failed=error&&i===2&&n>2;
      el.classList.toggle('error',failed);
      el.classList.toggle('done',i<n&&!failed);
      el.classList.toggle('current',i===n);
    });
    rows.forEach((row,i)=>row.classList.toggle('trace-done',i<=n));
  }

  function loop(key,render,length,interval){
    const panel=$('#demo-'+key);
    const button=panel.querySelector('[data-run-demo],#payment');
    let frame=0,visible=false,paused=reduce.matches,timer;
    function sync(){
      clearTimeout(timer);
      const active=visible&&!paused&&!document.hidden;
      button.textContent=paused?'Continuar animação':'Pausar animação';
      panel.classList.toggle('loop-paused',!active);
      if(key==='docker')dockerMotion.classList.toggle('is-playing',active&&!reduce.matches);
      if(active)timer=setTimeout(()=>{
        frame=(frame+1)%length;
        render(frame);
        sync();
      },frame===length-1?Math.max(4000,interval):interval);
    }
    button.onclick=()=>{paused=!paused;sync();};
    if(key==='otel')failure.onchange=()=>{frame=paused?length-1:0;render(frame);sync();};
    panel.querySelectorAll('[role=status],[aria-live]').forEach(el=>el.setAttribute('aria-live','off'));
    reduce.addEventListener('change',()=>{paused=reduce.matches;sync();});
    document.addEventListener('visibilitychange',sync);
    const view=panel.querySelector('.course-stage,.lab-results');
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(view);
    render(frame);
    sync();
  }
  loop('git',window.homeGit.render,window.homeGit.count,2400);
  loop('linux',linuxFrame,linux.length,2800);
  loop('docker',dockerFrame,6,2700);
  loop('otel',otelFrame,5,1450);
})();