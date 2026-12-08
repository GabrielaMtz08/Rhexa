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
      let animationFrame = 0;

      const drawHero = () => {
        context.clearRect(0, 0, width, height);
        const styles = getComputedStyle(root);
        const colors = [styles.getPropertyValue("--violet").trim(), styles.getPropertyValue("--cyan").trim()];
        particles.forEach((particle, index) => {
          if (!motionPreference.matches) {
            particle.x += particle.vx;
            particle.y += particle.vy;
          }
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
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
          const pointerDistance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (pointerDistance < 170) {
            context.globalAlpha = (1 - pointerDistance / 170) * 0.4;
            context.strokeStyle = colors[particle.colorIndex];
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(pointer.x, pointer.y);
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

      const resizeHero = () => {
        const bounds = heroCanvas.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = bounds.width;
        height = bounds.height;
        heroCanvas.width = Math.round(width * pixelRatio);
        heroCanvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        const count = Math.min(88, Math.floor((width * height) / 14000));
        particles = Array.from({ length: count }, (_, index) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          colorIndex: index % 2
        }));
        drawHero();
      };

      const animateHero = () => {
        drawHero();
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
        if (motionPreference.matches) drawHero();
      }, { passive: true });

      scene.addEventListener("pointerleave", () => {
        pointer = { x: -1000, y: -1000 };
        const orbit = scene.querySelector("#orbit");
        if (orbit) orbit.style.transform = "";
        if (motionPreference.matches) drawHero();
      });

      window.addEventListener("rhexa-theme-change", drawHero);
      motionPreference.addEventListener("change", () => {
        window.cancelAnimationFrame(animationFrame);
        if (motionPreference.matches) drawHero();
        else animateHero();
      });

      new ResizeObserver(resizeHero).observe(heroCanvas);
      if (!motionPreference.matches) animateHero();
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
