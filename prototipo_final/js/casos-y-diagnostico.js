(() => {
  const cases = [
    {
      sector: "salud",
      badge: "SALUD · AUDITORÍA IA (+4M REGISTROS)",
      badgeClass: "",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      title: "Modelo de Segmentación de Afiliaciones",
      challenge: "El volumen masivo obligaba a trabajar con muestras y demoraba análisis de riesgo hasta 3 meses.",
      solution: "Modelos estadísticos y análisis espacial para segmentar usuarios, detectar afiliaciones indebidas y focalizar auditorías.",
      kpis: [
        { val: "Alto ROI", label: "Ahorro operativo" },
        { val: "3m → 1sem", label: "Tiempo de análisis" },
        { val: "+800", label: "Afiliaciones indebidas" }
      ]
    },
    {
      sector: "salud",
      badge: "SALUD · ATENCIÓN CLÍNICA",
      badgeClass: "violet",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
      title: "Pronóstico de Demanda & Detección de Anomalías",
      challenge: "Sobrecarga en citas médicas y dificultad para frenar autorizaciones fraudulentas en alto volumen.",
      solution: "Modelos predictivos por especialidad y horario junto con detección multivariada de autorizaciones atípicas.",
      kpis: [
        { val: "Turnos", label: "Mejor asignación médica" },
        { val: "Alerta", label: "Detección temprana" },
        { val: "Menos", label: "Tiempos de espera" }
      ]
    },
    {
      sector: "salud",
      badge: "SALUD · CONTROL INTERNO",
      badgeClass: "",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
      title: "Célula Analítica & Depuración Clínica",
      challenge: "Datos clínicos dispersos entre áreas que dificultaban el control interno y la toma de decisiones.",
      solution: "Células analíticas dedicadas para depurar, estandarizar y unificar registros clínicos confiables.",
      kpis: [
        { val: "Célula", label: "Datos estandarizados" },
        { val: "100%", label: "Trazabilidad clínica" },
        { val: "Ágil", label: "Control interno" }
      ]
    },
    {
      sector: "salud",
      badge: "SALUD · SEGUIMIENTO DE PACIENTES",
      badgeClass: "violet",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h5.27"/></svg>`,
      title: "Riesgo Clínico & Seguimiento de Pacientes",
      challenge: "Pacientes crónicos sin seguimiento oportuno que terminan en reingresos y urgencias evitables.",
      solution: "Scoring de riesgo por paciente, alertas al equipo médico y asistente virtual para recordatorios, adherencia y seguimiento remoto.",
      kpis: [
        { val: "Scoring", label: "Riesgo por paciente" },
        { val: "Menos", label: "Reingresos evitables" },
        { val: "Proactivo", label: "Seguimiento crónico" }
      ]
    },
    {
      sector: "hoteleria",
      badge: "HOTELERÍA · INGRESOS",
      badgeClass: "",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
      title: "Personalización & Pricing Dinámico",
      challenge: "Tarifas estáticas y alta variabilidad estacional que dejan habitaciones vacías o subvaluadas.",
      solution: "Forecast por tipo de habitación/canal, ajuste automático de tarifas según demanda y recomendaciones de upgrades a medida.",
      kpis: [
        { val: "+RevPAR", label: "Ingreso por habitación" },
        { val: "Dinámico", label: "Monitoreo competitivo" },
        { val: "A medida", label: "Upgrades sugeridos" }
      ]
    },
    {
      sector: "hoteleria",
      badge: "HOTELERÍA · EXPERIENCIA 24/7",
      badgeClass: "violet",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M17 17h4v4h-4z"/></svg>`,
      title: "Asistentes Virtuales & Check-in sin Contacto",
      challenge: "Saturación en recepción y tiempos largos de atención en horarios pico de llegada.",
      solution: "Chatbots en WhatsApp y apps junto con check-in sin contacto (facial, QR y llave móvil) para agilizar el ingreso.",
      kpis: [
        { val: "24/7", label: "Atención inmediata" },
        { val: "Sin fila", label: "Check-in QR / móvil" },
        { val: "Menor", label: "Carga en recepción" }
      ]
    },
    {
      sector: "hoteleria",
      badge: "HOTELERÍA · RETENCIÓN",
      badgeClass: "",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
      title: "Predicción de Cancelaciones y No-Show",
      challenge: "Pérdidas por cancelaciones imprevistas que afectan la ocupación real frente a la proyectada.",
      solution: "Scoring de riesgo por reserva, alertas tempranas, incentivos de confirmación y overbooking controlado.",
      kpis: [
        { val: "Scoring", label: "Riesgo por reserva" },
        { val: "Menos", label: "Cuartos vacíos" },
        { val: "Proactivo", label: "Control de inventario" }
      ]
    },
    {
      sector: "hoteleria",
      badge: "HOTELERÍA · OPERACIÓN",
      badgeClass: "violet",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>`,
      title: "Operación Interna Predictiva",
      challenge: "Descoordinación entre limpieza, mantenimiento preventivo y disponibilidad real de habitaciones.",
      solution: "Modelos de limpieza predictiva, mantenimiento preventivo y alertas operativas para optimizar la ocupación real.",
      kpis: [
        { val: "Preventivo", label: "Mantenimiento a tiempo" },
        { val: "Ágil", label: "Limpieza predictiva" },
        { val: "+Ocupación", label: "Disponibilidad real" }
      ]
    }
  ];

  const machine = document.querySelector("#cases-machine");
  const grid = document.querySelector("#cases-grid");
  const leverBtn = document.querySelector("#machine-lever-btn");
  const modeBtns = [...document.querySelectorAll("[data-lever-target]")];
  const hudLabel = document.querySelector("#machine-hud-label");
  const hudCount = document.querySelector("#machine-hud-count");

  const setMachineSector = (sector) => {
    if (!grid || !machine) return;
    const mode = sector === "salud" ? "salud" : "hoteleria";
    machine.dataset.sectorMode = mode;

    if (leverBtn) {
      leverBtn.setAttribute("aria-checked", String(mode === "salud"));
    }
    modeBtns.forEach((btn) => {
      const active = btn.dataset.leverTarget === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const list = cases.filter((c) => c.sector === mode);
    if (hudLabel) {
      hudLabel.textContent = mode === "salud"
        ? "MODO ACTIVO · SECTOR SALUD"
        : "MODO ACTIVO · SECTOR HOTELERO";
    }
    if (hudCount) {
      hudCount.textContent = `${list.length} casos implementados`;
    }

    grid.innerHTML = list.map((c, idx) => `
      <div class="flip-card" style="--card-i:${idx};" role="button" tabindex="0" aria-pressed="false" aria-label="Girar para ver el caso: ${c.title}">
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <span class="rx-badge ${c.badgeClass}">${c.badge}</span>
            <div class="flip-art" aria-hidden="true">
              <i class="ring r1"></i><i class="ring r2"></i><i class="scan"></i>
              <span class="flip-art-ico">${c.image ? `<img src="${c.image}" alt="">` : c.icon}</span>
            </div>
            <h3>${c.title}</h3>
            <span class="flip-hint">↻ Toca la imagen para ver el caso</span>
          </div>
          <div class="flip-face flip-back" aria-hidden="true">
            <div class="rx-card-top">
              <h3>${c.title}</h3>
              <span class="case-card-ico" aria-hidden="true">${c.icon}</span>
            </div>
            <div class="kpi-row">
              ${c.kpis.map((k) => `<div class="kpi-chip"><strong>${k.val}</strong><small>${k.label}</small></div>`).join("")}
            </div>
            <ul class="rx-list">
              <li><strong>Reto:</strong> ${c.challenge}</li>
              <li><strong>Solución IA:</strong> ${c.solution}</li>
            </ul>
            <span class="flip-hint">↻ Toca para volver</span>
          </div>
        </div>
      </div>
    `).join("");
  };

  if (grid && machine) {
    const urlSector = new URLSearchParams(window.location.search).get("sector");
    const initialSector = urlSector === "salud" ? "salud" : "hoteleria";
    setMachineSector(initialSector);

    if (leverBtn) {
      leverBtn.addEventListener("click", () => {
        const next = machine.dataset.sectorMode === "hoteleria" ? "salud" : "hoteleria";
        setMachineSector(next);
      });
      leverBtn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); setMachineSector("salud"); }
        if (e.key === "ArrowUp") { e.preventDefault(); setMachineSector("hoteleria"); }
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setMachineSector(btn.dataset.leverTarget);
      });
    });
  }

  /* ---------- Giro de tarjetas ---------- */
  if (grid) {
    const toggle = (el) => {
      const on = el.classList.toggle("is-flipped");
      el.setAttribute("aria-pressed", String(on));
      el.querySelector(".flip-front").setAttribute("aria-hidden", String(on));
      el.querySelector(".flip-back").setAttribute("aria-hidden", String(!on));
    };
    grid.addEventListener("click", (e) => { const el = e.target.closest(".flip-card"); if (el) toggle(el); });
    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = e.target.closest(".flip-card");
      if (el) { e.preventDefault(); toggle(el); }
    });
    grid.addEventListener("pointermove", (e) => {
      const f = e.target.closest(".flip-front");
      if (!f) return;
      const r = f.getBoundingClientRect();
      f.style.setProperty("--mx", `${e.clientX - r.left}px`);
      f.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  /* ---------- Constructor PoC futurista ---------- */
  const I = (p) => p;
  const pocLines = {
    fabrica: {
      name: "Fábrica SW & IA", short: "Fábrica", abbr: "FAB",
      desc: "Desarrollo modular a la medida e integración de modelos predictivos o asistentes IA orientados a ROI.",
      deliverable: "Prototipo funcional + arquitectura modular escalable",
      meters: [80, 55, 60],
      phases: ["Descubrimiento", "Prototipo funcional", "Validación de ROI"],
      icon: I('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>')
    },
    rpa: {
      name: "RPA + Gobierno DAMA", short: "RPA · DAMA", abbr: "RPA",
      desc: "Automatización de ingesta documental (OCR + IA) bajo estándares DAMA-DMBOK para garantizar una sola verdad.",
      deliverable: "Flujo RPA piloto + matriz de calidad y roles DAMA",
      meters: [75, 60, 70],
      phases: ["Mapeo documental", "Flujo OCR + IA", "Matriz DAMA"],
      icon: I('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>')
    },
    cloud: {
      name: "Rhexa Cloud", short: "Cloud", abbr: "CLD",
      desc: "Despliegue en nube privada/híbrida con servidores virtuales, respaldo S3, Disaster Recovery y ciberseguridad avanzada.",
      deliverable: "Dimensionamiento Cloud + plan de migración guiada",
      meters: [60, 70, 85],
      phases: ["Dimensionamiento", "Migración piloto", "DR y seguridad"],
      icon: I('<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>')
    },
    integral: {
      name: "Solución Integral Rhexa", short: "Integral", abbr: "INT",
      desc: "Combinación completa de Fábrica SW/IA, automatización RPA, gobierno DAMA e infraestructura Rhexa Cloud.",
      deliverable: "Roadmap PoC integral de alto impacto corporativo",
      meters: [55, 95, 95],
      phases: ["Diagnóstico 360°", "Piloto integrado", "Roadmap corporativo"],
      icon: I('<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>')
    }
  };
  const pos = { fabrica: [200, 44], rpa: [336, 150], cloud: [200, 256], integral: [64, 150] };
  const colors = {
    linea: { fabrica: "#4ccbee", rpa: "#ff9f1c", cloud: "#5b8cff", integral: "#ff4ecd" },
    sector: { Salud: "#2ee59d", "Hotelería": "#ffb020", Fintech: "#ffe14d", "Logística": "#ff6b6b", Corporativo: "#a855f7" },
    prioridad: {
      "Automatizar captura y flujos (RPA)": "#ff9f1c",
      "Unificar y gobernar datos (DAMA)": "#2ee59d",
      "Desplegar IA predictiva / ROI": "#ff4ecd",
      "Migrar a Nube privada / híbrida": "#5b8cff"
    }
  };
  const state = { linea: "fabrica", sector: "Salud", prioridad: "Automatizar captura y flujos (RPA)" };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const pocTitle = document.querySelector("#poc-title");
  const pocDesc = document.querySelector("#poc-desc");
  const pocBullets = document.querySelector("#poc-bullets");
  const pocMailto = document.querySelector("#poc-mailto");
  const pocCode = document.querySelector("#poc-code");
  const pocPhases = document.querySelector("#poc-phases");
  const linksG = document.querySelector("#poc-links");
  const nodesG = document.querySelector("#poc-nodes");
  const meters = [...document.querySelectorAll("[data-meter]")];
  const compileBtn = document.querySelector("#poc-compile");
  const compileBar = document.querySelector("#poc-bar");
  const compileStatus = document.querySelector("#poc-status");
  let typeTimer = null, compileTimer = null;

  if (linksG && nodesG) {
    const entries = Object.entries(pocLines);
    linksG.innerHTML = entries.map(([k]) => `<line class="pn-link" data-k="${k}" style="--c:${colors.linea[k]}" x1="200" y1="150" x2="${pos[k][0]}" y2="${pos[k][1]}"/>`).join("");
    nodesG.innerHTML = entries.map(([k, l]) => `
      <g class="pn-node" data-k="${k}" style="--c:${colors.linea[k]}" transform="translate(${pos[k][0]} ${pos[k][1]})" tabindex="0" role="button" aria-label="${l.name}">
        <circle class="pn-halo" r="34"/><circle class="pn-body" r="27"/>
        <g transform="translate(-12 -12)" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${l.icon}</g>
        <text y="50" text-anchor="middle">${l.short}</text>
      </g>`).join("");
    nodesG.addEventListener("click", (e) => { const n = e.target.closest(".pn-node"); if (n) setOpt("linea", n.dataset.k); });
    nodesG.addEventListener("keydown", (e) => {
      const n = e.target.closest(".pn-node");
      if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setOpt("linea", n.dataset.k); }
    });
  }

  const typeText = (el, text) => {
    clearInterval(typeTimer);
    if (reduced) { el.textContent = text; return; }
    let i = 0;
    el.classList.add("is-typing");
    typeTimer = setInterval(() => {
      i += 2;
      el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(typeTimer); el.classList.remove("is-typing"); }
    }, 14);
  };

  const prioAbbr = (p) => /RPA/.test(p) ? "RPA" : /DAMA/.test(p) ? "DAMA" : /Nube/.test(p) ? "CLD" : "IA";

  const paint = () => {
    const root = document.querySelector("#poc-console");
    if (!root) return;
    root.style.setProperty("--p-c", colors.linea[state.linea]);
    root.style.setProperty("--p-v", colors.sector[state.sector]);
    root.querySelectorAll(".poc-step").forEach((st) => {
      const k = st.querySelector("[data-poc-group]").dataset.pocGroup;
      st.style.setProperty("--c", colors[k][state[k]]);
    });
    root.querySelectorAll(".poc-opt").forEach((b) => {
      b.style.setProperty("--c", colors[b.parentElement.dataset.pocGroup][b.dataset.value]);
    });
  };

  const updatePoc = () => {
    paint();
    const info = pocLines[state.linea] || pocLines.fabrica;
    if (pocTitle) pocTitle.textContent = `PoC: ${info.name} · ${state.sector}`;
    if (pocDesc) typeText(pocDesc, info.desc);
    if (pocBullets) {
      pocBullets.innerHTML = `
        <li><strong>Sector:</strong> ${state.sector}</li>
        <li><strong>Prioridad:</strong> ${state.prioridad}</li>
        <li><strong>Entregable sugerido:</strong> ${info.deliverable}</li>
      `;
    }
    if (pocPhases) pocPhases.innerHTML = info.phases.map((p) => `<li>${p}</li>`).join("");
    meters.forEach((m, i) => m.style.setProperty("--v", `${info.meters[i]}%`));
    document.querySelectorAll(".pn-node,.pn-link").forEach((n) => {
      n.classList.toggle("is-active", n.dataset.k === state.linea);
      n.classList.toggle("is-lit", state.linea === "integral");
    });
    if (pocCode) {
      const code = `POC-${info.abbr}-${state.sector.slice(0, 3).toUpperCase()}-${prioAbbr(state.prioridad)}`;
      pocCode.dataset.code = code;
      pocCode.textContent = code;
    }
    if (compileBtn) resetCompile();
    if (pocMailto) {
      const subject = encodeURIComponent(`Diagnóstico PoC Rhexa — ${info.name} (${state.sector})`);
      const body = encodeURIComponent(`Hola equipo Rhexa / Net Alive,\n\nMe interesa agendar una sesión de diagnóstico:\n- Línea: ${info.name}\n- Sector: ${state.sector}\n- Prioridad: ${state.prioridad}\n- Código de alcance: ${pocCode ? pocCode.dataset.code : ""}\n\nQuedo atento.`);
      pocMailto.href = `mailto:francisco.lucio@netalive.net?subject=${subject}&body=${body}`;
    }
  };

  function setOpt(key, value) {
    const group = document.querySelector(`[data-poc-group="${key}"]`);
    if (!group) return;
    group.querySelectorAll(".poc-opt").forEach((b) => {
      const on = b.dataset.value === value;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    state[key] = value;
    updatePoc();
  }

  function resetCompile() {
    clearInterval(compileTimer);
    compileBar.style.width = "0%";
    compileStatus.textContent = "Listo para compilar el alcance";
    compileBtn.disabled = false;
    document.querySelector("#poc-console").classList.remove("is-ready");
  }

  if (compileBtn) {
    compileBtn.addEventListener("click", () => {
      const target = pocCode.dataset.code, glyphs = "01<>/#$%&ABCDEF";
      const msgs = ["Analizando sector…", "Alineando línea de solución…", "Calibrando entregable…", "Alcance compilado ✓"];
      const total = target.length * 3 + 14;
      let f = 0;
      compileBtn.disabled = true;
      clearInterval(compileTimer);
      compileTimer = setInterval(() => {
        f++;
        const pct = Math.min(100, (f / total) * 100);
        compileBar.style.width = `${pct}%`;
        compileStatus.textContent = msgs[Math.min(3, Math.floor(pct / 26))];
        pocCode.textContent = [...target].map((ch, i) => (ch === "-" || f > i * 3 + 8) ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]).join("");
        if (f >= total) {
          clearInterval(compileTimer);
          pocCode.textContent = target;
          document.querySelector("#poc-console").classList.add("is-ready");
        }
      }, 45);
    });
  }

  document.querySelectorAll("[data-poc-group]").forEach((group) => {
    group.querySelectorAll(".poc-opt").forEach((btn) => {
      btn.addEventListener("click", () => setOpt(group.dataset.pocGroup, btn.dataset.value));
    });
  });

  const consoleEl = document.querySelector("#poc-console");
  if (consoleEl && !reduced) {
    consoleEl.addEventListener("pointermove", (e) => {
      const h = consoleEl.querySelector(".poc-holo");
      const r = h.getBoundingClientRect();
      h.style.setProperty("--px", `${e.clientX - r.left}px`);
      h.style.setProperty("--py", `${e.clientY - r.top}px`);
    });
  }

  updatePoc();
})();