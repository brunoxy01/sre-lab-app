(() => {
  const page = document.createElement('details');
  page.className = 'git-board';
  page.innerHTML = `<summary>Git em movimento · do commit à release</summary>
    <div class="gb-body">
      <div class="gb-nav" role="group" aria-label="Escolha uma animação"></div>
      <h3></h3><p class="gb-intro"></p>
      <div class="gb-canvas"></div>
      <div class="gb-choice"></div>
      <p class="gb-note" aria-live="polite"></p>
      <div class="gb-control"><button data-go="prev">← Voltar</button><button data-go="play">Assistir</button><button data-go="next">Avançar →</button></div>
    </div>`;
  document.querySelector('#step-description').after(page);
  const modes = {
    commit:['Commits','Uma mudança de cada vez','Pense no histórico como uma sequência de fotos. Cada círculo é um commit com seu próprio identificador. A linha liga revisões da mesma história.',
      'A · Adicione README.md e registre o primeiro commit na branch dev.',
      'B · Altere a variável que controla o frete. Um segundo commit guarda essa mudança sem apagar o primeiro.',
      'C · Registre o teste do cálculo. A ponta de dev agora aponta para C e o histórico ainda permite investigar A e B.'],
    merge:['Merge','Da branch dev à versão v1.0.0','Aqui main é a linha principal, também chamada de master em alguns projetos. Para integrar o trabalho de dev, a equipe exige testes e aprovação.',
      'Uma branch separa o trabalho em andamento. Os novos commits ficam em dev enquanto main conserva a versão anterior.',
      'Abra o pull request de dev para main. O losango representa a decisão de quem revisa. A aprovação ainda não altera main.',
      'Depois dos testes e da aprovação, faça o merge. Neste exemplo, a equipe marca a revisão integrada com a tag v1.0.0. Publicar a release é uma decisão separada.'],
    trunk:['Trunk-based','Integrar mudanças pequenas com frequência','Trunk é a linha principal. A equipe trabalha diretamente nela ou usa branches de curta duração. Revisão e CI continuam possíveis.',
      'A equipe parte da versão v1.0.0 e divide a nova funcionalidade em mudanças pequenas.',
      'Uma branch curta adiciona a opção de compartilhar fotos. A equipe revisa o PR e executa os testes logo após a mudança.',
      'A mudança volta rapidamente à main. Quando a funcionalidade compatível fica pronta, a equipe pode publicar v1.1.0. Nem todo merge exige uma release.'],
    hotfix:['Hotfix','Corrigir uma versão em produção','Um hotfix é um reparo urgente. Imagine que a loja cobra o frete duas vezes. A correção precisa chegar sem levar funcionalidades inacabadas.',
      'Identifique o commit em produção pela tag v1.0.0. Este exemplo parte dessa versão, independentemente do cenário anterior.',
      'Crie uma branch a partir da versão afetada. Corrija o cálculo e acrescente um teste que reproduza o erro.',
      'Após revisão e testes, integre a correção compatível e publique v1.0.1. Garanta que outras branches ativas também recebam o ajuste.'],
    version:['Versões','Feature, release e versão semântica','Uma feature é uma capacidade, como compartilhar fotos. A release é uma entrega identificada que pode reunir várias funcionalidades e correções. Escolha uma mudança na API pública da cafeteria.',
      'MAJOR · Remover o campo de preço usado por clientes antigos quebra a compatibilidade. O primeiro número sobe e os demais voltam a zero.',
      'MINOR · Adicionar a opção de compartilhar fotos preservando os clientes atuais amplia a API. O segundo número sobe e o patch volta a zero.',
      'PATCH · Corrigir a cobrança duplicada sem mudar o contrato da API preserva a compatibilidade. Apenas o último número sobe.']
  };
  const q = s => page.querySelector(s);
  let mode='commit', frame=0, timer;
  const button=(name,k,label)=>`<button type="button" data-${name}="${k}">${label}</button>`;
  q('.gb-nav').innerHTML=Object.entries(modes).map(([k,[title]])=>button('view',k,title)).join('');
  function graph(){
    const amber='#ffba62',green='#b6ed79',pink='#ff9789',blue='#86d6ff';
    const label=(x,y,t,color='#e8f1ea')=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="middle">${t}</text>`;
    const line=(d,color)=>`<path d="${d}" stroke="${color}" stroke-width="3" pathLength="1" class="gb-track"/>`;
    const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="10" stroke="${c}" stroke-width="3" fill="#0a100e"/>`;
    const group=(i,html)=>`<g class="gb-frame" data-frame="${i}">${html}</g>`;
    let html='';
    if(mode==='commit'){
      html=label(290,38,'CAFETERIA   /   dev',amber);
      ['README.md','Frete','Teste'].forEach((t,i)=>{
        const x=94+i*196;
        html+=group(i,(i?line('M'+(x-196)+' 117H'+x,amber):'')+dot(x,117,amber)+label(x,88,'ABC'[i],amber)+label(x,165,t));
      });
    }else{
      const fix=mode==='hotfix',trunk=mode==='trunk',start=trunk?176:86,end=trunk?403:488;
      const c=fix?pink:amber;
      html=label(60,192,'main',green)+label(290,31,fix?'hotfix/frete':trunk?'feat/fotos':'dev',c)
        +line('M27 157H'+start,green)+dot(start,157,green);
      if(trunk||fix)html+=label(start,128,'v1.0.0',blue);
      const branch=line(`M${start} 157 C${start+38} 157 ${start+16} 69 ${start+65} 69 H${end-62}`,c)
        +dot(start+65,69,c)+(trunk?'':dot(284,69,c))+dot(end-62,69,c);
      html+=group(0,!fix?branch:'')+group(1,(fix?branch:'')+
        `<path stroke="${pink}" stroke-width="2" d="M${end-62} 85l13 13-13 13-13-13Z"/>`+label(end-127,107,fix?'Teste':'Revisão',pink));
      html+=group(2,line(`M${start} 157H551`,green)+line(`M${end-62} 111Q${end-62} 157 ${end} 157`,green)+dot(end,157,green)+label(end,194,fix?'v1.0.1':trunk?'v1.1.0':'v1.0.0',blue));
    }
    return `<svg viewBox="0 0 580 220" aria-hidden="true" fill="none">${html}</svg>`;
  }
  function show(){
    const versions=mode==='version';
    page.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode));
    page.querySelectorAll('[data-frame]').forEach(g=>g.classList.toggle('revealed',Number(g.dataset.frame)<=frame));
    page.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.choice)===frame));
    if(versions){
      const values=[[2,0,0],[1,11,0],[1,10,23]][frame];
      q('.gb-canvas').innerHTML='<small>v1.10.22 → próxima release</small><div class="gb-digits">'+values.map((n,i)=>`<span class="${i===frame?'changed':''}"><b>${n}</b>${['MAJOR','MINOR','PATCH'][i]}</span>`).join('<i>·</i>')+'</div>';
    }
    q('.gb-note').textContent=modes[mode][frame+3];
    q('[data-go=prev]').disabled=frame===0;
    q('[data-go=next]').textContent=frame===2?'Reiniciar ↺':'Avançar →';
    q('[data-go=play]').textContent=timer?'Pausar':'Assistir';
  }
  function stop(){clearInterval(timer);timer=null;q('[data-go=play]').textContent='Assistir';}
  function select(next){
    stop();mode=next;frame=0;
    q('h3').textContent=modes[mode][1];
    q('.gb-intro').textContent=modes[mode][2];
    q('.gb-canvas').innerHTML=mode==='version'?'':graph();
    q('.gb-choice').innerHTML=(mode==='version'?['Remover campo','Adicionar fotos','Corrigir frete']:['01','02','03']).map((s,i)=>button('choice',i,s)).join('');
    show();
  }
  page.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const {view,go,choice}=b.dataset;
    const wasPlaying=Boolean(timer);stop();
    if(view)return select(view);
    if(choice!==undefined)frame=Number(choice);
    if(go==='prev')frame=Math.max(0,frame-1);
    if(go==='next')frame=(frame+1)%3;
    if(go==='play'&&!wasPlaying){
      if(frame===2)frame=0;
      timer=setInterval(()=>{frame++;if(frame===2)stop();show();},6500);
    }
    show();
  });
  page.ontoggle=()=>{if(!page.open)stop();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  const previous=window.renderWorkbench;
  let requested=new URLSearchParams(location.search).get('quadro');
  window.renderWorkbench=function(){
    previous?.();stop();
    page.hidden=moduleKey!=='git';
    if(page.hidden)return;
    const topic=({4:'trunk',8:'commit',11:'merge',19:'merge',20:'version',21:'version',23:'hotfix'})[current];
    const deep=Object.hasOwn(modes,requested);
    select(deep?requested:topic||'commit');
    page.open=deep||Boolean(topic);
    if(deep)requestAnimationFrame(()=>page.scrollIntoView({block:'start'}));
    requested=null;
  };
  window.renderWorkbench();
})();