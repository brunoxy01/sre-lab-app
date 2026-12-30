(() => {
  const commits = [
    ['a31c9e2','Define a regra de frete','catalog.mjs','+ 8','− 2'],
    ['bf572ad','Mostra o frete no carrinho','coffee.js','+ 6','− 1'],
    ['c284df1','Testa pedidos sem frete','verify-coffee.mjs','+ 12','− 0']
  ];
  const events = [
    ['Commit 1 de 3','Na branch feat/frete, o primeiro commit registra a regra de frete grátis.'],
    ['Commit 2 de 3','O segundo commit exibe o novo valor no carrinho. A versão publicada continua igual.'],
    ['Commit 3 de 3','O terceiro commit inclui um teste para pedidos que atingem o valor mínimo.'],
    ['Pull request #42','O push envia os três commits ao GitHub. O pull request reúne as mudanças para revisão.'],
    ['Testes aprovados','O GitHub Actions executa os testes da cafeteria. A revisão do pull request também foi aprovada.'],
    ['Merge em main','O merge integra a mudança em main. O site ainda aguarda a publicação.'],
    ['Deploy concluído','O workflow de publicação entregou a nova versão ao GitHub Pages. O carrinho já mostra o frete grátis.']
  ];
  const art=document.querySelector('.gh-art');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const logo='<span class="gh-app"><img src="assets/github.svg" alt="GitHub"></span>';
  const node=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
  art.querySelector('.gh-rail').innerHTML=`<svg viewBox="0 0 340 110" preserveAspectRatio="xMidYMid slice">
    <path d="M0 68H340M45 68C79 68 55 29 96 29H238C273 29 250 68 295 68"/>
    <path class="gh-light" d="M0 68H45C79 68 55 29 96 29H238C273 29 250 68 295 68H340"/>
    ${[[45,68],[98,29],[242,29],[295,68]].map(([x,y])=>node(x,y,5)).join('')}</svg>`;
  const ticker=art.querySelector('.gh-ticker');
  const messages=commits.map(([hash,title])=>`<b>${hash.slice(0,5)}</b> ${title}`).concat(['✓ Pull request aprovado','✓ Deploy concluído']);
  let artTimer,slide=0;
  const panel=document.getElementById('git-home-motion');
  panel.className='gh-window';
  panel.setAttribute('aria-label','Repositório simulado da cafeteria');
  panel.innerHTML=`<div class="gh-head">${logo}<div><small>GitHub</small><strong>sre-lab / cafeteria</strong></div><span class="gh-state"></span></div>
    <svg class="gh-graph" viewBox="0 0 500 132" aria-label="A branch feat/frete parte de main e retorna após a aprovação" role="img">
      <text x="18" y="25">main</text><text x="87" y="78">feat/frete</text>
      <path d="M24 43H475" class="gh-base"/>${node(45,43)}
      <g data-at="0"><path pathLength="1" d="M45 43C85 43 50 102 104 102H149"/>${node(149,102)}</g>
      <g data-at="1"><path pathLength="1" d="M157 102H244"/>${node(244,102)}</g>
      <g data-at="2"><path pathLength="1" d="M252 102H340"/>${node(340,102)}</g>
      <g data-at="3"><text x="301" y="80">PR #42</text></g>
      <g data-at="4" class="gh-pass">${node(340,102,10)}<path pathLength="1" d="M335 102l4 4 6-8"/></g>
      <g data-at="5" class="gh-pass"><path pathLength="1" d="M350 102C408 102 366 43 420 43"/>${node(420,43)}</g>
      <g data-at="6" class="gh-pass"><path pathLength="1" d="M428 43H476"/>${node(476,43)}<text x="385" y="25">Pages ✓</text></g>
    </svg>
    <ol class="gh-feed">${commits.map(([hash,title,file,add,del],i)=>`<li data-at="${i}"><code>${hash}</code><div><strong>${title}</strong><small>${file}</small></div><span>${add} <em>${del}</em></span></li>`).join('')}</ol>
    <div class="gh-checks">${['Revisão','Testes','Merge','Deploy'].map((label,i)=>`<span><b>○</b> ${label}</span>`).join('')}</div>`;
  const demo=document.querySelector('#demo-git');
  const feedback=demo.querySelector('#feedback-git');
  const state=panel.querySelector('.gh-state');
  let cardVisible=false;
  function render(step){
    panel.querySelectorAll('[data-at]').forEach(el=>{
      const arrived=Number(el.dataset.at)<=step;
      el.classList.toggle('arrived',arrived);
      el.setAttribute('aria-hidden',String(!arrived));
    });
    panel.querySelectorAll('.gh-checks span').forEach((el,i)=>{
      const passed=step>=[4,4,5,6][i];
      el.classList.toggle('passed',passed);
      el.querySelector('b').textContent=passed?'✓':step>=i+3?'…':'○';
    });
    state.textContent=events[step][0];
    state.classList.toggle('passed',step>=4);
    feedback.textContent=events[step][1];
  }
  window.homeGit={render,count:events.length};
  function cycleCard(){
    clearInterval(artTimer);
    if(reduced.matches){ticker.textContent='Commits · revisão · deploy';return;}
    if(!cardVisible||document.hidden)return;
    const update=()=>{
      ticker.innerHTML='<span>'+messages[slide]+'</span>';
      slide=(slide+1)%messages.length;
    };
    update();
    artTimer=setInterval(update,2350);
  }
  new IntersectionObserver(([entry])=>{
    cardVisible=entry.isIntersecting;
    cycleCard();
  }).observe(art);
  document.addEventListener('visibilitychange',cycleCard);
  reduced.addEventListener('change',cycleCard);
})();
