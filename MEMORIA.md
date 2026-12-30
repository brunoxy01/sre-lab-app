# Memória do SRE Lab

## Ideia e decisões

Plataforma prática em português para quem opera sistemas. A ideia surgiu como complemento ao curso Formação OpenTelemetry da Udemy. O objetivo é praticar incidentes em uma loja fictícia, acertar os comandos e interpretar evidências. O ensino de observabilidade se concentra na instrumentação aberta e na entrega dos sinais. As telas e os produtos dos fornecedores são destinos de prática. Antes de monetizar, revisar as restrições profissionais e de compliance mencionadas pelo autor.

A visão comercial inclui licenças por tempo de acesso, portal, avaliação, badges por módulo e compartilhamento verificável. Hoje login e checkout da plataforma são ilustrativos. O progresso fica no navegador. Autenticação real, cobrança, certificação verificável, Credly e implantação de produção continuam pendentes. Depoimentos ilustrativos precisam ser substituídos por relatos autorizados antes da divulgação comercial.

A home escura usa a marca S/, textos animados, topologia, cartões por tecnologia e rotação de badges. O portal permite escolher módulos sem bloqueio e retomar etapas. O terminal local simula comandos. A cafeteria Bean & Byte permite investigar compras fictícias e falhas controladas. A prática real opcional usa a conta GitHub do aluno para evitar uma frota própria de máquinas.

## Marcos anteriores no Git

- 79904ba — cafeteria, Docker e jornada de Codespaces.
- d805dda e fe71c5a — distribuições apenas na introdução, explicações de Linux por exercício.
- dfef3d5 — Git & GitHub substituiu a trilha de SRE. O nome da plataforma foi mantido.
- c3ebcb6 — SDK Node, Collector, configurações de exportação e exemplos de CI e Pages para o fork do aluno.
- cb3049d — oito cenários de telemetria, totalizando 40 etapas de OpenTelemetry.
- 4101a38 — cenas SVG com controles e movimento reduzido. Total de 101 etapas entre Linux (20), Docker (17), OpenTelemetry (40) e Git (24). O teste local verificou os três sinais via receptor HTTP. Falta validar os containers em Codespaces e a ingestão externa.

## Continuidade

Registrar cada mudança funcional em commit próprio com este diário atualizado e enviar ao GitHub. Consultar git log -- MEMORIA.md para saber a revisão de cada entrada. Não registrar segredos nem credenciais. O README contém os comandos de execução e os limites técnicos.

### Registrar a origem e as decisões do SRE Lab

Histórico reconstruído das solicitações e do Git. Próximo objetivo: explicar cada conceito com um exemplo visual progressivo e a evidência esperada.

### Ilustrar os comandos das 20 aulas de Linux

Cada aula ganhou uma definição, três quadros navegáveis, comandos e explicações vinculadas. A árvore de notas e incidente.txt mostra mkdir, touch e ls em sequência. Verificação no Chrome em 390, 768 e 1280 px e revisão visual da criação de arquivos.

### Explicar as 24 aulas de Git com analogias e animar o snapshot

As etapas 7 e 8 mostram a foto original no índice e no commit enquanto outra edição fica na árvore de trabalho. Os demais roteiros cobrem do Git local à reversão de uma entrega. Teste em três larguras e inspeção da ilustração no Chrome.

### Mostrar o Dockerfile em camadas e ilustrar as 17 etapas de Docker

A receita do Dockerfile liga FROM, COPY, RUN e CMD à imagem da cafeteria. Uma cena separada ilustra o container em execução. Incluídas analogias por aula e conferidos os controles no Chrome em três larguras.

### Animar os desenhos de commits, merge, trunk-based, hotfix e SemVer

Quadro Git em movimento inspirado nas anotações do autor. O aluno controla os passos ou assiste à sequência. O exercício de versão parte de v1.10.22 e distingue feature de release. Testei todos os quadros em desktop e celular. Links diretos usam ?modulo=git&quadro=merge ou quadro=version.

### Relacionar os três sinais da cafeteria às 40 aulas de OpenTelemetry

Cada aula apresenta o conceito, uma analogia e três explicações com exemplos. No Chrome, os 303 quadros dos quatro cursos tinham comandos e legendas distintas por etapa nas larguras de 390, 768 e 1280 px. Verificados reprodução automática, pausa, oito modelos de destino e redirecionamento de SRE para Git.

### Acrescentar analogias de Linux e animar o uso de disco e memória

As 20 etapas de Linux conectam o conceito a uma situação cotidiana. Barras animadas na mesma escala comparam disco e logs, memória livre e disponível. Repetida a verificação dos 303 quadros em três larguras.

