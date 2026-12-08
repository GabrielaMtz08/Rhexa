(() => {
  const root = document.documentElement;
  const modeToggle = document.querySelector("#mode");
  const modeLabel = document.querySelector("#modeText");
  let savedMode;
  try {
    savedMode = localStorage.getItem("rhexa-mode");
  } catch {
    savedMode = null;
  }

  const setMode = (mode, persist = false) => {
    const theme = mode === "light" ? "light" : "dark";
    root.dataset.theme = theme;
    if (modeLabel) modeLabel.textContent = theme === "light" ? "Modo día" : "Modo noche";
    if (modeToggle) modeToggle.setAttribute("aria-pressed", String(theme === "light"));
    if (persist) {
      try {
        localStorage.setItem("rhexa-mode", theme);
      } catch {
        // El tema sigue activo durante esta visita aunque el almacenamiento no esté disponible.
      }
    }
    window.dispatchEvent(new CustomEvent("rhexa-theme-change", { detail: { theme } }));
  };

  setMode(savedMode === "light" ? "light" : "dark");
  modeToggle?.addEventListener("click", () => {
    setMode(root.dataset.theme === "light" ? "dark" : "light", true);
  });



  const sidebar = document.querySelector("#sidebar");
  if (sidebar) {
    let isPinned = false;
    try {
      isPinned = localStorage.getItem("rhexa-sidebar-pinned") === "true";
    } catch {
      isPinned = false;
    }

    const applySidebarState = () => {
      root.classList.toggle("sidebar-collapsed", !isPinned);
      root.classList.toggle("sidebar-pinned", isPinned);
    };
    applySidebarState();

    const collapseButton = document.createElement("button");
    collapseButton.className = "sidebar-collapse icon-button";
    collapseButton.type = "button";
    collapseButton.setAttribute("aria-controls", "sidebar");
    collapseButton.setAttribute("aria-expanded", String(isPinned));
    collapseButton.setAttribute("aria-label", isPinned ? "Desanclar navegación" : "Fijar navegación abierta");
    collapseButton.title = isPinned ? "Desanclar navegación" : "Fijar navegación abierta";
    collapseButton.innerHTML = '<span class="collapse-arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8 10 12.5"/></svg></span>';
    sidebar.insertBefore(collapseButton, sidebar.children[1] || null);

    sidebar.querySelectorAll(".nav-link").forEach((link) => {
      const label = link.querySelector(".nav-label")?.textContent.trim();
      if (label && !link.dataset.tooltip) link.dataset.tooltip = label;
      link.removeAttribute("title");
    });

    /* Abre temporalmente al pasar el cursor si no está fijado */
    sidebar.addEventListener("pointerenter", () => {
      if (!isPinned) sidebar.classList.add("is-hover-open");
    });
    sidebar.addEventListener("pointerleave", () => {
      sidebar.classList.remove("is-hover-open");
    });

    /* Botón para fijar abierto o volver al modo automático */
    collapseButton.addEventListener("click", () => {
      isPinned = !isPinned;
      sidebar.classList.remove("is-hover-open");
      applySidebarState();
      try {
        localStorage.setItem("rhexa-sidebar-pinned", String(isPinned));
      } catch {
        // Sin almacenamiento persistente disponible
      }
      collapseButton.setAttribute("aria-expanded", String(isPinned));
      collapseButton.setAttribute("aria-label", isPinned ? "Desanclar navegación" : "Fijar navegación abierta");
      collapseButton.title = isPinned ? "Desanclar navegación" : "Fijar navegación abierta";
    });
  }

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
    window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
      if (event.matches) closeMenu();
    });
  }

  const openSearch = document.querySelector("[data-search-trigger]");
  const searchItems = [
    { title: "Inicio", detail: "Plataforma Rhexa Cloud", href: "index.html" },
    { title: "Infraestructura", detail: "Cómputo, red y datos", href: "infraestructura.html" },
    { title: "Soluciones Cloud", detail: "Servicios para tu operación", href: "soluciones.html" },
    { title: "Configurador de servidores", detail: "Diseña tu servidor cloud", href: "configurador.html" },
    { title: "Servidores Cloud", detail: "Windows y Linux", href: "soluciones.html#servidores-cloud" },
    { title: "Escritorio Remoto", detail: "VDI / DaaS", href: "soluciones.html#escritorio-remoto" },
    { title: "Almacenamiento S3", detail: "Archivos, objetos y reemplazo NAS", href: "soluciones.html#almacenamiento-s3" },
    { title: "Disaster Recovery", detail: "Continuidad y recuperación", href: "soluciones.html#disaster-recovery" },
    { title: "Ciberseguridad", detail: "Protección y respaldo", href: "soluciones.html#ciberseguridad" },
    { title: "Migraciones", detail: "Migraciones guiadas a la nube", href: "soluciones.html#migraciones" },
    { title: "Microsoft 365", detail: "Productividad en la nube", href: "soluciones.html#microsoft-365" },
    { title: "Contacto / Demo", detail: "Habla con un especialista Rhexa", href: "soluciones.html#contacto" }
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
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      dialog.close();
    });
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === "k") {
        event.preventDefault();
        showSearch();
      }
      if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        dialog.close();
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
