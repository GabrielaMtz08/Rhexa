(() => {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroWord = document.querySelector("#hero-word");
  const words = ["gobierno de datos.", "una nube escalable.", "impacto en tu ROI.", "software con IA."];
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
      title: "Fábrica de Software & IA",
      description: "Innovación modular y automatización con impacto directo en ROI.",
      specs: [
        "Desarrollo modular a la medida y CRM propio",
        "Automatización RPA + OCR sin intervención manual",
        "Asistentes virtuales, pricing dinámico y visión IA"
      ],
      href: "fabrica-ia-datos.html"
    },
    storage: {
      title: "Datos & Gobierno DAMA",
      description: "De datos crudos a decisiones confiables bajo marco DAMA-DMBOK.",
      specs: [
        "11 áreas de conocimiento y roles CDO / Data Steward",
        "Consolidación Data Lakehouse y analítica IBM SPSS",
        "Caso EsSalud: +4M registros y S/ 400M ahorro estimado"
      ],
      href: "fabrica-ia-datos.html#dama"
    },
    network: {
      title: "Rhexa Cloud & Seguridad",
      description: "Infraestructura flexible, redundante y lista para escalar.",
      specs: [
        "Servidores virtuales, escritorio remoto y S3",
        "Disaster Recovery, migraciones y nube híbrida",
        "Alianzas Microsoft, IBM, Sophos, Lenovo, Dell y HPE"
      ],
      href: "cloud-ecosistema.html"
    },
    cloud: {
      title: "Ecosistema Rhexa • Net Alive",
      description: "Fábrica de Software, IA, Gobierno de Datos y Cloud en un solo socio.",
      specs: [
        "Arquitectura modular con gobernanza transparente",
        "Pruebas de Concepto (PoC) enfocadas en ROI real",
        "Validado en México y LATAM con soporte local"
      ],
      href: "casos-y-diagnostico.html"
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

    const isTouchOrCompact = window.matchMedia("(max-width: 1100px)").matches || window.matchMedia("(pointer: coarse)").matches;
    if (isTouchOrCompact && infraHud) {
      window.requestAnimationFrame(() => {
        infraHud.scrollIntoView({
          behavior: motionPreference.matches ? "auto" : "smooth",
          block: "nearest"
        });
      });
    }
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
  const usecaseKicker = document.querySelector("[data-usecase-kicker]");
  const usecaseTitle = document.querySelector("[data-usecase-title]");
  const usecaseDescription = document.querySelector("[data-usecase-description]");
  const usecasePoints = document.querySelector("[data-usecase-points]");
  const usecaseLink = document.querySelector("[data-usecase-link]");
  const usecaseVisual = document.querySelector("#usecase-visual");
  const usecaseImage = document.querySelector("#usecase-image");
  const usecasePlaceholder = document.querySelector("#usecase-photo-placeholder");
  const usecasePhTitle = document.querySelector("#usecase-ph-title");
  const usecasePhFile = document.querySelector("#usecase-ph-file");
  const usecaseVisualLabel = document.querySelector("#usecase-visual-label");
  const useCases = {
    apps: {
      icon: "✚",
      kicker: "SECTOR SALUD",
      title: "Analítica clínica y auditoría a escala",
      description: "Modelos predictivos y segmentación con IBM SPSS para optimizar atención médica y control financiero.",
      points: [
        "Caso EsSalud: +4 millones de registros analizados",
        "Reducción de análisis de 3 meses a 1 semana",
        "Pronóstico de demanda y detección de anomalías"
      ],
      action: "Ver casos de Salud",
      href: "casos-y-diagnostico.html?sector=salud#casos",
      image: "assets/caso-salud.png",
      alt: "Rhex en soluciones para el sector Salud",
      label: "RHEXA / SALUD",
      phTitle: "Rhex en Sector Salud",
      phFile: "Archivo sugerido: assets/caso-salud.png"
    },
    data: {
      icon: "✦",
      kicker: "SECTOR HOTELERO",
      title: "Operación inteligente y experiencia 24/7",
      description: "Automatización con IA para atender huéspedes, ajustar tarifas en tiempo real y reducir cancelaciones.",
      points: [
        "Asistentes virtuales y check-in sin contacto",
        "Optimización dinámica de precios y RevPAR",
        "Mantenimiento predictivo y control de no-shows"
      ],
      action: "Ver casos de Hotelería",
      href: "casos-y-diagnostico.html?sector=hoteleria#casos",
      image: "assets/caso-hoteleria.png",
      alt: "Rhex en soluciones de Hotelería con IA",
      label: "RHEXA / HOTELERÍA IA",
      phTitle: "Rhex en Hotelería IA",
      phFile: "Archivo sugerido: assets/caso-hoteleria.png"
    },
    continuity: {
      icon: "◈",
      kicker: "FINTECH, LOGÍSTICA & CORPORATIVOS",
      title: "Escalamiento con alianzas globales",
      description: "Infraestructura híbrida y pruebas de concepto rápidas adaptadas al tamaño y etapa de tu empresa.",
      points: [
        "Servidores PyME (Lenovo/Dell) y críticos (HPE/Cisco)",
        "Estrategia híbrida con AWS, Azure y Google Anthos",
        "Ciberseguridad Sophos y respaldo Microsoft / IBM"
      ],
      action: "Ver ecosistema Cloud",
      href: "cloud-ecosistema.html",
      image: "assets/caso-empresas.png",
      alt: "Rhex en infraestructura para Empresas y PyME",
      label: "RHEXA / EMPRESAS & PYME",
      phTitle: "Rhex en Empresas & PyME",
      phFile: "Archivo sugerido: assets/caso-empresas.png"
    }
  };

  const syncUseCaseMedia = (selectedCase) => {
    if (!usecaseImage) return;
    usecaseImage.hidden = false;
    if (usecasePlaceholder) usecasePlaceholder.hidden = true;
    usecaseImage.onload = () => {
      usecaseImage.hidden = false;
      if (usecasePlaceholder) usecasePlaceholder.hidden = true;
    };
    usecaseImage.onerror = () => {
      usecaseImage.hidden = true;
      if (usecasePlaceholder) usecasePlaceholder.hidden = false;
      if (usecasePhTitle) usecasePhTitle.textContent = selectedCase.phTitle;
      if (usecasePhFile) usecasePhFile.textContent = selectedCase.phFile;
    };
    usecaseImage.src = selectedCase.image;
    usecaseImage.alt = selectedCase.alt;
  };

  syncUseCaseMedia(useCases.apps);

  const selectUseCase = (tab, fromUser = false) => {
    const selectedCase = useCases[tab.dataset.case];
    caseTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });
    usecasePanel.setAttribute("aria-labelledby", tab.id);
    usecasePanel.classList.remove("is-switching");
    void usecasePanel.offsetWidth;
    usecasePanel.classList.add("is-switching");
    usecaseIcon.textContent = selectedCase.icon;
    if (usecaseKicker && selectedCase.kicker) usecaseKicker.textContent = selectedCase.kicker;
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
    if (usecaseVisualLabel) usecaseVisualLabel.textContent = selectedCase.label;
    syncUseCaseMedia(selectedCase);

    if (fromUser) {
      const isTouchOrCompact = window.matchMedia("(max-width: 960px)").matches || window.matchMedia("(pointer: coarse)").matches;
      if (isTouchOrCompact) {
        window.requestAnimationFrame(() => {
          usecasePanel.scrollIntoView({
            behavior: motionPreference.matches ? "auto" : "smooth",
            block: "nearest"
          });
        });
      }
    }
  };

  caseTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectUseCase(tab, true));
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

  /* Interactividad de pilares en la primera sección (.operation-statement) */
  const statementPillars = {
    control: {
      kicker: "CONTROL TOTAL",
      title: "Arquitectura modular & gobierno DAMA",
      detail: "<strong>Gobernanza &amp; visibilidad completa:</strong> administra software modular, flujos RPA y recursos cloud desde un solo ecosistema."
    },
    rendimiento: {
      kicker: "RENDIMIENTO CONFIABLE",
      title: "Alta disponibilidad 24/7 &amp; baja latencia",
      detail: "<strong>Continuidad sin fricciones:</strong> infraestructura redundante, respaldos automáticos S3 y recuperación ante desastres lista para escalar."
    },
    equipo: {
      kicker: "EQUIPO EXPERTO",
      title: "Acompañamiento local Net Alive / Rhexa",
      detail: "<strong>Respaldo especializado:</strong> consultoría directa, pruebas de concepto (PoC) y soporte cercano con alianzas Microsoft, IBM y Sophos."
    }
  };

  const pillarButtons = [...document.querySelectorAll("[data-statement-pillar]")];
  const pillarDetail = document.querySelector("#statement-pillar-detail");
  const statementVisualBox = document.querySelector(".statement-visual");
  const badgeKicker = document.querySelector("#statement-badge-kicker");
  const badgeTitle = document.querySelector("#statement-badge-title");

  if (pillarButtons.length && pillarDetail) {
    pillarButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.statementPillar;
        const info = statementPillars[key] || statementPillars.control;
        pillarButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        const floatBadge = document.querySelector("#statement-float-badge");
        pillarDetail.classList.remove("is-switching");
        floatBadge?.classList.remove("is-switching");
        void pillarDetail.offsetWidth;
        pillarDetail.innerHTML = info.detail;
        pillarDetail.classList.add("is-switching");
        if (statementVisualBox) statementVisualBox.dataset.pillar = key;
        if (badgeKicker) badgeKicker.textContent = info.kicker;
        if (badgeTitle) badgeTitle.innerHTML = info.title;
        floatBadge?.classList.add("is-switching");

        const isTouchOrMobile = window.matchMedia("(max-width: 960px)").matches || window.matchMedia("(pointer: coarse)").matches;
        if (isTouchOrMobile) {
          pillarDetail.scrollIntoView({
            behavior: motionPreference.matches ? "auto" : "smooth",
            block: "nearest"
          });
        }
      });
    });
  }

})();
