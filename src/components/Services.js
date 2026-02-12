export const renderServices = () => {
  const services = [
    { icon: 'bi-wifi', title: 'Wi-Fi Premium', desc: 'Conexión de alta velocidad en todo el recinto.' },
    { icon: 'bi-shield-check', title: 'Seguridad 24/7', desc: 'Circuito cerrado de TV y vigilancia física.' },
    { icon: 'bi-lightning-charge', title: 'Electricidad', desc: 'Tomas de corriente de 16A en cada parcela.' },
    { icon: 'bi-water', title: 'Carga y Descarga', desc: 'Área completa de servicios para aguas grises y negras.' },
    { icon: 'bi-shop', title: 'Zona Social', desc: 'Máquinas de vending y área de descanso.' },
    { icon: 'bi-p-circle', title: 'Parcelas Amplias', desc: 'Espacios de hasta 50m2 para máxima comodidad.' }
  ];

  return `
    <section id="servicios" class="container">
      <h2 class="section-title">Instalaciones Premium</h2>
      <div class="grid-3">
        ${services.map(s => `
          <div class="service-card glass">
            <i class="bi ${s.icon} service-icon"></i>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
};
