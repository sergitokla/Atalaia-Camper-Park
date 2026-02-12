export const renderHero = () => {
  return `
    <section class="hero" style="background-image: url('https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=2070&fm=webp');">
      <div class="hero-content">
        <h1 class="hero-title">Atalaia Camper Park</h1>
        <p class="hero-subtitle">Tu refugio premium en la Costa de Lugo. Naturaleza, confort y seguridad para tu autocaravana.</p>
        <div class="hero-actions">
           <a href="#booking" class="btn-primary">
            <i class="bi bi-calendar-check-fill"></i>
            RESERVAR AHORA
           </a>
        </div>
      </div>
    </section>
  `;
};
