(() => {
  const cases = [
    {
      sector: "salud",
      badge: "SALUD · AUDITORÍA IA (+4M REGISTROS)",
      badgeClass: "",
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

  const grid = document.querySelector("#cases-grid");
  const filterTabs = [...document.querySelectorAll("[data-sector]")];

  const renderCases = (sector) => {
    if (!grid) return;
    const list = sector === "todos" ? cases : cases.filter((c) => c.sector === sector);
    grid.innerHTML = list.map((c) => `
      <article class="rx-card">
        <div class="rx-card-top"><span class="rx-badge ${c.badgeClass}">${c.badge}</span></div>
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

  if (grid) {
    const urlSector = new URLSearchParams(window.location.search).get("sector");
    const initialSector = ["salud", "hoteleria"].includes(urlSector) ? urlSector : "todos";
    filterTabs.forEach((t) => {
      const active = t.dataset.sector === initialSector;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderCases(initialSector);
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderCases(tab.dataset.sector);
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
