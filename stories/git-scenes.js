(() => {
 const {accent,ink,muted,good,bad,blue,t,box,dot,path,anim,flow,win,list,terminal,chart,scenes}=window.lessonStage;
 function graph(i,p){
   if(i===4){
     return t(300,34,'Uma branch aponta para um commit',ink,21,'middle')+
       flow('M92 143H305',good)+dot(92,143,12,good)+dot(305,143,12,good)+
       path('M305 132V100',good)+t(305,82,p?'main':'HEAD → main',good,19,'middle')+
       t(92,186,'7ad',muted,17,'middle')+t(305,186,'f4b',ink,17,'middle')+
       (p?anim('rise',path('M317 143H414')+box(414,100,161,86,'#241e34',accent)+
         t(495,133,'HEAD → feat/',accent,17,'middle')+t(495,162,'coffee-notes',accent,17,'middle')):'')+
       anim('rise',t(300,238,['Antes da criação','As duas branches apontam para f4b','M catalog.mjs · edição sem commit'][p],ink,18,'middle'));
   }
   if(i===19||i===23||i===13){
     const undo=i===23;
     const fetch=i===13;
     const names=undo?['Base','Mudança','Revert']:['7ad','f4b','91e'];
     const local=!undo&&!fetch&&p===2?510:93;
     const remote=fetch&&p===0?93:510;
     return t(300,36,undo?'Reverter sem apagar commits':fetch?'Atualizar as referências remotas':'Avançar sem criar outro merge',ink,21,'middle')+
       flow('M93 136H'+(undo&&p<2?301:510),good)+names.map((name,j)=>{
         const x=93+j*208;
         if(undo&&j===2&&p<2)return '';
         return anim('pop',dot(x,136,14,undo&&j===1?bad:good)+t(x,181,name,ink,18,'middle'),j*.28);
       }).join('')+
       (undo?anim('rise',t(300,92,['Commit a desfazer','Área de trabalho limpa?','Novo commit inverso'][p],accent,19,'middle')+t(300,231,['git log --oneline -5','git status','Mudança compensada · histórico preservado'][p],ink,18,'middle')):
         anim('rise',path('M'+local+' 120V94',accent)+t(local,79,'main local',accent,17,'middle'))+
         anim('rise',path('M'+remote+' 193v20',good)+t(remote,239,'origin/main',good,17,'middle'),.4)+
         t(300,222,fetch?['Antes do fetch','git fetch origin','main não mudou'][p]:['Depois do merge','git switch main','pull --ff-only'][p],muted,17,'middle'));
   }
   if(i===10)return win(15,12,570,246,'git push -u origin feat/coffee-notes')+
      ['Local','Seu fork'].map((label,j)=>{
        const x=j?465:135;
        return box(x-103,78,206,103,'#18212b',j?good:accent)+
         t(x,110,label,ink,19,'middle')+t(x,145,!j||p?'feat/coffee-notes':'origin',j?good:accent,17,'middle')+
         t(x,168,!j||p?'b2':'main',muted,16,'middle');
      }).join('')+(p?flow('M238 129H360'):'')+
      anim('rise',t(300,230,['Confira o proprietário do fork','Envio da branch ao remoto','Upstream → origin/feat/coffee-notes'][p],ink,19,'middle'));
   const pr=i===11;
   return t(300,33,pr?'Pull request · a partir do ancestral comum':'Histórico · siga as linhas até o pai',ink,20,'middle')+
    t(279,203,'main',good)+flow('M50 162H282',good)+
    [50,160,282].map((x,j)=>anim('pop',dot(x,162,11,good),j*.35)).join('')+
    flow('M160 162C200 162 185 83 251 83H404')+
    t(327,65,'feat/coffee-notes',accent,17,'middle')+
    [272,404].map((x,j)=>anim('pop',dot(x,83,12)+t(x,119,['a1','b2'][j],ink,17,'middle'),1+j*.55)).join('')+
    anim('breathe',dot(...(pr?[[282,162],[160,162],[404,83]]:[[404,83],[272,83],[282,162]])[p],18,'#ffffff66'))+
    t(300,245,(pr?['Base · main','Ponto de partida das mudanças','Alterações propostas até b2']:['Última revisão · b2','O pai de b2 é a1','Duas branches com um ancestral comum'])[p],ink,18,'middle');
 }
 function runner(i,p){
   const jobs={
     15:['Servidor temporário','Validar carrinho e frete','Conferir respostas HTTP'],
     16:['Evento · pull_request','Runner · ubuntu-latest','node verify-coffee.mjs'],
     17:['Copiar coffee-ci.yml','Commit do workflow','Evento no GitHub'],
     18:['Ler a primeira falha','Reproduzir o teste','Testar a correção'],
     20:['Disparo manual','Empacotar _site','Publicar artefato'],
     21:['Branch de publicação','Revisão em main','Run workflow'],
     22:['Hash da revisão','Comparar com o run','Validar URL do Pages']
   }[i];
   return win(16,12,568,246,i===15?'Teste local':'GitHub Actions · cafeteria')+
     flow('M65 85V210')+jobs.map((job,j)=>{
       const c=i===18&&j===0?bad:j<=p?good:muted,y=91+j*58;
       return anim('pop',dot(65,y,14,c)+t(65,y+6,i===18&&!j?'×':j<=p?'✓':'·','#071414',20,'middle'),j*.42)+
        t(97,y+6,job,c,18)+anim('grow',box(97,y+16,j<=p?404:95,4,c),j*.42);
     }).join('');
 }
 scenes.git=(i,p)=>{
   if([4,8,10,11,13,19,23].includes(i))return graph(i,p);
   if(i>=15)return runner(i,p);
   if(i===0)return terminal('Git local',['$ git --version','git version 2.x','Instalação local confirmada','GitHub remoto · não consultado'],[0,1,3][p]);
   if(i===1)return win(17,12,566,246,'GitHub · fork')+flow('M130 133H467')+
     [116,479].map((x,j)=>anim('pop',box(x-80,80,160,106,'#251e30',accent)+t(x,123,j?'Seu fork':'Original',ink,20,'middle')+t(x,158,'sre-lab-app',muted,17,'middle'),j*.65)).join('')+
     anim('packet',box(279,111,42,47,blue)+path('M286 126h27m-27 10h17','#0d2738'))+
     t(300,233,['Criar a cópia','origin → sua conta','main · cópia local'][p],ink,18,'middle');
   if(i===2)return win(15,12,570,246,'Assinatura do autor')+dot(115,122,32,accent)+box(58,164,114,58,accent,'none',26)+
     anim('rise',t(209,106,'user.name',muted)+t(209,137,'Seu Nome',ink,24))+
     (p?anim('rise',t(209,181,'user.email',muted)+t(209,210,'endereço de privacidade',blue,19),.75):'')+(p===2?anim('pop',t(490,112,'✓',good,39)): '');
   if(i===3)return win(18,12,564,246,'Estado do catálogo · exemplo de edição')+
     ['Arquivo','Índice','HEAD'].map((label,j)=>{
       const x=120+j*178;
       return anim('pop',box(x-76,80,152,102,'#1f202e',p===j?accent:muted)+t(x,119,label,ink,18,'middle')+t(x,160,j<=p?'v2':'v1',j<=p?good:muted,23,'middle'),j*.3);
     }).join('')+t(300,229,['Edição local','Depois de git add','Após commit · status limpo'][p],ink,19,'middle');
   if(i===5||i===12||i===14){
     if(i===14)return terminal(['Conflito · git status','Duas versões em disputa','Exemplo de resolução manual'][p],[
       ['both modified: coffee/catalog.mjs','Integração interrompida'],
       ['HEAD → castanhas','Outra branch → castanhas tostadas','Escolha o conteúdo com a equipe'],
       ['castanhas tostadas','Marcadores removidos','Teste e prepare o arquivo']
     ][p],p);
     return win(17,12,566,246,'Revisão · coffee/catalog.mjs')+
      t(47,90,i===12?'Sugestão da revisão':'@@ notas do café @@',muted)+
      [bad,good].map((c,j)=>anim('grow',box(42,109+j*49,516,40,j?'#162e27':'#351e23'))+
       anim('rise',t(54,136+j*49,['− chocolate e castanhas','+ chocolate e castanhas tostadas'][j],c,19),j*.55)).join('')+
      t(48,231,(i===12?['Leia o comentário da revisão','Ajuste o texto da mesma branch','Novo commit e push atualizam o PR']:['Comparar somente o catálogo','− texto anterior','+ nova descrição'])[p],muted,17);
   }
   if(i===9)return terminal('.gitignore · regras locais',['node_modules/    dependências','git check-ignore node_modules/','→ node_modules/','git status    arquivos ignorados omitidos'],[0,1,3][p]);
   return '';
 };
})();
