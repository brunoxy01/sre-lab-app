# SRE Lab

Plataforma de aprendizado prático em português para Linux, Docker, OpenTelemetry e SRE. Este repositório contém o **protótipo de frontend**, executado localmente, com atividades e ambientes simulados.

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
| Container Essentials | 14 | Imagens, containers, volumes, Compose, registry, Git e e-commerce |
| OpenTelemetry | 32 | Sinais, SDKs, Collector, YAML, métricas de infraestrutura e roteamento |
| Reliability Foundations | 8 | SLIs, SLOs, orçamento de erro e resposta a incidentes |

- Home responsiva com animações, topologia interativa e badges próprias.
- Login ilustrativo e portal com perfil, retomada das atividades e coleção de conquistas.
- Terminal Linux virtual com diretório e arquivos simulados persistidos no navegador.
- Editor YAML com parser local, indicação de erros e validação educativa de pipelines.
- Modelos para debug, hostmetrics, filelog, Dynatrace, Grafana, Prometheus, separação de sinais e fan-out.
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
| `/laboratorio.html?modulo=sre` | Atividades de SRE |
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

**Não é uma plataforma pronta para produção.** Login, assinatura, infraestrutura e envio de telemetria são demonstrativos. Nenhuma máquina ou container real é provisionado e nenhum Collector real é executado.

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
