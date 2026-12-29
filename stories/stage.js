// Each scene draws a concrete example. Coordinates are in a 600 x 270 viewBox.
(() => {
  const accent='currentColor', ink='#edf3ef', muted='#adc1c2', good='#bcf28a', bad='#ff927d', blue='#85d4ff';
  const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const t=(x,y,s,c=ink,size=18,anchor='start')=>{
    const width=anchor==='middle'?2*Math.min(x,600-x):anchor==='end'?x-12:600-x-12;
    return `<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" font-size="${Math.min(size,width/(String(s).length*.59))}">${escape(s)}</text>`;
  };
  const box=(x,y,w,h,fill='#122023',stroke='none',r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const dot=(x,y,r,c=accent)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c=accent,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
  const anim=(kind,content,delay=0)=>`<g class="viz-${kind}" style="--delay:${delay}s">${content}</g>`;
  const flow=(d,c=accent)=>path(d,'#34464a',3)+anim('travel',path(d,c,4));
  const win=(x,y,w,h,name)=>box(x,y,w,h,'#0b1418','#374b50',14)+
    [bad,'#fed582',good].map((c,i)=>dot(x+17+i*15,y+19,4,c)).join('')+
    t(x+64,y+25,name,muted,16)+path('M'+x+' '+(y+38)+'h'+w,'#283b40',1);
  const list=(items,focus=0,x=44,y=94,dy=43,w=514)=>items.map((line,i)=>{
    const color=i===focus?accent:muted;
    return (i===focus?anim('grow',box(x-10,y+i*dy-24,w,34,'#ffffff10',accent,6)):'')+
      anim('rise',t(x,y+i*dy,line,color,Math.min(19,w/(line.length*.62))),i*.18);
  }).join('');
  const terminal=(name,lines,f)=>win(24,14,552,242,name)+list(lines,f);
  const chart=(name,series,active)=>win(24,14,552,242,name)+series.map(([label,value,n],i)=>{
    const y=83+i*60;
    return t(47,y,label,i===active?accent:muted)+t(549,y,value,ink,18,'end')+
      box(47,y+11,502,12,'#263439')+anim('grow',box(47,y+11,Math.max(3,n*502),12,i===active?accent:'#537074'),i*.3);
  }).join('');
  const scenes={};
  window.lessonStage={accent,ink,muted,good,bad,blue,t,box,dot,path,anim,flow,win,list,terminal,chart,scenes,
    draw(key,index,phase,story){
      if(!scenes[key])return '';
      const body=scenes[key](index,phase,story);
      return body?`<svg class="viz" viewBox="0 0 600 270" fill="none">${body}</svg>`:'';
    }};
})();