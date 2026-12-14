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
  const objects = [...document.querySelectorAll("[data-infra-node]")];
  const infraHud = document.querySelector("#infra-hud");
  const infraHudTitle = document.querySelector("#infra-hud-title");
  const infraHudSpecs = document.querySelector(".infra-hud-specs");
  const infraHudCta = document.querySelector(".infra-hud-cta");
  const infraHudMini = document.querySelector(".infra-hud-mini");
  let infraHudLocked = false;

  /* Micro-esquemas SVG animados por nodo para la cabecera del panel */
  const infraMiniSvgs = {
    compute: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="7" y="10" width="34" height="11" rx="3.5" stroke="#4ccbee" stroke-width="1.6"/>
      <rect x="7" y="27" width="34" height="11" rx="3.5" stroke="#4ccbee" stroke-opacity=".6" stroke-width="1.6"/>
      <circle class="mini-pulse" cx="14" cy="15.5" r="2" fill="#4ccbee"/>
      <circle class="mini-pulse delay" cx="14" cy="32.5" r="2" fill="#a282ff"/>
      <path d="M22 15.5h13M22 32.5h13" stroke="#4ccbee" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
    storage: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="14" rx="14" ry="5" stroke="#67b2ff" stroke-width="1.6"/>
      <path d="M10 14v10c0 2.8 6.3 5 14 5s14-2.2 14-5V14" stroke="#67b2ff" stroke-opacity=".75" stroke-width="1.6"/>
      <path d="M10 24v10c0 2.8 6.3 5 14 5s14-2.2 14-5V24" stroke="#4ccbee" stroke-opacity=".65" stroke-width="1.6"/>
      <circle class="mini-pulse" cx="32" cy="24" r="2.2" fill="#4ccbee"/>
    </svg>`,
    network: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="4.5" stroke="#a282ff" stroke-width="1.7"/>
      <circle cx="11" cy="13" r="3" stroke="#4ccbee" stroke-width="1.5"/>
      <circle cx="37" cy="13" r="3" stroke="#a282ff" stroke-width="1.5"/>
      <circle cx="24" cy="39" r="3" stroke="#4ccbee" stroke-width="1.5"/>
      <path class="mini-flow" d="M13.5 15.5 20.5 21M34.5 15.5 27.5 21M24 28.5V36" stroke="#a282ff" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 3"/>
    </svg>`,
    cloud: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle class="mini-orbit" cx="24" cy="24" r="17" stroke="#4ccbee" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="4 4"/>
      <circle class="mini-orbit rev" cx="24" cy="24" r="11" stroke="#a282ff" stroke-opacity=".8" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle class="mini-pulse" cx="24" cy="24" r="4" fill="#4ccbee"/>
    </svg>`
  };

  const infraServices = {
    compute: {
      title: "Servidores Cloud",
      description: "Servidores de cómputo listos para escalar.",
      specs: ["vCPU y memoria RAM configurables", "Linux o Windows Server", "Almacenamiento SSD de alto rendimiento"],
      href: "cloud-ecosistema.html#plataforma-cloud"
    },
    storage: {
      title: "Almacenamiento S3 y Archivos",
      description: "Almacenamiento redundante conectado.",
      specs: ["Almacenamiento de objetos compatible con S3", "Acceso a archivos para reemplazo NAS", "Opciones de respaldo y retención"],
      href: "cloud-ecosistema.html#plataforma-cloud"
    },
    network: {
      title: "Red, VPN y Perímetro",
      description: "Switch central y rutas de red redundantes.",
      specs: ["Red privada y conectividad VPN", "Firewall por máquina virtual", "Enrutamiento BGP según arquitectura"],
      href: "cloud-ecosistema.html#alianzas"
    },
    cloud: {
      title: "Rhexa Cloud",
      description: "Rhexa Cloud: plataforma conectada y operativa.",
      specs: ["Cómputo, red y almacenamiento integrados", "Recursos administrables desde la plataforma", "Acompañamiento local de Rhexa Technology"],
      href: "fabrica-ia-datos.html"
    }
  };

  /* Cierra el panel de detalles y restaura el diagrama centrado */
  const closeInfraHud = () => {
    infraHudLocked = false;
    if (infraHud) infraHud.hidden = true;
    objects.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    if (scene) {
      delete scene.dataset.activeNode;
      delete scene.dataset.hoverNode;
      scene.classList.remove("has-hud");
    }
  };

  const renderInfraHud = (object) => {
    const nodeType = object.dataset.infraNode;
    const service = infraServices[nodeType];

    if (!service || !infraHud || !infraHudTitle || !infraHudSpecs || !infraHudCta) return;

    infraHud.dataset.node = nodeType;
    infraHudTitle.textContent = service.title;
    if (infraHudMini) infraHudMini.innerHTML = infraMiniSvgs[nodeType] || "";
    infraHudSpecs.replaceChildren(...service.specs.map((spec) => {
      const item = document.createElement("li");
      item.textContent = spec;
      return item;
    }));
    infraHudCta.href = service.href;
    infraHud.hidden = false;
  };

  /* Abre y fija el nodo seleccionado hasta que se pulse fuera del panel */
  const toggleObject = (object) => {
    const nodeType = object.dataset.infraNode;
    const relatedObjects = objects.filter((item) => item.dataset.infraNode === nodeType);
    infraHudLocked = true;

    objects.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    relatedObjects.forEach((item) => {
      item.classList.add("is-selected");
      item.setAttribute("aria-pressed", "true");
    });

    if (scene) {
      scene.dataset.activeNode = nodeType;
      scene.classList.add("has-hud");
    }

    renderInfraHud(object);
  };

  /* Eventos de selección, Modo Enfoque (hover/focus) y cierre */
  objects.forEach((object) => {
    const nodeType = object.dataset.infraNode;
    object.addEventListener("click", () => toggleObject(object));
    object.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      toggleObject(object);
    });
    object.addEventListener("pointerenter", () => {
      if (infraHudLocked) return;
      if (scene) scene.dataset.hoverNode = nodeType;
    });
    object.addEventListener("pointerleave", () => {
      if (scene && scene.dataset.hoverNode === nodeType) delete scene.dataset.hoverNode;
      if (!infraHudLocked && infraHud) infraHud.hidden = true;
    });
    object.addEventListener("focusin", () => {
      if (infraHudLocked) return;
      if (scene) scene.dataset.hoverNode = nodeType;
    });
    object.addEventListener("focusout", () => {
      if (scene && scene.dataset.hoverNode === nodeType) delete scene.dataset.hoverNode;
      if (!infraHudLocked && infraHud) infraHud.hidden = true;
    });
  });

  document.querySelector(".infra-hud-close")?.addEventListener("click", closeInfraHud);
  document.addEventListener("pointerdown", (event) => {
    if (!infraHudLocked || !infraHud || infraHud.hidden) return;
    const target = event.target;
    const clickedNode = target instanceof Element && target.closest("[data-infra-node]");
    if (infraHud.contains(target) || clickedNode) return;
    closeInfraHud();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && infraHud && !infraHud.hidden) closeInfraHud();
  });

  /* Borde Spotlight direccional: actualiza --mouse-x / --mouse-y en nodos y HUD */
  const usecasePanelCard = document.querySelector(".usecase-panel");
  const statementVisual = document.querySelector("[data-statement-tilt]");
  const spotlightTargets = [...objects, infraHud, usecasePanelCard, statementVisual].filter(Boolean);
  spotlightTargets.forEach((target) => {
    target.addEventListener("pointermove", (event) => {
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      target.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    }, { passive: true });
  });


  /* Inclinación 3D sutil en la tarjeta visual de Potencia tu operación */
  if (statementVisual && !motionPreference.matches) {
    statementVisual.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = statementVisual.getBoundingClientRect();
      const rx = (0.5 - (event.clientY - rect.top) / rect.height) * 6;
      const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
      statementVisual.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }, { passive: true });
    statementVisual.addEventListener("pointerleave", () => {
      statementVisual.style.transform = "";
    });
  }

  /* Parallax 3D por capas con interpolación suave via requestAnimationFrame */
  if (scene && !motionPreference.matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let parallaxRaf = 0;

    const tickParallax = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      scene.style.setProperty("--px", `${currentX.toFixed(2)}px`);
      scene.style.setProperty("--py", `${currentY.toFixed(2)}px`);

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        parallaxRaf = window.requestAnimationFrame(tickParallax);
      } else {
        parallaxRaf = 0;
      }
    };

    scene.addEventListener("pointermove", (event) => {
      const rect = scene.getBoundingClientRect();
      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = normX * 22;
      targetY = normY * 16;
      if (!parallaxRaf) parallaxRaf = window.requestAnimationFrame(tickParallax);
    }, { passive: true });

    scene.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      if (!parallaxRaf) parallaxRaf = window.requestAnimationFrame(tickParallax);
    });
  }

  const caseTabs = [...document.querySelectorAll("[data-case]")];
  const usecasePanel = document.querySelector("#usecase-content");
  const usecaseIcon = document.querySelector("[data-usecase-icon]");
  const usecaseTitle = document.querySelector("[data-usecase-title]");
  const usecaseDescription = document.querySelector("[data-usecase-description]");
  const usecasePoints = document.querySelector("[data-usecase-points]");
  const usecaseLink = document.querySelector("[data-usecase-link]");
  const usecaseVisual = document.querySelector("#usecase-visual");
  const usecaseStage = document.querySelector("[data-usecase-stage]");
  const usecaseStageSvgs = {
    apps: `<svg viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="uc-grad-a" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4ccbee" stop-opacity="0.8"/><stop offset="100%" stop-color="#8b3fd6" stop-opacity="0.7"/></linearGradient></defs>
      <circle cx="180" cy="140" r="96" class="uc-ring uc-ring-outer"/>
      <circle cx="180" cy="140" r="64" class="uc-ring uc-ring-inner"/>
      <path id="uc-arc-1" d="M 78 188 C 110 82, 245 78, 286 156" stroke="url(#uc-grad-a)" stroke-width="1.6" stroke-linecap="round"/>
      <path id="uc-arc-2" d="M 96 96 C 148 198, 224 196, 272 98" stroke="#8b3fd6" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="4 6"/>
      <circle r="3.5" fill="#4ccbee"><animateMotion dur="3.8s" repeatCount="indefinite"><mpath href="#uc-arc-1"/></animateMotion></circle>
      <circle r="3" fill="#a282ff"><animateMotion dur="4.4s" begin="-1.5s" repeatCount="indefinite"><mpath href="#uc-arc-2"/></animateMotion></circle>
      <g class="uc-core-badge"><circle cx="180" cy="140" r="28" fill="#0d101c" stroke="url(#uc-grad-a)" stroke-width="1.6"/><path d="M172 135l-6 5 6 5M188 135l6 5-6 5M183 132l-6 16" stroke="#4ccbee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>
      <circle cx="96" cy="96" r="5" fill="#4ccbee" class="uc-node-pulse"/>
      <circle cx="272" cy="98" r="5" fill="#a282ff" class="uc-node-pulse delay"/>
      <circle cx="286" cy="156" r="4.5" fill="#4ccbee" class="uc-node-pulse"/>
    </svg>`,
    data: `<svg viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="uc-grad-d" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#67b2ff" stop-opacity="0.85"/><stop offset="100%" stop-color="#4ccbee" stop-opacity="0.7"/></linearGradient></defs>
      <circle cx="180" cy="140" r="98" class="uc-ring uc-ring-outer"/>
      <path id="uc-data-1" d="M 66 196 C 125 190, 140 94, 210 112 C 250 122, 272 90, 298 76" stroke="url(#uc-grad-d)" stroke-width="1.8" stroke-linecap="round"/>
      <path id="uc-data-2" d="M 66 160 C 128 164, 158 186, 215 152 C 252 130, 276 154, 298 140" stroke="#8b3fd6" stroke-opacity="0.6" stroke-width="1.4" stroke-dasharray="4 6"/>
      <circle r="3.6" fill="#67b2ff"><animateMotion dur="3.4s" repeatCount="indefinite"><mpath href="#uc-data-1"/></animateMotion></circle>
      <circle r="3" fill="#4ccbee"><animateMotion dur="4.2s" begin="-1.2s" repeatCount="indefinite"><mpath href="#uc-data-2"/></animateMotion></circle>
      <g class="uc-core-badge"><circle cx="180" cy="140" r="28" fill="#0d101c" stroke="#67b2ff" stroke-width="1.6"/><ellipse cx="180" cy="133" rx="11" ry="4" stroke="#67b2ff" stroke-width="1.5"/><path d="M169 133v13c0 2.2 4.9 4 11 4s11-1.8 11-4v-13" stroke="#4ccbee" stroke-width="1.5"/></g>
      <circle cx="66" cy="196" r="4.5" fill="#67b2ff" class="uc-node-pulse"/>
      <circle cx="298" cy="76" r="5" fill="#4ccbee" class="uc-node-pulse delay"/>
    </svg>`,
    continuity: `<svg viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="uc-grad-c" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#a282ff" stop-opacity="0.85"/><stop offset="100%" stop-color="#4ccbee" stop-opacity="0.75"/></linearGradient></defs>
      <circle cx="180" cy="140" r="100" class="uc-ring uc-ring-outer"/>
      <circle cx="180" cy="140" r="70" class="uc-ring uc-ring-inner"/>
      <path id="uc-shield-arc" d="M 180 42 A 98 98 0 1 1 179.9 42" stroke="url(#uc-grad-c)" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 8"/>
      <circle r="3.5" fill="#a282ff"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#uc-shield-arc"/></animateMotion></circle>
      <circle r="3" fill="#4ccbee"><animateMotion dur="6s" begin="-3s" repeatCount="indefinite"><mpath href="#uc-shield-arc"/></animateMotion></circle>
      <g class="uc-core-badge"><circle cx="180" cy="140" r="28" fill="#0d101c" stroke="#a282ff" stroke-width="1.6"/><path d="M180 127l10 4.5v6.5c0 6.2-4.2 11.4-10 13-5.8-1.6-10-6.8-10-13v-6.5l10-4.5Z" stroke="#a282ff" stroke-width="1.6" stroke-linejoin="round"/><path d="M176 140l3 3 5.5-6" stroke="#4ccbee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>
    </svg>`
  };
  const useCases = {
    apps: {
      icon: "⌘",
      title: "Aplicaciones y servicios web",
      description: "Despliega sitios, plataformas internas o productos digitales con recursos que puedes dimensionar según el proyecto.",
      points: ["Recursos de cómputo configurables", "Opciones de almacenamiento SSD", "Un punto de partida escalable"],
      action: "Configurar servidor",
      href: "casos-y-diagnostico.html#diagnostico"
    },
    data: {
      icon: "▤",
      title: "Datos y analítica",
      description: "Prepara una base de infraestructura para tus bases de datos, entornos de análisis y servicios con uso intensivo de información.",
      points: ["Opciones de memoria y procesamiento", "Almacenamiento según tu necesidad", "Acompañamiento para dimensionar"],
      action: "Ver infraestructura",
      href: "cloud-ecosistema.html"
    },
    continuity: {
      icon: "⬡",
      title: "Respaldo y continuidad",
      description: "Explora alternativas para respaldar información y planificar cómo recuperar tus servicios ante interrupciones.",
      points: ["Opciones de respaldo inmutable", "Estrategias de recuperación", "Orientación según tu operación"],
      action: "Explorar soluciones",
      href: "fabrica-ia-datos.html"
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
    if (usecaseVisual) usecaseVisual.dataset.caseVisual = tab.dataset.case;
    if (usecaseStage) usecaseStage.innerHTML = usecaseStageSvgs[tab.dataset.case] || usecaseStageSvgs.apps;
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

  const svgCurves = document.querySelector(".arch-curves");
  const syncMotionPreference = () => {
    if (!svgCurves) return;
    if (motionPreference.matches) svgCurves.pauseAnimations?.();
    else svgCurves.unpauseAnimations?.();
  };
  syncMotionPreference();
  motionPreference.addEventListener("change", syncMotionPreference);

  /* Animación fluida al abrir y cerrar preguntas frecuentes */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* Mascota Rhexa Cloud: reproducción única por cada visita al Hero */
  const heroSection = document.querySelector(".hero");
  const mascotStage = document.querySelector(".hero-mascot-stage");
  const mascotVideo = document.querySelector("#hero-mascot-video");

  if (heroSection && mascotVideo) {
    let hasPlayedInCurrentView = false;

    const playHeroMascotOnce = () => {
      if (motionPreference.matches || hasPlayedInCurrentView) return;
      hasPlayedInCurrentView = true;
      if (mascotStage) mascotStage.style.display = "";
      mascotVideo.hidden = false;
      mascotVideo.currentTime = 0;
      const playPromise = mascotVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    const syncMascotMotion = () => {
      if (motionPreference.matches) {
        mascotVideo.pause();
        mascotVideo.currentTime = 0;
        mascotVideo.hidden = true;
        if (mascotStage) mascotStage.style.display = "none";
        hasPlayedInCurrentView = false;
      } else {
        if (mascotStage) mascotStage.style.display = "";
        mascotVideo.hidden = false;
      }
    };

    syncMascotMotion();
    motionPreference.addEventListener("change", syncMascotMotion);

    if ("IntersectionObserver" in window) {
      const heroMascotObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playHeroMascotOnce();
          } else {
            hasPlayedInCurrentView = false;
            mascotVideo.pause();
            mascotVideo.currentTime = 0;
          }
        });
      }, { threshold: 0.05 });

      heroMascotObserver.observe(heroSection);
    } else {
      playHeroMascotOnce();
    }
  }
})();
