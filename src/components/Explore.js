export const renderExplore = () => {
  const places = [
    { title: 'Playa de las Catedrales', desc: 'Un monumento natural icónico a solo 15 minutos.' },
    { title: 'Puerto de Foz', desc: 'Disfruta de la mejor gastronomía gallega frente al mar.' },
    { title: 'Ruta del Cantábrico', desc: 'Senderismo con vistas espectaculares sobre los acantilados.' }
  ];

  return `
    <section id="explora" class="container">
      <h2 class="section-title">Descubre el Entorno</h2>
      <div class="grid-3">
        ${places.map(p => `
          <div class="service-card glass">
            <h3 class="syne">${p.title}</h3>
            <p>${p.desc}</p>
            <a href="#" class="btn-primary" aria-label="Saber más sobre ${p.title}" style="margin-top: 1rem; font-size: 0.8rem; padding: 0.5rem 1rem;">Saber más</a>
          </div>
        `).join('')}
      </div>
    </section>
  `;
};
