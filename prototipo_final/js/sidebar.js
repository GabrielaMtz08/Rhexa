(() => {
  const scriptUrl = document.currentScript?.src;
  if (!scriptUrl) return;

  const appRoot = new URL("../", scriptUrl);
  const pageUrl = (path) => new URL(path, appRoot).href;
  const logoUrl = pageUrl("assets/rhexa-logo-solo.webp");
  const currentPath = window.location.pathname;
  const currentFile = currentPath.endsWith("/")
    ? "index.html"
    : (currentPath.split("/").filter(Boolean).pop()?.toLowerCase() || "index.html");
  const currentSection = ({
    "index.html": "inicio",
    "infraestructura.html": "infraestructura",
    "soluciones.html": "soluciones",
    "configurador.html": "configurador",
  }[currentFile] || "");

  const sidebarMount = document.querySelector("#sidebar-mount");
  if (sidebarMount) {
    const sidebar = document.createElement("aside");
    sidebar.className = "sidebar";
    sidebar.id = "sidebar";
    sidebar.setAttribute("aria-label", "Barra lateral");
    sidebar.innerHTML = `
      <a class="brand" href="${pageUrl("index.html")}" aria-label="Rhexa Technology — Inicio"><img src="${logoUrl}" alt="Rhexa Technology"><span class="brand-text">Rhexa<small>TECHNOLOGY</small></span></a>
      <button class="sidebar-close icon-button" data-menu-close type="button" aria-label="Cerrar navegación">×</button>
      <div class="side-caption"><span>PLATAFORMA</span></div>
      <nav class="side-nav" aria-label="Navegación principal">
        <a class="nav-link" href="${pageUrl("index.html")}" data-section="inicio" data-tooltip="Inicio"><span class="nav-icon" aria-hidden="true">⌂</span><span class="nav-label">Inicio</span></a>
        <a class="nav-link" href="${pageUrl("infraestructura.html")}" data-section="infraestructura" data-tooltip="Infraestructura"><span class="nav-icon" aria-hidden="true">◈</span><span class="nav-label">Infraestructura</span></a>
        <a class="nav-link" href="${pageUrl("soluciones.html")}" data-section="soluciones" data-tooltip="Soluciones Cloud"><span class="nav-icon" aria-hidden="true">▦</span><span class="nav-label">Soluciones Cloud</span></a>
        <a class="nav-link" href="${pageUrl("configurador.html")}" data-section="configurador" data-tooltip="Configurador de servidores"><span class="nav-icon" aria-hidden="true">⌘</span><span class="nav-label">Configurador de servidores</span></a>
      </nav>
      <div class="side-caption side-caption-spaced"><span>ECOSISTEMA</span></div>
      <a class="nav-link" href="${pageUrl("soluciones.html#migraciones")}" data-tooltip="Migraciones"><span class="nav-icon" aria-hidden="true">↗</span><span class="nav-label">Migraciones</span></a>
      <a class="nav-link" href="${pageUrl("soluciones.html#contacto")}" data-tooltip="Contacto / Demo"><span class="nav-icon" aria-hidden="true">◎</span><span class="nav-label">Contacto / Demo</span></a>
      <div class="sidebar-bottom">
        <button id="mode" class="mode-switch sidebar-mode-switch" type="button" aria-pressed="false" aria-label="Cambiar entre modo día y modo noche">
          <span class="knob"></span>
          <span id="modeText">Modo noche</span>
        </button>
        <div class="sidebar-status"><span class="status-dot" aria-hidden="true"></span><span class="sidebar-status-text">Sistemas en línea<br><strong>Todos operativos</strong></span></div>
        <div class="sidebar-foot">RHEXA TECHNOLOGY <span>© 2025</span></div>
      </div>`;
    sidebarMount.replaceWith(sidebar);
    sidebar.querySelector(`[data-section="${currentSection}"]`)?.setAttribute("aria-current", "page");
  }

  const topbarMount = document.querySelector("#topbar-mount");
  if (topbarMount) {
    const mobileBtn = document.createElement("button");
    mobileBtn.className = "mobile-menu floating-mobile-menu icon-button";
    mobileBtn.setAttribute("data-menu-toggle", "");
    mobileBtn.type = "button";
    mobileBtn.setAttribute("aria-label", "Abrir navegación");
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileBtn.textContent = "☰";
    topbarMount.replaceWith(mobileBtn);
  }
})();
