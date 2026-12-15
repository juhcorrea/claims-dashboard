(function(global,factory){
  const api=factory(global);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else global.ClaimsDemoAnnual=api;
})(typeof window==='object'?window:globalThis,function(global){
  'use strict';
  const doc=global.document;
  const fmt=(n,places=0)=>n.toLocaleString('pt-BR',{minimumFractionDigits:places,maximumFractionDigits:places});
  const currency=n=>`USD ${fmt(n,Math.abs(n)<1&&n!==0?2:0)}`;
  const cents=n=>Math.round((n+Number.EPSILON*Math.sign(n))*100)/100;
  const months='Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro'.split(' ');
  const numberInput=n=>n==null?'':fmt(n,Number.isInteger(n)?0:2);
  function parseGoal(value){
    let raw=String(value??'').trim().replace(/^USD\s*/i,'');
    if(!raw)return null;
    if(/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(raw))raw=raw.replace(/\./g,'');
    if(!/^\d+(?:[,.]\d{1,2})?$/.test(raw))return NaN;
    const n=Number(raw.replace(',','.'));
    return n>0&&n<=999999999999.99?n:NaN;
  }
  function yearsFor(report){
    const valid=(report?.rows||[]).filter(r=>r.status==='Pago'&&Number.isFinite(+r.received)&&+r.received>0)
      .map(r=>Number(r.compensationYear)).filter(y=>Number.isInteger(y)&&y>1900&&y<=9999);
    return [...new Set(valid)].sort((a,b)=>b-a);
  }
  // Use the meeting's full, confirmed receipts. The original payer in the
  // payment ledger can differ from the supplier attributed to a claim.
  function summarize(report,year,aggregate=global.ClaimsDemoMeetings?.aggregate){
    if(report?.months?.length||report?.meta?.months?.length)throw Error('O recorte mensal não representa o ano completo. Recarregue o painel para atualizar o material.');
    const rows=report.rows.map(row=>row.originalSupplier===undefined||String(row.originalSupplier??'').trim()?row:{...row,supplier:''});
    const d=aggregate({...report,rows},year,0);
    if(!d.count)return null;
    const suppliers=d.suppliers.filter(row=>!['NÃO INFORMADO','NAO INFORMADO','(SEM FORNECEDOR)','N/A','NA','-','—'].includes(row.name.toUpperCase()));
    const payers=suppliers.slice(0,5).map(row=>({name:row.name,amount:cents(row.received),brand:global.ClaimsDemoAnnualBrand?.(row.name)||null}));
    return {year,total:cents(d.annual),count:d.count,payers,topTotal:cents(suppliers.slice(0,5).reduce((sum,r)=>sum+r.received,0)),
      months:d.monthly.map(row=>row.count?cents(row.received):null),unallocated:cents(d.unallocated),unallocatedCount:d.unallocatedCount};
  }
  function compose(base,goal,demo=false){
    const diff=goal==null?null:cents(base.total-goal);
    const reached=diff!==null&&diff>=0;
    let progress=goal==null?'':fmt(100*base.total/goal,1)+'%';
    if(diff!==0&&progress==='100,0%')progress=diff>0?'> 100%':'< 100%';
    const headline=reached?'META ATINGIDA!!!':goal?'RUMO À META!':'Resultado do time de Claims';
    const subtitle=diff==null?`Recebimentos confirmados em ${base.year}`:diff>0?`Superamos a meta anual em ${currency(diff)}.`:
      diff===0?`Alcançamos a meta anual de ${currency(goal)}.`:`Faltam ${currency(-diff)} para atingir a meta anual.`;
    return {...base,goal,demo,progress,headline,subtitle,thanks:'Obrigada pelo cuidado com cada caso, da abertura ao recebimento.'};
  }
  const cache=new Map();
  function image(path){
    if(!cache.has(path)){
      const img=new global.Image();
      img.src='assets/'+path;
      cache.set(path,img.decode().then(()=>img).catch(()=>{cache.delete(path);return null;}));
    }
    return cache.get(path);
  }
  async function artwork(data){
    const [brand,monogram,ship,logos]=await Promise.all([image('claims-logo.png'),image('claims-symbol.svg'),image('annual/ship.webp'),
      data.payers.map(()=>null),
      Promise.all([400,500,600,700].map(w=>doc.fonts?.load(`${w} 28px Montserrat`)))]);
    if(!brand||!ship||!monogram)throw Error('Não foi possível carregar a marca ou o navio. Tente novamente.');
    return {brand,monogram,ship,logos};
  }
  function png(img){
    if(!img)return null;
    const c=doc.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
    c.getContext('2d').drawImage(img,0,0);
    return c.toDataURL('image/png');
  }
  function poster(data,art,wide){
    const canvas=doc.createElement('canvas'),c=canvas.getContext('2d');
    const navy='#173947',blue='#21566a',stone='#50667a',rule='#d6e0e8',gold='#bdb485';
    canvas.width=wide?2864:1440;canvas.height=wide?1611:1920;
    c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);if(wide)c.scale(2,2);c.imageSmoothingQuality='high';
    function label(text,x,y,width,size,weight=500,color=navy,align='left',spacing=0){
      c.fillStyle=color;c.textAlign=align;c.letterSpacing=spacing+'px';
      c.font=weight+' '+size+'px Montserrat, sans-serif';
      const fit=Math.min(size,size*width/Math.max(1,c.measureText(text).width));
      if(fit<size)c.font=weight+' '+fit+'px Montserrat, sans-serif';
      c.fillText(text,x,y,width);
    }
    function picture(img,x,y,w,h){
      const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight);
      const sw=scale*img.naturalWidth,sh=scale*img.naturalHeight;
      c.drawImage(img,x-sw/2,y-sh/2,sw,sh);
    }
    function line(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
    function payerName(name,y){
      const txt=name.trim().replace(/\s+/g,' ');
      if(txt.length<=15){label(txt,319,y+12,345,36,700,navy,'center');return;}
      const mid=Math.round(txt.length/2);
      let split=mid;
      for(let i=0;i<mid/2;i++){
        if(txt[mid-i]===' '){split=mid-i;break;}
        if(txt[mid+i]===' '){split=mid+i;break;}
      }
      label(txt.slice(0,split).trim(),319,y-5,345,32,600,navy,'center');
      label(txt.slice(split).trim(),319,y+32,345,32,600,navy,'center');
    }
    const {year,total,goal,payers,topTotal}=data;

    if(wide){
      const ink='#203e55',accent='#a37521',goldLine='#c8993c';
      picture(art.brand,114,55,128,55);
      label('CLAIMS',222,62,93,24,700,blue);
      label(String(year),330,62,110,24,700,accent);
      if(data.demo)label('DADOS FICTÍCIOS',456,62,256,18,600,stone);
      picture(art.ship,1086,207,690,344);
      label(data.headline,48,153,685,47,700,ink);
      label('RECEBIDO EM '+year,50,221,490,20,700,blue);
      label('USD',48,295,78,33,700,blue);
      label(fmt(total),137,298,335,68,700,ink,'left',-1.5);
      if(goal){
        label(data.progress+' da meta',496,286,225,26,700,blue,'left',-.7);
        const delta=cents(total-goal);
        const prefix=delta===0?currency(goal):delta>0?currency(delta):'Faltam '+currency(-delta);
        const suffix=delta===0?' de meta anual atingida.':delta>0?' acima da meta de '+currency(goal)+'.':' para atingir a meta de '+currency(goal)+'.';
        const measure=(str,weight)=>{c.letterSpacing='0px';c.font=weight+' 25px Montserrat, sans-serif';return c.measureText(str).width;};
        const first=measure(prefix,700),second=measure(suffix,400),scale=Math.min(1,675/(first+second));
        if(delta===0)label('Meta anual de '+currency(goal)+' atingida.',50,357,677,25,600,ink);
        else{
          label(prefix,50,357,first*scale+1,25*scale,700,ink);
          label(suffix,50+first*scale,357,second*scale+1,25*scale,400,ink);
        }
      }else label('Meta anual não definida para '+year+'.',50,357,655,24,500,stone);
      label('Recebimentos mensais em USD',49,453,567,25,700,ink,'left',-.55);
      if(data.unallocatedCount)label('Sem mês: '+currency(data.unallocated),875,453,287,16,500,stone,'right');
      const peak=Math.max(0,...data.months.filter(Number.isFinite)),step=830/12;
      line(47,684,830,1.25,goldLine);
      data.months.forEach((v,i)=>{
        const x=47+step*(i+.5),height=peak&&v!==null?170*v/peak:0;
        if(v!==null){
          line(x-21,684-height,42,height,v===peak?blue:'#6086a1');
          label(fmt(v),x,674-height,step-3.5,16,700,ink,'center',-.35);
        }
        label(months[i].slice(0,3),x,712,step-3,16,500,blue,'center');
      });
      label(payers.length===5?'5 maiores pagadores':payers.length===1?'Maior pagador':'Maiores pagadores',903,453,340,25,700,ink,'left',-.5);
      label('Valor em USD',1386,452,134,17,400,blue,'right');
      line(903,480,483,1.3,goldLine);
      if(!payers.length)label('Sem pagadores identificados',904,530,452,18,500,stone);
      payers.forEach((p,i)=>{
        const y=504+i*47.2,bold=i===0?700:400;
        if(i)line(903,y-23.6,483,1,'#cedbe4');
        label((i+1)+'º',903,y+7,26,18,bold,blue);
        if(art.logos[i])picture(art.logos[i],971,y,79,36);
        const start=art.logos[i]?1026:941,space=1259-start;
        if(p.name.length>27){
          let at=p.name.lastIndexOf(' ',Math.ceil(p.name.length/2)+4);
          if(at<p.name.length/3)at=Math.ceil(p.name.length/2);
          label(p.name.slice(0,at),start,y-1,space,15.5,bold,ink);
          label(p.name.slice(at).trim(),start,y+16,space,15.5,bold,ink);
        }else label(p.name,start,y+6,space,18,bold,ink);
        label(fmt(p.amount),1386,y+7,117,20,700,ink,'right');
      });
      label(data.thanks,716,767,1280,22,400,blue,'center');
      return canvas;
    }
    picture(art.monogram,127,79,94,67);label('Claims',203,97,197,52,600,navy,'left',1.5);
    line(426,52,3,54,gold);label(String(year),464,93,144,39,500,blue,'left',1.5);
    if(data.demo)label('DADOS FICTÍCIOS',848,89,408,32,600,stone,'center');
    picture(art.brand,1267,75,189,82);line(80,148,1280,3,navy);
    label(data.headline,720,253,1310,80,600,navy,'center',-2.4);
    label(data.subtitle,720,325,1280,45,500,blue,'center',-.65);
    picture(art.ship,775,564,1160,420);
    label('RECEBIDO EM '+year,80,845,694,30,600,stone,'left',2.1);
    label('USD',77,958,117,53,600,navy);label(fmt(total),217,958,546,107,700,navy,'left',-3.4);
    line(797,832,3,137,rule);
    label(goal?data.progress+' da meta':'Meta não definida',878,886,482,54,700,blue,'left',-1.46);
    label(goal?'Meta anual de '+currency(goal):'Resultado anual em USD',878,953,487,32,500,stone,'left',-.65);
    line(80,1011,1280,2,rule);
    const n=payers.length,title=n===5?'Os 5 maiores pagadores':n===1?'Maior pagador':'Maiores pagadores';
    label(title,80,1096,827,46,600,navy,'left',-.9);label('Recebido em USD',1360,1095,402,33,500,stone,'right');
    line(80,1124,1280,4,gold);
    if(!n)label('Sem pagadores identificados',720,1450,1150,38,500,stone,'center');
    const gap=Math.min(164,600/Math.max(1,n));
    payers.forEach((p,i)=>{
      const y=1436+(i-(n-1)/2)*gap;
      label((i+1)+'º',80,y+14,60,39,600,stone);
      if(art.logos[i])picture(art.logos[i],322,y,301,91);
      else payerName(p.name,y);
      line(540,y-9,523,19,'#e6edf1');line(540,y-9,523*p.amount/payers[0].amount,19,i===0?navy:blue);
      label(fmt(p.amount),1360,y+17,266,48,700,navy,'right',-.65);
    });
    line(80,1743,1280,2,'#b6c6d0');
    if(n){
      label(n===5?'Total dos 5 pagadores':'Total em destaque',80,1800,464,37,600,navy,'left',-.65);
      label(fmt(100*topTotal/total,1)+'% do total anual',771,1799,460,34,500,blue,'center',-.5);
      label(fmt(topTotal),1360,1801,321,47,700,navy,'right',-.55);
    }
    label(data.thanks,720,1860,1310,36,500,blue,'center',-.6);
    label('BASE: RECEBIMENTO',720,1902,600,22,500,stone,'center',1);
    return canvas;
  }

  const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  function workbook(data,xlsx){
    const book=xlsx.utils.book_new();
    function sheet(name,values,widths){
      const sheet=xlsx.utils.aoa_to_sheet(values);
      sheet['!cols']=widths.map(wch=>({wch}));
      for(const [id,cell] of Object.entries(sheet))if(cell.t==='n')cell.z='#,##0.00';
      xlsx.utils.book_append_sheet(book,sheet,name);
    }
    sheet('Resultado',[['Resultado anual',String(data.year)],['Base',data.demo?'Demonstração':'Recebimento'],
      ['Recebido em USD',data.total],['Meta anual em USD',data.goal],['Diferença em USD',data.goal?cents(data.total-data.goal):null],
      ['Atingimento',data.goal?data.total/data.goal:null],['Total dos destaques em USD',data.topTotal]],[34,26]);
    if(book.Sheets.Resultado.B6)book.Sheets.Resultado.B6.z='0.0%';
    sheet('Por mês',[['Mês','Recebido em USD'],...months.map((m,i)=>[m,data.months[i]]),
      ...(data.unallocatedCount?[['Mês não identificado',data.unallocated]]:[]),['Total',data.total]],[27,24]);
    sheet('Maiores pagadores',[['Pagador','Recebido em USD'],...data.payers.map(p=>[p.name,p.amount]),['Total',data.topTotal]],[48,25]);
    return book;
  }
  let current=null,wide=true;
  function reset(){current=null;stopPrint();}
  function clear(){reset();wide=true;}
  function stopPrint(){
    doc?.getElementById('annualPrint')?.remove();
    doc?.body?.classList?.remove('annual-print');
  }
  global.addEventListener?.('afterprint',stopPrint);
  function active(ctx){
    const app=global.ClaimsDemoApp?.state;
    return current===ctx&&ctx.canRead()&&!ctx.host.hidden&&(!app||(app.view==='procurement'&&app.materialsTab==='annual'&&app.model===ctx.model&&!app.analysisBusy&&!app.scopeRenderPending&&!app.scopeLoadFailed));
  }
  function setEnabled(ctx){
    const ok=ctx.ready&&!ctx.busy&&active(ctx);
    ctx.host.querySelectorAll('[data-annual-action]').forEach(btn=>{
      btn.disabled=!ok||btn.dataset.annualAction==='copy'&&!(global.navigator?.clipboard?.write&&global.ClipboardItem);
    });
  }
  doc?.addEventListener('claimsDemo:analysis-state',()=>{if(current)setEnabled(current);});
  function render(host,model,options){
    reset();
    const report=model?.receiptReport,years=yearsFor(report);
    const year=years.includes(options.year)?options.year:years.includes(options.today)?options.today:years[0];
    const empty=msg=>{host.innerHTML=`<p class="materials-empty" role="status">${esc(msg)}</p>`;};
    if(!year)return empty('Ainda não há pagamentos confirmados com data de compensação nesta base.');
    options.select(year,false);
    if(!options.loaded){
      host.innerHTML=options.error?`<p role="alert">${esc(options.error)}</p><button class="button button-outline" type="button">Recarregar Meta</button>`:
        '<p class="materials-empty" role="status">Carregando a meta anual…</p>';
      host.querySelector('button')?.addEventListener('click',options.reload);
      return;
    }
    let base;
    try{base=summarize(report,year);}catch(error){return empty(error.message);}
    if(!base)return empty('Sem recebimentos para este ano.');
    const saved=options.goal(year),editable=options.editable,ctx={host,model,canRead:options.canRead,ready:false,year};
    current=ctx;
    const btn=(action,label,primary=false)=>`<button type="button" data-annual-action="${action}" disabled class="button button-${primary?'primary':'outline'}">${label}</button>`;
    const optionsHtml=years.map(y=>`<option ${year===y?'selected':''}>${y}</option>`).join('');
    host.innerHTML=`<div class="annual-layout">
      <section class="annual-panel">
        <header><h2>Resultado Anual</h2><p>Base: Recebimento</p></header>
        <form class="annual-config">
          <label>Ano<select name="year" aria-label="Ano do recebimento">${optionsHtml}</select></label>
          <label>Meta anual em USD<input name="goal" type="text" inputmode="decimal" maxlength="22" autocomplete="off" placeholder="${editable?'Informe a meta':'Não definida'}" value="${numberInput(saved)}" ${editable?'':'readonly'}></label>
          ${editable?`<button class="button button-primary" type="submit" disabled>Salvar Meta</button>`:''}
        </form>
        <div class="annual-formats">
          <label>Visual<select aria-label="Visual do material"><option value="wide" ${wide?'selected':''}>Mensal · 16:9</option><option value="portrait" ${wide?'':'selected'}>Vertical · 3:4</option></select></label>
          ${btn('ppt','Baixar PowerPoint',true)}${btn('image','Baixar Imagem')}${btn('copy','Copiar Imagem')}
        </div>
        <div class="annual-messages"><p class="annual-note" role="status"></p><p class="annual-feedback" role="status"></p></div>
      </section>
      <section class="annual-sheet" aria-label="Prévia do comunicado"><p>Preparando a prévia…</p></section>
      <details class="annual-detail"><summary>Conferir Recebimentos · ${year} · ${currency(base.total)}</summary><div class="annual-results"></div></details>
    </div>`;
    const q=selector=>host.querySelector(selector),form=q('form'),input=form.elements.goal,save=q('[type=submit]');
    const note=q('.annual-note'),feedback=q('.annual-feedback'),paper=q('.annual-sheet');
    q('.annual-formats select').onchange=e=>{wide=e.target.value==='wide';feedback.textContent='';update();};
    const demo=doc.getElementById('demoBanner')?.hidden===false;
    form.elements.year.onchange=()=>options.select(+form.elements.year.value,true);
    form.onsubmit=e=>{
      e.preventDefault();
      const next=parseGoal(input.value);
      if(!save||save.disabled||!Number.isFinite(next)||!active(ctx))return;
      input.disabled=form.elements.year.disabled=save.disabled=true;
      note.textContent='Salvando a meta…';
      options.save(year,next);
    };
    const rows=base.payers.map((row,i)=>{
      const mark='<td colspan="2">';
      return `<tr><td>${i+1}º</td>${mark}${esc(row.name)}</td><td>${fmt(row.amount)}</td></tr>`;
    }).join('');
    q('.annual-results').innerHTML=`<div class="annual-sum"><div><span>Recebido em ${year}</span><strong>${currency(base.total)}</strong></div><div><span>Da meta anual</span><strong data-annual-pct></strong></div></div>
      <table><thead><tr><th colspan="3">${base.payers.length===5?'5 maiores pagadores':'Maiores pagadores'}</th><th>Valor em USD</th></tr></thead>
      <tbody>${rows||'<tr><td colspan="4">Sem pagadores identificados</td></tr>'}</tbody>
      <tfoot><tr><td colspan="3">Total em destaque</td><td>${fmt(base.topTotal)}</td></tr></tfoot></table>
      <small>Base: Recebimento · ${fmt(base.count)} ${base.count===1?'pagamento':'pagamentos'}${base.unallocatedCount?' · '+currency(base.unallocated)+' sem mês identificado':''}</small>`;
    const pct=q('[data-annual-pct]');
    const chart=months.map((name,i)=>`<tr><td>${name}</td><td>${base.months[i]===null?'—':fmt(base.months[i])}</td></tr>`).join('');
    q('.annual-results').insertAdjacentHTML?.('beforeend',`<table class="annual-months"><thead><tr><th>Mês</th><th>Recebido em USD</th></tr></thead><tbody>${chart}</tbody><tfoot><tr><td>Total</td><td>${fmt(base.total)}</td></tr></tfoot></table>`);
    function update(){
      const goal=parseGoal(input.value),invalid=Number.isNaN(goal)||saved!=null&&goal==null;
      input.setAttribute('aria-invalid',String(invalid));
      const dirty=goal!==saved;
      if(save)save.disabled=invalid||!goal||!dirty||options.saving;
      note.textContent=invalid?'Digite uma meta maior que zero em USD, com até duas casas decimais.':
        dirty?'Prévia com a nova meta. Salve para compartilhar com a equipe.':
        options.message||(editable?'A meta fica salva para este ano e só vale para este material.':'A meta é definida pelos responsáveis pelo material.');
      ctx.data=compose(base,invalid?null:goal,demo);
      pct.textContent=ctx.data.progress||'—';
      ctx.ready=false;
      if(ctx.art){
        ctx.canvas=poster(ctx.data,ctx.art,wide);
        if(ctx.canvas.dataset)ctx.canvas.dataset.mode=wide?'wide':'portrait';
        ctx.canvas.setAttribute('role','img');ctx.canvas.setAttribute('aria-label',`${ctx.data.headline} ${ctx.data.subtitle} ${currency(base.total)} em ${year}.`);
        paper.replaceChildren(ctx.canvas);
        ctx.ready=!invalid;
      }
      setEnabled(ctx);
    }
    input.oninput=()=>{feedback.textContent='';update();};
    input.onblur=()=>{const n=parseGoal(input.value);if(Number.isFinite(n))input.value=numberInput(n);};
    update();
    artwork(base).then(art=>{
      if(current!==ctx)return;
      ctx.art=art;
      update();
    }).catch(error=>{if(current===ctx)paper.textContent=error.message;});
    ctx.feedback=feedback;
    host.querySelectorAll('[data-annual-action]').forEach(el=>el.onclick=()=>run(el.dataset.annualAction));
  }
  async function run(action){
    const ctx=current;
    if(!ctx||ctx.busy||!active(ctx))return;
    if(!ctx.ready){ctx.feedback.textContent='Aguarde a prévia e confira a meta informada.';return;}
    const {data,art,canvas,feedback}=ctx;
    const valid=()=>active(ctx)&&ctx.data===data&&ctx.ready;
    const file=`Claims-${data.year}${data.demo?'-Demonstracao':''}`;
    ctx.busy=true;setEnabled(ctx);feedback.textContent='Preparando o material…';
    try{
      if(action==='ppt'){
        await global.ClaimsDemoPowerPoint.exportAnnual({...data,ship:png(art.ship),payers:data.payers.map((row,i)=>({...row,logo:png(art.logos[i])}))},valid);
      }else if(action==='excel'){
        const book=workbook(data,global.XLSX);
        if(valid())global.XLSX.writeFile(book,file+'.xlsx',{compression:true});
      }else if(action==='pdf'){
        stopPrint();
        const sheet=canvas.cloneNode(false);sheet.id='annualPrint';
        sheet.getContext('2d').drawImage(canvas,0,0);doc.body.append(sheet);
        doc.body.classList.add('annual-print');
        try{global.print();}catch(error){stopPrint();throw error;}
      }else{
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
        if(!valid())return;
        if(!blob)throw Error('Não foi possível gerar a imagem.');
        if(action==='copy'){
          await global.navigator.clipboard.write([new global.ClipboardItem({'image/png':blob})]);
        }else{
          const link=doc.createElement('a'),url=global.URL.createObjectURL(blob);
          link.href=url;link.download=file+(wide?'-Mensal':'-Vertical')+'.png';doc.body.append(link);
          try{link.click();}finally{link.remove();global.setTimeout(()=>global.URL.revokeObjectURL(url),30000);}
        }
      }
      if(valid())feedback.textContent=action==='copy'?'Imagem copiada.':action==='pdf'?'':'Arquivo gerado.';
    }catch(error){
      if(valid())feedback.textContent=action==='copy'?'O navegador bloqueou a cópia. Use Baixar Imagem.':error.message||'Não foi possível gerar o material.';
    }finally{ctx.busy=false;if(current===ctx)setEnabled(ctx);}
  }
  return {render,run,reset,clear,parseGoal,yearsFor,summarize,compose,workbook};

});
