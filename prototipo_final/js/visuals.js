(() => {
  const canvas = document.querySelector("#net");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const root = document.documentElement;
  const scene = canvas.closest(".hero, .infra-scene");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let particles = [];
  let pointer = { x: -1000, y: -1000 };
  let animationFrame = 0;

  const draw = () => {
    context.clearRect(0, 0, width, height);
    const styles = getComputedStyle(root);
    const colors = [
      styles.getPropertyValue("--violet").trim(),
      styles.getPropertyValue("--cyan").trim()
    ];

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

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = Math.min(64, Math.floor((width * height) / 16000));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      colorIndex: index % 2
    }));
    draw();
  };

  const animate = () => {
    draw();
    animationFrame = window.requestAnimationFrame(animate);
  };

  scene.addEventListener("pointermove", (event) => {
    const bounds = scene.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (scene.classList.contains("hero") && !motionPreference.matches) {
      const offsetX = (pointer.x / bounds.width - 0.5) * 24;
      const offsetY = (pointer.y / bounds.height - 0.5) * 24;
      document.querySelector("#orbit").style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    }
    if (motionPreference.matches) draw();
  }, { passive: true });

  scene.addEventListener("pointerleave", () => {
    pointer = { x: -1000, y: -1000 };
    const orbit = document.querySelector("#orbit");
    if (orbit) orbit.style.transform = "";
    if (motionPreference.matches) draw();
  });

  window.addEventListener("rhexa-theme-change", draw);
  motionPreference.addEventListener("change", () => {
    window.cancelAnimationFrame(animationFrame);
    if (motionPreference.matches) draw();
    else animate();
  });

  new ResizeObserver(resize).observe(canvas);
  if (!motionPreference.matches) animate();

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
