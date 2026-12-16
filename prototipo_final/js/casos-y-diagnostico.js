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
      <article class="rx-card" style="--card-i:${idx};">
        <div class="rx-card-top">
          <span class="rx-badge ${c.badgeClass}">${c.badge}</span>
          <span class="case-card-ico" aria-hidden="true">${c.icon}</span>
        </div>
        <h3>${c.title}</h3>
        <div class="kpi-row">
          ${c.kpis.map((k) => `<div class="kpi-chip"><strong>${k.val}</strong><small>${k.label}</small></div>`).join("")}
        </div>
        <ul class="rx-list">
          <li><strong>Reto:</strong> ${c.challenge}</li>
          <li><strong>Solución IA:</strong> ${c.solution}</li>
        </ul>
      </article>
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

  const pocLines = {
    fabrica: {
      name: "Fábrica SW & IA",
      desc: "Desarrollo modular a la medida e integración de modelos predictivos o asistentes IA orientados a ROI.",
      deliverable: "Prototipo funcional + arquitectura modular escalable"
    },
    rpa: {
      name: "RPA + Gobierno DAMA",
      desc: "Automatización de ingesta documental (OCR + IA) bajo estándares DAMA-DMBOK para garantizar una sola verdad.",
      deliverable: "Flujo RPA piloto + matriz de calidad y roles DAMA"
    },
    cloud: {
      name: "Rhexa Cloud",
      desc: "Despliegue en nube privada/híbrida con servidores virtuales, respaldo S3, Disaster Recovery y ciberseguridad avanzada.",
      deliverable: "Dimensionamiento Cloud + plan de migración guiada"
    },
    integral: {
      name: "Solución Integral Rhexa",
      desc: "Combinación completa de Fábrica SW/IA, automatización RPA, gobierno DAMA e infraestructura Rhexa Cloud.",
      deliverable: "Roadmap PoC integral de alto impacto corporativo"
    }
  };

  const state = {
    linea: "fabrica",
    sector: "Salud",
    prioridad: "Automatizar captura y flujos (RPA)"
  };

  const pocTitle = document.querySelector("#poc-title");
  const pocDesc = document.querySelector("#poc-desc");
  const pocBullets = document.querySelector("#poc-bullets");
  const pocMailto = document.querySelector("#poc-mailto");

  const updatePoc = () => {
    const info = pocLines[state.linea] || pocLines.fabrica;
    if (pocTitle) pocTitle.textContent = `PoC: ${info.name} · ${state.sector}`;
    if (pocDesc) pocDesc.textContent = info.desc;
    if (pocBullets) {
      pocBullets.innerHTML = `
        <li><strong>Sector:</strong> ${state.sector}</li>
        <li><strong>Prioridad:</strong> ${state.prioridad}</li>
        <li><strong>Entregable sugerido:</strong> ${info.deliverable}</li>
      `;
    }
    if (pocMailto) {
      const subject = encodeURIComponent(`Diagnóstico PoC Rhexa — ${info.name} (${state.sector})`);
      const body = encodeURIComponent(`Hola equipo Rhexa / Net Alive,\n\nMe interesa agendar una sesión de diagnóstico:\n- Línea: ${info.name}\n- Sector: ${state.sector}\n- Prioridad: ${state.prioridad}\n\nQuedo atento.`);
      pocMailto.href = `mailto:francisco.lucio@netalive.net?subject=${subject}&body=${body}`;
    }
  };

  document.querySelectorAll("[data-poc-group]").forEach((group) => {
    const key = group.dataset.pocGroup;
    group.querySelectorAll(".poc-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".poc-opt").forEach((b) => b.classList.toggle("is-active", b === btn));
        state[key] = btn.dataset.value;
        updatePoc();
      });
    });
  });

  updatePoc();
})();
