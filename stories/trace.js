(() => {
 const {box,t,dot,path,anim,win,ink,muted,accent,blue,good,bad}=window.lessonStage;
 const services=['Loja','Checkout','Pagamento'];
 const operations=['POST /order','POST /checkout','payment.charge'];
 const ids=['a1','b2','c3'];
 const traceLessons=[0,3,4,6,7,20,31,34];
 window.traceExplorer=function(root,index,reduce){
   if(!traceLessons.includes(index))return null;
   const board=root.querySelector('.motion-scene');
   board.insertAdjacentHTML('afterend',`<div class="span-tools"><div role="group" aria-label="Resultado da compra"><button data-fault="0">Compra aprovada</button><button data-fault="1">Simular timeout</button></div>
    <div role="group" aria-label="Inspecionar span">${services.map((s,i)=>`<button data-span="${i}">${s}</button>`).join('')}</div><p aria-live="polite"></p><small>Exemplo didático de três serviços · tempos simulados e IDs abreviados</small></div>`);
   const tools=board.nextElementSibling;
   let phase=0,focus=0,fault=false,inspect=false;
   function paint(){
     const total=fault?1080:200, color=fault?bad:good;
     const times=[total,total-40,total-80],start=[0,20,40],trace=fault?'9fd2':'74ac';
     const colors=[blue,accent,color];
     const tab=focus;
     const packet=`<g class="request-packet">${dot(105,40,10,'#fff3')+dot(105,40,5,ink)}</g>`;
     const link=path('M105 40H500','#425055',3)+packet;
     const nodes=services.map((s,i)=>{
       const x=98+i*202;
       return `<g class="hop hop-${i}">${box(x-76,14,152,52,'#112026',colors[i],14)+t(x,47,s,colors[i],20,'middle')}</g>`;
     }).join('');
     const propagation=[4,20].includes(index);
     const bars=operations.map((op,i)=>{
       const y=137+i*50;
       if(propagation){
         const edge=i===0?'raiz':'pai '+ids[i-1];
         return `<g data-span="${i}" style="cursor:pointer">
           ${box(12,y-24,576,42,i===tab?'#253036':'#111c1e',i===tab?colors[i]:'none')}
           ${t(28,y+4,services[i],colors[i])}
           <g class="span-fill" style="animation-delay:${i*.9}s;animation-duration:1s">
            ${box(168,y-18,126,30,'#203943')+t(231,y+4,'trace '+trace,blue,17,'middle')}
            ${t(322,y+4,'span '+ids[i],ink)+t(536,y+4,edge,muted,18,'end')}
           </g>
         </g>`;
       }
       const x=216+start[i]*347/total,width=times[i]*347/total;
       return `<g data-span="${i}" style="cursor:pointer">
         ${box(11,y-25,578,44,i===tab?'#ffffff0f':'transparent',i===tab?colors[i]:'none')}
         ${t(22,y+3,op,i===tab?ink:muted,18)}
         ${box(x,y-16,width,26,'#1c292d')}
         <g class="span-fill span-${i}" style="animation-delay:${start[i]*5/total}s;animation-duration:${times[i]*5/total}s">${box(x,y-16,width,26,colors[i],'none',6)}</g>
         ${t(x+width/2,y+3,times[i]+' ms','#081419',17,'middle')}
       </g>`;
     }).join('');
     const metric=index===0&&phase===1&&!inspect;
     const event=(index===0&&phase===2||index===7&&phase===0||index===31&&phase===1)&&!inspect;
     const eventView=event?win(18,10,564,249,'Log · coffee-checkout')+
         anim('rise',t(48,89,fault?'10:17:54   ERROR   pagamento':'10:17:52   INFO    pagamento',color,20))+
         anim('rise',t(48,129,fault?'payment provider timeout':'payment approved',ink,22),.35)+
         anim('grow',box(45,154,270,44,'#163a44',blue),.65)+
         t(65,183,'trace_id = '+trace,blue,20)+t(354,183,'span_id = c3',accent,19)+
         t(48,234,'O mesmo trace ID liga o log à compra.',muted,18):
       metric?win(18,10,564,249,'Métrica · tentativas de compra')+
         t(54,98,'Antes',muted)+t(54,158,'Depois',ink)+
         box(167,75,224,31,'#40575c')+anim('grow',box(167,135,252,31,good))+
         t(410,98,'8',muted,23)+t(435,158,'9',good,23)+
         t(54,220,fault?'A tentativa com erro também conta.':'Uma tentativa aprovada soma 1.',ink,20):'';
     board.innerHTML=`<svg class="viz trace-map" viewBox="0 0 600 269" fill="none">
      ${eventView||`${link+nodes}
      ${propagation?t(300,99,'traceparent · mesmo trace, novo span',ink,19,'middle'):t(23,100,'Trace  '+trace,ink,19)+t(215,100,'0 ms',muted,16)+t(565,100,total+' ms',muted,16,'end')}
      ${[0,1,2,3,4].map(i=>path('M'+(216+i*86.75)+' 111v144','#273438',1)).join('')}
      ${bars}
      <g class="time-cursor" visibility="${propagation?'hidden':'visible'}">${path('M216 112v141',ink,1)+dot(216,111,3,ink)}</g>
     `}</svg>`;
     const status=fault?'erro propagado':'sucesso';
     const parent=tab===0?'raiz do trace':'pai '+ids[tab-1];
     const message=[
       'O pedido começa na loja. A barra inclui o tempo esperando os serviços chamados.',
       'O checkout recebe o contexto da loja. A duração inclui a espera pelo pagamento.',
       fault?'O provedor excede o prazo. A espera ocupa 1.000 dos 1.080 ms da compra.':'A cobrança leva 120 ms. O restante do pedido ocupa 80 ms.'
     ][tab];
     const note={
       0:['As barras se sobrepõem. Somar as três durações contaria o mesmo tempo mais de uma vez.','Cada compra aumenta o contador de pedidos. Essa medida agrega tentativas diferentes.','O log da cobrança usa o trace ID '+trace+' para ligar o evento a esta compra.'],
       3:['O cronômetro de payment.charge começa em 40 ms.','A barra inferior cresce enquanto charge() está em execução.','span.end() fecha a operação em '+(40+times[2])+' ms. A duração é o fim menos o início.'],
       4:['A loja envia o contexto do span a1 no traceparent.','O checkout recebe o ID do trace e cria b2 com a1 como pai.','O pagamento recebe b2 como pai e cria c3 no mesmo trace.'],
       34:['Compare os perfis de duração pelos botões acima.','O Jaeger recebe os spans. Logs e métricas ficam no debug do Collector.','Localize payment.charge e compare sua duração com a requisição inteira.']
     }[index];
     tools.querySelector('p').innerHTML=eventView?`<strong>${event?'Log do pagamento':'Contador de pedidos'}</strong>${event?'O evento pertence ao span c3 do trace '+trace+'. Selecione Pagamento para consultar a duração.':'O contador reúne compras de vários clientes e cresce a cada tentativa. Selecione um serviço para voltar ao trace.'}`:`<strong>${operations[tab]} · ${times[tab]} ms · ${status}</strong><code>trace ${trace} / span ${ids[tab]} / ${parent}</code>${message} ${note?.[phase]||''}`;
     tools.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.hasAttribute('data-span')?!eventView&&Number(b.dataset.span)===tab:Number(b.dataset.fault)===Number(fault)));
   }
   function interact(e){
     const b=e.target.closest('[data-span],[data-fault]');if(!b)return;
     if(root.classList.contains('is-playing'))root.querySelector('[data-motion=play]').click();
     inspect=b.hasAttribute('data-span');
     if(inspect)focus=Number(b.dataset.span);
     else {fault=Boolean(Number(b.dataset.fault));focus=2;}
     paint();
     if(!reduce)board.querySelector('svg').classList.add('trace-replay');
   }
   board.onclick=tools.onclick=interact;
   return n=>{
     phase=n;
     inspect=false;
     fault=(index===6||([7,31].includes(index)&&n<2)||index===34&&n===2);
     focus=({0:[0,1,2],3:[2,2,2],6:[2,0,2],7:[2,1,0],31:[2,2,0],34:[0,1,2]})[index]?.[n]??n;
     paint();
   };
 };
})();