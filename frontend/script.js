(function () {
      const vcpu = document.querySelector("#vcpu");
      const ram = document.querySelector("#ram");
      const storage = document.querySelector("#storage");
      const price = document.querySelector("#monthly-price");
      const deploymentLink = document.querySelector("#deployment-link");
      const currency = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });

      function updateQuote() {
        const os = document.querySelector('input[name="os"]:checked').value;
        const cores = Number(vcpu.value);
        const memory = Number(ram.value);
        const disk = Number(storage.value);
        const amount = 450 + (cores * 170) + (memory * 52) + (disk * 1.5) + (os === "windows" ? 850 : 0);
        const osName = os === "windows" ? "Windows Server" : "Linux";
        const diskLabel = disk >= 1024 ? (disk / 1024).toLocaleString("es-MX", { maximumFractionDigits: 1 }) + " TB" : disk + " GB";

        document.querySelector("#vcpu-value").textContent = cores + " cores";
        document.querySelector("#ram-value").textContent = memory + " GB";
        document.querySelector("#storage-value").textContent = diskLabel;
        document.querySelector("#os-summary").textContent = osName;
        price.innerHTML = "$" + currency.format(amount) + ' <span>MXN / mes</span>';
        deploymentLink.href = "mailto:ventas@rhexa.com?subject=" + encodeURIComponent("Solicitar despliegue de servidor") +
          "&body=" + encodeURIComponent("Hola, quiero solicitar este servidor:\nSistema operativo: " + osName +
          "\nvCPU: " + cores + " cores\nMemoria RAM: " + memory + " GB\nAlmacenamiento NVMe: " + diskLabel +
          "\nEstimado: $" + currency.format(amount) + " MXN / mes");
      }

      [vcpu, ram, storage].forEach(function (control) {
        control.addEventListener("input", updateQuote);
      });
      document.querySelectorAll('input[name="os"]').forEach(function (control) {
        control.addEventListener("change", updateQuote);
      });
      updateQuote();

      function initializeScrollStory() {
        if (!window.gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          document.querySelectorAll(".infra-badge, .solution-card, .config-block, .quote-row, .audience-card, .final-cta").forEach(function (element) {
            element.style.opacity = "1";
          });
          return;
        }

        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray(".scene").forEach(function (scene) {
          const intro = scene.querySelectorAll("[data-intro]");
          const badges = scene.querySelectorAll(".infra-badge");
          const cards = scene.querySelectorAll(".solution-card");
          const configBlocks = scene.querySelectorAll(".config-block");
          const quote = scene.querySelector(".quote-row");
          const audience = scene.querySelectorAll(".audience-card");
          const finalCta = scene.querySelector(".final-cta");
          const timeline = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: scene,
              start: "top top",
              end: "+=190%",
              pin: scene.querySelector(".scene-stage"),
              pinSpacing: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true
            }
          });

          if (intro.length && scene.id !== "infraestructura") {
            timeline.fromTo(intro, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: .8, stagger: .13 }, 0);
          }
          if (badges.length) {
            timeline.fromTo(badges, { autoAlpha: 0, y: 18, x: function (index) { return index % 2 ? 18 : -18; } },
              { autoAlpha: 1, x: 0, y: 0, duration: .55, stagger: .22 }, .95);
            timeline.to(".dc-art", { scale: .96, y: -7, duration: .5 }, 1.05);
            timeline.to(badges, { autoAlpha: 0, y: -18, duration: .45, stagger: .08 }, 2.5);
          }
          if (cards.length) {
            timeline.fromTo(cards, { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: .65, stagger: .19 }, .95);
            timeline.to(cards, { autoAlpha: 0, y: -20, duration: .42, stagger: .06 }, 3.15);
          }
          if (configBlocks.length) {
            timeline.fromTo(configBlocks, { autoAlpha: 0, x: 22 }, { autoAlpha: 1, x: 0, duration: .55, stagger: .3 }, .9);
            timeline.fromTo(quote, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .55 }, 2.25);
            timeline.to(scene.querySelector(".config-panel"), { borderColor: "#4b3b73", duration: .4 }, 2.5);
            timeline.to([].slice.call(configBlocks).concat([quote]), { autoAlpha: 0, y: -18, duration: .42, stagger: .06 }, 3.2);
          }
          if (audience.length) {
            timeline.fromTo(audience[0], { autoAlpha: 0, x: -40 }, { autoAlpha: 1, x: 0, duration: .7 }, 1);
            timeline.fromTo(audience[1], { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: .7 }, 1.18);
            timeline.fromTo(finalCta, { autoAlpha: 0, y: 25 }, { autoAlpha: 1, y: 0, duration: .6 }, 2);
            timeline.to([].slice.call(audience).concat([finalCta]), { autoAlpha: 0, y: -18, duration: .42, stagger: .08 }, 3);
          }
          if (!badges.length && !cards.length && !configBlocks.length && !audience.length) {
            timeline.to(intro, { autoAlpha: 0, y: -25, duration: .45 }, 2.7);
          }
        });

        gsap.to(".scroll-progress span", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true }
        });
        ScrollTrigger.refresh();
      }

      if (document.readyState === "complete") {
        initializeScrollStory();
      } else {
        window.addEventListener("load", initializeScrollStory, { once: true });
      }
    }());
