# Arquitectura obligatoria: navegación Rhexa

Este documento es la referencia única para mantener el sidebar, el header y el logotipo de la aplicación multipágina ubicada en `prototipo_final/`. No se debe restaurar el marcado duplicado que existía en cada HTML.

## Fuente oficial del logotipo

- Archivo oficial: [`prototipo_final/assets/logo_n.png`](./prototipo_final/assets/logo_n.png).
- El sidebar siempre enlaza el logo a `prototipo_final/index.html` (Inicio).
- `prototipo_final/js/sidebar.js` calcula la URL del recurso y de las páginas desde la URL del propio componente (`new URL(..., scriptUrl)`). Por ello funciona bajo rutas de subcarpetas y tanto con servidor como con `file://`; no se deben escribir rutas relativas al HTML actual ni rutas absolutas dependientes del dominio.
- El favicon y las demás apariciones del logo dentro de la aplicación deben usar el mismo archivo oficial, no `rhexa-logo.webp`, un `logo.png` inexistente ni copias alternativas.
- La página independiente `rhexa-technology/index.html` también consume ese mismo archivo con la ruta relativa `../prototipo_final/assets/logo_n.png`; no debe mantener una copia propia del logo.

## Composición compartida

`prototipo_final/js/sidebar.js` es la única fuente de marcado para el sidebar y el header superior. Cada HTML de la aplicación debe cargarlo con `defer` antes de `js/main.js` y declarar los puntos de montaje dentro de `.app-shell` y `.main-area`, respectivamente:

```html
<script src="js/sidebar.js" defer></script>
<script src="js/main.js" defer></script>
...
<div class="app-shell">
  <div id="sidebar-mount"></div>
  <main class="main-area">
    <div id="topbar-mount"></div>
    <!-- contenido propio de la página -->
  </main>
</div>
```

El componente reemplaza ambos montajes por el marcado común antes de que `main.js` inicialice sus controles. **Está estrictamente prohibido duplicar o editar manualmente el HTML del sidebar o del header en páginas individuales.** Todo cambio estructural se realiza una sola vez en `js/sidebar.js`.

## Sidebar: estructura y estados

- `<aside id="sidebar" class="sidebar">` contiene el enlace de marca `.brand`, botón móvil de cierre `[data-menu-close]`, sección `PLATAFORMA`, navegación `.side-nav`, sección `ECOSISTEMA`, enlace Partners TI y pie de estado.
- Orden oficial de navegación: Inicio (`⌂`), Infraestructura (`◈`), Soluciones Cloud (`▦`), Configurador de servidores (`⌘`) y Partners TI (`◎`). Los enlaces se construyen desde la raíz de `prototipo_final/` calculada por el componente.
- El enlace actual recibe `aria-current="page"`; los estilos existentes usan `.nav-link[aria-current="page"]` para el estado activo. La sección se detecta desde el nombre del archivo en `location.pathname`; `#partners` activa Partners TI.
- Los nombres visibles e iconos usan `.nav-label` y `.nav-icon`; `data-tooltip` debe conservar el texto de cada enlace para el modo colapsado.
- El botón `.sidebar-collapse` lo agrega `js/main.js` al iniciar. Cambia `html.sidebar-collapsed`, actualiza `aria-expanded`, `aria-label` y `title`; en móvil se oculta y se usa `[data-menu-toggle]` / `[data-menu-close]`.
- El pie conserva el indicador `.sidebar-status`, `.status-dot`, texto “Sistemas en línea / Todos operativos” y `.sidebar-foot`.

## Header superior y tema

El header compartido `.topbar` contiene, en este orden: barra de progreso `#progress`, botón móvil `[data-menu-toggle]`, búsqueda `[data-search-trigger]` con atajo Ctrl+K, y `.topbar-actions` con el selector de tema `#mode`, acceso de clientes y soporte 24/7. Los identificadores y atributos `data-*` son contratos con `js/main.js`; deben mantenerse únicos en el documento.

El botón `#mode` alterna `html[data-theme="dark"]` y `html[data-theme="light"]`, refleja el valor en `aria-pressed` y `#modeText`, y persiste la elección mediante `localStorage` con la clave `rhexa-mode`. Los estilos de ambos modos viven en `css/base.css` y las hojas por página deben respetar las variables del tema.

## Páginas que usan esta arquitectura

La aplicación canónica contiene Inicio (`index.html`), Infraestructura (`infraestructura.html`), Soluciones Cloud (`soluciones.html`), Configurador de servidores (`configurador.html`) y Partners TI (sección `#partners` dentro de Soluciones Cloud). Sus páginas y recursos están al mismo nivel de directorio en `prototipo_final/`; los archivos de `rhexa-technology/` son una página independiente/legada, no una pestaña de esta aplicación.
