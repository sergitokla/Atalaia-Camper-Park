export const renderExperiences = () => {
  const reviews = [
    { user: 'Juan Pérez', rate: 5, comment: 'Excelente ubicación y trato inmejorable. Muy recomendado por la seguridad.', date: 'Hace 2 semanas' },
    { user: 'Marta Schmidt', rate: 4, comment: 'Very clean facilities and great Wi-Fi. Perfect for digital nomads.', date: 'Hace 1 mes' },
    { user: 'Luis García', rate: 5, comment: 'La mejor área de autocaravanas de la zona. Las parcelas son muy amplias.', date: 'Hace 3 meses' }
  ];

  return `
    <section id="experiencias" class="container">
      <h2 class="section-title">Opiniones Reales</h2>
      <div class="grid-3">
        ${reviews.map(r => `
          <div class="service-card glass">
            <div style="color: gold; margin-bottom: 0.5rem;">
              ${'<i class="bi bi-star-fill"></i>'.repeat(r.rate)}
            </div>
            <p style="font-style: italic;">"${r.comment}"</p>
            <h4 style="margin-top: 1rem;">${r.user}</h4>
            <small style="opacity: 0.7;">${r.date}</small>
          </div>
        `).join('')}
      </div>
    </section>
  `;
};
