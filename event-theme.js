(function (global) {
  'use strict';
  // Only decoration. The dashboard, profile photo and color mode keep their own state.
  const tree = '<path fill="#deba70" d="M26 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/><path fill="#bb965a" d="M23 53h6v14h-6z"/><path fill="#82aa8f" d="M26 17 10 37h7L3 56h46L35 37h7Z"/><path fill="#568271" d="M26 17v39h23L35 37h7Z"/><circle cx="22" cy="34" r="3" fill="#e16f68"/><circle cx="32" cy="46" r="3" fill="#f3cb7a"/>';
  const icon = '<svg viewBox="0 0 52 69" aria-hidden="true">'+tree+'</svg>';
  const cardArt = '<svg viewBox="0 0 66 72" aria-hidden="true">'+tree+'<path fill="#ad4653" d="M43 57h19v14H43z"/><path stroke="#eec47a" stroke-width="2.5" d="M52 57v14m-9-9h19"/></svg>';
  function holidayScene(){
    const needles=Array.from({length:9},(_,i)=>'<path transform="translate('+(296-i*8)+' '+(i*3-3)+') rotate('+(-20+i*4)+')" d="m0 0-3 23M0 0l-16-6M0 0l10 19"/>').join('');
    return `<svg class="holiday-art" aria-hidden="true" viewBox="0 0 300 120" fill="none">
      <defs>
        <linearGradient id="holidayRed" x2="1" y2="1"><stop stop-color="#ec7971"/><stop offset=".8" stop-color="#9d3446"/><stop offset="1" stop-color="#7b2938"/></linearGradient>
        <linearGradient id="holidayGold" x2=".8" y2="1"><stop stop-color="#ffe6a0"/><stop offset="1" stop-color="#b7843f"/></linearGradient>
        <path id="holidaySpark" d="m0-6 1.4 4.6L6 0 1.4 1.4 0 6-1.4 1.4-6 0l4.6-1.4Z" fill="#ffe4a4"/>
      </defs>
      <g stroke="#d6ba6d" stroke-opacity=".31"><circle cx="145" cy="59" r="93"/><circle cx="145" cy="59" r="101"/></g>
      <path d="M305 2Q268 3 208 36m85-33-7 42" stroke="#77977a" stroke-width="2"/>
      <g stroke-width="1.6" stroke="#6d987b" stroke-linecap="round">${needles}</g>
      <path d="M219 0v31m43-27v47M193 0v14" stroke="#dac688"/>
      <g fill="#edcb79"><path d="M213 26h12v6h-12zm44 22h10v5h-10Z"/><circle cx="193" cy="15" r="4"/></g>
      <circle cx="219" cy="52" r="23" fill="url(#holidayRed)"/>
      <path d="M200 51q15-13 36-2m-35-4q13-14 31-5" stroke="#ffc5a1" opacity=".64"/>
      <circle cx="262" cy="67" r="16" fill="url(#holidayGold)"/>
      <path d="m262 55 3 9 8 3-8 3-3 9-3-9-8-3 8-3z" stroke="#fff1bf"/>
      <g transform="translate(87 0)">
        <path d="M47 93h10v27H47z" fill="#b89459"/>
        <path fill="#669b80" d="M52 18 9 103h86L69 77h18L69 50h8Z"/><path fill="#84b397" d="M52 18 27 50h9L15 77h17L8 103h44Z"/>
        <path d="m27 50 42 1 12 17Zm-11 27 54 1 14 14Z" fill="#1d594d" opacity=".46"/>
        <path d="M29 45q16 7 46 4M24 70q20 9 58 6m-62 22q33 8 67 3" stroke="#f7d68d"/>
        <path d="M52 0l3 7 8 1-6 6 1 8-6-4-7 4 2-8-6-6 8-1Z" fill="#ffdc7e"/>
        <circle cx="42" cy="53" r="3.7" fill="#cb5060"/><circle cx="63" cy="79" r="4" fill="#c54856"/><circle cx="37" cy="91" r="3" fill="#f7d68d"/>
      </g>
      <g stroke="#edcc79" stroke-width="2.6"><path d="M199 84c-24-5-8-22 0 0 8-26 26-10 0 0ZM238 93c-18-5-8-16 0 0 5-20 18-7 0 0Z"/></g>
      <path fill="#ac4555" d="M179 87h40v30h-40z"/><path fill="#d16766" d="M177 84h44v8h-44z"/>
      <path fill="#dcba76" d="M224 95h28v22h-28z"/><path fill="#ffe0a0" d="M222 93h32v6h-32zM196 84h6v33h-6zM236 93h5v24h-5z"/>
      <use href="#holidaySpark" x="68" y="24"/><use href="#holidaySpark" x="83" y="82"/><use href="#holidaySpark" x="280" y="90"/>
      <g fill="#f3d088"><circle cx="57" cy="57" r="1.8"/><circle cx="104" cy="15" r="1.5"/><circle cx="184" cy="60" r="1.6"/></g>
    </svg>`;
  }
  const event=(name,title,message,base,glow,accent)=>({name,title,message,base,glow,accent});
  const catalog={
    newyear:event('Ano Novo','Feliz Ano Novo, equipe Claims!','Que o novo ano traga saúde, conquistas e bons encontros.','#172d54','#365382','#ffe298'),
    carnival:event('Carnaval','É Carnaval!','A cor e o ritmo da nossa equipe fazem a festa.','#45266b','#843873','#ffdd80'),
    passion:event('Sexta-feira Santa','Sexta-feira Santa','Um momento de silêncio, reflexão e respeito.','#392f4e','#685171','#eadbb6'),
    easter:event('Páscoa','Feliz Páscoa, equipe Claims!','Que a renovação esteja nos pequenos gestos de cada dia.','#344267','#675683','#ffdc96'),
    tiradentes:event('Tiradentes','Dia de Tiradentes','21 de abril · Uma data para lembrar a luta pela liberdade.','#563138','#7e4742','#ffdbad'),
    labor:event('Dia do Trabalho','Dia do Trabalho','Nosso reconhecimento a cada pessoa que faz parte desta equipe.','#163d50','#23696f','#ffdc93'),
    corpus:event('Corpus Christi','Corpus Christi','Uma tradição de fé e arte nas ruas do Brasil.','#344257','#716044','#ffe1a0'),
    independence:event('Independência do Brasil','Independência do Brasil','7 de setembro · Celebramos a história e a diversidade do nosso país.','#0a493c','#207058','#ffdf67'),
    aparecida:event('Nossa Senhora Aparecida','Nossa Senhora Aparecida','12 de outubro · Dia da Padroeira do Brasil.','#122e5d','#325e8c','#fdda86'),
    pink:event('Outubro Rosa','Outubro Rosa','Um mês de conscientização sobre o câncer de mama.','#692844','#a73966','#ffcade'),
    halloween:event('Halloween','Feliz Halloween!','Doces ou travessuras, equipe Claims?','#231c46','#503570','#ffbd64'),
    remembrance:event('Finados','Dia de Finados','Em memória das pessoas que seguem presentes nas nossas lembranças.','#293f4c','#485f6b','#ffedae'),
    republic:event('Proclamação da República','Proclamação da República','15 de novembro · Uma data para refletir sobre a cidadania.','#15394e','#215c5a','#fdda7c'),
    blue:event('Novembro Azul','Novembro Azul','Um mês dedicado à saúde dos homens e à conscientização sobre o câncer de próstata.','#0e3261','#145892','#bce7ff'),
    blackawareness:event('Consciência Negra','Dia da Consciência Negra','20 de novembro · Reconhecer a história e a cultura negra e combater o racismo todos os dias.','#442c2b','#713e2e','#ffcf7b'),
    christmas:event('Natal','Boas festas, equipe Claims!','Que não faltem bons motivos para celebrar.','#13352d','#365c40','#f8d489')
  };
  const birthday=event('Aniversários de hoje','','Que este novo ciclo traga alegrias e boas surpresas!','#203752','#315e7a','#ffda90');
  const spark=(x,y,size=1)=>`<path transform="translate(${x} ${y}) scale(${size})" fill="#ffe7ae" d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>`;
  const rays=(x,y,count,r1,r2,color,weight=2)=>Array.from({length:count},(_,i)=>
    `<path transform="translate(${x} ${y}) rotate(${i*360/count})" d="M0-${r1}V-${i%2?r2:r2*.84}" stroke="${color}" stroke-linecap="round" stroke-width="${weight}"/>`).join('');
  const ribbon=pink=>{
    const [bright,mid,dark]=pink?['#ffa4ca','#f24895','#aa165e']:['#a9e1ff','#369de9','#1853ac'];
    return `<path fill="${dark}" d="M78 24Q100-15 122 24L119 40Q101 8 81 40Z"/>
      <path fill="${mid}" d="M79 22C67 42 87 68 120 109l13-15C99 60 77 34 87 11Z"/>
      <path fill="${bright}" d="M121 22C133 42 113 68 80 109L67 94C101 60 123 34 113 11Z"/>
      <path fill="#fff" opacity=".36" d="M116 25Q117 45 73 94L76 97Q119 49 116 25Z"/>`;
  };
  const egg=(x,y,rotation,color,pattern)=>`<g transform="translate(${x} ${y}) rotate(${rotation})">
    <path fill="${color}" d="M0-36C24-36 40 35 0 35S-24-36 0-36"/>
    <path stroke="${pattern}" stroke-width="5" fill="none" d="M-20-11Q0 1 20-11M-23 9l12-6 11 8L12 3l11 6M-19 20Q0 30 19 20"/>
    <ellipse cx="-8" cy="-20" rx="4" ry="7" transform="rotate(13)" fill="white" opacity=".46"/></g>`;
  const flame='<path fill="#f6b04d" d="M0-19Q-14-3 0 1Q11-4 0-19"/><path fill="#fff2b9" d="M0-10Q-7-2 0 1Q6 0 0-10"/>';
  // Each burst has a rising trail, two rings of sparks and falling embers.
  // The default SVG also works as a still when animation is turned off.
  function firework(x,y,size,color,delay,angle){
    const dots=Array.from({length:20},(_,index)=>
      '<circle transform="rotate('+(index*18)+')" cy="-'+(index%2?42:35)+'" r="'+(index%2?1.45:1.1)+'"/>').join('');
    return `<g transform="translate(${x} ${y}) scale(${size})" style="--burst-delay:${delay}s">
      <path class="claims-ascent" d="M-9 110Q-2 36 0 0" stroke="${color}" stroke-width="2" pathLength="100" stroke-linecap="round"/>
      <g class="claims-bloom"><g transform="rotate(${angle})">
        <g class="claims-streamers">${rays(0,0,20,12,39,color,1.7)}${rays(0,0,14,6,23,'#fff2d5',1.5)}</g>
        <g class="claims-embers" fill="${color}">${dots}</g>
        ${spark(0,0,.58)}
      </g></g>
    </g>`;
  }
  function newYearSky(){
    const sky=document.createElement('div');
    sky.className='claims-midnight';
    sky.dataset.claimsDecoration='';
    sky.setAttribute('aria-hidden','true');
    sky.innerHTML=[['#ffdc86',-2.2],['#9ae8ff',-.5],['#ffad99',-3.8]].map(([color,delay])=>
      '<svg viewBox="0 0 144 58" fill="none">'+spark(24,19,.34)+spark(118,35,.38)+firework(72,25,.56,color,delay,9)+'</svg>').join('');
    document.querySelector('.topbar .breadcrumb')?.after(sky);
  }
  const scene={
    newyear:()=>firework(100,50,1.06,'#ffdb7f',-1.8,6)+firework(43,72,.68,'#ffa58b',-.12,12)+firework(163,39,.73,'#9fddff',-3.51,18),
    carnival:()=>`<g transform="rotate(-8 100 60)"><path fill="#ed6790" d="M80 60Q46 13 58 1Q87 6 88 57"/><path fill="#5ad3c5" d="M91 50Q80 5 110 1Q122 16 91 50M73 60Q25 45 32 15Q60 13 73 60"/><path fill="#ffc45c" d="M38 37Q82 26 99 50Q115 26 164 37Q166 89 116 82L100 97L84 82Q34 88 38 37"/><path fill="#ae406f" d="M46 44Q79 35 98 55L91 76Q53 85 46 44M154 44Q121 35 102 55L109 76Q147 85 154 44"/><path fill="#39214d" d="M55 51Q79 47 88 66Q62 71 55 51M145 51Q121 47 112 66Q138 71 145 51"/><path fill="#48d0c8" d="m100 45 8 13-8 13-8-13Z"/></g>`,
    passion:()=>`<circle cx="102" cy="50" r="36" fill="#f8d9a4" opacity=".85"/><path fill="#46334e" d="M96 21h10v19h19v9h-19v47H96V49H77v-9h19Z"/><path d="M4 104Q145 52 205 104V120H4Z" fill="#79647b"/><path d="M0 111Q68 76 193 113V120H0Z" fill="#432f4d"/>`,
    easter:()=>`<path fill="#96ceac" d="M54 104Q18 92 19 56Q48 58 54 104M143 107Q188 98 187 50Q153 58 143 107"/>`+egg(98,50,11,'#ffd788','#dd8367')+egg(63,72,-24,'#9adcca','#fff4ce')+egg(126,73,23,'#f2a9bd','#fff0df'),
    tiradentes:()=>`<path fill="#a76e55" d="M0 86 54 39 100 75 142 42 200 80V120H0"/><path fill="#643334" d="m0 90 50-18 80 14 32-12 38 16v30H0Z"/><path stroke="#e6b56f" fill="none" stroke-width="5" d="M55 115V14"/><path fill="#fff2d7" d="M57 15Q88 3 114 15T171 15V78Q144 89 114 78T57 78Z"/><path fill="#c83943" d="m108 26 20 36H88Z"/>`,
    labor:()=>`<g fill="#72b6b5"><circle cx="56" cy="55" r="13"/><circle cx="144" cy="55" r="13"/><path d="M34 97V87a22 17 0 0 1 44 0v10M122 97V87a22 17 0 0 1 44 0v10"/></g><g fill="#fee1ab"><circle cx="100" cy="41" r="18"/><path d="M68 107V87a32 25 0 0 1 64 0v20Z"/></g><path fill="#f5B447" d="M78 40a22 22 0 0 1 44 0h5v5H73v-5Z"/><path d="M100 19v13m-14 76V77m28 31V77" stroke="#e29829" stroke-width="5"/>`,
    corpus:()=>rays(100,47,28,25,52,'#ffd87f')+`<path fill="#d69642" d="M96 63h8v30l21 11v5H75v-5l21-11Z"/><circle cx="100" cy="47" r="26" fill="#fff1c8" stroke="#eab65f" stroke-width="6"/><path stroke="#d89b4f" d="M100 33v28M91 42h18" stroke-width="3"/>`,
    independence:()=>`<g transform="rotate(-7 100 60)"><rect x="36" y="15" width="128" height="88" rx="5" fill="#209966"/><path fill="#ffd758" d="m100 22 55 37-55 37-55-37Z"/><circle cx="100" cy="59" r="23" fill="#183d7c"/><path d="M78 52q22-2 43 14" fill="none" stroke="#fff7dd" stroke-width="4"/><g fill="#fff7dd"><circle cx="92" cy="64" r="2"/><circle cx="99" cy="71" r="1.5"/><circle cx="108" cy="48" r="2"/><circle cx="110" cy="69" r="1.6"/></g></g>`,
    aparecida:()=>rays(100,46,20,29,48,'#e2b55b',1.2)+`<circle cx="100" cy="44" r="18" fill="#c78c68"/><path fill="#e7bb64" d="M83 30 78 8 91 17 100 4 109 17 122 8 117 30Z"/><path d="M84 40Q100 25 116 40L151 104Q100 116 49 104Z" fill="#123164" stroke="#fbdb82" stroke-width="4"/><circle cx="100" cy="45" r="10" fill="#995c47"/><path d="M100 65v22M91 72h18" stroke="#f3d179" stroke-width="4"/>`,
    pink:()=>ribbon(true),blue:()=>ribbon(false),
    halloween:()=>`<circle cx="137" cy="43" r="35" fill="#ffdc8a"/><path fill="#382254" d="M99 34q20-8 27 1l5-5 5 5q11-9 27-1-14 1-14 8-11-4-18 5-7-9-18-5 0-7-14-8"/><path stroke="#82ae6a" d="M80 51Q75 29 93 27" stroke-width="8" fill="none"/><ellipse cx="81" cy="75" rx="50" ry="32" fill="#df6924"/><ellipse cx="81" cy="75" rx="37" ry="34" fill="#f98c30"/><ellipse cx="81" cy="75" rx="19" ry="34" fill="#ffae40"/><path d="M53 72 64 55 74 72ZM89 72 98 55 109 72ZM55 80l13 5 2-4 11 6 12-6 3 5 13-7Q83 117 55 80" fill="#482549"/>`,
    remembrance:()=>`<circle cx="100" cy="41" r="37" fill="#ffe5b0" opacity=".14"/><g transform="translate(100 45)">${flame}</g><rect x="82" y="46" width="36" height="57" rx="4" fill="#eedbb1"/><path d="M82 46h36v12q-4 10-8 0t-10 5q-6 10-10-2l-8-2Z" fill="#fff5d5"/><path fill="#8fae95" d="M101 107Q45 113 33 65Q69 72 78 94 69 72 72 59Q97 81 101 107M110 105Q123 70 164 71Q147 107 110 105"/>`,
    republic:()=>`<circle cx="112" cy="57" r="50" fill="#f9d374"/><path d="M16 86h168v19H16Zm10-10h55Q51 75 38 54h55Q87 76 56 76Zm96 0q25-37 50 0Z" fill="#f9f1d2"/><path fill="#eff3de" stroke="#1b5154" stroke-width="1.5" d="m93 86 3-70 9-4v74Zm15 0V12l10 4 3 70Z"/><path d="M32 94h136" stroke="#448581" stroke-width="4" stroke-dasharray="4 3"/>`,
    blackawareness:()=>`<circle cx="99" cy="55" r="48" fill="#f5b556"/><path d="M71 103l17-30q-28-7-19-33 14-30 42-14 15 7 12 21l10 12-8 3-2 14-14 1 5 26Z" fill="#48221b"/><path fill="#218269" d="M57 63Q29 24 71 14q24-23 51 4l-16 17Z"/><path d="M47 46 109 8M53 57l64-41" stroke="#ef9352" stroke-width="7"/><path d="M95 62a9 9 0 1 0 10 6" stroke="#ffd268" fill="none" stroke-width="4"/><path fill="#be573b" d="m74 91 40 7 14 18H58Z"/>`,
    birthday:()=>`<path fill="#94d5cc" d="M47 104h106v6H47z"/><rect x="56" y="58" width="88" height="46" rx="7" fill="#ffc579"/><path d="M56 83h88v8H56z" fill="#df727b"/><path d="M56 63q0-10 10-10h68q10 0 10 10v8q-6 11-13 0t-13 0-13 0-13 0-13 0-13 0l-10 2Z" fill="#ffeed7"/>`+[78,100,122].map((x,i)=>`<g transform="translate(${x} ${30-i%2*7})">${flame}<path fill="${i===1?'#8edfd1':'#fd8c9e'}" d="M-4 3h8v${20+i%2*7}h-8Z"/></g>`).join('')
  };
  function illustration(id){
    if(id==='christmas')return holidayScene();
    return `<svg class="holiday-art" viewBox="0 0 200 116" aria-hidden="true" fill="none">
      <g stroke="#ffedbc" opacity=".18"><circle cx="100" cy="58" r="72"/><circle cx="100" cy="58" r="79"/></g>
      ${spark(21,27,.75)}${spark(181,88,.65)}${spark(160,20,.49)}${spark(41,94,.48)}${scene[id]()}
    </svg>`;
  }
  function palette(el,item){
    for(const key of ['base','glow','accent'])el.style.setProperty('--event-'+key,item[key]);
  }
  function banner(id,names){
    const item=id==='birthday'?birthday:catalog[id];
    const block=document.createElement('div');
    block.className='holiday-banner'+(names?' claims-birthday':'');
    block.dataset.claimsDecoration='';
    palette(block,item);
    block.innerHTML='<div><small></small><strong></strong><span></span></div>'+illustration(id);
    block.querySelector('small').textContent=names?(names.length===1?'Aniversário de hoje':'Aniversariantes de hoje'):id==='christmas'?'Natal no Claims':'Equipe Claims';
    block.querySelector('strong').textContent=names?'Parabéns, '+new Intl.ListFormat('pt-BR').format(names)+'!':item.title;
    block.querySelector('span').textContent=item.message;
    return block;
  }
  function christmasLights(container=document.body){
    const miniature=container!==document.body;
    const decor=document.createElement('div');
    if(!miniature)decor.dataset.claimsDecoration='';
    decor.className='holiday-overlay';
    decor.setAttribute('aria-hidden','true');
    const garland='<svg viewBox="0 0 300 24" preserveAspectRatio="none"><path d="M0 2Q150 22 300 2" stroke="#799a76" fill="none"/></svg><i></i><i></i>';
    decor.innerHTML='<div class="holiday-lights">'+('<span>'+garland+'</span>').repeat(6)+'</div>';
    for(let i=0;i<(miniature?12:27);i++){
      const snow=document.createElement('i');
      snow.style.cssText='left:'+((i*37+4)%100)+'%;animation-duration:'+((miniature?5:18)+i%11)+'s;animation-delay:-'+((i*17)%29)+'s';
      decor.append(snow);
    }
    container.append(decor);
  }
  let previous='';
  function render(theme,{awareness=null,names=[]}={}){
    const html=document.documentElement;
    const id=Object.hasOwn(catalog,theme)?theme:null;
    const campaign=['pink','blue'].includes(awareness)?awareness:['pink','blue'].includes(id)?id:null;
    const signature=JSON.stringify([id,campaign,names]);
    if(previous===signature)return;
    previous=signature;
    document.querySelectorAll('[data-claims-decoration]').forEach(node=>node.remove());
    delete html.dataset.eventTheme;
    for(const key of ['base','glow','accent'])html.style.removeProperty('--event-'+key);
    const heading=document.querySelector('#mainContent .page-heading');
    if(id){
      html.dataset.eventTheme=id;
      palette(html,catalog[id]);
      if(id==='christmas')christmasLights();
      if(id==='newyear')newYearSky();
      heading?.before(banner(id));
    }
    if(campaign){
      const badge=document.createElement('span');
      badge.dataset.claimsDecoration='';
      badge.className='event-campaign';
      badge.title=catalog[campaign].name;
      badge.innerHTML='<svg viewBox="61 0 78 113" aria-hidden="true">'+ribbon(campaign==='pink')+'</svg><span>'+catalog[campaign].name+'</span>';
      document.querySelector('.topbar .breadcrumb')?.after(badge);
    }
    if(names.length)heading?.before(banner('birthday',names));
  }
  global.ClaimsEventTheme={render,icon,cardArt,catalog,illustration,palette,christmasLights};
})(window);
