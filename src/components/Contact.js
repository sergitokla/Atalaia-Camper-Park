export const renderContact = () => {
  return `
    <section id="contacto" class="container">
      <h2 class="section-title">¿Hablamos?</h2>
      <div class="grid-3">
        <div class="glass contact-card">
          <h3 class="syne">¿Tienes dudas?</h3>
          <p>Estamos aquí para ayudarte. Escríbenos o ven a visitarnos.</p>
          <div style="margin-top: 1.5rem;">
            <p><i class="bi bi-geo-alt-fill" style="color: var(--primary)"></i> Ctra. General Forxán s/n, Foz (Lugo)</p>
            <p><i class="bi bi-telephone-fill" style="color: var(--primary)"></i> +34 982 188 494</p>
            <p><i class="bi bi-envelope-fill" style="color: var(--primary)"></i> info@atalaiacamperpark.com</p>
          </div>
        </div>

        <div class="glass contact-form-container">
          <form class="contact-form">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <input type="text" placeholder="Nombre" required>
              <input type="email" placeholder="Email" required>
            </div>
            <input type="text" placeholder="Asunto">
            <textarea placeholder="Tu mensaje..." rows="5" required></textarea>
            <button type="submit" class="btn-primary">ENVIAR MENSAJE</button>
          </form>
        </div>
      </div>
    </section>
  `;
};
