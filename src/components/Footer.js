export const renderFooter = () => {
  return `
    <footer class="footer glass">
      <div class="container footer-content">
        <div class="footer-brand">
          <h2 class="syne">Atalaia <span style="color: var(--primary);">Park</span></h2>
          <p>Tu refugio premium en el corazón de Galicia. Calidad, seguridad y naturaleza.</p>
        </div>
        <div class="footer-links">
          <h4 class="syne">Navegación</h4>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Instalaciones</a></li>
            <li><a href="#galeria">Momentos</a></li>
            <li><a href="#contacto">Escríbenos</a></li>
          </ul>
        </div>
        <div class="footer-social">
          <h4 class="syne">Síguenos</h4>
          <div class="social-icons">
            <a href="#" aria-label="Visita nuestro Facebook (se abre en pestaña nueva)" rel="noopener noreferrer"><i class="bi bi-facebook"></i></a>
            <a href="#" aria-label="Visita nuestro Instagram (se abre en pestaña nueva)" rel="noopener noreferrer"><i class="bi bi-instagram"></i></a>
            <a href="#" aria-label="Visita nuestro Twitter (se abre en pestaña nueva)" rel="noopener noreferrer"><i class="bi bi-twitter-x"></i></a>
            <a href="#" aria-label="Visita nuestro YouTube (se abre en pestaña nueva)" rel="noopener noreferrer"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Atalaia Camper Park. Desarrollado con pasión en Lugo.</p>
      </div>
    </footer>
  `;
};
