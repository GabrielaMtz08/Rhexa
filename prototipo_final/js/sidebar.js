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
    "fabrica-ia-datos.html": "fabrica",
    "cloud-ecosistema.html": "cloud",
    "casos-y-diagnostico.html": "casos",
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
        <a class="nav-link" href="${pageUrl("fabrica-ia-datos.html")}" data-section="fabrica" data-tooltip="Fábrica SW, IA & Datos"><span class="nav-icon" aria-hidden="true">◈</span><span class="nav-label">Fábrica SW, IA &amp; Datos</span></a>
        <a class="nav-link" href="${pageUrl("cloud-ecosistema.html")}" data-section="cloud" data-tooltip="Rhexa Cloud & Ecosistema"><span class="nav-icon" aria-hidden="true">▦</span><span class="nav-label">Rhexa Cloud &amp; Ecosistema</span></a>
        <a class="nav-link" href="${pageUrl("casos-y-diagnostico.html")}" data-section="casos" data-tooltip="Casos de Éxito & Diagnóstico"><span class="nav-icon" aria-hidden="true">⌘</span><span class="nav-label">Casos &amp; Diagnóstico</span></a>
      </nav>
      <div class="side-caption side-caption-spaced"><span>ACCESOS DIRECTOS</span></div>
      <a class="nav-link" href="${pageUrl("fabrica-ia-datos.html#dama")}" data-tooltip="Gobierno DAMA"><span class="nav-icon" aria-hidden="true">◎</span><span class="nav-label">Gobierno DAMA</span></a>
      <a class="nav-link" href="${pageUrl("casos-y-diagnostico.html#diagnostico")}" data-tooltip="Agendar Diagnóstico"><span class="nav-icon" aria-hidden="true">↗</span><span class="nav-label">Agendar Diagnóstico</span></a>
      <div class="sidebar-bottom">
        <button id="mode" class="mode-switch sidebar-mode-switch" type="button" aria-pressed="false" aria-label="Cambiar entre modo día y modo noche">
          <span class="knob"></span>
          <span id="modeText">Modo noche</span>
        </button>
        <div class="sidebar-status"><span class="status-dot" aria-hidden="true"></span><span class="sidebar-status-text">Sistemas en línea<br><strong>Net Alive · Rhexa</strong></span></div>
        <div class="sidebar-foot">RHEXA TECHNOLOGY <span>© 2027</span></div>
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
