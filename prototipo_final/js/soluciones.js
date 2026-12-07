(() => {
  const tabs = [...document.querySelectorAll("[data-solution]")];
  const cards = [...document.querySelectorAll("[data-type]")];
  const count = document.querySelector(".results-count");
  const dialog = document.querySelector(".solution-dialog");
  const dialogTitle = dialog?.querySelector("#solution-dialog-title");
  const dialogIncludes = dialog?.querySelector("[data-dialog-includes]");
  const dialogUseCase = dialog?.querySelector("[data-dialog-usecase]");
  const dialogCta = dialog?.querySelector("[data-dialog-cta]");
  const details = {
    "servidores-cloud": {
      title: "Servidores Cloud (Windows/Linux)",
      includes: ["Máquinas virtuales con recursos dimensionables", "Sistema operativo Linux o Windows Server", "Almacenamiento SSD y acompañamiento de Rhexa"],
      useCase: "Hospedar aplicaciones, sistemas internos, bases de datos o entornos de desarrollo sin administrar hardware físico."
    },
    "escritorio-remoto": {
      title: "Escritorio Remoto (VDI/DaaS)",
      includes: ["Acceso remoto a escritorios y aplicaciones", "Recursos centralizados en la nube", "Orientación para dimensionar usuarios y cargas"],
      useCase: "Habilitar trabajo remoto seguro o entregar escritorios consistentes a equipos distribuidos."
    },
    migraciones: {
      title: "Migraciones Guiadas",
      includes: ["Levantamiento de aplicaciones, datos y dependencias", "Planeación de etapas y ventanas de cambio", "Acompañamiento técnico durante el traslado"],
      useCase: "Mover servidores, aplicaciones o datos existentes hacia Plenit Cloud con un plan revisado con el equipo Rhexa."
    },
    "reemplazo-nas": {
      title: "Almacenamiento de Archivos (Reemplazo NAS)",
      includes: ["Espacio centralizado para archivos de equipo", "Acceso desde cargas de trabajo y usuarios autorizados", "Revisión de capacidad y estrategia de migración"],
      useCase: "Sustituir un NAS local o compartir archivos entre oficinas y aplicaciones con almacenamiento cloud."
    },
    "almacenamiento-s3": {
      title: "Almacenamiento de Objetos S3",
      includes: ["Almacenamiento de objetos compatible con S3", "Integración con herramientas y aplicaciones compatibles", "Opciones de versionado y retención según diseño"],
      useCase: "Guardar respaldos, medios y datos de aplicaciones que necesitan una interfaz de objetos."
    },
    "disaster-recovery": {
      title: "Disaster Recovery",
      includes: ["Diseño de objetivos de recuperación con tu equipo", "Copias de respaldo y alternativas de recuperación", "Revisión periódica del plan de continuidad"],
      useCase: "Preparar la recuperación de servicios críticos ante una interrupción o incidente de infraestructura."
    },
    ciberseguridad: {
      title: "Ciberseguridad y Respaldo",
      includes: ["Opciones de protección con Acronis y Veeam", "Alternativas de firewall con Fortinet y WatchGuard", "Orientación sobre respaldo y capas de seguridad"],
      useCase: "Complementar la infraestructura cloud con controles de seguridad y protección de datos adecuados a cada entorno."
    },
    "microsoft-365": {
      title: "Productividad (Microsoft 365)",
      includes: ["Licenciamiento Microsoft 365 de acuerdo con tu equipo", "Herramientas de comunicación y colaboración", "Acompañamiento para revisar necesidades de productividad"],
      useCase: "Dar herramientas de correo, colaboración y productividad a usuarios de una organización."
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-selected", String(isActive));
        item.tabIndex = isActive ? 0 : -1;
      });
      let visible = 0;
      cards.forEach((card) => {
        const shouldShow = tab.dataset.solution === "all" || card.dataset.type === tab.dataset.solution;
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) visible += 1;
      });
      count.innerHTML = `<i></i> ${String(visible).padStart(2, "0")} ${visible === 1 ? "solución disponible" : "soluciones disponibles"}`;
    });
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const nextTab = tabs[(index + step + tabs.length) % tabs.length];
      nextTab.focus();
      nextTab.click();
    });
  });

  document.querySelectorAll("[data-solution-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      const slug = button.dataset.solutionDetail;
      const solution = details[slug];
      if (!dialog || !dialogTitle || !dialogIncludes || !dialogUseCase || !dialogCta || !solution) return;
      dialogTitle.textContent = solution.title;
      dialogIncludes.replaceChildren(...solution.includes.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      }));
      dialogUseCase.textContent = solution.useCase;
      dialogCta.href = `configurador.html?tipo=${encodeURIComponent(slug)}`;
      dialog.showModal();
    });
  });

  dialog?.querySelector(".solution-dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
