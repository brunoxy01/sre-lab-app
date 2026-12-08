// Educational virtual filesystem. Never executes commands on the host.
window.createLinuxSimulator=function(username){
const home='/home/'+username,key='srelab-linux-fs-'+username;
const initial={cwd:home,dirs:['/','/home',home,home+'/projeto','/opt','/opt/loja','/var','/var/log','/var/log/loja','/etc','/tmp'],files:{[home+'/.profile']:'# Perfil do usuário\nexport APP_ENV=lab','/opt/loja/config.yml':'port: 8080\ndatabase: db:5432','/var/log/loja/app.log':'2026-12-02T10:00:00Z INFO starting checkout\n2026-12-02T10:00:01Z ERROR permission denied: config.yml\n2026-12-02T10:00:02Z INFO retry scheduled'},mode:'600',group:'root',service:'failed',packages:[],env:{APP_ENV:'lab'}};
let fs=initial;try{const data=JSON.parse(localStorage.getItem(key));if(data&&Array.isArray(data.dirs)&&data.files&&typeof data.cwd==='string')fs={...initial,...data};}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(fs));}catch{}};
function resolve(path=home){path=path.replace(/^~(?=\/|$)/,home);const parts=(path.startsWith('/')?path:fs.cwd+'/'+path).split('/'),stack=[];for(const p of parts){if(p==='..')stack.pop();else if(p&&p!=='.')stack.push(p);}return '/'+stack.join('/');}
function run(command){const tokens=command.trim().match(/"[^"]*"|'[^']*'|\S+/g)||[];let args=tokens.map(t=>t.replace(/^(['"])(.*)\1$/,'$2'));if(args[0]==='sudo')args.shift();const [cmd,...a]=args;let out='',ok=true;const last=a.at(-1),path=resolve(last||'.'),file=fs.files[path];
switch(cmd){
case 'pwd':out=fs.cwd;break;
case 'whoami':out=username;break;
case 'cd':{const target=resolve(a[0]||home);if(fs.dirs.includes(target))fs.cwd=target;else{ok=false;out='cd: diretório não encontrado: '+target;}break;}
case 'ls':{const target=resolve(a.find(x=>!x.startsWith('-'))||'.'),long=a.some(x=>x.startsWith('-')&&x.includes('l')),all=a.some(x=>x.startsWith('-')&&x.includes('a'));if(fs.files[target]!==undefined){out=(long?'-rw-'+(fs.mode==='640'?'r-----':'------')+' root '+fs.group+' ':'')+target;break;}if(!fs.dirs.includes(target)){ok=false;out='ls: caminho não encontrado';break;}const prefix=target==='/'?'/':target+'/';let entries=[...fs.dirs,...Object.keys(fs.files)].filter(p=>p.startsWith(prefix)&&p!==target&&!p.slice(prefix.length).includes('/')).map(p=>({name:p.slice(prefix.length),dir:fs.dirs.includes(p)}));if(all)entries=[{name:'.',dir:true},{name:'..',dir:true},...entries];out=entries.filter(e=>all||!e.name.startsWith('.')).map(e=>(long?(e.dir?'drwxr-xr-x':'-rw-r--r--')+' '+username+' '+username+' ':'')+e.name).join('\n');break;}
case 'mkdir':{const parent=path.slice(0,path.lastIndexOf('/'))||'/';if(!a.includes('-p')&&!fs.dirs.includes(parent)){ok=false;out='mkdir: diretório pai não encontrado';break;}if(a.includes('-p')){let p='';for(const part of path.split('/').filter(Boolean)){p+='/'+part;if(!fs.dirs.includes(p))fs.dirs.push(p);}}else if(!fs.dirs.includes(path))fs.dirs.push(path);break;}
case 'touch':{const parent=path.slice(0,path.lastIndexOf('/'))||'/';if(!fs.dirs.includes(parent)){ok=false;out='touch: diretório pai não encontrado';}else if(file===undefined)fs.files[path]='';break;}
case 'cat':case 'tail':case 'head':case 'grep':{if(file===undefined){ok=false;out=cmd+': arquivo não encontrado';break;}let lines=file.split('\n');if(cmd==='grep'){const pattern=a.find(x=>!x.startsWith('-'));lines=lines.filter(l=>l.includes(pattern));}if(cmd==='tail'||cmd==='head'){const nIndex=a.indexOf('-n'),n=nIndex>=0?Number(a[nIndex+1]):10;lines=cmd==='tail'?lines.slice(-n):lines.slice(0,n);}out=lines.join('\n');break;}
case 'chmod':if(file===undefined){ok=false;out='chmod: arquivo não encontrado';}else if(!['600','640','644'].includes(a[0])){ok=false;out='Neste cenário, experimente 600, 640 ou 644.';}else fs.mode=a[0];break;
case 'chown':if(file===undefined){ok=false;out='chown: arquivo não encontrado';}else fs.group=(a[0].split(':')[1]||'root');break;
case 'apt':if(a[0]==='update')out='Índices de pacotes atualizados (simulação).';else if(a[0]==='install'){fs.packages.push(a[1]);out=a[1]+' instalado no ambiente simulado.';}else{ok=false;out='Ação apt não disponível nesta simulação.';}break;
case 'systemctl':if(a[0]==='restart'){fs.service=fs.mode==='640'&&fs.group==='app'?'active':'failed';if(fs.service==='active')fs.files['/var/log/loja/app.log']+='\n2026-12-02T10:05:00Z INFO config loaded\n2026-12-02T10:05:01Z INFO server listening on :8080';out='Serviço loja: '+fs.service;}else out=a[0]==='status'?'loja.service — '+fs.service:fs.service;break;
case 'curl':out=a.includes('--version')?'curl 8.x (ambiente simulado)':fs.service==='active'?'HTTP/1.1 200 OK\n{"status":"ok"}':'curl: (7) conexão recusada — serviço loja indisponível';break;
case 'journalctl':out=fs.files['/var/log/loja/app.log'];break;
case 'ps':out='USER    PID  %CPU  COMMAND\n'+username+'  120  0.1   bash\napp     420  4.2   node /opt/loja/server.js';break;
case 'df':out='Filesystem  Size Used Avail Use% Mounted on\n/dev/vda1   20G  8G   12G   40% /';break;
case 'du':out='320M /var/log/loja';break;
case 'free':out='         total used free available\nMem:     2.0Gi 600Mi 1.0Gi 1.4Gi\nSwap:    0B    0B    0B';break;
case 'ss':out=fs.service==='active'?'LISTEN 0 511 0.0.0.0:8080 users:(("node",pid=420))':'Nenhuma porta da aplicação em escuta.';break;
case 'getent':out='172.18.0.3 db';break;
case 'printenv':out=fs.env[a[0]]||'';break;
case 'export':{const pair=a[0]?.split('=');if(pair?.length===2)fs.env[pair[0]]=pair[1];else{ok=false;out='Uso: export NOME=valor';}break;}
case 'find':out=Object.keys(fs.files).filter(p=>p.startsWith(resolve(a[0]||'.'))).filter(p=>!a.includes('-name')||p.endsWith((a[a.indexOf('-name')+1]||'').replace('*',''))).join('\n');break;
case 'stat':out=file===undefined?'Arquivo não encontrado':'File: '+path+'\nAccess: ('+fs.mode+') Owner: root Group: '+fs.group;ok=file!==undefined;break;
default:ok=false;out='Comando não implementado neste Linux simulado. Use help para consultar a atividade.';
}save();return {ok,out,cwd:fs.cwd};}
return {run,get cwd(){return fs.cwd;},home};
};
