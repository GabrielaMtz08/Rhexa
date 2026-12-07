(() => {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroWord = document.querySelector("#hero-word");
  const words = ["una base sólida.", "un futuro.", "espacio para crecer.", "una nube mejor."];
  let wordIndex = 0;
  let charLength = words[0].length;
  let isDeleting = true;

  const typeEffect = () => {
    charLength += isDeleting ? -1 : 1;
    heroWord.textContent = words[wordIndex].slice(0, charLength) || "\u00a0";
    let delay = isDeleting ? 45 : 90;

    if (isDeleting && charLength === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    } else if (!isDeleting && charLength === words[wordIndex].length) {
      isDeleting = true;
      delay = 2200;
    }

    window.setTimeout(typeEffect, delay);
  };

  if (heroWord && !motionPreference.matches) window.setTimeout(typeEffect, 2500);

  const serviceTrack = document.querySelector("#service-track");
  const serviceGroup = serviceTrack?.querySelector(".service-track-group");
  if (serviceTrack && serviceGroup && !motionPreference.matches) {
    const duplicate = serviceGroup.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    serviceTrack.append(duplicate);
  }

  const scene = document.querySelector(".infra-scene");
  const diagram = document.querySelector(".infra-diagram");
  const objects = [...document.querySelectorAll("[data-infra-node]")];
  const status = document.querySelector("[data-scene-status]");
  const infraHud = document.querySelector("#infra-hud");
  const infraHudTitle = document.querySelector("#infra-hud-title");
  const infraHudSpecs = document.querySelector(".infra-hud-specs");
  const infraHudCta = document.querySelector(".infra-hud-cta");
  const infraServices = {
    compute: {
      title: "Servidores Cloud",
      description: "Servidores de cómputo listos para escalar.",
      specs: ["vCPU y memoria RAM configurables", "Linux o Windows Server", "Almacenamiento SSD de alto rendimiento"],
      href: "configurador.html?tipo=servidores-cloud"
    },
    storage: {
      title: "Almacenamiento S3 y Archivos",
      description: "Almacenamiento redundante conectado.",
      specs: ["Almacenamiento de objetos compatible con S3", "Acceso a archivos para reemplazo NAS", "Opciones de respaldo y retención"],
      href: "soluciones.html#almacenamiento-s3"
    },
    network: {
      title: "Red, VPN y Perímetro",
      description: "Switch central y rutas de red redundantes.",
      specs: ["Red privada y conectividad VPN", "Firewall por máquina virtual", "Enrutamiento BGP según arquitectura"],
      href: "soluciones.html#ciberseguridad"
    },
    cloud: {
      title: "Plenit Cloud",
      description: "Plenit Cloud: plataforma conectada y operativa.",
      specs: ["Cómputo, red y almacenamiento integrados", "Recursos administrables desde la plataforma", "Acompañamiento local de Rhexa Technology"],
      href: "soluciones.html"
    }
  };

  const closeInfraHud = () => {
    if (infraHud) infraHud.hidden = true;
    objects.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    if (scene) delete scene.dataset.activeNode;
    if (status) status.textContent = "Todos los nodos operativos";
  };

  const toggleObject = (object) => {
    const nodeType = object.dataset.infraNode;
    const wasSelected = object.classList.contains("is-selected");
    const relatedObjects = objects.filter((item) => item.dataset.infraNode === nodeType);

    if (wasSelected) {
      closeInfraHud();
      return;
    }

    objects.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    relatedObjects.forEach((item) => {
      item.classList.add("is-selected");
      item.setAttribute("aria-pressed", "true");
    });
    if (scene) scene.dataset.activeNode = nodeType;
    const service = infraServices[nodeType];
    if (status) status.textContent = service.description;
    if (infraHud && infraHudTitle && infraHudSpecs && infraHudCta) {
      infraHudTitle.textContent = service.title;
      infraHudSpecs.replaceChildren(...service.specs.map((spec) => {
        const item = document.createElement("li");
        item.textContent = spec;
        return item;
      }));
      infraHudCta.href = service.href;
      infraHud.hidden = false;
    }
  };

  objects.forEach((object) => {
    object.addEventListener("click", () => toggleObject(object));
    object.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      toggleObject(object);
    });
    document.querySelector(".infra-hud-close")?.addEventListener("click", closeInfraHud);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && infraHud && !infraHud.hidden) closeInfraHud();
    });
  });

  const caseTabs = [...document.querySelectorAll("[data-case]")];
  const usecasePanel = document.querySelector("#usecase-content");
  const usecaseIcon = document.querySelector("[data-usecase-icon]");
  const usecaseTitle = document.querySelector("[data-usecase-title]");
  const usecaseDescription = document.querySelector("[data-usecase-description]");
  const usecasePoints = document.querySelector("[data-usecase-points]");
  const usecaseLink = document.querySelector("[data-usecase-link]");
  const useCases = {
    apps: {
      icon: "⌘",
      title: "Aplicaciones y servicios web",
      description: "Despliega sitios, plataformas internas o productos digitales con recursos que puedes dimensionar según el proyecto.",
      points: ["Recursos de cómputo configurables", "Opciones de almacenamiento SSD", "Un punto de partida escalable"],
      action: "Configurar servidor",
      href: "configurador.html"
    },
    data: {
      icon: "▤",
      title: "Datos y analítica",
      description: "Prepara una base de infraestructura para tus bases de datos, entornos de análisis y servicios con uso intensivo de información.",
      points: ["Opciones de memoria y procesamiento", "Almacenamiento según tu necesidad", "Acompañamiento para dimensionar"],
      action: "Ver infraestructura",
      href: "infraestructura.html"
    },
    continuity: {
      icon: "⬡",
      title: "Respaldo y continuidad",
      description: "Explora alternativas para respaldar información y planificar cómo recuperar tus servicios ante interrupciones.",
      points: ["Opciones de respaldo inmutable", "Estrategias de recuperación", "Orientación según tu operación"],
      action: "Explorar soluciones",
      href: "soluciones.html"
    }
  };

  const selectUseCase = (tab) => {
    const selectedCase = useCases[tab.dataset.case];
    caseTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });
    usecasePanel.setAttribute("aria-labelledby", tab.id);
    usecaseIcon.textContent = selectedCase.icon;
    usecaseTitle.textContent = selectedCase.title;
    usecaseDescription.textContent = selectedCase.description;
    usecasePoints.replaceChildren(...selectedCase.points.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    }));
    usecaseLink.replaceChildren(document.createTextNode(selectedCase.action));
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    usecaseLink.append(arrow);
    usecaseLink.href = selectedCase.href;
  };

  caseTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectUseCase(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextTab = caseTabs[(index + direction + caseTabs.length) % caseTabs.length];
      nextTab.focus();
      selectUseCase(nextTab);
    });
  });

  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if ("IntersectionObserver" in window && !motionPreference.matches && revealItems.length) {
    document.documentElement.classList.add("reveal-enabled");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const syncMotionPreference = () => {
    if (motionPreference.matches) diagram.pauseAnimations();
    else diagram.unpauseAnimations();
  };
  syncMotionPreference();
  motionPreference.addEventListener("change", syncMotionPreference);
})();
