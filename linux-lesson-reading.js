// Additional reading belongs to the matching Linux lesson only.
window.linuxLessonReading = [
  [
    'O que você está operando',
    'Quando você acessa um servidor Linux, normalmente encontra uma sessão de terminal em vez de uma área de trabalho com janelas. Isso permite administrar máquinas à distância, automatizar tarefas e repetir procedimentos. O terminal recebe o que você digita, enquanto o shell interpreta a instrução e inicia os programas necessários. Aprender essa separação ajuda a entender por que um comando pode existir em um ambiente e não em outro.',
    'O sistema de arquivos é organizado como uma árvore que começa em /. Cada arquivo e diretório tem uma posição nessa árvore. O diretório de trabalho é a referência usada para interpretar caminhos relativos: se você executar uma ação sem informar um caminho completo, ela geralmente será aplicada a partir dessa posição. Por isso, conhecer sua localização é o primeiro passo antes de criar, copiar ou alterar qualquer coisa.',
    'Imagine que você recebeu um chamado para corrigir a configuração da cafeteria. Antes de procurar o arquivo, execute pwd e leia a resposta. O objetivo não é decorar /home, mas perceber que a saída descreve o estado atual da sua sessão. Mais adiante, ao usar cd, esse estado mudará e pwd ajudará a confirmar a navegação.'
  ],
  [
    'Ler o ambiente antes de agir',
    'Uma listagem de diretório funciona como um inventário inicial. Ela permite descobrir quais arquivos existem e reconhecer pastas de configuração, scripts e registros. No Linux, nomes diferenciam maiúsculas de minúsculas: Config.yml e config.yml podem representar arquivos diferentes. Um nome iniciado por ponto costuma indicar uma configuração que não aparece na listagem simples de ls.',
    'Na saída longa, o primeiro caractere ajuda a reconhecer o tipo de entrada. Um d indica diretório; um hífen indica arquivo regular. Os caracteres seguintes descrevem permissões. Dono, grupo, tamanho e data fornecem outras pistas. Não é necessário memorizar tudo agora: comece relacionando cada linha a um item e identificando quem é responsável por ele.',
    'Em um atendimento real, você pode encontrar dois arquivos de configuração com nomes parecidos. Conferir a listagem e os detalhes evita editar o arquivo errado. Nesta etapa, observe .profile e a pasta projeto. Procure explicar por que um deles exige a opção -a para aparecer e como você distingue arquivo de diretório.'
  ],
  [
    'Navegar com intenção',
    'Um caminho absoluto começa com / e descreve a localização desde a raiz. Um caminho relativo depende do diretório em que você está. Essa diferença é importante quando você segue um procedimento: cd /opt/loja deve apontar para o mesmo lugar independentemente da posição inicial, enquanto cd loja só funciona quando existe uma pasta loja no diretório atual.',
    'O comando cd altera o diretório de trabalho do shell, não move arquivos. A referência .. significa diretório pai; em /opt/loja, voltar ao pai leva a /opt. Um cd bem-sucedido normalmente não imprime uma confirmação. A ausência de mensagem, portanto, não significa que nada aconteceu: use pwd para observar a mudança.',
    'Pense em um servidor com várias aplicações instaladas em /opt. Antes de executar um script, confirme que você entrou na aplicação correta. Nesta prática, acompanhe cada mudança de posição e compare os dois resultados de pwd. Se um caminho não existir, leia o erro e confira a localização antes de tentar outro comando.'
  ],
  [
    'Criar uma estrutura para suas evidências',
    'Diretórios agrupam arquivos relacionados. Durante uma investigação, separar anotações, saídas de comandos e configurações facilita encontrar as evidências depois. mkdir cria essa estrutura, mas não cria automaticamente arquivos dentro dela. Para criar notas/incidente.txt, primeiro você precisa garantir que a pasta notas existe; só então pode criar o arquivo.',
    'A opção -p é útil quando o caminho tem vários níveis. Ela cria os diretórios intermediários ausentes e permite repetir a criação de uma pasta já existente sem falhar apenas por esse motivo. Isso ajuda em procedimentos repetíveis. Ela não ignora todo tipo de problema: em uma máquina real, a operação ainda pode falhar por falta de permissão ou porque parte do caminho é um arquivo.',
    'Neste cenário, você vai preparar um lugar para registrar o incidente da cafeteria. Depois de criar a pasta, touch prepara um arquivo vazio. Nenhum desses comandos precisa imprimir uma mensagem de sucesso. A evidência está no resultado de ls: incidente.txt deve aparecer na pasta esperada. Antes de avançar, explique a diferença entre criar a pasta, criar o arquivo e verificar o resultado.'
  ],
  [
    'Transformar registros em pistas',
    'Logs são registros de acontecimentos, não diagnósticos completos. Uma mensagem de erro pode mostrar onde um problema apareceu sem revelar sua causa original. Por exemplo, uma tentativa de pagamento pode falhar porque a aplicação não conseguiu ler a própria configuração. O trabalho de investigação é relacionar os eventos e formular uma hipótese que possa ser verificada.',
    'tail ajuda a começar pelos registros mais recentes de um arquivo. grep reduz o volume de informação ao selecionar linhas com um padrão. Essas ferramentas se complementam: primeiro você identifica um erro e depois lê o contexto ao redor dele. Filtrar somente ERROR pode ocultar mensagens INFO que mostram uma inicialização, uma nova tentativa ou uma recuperação.',
    'Na cafeteria, procure permission denied e identifique o arquivo citado. A hipótese inicial é que o serviço não consegue ler config.yml. Ainda não reinicie a aplicação: a próxima etapa vai verificar quem pode acessar esse arquivo. Essa sequência mostra como uma mensagem de log orienta a próxima ação sem substituir a validação.'
  ],
  [
    'Dar acesso a quem precisa',
    'Linux separa as permissões de um arquivo em três grupos: proprietário, grupo associado e demais usuários. Isso permite que um processo leia sua configuração sem torná-la acessível a todos. Para arquivos regulares, leitura permite consultar o conteúdo, escrita permite modificá-lo e execução permite tentar executá-lo como programa, conforme o formato e o ambiente.',
    'No cenário da cafeteria, a configuração deve pertencer a root e estar associada ao grupo app. A permissão 640 permite ao proprietário ler e escrever e ao grupo apenas ler. chown define a identidade proprietária e o grupo; chmod define os acessos. São ajustes diferentes, e ambos precisam fazer sentido para a identidade com que o serviço é executado.',
    'Uma correção rápida com permissões excessivas pode esconder a falha e criar outra exposição. Prefira conceder apenas o acesso necessário e verificar o resultado. Nesta prática, compare a listagem antes e depois. Em um sistema real, também seria necessário verificar as permissões dos diretórios do caminho e outras políticas de acesso aplicadas ao processo.'
  ],
  [
    'Saber o que está disponível antes de atualizar',
    'O gerenciador de pacotes mantém informações sobre os programas disponíveis nos repositórios configurados. Esses índices incluem versões e relações de dependência. Com o tempo, o repositório pode receber correções enquanto a cópia local dessas informações permanece antiga. apt update consulta as fontes e renova esse catálogo local.',
    'Durante a execução, aparecem etapas como leitura das listas e construção da árvore de dependências. Elas fazem parte da preparação das informações. Não significam que as bibliotecas ou os programas instalados foram substituídos. A mensagem de pacotes atualizáveis indica que existem candidatos a uma operação posterior, e não que as atualizações já foram aplicadas.',
    'Para a cafeteria, imagine que você precisa instalar uma ferramenta de diagnóstico ou avaliar uma correção de segurança. Atualizar os índices ajuda o APT a conhecer as versões disponíveis. Depois, você decide entre instalar um pacote específico ou atualizar os já instalados. Nesta simulação, compare update, list --upgradable e upgrade e observe como cada operação tem uma finalidade própria.'
  ],
  [
    'Instalar ferramentas de forma controlada',
    'Um pacote reúne arquivos de um programa e informações usadas pelo gerenciador para instalá-lo, atualizá-lo e removê-lo. Alguns programas dependem de bibliotecas ou de outros pacotes. O gerenciador resolve essas relações e consulta as fontes configuradas, evitando que você tenha que montar manualmente cada dependência.',
    'Nesta etapa, a ferramenta escolhida é curl, um cliente que permite fazer requisições e observar respostas. Instalar curl não inicia a cafeteria nem corrige seus problemas. Ele amplia sua capacidade de investigar: depois da instalação, você pode consultar um endpoint sem depender da interface gráfica da aplicação.',
    'Em um servidor real, leia o resumo da operação e confirme quais pacotes serão adicionados ou alterados. A necessidade de sudo está ligada à mudança no sistema, não ao simples uso de curl depois de instalado. No laboratório, a instalação é simulada; o objetivo é reconhecer essa preparação e conectar a ferramenta ao diagnóstico que será feito em seguida.'
  ],
  [
    'Entender quem mantém a aplicação funcionando',
    'Um processo é um programa em execução. Um serviço normalmente tem um propósito contínuo, como atender requisições, e pode ser supervisionado por um gerenciador. Neste cenário, systemd conhece a unidade loja e permite consultar seu estado ou solicitar um reinício. O nome da unidade é uma referência operacional, diferente do PID de um processo específico.',
    'Reiniciar um serviço envolve interromper sua execução e iniciá-lo novamente. Isso pode fazer a aplicação reler uma configuração, mas também pode interromper trabalho em andamento. Se a causa da falha permanecer, o serviço pode voltar a falhar imediatamente. Por isso, reiniciar é uma ação que precisa estar ligada a uma hipótese e seguida de uma verificação.',
    'Você já encontrou um erro de acesso à configuração e ajustou as permissões. Agora faz sentido reiniciar a cafeteria e consultar seu estado. Observe se a unidade ficou ativa e, na próxima etapa, confirme a resposta HTTP. Estar ativo é uma evidência sobre o processo; atender corretamente o usuário exige olhar também para a aplicação.'
  ],
  [
    'Confirmar o resultado da correção',
    'Uma requisição HTTP produz um status, cabeçalhos e, quando aplicável, um corpo de resposta. Esses elementos ajudam a entender o resultado de uma chamada. A opção -i do curl inclui os cabeçalhos na saída. Assim você consegue observar tanto o status quanto o conteúdo retornado pelo endpoint de saúde.',
    'O significado de /health depende de como a aplicação foi implementada. Algumas rotas verificam apenas se o processo consegue responder; outras consultam dependências. Um retorno saudável não deve ser interpretado automaticamente como garantia de que todas as jornadas funcionam. É importante saber o que o teste cobre antes de usá-lo como evidência.',
    'Depois de ajustar permissões e reiniciar o serviço, consulte o endpoint da cafeteria. Compare esse resultado com a falha inicial: o processo voltou e agora responde? Em uma operação real, você complementaria a verificação com uma jornada representativa, como uma tentativa de checkout, antes de declarar a experiência do usuário recuperada.'
  ],
  [
    'Ler uma sequência de acontecimentos',
    'Um evento de log registra uma observação feita por algum componente. Horário, severidade, origem e mensagem ajudam a contextualizá-lo. INFO costuma descrever acontecimentos esperados, enquanto ERROR indica uma situação que o componente classificou como erro. A interpretação depende da aplicação: a palavra sozinha não informa a duração nem o impacto do problema.',
    'Ler o arquivo completo é útil quando ele é pequeno e você precisa reconstruir a sequência. Procure o que aconteceu antes do erro, se houve novas tentativas e se apareceu uma confirmação de recuperação. Em ambientes com muitas requisições, eventos de operações diferentes podem estar intercalados; identificadores de correlação ajudam a separar essas histórias.',
    'Na cafeteria, monte uma linha do tempo verbal: o serviço iniciou, encontrou uma falha, tentou novamente e depois mudou de comportamento? Essa leitura transforma linhas soltas em uma hipótese sobre a operação. Nesta etapa, o objetivo é entender o registro; mais adiante, OpenTelemetry ajudará a relacionar eventos entre componentes.'
  ],
  [
    'Investigar o histórico do serviço',
    'O journal reúne eventos recebidos pelo sistema de logging do systemd. Ele pode conter mensagens sobre o ciclo de vida de uma unidade e saídas de processos supervisionados. Isso ajuda a investigar situações em que o arquivo de log da aplicação não contém toda a história, como uma falha durante a inicialização.',
    'Filtrar por unidade evita misturar eventos de serviços sem relação com o incidente. Limitar a quantidade de registros facilita começar pela atividade recente. Ainda assim, uma janela curta pode deixar de fora o início da falha. Em uma investigação real, ajuste o período conforme a hora do alerta e a sequência de mudanças realizadas.',
    'Consulte os eventos da unidade loja e compare-os com app.log. O serviço tentou iniciar? Parou? Foi reiniciado após a correção? A combinação dessas fontes ajuda a distinguir um problema de supervisão ou inicialização de um erro ocorrido dentro de uma requisição da cafeteria.'
  ],
  [
    'Relacionar processos à aplicação',
    'Um servidor executa vários processos ao mesmo tempo: a aplicação, agentes de monitoramento, serviços do sistema e sessões de usuários. Uma listagem de processos ajuda a reconhecer quem está executando cada programa. O PID identifica uma instância naquele momento; ele pode mudar após um reinício e não deve ser tratado como identidade permanente do serviço.',
    'CPU e memória na listagem são pistas que precisam de contexto. Um valor alto pode ser esperado durante uma tarefa intensa, enquanto um processo com consumo baixo ainda pode estar esperando uma dependência que não responde. Uma fotografia isolada não descreve toda a evolução do comportamento.',
    'Localize o processo associado à cafeteria e leia seu comando e usuário. Compare essas informações com a unidade de serviço que você já consultou. Antes de qualquer ação sobre um processo real, confirme que ele é o alvo correto: nomes parecidos e vários workers podem tornar uma conclusão apressada perigosa.'
  ],
  [
    'Investigar capacidade e crescimento',
    'O espaço disponível pertence a um sistema de arquivos, não apenas a uma pasta. df mostra capacidade e utilização desse sistema. du estima o espaço ocupado pelos arquivos em um caminho. Usar os dois permite responder perguntas diferentes: quanto ainda cabe no disco e quais diretórios estão contribuindo para o consumo.',
    'Um diretório de logs pode crescer rapidamente durante uma falha com muitas tentativas. Esse crescimento é uma pista sobre o comportamento da aplicação e também pode causar novos problemas se o espaço se esgotar. Em um ambiente real, investigue retenção, rotação e frequência dos eventos antes de decidir uma limpeza.',
    'Compare o uso geral com o tamanho dos logs da cafeteria. Evite concluir que uma pasta é culpada só por parecer grande: observe o total e a evolução ao longo do tempo. Se df e du parecerem divergir, considere diferenças de escopo, permissões e arquivos removidos que ainda estejam abertos por processos.'
  ],
  [
    'Interpretar memória além do número livre',
    'Linux aproveita memória para acelerar acessos, por exemplo mantendo dados em cache. Por isso, uma quantidade pequena no campo free não indica necessariamente falta de memória para aplicações. Parte dessa memória pode ser recuperada quando necessário. O campo available oferece uma estimativa mais útil dessa margem.',
    'Pressão de memória deve ser avaliada considerando o comportamento do serviço e outras evidências. Reinícios, uso de swap e alterações de latência podem ajudar a compor a análise, mas nenhum número isolado explica a causa. Também é importante diferenciar recursos do host de limites aplicados a containers ou processos.',
    'Na prática, leia os campos retornados por free -h e explique por que available é diferente de total. Imagine que a cafeteria começou a responder lentamente: essa consulta seria uma pista sobre recursos, a ser comparada com processos, logs e a jornada de compra, e não uma conclusão automática de vazamento de memória.'
  ],
  [
    'Separar disponibilidade de rede e de aplicação',
    'Uma aplicação que atende por TCP precisa ter um processo escutando em uma porta. ss ajuda a observar essa condição. O endereço de escuta também importa: aceitar conexões apenas em loopback é diferente de escutar em outras interfaces. A visibilidade do processo associado pode depender das permissões do usuário.',
    'Encontrar uma porta aberta não garante que a aplicação processe requisições corretamente. O processo pode aceitar conexões e ainda falhar ao consultar um banco ou executar uma operação. Por outro lado, uma requisição pode falhar antes de chegar à aplicação por problemas de rota, publicação da porta ou filtragem de rede.',
    'Nesta etapa, confirme a porta 8080 e depois consulte /health com curl. A primeira observação mostra um ponto de escuta; a segunda mostra uma resposta HTTP. Essa ordem ajuda a delimitar a investigação e evita tratar todos os tipos de falha de conectividade como se fossem o mesmo problema.'
  ],
  [
    'Entender o primeiro passo de uma conexão',
    'Aplicações normalmente usam nomes para localizar dependências, como db, em vez de fixar um endereço IP no código. O sistema precisa resolver esse nome conforme as fontes configuradas. getent hosts consulta esse mecanismo; a resposta pode vir de DNS ou de outras fontes, como um arquivo local.',
    'A resolução bem-sucedida responde onde tentar a conexão, não se a dependência está pronta. Depois dela, ainda existem outras etapas: alcançar o endereço, conectar à porta, autenticar e executar a operação desejada. Separar essas etapas permite investigar o ponto de falha com mais precisão.',
    'Imagine que a cafeteria não consegue acessar o banco. Consultar db ajuda a verificar se o nome produz um endereço. Se produzir, a investigação pode continuar com conectividade e comportamento do serviço. Se não produzir, examine a configuração de resolução antes de alterar credenciais ou reiniciar o banco.'
  ],
  [
    'Configurar sem alterar o código',
    'Variáveis de ambiente transportam valores de configuração para processos. Isso permite executar o mesmo programa com escolhas diferentes, como o nome do ambiente ou um endpoint. Cada processo recebe um ambiente ao iniciar; mudar uma variável no seu shell não modifica automaticamente o ambiente de processos que já estão rodando.',
    'export marca a variável para ser disponibilizada aos processos filhos iniciados a partir daquela sessão. A sintaxe de atribuição não usa espaços em torno de =. printenv permite verificar o valor exportado. Essa consulta confirma a configuração da sessão, mas não que a aplicação utiliza a variável ou interpreta seu conteúdo como você espera.',
    'Defina APP_ENV como staging e consulte seu valor. Depois explique o que seria necessário para uma nova execução da cafeteria receber essa configuração. Em uma máquina real, a persistência e a origem das variáveis dependem de como o serviço é iniciado; valores sensíveis não devem ser copiados para logs ou capturas de tela.'
  ],
  [
    'Encontrar o arquivo certo e observar seus metadados',
    'Quando uma aplicação tem muitos arquivos, procurar manualmente por cada diretório se torna trabalhoso. find percorre uma árvore a partir de um caminho e aplica critérios. Nesta aula, o critério é o nome terminado em .yml. Delimitar a busca a /opt/loja mantém o exercício focado nos arquivos da aplicação.',
    'As aspas em "*.yml" fazem diferença: elas preservam o padrão para que find o interprete, em vez de permitir que o shell tente expandi-lo antecipadamente na pasta atual. Depois de localizar o arquivo, stat mostra propriedades como dono, permissões e horários. Esses metadados complementam a leitura do conteúdo.',
    'Antes de alterar a configuração da cafeteria, confirme o caminho encontrado e quem controla o arquivo. Um nome parecido em outra pasta pode ser apenas um exemplo ou uma cópia antiga. A combinação de localização e inspeção reduz a chance de mudar o arquivo errado e ajuda a registrar evidências da investigação.'
  ],
  [
    'Construir uma investigação que outra pessoa consiga acompanhar',
    'Investigar um incidente exige formular perguntas e escolher verificações que ajudem a respondê-las. Em vez de executar comandos sem relação, comece pelo sintoma: o serviço não inicia, não responde ou falha durante uma operação? Cada hipótese orienta uma próxima observação e deve poder ser revista quando os dados não a sustentam.',
    'Estado do serviço, logs, recursos e resposta HTTP mostram perspectivas diferentes. Correlacione as evidências e aplique uma mudança de cada vez quando possível. Depois, repita a verificação que demonstrava a falha. Essa comparação antes e depois é mais útil do que presumir recuperação apenas porque um comando terminou sem erro.',
    'Para fechar o cenário da cafeteria, descreva o sintoma, a evidência de acesso negado, a correção de permissão e o resultado após reiniciar. Registre também o que não foi verificado, como uma compra completa. O objetivo é produzir uma conclusão clara sobre o que foi recuperado e quais verificações ainda seriam necessárias em um ambiente real.'
  ]
];
