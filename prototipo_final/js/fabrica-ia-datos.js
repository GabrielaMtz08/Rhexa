(() => {
  const damaAreas = [
    { id: "01", name: "Gobierno de Datos", desc: "Define políticas, comités y reglas de autoridad sobre quién puede usar cada dato, cuándo y bajo qué controles." },
    { id: "02", name: "Arquitectura de Datos", desc: "Diseña el mapa estructural de flujos, plataformas y repositorios empresariales alineados al negocio." },
    { id: "03", name: "Modelado y Diseño", desc: "Estandariza entidades, relaciones y modelos conceptuales, lógicos y físicos para evitar duplicidad." },
    { id: "04", name: "Almacenamiento y Operación", desc: "Asegura disponibilidad, respaldo, desempeño y ciclo de vida de bases de datos y Data Lakes." },
    { id: "05", name: "Seguridad de Datos", desc: "Controla accesos por rol, privacidad, cifrado y cumplimiento normativo sobre información sensible." },
    { id: "06", name: "Integración e Interoperabilidad", desc: "Conecta ERPs, portales externos, RPA y APIs en pipelines consistentes y trazables." },
    { id: "07", name: "Documentos y Contenido", desc: "Organiza archivos no estructurados, facturas, expedientes y contratos con trazabilidad." },
    { id: "08", name: "Datos Maestros y Referencia", desc: "Consolida catálogos únicos de clientes, pacientes, productos o tarifas en toda la empresa." },
    { id: "09", name: "Data Warehousing & BI", desc: "Habilita modelos analíticos y tableros ejecutivos para decisiones financieras y operativas en tiempo real." },
    { id: "10", name: "Metadatos", desc: "Documenta el diccionario de negocio, linaje técnico y significado único de cada indicador." },
    { id: "11", name: "Calidad de Datos", desc: "Mide, depura y monitorea exactitud, completitud y consistencia antes de alimentar modelos de IA." }
  ];

  const areasWrap = document.querySelector("#dama-areas");
  const detailTag = document.querySelector("#dama-detail-tag");
  const detailTitle = document.querySelector("#dama-detail-title");
  const detailDesc = document.querySelector("#dama-detail-desc");

  if (areasWrap && detailTag && detailTitle && detailDesc) {
    const selectArea = (area) => {
      areasWrap.querySelectorAll(".dama-area-btn").forEach((btn) => {
        const active = btn.dataset.areaId === area.id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      detailTag.textContent = `ÁREA ${area.id} · DAMA-DMBOK`;
      detailTitle.textContent = area.name;
      detailDesc.textContent = area.desc;
    };

    damaAreas.forEach((area, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dama-area-btn${index === 0 ? " is-active" : ""}`;
      btn.dataset.areaId = area.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === 0));
      btn.textContent = `${area.id}. ${area.name}`;
      btn.addEventListener("click", () => selectArea(area));
      areasWrap.append(btn);
    });
  }

  const verticals = {
    hoteleria: [
      { tag: "EXPERIENCIA 24/7", title: "Asistentes Virtuales & Check-in", desc: "Chatbots en WhatsApp/apps y check-in sin contacto (facial, QR y llave móvil) para reducir carga en recepción." },
      { tag: "INGRESOS", title: "Personalización & Pricing Dinámico", desc: "Recomendaciones de upgrades a medida y ajuste automático de tarifas según demanda y competencia." },
      { tag: "OPERACIÓN", title: "Operación Interna Predictiva", desc: "Limpieza predictiva, mantenimiento preventivo y alertas de no-show para optimizar ocupación real." }
    ],
    salud: [
      { tag: "AUDITORÍA IA", title: "Segmentación de +4M Registros", desc: "Modelos con IBM SPSS Statistics y estadística espacial para detectar afiliaciones indebidas y focalizar auditorías." },
      { tag: "ATENCIÓN CLÍNICA", title: "Pronóstico de Demanda de Citas", desc: "Anticipación de consultas por especialidad y horario para reducir esperas y asignar mejor al personal médico." },
      { tag: "CONTROL INTERNO", title: "Detección de Anomalías & Célula", desc: "Detección multivariada de autorizaciones atípicas y células analíticas para depurar datos clínicos dispersos." }
    ]
  };

  const verticalWrap = document.querySelector("#vertical-cards");
  const verticalTabs = [...document.querySelectorAll("[data-vertical]")];

  const renderVertical = (key) => {
    if (!verticalWrap) return;
    const items = verticals[key] || verticals.hoteleria;
    verticalWrap.innerHTML = items.map((item) => `
      <article class="rx-card">
        <div class="rx-card-top"><span class="rx-badge">${item.tag}</span></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `).join("");
  };

  if (verticalWrap) {
    renderVertical("hoteleria");
    verticalTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        verticalTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderVertical(tab.dataset.vertical);
      });
    });
  }
})();
