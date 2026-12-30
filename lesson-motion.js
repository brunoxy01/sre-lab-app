(()=>{
const plans={
 linux:{title:'Uma ação no terminal. Um efeito no sistema.',nodes:[['>_','Comando','shell'],['/','Sistema','arquivos e processos'],['✓','Evidência','saída e estado']],captions:['O shell recebe o comando e seus argumentos. Confira o diretório atual e o caminho antes de alterar arquivos.','O programa aplica a operação com as permissões do seu usuário. Criar um diretório altera a árvore de arquivos; consultar um arquivo apenas lê seu conteúdo.','A saída ajuda a interpretar o resultado. Confirme a mudança com uma segunda consulta: ls, cat, stat ou o estado do serviço.']},
 docker:{title:'Do código ao container em execução.',package:true,captions:['A cafeteria depende de código, Node.js e arquivos estáticos. Na máquina do desenvolvedor, essas peças ainda estão separadas.','O Dockerfile descreve como construir a imagem: uma receita reproduzível com aplicação e dependências. A imagem é o modelo, ainda sem um processo em execução.','docker run ou Compose cria um container a partir da imagem. O processo executa isolado, compartilhando o kernel do host; a porta publicada permite acessar o site.']},
 git:{title:'Sua mudança percorre um caminho verificável.',nodes:[['±','Editar','working tree'],['+','Selecionar','git add'],['●','Registrar','git commit']],captions:['Você altera um arquivo na working tree. git diff mostra o que mudou; nada foi enviado ao GitHub.','git add seleciona o conteúdo para o próximo commit. git diff --staged permite revisar exatamente o que será registrado.','git commit registra o snapshot local. Depois, push, revisão e automações levam essa revisão ao remoto e à entrega. Commit sozinho não publica o site.']},
 otel:{title:'Da ação do usuário à telemetria.',nodes:[['☕','Aplicação','API + SDK'],['⇢','Collector','receber e processar'],['◉','Backend','armazenar e consultar']],captions:['Uma compra gera spans, medições e eventos de log. O SDK dá contexto aos sinais e os exporta usando OTLP.','O Collector recebe os sinais, aplica os processors configurados e encaminha por pipelines. Ele não substitui o armazenamento do backend.','O exporter entrega os sinais ao destino escolhido. Pesquise o serviço e o trace ID para relacionar a compra ao erro; cada backend aceita um conjunto de sinais.']}
};
function planFor(key,title=''){
 const base=plans[key]||plans.linux,plan={...base,captions:[...base.captions]};
 if(key==='linux'&&/pacote|atualiza|instala/i.test(title)){plan.title='Índice atualizado, instalação consciente.';plan.nodes=[['↻','Repositório','catálogo remoto'],['≡','Índice local','apt update'],['↓','Pacotes','apt install / upgrade']];plan.captions=['Os repositórios publicam índices com versões e dependências disponíveis. A máquina consulta as fontes configuradas.','apt update baixa os índices para o sistema local. Ele não instala novas versões dos pacotes já presentes.','apt install instala o pacote escolhido e suas dependências; apt upgrade atualiza os pacotes instalados quando possível. São operações diferentes.'];}
 if(key==='linux'&&/log|investiga|serviço|processo/i.test(title)){plan.title='O serviço deixa pistas.';plan.nodes=[['⚙','Processo','aplicação'],['≡','Log','eventos registrados'],['⌕','Diagnóstico','estado + evidências']];plan.captions=['Um processo executa a aplicação. Um serviço pode ser gerenciado pelo systemd, que controla seu ciclo de vida.','A aplicação registra eventos e erros. tail, grep e journalctl ajudam a localizar as pistas relevantes.','Compare o log com o estado atual e o comportamento HTTP. Depois de corrigir a causa, repita as verificações.'];}
 if(key==='docker'&&/compose|rede|serviços|volume/i.test(title)){plan.package=false;plan.title='Compose conecta os serviços.';plan.nodes=[['≡','Compose','serviços e rede'],['☕','MyApp','container web'],['▤','Dados','volume persistente']];plan.captions=['compose.yaml declara como iniciar os serviços, suas configurações, redes e volumes. Compose não é um cluster de produção.','Os serviços da mesma rede podem se encontrar por nome. Publicar uma porta permite acesso de fora dessa rede.','Um volume mantém os dados fora da camada gravável do container. Remover o volume também remove essa persistência: confira antes de limpar.'];}
 if(key==='git'&&/branch|pull request|feedback|conflito|sincronizar/i.test(title)){
   plan.title='Como uma mudança chega à main';
   plan.nodes=[['','Branch','feat/coffee-notes'],['','Revisão','pull request'],['','Merge','main']];
   plan.captions=['Abra uma branch a partir de main. Edite a nota sensorial do café e registre o commit na sua branch.','Envie a branch ao seu fork. No pull request, compare o que mudou e responda aos comentários com novos commits.','Depois da revisão e dos testes, o merge integra a mudança. Atualize sua cópia local de main para conferir o resultado.'];
 }
 if(key==='git'&&/\bCI\b|Actions|pipeline|deploy|publica|entrega|integrar/i.test(title)){plan.title='Do pull request ao deploy.';plan.nodes=[['⑂','Review','pull request'],['✓','CI','testes no runner'],['↗','Deploy','GitHub Pages']];plan.captions=['A branch apresenta uma mudança para revisão. Confira o diff e os critérios antes de integrar.','O workflow executa testes sobre uma revisão específica. Um check verde confirma os testes definidos, não todos os comportamentos possíveis.','O deploy publica o artefato aprovado. Neste laboratório, Pages entrega apenas o frontend; abra o site e confirme a revisão publicada.'];}
 if(key==='otel'&&/separ|duplic|fan.out|rote/i.test(title)){plan.title='Um Collector, destinos independentes.';plan.nodes=[['⇢','Receber','OTLP'],['⑂','Roteamento','pipelines por sinal'],['◉','Destinos','exporters']];plan.captions=['O receiver aceita os sinais enviados pela aplicação. Receber um sinal não implica enviá-lo a todos os destinos.','Cada pipeline declara seus receivers, processors e exporters. Logs podem ir a um destino e traces a outro.','Listar dois exporters na mesma pipeline replica aquele sinal. Isso pode aumentar tráfego, armazenamento e custos nos dois destinos.'];}
 const explain=(heading,labels,captions)=>{
   plan.title=heading;
   plan.package=false;
   plan.nodes=labels.map(([a,b])=>['',a,b]);
   plan.captions=captions;
 };
 if(key==='linux'&&/onde estou|diretório|pasta|organizar/i.test(title))explain('O caminho começa no diretório atual',[['Localizar','pwd'],['Navegar','cd /var/log'],['Conferir','ls -la']],[
   'O shell mantém um diretório de trabalho. pwd imprime o caminho completo a partir da raiz, representada pela barra inicial.',
   'cd /var/log parte da raiz. Já cd .. sobe um nível a partir da pasta em que você está. Alterar o diretório atual não move os arquivos.',
   'ls -la lista o conteúdo, inclusive arquivos ocultos. Antes de criar uma pasta com mkdir, confirme com pwd onde ela vai aparecer.']);
 if(key==='linux'&&/permiss/i.test(title))explain('Quem consegue ler o arquivo?',[['Identidade','id'],['Permissões','rw- r-- ---'],['Resultado','640']],[
   'Um serviço pode usar uma conta diferente da sua. Compare os grupos dessa conta com o proprietário e o grupo do arquivo.',
   'Leia o modo 640 em três grupos. O dono pode ler e escrever, o grupo pode ler e os demais ficam sem acesso.',
   'Confira o modo com ls -l. Para abrir o arquivo, a conta também precisa conseguir atravessar cada diretório do caminho.']);
 if(key==='docker'&&/registry|versão/i.test(title))explain('Do registry à máquina local',[['Registro','registry'],['Imagem','tag ou digest'],['Cache','docker images']],[
   'O registry armazena imagens identificadas por repositório e versão. A referência indica ao Docker de onde baixar.',
   'docker pull baixa as camadas que faltam. Uma tag pode mudar de destino, enquanto um digest identifica conteúdo específico.',
   'Confira a imagem no cache local. O download termina antes de qualquer docker run e pode ser reutilizado por vários containers.']);
 if(key==='docker'&&/checkout|falha|saúde|métricas/i.test(title))explain('O processo está vivo. A compra funciona?',[['Pedido','POST /api/checkout'],['Pagamento','201 ou 503'],['Evidência','logs + métricas']],[
   'Finalize uma compra fictícia na cafeteria. O navegador envia o carrinho ao servidor para validar os itens e calcular o total.',
   'Ative a falha controlada e tente de novo. O servidor pode continuar respondendo ao health check enquanto o pagamento retorna 503.',
   'Verifique o log do pedido e compare os contadores de tentativas e erros em /metrics. Depois, desative a falha e repita a compra.']);
 if(key==='otel'&&/propagar|span|correlacionar/i.test(title))explain('Um trace atravessa serviços',[['Checkout','trace A · span 1'],['Contexto','traceparent'],['Pagamento','trace A · span 2']],[
   'Imagine dois serviços. O primeiro inicia um span para o checkout e gera um identificador de trace para a jornada.',
   'Ao chamar o segundo serviço por HTTP, a instrumentação injeta o contexto no cabeçalho traceparent.',
   'O segundo serviço extrai o contexto e inicia um span filho. O ID do trace é o mesmo, mas cada operação tem seu próprio ID de span.']);
 if(key==='otel'&&/YAML|validar antes|configurar o collector|core e contrib/i.test(title))explain('Como o YAML conecta o Collector',[['Receiver','otlp'],['Processor','batch'],['Exporter','debug']],[
   'Em receivers, defina otlp e o protocolo HTTP. A indentação indica quais opções pertencem ao protocolo.',
   'Em processors, declare batch para agrupar eventos. Só declarar os componentes não faz o Collector executar o fluxo.',
   'Na seção service.pipelines, ligue os três nomes ao sinal desejado. Confira se o exporter debug recebeu um lote antes de usar um destino externo.']);
 return plan;
}
function scene(key,plan,title) {
  const text=(x,y,t,size=16)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" stroke="none" fill="currentColor">${t}</text>`;
  const path=d=>`<path d="${d}" fill="none"/>`;
  const wire=d=>`<path opacity=".25" d="${d}"/><path class="pulse-wire" d="${d}"/>`;
  const dot=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#0b1517"/>`;
  const wrap=s=>`<svg viewBox="0 0 600 250" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
  if(plan.package) return wrap(`
    <g class="source-label">${text(126,40,'01   /   CÓDIGO',15)}${text(126,216,'Node.js + arquivos',16)}</g>
    ${wire('M228 124 H338')}
    <g class="image-layers">
      ${[0,15,30].map(y=>`<path transform="translate(0 ${-y})" d="M316 162l114 -42 114 42v9l-114 43-114 -43Z" fill="#123b54"/>`).join('')}
      <path d="M316 132l114 -42 114 42-114 43Z" fill="#206085"/>
    </g>
    <g class="shell-walls">
      <path d="M316 132V54L430 12l114 42v78l-114 43Z" fill="#67d6ff" fill-opacity=".08"/>
      ${path('M316 54l114 42 114-42M430 96v79')}
      <path d="M316 54l114 42v79l-114-43Z" fill="#4889b5" fill-opacity=".3"/>
      ${[330,344,358,372,386,400,414].map((x,i)=>path('M'+x+' '+(73+i*5.1)+'v49')).join('')}
      <circle cx="527" cy="115" r="9" fill="#b8fa8f" stroke="none"/>
    </g>
    <g class="storefront">
      <rect x="30" y="60" width="192" height="126" rx="12" fill="#f4e7d3" stroke="#f4e7d3"/>
      <path d="M30 85H222" stroke="#c5ad92"/>
      <path d="M43 73h1m7 0h1m7 0h1" stroke="#926546" stroke-width="5"/>
      <g style="color:#482e23">${text(86,115,'Bean &amp; Byte',15)}${text(85,136,'Café do dia',13)}</g>
      <rect x="44" y="147" width="79" height="20" rx="10" stroke="none" fill="#513227"/>
      <g style="color:#fff1da">${text(83,161,'Comprar',11)}</g>
      <circle cx="176" cy="136" r="31" fill="#d2b391" stroke="none"/>
      <path d="M192 132q19 0 2 11" stroke="white" stroke-width="6"/>
      <circle cx="176" cy="136" r="20" fill="#99582d" stroke="white" stroke-width="4"/>
      <path d="M176 146q-19-15-6-16l6 4 6-4q13 1-6 16" fill="#ffe6bd" stroke="none"/>
    </g>

    <g class="build-files">
      <rect x="28" y="65" width="196" height="117" rx="12" fill="#0e202b"/>
      ${text(126,94,'Dockerfile',18)}
      ${path('M49 107H203')}
      ${text(126,129,'FROM node:24-alpine',14)}
      ${text(126,150,'COPY coffee/ ./',14)}
      ${text(126,171,'CMD ["node", …]',14)}
    </g>
    <g class="build-label">${text(430,236,'02   /   IMAGEM')}</g>
    <g class="run-label">${text(430,236,'03   /   PORTA 8080')}</g>
  `);
  if(plan.route==='split'||plan.route==='fanout'){
    const duplicate=plan.route==='fanout';
    return wrap(`
      ${wire('M125 126H223')}${wire('M280 126C360 126 353 43 417 43')}${wire('M280 126H417')}${wire('M280 126C360 126 353 209 417 209')}
      <g transform="translate(79 125)"><g class="concept-node">${dot(0,0,46)}${path('M-25 0h10l6-14L0 16 8 0h17')}${text(0,74,'Cafeteria',19)}</g></g>
      <g transform="translate(251 125)"><g class="concept-node">${dot(0,0,45)}${path('M-24-18H24L7 3V16L-7 24V3Z')}${text(0,74,'Collector',19)}</g></g>
      <g class="concept-node destinations">${['Dynatrace','Grafana','Prometheus'].map((label,i)=>`<g transform="translate(418 ${i*83+10})"><rect width="164" height="66" rx="15" fill="#19160d"/>${text(82,26,label,19)}${text(82,50,i===2?'métricas':duplicate?'logs + traces':i===0?'traces':'logs')}</g>`).join('')}</g>
    `);
  }
  const remote=key==='git'&&(plan.title.includes('deploy')||plan.title.includes('main'));
  const symbols={
    f:'M-32-22H-9L0-12H32V23H-32ZM-32-4H32',
    d:'M-20-29H6L21-14V29H-20ZM6-29V-14H21M-11-3H11M-11 8H11M-11 19H3',
    t:'M-33-23H33V23H-33ZM-20-10L-8 0-20 10M0 12H18',
    l:'M-26-21H26M-26-7H12M-26 7H26M-26 21H6',
    q:'M14 14l16 16M-25-5a20 20 0 1 0 40 0a20 20 0 1 0-40 0',
    a:'M0-30L32 23H-32ZM0-11V5M0 14V16',
    k:'M-23-5H23V28H-23ZM-15-5V-15a15 15 0 0 1 30 0V-5M0 7V16',
    u:'M-12-14a12 12 0 1 0 24 0a12 12 0 1 0-24 0M-24 25a24 22 0 0 1 48 0Z',
    b:'M0-30L29-15V15L0 30-29 15V-15ZM-29-15L0 0 29-15M0 0V30M-14-23L15-8V5',
    s:'M-30-25H30V-4H-30ZM-30 4H30V25H-30ZM-20-15H-16M-20 14H-16',
    h:'M-35 0H-16L-9-24 4 23 13-8 20 0H35',
    v:'M-26 1L-7 21 29-20',
    c:'M-26 0a26 26 0 1 0 52 0a26 26 0 1 0-52 0M0-15V0L12 8',
    m:'M-28 23H30M-21 14V-3H-12V14M-4 14V-25H5V14M13 14V-14H22V14',
    n:'M-30-27H-7V-7H-30ZM7-27H30V-7H7ZM-11 8H11V28H-11ZM-18-7V0H18V-7M0 0V8',
    g:'M-16-24V24M-16 8Q16 8 16-17M-22-24a6 6 0 1 0 12 0a6 6 0 1 0-12 0M10-22a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
    p:'M-26-17H26M-26 0H26M-26 17H26M-15-24V-10M12-7V7M-4 10V24',
    x:'M-24 0H24M0-24V24'
  };
  const icons={
    linux:['M-36-26H36V26H-36ZM-36-14H36M-22-5l10 10-10 10M-5 15h17','M-35-20h25l7 8h38v36h-70ZM-35-4h70','M-32-19H0M-32-5H-8M-32 9H-17M-7 11L3 21 32-14'],
    git:remote?['M-20-22V22M-6-18H6Q20-18 20-4V22M3-27-6-18 3-9','M-27-10l-12 10 12 10M27-10l12 10-12 10M-13 1l9 10L14-12','M-32-25H32V25H-32ZM-32-13H32M0 17V-5M-9 4 0-5 9 4']:['M-29-29H14L29-14V29H-29ZM-17-9H4M-17 4H16M-17 16H8','M-29-20H29V20H-29ZM-9 0H9M0-9V9M-24 27H24','M-39 0H39M-13 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0'],
    otel:['M-34-24H34V24H-34ZM-34-12H34M-26 7h12l5-12 10 22 6-10h19','M-32-25H32L8 2V18L-8 28V2ZM-22-15H22','M-34 22H34M-27 14V-4H-15V14M-6 14V-24H6V14M15 14V-12H27V14'],
    docker:['M-29-26H29V26H-29ZM-18-12H14M-18 0H5M-18 12H10','M-32-26H32V26H-32ZM-32-12H32M-17 0l-8 7 8 7M17 0l8 7-8 7','M-30-18C-30-34 30-34 30-18V18C30 34-30 34-30 18ZM-30-18C-30-2 30-2 30-18M-30 0C-30 16 30 16 30 0']
  };
  const route=key==='otel'?['M150 99H250','M150 87C196 87 206 65 263 65','M150 111C196 111 206 133 263 133','M350 99H450','M337 65C394 65 404 87 450 87','M337 133C394 133 404 111 450 111']:remote?['M150 99C205 99 182 42 241 42H356C412 42 396 99 450 99','M150 99H450']:['M150 99H250','M350 99H450'];
  return wrap(route.map(wire).join('')+plan.nodes.map(([,name,desc],i)=>{
    const x=100+i*200;
    return `<g transform="translate(${x} 99)"><g class="concept-node">
      <circle r="56" opacity=".25" stroke-dasharray="2 6"/>
      <circle r="49" fill="#0c191a"/>
      ${path(symbols[plan.art?.[i]]||icons[key][i])}${remote&&i===0?dot(-20,-22)+dot(-20,22)+dot(20,22):''}
      ${text(0,93,name,Math.min(21,293/name.length))}${text(0,120,desc,Math.min(17,287/desc.length))}
    </g></g>`;
  }).join(''));
}
function destination(p,key,name){
  p.route=key;
  const targets={debug:'Saída local',prometheus:'Prometheus',jaeger:'Jaeger',dynatrace:'Dynatrace',grafana:'Grafana',datadog:'Datadog',split:'Separação',fanout:'Replicação'};
  p.title='Do checkout ao destino · '+name;
  p.nodes=[['','Cafeteria','coffee-checkout'],['','Collector','OTLP / HTTP'],['',targets[key],key==='jaeger'?'traces':key==='prometheus'?'métricas':'traces · logs · métricas']];
  p.captions=['O pagamento inicia o span payment.charge. Ao receber o resultado, a aplicação emite um log e soma uma tentativa ao contador.',
  'O SDK exporta os três sinais para o receiver OTLP. O Collector agrupa os dados em lotes e segue as rotas de otel/'+key+'.yaml.',
  ({jaeger:'Jaeger recebe o trace. Compare a duração de uma compra aprovada com a de um timeout. Os outros sinais ficam no debug.',prometheus:'Prometheus consulta as métricas expostas pelo Collector. Veja o contador subir na consulta coffee_checkout_requests_total.',split:'O trace vai para Dynatrace, o log para Grafana e a métrica para Prometheus.',fanout:'Dynatrace e Grafana recebem cópias dos logs e traces. Prometheus consulta as métricas.',debug:'O exporter debug imprime os lotes. Procure o mesmo trace ID no span e no log do pagamento.'})[key]||'O exporter envia os três sinais para '+name+'. Localize o serviço coffee-checkout e use o trace ID para encontrar o log do pagamento.'];
}
function dockerfileScene(){
 return `<svg viewBox="0 0 600 260" font-size="17" fill="currentColor">
 <rect x="13" y="22" width="327" height="214" rx="12" fill="#0d1920" stroke="#3f6578"/>
 <text x="33" y="53">coffee/Dockerfile · trechos</text>
 <path d="M14 70H340" stroke="#3f6578"/>
 ${['FROM node:24-alpine','COPY coffee/package*.json ./','RUN npm ci …','COPY … coffee/ ./','CMD ["node", "server.mjs"]'].map((line,i)=>`<text class="recipe-line line-${[0,1,1,1,2][i]}" x="29" y="${99+i*29}" font-size="16" style="font-family:monospace">${line}</text>`).join('')}
 ${['Node + Alpine','Pacotes','Cafeteria'].map((line,i)=>`<g class="recipe-layer layer-${i}"><path d="M368 ${183-42*i}h207v38H368Z" fill="#15374b" stroke="currentColor"/><text x="472" y="${208-42*i}" text-anchor="middle">${line}</text></g>`).join('')}
 <g class="result-stage"><text x="472" y="42" text-anchor="middle">bean-byte:v1</text><text x="472" y="73" text-anchor="middle" fill="#c7eec1">▷ node server.mjs</text></g></svg>`;
}
function snapshotScene(){
 const card=(label,color)=>`<rect width="160" height="140" rx="6" fill="#eee9df"/>
   <rect x="9" y="9" width="142" height="94" rx="2" fill="${color}"/>
   <path d="M56 45h51v19a25 19 0 0 1-51 0ZM107 52q29 0 0 18" fill="#fff7de" stroke="#fff7de" stroke-width="5"/>
   <path d="M73 36q-6-5 0-13M88 36q-6-5 0-13" fill="none" stroke="#fff7de" stroke-width="3"/>
   <text x="80" y="127" font-size="16" fill="#302331">${label}</text>`;
 return `<svg viewBox="0 0 600 235" text-anchor="middle" fill="currentColor">
 <g font-size="18"><text x="101" y="28">Arquivo</text><text x="300" y="28">Índice</text><text x="499" y="28">Commit</text></g>
 <g stroke="currentColor" fill="none" stroke-dasharray="5 6">
 <rect x="220" y="48" width="160" height="140" rx="8"/><rect x="419" y="48" width="160" height="140" rx="8"/></g>
 <g transform="translate(21 48)">${card('Café · v1','#745238')}<g class="photo-retouch">${card('Café · v2','#3b7064')}</g></g>
 <g class="photo-index">${card('Café · v1','#745238')}</g>
 <g class="photo-commit">${card('Café · v1','#745238')}</g>
 <g font-size="16"><text x="101" y="218" class="photo-retouch">Edição posterior</text><text x="300" y="218">git add</text><text x="499" y="218">git commit</text></g>
 </svg>`;
}
function meterScene(readings){
 return `<svg viewBox="0 0 600 242" fill="currentColor">
 ${readings.map(([name,value,portion],i)=>`<g transform="translate(30 ${48+68*i})">
  <text font-size="21">${name}</text>
  <text x="540" text-anchor="end" font-size="21">${value}</text>
  <rect y="12" width="540" height="12" rx="6" fill="#243230"/>
  <rect class="meter-fill meter-${i}" y="12" width="${540*portion}" height="12" rx="6"/>
 </g>`).join('')}</svg>`;
}
function folderScene(){
 const folder='<path d="M0 0h15l6 6h24v27H0Z" fill="#23381c"/><path d="M0 11h45"/>';
 return `<svg viewBox="0 0 600 250" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none">
  <path d="M64 73v46h36" opacity=".5"/>
  <g transform="translate(42 34)">${folder}</g>
  <text x="103" y="60" font-size="21" stroke="none" fill="#fff">~/</text>
  <g transform="translate(104 100)" class="tree-stage">${folder}<text x="61" y="26" stroke="none" fill="currentColor" font-size="22">notas/</text></g>
  <g class="file-stage">
   <path d="M126 141v48h36" opacity=".5"/>
   <path d="M170 167h23l12 12v31h-35Z" fill="#22321f"/><path d="M193 167v13h12m-27 9h18m-18 9h10"/>
   <text x="221" y="199" font-size="22" fill="white" stroke="none">incidente.txt</text>
  </g>
  <g class="result-stage">
   <rect x="331" y="27" width="244" height="109" rx="13" fill="#0d1a11"/>
   <text x="351" y="64" font-size="19" stroke="none" fill="#fff">$ ls ~/notas</text>
   <text x="351" y="105" font-size="20" stroke="none" fill="currentColor">incidente.txt</text>
   <path d="M471 137v53h-95m7-7-7 7 7 7" stroke-dasharray="5 6"/>
  </g>
 </svg>`;
}
function commandFrames(command,key,index){
 const lines=command.split('\n');
 if(lines.length===1)return Array(3).fill(command);
 if(key==='otel'&&index===5)return [lines.slice(0,4),lines.slice(4,8),lines.slice(8)].map(group=>group.join('\n'));
 const groups={
  linux:{2:[1,2],4:[1,2],9:[1,1],19:[1,3]},
  docker:{5:[2,3],6:[2,3]},
  git:{1:[0,1],4:[0,1],6:[0,1],13:[0,1],17:[2,4],19:[0,1],21:[2,4]},
  otel:{3:[1,2]}
 };
 const [a,b]=groups[key]?.[index]||[1,2];
 return [lines.slice(0,a),lines.slice(a,b),lines.slice(b)].map((group,i)=>group.join('\n')||lines[i===0?0:lines.length-1]);
}
window.mountLessonMotion=function(root,key,title,mode,name,lesson){
 const story=lesson&&window.lessonStories?.[key]?.[lesson.index];
 const commands=story&&commandFrames(lesson.command,key,lesson.index);
 const recipe=story&&key==='docker'&&lesson.index===2;
 const photo=story&&key==='git'&&[6,7].includes(lesson.index);
 const meters=story&&key==='linux'&&({
   13:[['Disco inteiro','20G',1],['Espaço usado','8G · 40%',.4],['Logs da loja','320M · ≈ 1,6%',.016]],
   14:[['Memória física','2,0 GiB',1],['Livre','1,0 GiB',.5],['Disponível (inclui livre)','1,4 GiB',.7]]
 })[lesson.index];
 const tree=story&&key==='linux'&&lesson.index===3;

 root.disposeMotion?.();
 if(key==='docker'&&title.startsWith('Git:'))key='git';
 let phase=0,timer,playing=false,observer;
 const p=planFor(key,title),preference=matchMedia('(prefers-reduced-motion: reduce)');
 let reduce=preference.matches;
 if(mode)destination(p,mode,name);
 else if(key==='otel'&&/separ|duplic|fan.out/i.test(title))p.route=/separ/i.test(title)?'split':'fanout';
 if(story){
   p.art=story.art;
   p.package=key==='docker'&&[1,3].includes(lesson.index);
   p.title=story.heading;
   p.nodes=story.frames.map(([label,note])=>['',label,note]);
   p.captions=story.frames.map(frame=>frame[2]);
 }
 root.className='lesson-motion';root.dataset.module=key;root.innerHTML=`<div class="motion-head"><div><span class="eyebrow">VISUALIZE O CONCEITO</span><h3>${p.title}</h3></div><span class="motion-counter"></span></div><div class="motion-scene" aria-hidden="true">${meters?meterScene(meters):recipe?dockerfileScene():photo?snapshotScene():tree?folderScene():scene(key,p,title)}</div><p class="motion-caption" aria-live="polite"></p><div class="motion-controls"><button type="button" data-motion="play">Assistir explicação</button><button type="button" data-motion="next">Próximo quadro →</button><button type="button" data-motion="reset">Reiniciar</button></div>`;
 const caption=root.querySelector('.motion-caption');
 if(story){
   if(story.definition){const intro=document.createElement('p');intro.className='story-intro';intro.textContent=story.definition;root.querySelector('.motion-head').after(intro);}
   caption.insertAdjacentHTML('beforebegin','<div class="story-tabs">'+story.frames.map(([label],i)=>`<button type="button" data-motion="jump" data-index="${i}"><small>0${i+1}</small> ${label}</button>`).join('')+'</div><pre class="story-command"></pre>');
 }
 const tracePanel=story&&key==='otel'&&window.traceExplorer(root,lesson.index,reduce);
 const show=()=>{
 if(story){
   const canvas=root.querySelector('.motion-scene');
   if(tracePanel)tracePanel(phase);
   else {
     const drawing=window.lessonStage.draw(lesson.course,lesson.index,phase,story);
     if(drawing)canvas.innerHTML=drawing;
   }

   root.querySelectorAll('[data-motion=jump]').forEach((b,i)=>b.setAttribute('aria-pressed',String(phase===i)));
   const line=root.querySelector('.story-command');
   line.textContent=commands[phase];
   if(!reduce)for(const el of [line,caption])el.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:350});
 }
 root.querySelector('.motion-counter').textContent=`0${phase+1} / 03`;root.querySelector('.motion-caption').textContent=p.captions[phase];root.dataset.phase=phase;
 root.querySelectorAll('.concept-node').forEach((node,i)=>node.classList.toggle('lit',i<=phase));};
 if(root.closest('#demo-docker')){
   root.setHomePhase=n=>{phase=n;show();};
   root.querySelector('.motion-caption').setAttribute('aria-live','off');
 }
 const playButton=root.querySelector('[data-motion=play]');
 const canvas=root.querySelector('.motion-scene');
 if(story)canvas.after(root.querySelector('.motion-controls'));
 const duration=story?8000:4300;
 let remaining=duration,due=0,single=false,paused=false,disposed=false;
 let frozen=[];
 function label(){
   playButton.textContent=reduce?'Avançar sem animação':playing?'Pausar':paused?'Continuar':'Assistir explicação';
   root.querySelector('[data-motion=next]').hidden=reduce;
 }
 function stop(){
   clearTimeout(timer);
   playing=paused=false;
   for(const animation of frozen)if(animation.playState==='paused')animation.play();
   frozen=[];
   root.classList.remove('is-playing','is-paused');
   label();
 }
 function pause(){
   if(!playing)return;
   clearTimeout(timer);
   remaining=Math.max(0,due-performance.now());
   playing=false;
   paused=true;
   frozen=root.getAnimations({subtree:true}).filter(a=>a.playState==='running');
   frozen.forEach(a=>a.pause());
   root.classList.replace('is-playing','is-paused');
   label();
 }
 function schedule(){
   due=performance.now()+remaining;
   timer=setTimeout(()=>{
     if(single||phase===2){stop();return;}
     phase++;
     show();
     remaining=duration;
     schedule();
   },remaining);
 }
 function play(singleFrame){
   if(disposed||reduce)return;
   if(!paused){
     single=singleFrame;
     remaining=duration;
     root.classList.add('is-playing');
   }else{
     root.classList.replace('is-paused','is-playing');
     frozen.forEach(a=>a.play());
     frozen=[];
   }
   playing=true;
   paused=false;
   label();
   schedule();
 }
 const cancelForTrace=e=>{
   if(!e.target.closest('[data-span],[data-fault]'))return;
   observer?.disconnect();
   stop();
 };
 root.addEventListener('click',cancelForTrace,true);
 root.onclick=e=>{
   const b=e.target.closest('[data-motion]');
   if(!b)return;
   observer?.disconnect();
   const action=b.dataset.motion;
   if(action==='play'){
     if(playing){pause();return;}
     if(paused){play(single);return;}
     if(reduce){phase=(phase+1)%3;show();return;}
     if(phase===2)phase=0;
     show();
     play(false);
     return;
   }
   stop();
   phase=action==='jump'?Number(b.dataset.index):action==='reset'?0:(phase+1)%3;
   show();
   if(story&&!reduce&&action!=='reset')play(true);
 };
 function updatePreference(){
   reduce=preference.matches;
   observer?.disconnect();
   stop();
   show();
 }
 const onVisibility=()=>{if(document.hidden)pause();};
 document.addEventListener('visibilitychange',onVisibility);
 preference.addEventListener('change',updatePreference);
 label();
 show();
 root.disposeMotion=()=>{
   disposed=true;
   observer?.disconnect();
   root.removeEventListener('click',cancelForTrace,true);
   document.removeEventListener('visibilitychange',onVisibility);
   preference.removeEventListener('change',updatePreference);
   stop();
 };
 if(!reduce&&root.closest('.step-content')){
   observer=new IntersectionObserver(([entry])=>{
     if(!disposed&&!reduce&&!document.hidden&&entry.isIntersecting&&entry.intersectionRatio>=.35){
       observer.disconnect();
       if(!playing&&!paused)playButton.click();
     }
   },{threshold:.35});
   observer.observe(canvas);
 }
 return root.disposeMotion;
};
if(document.querySelector('#step-description')){
 const section=document.createElement('section');
 document.querySelector('#step-description').after(section);
 const previous=window.renderWorkbench;
 window.renderWorkbench=function(){
   previous?.();
   const [title,,command]=curriculum[moduleKey].steps[current];
   const mode=command.match(/node otel\/lab.mjs (\w+)/)?.[1];
   window.mountLessonMotion(section,moduleKey,title,mode,title.replace(/^(Enviar métricas ao |Investigar traces no |Exportar para )/,''),{index:current,command,course:moduleKey});
 };
 window.renderWorkbench();

}
const dockerHome=document.querySelector('#demo-docker .course-stage');
if(dockerHome){
 const intro=document.createElement('section');
 dockerHome.prepend(intro);
 window.mountLessonMotion(intro,'docker','Imagem');
}
})();
