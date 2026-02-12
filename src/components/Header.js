export const renderHeader = () => {
  return `
    <header class="header" id="main-header">
      <nav class="container">
        <div class="logo syne">Atalaia <span style="color: var(--accent);">Park</span></div>
        <button class="menu-toggle" aria-label="Abrir menú" id="menu-toggle">
          <i class="bi bi-list"></i>
        </button>
        <ul class="nav-links" id="nav-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#servicios">Instalaciones</a></li>
          <li><a href="#galeria">Momentos</a></li>
          <li><a href="#explora">Entorno</a></li>
          <li><a href="#tarifas">Precios</a></li>
          <li><a href="#experiencias">Opiniones</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </header>
  `;
};
