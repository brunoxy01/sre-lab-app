(() => {
 const {accent,ink,muted,good,bad,blue,t,box,dot,path,anim,flow,win,list,terminal,chart,scenes}=window.lessonStage;
 function files(i,p){
   const names=i===2?['/','opt','loja']:i===18?['/opt','loja','config.yml']:['/','home','~'];
   return win(20,12,560,246,i===18?'Busca por arquivos':'Sistema de arquivos')+
     names.map((name,j)=>{
       const x=56+j*62,y=73+j*54;
       const active=i===2?(p===2?1:2):p;
       return (j?path('M'+(x-43)+' '+(y-21)+'v36h38','#597174'): '')+
        anim('rise',(i===18&&j===2?box(x,y,25,34,'#a9d7f5'):path('M'+x+' '+y+'h17l6 6h20v26h-43Z',accent)+box(x+1,y+11,41,20,'#374a26'))+
        t(x+58,y+24,name,j===active?accent:ink,21),.38*j)+
        (j===active?anim('breathe',t(496,y+24,i===18?'find':'← aqui',accent,17,'middle')):'');
     }).join('');
 }
 function logs(i,p){
   const rows=['10:00:00   INFO      starting checkout','10:00:01   ERROR  permission denied','10:00:02   INFO      retry scheduled','10:05:00   INFO      config loaded'];
   if(i===4&&p>0)return win(20,12,560,246,'grep ERROR · app.log')+
     rows.slice(0,3).map((s,j)=>anim(j===1?'pop':'rise',t(48,101+j*49,s,j===1?bad:'#536463',20),j*.2)).join('')+
     box(35,124,532,39,'none',bad)+t(53,243,p===1?'1 linha encontrada':'arquivo → config.yml',accent);
   return terminal(i===11?'journalctl · loja.service':'app.log',rows,i===4?2:i===11?[0,1,3][p]:p)+
     anim('sweep',path('M34 155H566',accent,1));
 }
 function network(i,p){
   const [left,right,query,response]=({
    9:['curl','loja','GET /health','200 OK'],
    15:['Cliente',':8080','TCP','LISTEN · node'],
    16:['getent','hosts','db','172.18.0.3']
   })[i];
   return t(300,42,query,accent,24,'middle')+flow('M133 110H466',blue)+flow('M466 158H133',good)+
    [left,right].map((s,j)=>box(16+j*449,76,118,121,'#172526','#62817c')+
     [0,1,2].map(a=>box(34+j*449,89+a*20,81,15,'#304842')+anim('breathe',dot(45+j*449,96+a*20,4,good),a*.3)).join('')+t(75+j*449,177,s,ink,18,'middle')).join('')+
    anim('packet',box(279,95,42,29,blue,'none',5)+path('M280 96l20 15 20-15','#103537'))+
    anim('rise',t(300,235,p?response:'consulta em andamento',good,22,'middle'),.7);
 }
 scenes.linux=(i,p)=>{
   if([0,2,18].includes(i))return files(i,p);
   if(i===1)return terminal('ls -la · diretório pessoal',['drwxr-xr-x     projeto/','drwxr-xr-x     .','drwxr-xr-x     ..','-rw-r--r--       .profile'],[0,1,3][p]);
   if([4,10,11].includes(i))return logs(i,p);
   if(i===5)return win(20,12,560,246,'config.yml · '+['600','600','640'][p])+
     ['root',p?'app':'root','outros'].map((name,j)=>{
       const x=120+j*179,allow=j===0||j===1&&p===2;
       return anim('pop',dot(x,102,22,allow?good:'#4d585b')+box(x-37,129,74,27,allow?good:'#4d585b','none',13),j*.3)+
       t(x,184,name,ink,19,'middle')+anim('rise',t(x,224,['rw-',p===2?'r--':'---','---'][j],allow?good:muted,27,'middle'),j*.25);
     }).join('');
   if(i===6||i===7)return win(18,12,564,246,i===6?'APT · baixar índices':'APT · instalar curl')+
    (i===6?['InRelease','Packages','Traduções']:['libcurl','curl','curl --version']).map((s,j)=>t(42,94+j*48,s)+
      box(208,78+j*48,270,16,'#31413e')+anim('grow',box(208,78+j*48,270,16,j<=p?accent:'#699393'),j*.52)+
      anim('rise',t(500,94+j*48,j<=p?'OK':'…',good),j*.52+.6)).join('')+t(44,237,i===6?'Programas instalados · sem alteração':'Ferramenta disponível no shell',muted,17);
   if(i===8)return win(20,12,560,246,'systemd · loja.service')+
    anim('breathe',dot(108,142,45,[bad,accent,good][p]))+dot(108,142,30,'#101a1c')+
    t(190,126,['failed','reiniciando','active'][p],[bad,accent,good][p],32)+
    t(190,168,['config.yml · acesso negado','carregando configuração','ouvindo na porta 8080'][p])+
    anim('grow',path(p===2?'M48 219h116l19-28 24 50 18-22h302':'M48 219H540',p===0?bad:good,3));
   if([9,15,16].includes(i))return network(i,p);
   if(i===12)return terminal('Processos · ps aux',['USER         PID          CPU       COMANDO','shell          120          0.1%       bash','app            420          4.2%       node','/opt/loja/server.js'],[0,2,3][p]);
   if(i===17)return win(18,12,564,246,'Variáveis do shell')+t(48,101,'APP_ENV')+
    anim('pop',box(208,71,173,42,'#243d2c')+t(296,100,p?'staging':'lab',accent,21,'middle'))+
    (p?flow('M296 114V178',good)+anim('rise',t(296,215,p===2?'printenv → staging':'processo filho',ink,22,'middle'),.8):'');
   if(i===19)return terminal('Incidente · registro de evidências',['01     loja.service    /   estado atual','02     journal            /   último erro','03     disco               /   40% em uso','04     GET /health   /   teste final'],[0,1,3][p]);
   return ''; // folder creation and storage meters have their own animations
 };
})();
