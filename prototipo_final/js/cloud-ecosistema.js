(() => {
  const tiers = {
    pyme: {
      badge: "BALANCE COSTO-RENDIMIENTO",
      title: "Lenovo ThinkSystem o Dell PowerEdge",
      desc: "Recomendado para PyMEs y fábricas de software pequeñas o medianas que buscan confiabilidad empresarial sin sobrecostos.",
      points: [
        "Despliegue ágil de VMs Windows y Linux",
        "Respaldo perimetral con licenciamiento Sophos",
        "Escalabilidad modular hacia Nube Net Alive / Rhexa"
      ]
    },
    corp: {
      badge: "MÁXIMA CONFIABILIDAD",
      title: "HPE ProLiant o Cisco UCS",
      desc: "Diseñado para proyectos corporativos críticos con alta concurrencia, baja latencia y continuidad operativa 24/7.",
      points: [
        "Replicación Disaster Recovery de entornos críticos",
        "Soporte para cargas pesadas de Data Warehouse e IA",
        "Alta disponibilidad y gestión experta continua"
      ]
    },
    hibrida: {
      badge: "ESTRATEGIA NUBE HÍBRIDA",
      title: "AWS Outposts, Azure Stack o Google Anthos",
      desc: "Arquitectura compatible para combinar operación local controlada con elasticidad en nubes públicas globales.",
      points: [
        "Integración nativa con Microsoft Azure e IBM",
        "Almacenamiento S3 y permisos granulares de archivos",
        "Cumplimiento normativo y soberanía de datos"
      ]
    }
  };

  const card = document.querySelector("#infra-tier-card");
  const tabs = [...document.querySelectorAll("[data-infra-tier]")];

  const renderTier = (key) => {
    if (!card) return;
    const t = tiers[key] || tiers.pyme;
    card.innerHTML = `
      <div class="rx-card-top"><span class="rx-badge">${t.badge}</span></div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      <ul class="rx-list">${t.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    `;
  };

  if (card) {
    renderTier("pyme");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderTier(tab.dataset.infraTier);
      });
    });
  }
})();
