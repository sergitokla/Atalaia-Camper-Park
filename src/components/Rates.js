export const renderRates = () => {
  return `
    <section id="tarifas" class="container">
      <h2 class="section-title">Precios Transparentes</h2>
      <div class="grid-3">
        <div class="rates-card glass">
          <div class="rates-header">
            <h3>Temporada Baja</h3>
            <p>Ene - May / Oct - Dic</p>
          </div>
          <div class="rates-body text-center">
            <p class="price">12€<small>/noche</small></p>
            <ul style="list-style: none; margin: 1rem 0;">
              <li><i class="bi bi-check2"></i> Parcela estándar</li>
              <li><i class="bi bi-check2"></i> Vaciado de aguas</li>
              <li><i class="bi bi-check2"></i> Wi-Fi Basic</li>
            </ul>
          </div>
        </div>

        <div class="rates-card glass" style="border: 2px solid var(--primary);">
          <div class="rates-header">
            <h3>Temporada Alta</h3>
            <p>Junio - Septiembre</p>
          </div>
          <div class="rates-body text-center">
            <p class="price">18€<small>/noche</small></p>
            <ul style="list-style: none; margin: 1rem 0;">
              <li><i class="bi bi-check2"></i> Parcela premium</li>
              <li><i class="bi bi-check2"></i> Electricidad incl.</li>
              <li><i class="bi bi-check2"></i> Wi-Fi Alta Velocidad</li>
            </ul>
          </div>
        </div>

        <div class="rates-card glass">
          <div class="rates-header">
            <h3>Servicios Extra</h3>
            <p>Personaliza tu estancia</p>
          </div>
          <div class="rates-body">
            <p class="price">3€<small>/servicio</small></p>
            <ul style="list-style: none; margin: 1rem 0;">
              <li><i class="bi bi-plus-circle"></i> Lavandería (lavado)</li>
              <li><i class="bi bi-plus-circle"></i> Electricidad (TB)</li>
              <li><i class="bi bi-plus-circle"></i> Duchas de agua caliente</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
};
