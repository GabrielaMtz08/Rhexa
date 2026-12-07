(() => {
  const scriptUrl = document.currentScript?.src;
  if (!scriptUrl) return;

  const appRoot = new URL("../", scriptUrl);
  const pageUrl = (path) => new URL(path, appRoot).href;
  const logoUrl = pageUrl("assets/logo_n.png");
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
      <div class="sidebar-bottom"><div class="sidebar-status"><span class="status-dot" aria-hidden="true"></span><span class="sidebar-status-text">Sistemas en línea<br><strong>Todos operativos</strong></span></div><div class="sidebar-foot">RHEXA TECHNOLOGY <span>© 2025</span></div></div>`;
    sidebarMount.replaceWith(sidebar);
    sidebar.querySelector(`[data-section="${currentSection}"]`)?.setAttribute("aria-current", "page");
  }

  const topbarMount = document.querySelector("#topbar-mount");
  if (topbarMount) {
    const topbar = document.createElement("header");
    topbar.className = "topbar";
    topbar.innerHTML = `<div id="progress" aria-hidden="true"></div>
      <button class="mobile-menu icon-button" data-menu-toggle type="button" aria-label="Abrir navegación" aria-expanded="false">☰</button>
      <button class="search-trigger" data-search-trigger type="button"><span class="search-glass">⌕</span><span>Ir a... ¿qué quieres desplegar?</span><kbd>Ctrl K</kbd></button>
      <div class="topbar-actions"><button id="mode" class="mode-switch" type="button" aria-pressed="false" aria-label="Cambiar entre modo día y modo noche"><span class="knob"></span><span id="modeText">Modo noche</span></button><a class="client-link" href="mailto:hola@rhexa.com?subject=Acceso%20de%20clientes">Acceso Clientes <span>↗</span></a><a class="button button-support" href="mailto:hola@rhexa.com?subject=Soporte%20Rhexa"><span class="support-pulse"></span>Soporte 24/7</a></div>`;
    topbarMount.replaceWith(topbar);
  }
})();