### Animar o caminho da requisição e permitir a inspeção dos spans

Dez aulas de OpenTelemetry usam um pedido simulado com três serviços. A linha do tempo mostra duração e sobreposição. O modo de propagação mostra trace ID, span ID e pai. O aluno alterna compra e timeout ou seleciona um span. Testados os dois resultados no desktop e celular.

### Desenhar métricas, lotes e rotas do Collector nas aulas de observabilidade

Adicionados gráficos de carga, amostras de memória e disco, YAML com foco no recuo, lotes e rotas por sinal. A seleção de destino também abre a cena da aula correspondente. Os gráficos são exemplos didáticos. Verificação em três larguras no Chrome.

### Animar no Linux os arquivos, permissões, filtros, pacotes e a rede

As cenas de Linux exibem exemplos visuais de navegação, seleção de linhas, grupos de acesso, consultas e andamento do APT. As telas representam cenários didáticos e não leem o estado atual do terminal. Controles e larguras testados no Chrome.

### Ilustrar o ciclo da cafeteria e do Docker

Adicionados exemplos animados de cliente e daemon, volume independente, Compose, checkout, cache, tags, métricas e histórico. Mantidos os desenhos do Dockerfile e da aplicação empacotada. Revisados os controles em três larguras.

### Visualizar o histórico, os diffs e os jobs de GitHub Actions

Novas cenas para revisão, branches, histórico, sincronização, reversão, testes e deploy. A verificação inicial de movimento reutilizou botões removidos pelo navegador e não confirmou a cobertura. O teste corrigido está documentado na entrada seguinte.

### Reproduzir quadros selecionados e testar cada etapa ativa no Chrome

O clique em um quadro anima apenas a seleção, preservando a opção de movimento reduzido. Corrigi a validação anterior. verify-movement.mjs consulta os botões atuais, confirma a etapa e o quadro ativos e compara propriedades visuais aos 100 e 1500 ms. Passaram 60 quadros de Linux, 51 de Docker, 72 de Git e 120 de OpenTelemetry. O teste exige Chrome, playwright-core e localhost:3000 ativo. A verificação separada de controles com movimento reduzido também passou nas três larguras.

### Corrigir navegação Linux e visualização do histórico Git

Revisão testada antes e depois. pwd usa o diretório do simulador e tail respeita a contagem. As cenas de Git distinguem criar branch, registrar alterações, enviar e reverter. Verificados 132 quadros de Linux e Git.

### Distinguir traces, métricas e logs e corrigir rotas do Collector

A animação de sinais mostra a contagem e o evento do pedido. Corrigidos o reset de timeout, propagação, exemplos YAML, scrape e destinos da aula 39. Verificados os 120 quadros e o fluxo de recuperação.

### Pausar as cenas no instante atual e sincronizar a prática de destino

Controles próximos à cena, pausa e retomada com tempo restante, preferência de movimento atualizada durante a sessão. Selecionar um destino abre a etapa correspondente com terminal e comandos alinhados. Separação dos comandos no roteiro de volume preparada para o exercício prático.

### Comprovar persistência com dois containers na aula Volumes e dados

A etapa 6 cria e inspeciona um volume, escreve um pedido com um container temporário e o lê com outro em modo somente leitura. Testado em Docker Desktop com volume temporário exclusivo e imagem node:24-alpine, saída pedido-42. Volume de teste removido. Simulador e comandos testados no Chrome em 390 e 1280 px. A loja continua separada do exercício.

### Alinhar as cenas do Docker ao inventário, à saúde da loja e ao encerramento

A etapa de inventário agora mostra as listas antes do build. A saúde da API e o pagamento são verificados separadamente, e o encerramento mostra a remoção da rede e a liberação da porta. verify-volumes.mjs testa os comandos, o visual e o desbloqueio da pergunta em desktop e celular. Confirmados os 303 quadros com verify-movement.mjs e os controles em três larguras.

### Repetir as demonstrações da home e animar commits e deploy no GitHub

O cartão de Git usa a marca GitHub da biblioteca Octicons e exibe atividade simulada. O playground mostra três commits, PR, revisão, testes, merge e publicação. As quatro demonstrações da home repetem enquanto visíveis, com pausa manual e movimento reduzido. Os controles do portal foram preservados.

### Conter a órbita das badges e testar os ciclos da home

A órbita rotativa excedia a largura móvel. Corrigido o recorte. verify-home.mjs verificou os quatro ciclos, pausa, retorno ao quadro inicial e ausência de rolagem horizontal em 390, 768 e 1280 px. Teste das 101 aulas também passou.
