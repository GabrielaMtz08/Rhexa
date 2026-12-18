(() => {
  const track = document.querySelector("#service-track");
  const grp = track?.querySelector(".service-track-group");
  if (track && grp && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const dup = grp.cloneNode(true);
    dup.setAttribute("aria-hidden", "true");
    track.append(dup);
  }
  const tiers = {
    pyme: {
      accent: "#38bdf8",
      badge: "EQUILIBRIO ENTRE COSTO Y RENDIMIENTO",
      title: "Infraestructura Ágil para PyMEs",
      desc: "Ideal para pequeñas y medianas empresas que necesitan operar con estabilidad, rapidez y seguridad sin hacer inversiones excesivas.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>',
      points: [
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
          text: "Puesta en marcha rápida de servidores y aplicaciones de trabajo"
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
          text: "Protección de seguridad en accesos, red y equipos del personal"
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
          text: "Capacidad de crecer paso a paso junto con tu negocio"
        }
      ]
    },
    corp: {
      accent: "#a855f7",
      badge: "MÁXIMA CONFIABILIDAD",
      title: "Infraestructura de Alto Desempeño",
      desc: "Pensada para empresas con operaciones que no pueden detenerse, alto volumen de usuarios y procesos clave las 24 horas.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      points: [
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
          text: "Recuperación rápida ante fallas o imprevistos para evitar pausas"
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
          text: "Potencia dedicada para grandes bases de datos y sistemas de análisis"
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
          text: "Acompañamiento técnico y monitoreo continuo todo el año"
        }
      ]
    },
    hibrida: {
      accent: "#10b981",
      badge: "ESTRATEGIA FLEXIBLE",
      title: "Nube Híbrida a tu Medida",
      desc: "Combina el control de tus sistemas internos con la flexibilidad de la nube para adaptarte rápido a cualquier demanda.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
      points: [
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
          text: "Conexión fluida entre tus oficinas, nube privada y servicios en línea"
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
          text: "Almacenamiento seguro con control claro de quién accede a cada archivo"
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>',
          text: "Resguardo ordenado de información y cumplimiento de políticas internas"
        }
      ]
    }
  };

  const tierKeys = ["pyme", "corp", "hibrida"];
  const deck = document.querySelector("#infra-deck");
  const tabs = [...document.querySelectorAll("[data-infra-tier]")];
  const dots = [...document.querySelectorAll("[data-infra-dot]")];
  const prevBtn = document.querySelector("#infra-prev");
  const nextBtn = document.querySelector("#infra-next");

  if (deck) {
    let activeIdx = 0;

    deck.innerHTML = tierKeys.map((key) => {
      const t = tiers[key];
      return `
        <article class="rx-card infra-deck-card" data-tier-card="${key}" style="--tier-accent:${t.accent}" tabindex="0" aria-label="${t.title}">
          <div class="infra-card-head">
            <span class="infra-card-icon" aria-hidden="true">${t.icon}</span>
            <span class="rx-badge">${t.badge}</span>
          </div>
          <h3>${t.title}</h3>
          <p>${t.desc}</p>
          <ul class="infra-card-points">
            ${t.points.map((p) => `
              <li>
                <span class="infra-pt-icon" aria-hidden="true">${p.icon}</span>
                <span>${p.text}</span>
              </li>
            `).join("")}
          </ul>
        </article>
      `;
    }).join("");

    const cards = [...deck.querySelectorAll(".infra-deck-card")];

    const syncDeck = () => {
      const total = tierKeys.length;
      const prevIdx = (activeIdx - 1 + total) % total;
      const nextIdx = (activeIdx + 1) % total;
      const activeKey = tierKeys[activeIdx];

      cards.forEach((c, idx) => {
        let pos = "right";
        if (idx === activeIdx) pos = "center";
        else if (idx === prevIdx) pos = "left";
        else if (idx === nextIdx) pos = "right";
        c.dataset.pos = pos;
        c.setAttribute("aria-hidden", String(pos !== "center"));
      });

      tabs.forEach((tab) => {
        const active = tab.dataset.infraTier === activeKey;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });

      dots.forEach((dot) => {
        dot.classList.toggle("is-active", dot.dataset.infraDot === activeKey);
      });
    };

    const goToKey = (key) => {
      const idx = tierKeys.indexOf(key);
      if (idx === -1) return;
      activeIdx = idx;
      syncDeck();
    };

    const stepDeck = (dir) => {
      activeIdx = (activeIdx + dir + tierKeys.length) % tierKeys.length;
      syncDeck();
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => goToKey(tab.dataset.infraTier));
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => goToKey(dot.dataset.infraDot));
    });

    prevBtn?.addEventListener("click", () => stepDeck(-1));
    nextBtn?.addEventListener("click", () => stepDeck(1));

    // Drag / Swipe & Click anywhere to switch
    let dragging = false;
    let captured = false;
    let startX = 0;
    let startY = 0;
    let dragX = 0;
    let pointerId = null;
    let downCard = null;

    const resetDragVisual = () => {
      const front = deck.querySelector('.infra-deck-card[data-pos="center"]');
      if (front) {
        front.classList.remove("is-dragging");
        front.style.removeProperty("--drag-x");
        front.style.removeProperty("--drag-rot");
      }
    };

    deck.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      captured = false;
      startX = e.clientX;
      startY = e.clientY;
      dragX = 0;
      pointerId = e.pointerId;
      downCard = e.target.closest?.(".infra-deck-card") || null;
    });

    deck.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 12) return;
      dragX = dx;
      const front = deck.querySelector('.infra-deck-card[data-pos="center"]');
      if (Math.abs(dx) > 6 && !captured && pointerId !== null) {
        captured = true;
        deck.setPointerCapture?.(pointerId);
        front?.classList.add("is-dragging");
      }
      if (captured && front) {
        const clamped = Math.max(-140, Math.min(140, dx));
        front.style.setProperty("--drag-x", `${clamped}px`);
        front.style.setProperty("--drag-rot", `${(clamped * 0.035).toFixed(2)}deg`);
      }
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      if (captured && pointerId !== null) {
        deck.releasePointerCapture?.(pointerId);
      }
      captured = false;
      pointerId = null;
      resetDragVisual();

      if (Math.abs(dragX) > 46) {
        stepDeck(dragX < 0 ? 1 : -1);
      } else if (Math.abs(dragX) < 10) {
        const targetCard = downCard || e.target.closest?.(".infra-deck-card");
        if (targetCard) {
          if (targetCard.dataset.pos !== "center") {
            goToKey(targetCard.dataset.tierCard);
          } else {
            const rect = targetCard.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
            stepDeck(relX < 0.35 ? -1 : 1);
          }
        }
      }
      downCard = null;
      dragX = 0;
    };

    deck.addEventListener("pointerup", endDrag);
    deck.addEventListener("pointercancel", () => {
      dragging = false;
      dragX = 0;
      resetDragVisual();
    });

    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepDeck(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepDeck(1);
      }
    });

    syncDeck();
  }

  const cloudPillarData = {
    vms: {
      color: "#3b82f6",
      image: "assets/pilar-servidores-virtuales.webp",
      kicker: "CÓMPUTO / INFRAESTRUCTURA",
      title: "Servidores Virtuales",
      description: "Máquinas virtuales Windows y Linux desplegadas bajo demanda sobre infraestructura de nube privada e híbrida, con capacidad de escalar según las necesidades de cada operación.",
      features: ["Entornos Windows y Linux", "Despliegue bajo demanda", "Escalabilidad para cargas variables"]
    },
    escritorio: {
      color: "#a855f7",
      image: "assets/pilar-escritorio-remoto.webp",
      kicker: "VDI Y DAAS / ACCESO",
      title: "Escritorio Remoto",
      description: "Un entorno de escritorio y aplicaciones corporativas disponible desde cualquier lugar. La gestión centralizada facilita mantener una experiencia de trabajo consistente para los equipos.",
      features: ["Acceso desde cualquier lugar", "Aplicaciones corporativas", "Gestión centralizada"]
    },
    dr: {
      color: "#ef4444",
      image: "assets/pilar-disaster-recovery.webp",
      kicker: "CONTINUIDAD / RECUPERACIÓN",
      title: "Disaster Recovery",
      description: "Replicación de entornos críticos y activación inmediata para proteger la continuidad de la operación ante incidentes.",
      features: ["Replicación de entornos críticos", "Activación inmediata", "Continuidad operativa"]
    },
    migraciones: {
      color: "#f59e0b",
      image: "assets/pilar-migraciones-guiadas.webp",
      kicker: "ONBOARDING / MIGRACIÓN",
      title: "Migraciones Guiadas",
      description: "Acompañamiento para convertir y desplegar máquinas virtuales y entornos existentes hacia Nube Net Alive / Rhexa, facilitando la transición a una infraestructura privada e híbrida.",
      features: ["Conversión de máquinas virtuales", "Despliegue asistido", "Transición a Nube Net Alive / Rhexa"]
    },
    archivos: {
      color: "#06b6d4",
      image: "assets/pilar-archivos-empresariales.webp",
      kicker: "NAS CLOUD / ARCHIVOS",
      title: "Archivos Empresariales",
      description: "Un servidor de archivos para la operación empresarial, con permisos granulares por usuario, respaldos incluidos y atención a requisitos de cumplimiento normativo.",
      features: ["Permisos por usuario", "Respaldos incluidos", "Cumplimiento normativo"]
    },
    s3: {
      color: "#10b981",
      image: "assets/pilar-almacenamiento-s3.webp",
      kicker: "OBJETOS S3 / ALMACENAMIENTO",
      title: "Almacenamiento S3",
      description: "Repositorio compatible con S3 y de alta capacidad para conservar copias de seguridad, datos de aplicaciones y otros grandes volúmenes de información.",
      features: ["Compatibilidad con S3", "Copias de seguridad y datos de apps", "Almacenamiento de alta capacidad"]
    }
  };
  const detailTitle = document.querySelector("#cloud-detail-title");
  const detailDescription = document.querySelector("#cloud-detail-description");
  const detailKicker = document.querySelector("#cloud-detail-kicker");
  const detailArtTitle = document.querySelector("#cloud-detail-art-title");
  const detailGlyph = document.querySelector("#cloud-detail-glyph");
  const detailImg = document.querySelector("#cloud-detail-img");
  const preloadedPillarImages = new Map();
  Object.values(cloudPillarData).forEach((item) => {
    if (!item.image) return;
    const img = new Image();
    img.decoding = "async";
    img.src = item.image;
    if (typeof img.decode === "function") img.decode().catch(() => {});
    preloadedPillarImages.set(item.image, img);
  });
  const detailFeatures = document.querySelector("#cloud-detail-features");
  const detailPanel = document.querySelector("#cloud-pillar-detail");
  const detailArt = document.querySelector(".cloud-detail-art");
  const cloudPillarStack = document.querySelector("#cloud-pillar-stack");
  const cloudPillarTabs = [...document.querySelectorAll("[data-cloud-pillar]")];
  let activeCloudPillar = cloudPillarTabs.find((tab) => tab.getAttribute("aria-pressed") === "true") || cloudPillarTabs[0];
  let suppressSelectedHover = false;

  const selectCloudPillar = (tab) => {
    const key = tab.dataset.cloudPillar;
    const pillar = cloudPillarData[key];
    if (!pillar) return;

    activeCloudPillar = tab;
    cloudPillarTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.classList.remove("is-jump-target");
      item.setAttribute("aria-pressed", String(active));
      item.style.setProperty("--pillar-color", cloudPillarData[item.dataset.cloudPillar].color);
    });

    const orderedPillars = [tab, ...cloudPillarTabs.filter((item) => item !== tab)];
    orderedPillars.forEach((item, index) => {
      item.style.setProperty("--stack-order", String(index));
    });

    if (detailPanel) detailPanel.style.setProperty("--pillar-color", pillar.color);
    if (detailArt) detailArt.classList.toggle("has-pinned-pillar", cloudPillarStack?.classList.contains("is-collapsed") === true);
    if (detailTitle) detailTitle.textContent = pillar.title;
    if (detailDescription) detailDescription.textContent = pillar.description;
    if (detailKicker) detailKicker.textContent = pillar.kicker;
    if (detailArtTitle) detailArtTitle.textContent = pillar.kicker.split("/ ")[1];
    if (detailGlyph) detailGlyph.replaceChildren(tab.querySelector("svg").cloneNode(true));
    if (detailImg && pillar.image) {
      const cached = preloadedPillarImages.get(pillar.image);
      const nextSrc = (cached && cached.complete) ? cached.src : pillar.image;
      if (detailImg.getAttribute("src") !== pillar.image) {
        detailImg.src = nextSrc;
      }
      detailImg.alt = pillar.title;
    }
    if (detailFeatures) {
      detailFeatures.replaceChildren(...pillar.features.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      }));
    }
  };

  const setPillarStackExpanded = (expanded) => {
    if (!cloudPillarStack) return;
    const collapsed = cloudPillarStack.classList.contains("is-collapsed");
    const showAll = !collapsed || expanded;
    cloudPillarStack.classList.toggle("is-expanded", showAll);
    if (detailArt) {
      detailArt.classList.toggle("has-pinned-pillar", collapsed);
      detailArt.classList.toggle("is-stack-expanded", showAll);
    }

    cloudPillarTabs.forEach((tab) => {
      const available = showAll || tab === activeCloudPillar;
      tab.tabIndex = available ? 0 : -1;
      tab.setAttribute("aria-hidden", String(!available));
      if (tab === activeCloudPillar) {
        tab.setAttribute("aria-expanded", String(showAll));
      } else {
        tab.removeAttribute("aria-expanded");
      }
    });
  };

  cloudPillarTabs.forEach((tab) => {
    tab.addEventListener("click", (event) => {
      const collapsed = cloudPillarStack?.classList.contains("is-collapsed");
      if (tab === activeCloudPillar && collapsed) {
        setPillarStackExpanded(true);
        return;
      }
      selectCloudPillar(tab);
      if (cloudPillarStack) {
        void cloudPillarStack.offsetHeight;
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            cloudPillarStack.classList.add("is-collapsed");
            setPillarStackExpanded(false);
          });
        });
      }
      suppressSelectedHover = event.pointerType === "mouse" || (!event.pointerType && event.detail > 0);
    });
    tab.addEventListener("pointerenter", (event) => {
      if (!suppressSelectedHover && tab === activeCloudPillar && event.pointerType !== "touch" && cloudPillarStack?.classList.contains("is-collapsed")) {
        setPillarStackExpanded(true);
      }
    });
    tab.addEventListener("pointerleave", () => {
      if (tab === activeCloudPillar) suppressSelectedHover = false;
    });
  });
  if (cloudPillarStack) {
    cloudPillarStack.addEventListener("pointerleave", (event) => {
      suppressSelectedHover = false;
      if (event.pointerType === "touch" || !cloudPillarStack.classList.contains("is-collapsed")) return;
      const focusedElement = document.activeElement;
      const keyboardFocus = cloudPillarStack.contains(focusedElement) && focusedElement.matches(":focus-visible");
      if (!keyboardFocus) {
        setPillarStackExpanded(false);
        if (cloudPillarStack.contains(focusedElement)) focusedElement.blur();
      }
    });
    cloudPillarStack.addEventListener("focusin", () => {
      if (cloudPillarStack.classList.contains("is-collapsed")) setPillarStackExpanded(true);
    });
    cloudPillarStack.addEventListener("focusout", (event) => {
      if (!cloudPillarStack.contains(event.relatedTarget)) setPillarStackExpanded(false);
    });
  }
  if (activeCloudPillar) selectCloudPillar(activeCloudPillar);
  setPillarStackExpanded(true);

  /* ========================================================================
     ÓRBITA 3D ORGÁNICA CON TRAYECTORIAS ÚNICAS Y CONEXIONES DINÁMICAS
     ======================================================================== */
  const coData = {
    vms: {
      kicker: "CÓMPUTO • RHEXA CLOUD",
      color: "#3b82f6",
      title: "Servidores Virtuales",
      desc: "VMs Windows y Linux desplegadas bajo demanda con alta disponibilidad y escalamiento flexible."
    },
    s3: {
      kicker: "OBJETOS S3 • RHEXA CLOUD",
      color: "#10b981",
      title: "Almacenamiento S3",
      desc: "Repositorio compatible con S3 de alta capacidad para copias de seguridad, datos de apps y grandes volúmenes."
    },
    migraciones: {
      kicker: "ONBOARDING • RHEXA CLOUD",
      color: "#f59e0b",
      title: "Migraciones Guiadas",
      desc: "Conversión y despliegue asistido de máquinas virtuales y entornos actuales hacia la Nube privada e híbrida."
    },
    archivos: {
      kicker: "NAS CLOUD • RHEXA CLOUD",
      color: "#06b6d4",
      title: "Archivos Empresariales",
      desc: "Servidor de archivos con permisos granulares por usuario, respaldos incluidos y cumplimiento normativo."
    },
    dr: {
      kicker: "CONTINUIDAD • RHEXA CLOUD",
      color: "#ef4444",
      title: "Disaster Recovery",
      desc: "Replicación de entornos críticos y activación inmediata para proteger la continuidad de la operación."
    },
    escritorio: {
      kicker: "VDI / DAAS • RHEXA CLOUD",
      color: "#a855f7",
      title: "Escritorio Remoto",
      desc: "Tu escritorio y aplicaciones corporativas accesibles desde cualquier lugar con gestión centralizada."
    }
  };

  // Perfil de trayectoria única por pilar manteniendo separación mínima garantizada
  const trajectories = [
    { tilt: -0.10, rxMult: 1.06, ryMult: 1.00, waveAmp: 12, waveFreq: 1.2, phase: 0.0 },
    { tilt:  0.09, rxMult: 1.00, ryMult: 1.09, waveAmp: 14, waveFreq: 1.4, phase: 1.2 },
    { tilt: -0.07, rxMult: 1.09, ryMult: 1.02, waveAmp: 11, waveFreq: 1.1, phase: 2.5 },
    { tilt:  0.11, rxMult: 1.02, ryMult: 1.07, waveAmp: 13, waveFreq: 1.3, phase: 3.7 },
    { tilt: -0.09, rxMult: 1.07, ryMult: 1.00, waveAmp: 15, waveFreq: 1.5, phase: 4.8 },
    { tilt:  0.08, rxMult: 1.01, ryMult: 1.06, waveAmp: 12, waveFreq: 1.2, phase: 5.6 }
  ];

  const orbitStage = document.querySelector("#cloud-orbit-stage");
  const orbitArena = document.querySelector("#cloud-orbit-arena");
  const connSvg = document.querySelector("#co-connections");
  const coPillars = [...document.querySelectorAll("[data-co-pillar]")];
  const coCaption = document.querySelector("#co-caption");
  const coKicker = document.querySelector("#co-cap-kicker");
  const coTitle = document.querySelector("#co-cap-title");
  const coDesc = document.querySelector("#co-cap-desc");
  const coJump = document.querySelector("#co-cap-jump");

  let activeKey = "vms";
  let activeIdx = 0;
  let isHoveringPillar = false;
  let hudElapsed = 0;
  const HUD_CYCLE_SEC = 3.0;

  // Crear haz luminoso + flujo punteado + 2 pulsos viajeros por pilar
  const connItems = coPillars.map((btn) => {
    const key = btn.dataset.coPillar;
    const color = (coData[key] && coData[key].color) || "#22e6ff";
    if (!connSvg) return null;
    const ns = "http://www.w3.org/2000/svg";

    const glow = document.createElementNS(ns, "path");
    glow.setAttribute("class", `co-conn-glow${key === activeKey ? " is-active" : ""}`);
    glow.setAttribute("stroke", color);

    const path = document.createElementNS(ns, "path");
    path.setAttribute("class", `co-conn-line${key === activeKey ? " is-active" : ""}`);
    path.setAttribute("stroke", color);

    const makeDot = () => {
      const d = document.createElementNS(ns, "circle");
      d.setAttribute("class", "co-conn-pulse");
      d.setAttribute("fill", color);
      d.style.color = color;
      return d;
    };
    const dotA = makeDot();

    connSvg.append(glow, path, dotA);
    return { key, glow, path, dotA };
  });

  const updateHud = (btn) => {
    const key = btn.dataset.coPillar;
    activeKey = key;
    const foundIdx = coPillars.indexOf(btn);
    if (foundIdx !== -1) activeIdx = foundIdx;
    const info = coData[key] || coData.vms;
    coPillars.forEach((p) => p.classList.toggle("is-active", p === btn));
    connItems.forEach((item) => {
      if (!item) return;
      const isAct = item.key === key;
      item.path.classList.toggle("is-active", isAct);
      item.glow.classList.toggle("is-active", isAct);
    });
    if (coCaption) coCaption.style.setProperty("--hud-color", info.color);
    if (coKicker) coKicker.textContent = info.kicker;
    if (coTitle) coTitle.textContent = info.title;
    if (coDesc) coDesc.textContent = info.desc;
    if (coJump) coJump.setAttribute("href", `#pilar-${key}`);
  };

  const jumpToPillar = (key) => {
    const target = document.querySelector(`#pilar-${key}`);
    if (!target) return;
    selectCloudPillar(target);
    cloudPillarStack?.classList.add("is-collapsed");
    setPillarStackExpanded(false);
    document.querySelector("#cloud-pillar-detail")?.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.add("is-jump-target");
    window.setTimeout(() => target.classList.remove("is-jump-target"), 2400);
  };

  coPillars.forEach((btn) => {
    btn.addEventListener("pointerenter", () => {
      isHoveringPillar = true;
      updateHud(btn);
      if (coCaption) coCaption.style.setProperty("--hud-progress", "1");
    });
    btn.addEventListener("pointerleave", () => {
      isHoveringPillar = false;
      hudElapsed = 0;
    });
    btn.addEventListener("focus", () => {
      isHoveringPillar = true;
      updateHud(btn);
      if (coCaption) coCaption.style.setProperty("--hud-progress", "1");
    });
    btn.addEventListener("blur", () => {
      isHoveringPillar = false;
      hudElapsed = 0;
    });
    btn.addEventListener("click", () => {
      updateHud(btn);
      jumpToPillar(btn.dataset.coPillar);
    });
  });

  if (orbitStage && orbitArena && coPillars.length) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let orbitAngle = 0;
    let clock = 0;
    let pulsePhase = 0;
    let currentRate = 1;
    let targetRate = 1;
    let lastTs = performance.now();

    const setRingRate = (rate) => {
      if (typeof orbitStage.getAnimations !== "function") return;
      orbitStage.getAnimations({ subtree: true }).forEach((anim) => {
        const name = anim.animationName || "";
        if (name === "co-ring-outer-spin" || name === "co-ring-mid-spin") {
          anim.playbackRate = rate;
        }
      });
    };

    orbitArena.addEventListener("pointerenter", () => {
      targetRate = 0.25;
      setRingRate(0.25);
    });
    orbitArena.addEventListener("pointerleave", () => {
      targetRate = 1;
      setRingRate(1);
    });
    orbitArena.addEventListener("focusin", () => {
      targetRate = 0.25;
      setRingRate(0.25);
    });
    orbitArena.addEventListener("focusout", () => {
      targetRate = 1;
      setRingRate(1);
    });

    const evalQuad = (t, p0, p1, p2) => {
      const inv = 1 - t;
      return inv * inv * p0 + 2 * inv * t * p1 + t * t * p2;
    };

    const renderOrbit = (ts) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      currentRate += (targetRate - currentRate) * 0.1;
      if (!reduceMotion) {
        orbitAngle += dt * 0.15 * currentRate;
        clock += dt * 0.65 * currentRate;
        pulsePhase = (pulsePhase + dt * 0.24) % 1;

        if (!isHoveringPillar && coPillars.length) {
          hudElapsed += dt;
          if (hudElapsed >= HUD_CYCLE_SEC) {
            hudElapsed = 0;
            activeIdx = (activeIdx + 1) % coPillars.length;
            updateHud(coPillars[activeIdx]);
          }
          if (coCaption) {
            coCaption.style.setProperty("--hud-progress", Math.min(hudElapsed / HUD_CYCLE_SEC, 1).toFixed(3));
          }
        }
      } else if (coCaption) {
        coCaption.style.setProperty("--hud-progress", "1");
      }

      const arenaW = orbitArena.clientWidth || 660;
      const arenaH = orbitArena.clientHeight || 550;
      const cx = arenaW / 2;
      const cy = arenaH / 2;
      const isMobile = window.innerWidth <= 600;
      const baseRx = isMobile ? Math.min(arenaW * 0.38, 144) : Math.min(arenaW * 0.40, 268);
      const baseRy = isMobile ? 114 : Math.min(arenaH * 0.36, 196);

      // Calcular posiciones iniciales con separación angular estricta de 60°
      const pts = coPillars.map((btn, idx) => {
        const traj = trajectories[idx % trajectories.length];
        const baseDeg = Number(btn.style.getPropertyValue("--p-angle")) || idx * 60;
        const theta = (baseDeg * Math.PI) / 180 + orbitAngle;

        const rx = baseRx * traj.rxMult;
        const ry = baseRy * traj.ryMult;
        const rawX = Math.cos(theta) * rx;
        const rawY = Math.sin(theta) * ry + Math.sin(clock * traj.waveFreq + traj.phase) * (isMobile ? 6 : traj.waveAmp);

        const cosT = Math.cos(traj.tilt);
        const sinT = Math.sin(traj.tilt);
        return {
          btn,
          idx,
          traj,
          theta,
          x: rawX * cosT - rawY * sinT,
          y: rawX * sinT + rawY * cosT
        };
      });

      // Garantizar distancia mínima entre íconos para que nunca se amontonen
      const minDist = isMobile ? 96 : 168;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[j].x - pts[i].x;
            const dy = pts[j].y - pts[i].y;
            const d = Math.hypot(dx, dy) || 1;
            if (d < minDist) {
              const push = (minDist - d) * 0.5;
              const ux = dx / d;
              const uy = dy / d;
              pts[i].x -= ux * push;
              pts[i].y -= uy * push;
              pts[j].x += ux * push;
              pts[j].y += uy * push;
            }
          }
        }
      }

      pts.forEach(({ btn, idx, traj, theta, x, y }) => {
        const depth = (Math.sin(theta) + 1) * 0.5;
        const scale = 0.84 + depth * 0.22;
        const opacity = 0.8 + depth * 0.2;

        btn.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)})`;
        btn.style.zIndex = Math.sin(theta) > -0.15 ? "6" : "3";
        btn.style.opacity = opacity.toFixed(2);

        // Conexión dinámica con curva orgánica ondulante y pulsos del mismo color
        const conn = connItems[idx];
        if (conn) {
          const ex = cx + x;
          const ey = cy + y + 6;
          const perpX = -y * 0.22;
          const perpY = x * 0.22;
          const sway = Math.sin(clock * 2.1 + traj.phase) * (isMobile ? 12 : 24);
          const ctrlX = cx + x * 0.5 + (perpX !== 0 ? (perpX / (Math.hypot(x, y) || 1)) * sway : 0);
          const ctrlY = cy + y * 0.5 + (perpY !== 0 ? (perpY / (Math.hypot(x, y) || 1)) * sway : 0) - (isMobile ? 14 : 26);

          const d = `M ${cx.toFixed(1)} ${cy.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
          conn.path.setAttribute("d", d);
          conn.glow.setAttribute("d", d);

          const tA = (pulsePhase + idx / coPillars.length) % 1;
          const isAct = conn.key === activeKey;
          conn.dotA.setAttribute("cx", evalQuad(tA, cx, ctrlX, ex).toFixed(1));
          conn.dotA.setAttribute("cy", evalQuad(tA, cy, ctrlY, ey).toFixed(1));
          conn.dotA.setAttribute("r", isAct ? "4.6" : "3.5");
        }
      });

      if (!reduceMotion) {
        requestAnimationFrame(renderOrbit);
      }
    };

    requestAnimationFrame(renderOrbit);
  }
})();
