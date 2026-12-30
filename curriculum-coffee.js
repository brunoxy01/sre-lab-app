const coffeeCourse=window.labCurriculum.docker;
coffeeCourse.scenario='Você opera a Bean & Byte, uma cafeteria online. Empacote catálogo e checkout, execute a loja em Docker e investigue uma falha de pagamento. Pratique aqui no simulador ou use os mesmos comandos no seu Codespaces.';
const coffeeLessons=[
 ['Preparar o ambiente','Crie seu Codespaces pelo botão de pré-requisitos e aguarde o Docker iniciar. O terminal desta página é simulado; os comandos reais devem ser executados no terminal do Codespaces, na raiz do repositório.','docker version','Client: Docker CLI\nServer: Docker Engine'],
 ['Imagem e container','Imagem é o pacote com runtime, código e configuração inicial. Container é o processo isolado iniciado a partir dela. Liste imagens e containers: antes do build, a cafeteria ainda não aparece.','docker images\ndocker ps','Nenhuma imagem ou container da cafeteria iniciado ainda.'],
 ['Construir a cafeteria','Leia coffee/Dockerfile: FROM escolhe Node.js; COPY inclui o código; USER define o usuário sem privilégios; CMD inicia o servidor. O ponto final é o contexto do build.','docker build -t bean-byte:v1 -f coffee/Dockerfile .','Imagem bean-byte:v1 construída.'],
 ['Executar a cafeteria','-p 8080:8080 conecta a porta do host à porta do container. No Codespaces, abra a porta 8080 na aba Ports, mantendo a visibilidade privada. Explore o catálogo e faça uma compra fictícia.','docker run -d --name coffee -p 8080:8080 bean-byte:v1','Container coffee iniciado. Host :8080 → container :8080'],
 ['Logs do checkout','A aplicação escreve eventos JSON em stdout. Faça uma compra na cafeteria para gerar um evento. Nesta etapa, o trace_id ajuda a identificar o pedido. A exportação pelo SDK só é ativada na prática de OpenTelemetry com o Collector.','docker logs coffee','Bean & Byte disponível na porta 8080\nApós uma compra: payment approved'],
 ["Volumes e dados", "O que acontece com o pedido 42 quando o container que o gravou é removido? Use dois containers temporários separados da cafeteria. O primeiro grava um arquivo no volume coffee-data. O segundo tenta ler esse arquivo. A sacola da loja continua no navegador.", "docker volume create coffee-data\ndocker volume inspect coffee-data\ndocker run --rm -v coffee-data:/dados node:24-alpine sh -c 'echo pedido-42 > /dados/sre-pedido-42.txt'\ndocker run --rm -v coffee-data:/dados:ro node:24-alpine cat /dados/sre-pedido-42.txt", "coffee-data\nDriver: local\nContainer A removido após a escrita.\nSaída do container B: pedido-42"],
 ['Declarar com Compose','Remova o container manual para liberar a porta. O compose.yaml declara build, porta e limites do serviço coffee. Nesta versão, frontend e API estão no mesmo processo; não há banco de dados.','docker stop coffee\ndocker rm coffee\ndocker compose up -d --build\ndocker compose ps','coffee running / healthy\nLoja na porta 8080.'],
 ['Verificar saúde e jornada','Consulte a API e faça uma compra no navegador. Um healthcheck saudável indica que a aplicação responde, mas não garante que o pagamento conclui.','docker compose ps\ncurl http://localhost:8080/api/health','coffee healthy\n{"service":"bean-and-byte","status":"ok"}'],
 ['Baixar do registry','O registry distribui imagens. A base Node.js é baixada durante o build se necessário. Tags podem mudar; um digest identifica o conteúdo. Inspecione a imagem e suas camadas.','docker pull node:24-alpine\ndocker image inspect node:24-alpine','Imagem base disponível no cache local.'],
 ['Identificar uma versão','Adicione uma tag à imagem construída. Nenhum push é realizado nesta etapa. Publicar exigiria escolher um registry e autenticar com permissões adequadas.','docker tag bean-byte:v1 bean-byte:workshop\ndocker images','bean-byte v1\nbean-byte workshop'],
 ['Provocar uma falha','No checkout, expanda Laboratório de confiabilidade e ative o timeout. Faça uma compra: HTTP 503, evento ERROR e sacola preservada. Desative a falha e repita para comparar.','docker compose logs --tail 20 coffee','Procure payment provider timeout e depois payment approved.'],
 ['Métricas da aplicação','/metrics expõe contadores no formato Prometheus. Faça duas tentativas de compra e compare os valores. Esses números medem a jornada, não CPU ou memória.','curl http://localhost:8080/metrics','coffee_checkout_requests_total 2\ncoffee_checkout_errors_total 1\nExemplo: os valores reais dependem das suas compras.'],
 ['Inspecionar recursos','docker stats informa CPU, memória e tráfego do container. Compare recursos com erros de checkout: CPU baixa não impede um timeout de pagamento.','docker stats --no-stream','coffee: CPU / MEM / NET I/O. Os valores variam por ambiente.'],
 ['Encerrar seu laboratório','Encerre os containers e pare também o Codespaces no GitHub. Compose down não para a máquina do Codespaces. Um Codespace parado ainda usa armazenamento; excluir remove arquivos não enviados.','docker compose down','Serviço coffee encerrado. Pare o Codespaces no GitHub.']
];
const coffeeQuestions=[
 ['Quem executa os containers?',['Docker Engine','O navegador','O README'],0],
 ['O que é uma instância em execução?',['Uma tag','O Dockerfile','O container'],2],
 ['O que -f coffee/Dockerfile define?',['As instruções de build','A porta','O nome do container'],0],
 ['Qual porta foi publicada no host?',['3000','8080','443'],1],
 ['Como gerar um evento de checkout?',['Fazer uma compra na loja','Trocar a tag','Refazer o build'],0],
 ['Por que o container B consegue ler o pedido depois da remoção de A?',['A imagem Node guarda o pedido','O Docker mantém todos os containers ativos','Os dois montaram o mesmo volume coffee-data'],2],
 ['Por que remover o container anterior?',['Liberar a porta 8080','Apagar o código','Criar uma conta'],0],
 ['O healthcheck garante o pagamento?',['Sempre','Não, teste também a jornada','Só com HTTPS'],1],
 ['Qual comando baixa uma imagem?',['docker pull','docker logs','docker ps'],0],
 ['A tag adicional duplica necessariamente todas as camadas?',['Sim','Não, referências podem apontar à mesma imagem','Só no Linux'],1],
 ['O que evidencia a falha de pagamento?',['Container running','Build concluído','HTTP 503 e evento ERROR'],2],
 ['O que coffee_checkout_errors_total mede?',['Falhas acumuladas de checkout','Uso de memória','Tempo de build'],0],
 ['CPU baixa garante checkout saudável?',['Sim','Não, o pagamento ainda pode falhar','Só se não houver logs'],1],
 ['Compose down para também a máquina Codespaces?',['Sim','Somente em porta privada','Não, pare o Codespaces no GitHub'],2]
];
coffeeCourse.steps=coffeeLessons.map((lesson,i)=>[...lesson,...coffeeQuestions[i]]);

