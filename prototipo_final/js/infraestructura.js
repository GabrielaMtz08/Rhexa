(() => {
  const layers = [...document.querySelectorAll("[data-layer]")];
  const panel = document.querySelector("#layer-panel");
  if (!layers.length || !panel) return;

  const fields = {
    kicker: panel.querySelector("[data-layer-kicker]"),
    title: panel.querySelector("[data-layer-title]"),
    description: panel.querySelector("[data-layer-description]"),
    metrics: [
      [panel.querySelector("[data-metric-one-label]"), panel.querySelector("[data-metric-one-value]")],
      [panel.querySelector("[data-metric-two-label]"), panel.querySelector("[data-metric-two-value]")],
      [panel.querySelector("[data-metric-three-label]"), panel.querySelector("[data-metric-three-value]")]
    ],
    technologies: panel.querySelector("[data-layer-technologies]")
  };
  const content = {
    compute: {
      kicker: "CAPA 01 · CÓMPUTO",
      title: "Cómputo virtualizado a tu medida",
      description: "Despliega servidores cloud para aplicaciones, bases de datos y escritorios remotos, con recursos ajustables al perfil de cada carga.",
      metrics: [["Disponibilidad objetivo", "99.99% SLA"], ["Dimensionamiento", "vCPU · RAM · SSD"], ["Aislamiento", "Por cliente"]],
      technologies: ["Máquinas virtuales", "Linux / Windows", "Escalamiento flexible"]
    },
    network: {
      kicker: "CAPA 02 · RED Y PERÍMETRO",
      title: "Conectividad privada y protegida",
      description: "Conecta cargas de trabajo con redes privadas, acceso remoto y controles de perímetro ajustados a la arquitectura.",
      metrics: [["Latencia objetivo", "< 10 ms*"], ["Perímetro", "Firewall por VM"], ["Enrutamiento", "BGP y VPN"]],
      technologies: ["VPN sitio a sitio", "Firewall por VM", "BGP"]
    },
    storage: {
      kicker: "CAPA 03 · ALMACENAMIENTO",
      title: "Archivos y objetos para tus datos",
      description: "Centraliza archivos para tus equipos o integra aplicaciones mediante almacenamiento de objetos compatible con S3.",
      metrics: [["Protocolo de objetos", "Compatible con S3"], ["Acceso a archivos", "Reemplazo NAS"], ["Protección", "Versionado y retención"]],
      technologies: ["S3 compatible", "Almacenamiento de archivos", "Copias inmutables"]
    },
    continuity: {
      kicker: "CAPA 04 · CONTINUIDAD",
      title: "Recuperación planificada, no improvisada",
      description: "Diseña una estrategia de respaldo y recuperación ante incidentes con copias aisladas y procedimientos adecuados a tus servicios.",
      metrics: [["Copias", "Inmutables"], ["Recuperación", "Por servicio"], ["Seguridad", "Aislamiento por cliente"]],
      technologies: ["Disaster Recovery", "Backups inmutables", "Restauración aislada"]
    }
  };

  const selectLayer = (layer) => {
    const selected = content[layer.dataset.layer];
    if (!selected) return;
    layers.forEach((item) => {
      const active = item === layer;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", layer.id);
    panel.dataset.activeLayer = layer.dataset.layer;
    fields.kicker.textContent = selected.kicker;
    fields.title.textContent = selected.title;
    fields.description.textContent = selected.description;
    fields.metrics.forEach(([label, value], index) => {
      label.textContent = selected.metrics[index][0];
      value.textContent = selected.metrics[index][1];
    });
    fields.technologies.replaceChildren(...selected.technologies.map((technology) => {
      const tag = document.createElement("b");
      tag.textContent = technology;
      return tag;
    }));
  };

  layers.forEach((layer, index) => {
    layer.addEventListener("click", () => selectLayer(layer));
    layer.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
      const nextLayer = layers[(index + step + layers.length) % layers.length];
      nextLayer.focus();
      selectLayer(nextLayer);
    });
  });
})();
