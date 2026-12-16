(() => {
  const root = document.getElementById('fx-root');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Simulador: [icono, nombre, título, texto, consola] */
  const steps = [
    ['📥', 'Recepción', 'Llega la factura', 'Un bot RPA descarga la factura del portal o del correo, sin que nadie intervenga.', '> Buscando documentos nuevos...\n✓ factura_ejemplo.pdf descargada'],
    ['🔍', 'OCR + IA', 'La lee', 'OCR + IA identifica quién cobra, cuánto y para cuándo, y lo convierte en campos ordenados.', '{\n  "proveedor": "Empresa Demo",\n  "total": 11600.00,\n  "vence": "2027-01-15"\n}'],
    ['✅', 'Validación', 'Revisa que esté bien', 'Reglas de calidad revisan que las cuentas cuadren, que no esté repetida y que cumpla la norma.', '✓ Subtotal + IVA = Total\n✓ RFC con formato válido\n✓ Sin duplicados'],
    ['🗄️', 'ERP / Cloud', 'La guarda donde toca', 'Los datos viajan por API a tu ERP o nube, sin volver a teclear y guardando su origen (linaje).', '> Enviando al ERP...\n✓ Registro creado\n✓ Origen y hora registrados'],
    ['📊', 'BI en vivo', 'La ves en tu tablero', 'En tableros ejecutivos ves cuánto debes y a quién, con alertas predictivas a tiempo.', '▲ Cuentas por pagar actualizadas\n⚑ Alerta: vencimiento próximo']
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

  /* Mapa vivo: orígenes → motor IA → resultados */
  const icons = {
    doc: 'M7 3h7l4 4v14H7zM14 3v5h4M10 12h5M10 16h5', mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
    web: 'M12 3a9 9 0 100 18 9 9 0 000-18M3 12h18M12 3c-6 5-6 13 0 18M12 3c6 5 6 13 0 18',
    db: 'M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0',
    chart: 'M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-8', bell: 'M6 17V11a6 6 0 0112 0v6l2 1H4zM10 21h4',
    ai: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4'
  };
  const nodes = [
    ['doc', 'Facturas', 'Documentos que hoy alguien captura a mano.'], ['mail', 'Correos', 'Buzones donde llegan recibos y estados de cuenta.'], ['web', 'Portales', 'Sitios externos de donde el robot descarga información.'],
    ['ai', 'Motor IA', 'Lee, valida y ordena los datos con reglas de gobierno.'],
    ['db', 'ERP / Nube', 'El dato limpio llega a tus sistemas.'], ['chart', 'Tableros', 'Ves la operación en una sola pantalla.'], ['bell', 'Alertas', 'Aviso cuando algo necesita tu atención.']
  ];
  const narrowQuery = matchMedia('(max-width: 640px)');
  function drawMap() {
    const v = narrowQuery.matches;
    const spots = v
      ? [[60, 50], [180, 50], [300, 50], [180, 230], [60, 410], [180, 410], [300, 410]]
      : [[90, 60], [90, 180], [90, 300], [450, 180], [810, 60], [810, 180], [810, 300]];
    const [cx, cy] = spots[3];
    const links = [0, 1, 2, 4, 5, 6].map((n) => {
      const [x, y] = spots[n];
      const [x1, y1, x2, y2] = n < 3 ? [x, y, cx, cy] : [cx, cy, x, y];
      const d = v ? `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}` : `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
      return `<path d="${d}" class="m-link" style="--a:var(--c${(n % 5) + 1})" data-link="${n}"/>` + [0, 1, 2].map((k) => `<circle r="5" class="m-bit" style="--a:var(--c${(n % 5) + 1})"><animateMotion dur="2.7s" begin="${-k * 0.9 - n * 0.2}s" repeatCount="indefinite" path="${d}"/></circle>`).join('');
    }).join('');
    const dots = nodes.map(([icon, label], n) => {
      const [x, y] = spots[n], r = n === 3 ? 54 : 30;
      return `<g class="m-node" style="--a:var(--c${(n % 5) + 1})" data-node="${n}" tabindex="0" role="button" aria-label="${label}" transform="translate(${x} ${y})">${n === 3 ? '<circle r="68" class="m-orbit"/>' : ''}<circle r="${r}"/><path d="${icons[icon]}" transform="translate(${n === 3 ? '-24 -24) scale(2)' : '-14.4 -14.4) scale(1.2)'}"/><text y="${n === 3 ? 92 : r + 20}" ${n === 3 && v ? 'x="100" y="5"' : ''}>${label}</text></g>`;
    }).join('');
    $('#fx-map').innerHTML = `<svg viewBox="${v ? '0 0 360 480' : '0 0 900 370'}">${links}${dots}</svg>`;
    if (calm) $('#fx-map svg').pauseAnimations();
  }
  function pickNode(e) {
    const g = e.target.closest('[data-node]');
    if (!g) return;
    const n = Number(g.dataset.node);
    $('#fx-map-note').textContent = `${nodes[n][1]}: ${nodes[n][2]}`;
    $$('[data-node]').forEach((x) => x.classList.toggle('is-on', x === g));
    $$('[data-link]').forEach((x) => x.classList.toggle('is-on', n === 3 || Number(x.dataset.link) === n));
  }
  ['click', 'pointerover', 'focusin'].forEach((t) => $('#fx-map').addEventListener(t, pickNode));
  narrowQuery.addEventListener('change', drawMap);
  drawMap();

  let step = 0, timer = null, playing = !calm, visible = false;

  steps.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fx-step';
    b.style.setProperty('--a', `var(--c${i + 1})`);
    b.innerHTML = `<i aria-hidden="true">${s[0]}</i><b>${s[1]}</b>`;
    b.addEventListener('click', () => { playing = false; showStep(i); schedule(); });
    $('#fx-steps').append(b);
  });

  function showStep(i) {
    step = i;
    const s = steps[i];
    $('#fx-step-tag').textContent = `PASO 0${i + 1} DE 05`;
    $('#fx-step-title').textContent = s[2];
    $('#fx-step-text').textContent = s[3];
    $('#fx-scene').innerHTML = scene(i);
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
  $('#fx-play').addEventListener('click', () => { playing = !playing; schedule(); });

  /* Rueda DAMA: [icono, etiqueta, nombre, simple, técnico, ejemplo] */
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
  let area = 0;

  /* Rueda DAMA en SVG. El orden de dama[1..10] es el de las agujas del reloj desde arriba */
  const colors = ['#8fe9ff', '#3fd6e0', '#43bdea', '#4aa3f2', '#4f8ff7', '#8b7cf8', '#ab70f4', '#cb66ee', '#f4628a', '#f5a94c', '#4fdc8c'];
  const english = ['Data Governance', 'Data Architecture', 'Data Modeling & Design', 'Data Storage & Operations', 'Data Security', 'Data Integration & Interoperability', 'Document & Content Management', 'Reference & Master Data', 'Warehousing & Business Intelligence', 'Metadata Management', 'Data Quality'];
  const labels = [['GOBIERNO', 'DE DATOS'], ['ARQUITECTURA', 'DE DATOS'], ['MODELADO', 'Y DISEÑO'], ['ALMACENAMIENTO', 'Y OPERACIONES'], ['SEGURIDAD', 'DE DATOS'], ['INTEGRACIÓN E', 'INTEROPERABILIDAD'], ['GESTIÓN DE', 'DOCUMENTOS Y', 'CONTENIDO'], ['DATOS MAESTROS', 'Y DE REFERENCIA'], ['DATA', 'WAREHOUSING', 'Y BI'], ['GESTIÓN DE', 'METADATOS'], ['CALIDAD', 'DE DATOS']];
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
    /* En la mitad inferior el texto curvo se invierte para que se lea derecho */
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
      <text class="w-title" x="500" y="514">GOBIERNO</text><text class="w-title" x="500" y="547">DE DATOS</text>
      <text class="w-sub" x="500" y="577">DATA GOVERNANCE</text>
    </g>
  </svg>`;
  $$('[data-area]').forEach((g) => {
    g.addEventListener('click', () => showArea(Number(g.dataset.area)));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showArea(Number(g.dataset.area)); }
    });
  });

  /* Por área: [3 puntos que incluye, señal de alerta] */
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
    $('#dama-tag').textContent = `ÁREA ${String(area + 1).padStart(2, '0')} DE 11`;
    $('#dama-title').textContent = d[2];
    $('#dama-desc').textContent = d[3];
    $('#dama-example').textContent = d[4];
    $('#dama-icon').setAttribute('d', glyphs[area]);
    $('#dama-en').textContent = english[area];
    $('#dama-points').innerHTML = extra[area][0].map((x) => `<li>${x}</li>`).join('');
    $('#dama-sign').textContent = extra[area][1];
    $('.fx-dama-info').style.setProperty('--a', colors[area]);
    $$('[data-area]').forEach((g) => g.setAttribute('aria-pressed', Number(g.dataset.area) === area));
  }
  $('#dama-prev').addEventListener('click', () => showArea(area - 1));
  $('#dama-next').addEventListener('click', () => showArea(area + 1));

  /* Industrias: [etiqueta, título, simple, técnico, gráfico] */
  const verticals = {
    hoteleria: [
      ['EXPERIENCIA 24/7', 'Asistentes Virtuales & Check-in', 'Chatbots en WhatsApp y apps responden a toda hora; el check-in sin contacto (facial, QR o llave móvil) evita filas en recepción.', 'chat'],
      ['INGRESOS', 'Personalización & Pricing Dinámico', 'Las tarifas se ajustan solas según demanda y competencia, y cada huésped recibe mejoras a su medida.', 'price'],
      ['OPERACIÓN', 'Operación Interna Predictiva', 'Predice limpieza y mantenimiento antes de que haya problemas, y alerta de no-shows para ocupar mejor.', 'rooms']
    ],
    salud: [
      ['AUDITORÍA IA', 'Segmentación de +4M Registros', 'Con IBM SPSS Statistics y estadística espacial se detectan afiliaciones indebidas y se focalizan auditorías.', 'dots'],
      ['ATENCIÓN CLÍNICA', 'Pronóstico de Demanda de Citas', 'Anticipa consultas por especialidad y horario para reducir esperas y asignar mejor al personal médico.', 'demand'],
      ['CONTROL INTERNO', 'Detección de Anomalías & Célula', 'Detecta autorizaciones atípicas cruzando varias variables, con células analíticas que depuran datos clínicos.', 'outliers']
    ]
  };
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const pop = (i) => `class="g-pop" style="animation-delay:${i}s"`;
  const graphics = {
    chat: () => `<g ${pop(0)}><rect x="16" y="14" width="150" height="34" rx="17" class="g-soft"/><text x="32" y="36">¿A qué hora entro?</text></g>
      <g ${pop(0.7)}><rect x="104" y="58" width="160" height="34" rx="17" class="g-fill"/><text x="120" y="80" class="g-on">Tu llave ya está lista</text></g>
      <g ${pop(1.4)}>${many(25, (i) => (i * 7) % 3 ? `<rect x="${24 + (i % 5) * 9}" y="${100 + Math.floor(i / 5) * 8}" width="7" height="6" class="g-ink"/>` : '')}<text x="80" y="122">Check-in con QR</text></g>`,
    price: () => `<path class="g-area" d="M16 120C60 115 70 60 112 68S170 110 200 62 250 24 264 30V132H16Z"/><path class="g-line g-draw" pathLength="1" d="M16 120C60 115 70 60 112 68S170 110 200 62 250 24 264 30"/>
      <circle r="6" class="g-dot"><animateMotion dur="4s" repeatCount="indefinite" path="M16 120C60 115 70 60 112 68S170 110 200 62 250 24 264 30"/></circle><text x="16" y="22">Tarifa según demanda</text>`,
    rooms: () => many(24, (i) => `<rect x="${20 + (i % 8) * 31}" y="${30 + Math.floor(i / 8) * 34}" width="25" height="26" rx="5" class="${[5, 11, 18].includes(i) ? 'g-warn g-blink' : 'g-soft'}"/>`) + '<text x="20" y="20">Habitaciones</text><text x="20" y="144" class="g-alert">Ámbar: requiere atención</text>',
    dots: () => many(144, (i) => `<circle cx="${23 + (i % 18) * 14}" cy="${16 + Math.floor(i / 18) * 15}" r="3.6" class="${(i * 37) % 29 < 2 ? 'g-warn g-blink' : 'g-ink g-faint'}"/>`) + '<rect class="g-sweep" x="14" y="6" width="3" height="120"/><text x="20" y="144" class="g-alert">Casos a revisar</text>',
    demand: () => [30, 58, 92, 74, 46, 66, 84, 40].map((v, i) => `<rect class="g-bar ${v > 80 ? 'g-warn' : 'g-multi'}" style="--a:var(--c${(i % 3) + 1});animation-delay:${i * 0.12}s" x="${22 + i * 31}" y="${122 - v}" width="20" height="${v}" rx="4"/><text x="${22 + i * 31}" y="142">${8 + i}h</text>`).join('') + '<text x="20" y="18">Citas por horario</text>',
    outliers: () => many(46, (i) => `<circle cx="${140 + Math.sqrt(i) * 11 * Math.cos(i * 2.4)}" cy="${82 + Math.sqrt(i) * 7 * Math.sin(i * 2.4)}" r="3.6" class="g-ink"/>`) + [[232, 36], [246, 112], [28, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="g-warn"/><circle cx="${x}" cy="${y}" r="12" class="g-ring"/>`).join('') + '<text x="90" y="20">Fuera del patrón</text>'
  };
  let vertical = 'hoteleria';
  function showVertical() {
    $('#vertical-cards').innerHTML = verticals[vertical].map(([tag, title, text, g], i) =>
      `<article class="rx-card fx-card rx-swap-in" style="--a:var(--c${[1, 2, 3][i]});animation-delay:${i * 90}ms"><svg class="fx-g" viewBox="0 0 280 150" aria-hidden="true">${graphics[g]()}</svg><span class="rx-badge">${tag}</span><h3>${title}</h3><p>${text}</p></article>`).join('');
    if (calm) $$('#vertical-cards svg').forEach((s) => s.pauseAnimations());
    $$('[data-vertical]').forEach((b) => {
      const on = b.dataset.vertical === vertical;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
  }
  $$('[data-vertical]').forEach((b) => b.addEventListener('click', () => { vertical = b.dataset.vertical; showVertical(); }));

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

  showStep(0); showArea(0); showVertical(); schedule();

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('fx-js');
    const reveal = new IntersectionObserver((list) => list.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add('is-in'); reveal.unobserve(x.target); }
    }), { threshold: 0.12 });
    $$('.fx-reveal').forEach((el) => reveal.observe(el));
    new IntersectionObserver(([x]) => { visible = x.isIntersecting; schedule(); }, { threshold: 0.3 }).observe($('#fx-flow'));
  } else { visible = true; schedule(); }
})();