coffeeCourse.steps.splice(13,0,
 ['Git: saber o que mudou','Git registra versões do código; não é um registry de imagens. Antes de editar o catálogo, confira o estado da árvore de trabalho.','git status --short','Nenhuma saída quando não há mudanças.','O que git status mostra?',['Mudanças no repositório','Containers em execução','Métricas de CPU'],0],
 ['Git: comparar sua alteração','No Codespaces, edite uma nota sensorial em coffee/catalog.mjs, salve e veja o diff. Recarregue a loja após reconstruir a imagem para conferir a mudança. No simulador, a saída abaixo é apenas um exemplo.','git diff -- coffee/catalog.mjs','Exemplo de diff: alteração nas notas sensoriais de um café.','O que git diff permite revisar?',['Senhas do GitHub','Diferenças no código','Logs do pagamento'],1],
 ['Git: entender o histórico','Leia as últimas versões antes de investigar uma regressão. Um commit identifica uma revisão do código; a tag de imagem identifica uma referência no registry. Relacioná-los ajuda a saber o que está em produção.','git log -5 --oneline','Últimos cinco commits do repositório.','Qual evidência identifica uma revisão do código?',['Porta HTTP','Nome do aluno','Hash do commit'],2]
);
// Preserve previous course progress separately; old answers do not certify new lessons.
try {const key='srelab-practice-preview',all=JSON.parse(localStorage.getItem(key)||'{}');if(all&&typeof all==='object'&&!Array.isArray(all)&&all.docker&&all.docker.version!=='coffee-v1'){localStorage.setItem('srelab-docker-legacy-progress',JSON.stringify(all.docker));all.docker={done:[],current:0,version:'coffee-v1'};localStorage.setItem(key,JSON.stringify(all));}}catch{}
