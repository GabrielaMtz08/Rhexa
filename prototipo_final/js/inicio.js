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
  const infraHudBackdrop = document.querySelector("#infra-hud-backdrop");
  let hudClosedAt = 0;
  const syncHudMount = () => {
    if (!infraHud || !infraHudBackdrop) return;
    if (infraHudBackdrop.parentElement !== document.body) document.body.append(infraHudBackdrop);
    if (infraHud.parentElement !== document.body) document.body.append(infraHud);
    infraHud.classList.add("is-body-modal");
    infraHudBackdrop.classList.add("is-body-modal");
  };
  syncHudMount();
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
        "Consolidación Data Lakehouse y analítica predictiva",
        "Validado a gran escala: +4M de registros procesados"
      ],
      href: "fabrica-ia-datos.html#dama"
    },
    network: {
      title: "Rhexa Cloud & Seguridad",
      description: "Infraestructura flexible, redundante y lista para escalar.",
      specs: [
        "Servidores virtuales, escritorio remoto y S3",
        "Disaster Recovery, migraciones y nube híbrida",
        "Ciberseguridad avanzada e infraestructura certificada"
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
    hudClosedAt = Date.now();
    if (infraHud) infraHud.hidden = true;
    if (infraHudBackdrop) infraHudBackdrop.hidden = true;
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
    if (infraHudBackdrop && infraHudLocked) infraHudBackdrop.hidden = false;
  };

  /* Abre y fija el nodo seleccionado hasta que se pulse fuera del panel */
  const toggleObject = (object) => {
    if (Date.now() - hudClosedAt < 260) return;
    if (infraHudLocked) {
      closeInfraHud();
      return;
    }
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

    syncHudMount();
    renderInfraHud(object);
    if (scene && !motionPreference.matches) {
      scene.scrollIntoView({ behavior: "smooth", block: "center" });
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
  const handleBackdropClose = (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeInfraHud();
  };
  infraHudBackdrop?.addEventListener("pointerdown", handleBackdropClose);
  infraHudBackdrop?.addEventListener("click", handleBackdropClose);
  document.addEventListener("pointerdown", (event) => {
    if (!infraHudLocked || !infraHud || infraHud.hidden) return;
    const target = event.target;
    if (infraHud.contains(target)) return;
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
      description: "Modelos predictivos y segmentación avanzada para optimizar atención médica y control financiero.",
      points: [
        "Caso Salud: +4 millones de registros analizados",
        "Reducción de análisis de 3 meses a 1 semana",
        "Pronóstico de demanda y detección de anomalías"
      ],
      action: "Ver casos de Salud",
      href: "casos-y-diagnostico.html?sector=salud#casos",
      image: "assets/caso-salud.webp",
      alt: "Rhex en soluciones para el sector Salud",
      label: "RHEXA / SALUD",
      phTitle: "Rhex en Sector Salud",
      phFile: "Archivo sugerido: assets/caso-salud.webp"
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
      image: "assets/caso-hoteleria.webp",
      alt: "Rhex en soluciones de Hotelería con IA",
      label: "RHEXA / HOTELERÍA IA",
      phTitle: "Rhex en Hotelería IA",
      phFile: "Archivo sugerido: assets/caso-hoteleria.webp"
    },
    continuity: {
      icon: "◈",
      kicker: "FINTECH, LOGÍSTICA & CORPORATIVOS",
      title: "Escalamiento con infraestructura global",
      description: "Infraestructura híbrida y pruebas de concepto rápidas adaptadas al tamaño y etapa de tu empresa.",
      points: [
        "Servidores dedicados para PyME y cargas críticas",
        "Estrategia híbrida multinube de alta disponibilidad",
        "Ciberseguridad avanzada y respaldo empresarial"
      ],
      action: "Ver ecosistema Cloud",
      href: "cloud-ecosistema.html",
      image: "assets/caso-empresas.webp",
      alt: "Rhex en infraestructura para Empresas y PyME",
      label: "RHEXA / EMPRESAS & PYME",
      phTitle: "Rhex en Empresas & PyME",
      phFile: "Archivo sugerido: assets/caso-empresas.webp"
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

  const spawnThanosTransfer = (container, fromBtn, toBtn, customColors) => {
    if (!container || !fromBtn || !toBtn || motionPreference.matches) return;
    const wRect = container.getBoundingClientRect();
    const fRect = fromBtn.getBoundingClientRect();
    const tRect = toBtn.getBoundingClientRect();
    const colors = customColors || ["#4ccbee", "#8b3fd6", "#67b2ff", "#a78bfa", "#38bdf8"];
    const count = 30;

    for (let i = 0; i < count; i++) {
      const spark = document.createElement("span");
      spark.className = "thanos-spark";
      const edge = i % 4;
      let sx = (fRect.left - wRect.left) + Math.random() * fRect.width;
      let sy = (fRect.top - wRect.top) + Math.random() * fRect.height;
      if (edge === 0) sy = (fRect.top - wRect.top) + 2;
      else if (edge === 1) sy = (fRect.top - wRect.top) + fRect.height - 2;
      else if (edge === 2) sx = (fRect.left - wRect.left) + 6;
      else sx = (fRect.left - wRect.left) + fRect.width - 6;

      const tx = (tRect.left - wRect.left) + Math.random() * tRect.width;
      const ty = (tRect.top - wRect.top) + Math.random() * tRect.height;
      const dx = tx - sx;
      const dy = ty - sy;
      const arc = (i % 2 === 0 ? 1 : -1) * (10 + Math.random() * 26);

      spark.style.left = `${sx.toFixed(1)}px`;
      spark.style.top = `${sy.toFixed(1)}px`;
      spark.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      spark.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      spark.style.setProperty("--arc", `${arc.toFixed(1)}px`);
      spark.style.setProperty("--sz", `${(3.5 + Math.random() * 3).toFixed(1)}px`);
      spark.style.setProperty("--dur", `${680 + Math.round(Math.random() * 260)}ms`);
      spark.style.setProperty("--delay", `${Math.round((i / count) * 180)}ms`);
      spark.style.setProperty("--spark-color", colors[i % colors.length]);
      container.appendChild(spark);
      window.setTimeout(() => spark.remove(), 1150);
    }
  };

  const selectUseCase = (tab, fromUser = false) => {
    const selectedCase = useCases[tab.dataset.case];
    const prevTab = caseTabs.find((item) => item.classList.contains("is-active"));
    if (fromUser && prevTab && prevTab !== tab) {
      prevTab.classList.remove("is-active", "is-materializing");
      prevTab.classList.add("is-dissolving");
      const caseColors = tab.dataset.case === "data"
        ? ["#ffb347", "#ffd166", "#ff9f1c", "#f59e0b", "#ea580c"]
        : tab.dataset.case === "continuity"
        ? ["#4ccbee", "#38bdf8", "#0284c7", "#a282ff", "#67b2ff"]
        : ["#2ee59d", "#10b981", "#34d399", "#6ee7b7", "#059669"];
      spawnThanosTransfer(prevTab.parentElement, prevTab, tab, caseColors);
      window.setTimeout(() => prevTab.classList.remove("is-dissolving"), 720);
      tab.classList.remove("is-dissolving");
      tab.classList.add("is-materializing");
      window.setTimeout(() => tab.classList.remove("is-materializing"), 980);
    }
    caseTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });
    const prevIdx = prevTab ? caseTabs.indexOf(prevTab) : -1;
    const nextIdx = caseTabs.indexOf(tab);
    const slideClass = (prevIdx !== -1 && nextIdx !== prevIdx)
      ? (nextIdx > prevIdx ? "slide-from-right" : "slide-from-left")
      : "is-switching";

    usecasePanel.setAttribute("aria-labelledby", tab.id);
    usecasePanel.classList.remove("is-switching", "slide-from-right", "slide-from-left");
    void usecasePanel.offsetWidth;
    usecasePanel.classList.add(slideClass);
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

  /* Las animaciones de scroll coreografiadas se gestionan en js/visuals.js */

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

  /* Mascota Rhexa Cloud: reproducción única por cada visita al Hero
     (WebM VP9 con alfa en Chrome/Android/Windows; WebP animado con alfa en iOS/Safari) */
  const heroSection = document.querySelector(".hero");
  const mascotStage = document.querySelector(".hero-mascot-stage");
  const mascotVideo = document.querySelector("#hero-mascot-video");
  const mascotFallback = document.querySelector("#hero-mascot-fallback");

  if (heroSection && (mascotVideo || mascotFallback)) {
    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isSafariOnly = /^((?!chrome|android|crios|fxios|edgios).)*safari/i.test(ua);
    let useFallback = isIOS || isSafariOnly || !mascotVideo;
    let hasPlayedInCurrentView = false;
    let fallbackBaseSrc = mascotFallback ? (mascotFallback.getAttribute("src") || "assets/rhexa-rex-saludo.webp") : "";

    if (mascotFallback) {
      mascotFallback.addEventListener("error", () => {
        if (!mascotFallback.dataset.pngTried) {
          mascotFallback.dataset.pngTried = "1";
          mascotFallback.src = "assets/rhexa-rex-saludo.png";
        }
      });
    }

    const activateFallback = (restart) => {
      useFallback = true;
      if (mascotVideo) {
        mascotVideo.pause();
        mascotVideo.hidden = true;
      }
      if (!mascotFallback) return;
      if (mascotStage) mascotStage.style.display = "";
      mascotFallback.hidden = false;
      if (restart && fallbackBaseSrc && !mascotFallback.dataset.pngTried) {
        mascotFallback.src = `${fallbackBaseSrc}?r=${Date.now()}`;
      }
    };

    if (mascotVideo) {
      mascotVideo.addEventListener("error", () => activateFallback(false));
      const sourceEl = mascotVideo.querySelector("source");
      if (sourceEl) sourceEl.addEventListener("error", () => activateFallback(false));
    }

    const playHeroMascotOnce = () => {
      if (motionPreference.matches || hasPlayedInCurrentView) return;
      hasPlayedInCurrentView = true;
      if (mascotStage) mascotStage.style.display = "";
      if (useFallback) {
        activateFallback(true);
        return;
      }
      if (mascotFallback) mascotFallback.hidden = true;
      mascotVideo.hidden = false;
      try { mascotVideo.currentTime = 0; } catch (_) {}
      const playPromise = mascotVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => activateFallback(false));
      }
    };

    const syncMascotMotion = () => {
      if (motionPreference.matches) {
        if (mascotVideo) {
          mascotVideo.pause();
          try { mascotVideo.currentTime = 0; } catch (_) {}
          mascotVideo.hidden = true;
        }
        if (mascotFallback) mascotFallback.hidden = true;
        if (mascotStage) mascotStage.style.display = "none";
        hasPlayedInCurrentView = false;
      } else {
        if (mascotStage) mascotStage.style.display = "";
        if (useFallback) {
          if (mascotVideo) mascotVideo.hidden = true;
          if (mascotFallback) mascotFallback.hidden = false;
        } else {
          if (mascotFallback) mascotFallback.hidden = true;
          if (mascotVideo) mascotVideo.hidden = false;
        }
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
            if (mascotVideo && !useFallback) {
              mascotVideo.pause();
              try { mascotVideo.currentTime = 0; } catch (_) {}
            }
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
      image: "assets/pilar-control-total.webp",
      alt: "Panel central de control y seguridad para software y datos",
      kicker: "CONTROL TOTAL",
      title: "Todo tu sistema ordenado en un solo lugar",
      detail: "<strong>Visibilidad y orden completo:</strong> administra tus aplicaciones, automatizaciones y nube desde un mismo panel, sin perder el control."
    },
    rendimiento: {
      image: "assets/pilar-rendimiento-confiable.webp",
      alt: "Infraestructura de servidores de alto rendimiento en la nube",
      kicker: "RENDIMIENTO CONFIABLE",
      title: "Operación continua 24/7 y rápida",
      detail: "<strong>Siempre disponible:</strong> servidores estables, respaldos automáticos y recuperación rápida para que tu negocio nunca se detenga."
    },
    equipo: {
      image: "assets/pilar-equipo-experto.webp",
      alt: "Mesa de arquitectura y monitoreo técnico especializado",
      kicker: "EQUIPO EXPERTO",
      title: "Acompañamiento cercano de Net Alive y Rhexa",
      detail: "<strong>Respaldo humano y técnico:</strong> asesoría directa, pruebas prácticas antes de invertir y soporte cercano en cada etapa."
    }
  };

  const pillarButtons = [...document.querySelectorAll("[data-statement-pillar]")];
  const pillarDetail = document.querySelector("#statement-pillar-detail");
  const statementVisualBox = document.querySelector(".statement-visual");
  const statementImages = [...document.querySelectorAll("[data-pillar-img]")];
  const badgeKicker = document.querySelector("#statement-badge-kicker");
  const badgeTitle = document.querySelector("#statement-badge-title");

  if (pillarButtons.length && pillarDetail) {
    const pillsWrap = pillarButtons[0].parentElement;

    pillarButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const prevBtn = pillarButtons.find((b) => b.classList.contains("is-active"));
        if (prevBtn === btn) return;

        const key = btn.dataset.statementPillar;
        const info = statementPillars[key] || statementPillars.control;

        if (prevBtn) {
          prevBtn.classList.remove("is-active", "is-materializing");
          prevBtn.classList.add("is-dissolving");
          prevBtn.setAttribute("aria-selected", "false");
          spawnThanosTransfer(pillsWrap, prevBtn, btn);
          window.setTimeout(() => prevBtn.classList.remove("is-dissolving"), 720);
        }

        btn.classList.remove("is-dissolving");
        btn.classList.add("is-active", "is-materializing");
        btn.setAttribute("aria-selected", "true");
        window.setTimeout(() => btn.classList.remove("is-materializing"), 980);

        const floatBadge = document.querySelector("#statement-float-badge");
        pillarDetail.classList.remove("is-switching");
        floatBadge?.classList.remove("is-switching");
        void pillarDetail.offsetWidth;

        pillarDetail.innerHTML = info.detail;
        pillarDetail.classList.add("is-switching");
        if (statementVisualBox) statementVisualBox.dataset.pillar = key;
        if (statementImages.length) {
          statementImages.forEach((img) => {
            const active = img.dataset.pillarImg === key;
            img.classList.toggle("is-active", active);
          });
        }
        if (badgeKicker) badgeKicker.textContent = info.kicker;
        if (badgeTitle) badgeTitle.innerHTML = info.title;
        floatBadge?.classList.add("is-switching");

      });
    });
  }

})();
