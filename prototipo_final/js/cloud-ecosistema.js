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
      kicker: "CONTINUIDAD • SOPHOS & DR",
      color: "#ef4444",
      title: "Disaster Recovery & Sophos",
      desc: "Replicación de entornos críticos, activación inmediata ante incidentes y ciberseguridad perimetral."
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
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    document.querySelectorAll(".rx-card.is-pillar-target").forEach((c) => c.classList.remove("is-pillar-target"));
    target.classList.add("is-pillar-target");
    window.setTimeout(() => target.classList.remove("is-pillar-target"), 2400);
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
