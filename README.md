# SRE Lab

Plataforma de aprendizado prático em português para Linux, Docker, OpenTelemetry e Git & GitHub. Este repositório contém o **protótipo de frontend**, atividades simuladas e a aplicação didática Bean & Byte com um servidor Node.js executável em Docker.

## Executar localmente

Requisito: Node.js com npm. O projeto foi verificado com Node.js 24.

```bash
git clone https://github.com/brunoxy01/sre-lab-app.git
cd sre-lab-app
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). O servidor escuta somente em `127.0.0.1`. Para encerrar, use `Ctrl+C`. Não há etapa de build; atualize o navegador após editar os arquivos.

O parser YAML usado pelo navegador está incluído em `assets/vendor/`. A instalação com `npm ci` restaura a versão fixada no lockfile para desenvolvimento.

## O que está disponível

| Módulo | Etapas | Conteúdo |
| --- | ---: | --- |
| Linux Foundations | 20 | Navegação, arquivos, permissões, logs, processos, serviços e investigação |
| Container Essentials | 17 | Imagens, containers, volumes, Compose, registry, Git e e-commerce |
| OpenTelemetry | 40 | Sinais, SDKs, Collector, YAML, métricas de infraestrutura e roteamento |
| Git & GitHub | 24 | Branches, commits, revisão, CI, deploy e reversão |

- Home responsiva com animações, topologia interativa e badges próprias.
- Login ilustrativo e portal com perfil, retomada das atividades e coleção de conquistas.
- Terminal Linux virtual com diretório e arquivos simulados persistidos no navegador.
- Editor YAML com parser local, indicação de erros e validação educativa de pipelines.
- Modelos para debug, hostmetrics, filelog, Datadog, Jaeger, Dynatrace, Grafana, Prometheus, separação de sinais e fan-out.
- E-commerce incorporado com carrinho, pagamento fictício, falha controlada e correlação entre logs e traces.
- Questionário final por módulo, pontuação e indicação dos assuntos a revisar.
- Checkout demonstrativo, sem cobrança ou coleta de dados bancários.

## Páginas

| Caminho | Função |
| --- | --- |
| `/` | Apresentação do SRE Lab |
| `/login.html` | Entrada ilustrativa e nome do perfil |
| `/portal.html` | Área do aluno |
| `/laboratorio.html?modulo=linux` | Atividades de Linux |
| `/laboratorio.html?modulo=docker` | Atividades de Docker |
| `/laboratorio.html?modulo=otel` | Atividades de OpenTelemetry |
| `/laboratorio.html?modulo=git` | Atividades de Git & GitHub |
| `/checkout.html` | Simulação de assinatura |

## Estrutura

```text
assets/                     Ícones e parser YAML distribuído com o frontend
index.html                  Home
login.html / portal.html    Entrada e área do aluno
laboratorio.html            Interface das atividades
curriculum*.js              Conteúdo e questões dos módulos
linux-simulator.js          Filesystem e comandos Linux simulados
collector-model.js          Modelos e validação educativa do Collector
observability-workbench.js  Editor YAML e roteamento simulado
backend-guides.js           Guias dos destinos de telemetria
shop-preview.js             E-commerce incorporado
assessment.js              Questionário e pontuação local
server.mjs                  Servidor estático de desenvolvimento
```

HTML, CSS e JavaScript sem framework de frontend. O servidor usa módulos nativos do Node.js. A dependência `js-yaml` está fixada em `package.json` e `package-lock.json`.

## Limites do protótipo

**Não é uma plataforma pronta para produção.** Login, assinatura, terminal e editor no navegador são demonstrativos. O site não cria máquinas automaticamente. O roteiro no Codespaces inicia containers reais e pode enviar dados externos quando o aluno executa os comandos e configura as credenciais.

O estado é salvo no `localStorage` do navegador, pode ser alterado pelo próprio usuário e não é sincronizado entre dispositivos. Pontuação local não comprova conclusão e não emite certificados. As badges são propostas próprias do SRE Lab, sem integração com Credly ou certificação de terceiros.

O validador YAML cobre as regras dos exercícios, não o schema completo de todas as versões do Collector. Uma integração real precisa validar a configuração com a distribuição escolhida e proteger endpoints e credenciais no backend. Não coloque tokens reais no editor, no código ou no Git.

Depoimentos fictícios estão identificados como exemplos de layout. Valores de planos são ilustrativos. Algumas fontes e imagens de documentação são carregadas de serviços externos.

## Validação e próximos passos

Consulte [VALIDACAO.txt](VALIDACAO.txt) para os fluxos verificados e seus limites. [DECISOES.txt](DECISOES.txt) registra a evolução das decisões de produto; entradas antigas descrevem versões anteriores. Este README descreve o estado atual.

Próximas etapas para produção incluem autenticação e autorização, persistência no servidor, isolamento e limites das sandboxes, pagamentos, validação confiável das atividades e emissão de credenciais públicas verificáveis.

## Assets e referências

- Ícones de tecnologias: [Simple Icons](https://simpleicons.org/). As marcas pertencem aos respectivos titulares e não indicam parceria.
- Parser YAML: [js-yaml](https://github.com/nodeca/js-yaml), com licença incluída em [assets/vendor/js-yaml-LICENSE.txt](assets/vendor/js-yaml-LICENSE.txt).
- Os guias de integração apontam para a documentação oficial de OpenTelemetry, Dynatrace, Grafana e Prometheus.
- Curso relacionado: [Formação OpenTelemetry](https://www.udemy.com/course/formacao-opentelemetry).

## Enviar alterações

```bash
git status
git add <arquivos-alterados>
git commit -m "Descreva a alteração"
git push origin main
```

Revise o diff antes de enviar. `node_modules`, arquivos `.env`, chaves e arquivos temporários são excluídos pelo `.gitignore`.


## Bean & Byte — cafeteria do laboratório

- Preview integrado: `/laboratorio.html?modulo=docker` → Abrir cafeteria.
- Loja completa: `/coffee/index.html`, com oito cafés, filtros, moagem, sacola persistente, entrega e checkout fictício.
- O preview estático executa o checkout no navegador. Nenhuma compra ou cobrança é real.
- Servidor didático: `node coffee/server.mjs` → http://localhost:8080.
- Docker: `docker compose up -d --build` → http://localhost:8080; encerre com `docker compose down`.
- API: `GET /api/health`, `GET /api/products`, `POST /api/checkout`, `GET /metrics`.
- Totais e itens são validados pelo servidor. Falha de pagamento é intencional, por requisição, para estudo. Pedidos não são persistidos; os contadores zeram ao reiniciar.
- O `trace_id` é um identificador didático de correlação. Não há SDK OTel ou exportação real de spans nesta aplicação ainda.
- Esta primeira arquitetura tem um serviço com frontend e API. Não representa os três serviços da animação conceitual da home.
- Testes: `node verify-coffee.mjs`.

## Hands-on no GitHub Codespaces

A configuração `.devcontainer/devcontainer.json` prepara Node.js 22, Docker-in-Docker e portas 3000, 8080, 9090 e 16686. O botão Iniciar Lab abre o repositório no GitHub Codespaces e carrega esses arquivos após o aluno confirmar a criação.

1. Conta pessoal GitHub é pré-requisito para a prática real (Linux simulado não exige conta).
2. [Criar Codespaces](https://codespaces.new/brunoxy01/sre-lab-app): confira conta pagadora, tipo de máquina, franquia e orçamento antes de confirmar.
3. Aguarde a preparação; na raiz do repositório, execute `docker compose up -d --build`.
4. Abra a porta 8080 em Ports, com visibilidade privada. Para a plataforma, `npm run dev` e porta 3000.
5. Ao terminar, `docker compose down` e **Stop codespace** no GitHub. Armazenamento continua contando enquanto o Codespace existir; exclua após salvar o trabalho.

[Documentação de criação](https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/setting-up-your-repository/facilitating-quick-creation-and-resumption-of-codespaces) · [Franquia e cobrança](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces).

O site não cria uma máquina automaticamente, não obtém tokens do aluno e não verifica conclusão no ambiente remoto. Autenticação, verificação remota e emissão de certificados continuam fora deste preview.

## Linux e feedback visual

As 20 etapas incluem contexto, evidência esperada, confusões comuns e links de referência. A comparação de distribuições cobre Ubuntu, Debian, Fedora, família RHEL, Arch e openSUSE. O simulador aceita `cat /etc/os-release`, preserva diretórios e interpreta os comandos suportados; não executa shell real. Comandos esperados aceitos disparam confetes CSS (sem movimento com prefers-reduced-motion). Terminais usam indicadores decorativos vermelho, amarelo e verde.

A revisão Docker muda o conteúdo e tem 17 etapas. O progresso da versão anterior é preservado em `srelab-docker-legacy-progress`; a nova prática começa separadamente para não aproveitar respostas antigas em perguntas novas.


## Jornada guiada e execução Linux

Docker oferece apresentação da cafeteria, oito conceitos com documentação oficial, botão Iniciar Lab, retomada de Codespaces e comandos copiáveis com evidências esperadas em cada etapa. A prática remota pode ser registrada por declaração do aluno e seguida da questão de entendimento; isso não valida remotamente uma máquina e não emite certificação.

No Linux, `sudo apt update` mostra uma sequência progressiva de consulta aos repositórios, índices e dependências. Registra a atualização dos índices localmente, sem instalar pacotes. `sudo apt upgrade` tem uma simulação separada de instalação; `apt list --upgradable` lista os três pacotes ilustrativos. A explicação final diferencia as operações. Navegar para outra etapa cancela o playback e libera o terminal. Preferência por movimento reduzido é respeitada.

Todos os módulos compartilham espaçamento ampliado entre parágrafos, itens de listas, blocos de comando, referências, botões e painéis expansíveis, inclusive no celular.

## Git & GitHub

Use um fork pessoal. Os modelos em examples/github ficam inativos até serem copiados para .github/workflows no fork. Coffee CI testa a cafeteria. Publicar cafeteria exige a configuração do Pages com GitHub Actions e disparo manual em main. Publica apenas arquivos estáticos e checkout simulado.

## OpenTelemetry no Codespaces

Use um Codespace separado ou pare o Compose anterior com `docker compose down` para liberar a porta 8080. Mantenha as portas privadas. Execute `node otel/lab.mjs debug`, abra 8080, simule uma compra e uma falha e confira `docker logs sre-coffee-otel-collector-1`. O SDK Node envia os três sinais via OTLP HTTP. Aguarde alguns segundos para os lotes.

Troque debug pelo nome do destino. Cada troca recria os serviços do projeto sre-coffee-otel. Configure segredos somente no Codespaces do repositório e reinicie o ambiente. Use dados fictícios. Os destinos externos podem cobrar pela ingestão.

| Modo | Destino e configuração |
| --- | --- |
| prometheus | Métricas locais na porta 9090. Consulte coffee_checkout_requests_total. |
| jaeger | Traces locais na porta 16686. Procure coffee-checkout. |
| datadog | DD_SITE e DD_API_KEY |
| dynatrace | DT_OTLP_ENDPOINT base HTTPS e DT_PLATFORM_TOKEN com permissões de ingestão |
| grafana | GRAFANA_OTLP_ENDPOINT base HTTPS e GRAFANA_OTLP_AUTH com o valor Base64 após Basic |
| split | Traces em Dynatrace, logs em Grafana e métricas em Prometheus |
| fanout | Traces e logs nos dois destinos e métricas em Prometheus |

Para split e fanout configure os segredos dos dois serviços. Encerre com `node otel/lab.mjs down` e pare o Codespace. Para testar o SDK sem conta externa, use `npm ci --prefix coffee` e `node verify-otel.mjs`. Para regenerar os YAML a partir do editor, execute `npm ci` e `node otel/models.mjs`.

## Animações da home

A prévia de GitHub em `/?demo=git` usa commits e eventos fictícios. As quatro demonstrações repetem a sequência enquanto estão em tela. Com redução de movimento ativa, o visitante pode iniciar a animação manualmente.

O ícone mark-github-24 em assets/github.svg vem de [GitHub Octicons](https://github.com/primer/octicons/blob/main/icons/mark-github-24.svg). Consulte a [licença MIT](assets/github-LICENSE.txt).

Com Chrome, playwright-core e o localhost na porta 3000, execute `node verify-home.mjs` para verificar os ciclos e a pausa, ou `node verify-movement.mjs` para verificar os quadros das aulas.
