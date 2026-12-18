(() => {
  const root = document.documentElement;
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ========================================================================
     Canvas #hero-net: red de constelación conectada (exclusivo del Hero)
     ======================================================================== */
  const heroCanvas = document.querySelector("#hero-net");
  if (heroCanvas && heroCanvas.parentElement) {
    const context = heroCanvas.getContext("2d");
    const scene = heroCanvas.parentElement;
    if (context) {
      let width = 0;
      let height = 0;
      let particles = [];
      let pointer = { x: -1000, y: -1000 };
      let smoothPointer = { x: -1000, y: -1000 };
      let animationFrame = 0;
      let lastHeroTs = performance.now();

      const drawHero = (stepDt = 0) => {
        if (!width || !height) return;
        context.clearRect(0, 0, width, height);
        const styles = getComputedStyle(root);
        const colors = [styles.getPropertyValue("--violet").trim(), styles.getPropertyValue("--cyan").trim()];

        if (pointer.x < -500) {
          smoothPointer.x = -1000;
          smoothPointer.y = -1000;
        } else if (smoothPointer.x < -500) {
          smoothPointer.x = pointer.x;
          smoothPointer.y = pointer.y;
        } else {
          smoothPointer.x += (pointer.x - smoothPointer.x) * 0.16;
          smoothPointer.y += (pointer.y - smoothPointer.y) * 0.16;
        }

        particles.forEach((particle, index) => {
          if (!motionPreference.matches && stepDt > 0) {
            particle.x += particle.vx * stepDt;
            particle.y += particle.vy * stepDt;
          }
          if (particle.x < 0) { particle.x = 0; particle.vx = Math.abs(particle.vx); }
          else if (particle.x > width) { particle.x = width; particle.vx = -Math.abs(particle.vx); }
          if (particle.y < 0) { particle.y = 0; particle.vy = Math.abs(particle.vy); }
          else if (particle.y > height) { particle.y = height; particle.vy = -Math.abs(particle.vy); }

          for (let targetIndex = index + 1; targetIndex < particles.length; targetIndex += 1) {
            const target = particles[targetIndex];
            const distance = Math.hypot(particle.x - target.x, particle.y - target.y);
            if (distance < 110) {
              context.globalAlpha = (1 - distance / 110) * 0.3;
              context.strokeStyle = colors[particle.colorIndex];
              context.beginPath();
              context.moveTo(particle.x, particle.y);
              context.lineTo(target.x, target.y);
              context.stroke();
            }
          }
          const pointerDistance = Math.hypot(particle.x - smoothPointer.x, particle.y - smoothPointer.y);
          if (pointerDistance < 170) {
            context.globalAlpha = (1 - pointerDistance / 170) * 0.4;
            context.strokeStyle = colors[particle.colorIndex];
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(smoothPointer.x, smoothPointer.y);
            context.stroke();
          }
          context.globalAlpha = 0.62;
          context.fillStyle = colors[particle.colorIndex];
          context.beginPath();
          context.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
          context.fill();
        });
        context.globalAlpha = 1;
      };

      const makeParticle = (index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        colorIndex: index % 2
      });

      const resizeHero = () => {
        const bounds = heroCanvas.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = bounds.width;
        height = bounds.height;
        heroCanvas.width = Math.round(width * pixelRatio);
        heroCanvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const count = Math.min(82, Math.floor((width * height) / 14500));
        if (particles.length === 0) {
          particles = Array.from({ length: count }, (_, index) => makeParticle(index));
        } else {
          particles.forEach((p) => {
            p.x = Math.min(Math.max(p.x, 0), width);
            p.y = Math.min(Math.max(p.y, 0), height);
          });
          while (particles.length < count) particles.push(makeParticle(particles.length));
          if (particles.length > count) particles.length = count;
        }
        drawHero(0);
      };

      const animateHero = (ts) => {
        const dt = Math.min((ts - lastHeroTs) / 1000, 0.05);
        lastHeroTs = ts;
        drawHero(dt);
        animationFrame = window.requestAnimationFrame(animateHero);
      };

      scene.addEventListener("pointermove", (event) => {
        const bounds = scene.getBoundingClientRect();
        pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
        if (!motionPreference.matches) {
          const offsetX = (pointer.x / bounds.width - 0.5) * 24;
          const offsetY = (pointer.y / bounds.height - 0.5) * 24;
          const orbit = scene.querySelector("#orbit");
          if (orbit) orbit.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        }
        if (motionPreference.matches) drawHero(0);
      }, { passive: true });

      scene.addEventListener("pointerleave", () => {
        pointer = { x: -1000, y: -1000 };
        const orbit = scene.querySelector("#orbit");
        if (orbit) orbit.style.transform = "";
        if (motionPreference.matches) drawHero(0);
      });

      window.addEventListener("rhexa-theme-change", () => drawHero(0));
      motionPreference.addEventListener("change", () => {
        window.cancelAnimationFrame(animationFrame);
        if (motionPreference.matches) drawHero(0);
        else { lastHeroTs = performance.now(); animationFrame = window.requestAnimationFrame(animateHero); }
      });

      new ResizeObserver(resizeHero).observe(heroCanvas);
      if (!motionPreference.matches) { lastHeroTs = performance.now(); animationFrame = window.requestAnimationFrame(animateHero); }
    }
  }

  /* ========================================================================
     Canvas #net: flujo horizontal lento con brillo pulsante sutil (Nodos)
     ======================================================================== */
  document.querySelectorAll("#page-stream").forEach((infraCanvas) => {
  if (infraCanvas.parentElement) {
    const context = infraCanvas.getContext("2d");
    if (context) {
      let width = 0;
      let height = 0;
      let streams = [];
      let rafId = 0;
      let tick = 0;

      const drawInfraStream = () => {
        context.clearRect(0, 0, width, height);
        const styles = getComputedStyle(root);
        const colors = [
          styles.getPropertyValue("--cyan").trim() || "#4ccbee",
          styles.getPropertyValue("--violet").trim() || "#8b3fd6",
          "#67b2ff"
        ];
        if (!motionPreference.matches) tick += 0.014;

        streams.forEach((p) => {
          if (!motionPreference.matches) {
            p.x += p.vx;
            p.y += Math.sin(tick * p.waveSpeed + p.phase) * 0.14;
            /* Entran y salen suavemente por los bordes horizontales */
            if (p.vx > 0 && p.x > width + 24) {
              p.x = -24;
              p.y = Math.random() * height;
            } else if (p.vx < 0 && p.x < -24) {
              p.x = width + 24;
              p.y = Math.random() * height;
            }
          }

          /* Brillo suave que sube y baja sin sobresalir demasiado */
          const pulse = 0.5 + 0.5 * Math.sin(tick * p.twinkleSpeed + p.phase);
          const alpha = p.baseAlpha + pulse * p.pulseAmp;
          const color = colors[p.colorIndex];

          /* Estela horizontal tenue */
          const tailLen = p.tail * (0.6 + pulse * 0.4);
          const dir = p.vx >= 0 ? -1 : 1;
          const grad = context.createLinearGradient(p.x, p.y, p.x + dir * tailLen, p.y);
          grad.addColorStop(0, color);
          grad.addColorStop(1, "transparent");

          context.globalAlpha = alpha * 0.55;
          context.strokeStyle = grad;
          context.lineWidth = p.radius * 0.85;
          context.beginPath();
          context.moveTo(p.x, p.y);
          context.lineTo(p.x + dir * tailLen, p.y);
          context.stroke();

          /* Núcleo luminoso más visible de la partícula */
          context.save();
          context.globalAlpha = alpha;
          context.fillStyle = color;
          context.shadowColor = color;
          context.shadowBlur = 8;
          context.beginPath();
          context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          context.fill();
          context.restore();
        });
        context.globalAlpha = 1;
      };

      const resizeInfra = () => {
        const bounds = infraCanvas.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = bounds.width;
        height = bounds.height;
        infraCanvas.width = Math.round(width * pixelRatio);
        infraCanvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const targetCount = Math.min(130, Math.max(40, Math.floor((width * height) / 24000)));
        const createParticle = (index, minY = 0, maxY = height) => {
          const direction = index % 4 === 0 ? -1 : 1;
          return {
            x: Math.random() * (width + 48) - 24,
            y: minY + Math.random() * Math.max(1, maxY - minY),
            vx: direction * (0.16 + Math.random() * 0.28),
            radius: 1.7 + Math.random() * 1.6,
            tail: 22 + Math.random() * 34,
            baseAlpha: 0.16 + Math.random() * 0.12,
            pulseAmp: 0.24 + Math.random() * 0.24,
            twinkleSpeed: 0.7 + Math.random() * 1.1,
            waveSpeed: 0.5 + Math.random() * 0.6,
            phase: Math.random() * Math.PI * 2,
            colorIndex: index % 3
          };
        };

        /* Conserva las partículas existentes al cambiar el alto (ej. al abrir FAQ) */
        if (!streams.length) {
          streams = Array.from({ length: targetCount }, (_, index) => createParticle(index));
        } else {
          streams.forEach((p) => {
            if (p.x > width + 24) p.x = Math.random() * width;
            if (p.y > height) p.y = Math.random() * height;
          });
          while (streams.length < targetCount) {
            streams.push(createParticle(streams.length));
          }
          if (streams.length > targetCount) {
            streams.length = targetCount;
          }
        }
        drawInfraStream();
      };

      const animateInfra = () => {
        drawInfraStream();
        rafId = window.requestAnimationFrame(animateInfra);
      };

      window.addEventListener("rhexa-theme-change", drawInfraStream);
      motionPreference.addEventListener("change", () => {
        window.cancelAnimationFrame(rafId);
        if (motionPreference.matches) drawInfraStream();
        else animateInfra();
      });

      new ResizeObserver(resizeInfra).observe(infraCanvas);
      if (!motionPreference.matches) animateInfra();
    }
  }
  });

  if (!motionPreference.matches) {
    document.querySelectorAll(".home-capability-card, .metric-card, .capability-card, .solution-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = card.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const rotateX = (0.5 - y / bounds.height) * 4;
        const rotateY = (x / bounds.width - 0.5) * 4;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
})();


  /* ========================================================================
     Motor de Scroll Bidireccional: Cascada 3D Arriba/Abajo + Parallax
     ======================================================================== */
  (() => {
    const root = document.documentElement;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const backTopBtn = document.createElement("button");
    backTopBtn.type = "button";
    backTopBtn.className = "rx-back-top";
    backTopBtn.setAttribute("aria-label", "Volver arriba");
    backTopBtn.innerHTML = "<span>↑</span>";
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: motionPreference.matches ? "auto" : "smooth" });
    });
    document.body.appendChild(backTopBtn);

    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let scrollDir = "down";

    const updateBackTop = () => {
      const scrolled = window.scrollY || window.pageYOffset || 0;
      if (scrolled > lastScrollY + 2) scrollDir = "down";
      else if (scrolled < lastScrollY - 2) scrollDir = "up";
      lastScrollY = scrolled;
      backTopBtn.classList.toggle("is-visible", scrolled > 420);
    };

    if (!motionPreference.matches && "IntersectionObserver" in window) {
      root.classList.add("rx-anim-ready");

      const sectionSelectors = [
        ".home-content.hero",
        ".subpage-hero-cover",
        ".operation-statement",
        ".infrastructure-showcase",
        ".usecase-section",
        ".faq-section",
        ".home-final-cta",
        ".sub-hero",
        ".fx-map",
        ".sub-section",
        ".corp-box"
      ];

      const sections = [...document.querySelectorAll(sectionSelectors.join(","))];
      sections.forEach((sec) => sec.setAttribute("data-rx-section", ""));

      // Nota: no aplicar transform a .arch-cloud-hub ni .arch-col-node porque usan translate(-50%, -50%)
      const cascadeGroups = [
        { parent: ".home-content.hero", children: ".hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .hero-actions, .orbit, .hero-mascot-stage" },
        { parent: ".subpage-hero-cover", children: ".subhero-copy > .eyebrow, .subhero-copy > h1, .subhero-copy > .subhero-desc, .subhero-copy > .hero-actions, .subhero-stage" },
        { parent: ".operation-statement", children: ".statement-copy > *, .statement-visual" },
        { parent: ".infrastructure-showcase", children: ".scene-heading, .infra-diagram, .scene-telemetry" },
        { parent: ".usecase-section", children: ".story-heading > *, .usecase-tabs, .usecase-main > *, .usecase-visual" },
        { parent: ".faq-section", children: ".faq-intro > *, .faq-item" },
        { parent: ".home-final-cta", children: ".cta-logo, .home-final-cta > div, .cta-actions" },
        { parent: ".sub-hero", children: ".eyebrow, h1, p, .heading-status, .sub-actions" },
        { parent: ".fx-map", children: "#fx-map, #fx-map-note" },
        { parent: ".sub-section", children: ".sub-section-head, .pill-tabs, .cloud-pillar-stack, .infra-deck-wrap, .infra-security-strip, .infra-sec-item, .rx-card, .pipe-step, .dama-area-btn, .dama-detail-box, .pillar-card, .tier-card, .alliance-chip, .kpi-chip, .poc-builder, .poc-preview, .roadmap-card, .corp-box" },
        { parent: ".corp-box", children: "div, .sub-actions" }
      ];

      cascadeGroups.forEach(({ parent, children }) => {
        document.querySelectorAll(parent).forEach((container) => {
          const items = [...container.querySelectorAll(children)];
          items.forEach((el, idx) => {
            el.setAttribute("data-rx-item", "");
            const isInstantVisual = el.classList.contains("statement-visual") || el.classList.contains("usecase-visual");
            el.dataset.rxInstant = isInstantVisual ? "1" : "0";
            el.dataset.rxIndex = isInstantVisual ? "0" : String(idx);
            el.dataset.rxTotal = String(items.length);
            el.style.setProperty("--rx-delay", isInstantVisual ? "0ms" : `${Math.min(idx * 70, 420)}ms`);
          });
        });
      });

      const handleIntersect = (entries) => {
        entries.forEach((entry) => {
          const sec = entry.target;
          const items = [...sec.querySelectorAll("[data-rx-item]")];
          if (entry.isIntersecting) {
            const rect = entry.boundingClientRect;
            const dir = rect.top < 0 ? "up" : scrollDir;
            sec.dataset.rxDir = dir;
            items.forEach((child) => {
              if (child.dataset.rxInstant === "1") {
                child.dataset.rxDir = dir;
                child.style.setProperty("--rx-delay", "0ms");
                return;
              }
              const idx = Number(child.dataset.rxIndex || 0);
              const total = Number(child.dataset.rxTotal || 1);
              const order = dir === "up" ? Math.max(0, total - 1 - idx) : idx;
              child.dataset.rxDir = dir;
              child.style.setProperty("--rx-delay", `${Math.min(order * 70, 420)}ms`);
            });
            window.requestAnimationFrame(() => {
              sec.classList.add("is-inview");
              items.forEach((child) => child.classList.add("is-inview"));
            });
          } else {
            const rect = entry.boundingClientRect;
            const nextDir = rect.top < 0 ? "up" : "down";
            sec.classList.remove("is-inview");
            sec.dataset.rxDir = nextDir;
            items.forEach((child) => {
              child.classList.remove("is-inview");
              child.dataset.rxDir = nextDir;
            });
          }
        });
      };

      const showSection = (sec, dir) => {
        const items = [...sec.querySelectorAll("[data-rx-item]")];
        sec.dataset.rxDir = dir;
        items.forEach((child) => {
          if (child.dataset.rxInstant === "1") {
            child.dataset.rxDir = dir;
            child.style.setProperty("--rx-delay", "0ms");
            return;
          }
          const idx = Number(child.dataset.rxIndex || 0);
          const total = Number(child.dataset.rxTotal || 1);
          const order = dir === "up" ? Math.max(0, total - 1 - idx) : idx;
          child.dataset.rxDir = dir;
          child.style.setProperty("--rx-delay", `${Math.min(order * 70, 420)}ms`);
        });
        window.requestAnimationFrame(() => {
          sec.classList.add("is-inview");
          items.forEach((child) => child.classList.add("is-inview"));
        });
      };

      const hideSection = (sec, nextDir) => {
        const items = [...sec.querySelectorAll("[data-rx-item]")];
        sec.classList.remove("is-inview");
        sec.dataset.rxDir = nextDir;
        items.forEach((child) => {
          child.classList.remove("is-inview");
          child.dataset.rxDir = nextDir;
        });
      };

      const evaluateVisibleSections = () => {
        const vh = window.innerHeight || 800;
        const isMobile = window.innerWidth <= 1100;
        const docH = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
        const atBottom = (window.scrollY + vh) >= (docH - 40);
        sections.forEach((sec) => {
          const rect = sec.getBoundingClientRect();
          if (atBottom && rect.top < vh && rect.bottom > 0) {
            if (!sec.classList.contains("is-inview")) {
              showSection(sec, "down");
            }
            return;
          }
          // Consideramos que salió si queda menos del 8% de la pantalla o fuera del área activa
          const activeZone = rect.bottom > vh * 0.08 && rect.top < vh * 0.92;
          if (!activeZone) {
            if (sec.classList.contains("is-inview") || !sec.dataset.rxDir) {
              hideSection(sec, rect.top < 0 ? "up" : "down");
            }
            return;
          }

          const visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
          const ratio = rect.height > 0 ? visiblePx / rect.height : 1;
          let ready = false;

          if (sec.classList.contains("infrastructure-showcase")) {
            ready = isMobile
              ? (ratio >= 0.08 || rect.top <= vh * 0.85)
              : (ratio >= 0.34 || (rect.top <= vh * 0.58 && rect.bottom >= vh * 0.25));
          } else if (sec.classList.contains("operation-statement")) {
            ready = isMobile
              ? (ratio >= 0.12 || rect.top <= vh * 0.86)
              : (ratio >= 0.24 || (rect.top <= vh * 0.74 && rect.bottom >= vh * 0.22));
          } else {
            ready = isMobile
              ? (ratio >= 0.08 || rect.top <= vh * 0.88)
              : (ratio >= 0.14 || (rect.top <= vh * 0.84 && rect.bottom >= vh * 0.18));
          }

          if (ready) {
            if (!sec.classList.contains("is-inview")) {
              showSection(sec, rect.top < 0 ? "up" : scrollDir);
            }
          } else if (sec.classList.contains("is-inview")) {
            hideSection(sec, rect.top < 0 ? "up" : "down");
          }
        });
      };

      const observer = new IntersectionObserver(() => {
        evaluateVisibleSections();
      }, { threshold: [0, 0.08, 0.2, 0.36, 0.5] });

      // Animación fluida al cambiar pestañas/filtros en todas las subpáginas
      const replaySwap = (el, staggerChildren = false) => {
        if (!el) return;
        el.classList.remove("rx-swap-in", "rx-swap-stagger");
        void el.offsetWidth;
        if (staggerChildren) {
          [...el.children].forEach((child, idx) => {
            child.style.setProperty("--rx-swap-delay", `${Math.min(idx * 65, 320)}ms`);
          });
          el.classList.add("rx-swap-stagger");
        } else {
          el.classList.add("rx-swap-in");
        }
      };

      const dynamicTargets = [
        { sel: "#vertical-cards", stagger: true },
        { sel: "#cases-grid", stagger: true },
        { sel: "#infra-tier-card", stagger: false },
        { sel: "#dama-detail", stagger: false, watchChild: "#dama-detail-title" },
        { sel: "#poc-preview", stagger: false, watchChild: "#poc-bullets" }
      ];

      dynamicTargets.forEach(({ sel, stagger, watchChild }) => {
        const container = document.querySelector(sel);
        const observed = watchChild ? document.querySelector(watchChild) : container;
        if (!container || !observed) return;
        let initialized = false;
        const mut = new MutationObserver(() => {
          if (!initialized) {
            initialized = true;
            return;
          }
          replaySwap(container, stagger);
        });
        mut.observe(observed, { childList: true, characterData: true, subtree: Boolean(watchChild) });
        window.setTimeout(() => { initialized = true; }, 250);
      });

      window.addEventListener("scroll", evaluateVisibleSections, { passive: true });
      window.addEventListener("resize", evaluateVisibleSections, { passive: true });

      const startEntrance = () => {
        // Forzar layout del estado oculto antes de observar o revelar
        void document.body.offsetHeight;
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            evaluateVisibleSections();
            sections.forEach((sec) => observer.observe(sec));
          });
        });
      };

      startEntrance();

      window.addEventListener("pageshow", (ev) => {
        if (!ev.persisted) return;
        sections.forEach((sec) => hideSection(sec, "down"));
        void document.body.offsetHeight;
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(evaluateVisibleSections);
        });
      });

      const parallaxEls = [...document.querySelectorAll(".statement-frame, .usecase-media-frame")];
      let scrollRaf = 0;

      const tickScrollParallax = () => {
        scrollRaf = 0;
        updateBackTop();
        const vh = window.innerHeight || 800;
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -60 || rect.top > vh + 60) return;
          const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const shift = Math.max(-22, Math.min(22, progress * -32));
          el.style.setProperty("--rx-parallax-y", `${shift.toFixed(2)}px`);
        });
      };

      const onScroll = () => {
        updateBackTop();
        if (!scrollRaf) scrollRaf = window.requestAnimationFrame(tickScrollParallax);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      tickScrollParallax();
    } else {
      window.addEventListener("scroll", updateBackTop, { passive: true });
      updateBackTop();
    }
  })();
