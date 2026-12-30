(() => {
 const {accent,ink,muted,good,bad,blue,t,box,dot,path,anim,flow,win,list,terminal,chart,scenes}=window.lessonStage;
 function stack(title,layers,p){
   return t(300,33,title,ink,21,'middle')+layers.map((label,j)=>{
     const y=170-j*54;
     return anim('pop',path('M142 '+y+'l158 -34 158 34v26l-158 36-158-36Z',j===p?good:blue)+
       box(188,y-11,224,36,'#173447')+t(300,y+14,label,j===p?good:ink,19,'middle'),.45*j);
   }).join('');
 }
 function order(i,p){
   const failed=i===10&&p!==2;
   const health=i===7&&p<2;
   const c=failed?bad:good;
   return win(18,12,564,246,health?'GET /api/health':'coffee · pedido #42')+
     box(42,77,165,153,'#e7d7bb')+dot(124,130,43,'#b89e78')+box(152,120,25,25,'white')+
     dot(124,130,35,'#fff')+dot(124,130,28,'#874524')+anim('breathe',dot(124,130,15,'#f2cea4'))+
     t(125,205,'Bean & Byte','#382619',19,'middle')+
     anim('rise',t(237,102,health?'Verificar serviço':'POST /api/checkout',ink,20))+
     anim('grow',box(237,126,failed?305:148,14,c))+
     anim('rise',t(237,182,failed?'503 · timeout':health?'200 · saudável':'201 · aprovado',c,22),.8)+
     t(237,216,health?'Agora teste a compra':failed?'payment provider timeout':'payment approved',muted,17);
 }
 function volume(p){
   const volumeName=t(466,61,'coffee-data',good,21,'middle');
   const storage=box(350,77,231,115,'#142920',good,14)+volumeName+
     path('M365 96H565','#315046',1)+dot(366,87,3,good)+dot(377,87,3,good);
   const container=(label,inside)=>box(19,77,230,115,'#112738',accent,14)+
     t(134,61,label,accent,20,'middle')+path('M32 96H235','#325165',1)+dot(35,87,3,accent)+dot(46,87,3,accent)+
     t(134,132,'/dados',ink,19,'middle')+t(134,166,inside,accent,17,'middle');
   const receipt=box(371,110,188,67,'#234333',good,7)+t(465,138,'pedido-42',ink,20,'middle')+
     t(465,162,'arquivo salvo',good,16,'middle');
   if(!p)return t(300,37,'docker volume create',accent,20,'middle')+
     anim('pop',box(31,66,238,135,'#142920',good,15)+t(150,109,'coffee-data',good,23,'middle')+
       path('M56 126H244','#517663')+t(150,166,'Volume criado',ink,19,'middle'))+
     anim('rise',t(306,97,'inspect',accent,20)+t(306,137,'Driver = local')+t(306,175,'Name = coffee-data'),.6)+
     t(300,243,'Nenhum container conectado',muted,19,'middle');
   const reader=p===2;
   const sleeve=reader?container('Container B','cat → pedido-42'):container('Container A','echo pedido-42');
   const arrow=reader?'M340 134H259l11 -10m-11 10 11 10':'M258 134H340l-11 -10m11 10-11 10';
   return storage+'<g class="vol-host">'+sleeve+'</g>'+
     '<g class="vol-link">'+path(arrow,reader?good:blue,3)+
       t(300,117,reader?'lê':'salva',ink,16,'middle')+'</g>'+
     '<g class="vol-receipt">'+receipt+'</g>'+
     '<g class="vol-packet">'+box(284,152,32,24,ink,'none',3)+path('M290 159h19m-19 8h12','#20303c',2)+'</g>'+
     t(300,234,reader?'B encontra o pedido que A gravou':'A é removido. O arquivo permanece.',ink,20,'middle');
 }
 scenes.docker=(i,p)=>{
   if(i===0)return win(21,13,558,244,'docker version')+t(53,98,'Client',blue,22)+t(424,98,'Server',good,22)+
     flow('M117 118H468')+flow('M468 159H117',good)+anim('packet',box(271,103,58,29,blue)+t(300,124,'API','#07121a',16,'middle'))+
     t(300,223,['Docker CLI · comando local','Docker Engine · execução','Cliente e daemon conectados'][p],ink,20,'middle');
   if(i===1)return win(20,12,560,246,'Antes do build · exemplo')+
     [0,1].map(j=>{
       const x=40+j*268;
       return anim('rise',box(x,71,251,124,'#101e26',j===p||p===2?accent:'#344750')+
         t(x+126,109,j?'docker ps':'docker images',ink,20,'middle')+
         t(x+126,149,j?'0 containers':'0 imagens',accent,21,'middle')+
         t(x+126,177,j?'da cafeteria ativos':'da cafeteria',muted,16,'middle'),j*.35);
     }).join('')+t(300,232,['A imagem ainda não foi construída','Ainda não há um processo da loja','Build cria a imagem. Run inicia o container.'][p],ink,18,'middle');
   if(i===2||i===3)return '';
   if(i===7&&p===0)return terminal('docker compose ps',['SERVICE       STATUS       PORTS','coffee         running      8080:8080','health         healthy','Agora consulte /api/health'],1);
   if(i===4)return terminal('docker logs coffee',['Node.js · porta 8080','stdout   /    POST /api/checkout','order_id   /    018c0d','status      /    201 · aprovado'],[0,1,2][p]);
   if(i===5)return volume(p);
   if(i===6||i===16){
     const down=i===16;
     if(down){
       return win(17,12,566,246,'docker compose down')+
        anim('rise',t(48,93,'coffee',ink,20)+t(550,93,p===0?'parando…':'removido',p===0?accent:muted,20,'end'))+
        anim('rise',t(48,138,'Rede do projeto')+t(550,138,p?'removida':'aguardando',muted,18,'end'),.3)+
        anim('rise',t(48,184,'Porta da loja')+t(550,184,p?'liberada':'fechando',muted,18,'end'),.6)+
        anim('pop',t(300,227,p===2?'Ainda falta parar o Codespace':'O volume coffee-data permanece',good,19,'middle'),.9);
     }
     if(!p)return terminal('Liberar a porta 8080',['coffee · execução manual','docker stop coffee','docker rm coffee','8080 · disponível para o Compose'],3);
     return t(300,35,'compose.yaml',ink,23,'middle')+
       flow('M300 47v39')+box(71,85,458,125,'#10202a',blue)+
       anim('pop',box(92,104,169,87,'#223c4c')+t(176,155,'coffee',ink,23,'middle'))+
       flow('M260 145H360')+anim('rise',t(431,152,':8080',good,19,'middle'),.55)+
       t(300,245,p===1?'Subindo a loja':'Health check · OK',ink,19,'middle');
   }
   if(i===7||i===10)return order(i,p);
   if(i===8)return stack('node:24-alpine · download',['Alpine Linux','Node.js 24','cache local'],p);
   if(i===9)return win(20,12,560,246,'docker images · duas referências')+box(41,105,181,74,'#1b3442',blue)+t(131,150,'ID 8af3…',ink,22,'middle')+
     flow('M222 140Q272 140 306 94H351')+flow('M222 140Q272 140 306 193H351')+
     anim('rise',t(365,100,'bean-byte:v1',good,18))+
     anim('pop',t(365,199,'bean-byte:workshop',blue,17),.7);
   if(i===11)return chart('Checkout · duas tentativas',[['Pedidos','2',1],['Erros','1',.5],['Taxa de erro','50%',.5]],p);
   if(i===12)return chart('docker stats · amostra',[['CPU','12%',.12],['Memória','64 / 256 MiB',.25],['Rede · escala 1 MB','400 KB',.4]],p);
   if(i===13)return terminal('git status --short · exemplos',[
     'XY   arquivo',
     ' M   coffee/catalog.mjs  (edição local)',
     'M    coffee/catalog.mjs  (no índice)',
     'Sem saída = nenhuma mudança visível'],[0,1,3][p]);
   if(i===14)return terminal('coffee/catalog.mjs',['@@ notas sensoriais @@','− chocolate e castanhas','+ chocolate e castanhas tostadas','preço · sem mudança'],p);
   if(i===15)return terminal('git log -5 --oneline',['c409b3  notas sensoriais','87fe61  revisar frete','09a21e  ajustar checkout','bc671a  iniciar catálogo'],p);
 };
})();
