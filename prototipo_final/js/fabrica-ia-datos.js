(() => {
  const root = document.getElementById('fx-root');
  if (!root) return;

  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

//  GLOSARIO Y TOOLTIPS

  const gloss = {
    'RPA': ['Robotic Process Automation', 'Robots de software que hacen tareas repetitivas de oficina (descargar, copiar, capturar) como lo haría una persona, sin cansarse.'],
    'OCR': ['Reconocimiento Óptico de Caracteres', 'Tecnología que convierte la foto o el PDF de un documento en texto que la computadora puede leer y usar.'],
    'IA': ['Inteligencia Artificial', 'Programas que aprenden de los datos para leer, clasificar o anticipar cosas, como lo que podría pasar el próximo mes.'],
    'ERP': ['Enterprise Resource Planning', 'El sistema central de la empresa: finanzas, compras, inventario y facturación en un solo lugar.'],
    'BI': ['Business Intelligence (inteligencia de negocios)', 'Tableros e indicadores que convierten los datos en gráficas fáciles de leer para decidir.'],
    'API': ['Application Programming Interface', 'Un “puente” que permite que dos sistemas se pasen datos solos, sin que alguien copie y pegue.'],
    'ETL': ['Extract, Transform, Load (ETL / ELT)', 'Proceso que saca datos de un sistema, los limpia y los carga en otro. ELT hace los mismos pasos en otro orden.'],
    'MDM': ['Master Data Management', 'Gestión de datos maestros: dejar una sola ficha correcta de cada cliente, producto o proveedor.'],
    'CRM': ['Customer Relationship Management', 'Sistema para registrar y dar seguimiento a clientes, ventas y contactos.'],
    'PoC': ['Proof of Concept (prueba de concepto)', 'Una prueba pequeña y rápida con un problema real, antes de invertir en un proyecto grande.'],
    'CDO': ['Chief Data Officer', 'Director de Datos: la persona responsable de que los datos de la empresa sean confiables y se usen bien.'],
    'DAMA-DMBOK': ['Data Management Association – Data Management Body of Knowledge', 'Guía internacional de buenas prácticas para gestionar datos, organizada en 11 áreas.'],
    'RFC': ['Registro Federal de Contribuyentes', 'Clave que identifica a una persona o empresa ante el SAT en México.'],
    'IVA': ['Impuesto al Valor Agregado', 'Impuesto que se suma al precio de productos y servicios; en una factura se muestra aparte.'],
    'SW': ['Software', 'Programas y sistemas de cómputo, a diferencia del equipo físico (hardware).'],
    'Lakehouse': ['Data Lakehouse', 'Lugar único donde se guardan todos tus datos, ordenados y listos para análisis e inteligencia artificial.']
  };

  const shorts = {
    'RPA': 'robots de software que repiten tareas de oficina',
    'OCR': 'lectura automática del texto de imágenes y PDF',
    'IA': 'inteligencia artificial',
    'ERP': 'el sistema central de la empresa: finanzas, compras e inventario',
    'BI': 'tableros que convierten datos en gráficas fáciles de leer',
    'API': 'puente que pasa datos entre sistemas de forma automática',
    'ETL': 'proceso que extrae, limpia y carga datos en otro sistema',
    'MDM': 'gestión de datos maestros: una sola ficha correcta de cada cliente o producto',
    'CRM': 'sistema para dar seguimiento a clientes y ventas',
    'PoC': 'prueba de concepto',
    'CDO': 'Director de Datos',
    'DAMA-DMBOK': 'guía internacional de buenas prácticas para gestionar datos',
    'RFC': 'clave fiscal de una persona o empresa en México',
    'IVA': 'impuesto que se suma al precio',
    'SW': 'software',
    'Lakehouse': 'lugar único donde se guardan tus datos, ordenados'
  };

  Object.keys(shorts).forEach((k) => {
    gloss[k][2] = shorts[k];
  });

  const alias = {
    'ELT': 'ETL',
    'PoCs': 'PoC',
    'APIs': 'API',
    'DAMA': 'DAMA-DMBOK',
    'Data Lakehouse': 'Lakehouse',
    'Data Lake': 'Lakehouse',
    'Data Lakes': 'Lakehouse',
    'Data Warehouse': 'Lakehouse'
  };

  Object.keys(gloss).forEach((k) => {
    alias[k] = k;
  });

  const termRe = new RegExp(
    `(?<![\\wÁ-ú-])(${Object.keys(alias).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\wÁ-ú-])`
  );

  const tip = document.createElement('div');
  tip.id = 'fx-tip';
  tip.setAttribute('role', 'tooltip');
  document.body.append(tip);

  /* Marca cada sigla para mostrar su explicación únicamente en el tooltip */
  function explain(el, local) {
    if (!el) return;
    const skip = 'svg,script,style,button,a,abbr,.fx-def,#fx-tip' + (local ? '' : ',#fx-step-text,#fx-map-note,.fx-dama-info,#fx-scene');
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => !n.nodeValue.trim() || n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const list = [];
    while (walker.nextNode()) list.push(walker.currentNode);

    list.forEach((n) => {
      const parts = n.nodeValue.split(termRe);
      if (parts.length < 2) return;
      const frag = document.createDocumentFragment();
      parts.forEach((p, i) => {
        if (i % 2 === 0) {
          if (p) frag.append(p);
          return;
        }
        const key = alias[p], [full, def] = gloss[key];
        const a = document.createElement('abbr');
        a.className = 'fx-abbr';
        a.tabIndex = 0;
        a.textContent = p;
        a.dataset.full = full;
        a.dataset.def = def;
        frag.append(a);
      });
      n.replaceWith(frag);
    });
  }

  function showTip(a) {
    tip.innerHTML = `<b>${a.dataset.full}</b><span>${a.dataset.def}</span>`;
    tip.classList.add('on');
    const r = a.getBoundingClientRect(), t = tip.getBoundingClientRect();
    tip.style.left = `${Math.min(Math.max(8, r.left + r.width / 2 - t.width / 2), innerWidth - t.width - 8)}px`;
    tip.style.top = `${r.top - t.height - 10 < 8 ? r.bottom + 10 : r.top - t.height - 10}px`;
  }

  const hideTip = () => tip.classList.remove('on');

  ['pointerover', 'focusin'].forEach((t) => root.addEventListener(t, (e) => {
    const a = e.target.closest('.fx-abbr');
    if (a) showTip(a);
  }));

  ['pointerout', 'focusout'].forEach((t) => root.addEventListener(t, (e) => {
    if (e.target.closest('.fx-abbr')) hideTip();
  }));

  root.addEventListener('click', (e) => {
    const a = e.target.closest('.fx-abbr');
    if (a) showTip(a);
    else hideTip();
  });

  addEventListener('scroll', hideTip, { passive: true });

  /* SIMULADOR DE FLUJO (5 PASOS) */

  const steps = [
    ['📥', 'Recepción', 'Llega la factura', 'Un bot RPA descarga la factura del portal o del correo, sin que nadie intervenga.', '> Buscando documentos nuevos...\n✓ factura_ejemplo.pdf descargada'],
    ['🔍', 'OCR + IA', 'La lee', 'OCR + IA identifica quién cobra, cuánto y para cuándo, y lo convierte en campos ordenados.', '{\n  "proveedor": "Empresa Demo",\n  "total": 11600.00,\n  "vence": "2027-01-15"\n}'],
    ['✅', 'Validación', 'Revisa que esté bien', 'Reglas de calidad revisan que las cuentas cuadren, que no esté repetida y que cumpla la norma.', '✓ Subtotal + IVA = Total\n✓ RFC con formato válido\n✓ Sin duplicados'],
    ['🗄️', 'ERP / Cloud', 'La guarda donde toca', 'Los datos viajan por API a tu ERP o nube, sin volver a teclear y guardando su origen (linaje).', '> Enviando al ERP...\n✓ Registro creado\n✓ Origen y hora registrados'],
    ['📊', 'BI en vivo', 'La ves en tu tablero', 'En tableros ejecutivos ves cuánto debes y a quién, con alertas predictivas a tiempo.', '▲ Cuentas por pagar actualizadas\n⚑ Alerta: vencimiento próximo']
  ];

  const stepGlyphs = [
    'M32 8v28M20 26l12 12 12-12M10 40v12h44V40',
    'M14 6h20l10 10v12M34 6v10h10M14 6v48h14M20 24h14M20 32h8M42 36a10 10 0 100 20 10 10 0 000-20M49 51l10 10',
    'M32 6L10 14v17c0 14 10 23 22 28 12-5 22-14 22-28V14zM21 32l8 8 15-16',
    'M18 46a11 11 0 01-1-22 15 15 0 0129-4 11 11 0 012 26zM32 54V34M24 41l8-8 8 8',
    'M8 54h48M14 54V36h8v18M28 54V22h8v32M42 54V12h8v42'
  ];

  const invoice = (extra) => `<rect x="90" y="14" width="140" height="172" rx="10" class="g-paper"/><text x="106" y="40">FACTURA DEMO</text>${[56, 72, 118, 134].map((y, i) => `<rect x="106" y="${y}" width="${i % 2 ? 72 : 108}" height="6" rx="3" class="g-ink g-faint"/>`).join('')}<text x="106" y="170">Total $11,600</text>${extra}`;
  const tick = (y, label, i) => `<g class="g-pop" style="animation-delay:${i * 0.45}s"><circle cx="66" cy="${y}" r="15" class="g-fill"/><path d="M59 ${y}l5 5 9-10" class="g-check"/><text x="94" y="${y + 5}">${label}</text></g>`;

  function scene(i) {
    const art = [
      () => `<rect x="14" y="60" width="62" height="70" rx="10" class="g-soft"/><text x="24" y="150">Portal</text><g>${invoice('').replace(/<text[^]*?<\/text>/g, '')}<animateTransform attributeName="transform" type="translate" values="-90 40;60 0" dur="1.6s" fill="freeze"/></g>`,
      () => invoice('<rect x="100" y="28" width="120" height="18" class="g-box g-pop"/><rect x="100" y="156" width="100" height="20" class="g-box g-pop" style="animation-delay:.8s"/><rect x="84" y="14" width="152" height="3" class="g-beam"/>'),
      () => tick(50, 'Importes cuadran', 0) + tick(100, 'RFC válido', 1) + tick(150, 'Sin duplicados', 2),
      () => `${[60, 96, 132].map((y) => `<path d="M186 ${y}v24c0 20 100 20 100 0v-24" class="g-soft"/><ellipse cx="236" cy="${y}" rx="50" ry="13" class="g-fill"/>`).join('')}<path d="M30 110H180" class="g-line g-flow"/>${[0, 0.5, 1].map((d) => `<rect x="-7" y="-9" width="14" height="18" rx="3" class="g-dot"><animateMotion begin="${d}s" dur="1.5s" repeatCount="indefinite" path="M30 110H180"/></rect>`).join('')}<text x="30" y="92">Tu ERP</text>`,
      () => `<text x="24" y="28">Cuentas por pagar</text>${[60, 90, 75, 120, 105, 140].map((v, n) => `<rect x="${28 + n * 46}" y="${180 - v}" width="28" height="${v}" rx="5" class="g-bar g-multi" style="--a:var(--c${(n % 5) + 1});animation-delay:${n * 0.1}s"/>`).join('')}`
    ];
    return `<svg class="fx-g" viewBox="0 0 320 200" role="img" aria-label="Ilustración: ${steps[i][2]}">${art[i]()}</svg>`;
  }

  /* MAPA VIVO: ORÍGENES -> MOTOR IA -> RESULTADOS */

  const icons = {
    doc: 'M7 3h7l4 4v14H7zM14 3v5h4M10 12h5M10 16h5',
    mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
    web: 'M12 3a9 9 0 100 18 9 9 0 000-18M3 12h18M12 3c-6 5-6 13 0 18M12 3c6 5 6 13 0 18',
    db: 'M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0',
    chart: 'M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-8',
    bell: 'M6 17V11a6 6 0 0112 0v6l2 1H4zM10 21h4',
    ai: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4'
  };

  const nodes = [
    ['doc', 'Facturas', 'Documentos que hoy alguien captura a mano.'],
    ['mail', 'Correos', 'Buzones donde llegan recibos y estados de cuenta.'],
    ['web', 'Portales', 'Sitios externos de donde el robot descarga información.'],
    ['ai', 'Motor IA', 'Lee, valida y ordena los datos con reglas de gobierno.'],
    ['db', 'ERP / Nube', 'El dato limpio llega a tus sistemas.'],
    ['chart', 'Tableros', 'Ves la operación en una sola pantalla.'],
    ['bell', 'Alertas', 'Aviso cuando algo necesita tu atención.']
  ];

  const narrowQuery = matchMedia('(max-width: 640px)');
  const hexP = (r) => Array.from({ length: 6 }, (_, i) => {
    const t = (60 * i - 90) * Math.PI / 180;
    return `${i ? 'L' : 'M'}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
  }).join('') + 'Z';
  const roles = ['ENTRADA', 'ENTRADA', 'ENTRADA', 'NÚCLEO IA', 'SALIDA', 'SALIDA', 'SALIDA'];

  function drawMap() {
    const v = narrowQuery.matches, W = v ? 360 : 900, H = v ? 560 : 370;
    const spots = v
      ? [[60, 60], [180, 60], [300, 60], [180, 270], [60, 480], [180, 480], [300, 480]]
      : [[90, 80], [90, 190], [90, 300], [450, 190], [810, 80], [810, 190], [810, 300]];
    const [cx, cy] = spots[3];

    const links = [0, 1, 2, 4, 5, 6].map((n) => {
      const [x, y0] = spots[n];
      const y = v ? (n < 3 ? y0 + 80 : y0 - 40) : y0; /* en móvil la línea nace debajo de la etiqueta y llega arriba del hexágono */
      const [x1, y1, x2, y2] = n < 3 ? [x, y, cx, cy] : [cx, cy, x, y];
      const d = v
        ? `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`
        : `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
      return `<g class="m-lg" style="--i:${n};--a:var(--c${(n % 5) + 1})"><path d="${d}" class="m-link" data-link="${n}"/>`
        + [0, 1, 2].map((k) => `<circle r="4" class="m-bit"><animateMotion dur="2.7s" begin="${-k * 0.9 - n * 0.2}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')
        + '</g>';
    }).join('');

    const dots = nodes.map(([icon, label], n) => {
      const [x, y] = spots[n], core = n === 3, r = core ? 56 : 32;
      return `<g class="m-node" style="--i:${n};--a:var(--c${(n % 5) + 1})" data-node="${n}" tabindex="0" role="button" aria-label="${label}" transform="translate(${x} ${y})">
        ${core ? '<circle r="98" class="m-orbit2"/><circle r="82" class="m-orbit"/><path d="' + hexP(r) + '" class="m-pulse"/>' : ''}
        <g class="m-body">
          <path class="m-hex" d="${hexP(r)}"/>
          <path class="m-hex-in ${core ? 'm-spin' : ''}" d="${hexP(r - 9)}"/>
          <path class="m-ico" d="${icons[icon]}" transform="${core ? 'translate(-24 -24) scale(2)' : 'translate(-14.4 -14.4) scale(1.2)'}"/>
        </g>
        <text class="m-role" y="${core ? 116 : r + 22}">${roles[n]}</text>
        <text class="m-label" y="${core ? 135 : r + 41}">${label}</text>
      </g>`;
    }).join('');

    const heads = v ? '' : [['ORIGEN', 90], ['PROCESAMIENTO', 450], ['RESULTADOS', 810]].map(([t, x]) => `<text class="m-head" x="${x}" y="24">${t}</text>`).join('');
    const corners = `<path class="m-corner" d="M6 28V6h22M${W - 28} 6h22v22M6 ${H - 28}v22h22M${W - 28} ${H - 6}h22v-22"/>`;

    $('#fx-map').innerHTML = `<svg viewBox="0 0 ${W} ${H}">${corners}${heads}${links}${dots}</svg>`;
    if (calm) $('#fx-map svg').pauseAnimations();
  }

  /* Etiquetas que aparecen y desaparecen: se ven solo en el punto activo */
  const mapBox = $('#fx-map'), mapNote = $('#fx-map-note');
  const idleNote = mapNote.textContent;
  let pinned = -1, shown = -1, tour = null, tourStep = 0, hideT = 0, noteT = 0, touched = false;

  function setNote(text) {
    clearTimeout(noteT);
    if (calm) { mapNote.textContent = text; explain(mapNote, true); return; }
    mapNote.style.opacity = 0;
    noteT = setTimeout(() => { mapNote.textContent = text; explain(mapNote, true); mapNote.style.opacity = 1; }, 180);
  }
  function showNode(n) {
    shown = n;
    $$('[data-node]').forEach((x) => x.classList.toggle('is-on', Number(x.dataset.node) === n));
    $$('[data-link]').forEach((x) => x.classList.toggle('is-on', n === 3 || Number(x.dataset.link) === n));
    setNote(`${nodes[n][1]}: ${nodes[n][2]}`);
  }
  function hideNode() {
    if (shown < 0) return;
    shown = -1;
    $$('[data-node]').forEach((x) => x.classList.remove('is-on'));
    $$('[data-link]').forEach((x) => x.classList.remove('is-on'));
    setNote(idleNote);
  }
  function stopTour() { touched = true; clearInterval(tour); clearTimeout(hideT); tour = null; }
  function togglePin(g) {
    stopTour();
    if (!g) { pinned = -1; hideNode(); return; }
    const n = Number(g.dataset.node);
    if (pinned === n) { pinned = -1; hideNode(); } else { pinned = n; showNode(n); }
  }
  const nodeOf = (e) => e.target.closest('[data-node]');

  mapBox.addEventListener('click', (e) => togglePin(nodeOf(e)));
  mapBox.addEventListener('pointerover', (e) => {
    const g = nodeOf(e);
    if (e.pointerType !== 'mouse' || !g || pinned >= 0) return;
    stopTour(); showNode(Number(g.dataset.node));
  });
  mapBox.addEventListener('pointerout', (e) => {
    const g = nodeOf(e);
    if (e.pointerType !== 'mouse' || pinned >= 0 || !g || g.contains(e.relatedTarget)) return;
    hideNode();
  });
  mapBox.addEventListener('focusin', (e) => {
    const g = nodeOf(e);
    if (g && pinned < 0) { stopTour(); showNode(Number(g.dataset.node)); }
  });
  mapBox.addEventListener('focusout', (e) => {
    if (pinned < 0 && !mapBox.contains(e.relatedTarget)) hideNode();
  });
  mapBox.addEventListener('keydown', (e) => {
    const g = nodeOf(e);
    if (e.key === 'Escape') { pinned = -1; hideNode(); }
    else if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); togglePin(g); }
  });

  /* Recorrido automático hasta que la persona interactúe */
  function startTour() {
    if (calm || touched || tour) return;
    const run = () => {
      showNode(tourStep % nodes.length);
      tourStep++;
      hideT = setTimeout(hideNode, 2300);
    };
    run();
    tour = setInterval(run, 3200);
  }
  if ('IntersectionObserver' in window && !calm) {
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { if (!touched) startTour(); }
      else if (tour) { clearInterval(tour); clearTimeout(hideT); tour = null; hideNode(); }
    }, { threshold: 0.5 }).observe(mapBox);
  }

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('fx-js');

    /* Se quita .sub-section-head para que los títulos no desaparezcan ni se reanimen */
    $$('.fx-hero-copy,.fx-hero-art,.fx-map,.glass-grid-3 > *,.dama-layout > *,.fx-records > *,.corp-box')
      .forEach((el) => el.classList.add('fx-reveal'));

    $$('.fx-reveal').forEach((el) => {
      const idx = Math.min([...el.parentElement.children].indexOf(el), 5);
      el.style.setProperty('--d', `${idx * 0.12}s`);
    });

    const reveal = new IntersectionObserver((list, obs) => list.forEach((x) => {
      const el = x.target;
      if (x.isIntersecting) {
        el.classList.add('is-in');
        setTimeout(() => el.classList.add('is-done'), 1300);
        obs.unobserve(el); /* se anima una sola vez y ya no vuelve a desaparecer */
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    $$('.fx-reveal').forEach((el) => reveal.observe(el));

    new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
      schedule();
    }, { threshold: 0.3 }).observe($('#fx-flow'));
  } else {
    visible = true;
    schedule();
  }

  narrowQuery.addEventListener('change', () => { pinned = -1; shown = -1; drawMap(); });
  drawMap();

  /* CONTROLES DEL SIMULADOR */
  let step = 0, timer = null, playing = !calm, visible = false;

  steps.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fx-step';
    b.style.setProperty('--a', `var(--c${i + 1})`);
    b.innerHTML = `<i aria-hidden="true"><svg viewBox="-4 -4 72 72"><path d="${stepGlyphs[i]}"/></svg></i><b>${s[1]}</b>`;
    b.addEventListener('click', () => {
      playing = false;
      showStep(i);
      schedule();
    });
    $('#fx-steps').append(b);
  });

  function showStep(i) {
    step = i;
    const s = steps[i];
    $('#fx-step-tag').textContent = `PASO 0${i + 1} DE 05`;
    $('#fx-step-title').textContent = s[2];
    $('#fx-step-text').textContent = s[3];
    $('#fx-scene').innerHTML = scene(i);
    explain($('#fx-step-text'), true);
    $('#fx-flow').style.setProperty('--a', `var(--c${i + 1})`);
    $('#fx-fill').style.width = `${i * 25}%`;
    $$('.fx-step').forEach((b, n) => {
      b.classList.toggle('is-active', n === i);
      b.classList.toggle('is-done', n < i);
      b.setAttribute('aria-pressed', n === i);
    });
  }

  function schedule() {
    clearInterval(timer);
    if (playing && visible) timer = setInterval(() => showStep((step + 1) % steps.length), 3500);
    $('#fx-play').textContent = playing ? '❚❚ Pausar' : '▶ Reproducir';
  }

  $('#fx-play').addEventListener('click', () => {
    playing = !playing;
    schedule();
  });

  /* RUEDA DAMA (11 ÁREAS) */
 
  const dama = [
    ['🏛️', 'Gobierno', 'Gobierno de Datos', 'Define políticas y comités: quién puede usar cada dato, cuándo y bajo qué controles.', 'Antes de cambiar el precio de un producto, se sabe quién lo autoriza.'],
    ['📐', 'Arquitectura', 'Arquitectura de Datos', 'Es el plano de dónde viven y cómo viajan los datos entre plataformas, alineado al negocio.', 'Como el plano de una casa antes de construirla.'],
    ['🧩', 'Modelado', 'Modelado y Diseño', 'Ordena entidades y relaciones (modelos conceptual, lógico y físico) para evitar duplicados.', 'Un cliente tiene pedidos y cada pedido tiene productos.'],
    ['💾', 'Almacén', 'Almacenamiento y Operaciones', 'Mantiene bases de datos y Data Lakes disponibles, respaldados y rápidos.', 'Si falla un equipo, la información se puede recuperar.'],
    ['🔒', 'Seguridad', 'Seguridad de Datos', 'Cada persona ve solo lo que le toca: accesos por rol, cifrado y privacidad.', 'Nómina solo la consulta quien está autorizado.'],
    ['🔗', 'Integración', 'Integración e Interoperabilidad', 'Hace que ERPs, portales, robots y APIs se entiendan, con un rastro claro.', 'Una venta actualiza el inventario automáticamente.'],
    ['📄', 'Documentos', 'Documentos y Contenidos', 'Organiza facturas, contratos y expedientes para hallarlos y rastrearlos.', 'Encontrar un contrato en segundos.'],
    ['⭐', 'Maestros', 'Datos Maestros y de Referencia', 'Una sola ficha correcta de clientes, pacientes, productos o tarifas en toda la empresa.', 'El mismo cliente no aparece tres veces.'],
    ['📊', 'BI', 'Data Warehousing y BI', 'Reúne la información en modelos analíticos y tableros para decidir en tiempo real.', 'Comparar las ventas de este mes con las del año pasado.'],
    ['🏷️', 'Metadatos', 'Metadatos', 'Es la etiqueta de cada dato: qué significa y de dónde viene (diccionario y linaje).', 'Saber si “venta” incluye o no el IVA.'],
    ['🎯', 'Calidad', 'Calidad de Datos', 'Mide y corrige que los datos sean exactos y completos antes de alimentar la IA.', 'Detectar correos mal escritos antes de enviar una campaña.']
  ];

  let area = 0, started = false;

  /* Rueda DAMA en SVG. El orden de dama[1..10] es el de las agujas del reloj desde arriba */
  const colors = ['#6fdcef', '#46cfdc', '#4cb8ee', '#6a9cf5', '#8590f2', '#a384f0', '#bc7fe6', '#d878cc', '#ee7a9f', '#efaa55', '#5fd596'];
  const english = [
    'Data Governance',
    'Data Architecture',
    'Data Modeling & Design',
    'Data Storage & Operations',
    'Data Security',
    'Data Integration & Interoperability',
    'Document & Content Management',
    'Reference & Master Data',
    'Warehousing & Business Intelligence',
    'Metadata Management',
    'Data Quality'
  ];
  const labels = [
    ['GOBIERNO', 'DE DATOS'],
    ['ARQUITECTURA', 'DE DATOS'],
    ['MODELADO', 'Y DISEÑO'],
    ['ALMACENAMIENTO', 'Y OPERACIONES'],
    ['SEGURIDAD', 'DE DATOS'],
    ['INTEGRACIÓN E', 'INTEROPERABILIDAD'],
    ['GESTIÓN DE', 'DOCUMENTOS Y', 'CONTENIDO'],
    ['DATOS MAESTROS', 'Y DE REFERENCIA'],
    ['DATA', 'WAREHOUSING', 'Y BI'],
    ['GESTIÓN DE', 'METADATOS'],
    ['CALIDAD', 'DE DATOS']
  ];

  /* Iconos de línea en una caja de 64 x 64 */
  const glyphs = [
    'M32 6L10 14v17c0 14 10 23 22 28 12-5 22-14 22-28V14zM32 13L17 19v12c0 10 6 17 15 21zM40 36a12 12 0 1024 0 12 12 0 10-24 0M46 36l4 4 8-8',
    'M8 10h34v40H8a5 5 0 010-10V10M8 50a5 5 0 01-5-5M19 18h10v7H19zM24 25v7M14 39v-7h21v7M10 39h8v6h-8zM31 39h8v6h-8zM46 10c0-5 16-5 16 0s-16 5-16 0v14c0 5 16 5 16 0V10M46 17c0 5 16 5 16 0M46 38c0-5 16-5 16 0s-16 5-16 0v14c0 5 16 5 16 0V38M46 45c0 5 16 5 16 0',
    'M4 6h18v11H4zM42 6h18v11H42zM23 26h18v11H23zM4 47h18v11H4zM42 47h18v11H42zM22 11h20M13 17v30M51 17v30M32 37v15M22 52h20M13 31h10M41 31h10',
    'M6 12c0-9 34-9 34 0s-34 9-34 0v38c0 9 24 9 28 5M40 12v18M6 25c0 9 34 9 34 0M6 38c0 8 22 9 28 6M38 34h22v11H38zM38 49h22v11H38zM43 39.5h4M43 54.5h4',
    'M14 28h32v28H14zM20 28V18a10 10 0 0120 0v10M30 38a3 3 0 100 6 3 3 0 100-6M30 44v5M40 42l10-4 10 4v8c0 7-5 10-10 12-5-2-10-5-10-12zM45 49l4 4 7-7',
    'M22 24h20v16H22zM22 32H12M12 32V14h-2M12 32v18h-2M42 32h10M42 26l8-12h4M42 38l8 12h4M4 14a3 3 0 106 0 3 3 0 10-6 0M4 50a3 3 0 106 0 3 3 0 10-6 0M54 10l5 4-5 4M54 28l5 4-5 4M54 46l5 4-5 4',
    'M16 12V5h24l10 10v22M9 19v-7h24l10 10v20M3 19h23l10 10v31H3zM26 19v10h10M10 34h16M10 42h14M30 60V42h11l4 5h17l-5 13z',
    'M6 12c0-9 36-9 36 0s-36 9-36 0v36c0 7 18 9 26 7M42 12v18M6 24c0 9 36 9 36 0M6 36c0 8 24 9 30 5M36 46a9 9 0 1018 0 9 9 0 10-18 0M52 52l11 11M58 58l4-4M42 46h2',
    'M4 34h8v18H4zM17 26h8v26h-8zM30 38h6v14h-6zM4 22L19 9l10 9 17-14M37 4h9v9M40 30c0-6 22-6 22 0s-22 6-22 0v26c0 7 22 7 22 0V30M40 43c0 7 22 7 22 0',
    'M4 8h22l24 24-20 20L4 28zM13 17a3 3 0 106 0 3 3 0 10-6 0M38 26h16l8 8v28H34V48M41 40h14M41 47h14M41 54h9',
    'M8 46a26 26 0 1143-20M14 28l4 2M22 16l3 4M34 12v5M46 17l-3 4M22 36l10 9 17-22M34 49a12 12 0 1024 0 12 12 0 10-24 0M40 49l4 4 8-8'
  ];

  const C = 500;
  const xy = (r, deg) => {
    const t = (deg - 90) * Math.PI / 180;
    return `${(C + r * Math.cos(t)).toFixed(1)} ${(C + r * Math.sin(t)).toFixed(1)}`;
  };
  const sector = (r1, r2, a, b) => `M${xy(r2, a)}A${r2} ${r2} 0 0 1 ${xy(r2, b)}L${xy(r1, b)}A${r1} ${r1} 0 0 0 ${xy(r1, a)}Z`;
  const icon = (i, x, y, k) => `<path class="w-icon" d="${glyphs[i]}" transform="translate(${x - 32 * k} ${y - 32 * k}) scale(${k})"/>`;
  const text = (i, x, y) => labels[i].map((l, n) => `<text class="w-label" x="${x}" y="${y + n * 21}">${l}</text>`).join('');

  const slices = dama.slice(1).map((d, k) => {
    const i = k + 1, mid = k * 36;
    const [px, y] = xy(311, mid).split(' ').map(Number);
    const x = px + (i === 3 ? 13 : 0);
    const flip = mid > 100 && mid < 260;
    const arc = flip
      ? `M${xy(428, mid + 18)}A428 428 0 0 0 ${xy(428, mid - 18)}`
      : `M${xy(417, mid - 18)}A417 417 0 0 1 ${xy(417, mid + 18)}`;
    const lines = labels[i].length;

    return `<g class="w-slice" data-area="${i}" style="--w:${colors[i]}" role="button" tabindex="0" aria-label="${d[2]}">
      <path class="w-rim" d="${sector(404, 442, mid - 17.2, mid + 17.2)}"/>
      <path class="w-seg" d="${sector(208, 398, mid - 16.8, mid + 16.8)}"/>
      <path id="w-arc-${i}" d="${arc}" fill="none"/>
      <text class="w-en"><textPath href="#w-arc-${i}" startOffset="50%">${english[i]}</textPath></text>
      ${icon(i, x, y - (lines > 2 ? 40 : 30), 1.05)}${text(i, x, y + (lines > 2 ? 14 : 24))}
      <path class="w-spoke" d="M${xy(158, mid)}L${xy(222, mid)}"/>
      <circle class="w-dot" cx="${xy(222, mid).split(' ')[0]}" cy="${xy(222, mid).split(' ')[1]}" r="9"/>
    </g>`;
  }).join('');

  /* Adorno exterior: anillo, marcas y nodos */
  const deco = Array.from({ length: 20 }, (_, n) => {
    const a = n * 18 + 9;
    const [x, y] = xy(486, a).split(' ');
    return `<path d="M${xy(450, a)}L${xy(482, a)}"/><circle cx="${x}" cy="${y}" r="5" style="fill:${colors[(Math.floor(a / 36 + 0.5) % 10) + 1]}"/>`;
  }).join('');

  $('#fx-wheel').innerHTML = `<svg viewBox="0 0 1000 1000">
    <g class="w-deco"><circle cx="500" cy="500" r="450"/><circle cx="500" cy="500" r="466" stroke-dasharray="90 22"/>${deco}</g>
    ${slices}
    <g class="w-core" data-area="0" style="--w:${colors[0]}" role="button" tabindex="0" aria-label="${dama[0][2]}">
      <circle class="w-orbit" cx="500" cy="500" r="178"/>
      <circle class="w-halo" cx="500" cy="500" r="158"/>
      <circle class="w-disc" cx="500" cy="500" r="146"/>
      ${icon(0, 500, 435, 1.35)}
      <text class="w-title" x="500" y="514">GOBIERNO</text>
      <text class="w-title" x="500" y="547">DE DATOS</text>
      <text class="w-sub" x="500" y="577">DATA GOVERNANCE</text>
    </g>
  </svg>`;

  $$('[data-area]').forEach((g) => {
    g.addEventListener('click', () => showArea(Number(g.dataset.area)));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showArea(Number(g.dataset.area));
      }
    });
  });

  const extra = [
    [['Políticas y reglas de uso', 'Roles y responsables', 'Seguimiento de acuerdos'], 'Nadie sabe quién decide sobre un dato.'],
    [['Mapa de sistemas y flujos', 'Estándares de plataforma', 'Plan de evolución'], 'Cada área compra su sistema y ninguno conversa.'],
    [['Modelo conceptual', 'Modelo lógico', 'Modelo físico'], 'El mismo concepto se guarda de formas distintas.'],
    [['Respaldos y recuperación', 'Monitoreo de rendimiento', 'Ciclo de vida del dato'], 'Los sistemas se caen o tardan y no hay plan de recuperación.'],
    [['Accesos por rol', 'Cifrado y enmascarado', 'Auditoría de accesos'], 'Todos comparten contraseñas o ven todo.'],
    [['Conexiones por API', 'Procesos ETL / ELT', 'Intercambio entre sistemas'], 'Alguien copia datos de un sistema a otro a mano.'],
    [['Clasificación de archivos', 'Control de versiones', 'Retención y consulta'], 'Encontrar un contrato toma horas.'],
    [['Registro dorado', 'Catálogos comunes', 'Eliminación de duplicados'], 'Un cliente aparece con varios nombres.'],
    [['Data Warehouse o Lakehouse', 'Indicadores oficiales', 'Tableros en vivo'], 'Cada junta llega con cifras distintas.'],
    [['Diccionario de datos', 'Catálogo', 'Linaje: origen y cambios'], 'Nadie sabe de dónde sale un número.'],
    [['Reglas de calidad', 'Medición continua', 'Corrección de errores'], 'Se corrigen reportes a mano antes de enviarlos.']
  ];

  function showArea(i) {
    area = (i + dama.length) % dama.length;
    const d = dama[area];
    // $('#dama-tag').textContent = `ÁREA ${String(area + 1).padStart(2, '0')} DE 11`;
    $('#dama-title').textContent = d[2];
    $('#dama-desc').textContent = d[3];
    $('#dama-example').textContent = d[4];
    $('#dama-icon').setAttribute('d', glyphs[area]);
    $('#dama-en').textContent = english[area];
    $('#dama-points').innerHTML = extra[area][0].map((x) => `<li>${x}</li>`).join('');
    $('#dama-sign').textContent = extra[area][1];
    $('.fx-dama-info').style.setProperty('--a', colors[area]);
    $('#fx-wheel').classList.toggle('has-sel', area !== 0);
    explain($('.fx-dama-info'), true);

    const svg = $('#fx-wheel svg'), core = $('.w-core'), act = document.activeElement;
    const on = $(`.w-slice[data-area="${area}"]`);
    $$('.w-slice').sort((p, q) => p.dataset.area - q.dataset.area).forEach((g) => svg.insertBefore(g, core));
    if (on) svg.insertBefore(on, core); /* la seleccionada queda por encima de las vecinas */
    if (act && act !== document.activeElement && act.closest('#fx-wheel')) act.focus({ preventScroll: true });

    if (!calm && on && started) on.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.32)' }, { transform: 'scale(1.2)' }], { duration: 750, easing: 'cubic-bezier(.16,1,.3,1)' });
    if (!calm && started) $('.fx-dama-info').animate([{ opacity: .35, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' });
    $$('[data-area]').forEach((g) => g.setAttribute('aria-pressed', Number(g.dataset.area) === area));
  }

  $('#dama-prev').addEventListener('click', () => showArea(area - 1));
  $('#dama-next').addEventListener('click', () => showArea(area + 1));

  $('#fx-unify').addEventListener('click', (e) => {
    const on = $('#fx-truth').classList.toggle('is-unified');
    e.currentTarget.setAttribute('aria-pressed', on);
    e.currentTarget.textContent = on ? 'Ver el desorden otra vez' : 'Unificar datos';
  });

  $$('.fx-role').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open);
    b.querySelector('em').textContent = open ? 'Cerrar −' : 'Ver función +';
  }));

  root.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.fx-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  showStep(0);
  showArea(0);
  started = true;
  schedule();
  explain(root);

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('fx-js');
    /* Todo el contenido aparece al bajar y se desvanece al salir de la pantalla */
    $$('.fx-hero-copy,.fx-hero-art,.fx-map,.sub-section-head,.glass-grid-3 > *,.dama-layout > *,.fx-records > *,.fx-golden,.corp-box')
      .forEach((el) => el.classList.add('fx-reveal'));
    $$('.fx-reveal').forEach((el) => {
      const idx = Math.min([...el.parentElement.children].indexOf(el), 5);
      el.style.setProperty('--d', `${idx * 0.12}s`);
    });
    const reveal = new IntersectionObserver((list) => list.forEach((x) => {
      const el = x.target;
      if (x.isIntersecting) {
        el.classList.add('is-in');
        setTimeout(() => { if (el.classList.contains('is-in')) el.classList.add('is-done'); }, 1300);
      } else {
        el.classList.remove('is-in', 'is-done');
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    $$('.fx-reveal').forEach((el) => reveal.observe(el));
    new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
      schedule();
    }, { threshold: 0.3 }).observe($('#fx-flow'));
  } else {
    visible = true;
    schedule();
  }

  /* BANNER */

  const heroBox = (x, y, a, h, k) => {
    const b = a / 2;
    return `<g class="h-box" style="--k:${k}"><path class="h-l" d="M${x - a} ${y}L${x} ${y + b}v${h}L${x - a} ${y + h}Z"/><path class="h-r" d="M${x + a} ${y}L${x} ${y + b}v${h}L${x + a} ${y + h}Z"/><path class="h-t" d="M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z"/></g>`;
  };
  const plat = (x, y, a, k) => heroBox(x, y, a, 18, k) + `<path class="h-in" d="M${x} ${y - a * .38}L${x + a * .76} ${y}L${x} ${y + a * .38}L${x - a * .76} ${y}Z" style="--k:${k}"/>`;
  const disc = (x, ty, k, i) => `<g class="h-cyl" style="--k:${k}"><path d="M${x - 52} ${ty}v26a52 26 0 0 0 104 0v-26"/><ellipse cx="${x}" cy="${ty}" rx="52" ry="26"/><circle cx="${x - 30}" cy="${ty + 24}" r="2.6" class="h-led"/><circle cx="${x - 19}" cy="${ty + 28}" r="2.6" class="h-led" style="animation-delay:${i * .4}s"/></g>`;
  const slab = (y, k, i) => heroBox(380, y, 66, 22, k) + [0, 1, 2].map((n) => `<circle cx="${330 + n * 14}" cy="${y + (330 + n * 14 - 314) / 2 + 11}" r="2.5" class="h-led" style="animation-delay:${(i + n) * .3}s"/>`).join('');
  const route = (d) => `<path d="${d}" class="h-route"/>` + [0, 1].map((n) => `<circle r="4.5" class="h-bit"><animateMotion dur="2.6s" begin="${-n * 1.3}s" repeatCount="indefinite" path="${d}"/></circle>`).join('');
  const sat = (rx, ry, dur, k, begin) => `<circle r="5.5" class="h-sat" style="--k:${k}"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="M${380 - rx} 330a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0"/></circle>`;
  const stars = Array.from({ length: 22 }, (_, i) => `<circle class="h-p" cx="${(i * 97 + 30) % 720 + 20}" cy="${(i * 53 + 20) % 380 + 14}" r="${1.3 + (i % 3) * .8}" style="fill:var(--c${(i % 5) + 1});animation-delay:${i * .3}s"/>`).join('');

  $('#fx-hero-art').innerHTML = `<svg viewBox="0 0 760 520">
    <defs>
      <radialGradient id="h-floor">
        <stop offset="0" style="stop-color:var(--c5);stop-opacity:.5"/>
        <stop offset="1" style="stop-color:var(--c5);stop-opacity:0"/>
      </radialGradient>
      <linearGradient id="h-cone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--c2);stop-opacity:.6"/>
        <stop offset="1" style="stop-color:var(--c2);stop-opacity:.04"/>
      </linearGradient>
    </defs>
    <ellipse cx="380" cy="400" rx="380" ry="120" fill="url(#h-floor)"/>
    <ellipse cx="380" cy="330" rx="360" ry="130" class="h-orbit"/>
    <ellipse cx="380" cy="330" rx="275" ry="98" class="h-orbit h-orbit2"/>
    ${stars}
    <path d="M250 140Q300 96 342 142M510 126Q462 92 418 142" class="h-link"/>
    <g>
      ${plat(380, 330, 130, 'var(--c5)')}
      ${slab(300, 'var(--c5)', 0)}
      ${slab(274, 'var(--c1)', 1)}
      ${slab(248, 'var(--c2)', 2)}
      ${slab(222, 'var(--c5)', 3)}
      <path d="M346 186H414L446 222H314Z" fill="url(#h-cone)"/>
      <g transform="translate(380 150)">
        <g class="h-float">
          <ellipse rx="66" ry="20" transform="rotate(-18)" class="h-ring"/>
          <ellipse rx="66" ry="20" transform="rotate(18)" class="h-ring h-ring2"/>
          <path d="${hexP(40)}" class="h-hex" style="--k:var(--c2)"/>
          <path d="${hexP(29)}" class="h-hex-in m-spin"/>
          <text y="8" class="h-code h-big">IA</text>
        </g>
      </g>
    </g>
    <g>
      ${plat(130, 370, 105, 'var(--c1)')}
      ${heroBox(155, 306, 30, 52, 'var(--c5)')}
      ${heroBox(100, 338, 30, 34, 'var(--c2)')}
      ${heroBox(135, 372, 30, 20, 'var(--c3)')}
      <g transform="translate(130 262)">
        <g class="h-float">
          <rect x="-44" y="-20" width="88" height="40" rx="11" class="h-holo" style="--k:var(--c1)"/>
          <text y="7" class="h-code"></></text>
        </g>
      </g>
    </g>
    <g>
      ${plat(630, 370, 105, 'var(--c4)')}
      ${disc(630, 336, 'var(--c4)', 0)}
      ${disc(630, 306, 'var(--c1)', 1)}
      ${disc(630, 276, 'var(--c5)', 2)}
      <g transform="translate(630 205)">
        <g class="h-float">
          <ellipse rx="52" ry="17" class="h-ring" style="--k:var(--c4)"/>
          <path class="h-shield" transform="translate(-30 -30) scale(.95)" d="M32 6L10 14v17c0 14 10 23 22 28 12-5 22-14 22-28V14zM21 32l8 8 15-16"/>
        </g>
      </g>
    </g>
    <g transform="translate(205 140) rotate(-7)">
      <g class="h-float h-slow">
        <rect x="-44" y="-56" width="88" height="112" rx="10" class="h-card" style="--k:var(--c1)"/>
        <text y="-37" class="h-tiny">FACTURA</text>
        ${[-20, -6, 8].map((y, i) => `<rect x="-30" y="${y}" width="${i % 2 ? 40 : 60}" height="5" rx="2.5" class="h-line"/>`).join('')}
        <text y="40" class="h-tiny h-strong">$11,600</text>
        <rect x="-44" y="-56" width="88" height="3" class="h-scan"/>
      </g>
    </g>
    <g transform="translate(555 128) rotate(6)">
      <g class="h-float">
        <rect x="-52" y="-44" width="104" height="88" rx="10" class="h-card" style="--k:var(--c4)"/>
        <text y="-26" class="h-tiny">BI EN VIVO</text>
        ${[22, 40, 30, 54].map((v, i) => `<rect x="${-34 + i * 19}" y="${30 - v}" width="13" height="${v}" rx="3" class="h-bar" style="--k:var(--c${[1, 2, 3, 5][i]});animation-delay:${-i * .5}s"/>`).join('')}
      </g>
    </g>
    ${route('M185 420Q270 480 345 410')}
    ${route('M415 410Q490 480 575 420')}
    ${sat(360, 130, 14, 'var(--c1)', 0)}
    ${sat(275, 98, 10, 'var(--c2)', -3)}
    ${sat(360, 130, 14, 'var(--c3)', -7)}
    <text x="130" y="506" class="h-lab">FÁBRICA SW</text>
    <text x="380" y="506" class="h-lab">RPA + IA</text>
    <text x="630" y="506" class="h-lab">DATA GOVERNANCE</text>
  </svg>`;

  if (calm) $('#fx-hero-art svg').pauseAnimations();

  const heroEl = $('.fx-hero'), heroArt = $('#fx-hero-art');
  if (!calm) {
    heroEl.addEventListener('pointermove', (e) => {
      const r = heroEl.getBoundingClientRect();
      heroArt.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      heroArt.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    heroEl.addEventListener('pointerleave', () => {
      heroArt.style.setProperty('--px', 0);
      heroArt.style.setProperty('--py', 0);
    });
  }

  const reveal = new IntersectionObserver((list) => {
  list.forEach((x) => {
    x.target.classList.toggle('is-in', x.isIntersecting);
  });
}, { threshold: 0.12 });
})();