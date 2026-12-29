(() => {
 const {accent,ink,muted,good,bad,blue,t,box,dot,path,anim,flow,win,list,terminal,chart,scenes}=window.lessonStage;
 function graph(i,p){
   if(i===19||i===23){
     const undo=i===23;
     const labels=undo?['Base','Mudança','Revert']:['main local','Revisão','origin/main'];
     return t(300,40,undo?'Reverter sem apagar commits':'Avançar sem criar outro merge',ink,21,'middle')+
       flow('M93 136H510',good)+labels.map((s,j)=>{
         const x=93+j*208;
         return anim('pop',dot(x,136,14,undo&&j===1?bad:good)+t(x,104,s,ink,18,'middle')+
           t(x,180,['7ad','f4b','91e'][j],muted,17,'middle'),j*.45);
       }).join('')+
       (undo?anim('rise',t(300,231,'+ alteração                  − alteração',accent,18,'middle')):anim('grow',path('M92 201H509l-13-7m13 7-13 7'))+t(300,241,'git pull --ff-only',accent,18,'middle'));
   }

   const branch=({4:'feat/coffee-notes',8:'histórico',10:'origin/feat',11:'PR #42',13:'origin/main',19:'merge',23:'revert'})[i];
   const title=({4:'Criar uma branch',8:'Commits e seus pais',10:'Publicar a branch',11:'Comparar com a base',13:'Atualizar referências',19:'Avançar a main',23:'Adicionar um commit inverso'})[i];
   return t(300,33,title,ink,22,'middle')+
    t(46,132,'main',good)+flow('M50 162H282',good)+
    [50,160,282].map((x,j)=>anim('pop',dot(x,162,11,good)+t(x,201,['7ad','f4b','91e'][j],muted,16,'middle'),j*.35)).join('')+
    flow('M160 162C200 162 185 83 251 83H404')+
    t(327,65,branch,accent,17,'middle')+
    [272,404].map((x,j)=>anim('pop',dot(x,83,12)+t(x,119,['a1','b2'][j],ink,17,'middle'),1+j*.55)).join('')+
    t(300,243,window.lessonStories.git[i].frames[p][1],ink,19,'middle');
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
   if(i===0)return terminal('Git local',['$ git --version','git version 2.x','Repositório local · disponível','GitHub remoto · não consultado'],[0,1,3][p]);
   if(i===1)return win(17,12,566,246,'GitHub · fork')+flow('M130 133H467')+
     [116,479].map((x,j)=>anim('pop',box(x-80,80,160,106,'#251e30',accent)+t(x,123,j?'Seu fork':'Original',ink,20,'middle')+t(x,158,'sre-lab-app',muted,17,'middle'),j*.65)).join('')+
     anim('packet',box(279,111,42,47,blue)+path('M286 126h27m-27 10h17','#0d2738'))+
     t(300,233,['Criar a cópia','origin → sua conta','main · cópia local'][p],ink,18,'middle');
   if(i===2)return win(15,12,570,246,'Assinatura do autor')+dot(115,122,32,accent)+box(58,164,114,58,accent,'none',26)+
     anim('rise',t(209,106,'user.name',muted)+t(209,137,'Seu Nome',ink,24))+
     anim('rise',t(209,181,'user.email',muted)+t(209,210,'endereço de privacidade',blue,19),.75);
   if(i===3)return terminal('git status · áreas',[' M    catalog.mjs     arquivo salvo','M     catalog.mjs     no índice','HEAD                       último commit','git status --short'],p);
   if(i===5||i===12||i===14){
     const conflict=i===14;
     return win(17,12,566,246,conflict?'Conflito · duas alterações':'Revisão · coffee/catalog.mjs')+
      t(47,90,conflict?'<<<<<<< HEAD':i===12?'Sugestão da revisão':'@@ notas do café @@',muted)+
      [bad,good].map((c,j)=>anim('grow',box(42,109+j*49,516,40,j?'#162e27':'#351e23'))+
       anim('rise',t(54,136+j*49,[conflict?'main     castanhas':'− chocolate e castanhas',conflict?'feat       castanhas tostadas':'+ chocolate e castanhas tostadas'][j],c,19),j*.55)).join('')+
      t(48,231,conflict?'Escolha o texto e teste o catálogo':p===2?'Revisar e preparar o arquivo':'Comparação de versões',muted,17);
   }
   if(i===9)return terminal('.gitignore · regras locais',['node_modules/    dependências','git check-ignore node_modules/','→ node_modules/','git status    arquivos ignorados omitidos'],[0,1,3][p]);
   return '';
 };
})();
