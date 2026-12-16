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

})();
