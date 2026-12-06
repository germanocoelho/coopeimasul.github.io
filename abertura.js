/* COOPIMS | Abertura "A trama da cooperação"
   O contorno de Mato Grosso do Sul se desenha em ouro; as aldeias dos cooperados acendem
   como sementes; de cada uma parte um fio que corre até Campo Grande, a sede. Os fios se
   encontram, a trama se fecha num anel trançado e dele nasce o selo da COOPIMS. A tela se
   abre num círculo que cresce do centro. Aparece em toda entrada; um toque pula. */
(function(){
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MS = 'M448.5,197.5 L449.3,198.9 L447.9,200.8 L450.0,205.0 L446.6,205.8 L443.6,213.6 L446.0,223.5 L444.9,226.7 L445.9,233.6 L442.9,241.8 L439.3,245.2 L428.0,248.7 L419.7,260.6 L415.2,264.3 L412.7,271.1 L413.5,281.0 L411.0,283.2 L407.9,283.7 L404.5,290.5 L400.0,292.4 L399.8,295.9 L401.5,299.8 L400.8,303.7 L395.2,312.9 L390.0,313.1 L388.6,315.0 L388.3,316.8 L390.9,320.9 L389.5,324.9 L385.1,328.0 L383.5,332.2 L377.3,338.2 L373.7,346.8 L368.0,352.9 L354.4,360.1 L348.5,365.6 L341.1,368.5 L336.8,372.1 L335.5,375.7 L331.6,380.9 L322.5,384.4 L312.4,390.7 L309.2,394.2 L307.8,396.8 L307.7,403.9 L302.7,414.7 L300.6,417.8 L289.5,422.7 L284.6,439.7 L283.4,449.9 L273.5,456.9 L271.8,453.4 L269.9,453.3 L266.9,450.7 L265.7,447.7 L262.3,446.0 L258.7,445.9 L257.8,444.0 L256.6,444.6 L253.4,442.4 L251.6,445.3 L248.7,444.9 L244.7,446.4 L244.0,447.7 L242.2,447.1 L240.1,448.6 L239.9,450.7 L236.2,450.5 L233.0,452.5 L230.5,450.9 L223.3,452.9 L219.8,450.8 L218.1,452.7 L214.2,450.7 L212.9,448.3 L213.3,437.1 L211.9,436.9 L210.9,432.9 L208.0,432.0 L208.6,428.7 L206.7,424.0 L209.6,418.0 L207.0,414.8 L207.1,412.5 L208.7,411.4 L207.5,409.2 L208.7,407.9 L207.7,405.7 L204.8,405.5 L201.2,388.6 L201.9,385.3 L203.8,383.9 L203.9,377.9 L196.9,368.9 L197.2,362.8 L194.8,362.6 L191.4,356.7 L172.7,356.4 L171.1,354.1 L167.1,353.1 L164.6,350.4 L163.1,345.0 L157.3,346.2 L154.4,351.9 L150.1,354.6 L150.4,355.6 L146.8,353.1 L145.9,355.5 L144.6,354.1 L143.0,355.4 L142.0,354.5 L141.4,356.8 L139.5,357.8 L137.3,354.7 L136.2,355.8 L131.4,353.4 L127.0,354.9 L125.4,354.3 L125.7,353.6 L121.7,354.0 L120.8,352.8 L118.6,354.9 L115.9,353.1 L114.5,354.5 L111.7,353.8 L111.0,352.3 L107.7,351.4 L101.0,350.7 L99.1,346.2 L94.2,346.0 L92.6,346.6 L92.3,348.5 L90.4,347.9 L89.1,349.3 L87.8,347.6 L84.9,348.2 L82.7,347.7 L82.0,345.7 L79.5,345.8 L78.6,342.7 L80.5,341.4 L82.1,336.5 L81.5,335.3 L83.4,334.1 L80.4,332.3 L83.3,329.2 L83.5,327.9 L81.6,326.4 L84.9,323.4 L82.3,321.3 L81.9,319.6 L83.3,317.9 L81.0,316.4 L80.5,314.3 L86.4,303.8 L86.5,302.7 L82.9,300.5 L86.6,297.1 L86.0,292.6 L86.9,290.4 L85.7,287.1 L88.4,283.7 L88.3,281.6 L85.9,281.8 L84.4,279.5 L82.5,279.1 L86.1,275.1 L84.5,273.2 L80.9,273.0 L82.3,270.6 L86.0,270.3 L83.0,266.0 L81.2,268.2 L79.6,268.1 L80.3,264.8 L78.1,263.1 L78.9,260.9 L77.8,257.5 L78.9,253.2 L74.4,249.6 L73.8,243.1 L70.3,243.5 L70.3,241.3 L72.4,239.7 L70.0,238.4 L74.1,234.8 L76.2,234.7 L77.4,232.1 L79.6,232.0 L80.9,230.0 L83.8,231.1 L86.2,227.1 L71.9,215.2 L90.1,174.6 L94.0,174.5 L94.8,173.3 L93.5,171.4 L93.5,167.1 L91.0,167.1 L102.0,130.1 L107.4,129.6 L101.1,124.1 L99.8,119.3 L93.4,107.0 L95.4,107.0 L95.4,105.9 L93.5,103.9 L94.0,101.5 L90.6,97.4 L89.5,92.0 L91.8,92.3 L93.0,90.3 L96.1,98.3 L95.3,100.7 L97.6,100.8 L99.6,105.7 L101.0,105.5 L103.2,108.5 L106.2,108.8 L107.5,111.2 L107.8,109.6 L111.4,106.9 L119.0,106.2 L118.0,105.1 L123.5,103.6 L125.2,104.4 L128.9,101.6 L133.4,94.9 L132.2,94.9 L132.2,93.1 L136.0,90.5 L137.7,90.5 L138.5,87.8 L140.4,86.3 L139.6,85.4 L140.7,84.8 L139.5,84.1 L140.2,82.6 L142.5,82.3 L145.2,78.0 L149.7,79.7 L149.7,78.4 L150.6,79.4 L156.1,78.6 L157.4,76.7 L160.4,79.2 L165.0,75.6 L166.1,76.9 L168.0,76.1 L170.5,72.9 L172.7,73.4 L174.0,71.2 L176.4,71.3 L177.8,70.0 L181.0,71.1 L181.3,70.2 L183.4,72.1 L183.1,74.0 L184.4,75.1 L186.2,74.7 L186.9,76.2 L187.6,75.1 L189.6,75.5 L188.8,76.0 L189.6,76.6 L190.3,75.7 L192.0,77.5 L193.8,77.3 L195.0,79.1 L199.4,80.5 L201.7,79.6 L202.3,80.7 L202.5,79.7 L205.4,81.6 L205.4,84.3 L208.7,87.6 L216.4,89.5 L217.8,91.4 L220.8,91.0 L224.5,95.2 L229.5,97.2 L230.4,96.0 L236.6,96.4 L239.1,94.8 L243.4,95.6 L248.8,92.3 L249.3,89.9 L258.1,86.9 L259.5,88.0 L263.4,88.0 L264.1,90.3 L268.5,92.7 L268.3,96.0 L271.0,97.7 L274.4,97.2 L279.2,94.4 L284.2,95.3 L286.6,87.9 L291.1,86.4 L295.0,81.7 L297.4,80.5 L298.0,77.1 L303.9,73.4 L305.4,74.8 L304.0,97.8 L298.8,98.3 L296.2,100.0 L291.3,108.6 L291.3,112.4 L295.9,112.3 L299.9,116.4 L304.7,117.4 L306.4,115.4 L308.8,115.5 L310.1,117.4 L316.3,118.9 L318.5,115.8 L321.1,117.2 L328.6,117.1 L331.9,119.0 L337.3,118.9 L333.5,121.3 L335.7,134.1 L337.4,135.9 L339.8,136.3 L343.7,133.3 L350.4,134.1 L353.7,136.2 L351.6,139.9 L347.7,140.7 L347.3,142.8 L343.0,147.0 L345.4,152.5 L354.2,155.4 L362.4,155.3 L364.5,153.5 L370.0,155.4 L376.0,163.1 L384.0,164.2 L385.3,166.5 L387.7,167.1 L389.2,170.0 L391.1,169.9 L392.7,171.8 L396.6,170.9 L401.1,175.6 L411.5,180.4 L415.7,179.9 L423.9,182.1 L426.6,185.1 L429.8,185.0 L432.7,188.1 L435.3,187.3 L441.4,190.0 L445.0,194.2 L444.4,195.2 Z';
  var P = [[83, 320], [85, 277], [85, 348], [97, 344], [109, 283], [126, 300], [126, 348], [132, 324], [149, 239], [154, 266], [163, 216], [174, 283], [188, 207], [202, 283], [202, 249], [202, 291], [213, 216], [221, 246], [221, 288], [222, 266], [225, 365], [227, 239], [228, 246], [239, 278], [246, 329], [246, 376], [256, 226], [267, 365], [273, 278], [284, 246]], CX = 256, CY = 255;
  var css = [
  '#co-ab{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;cursor:pointer;overflow:hidden}',
  '#co-ab .fundo{position:absolute;inset:0;width:100%;height:100%}',
  '#co-ab .fundo rect.tela{fill:#08180F}',
  '#co-ab .fundo .furo{transform-box:fill-box;transform-origin:center;transform:scale(0)}',
  '#co-ab.sai .fundo .furo{animation:coFuro 1.15s cubic-bezier(.7,0,.2,1) forwards}',
  '@keyframes coFuro{to{transform:scale(1)}}',
  '#co-ab .ceu{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,rgba(21,101,166,.38),transparent 62%),radial-gradient(ellipse at 50% 100%,rgba(27,94,32,.45),transparent 60%);opacity:0;animation:coOp 1.6s ease forwards}',
  '#co-ab .trama{position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(199,154,42,.9) 0 1px,transparent 1px 18px),repeating-linear-gradient(-45deg,rgba(199,154,42,.9) 0 1px,transparent 1px 18px);-webkit-mask-image:radial-gradient(circle at 50% 44%,#000 0,transparent 58%);mask-image:radial-gradient(circle at 50% 44%,#000 0,transparent 58%);opacity:0;animation:coTrama 2.4s ease .3s forwards}',
  '@keyframes coTrama{to{opacity:.09}}',
  '#co-ab.sai .ceu,#co-ab.sai .trama{opacity:0;transition:opacity .45s}',
  '#co-ab .palco{position:relative;display:grid;justify-items:center;gap:10px;transition:opacity .5s,transform .9s cubic-bezier(.7,0,.2,1)}',
  '#co-ab.sai .palco{opacity:0;transform:scale(1.35)}',
  '#co-ab svg.mapa{width:min(760px,94vw,68vh);height:auto;overflow:visible;display:block}',
  '#co-ab .contorno{fill:url(#coGradMS);fill-opacity:0;stroke:#C79A2A;stroke-width:2.4;stroke-linejoin:round;stroke-dasharray:2600;stroke-dashoffset:2600;animation:coTraco 1.6s cubic-bezier(.6,0,.25,1) .2s forwards,coPreenche 1.2s ease 1.5s forwards,coRecua .9s ease 3.05s forwards}',
  '@keyframes coPreenche{to{fill-opacity:.2}}',
  '@keyframes coRecua{to{fill-opacity:.06;stroke-opacity:.3}}',
  '#co-ab .semente{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:coPop .5s cubic-bezier(.3,1.7,.5,1) forwards}',
  '#co-ab .semente circle.h{fill:rgba(199,154,42,.28)}#co-ab .semente circle.p{fill:#F4D27A}',
  '@keyframes coPop{to{transform:scale(1)}}',
  '#co-ab .fio{fill:none;stroke-width:1.5;stroke-linecap:round;stroke-dasharray:var(--l);stroke-dashoffset:var(--l);opacity:.9;animation:coTraco .9s cubic-bezier(.5,0,.3,1) forwards,coApaga .8s ease 3.1s forwards}',
  '#co-ab .fio.v{stroke:#43A047}#co-ab .fio.a{stroke:#42A5F5}',
  '#co-ab .pulso{fill:none;stroke:#FFE7A3;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:6 var(--l);stroke-dashoffset:0;opacity:0;animation:coPulso 1s cubic-bezier(.4,0,.6,1) forwards}',
  '@keyframes coPulso{0%{opacity:0;stroke-dashoffset:0}15%{opacity:1}100%{opacity:0;stroke-dashoffset:calc(var(--l) * -1)}}',
  '@keyframes coApaga{to{opacity:.18}}',
  '#co-ab .sede{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:coPop .6s cubic-bezier(.3,1.7,.5,1) 2.25s forwards}',
  '#co-ab .onda{fill:none;stroke:#F4D27A;stroke-width:2;transform-box:fill-box;transform-origin:center;opacity:0;animation:coOnda 1.3s ease-out forwards}',
  '@keyframes coOnda{0%{opacity:.9;transform:scale(.2)}100%{opacity:0;transform:scale(3.2)}}',
  '#co-ab .anel{transform-box:fill-box;transform-origin:center;opacity:0;animation:coOp .6s ease 2.75s forwards}',
  '#co-ab .anel circle{fill:none;stroke-linecap:round}',
  '#co-ab .anel .r1{stroke:#C79A2A;stroke-width:3;stroke-dasharray:14 9;animation:coGira 14s linear infinite}',
  '#co-ab .anel .r2{stroke:#1B8A3A;stroke-width:3;stroke-dasharray:9 14;stroke-dashoffset:11;animation:coGira 14s linear infinite reverse}',
  '#co-ab .anel .r3{stroke:#2E7FC4;stroke-width:1.4;stroke-dasharray:2 6;animation:coGira 22s linear infinite}',
  '@keyframes coGira{to{transform:rotate(360deg)}}',
  '#co-ab .anel circle{transform-box:fill-box;transform-origin:center}',
  '#co-ab .selo{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.4) rotate(-12deg);animation:coSelo 1s cubic-bezier(.3,1.45,.5,1) 2.95s forwards}',
  '@keyframes coSelo{to{opacity:1;transform:none}}',
  '#co-ab .brilho{fill:url(#coLuz);opacity:0;animation:coOp 1.2s ease 2.8s forwards}',
  '@keyframes coTraco{to{stroke-dashoffset:0}}@keyframes coOp{to{opacity:1}}',
  '#co-ab .nome{text-align:center;font-family:Petrona,Georgia,serif;color:#F5EFE0}',
  '#co-ab .nome b{display:block;font-size:clamp(2.3rem,7vw,3.9rem);font-weight:800;letter-spacing:.14em;padding-left:.14em;line-height:1}',
  '#co-ab .nome b i{display:inline-block;font-style:normal;opacity:0;animation:coLetra .65s cubic-bezier(.2,1.5,.4,1) forwards}',
  '#co-ab .nome b i.c{color:#F5EFE0}#co-ab .nome b i.m{color:#4CB860}',
  '#co-ab .nome b i:nth-child(odd){transform:translateY(-30px) rotate(-6deg)}#co-ab .nome b i:nth-child(even){transform:translateY(30px) rotate(6deg)}',
  '@keyframes coLetra{to{opacity:1;transform:none}}',
  '#co-ab .nome .sub{display:block;margin-top:10px;font-family:"Public Sans",system-ui,sans-serif;font-size:clamp(.6rem,1.6vw,.8rem);font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(245,239,224,.78);opacity:0;animation:coOp .9s ease 3.75s forwards}',
  '#co-ab .nome .lema{display:block;margin-top:12px;font-style:italic;font-size:clamp(.85rem,2.2vw,1.05rem);color:#E9C76B;opacity:0;animation:coOp 1s ease 4.15s forwards}',
  '#co-ab .filete{display:block;width:0;height:1px;margin:12px auto 0;background:linear-gradient(90deg,transparent,#C79A2A,transparent);animation:coFilete 1s ease 3.6s forwards}',
  '@keyframes coFilete{to{width:min(360px,70vw)}}',
  '#co-ab .pular{position:absolute;bottom:22px;right:24px;font:600 .62rem/1 "Public Sans",system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:rgba(245,239,224,.5);transition:opacity .3s}',
  '#co-ab.sai .pular{opacity:0}',
  '@media (max-height:560px){#co-ab svg.mapa{width:min(340px,64vw,52vh)}#co-ab .nome .lema{display:none}}',
  '@media (prefers-reduced-motion:reduce){#co-ab *{animation-duration:.01s!important;animation-delay:0s!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* sementes e fios: cada aldeia acende e manda um fio até a sede */
  var ordem = P.slice().sort(function(a, b){ return Math.atan2(a[1] - CY, a[0] - CX) - Math.atan2(b[1] - CY, b[0] - CX); });
  var fios = '', sementes = '', pulsos = '';
  ordem.forEach(function(p, i){
    var x = p[0], y = p[1], dx = CX - x, dy = CY - y, dist = Math.sqrt(dx * dx + dy * dy) || 1;
    var curva = (i % 2 ? 1 : -1) * Math.min(60, dist * .35);
    var mx = (x + CX) / 2 - dy / dist * curva, my = (y + CY) / 2 + dx / dist * curva;
    var L = Math.round(dist * 1.25 + 20);
    var dS = (0.95 + i * 0.035).toFixed(2), dF = (1.35 + i * 0.03).toFixed(2), dP = (2.05 + (i % 6) * 0.07).toFixed(2);
    var d = 'M' + x + ' ' + y + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + CX + ' ' + CY;
    fios += '<path class="fio ' + (i % 2 ? 'v' : 'a') + '" style="--l:' + L + ';animation-delay:' + dF + 's,3.1s" d="' + d + '"/>';
    pulsos += '<path class="pulso" style="--l:' + L + ';animation-delay:' + dP + 's" d="' + d + '"/>';
    sementes += '<g class="semente" style="animation-delay:' + dS + 's"><circle class="h" cx="' + x + '" cy="' + y + '" r="7"/><circle class="p" cx="' + x + '" cy="' + y + '" r="3.2"/></g>';
  });
  var letras = 'COOPIMS'.split('').map(function(c, k){ return '<i class="' + (k < 4 ? 'c' : 'm') + '" style="animation-delay:' + (3.3 + k * 0.07).toFixed(2) + 's">' + c + '</i>'; }).join('');
  var S = 92; /* raio do selo */
  var html = '<div id="co-ab" aria-hidden="true">' +
    '<svg class="fundo" preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100"><defs><mask id="coMask"><rect x="-100" y="-100" width="300" height="300" fill="#fff"/>' +
    '<circle class="furo" cx="50" cy="50" r="90" fill="#000"/></mask></defs>' +
    '<rect class="tela" x="-100" y="-100" width="300" height="300" mask="url(#coMask)"/></svg>' +
    '<div class="ceu"></div><div class="trama"></div>' +
    '<div class="palco"><svg class="mapa" viewBox="40 20 440 487"><defs>' +
      '<linearGradient id="coGradMS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1B5E20"/><stop offset=".5" stop-color="#1B5E20"/><stop offset=".52" stop-color="#1565A6"/><stop offset="1" stop-color="#1565A6"/></linearGradient>' +
      '<radialGradient id="coLuz"><stop offset="0" stop-color="#F4D27A" stop-opacity=".5"/><stop offset="1" stop-color="#F4D27A" stop-opacity="0"/></radialGradient></defs>' +
      '<path class="contorno" d="' + MS + '"/>' + fios + pulsos + sementes +
      '<circle class="brilho" cx="' + CX + '" cy="' + CY + '" r="' + (S + 70) + '"/>' +
      '<circle class="onda" cx="' + CX + '" cy="' + CY + '" r="22" style="animation-delay:2.3s"/><circle class="onda" cx="' + CX + '" cy="' + CY + '" r="22" style="animation-delay:2.55s"/>' +
      '<g class="sede"><circle cx="' + CX + '" cy="' + CY + '" r="9" fill="#F4D27A"/><circle cx="' + CX + '" cy="' + CY + '" r="4" fill="#08180F"/></g>' +
      '<g class="anel"><circle class="r1" cx="' + CX + '" cy="' + CY + '" r="' + (S + 14) + '"/><circle class="r2" cx="' + CX + '" cy="' + CY + '" r="' + (S + 14) + '"/><circle class="r3" cx="' + CX + '" cy="' + CY + '" r="' + (S + 26) + '"/></g>' +
      '<image class="selo" href="identidade-visual/selo_coopims.webp" x="' + (CX - S * .9) + '" y="' + (CY - S) + '" width="' + (S * 1.8) + '" height="' + (S * 2) + '"/>' +
    '</svg><div class="nome"><b>' + letras + '</b><span class="filete"></span>' +
    '<span class="sub">Cooperativa Estadual dos Povos Indígenas de Mato Grosso do Sul</span>' +
    '<span class="lema">Cada aldeia, um fio. Juntos, a trama.</span></div></div>' +
    '<span class="pular">toque para entrar</span></div>';

  function abrir(){
    var velho = document.getElementById('co-ab'); if(velho) velho.remove();
    var t = document.createElement('div'); t.innerHTML = html; var ab = t.firstElementChild;
    document.body.insertBefore(ab, document.body.firstChild);
    document.documentElement.style.overflow = 'hidden';
    var feito = false;
    function fim(){
      if(feito) return; feito = true; ab.classList.add('sai');
      document.documentElement.style.overflow = '';
      window.dispatchEvent(new Event('abertura-fim'));
      setTimeout(function(){ ab.remove(); }, 1200);
    }
    setTimeout(fim, reduz ? 700 : 6200);
    ab.addEventListener('click', fim);
    addEventListener('keydown', function k(e){ if(e.key === 'Escape' || e.key === 'Enter' || e.key === ' '){ fim(); removeEventListener('keydown', k); } });
  }
  abrir();
  addEventListener('pageshow', function(e){ if(e.persisted) abrir(); });
})();
