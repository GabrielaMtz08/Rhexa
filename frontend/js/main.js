(() => {
  const root = document.documentElement;
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      root.style.setProperty("--pointer-x", `${pointerX}px`);
      root.style.setProperty("--pointer-y", `${pointerY}px`);
      root.style.setProperty("--pointer-opacity", "1");
      pointerFrame = 0;
    });
  }, { passive: true });

  window.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) root.style.setProperty("--pointer-opacity", "0");
  });

  document.querySelectorAll(".capability-card, .solution-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      card.classList.toggle("is-selected");
    });
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".button");
    if (!button || button.hasAttribute("disabled")) return;
    const ripple = document.createElement("span");
    const bounds = button.getBoundingClientRect();
    ripple.className = "click-ripple";
    ripple.style.left = `${event.clientX - bounds.left}px`;
    ripple.style.top = `${event.clientY - bounds.top}px`;
    button.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });

  const menuToggle = document.querySelector("[data-menu-toggle]");
  if (menuToggle) {
    const menuClose = document.querySelector("[data-menu-close]");
    const closeMenu = () => {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir navegación");
    };
    menuToggle.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar navegación" : "Abrir navegación");
    });
    menuClose?.addEventListener("click", closeMenu);
    document.querySelectorAll("#sidebar .nav-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", (event) => {
      if (!document.body.classList.contains("menu-open")) return;
      if (event.target.closest("#sidebar, [data-menu-toggle]")) return;
      closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !document.body.classList.contains("menu-open")) return;
      closeMenu();
      menuToggle.focus();
    });
  }

  const openSearch = document.querySelector("[data-search-trigger]");
  const searchItems = [
    { title: "Inicio", detail: "Plataforma Rhexa Cloud", href: "index.html" },
    { title: "Infraestructura", detail: "Cómputo, red y datos", href: "infraestructura.html" },
    { title: "Soluciones Cloud", detail: "Servicios para tu operación", href: "soluciones.html" },
    { title: "Configurador de servidores", detail: "Diseña tu servidor cloud", href: "configurador.html" },
    { title: "Partners TI", detail: "Ecosistema Rhexa", href: "soluciones.html#partners" }
  ];

  if (openSearch) {
    const dialog = document.createElement("dialog");
    dialog.className = "search-dialog";
    dialog.setAttribute("aria-label", "Buscar en Rhexa");
    dialog.innerHTML = '<div class="search-dialog-head"><span class="search-glass">⌕</span><input type="search" aria-label="Buscar secciones" placeholder="¿Qué quieres desplegar?" autocomplete="off"><kbd>ESC</kbd><button class="search-close" type="button" aria-label="Cerrar buscador">×</button></div><div class="search-results" role="listbox" aria-label="Secciones"></div><div class="search-dialog-foot">NAVEGACIÓN RHEXA <span>Selecciona una sección para continuar</span></div>';
    document.body.append(dialog);
    const input = dialog.querySelector("input");
    const results = dialog.querySelector(".search-results");
    const closeButton = dialog.querySelector(".search-close");

    const renderResults = (query = "") => {
      const normalizedQuery = query.trim().toLocaleLowerCase("es");
      const matches = searchItems.filter((item) => `${item.title} ${item.detail}`.toLocaleLowerCase("es").includes(normalizedQuery));
      results.replaceChildren();
      if (!matches.length) {
        const empty = document.createElement("p");
        empty.className = "search-empty";
        empty.textContent = "No encontramos una sección con ese nombre.";
        results.append(empty);
        return;
      }
      matches.forEach((item, index) => {
        const link = document.createElement("a");
        link.className = "search-result";
        link.href = item.href;
        link.setAttribute("role", "option");
        link.setAttribute("aria-selected", String(index === 0));
        link.innerHTML = `<span class="search-result-icon">↗</span><span><strong></strong><small></small></span><kbd>↵</kbd>`;
        link.querySelector("strong").textContent = item.title;
        link.querySelector("small").textContent = item.detail;
        results.append(link);
      });
    };

    const showSearch = () => {
      if (!dialog.open) dialog.showModal();
      renderResults(input.value);
      window.requestAnimationFrame(() => input.focus());
    };
    openSearch.addEventListener("click", showSearch);
    closeButton.addEventListener("click", () => dialog.close());
    input.addEventListener("input", () => renderResults(input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const links = [...results.querySelectorAll(".search-result")];
      if (!links.length) return;
      event.preventDefault();
      const currentIndex = links.findIndex((link) => link === document.activeElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex = currentIndex < 0 ? 0 : (currentIndex + step + links.length) % links.length;
      links[nextIndex].focus();
    });
    results.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const links = [...results.querySelectorAll(".search-result")];
      const currentIndex = links.indexOf(event.target.closest(".search-result"));
      if (currentIndex < 0 || !links.length) return;
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex = currentIndex + step;
      if (links[nextIndex]) links[nextIndex].focus();
      else input.focus();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === "k") {
        event.preventDefault();
        showSearch();
      }
      if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
        document.body.classList.remove("menu-open");
        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", "Abrir navegación");
      }
    });
    dialog.addEventListener("close", () => openSearch.focus());
  }
})();
